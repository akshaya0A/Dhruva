import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import Stripe from "stripe";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatMoney } from "@/lib/format";
import FeatherLogo from "@/components/FeatherLogo";
import ClearCart from "./ClearCart";

export const metadata: Metadata = { title: "Order confirmed" };

type Search = Promise<{ [key: string]: string | string[] | undefined }>;

async function resolveOrder(userId: string, sp: Awaited<Search>) {
  const orderId = typeof sp.order === "string" ? sp.order : undefined;
  const sessionId = typeof sp.session_id === "string" ? sp.session_id : undefined;

  if (orderId) {
    return prisma.order.findFirst({
      where: { id: orderId, userId },
      include: { items: { include: { product: true } } },
    });
  }

  if (sessionId && process.env.STRIPE_SECRET_KEY) {
    // Returning from Stripe Checkout: verify payment server-side and record
    // the order idempotently (refreshing this page won't duplicate it).
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    if (session.payment_status !== "paid" || session.metadata?.userId !== userId) {
      return null;
    }
    const existing = await prisma.order.findFirst({
      where: { stripeId: session.id },
      include: { items: { include: { product: true } } },
    });
    if (existing) return existing;

    const lines = JSON.parse(session.metadata?.items ?? "[]") as {
      p: string;
      q: number;
      c: number;
    }[];
    return prisma.order.create({
      data: {
        userId,
        totalCents: session.amount_total ?? lines.reduce((s, l) => s + l.c * l.q, 0),
        status: "paid",
        stripeId: session.id,
        items: {
          create: lines.map((l) => ({ productId: l.p, quantity: l.q, priceCents: l.c })),
        },
      },
      include: { items: { include: { product: true } } },
    });
  }

  return null;
}

export default async function SuccessPage({ searchParams }: { searchParams: Search }) {
  const session = await auth();
  if (!session?.user?.id) redirect("/login?next=/cart");

  const order = await resolveOrder(session.user.id, await searchParams);
  if (!order) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <h1 className="font-display text-3xl font-bold text-maroon">Order not found</h1>
        <p className="mt-3 text-ink/70">
          We couldn&apos;t verify this order. If you were charged, contact us and
          we&apos;ll make it right.
        </p>
        <Link href="/account" className="mt-6 inline-block font-semibold text-peacock hover:underline">
          View your orders →
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-14">
      <ClearCart />
      <div className="rounded-2xl border border-turmeric/25 bg-white p-8 text-center">
        <FeatherLogo size={64} className="mx-auto" />
        <h1 className="font-display mt-4 text-3xl font-bold text-maroon">
          Nenu mee intiki vastunnanu!
        </h1>
        <p className="mt-1 text-sm text-peacock-deep italic">
          &ldquo;I&apos;m on my way to your home&rdquo; — order confirmed.
        </p>
        <p className="mt-4 text-sm text-ink/70">
          Order <span className="font-mono font-semibold">{order.id}</span> ·{" "}
          {new Date(order.createdAt).toLocaleDateString("en-US", { dateStyle: "long" })}
        </p>

        <ul className="mt-6 divide-y divide-turmeric/20 text-left">
          {order.items.map((item) => (
            <li key={item.id} className="flex items-center justify-between gap-3 py-3 text-sm">
              <span>
                {item.product.name} <span className="text-ink/50">× {item.quantity}</span>
              </span>
              <span className="font-semibold">{formatMoney(item.priceCents * item.quantity)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex items-center justify-between border-t border-turmeric/30 pt-4 font-bold">
          <span>Total paid</span>
          <span className="text-maroon">{formatMoney(order.totalCents)}</span>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/account" className="focus-ring rounded-lg bg-maroon px-5 py-2.5 font-semibold text-cream hover:bg-maroon-deep">
            View your orders
          </Link>
          <Link href="/shop" className="focus-ring rounded-lg border border-maroon/30 px-5 py-2.5 font-semibold text-maroon hover:bg-sand">
            Keep browsing
          </Link>
        </div>
      </div>
    </div>
  );
}
