import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { auth, signOut } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatMoney } from "@/lib/format";

export const metadata: Metadata = { title: "Your account" };

export default async function AccountPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login?next=/account");

  const orders = await prisma.order.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
    include: { items: { include: { product: true } } },
  });

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-bold text-maroon">
            Namaste, {session.user.name?.split(" ")[0] ?? "friend"}
          </h1>
          <p className="mt-1 text-sm text-ink/70">{session.user.email}</p>
        </div>
        <form
          action={async () => {
            "use server";
            await signOut({ redirectTo: "/" });
          }}
        >
          <button
            type="submit"
            className="focus-ring rounded-lg border border-maroon/30 px-4 py-2 text-sm font-semibold text-maroon hover:bg-sand"
          >
            Sign out
          </button>
        </form>
      </div>

      <h2 className="font-display mt-10 text-xl font-bold text-maroon">Order history</h2>
      {orders.length === 0 ? (
        <div className="mt-4 rounded-2xl border border-dashed border-turmeric/40 bg-sand p-8 text-center">
          <p className="text-ink/70">No orders yet — your first thread is waiting to find its way home.</p>
          <Link href="/shop" className="mt-3 inline-block font-semibold text-peacock hover:underline">
            Start browsing →
          </Link>
        </div>
      ) : (
        <ul className="mt-4 space-y-4">
          {orders.map((order) => (
            <li key={order.id} className="rounded-2xl border border-turmeric/25 bg-white p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                <span className="font-mono text-ink/60">{order.id}</span>
                <span className="rounded-full bg-peacock/10 px-2.5 py-0.5 text-xs font-semibold text-peacock-deep capitalize">
                  {order.status}
                </span>
              </div>
              <p className="mt-1 text-xs text-ink/50">
                {new Date(order.createdAt).toLocaleDateString("en-US", { dateStyle: "long" })}
              </p>
              <ul className="mt-3 space-y-1.5 text-sm">
                {order.items.map((item) => (
                  <li key={item.id} className="flex justify-between gap-3">
                    <Link href={`/product/${item.product.slug}`} className="hover:text-maroon">
                      {item.product.name} <span className="text-ink/50">× {item.quantity}</span>
                    </Link>
                    <span className="font-medium">{formatMoney(item.priceCents * item.quantity)}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 border-t border-turmeric/20 pt-2 text-right font-bold text-maroon">
                {formatMoney(order.totalCents)}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
