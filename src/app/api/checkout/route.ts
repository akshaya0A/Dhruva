import { NextResponse } from "next/server";
import Stripe from "stripe";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const checkoutSchema = z.object({
  items: z
    .array(
      z.object({
        slug: z.string().min(1).max(200),
        quantity: z.number().int().min(1).max(50),
      }),
    )
    .min(1)
    .max(50),
});

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Sign in to check out" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const parsed = checkoutSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid cart" }, { status: 400 });
  }

  // Never trust client prices — load them from the database.
  const slugs = parsed.data.items.map((i) => i.slug);
  const products = await prisma.product.findMany({ where: { slug: { in: slugs } } });
  const bySlug = new Map(products.map((p) => [p.slug, p]));

  const lines: { productId: string; name: string; priceCents: number; quantity: number }[] = [];
  for (const item of parsed.data.items) {
    const product = bySlug.get(item.slug);
    if (!product) {
      return NextResponse.json(
        { error: `Item no longer available: ${item.slug}` },
        { status: 400 },
      );
    }
    lines.push({
      productId: product.id,
      name: product.name,
      priceCents: product.priceCents,
      quantity: Math.min(item.quantity, product.inStock),
    });
  }
  const totalCents = lines.reduce((sum, l) => sum + l.priceCents * l.quantity, 0);

  const origin = req.headers.get("origin") ?? process.env.NEXT_PUBLIC_SITE_URL ?? "";
  const stripeKey = process.env.STRIPE_SECRET_KEY;

  if (stripeKey) {
    const stripe = new Stripe(stripeKey);
    const checkout = await stripe.checkout.sessions.create({
      mode: "payment",
      // Cards plus wallets; Apple Pay / Google Pay appear automatically in
      // Stripe Checkout on supported devices once the domain is registered.
      line_items: lines.map((l) => ({
        quantity: l.quantity,
        price_data: {
          currency: "usd",
          unit_amount: l.priceCents,
          product_data: { name: l.name },
        },
      })),
      metadata: {
        userId: session.user.id,
        items: JSON.stringify(lines.map((l) => ({ p: l.productId, q: l.quantity, c: l.priceCents }))),
      },
      success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/cart`,
    });
    return NextResponse.json({ url: checkout.url });
  }

  // No Stripe key configured: mock checkout so the full flow is testable
  // locally. The order is recorded exactly as a paid Stripe order would be.
  const order = await prisma.order.create({
    data: {
      userId: session.user.id,
      totalCents,
      status: "paid",
      stripeId: `mock_${crypto.randomUUID()}`,
      items: {
        create: lines.map((l) => ({
          productId: l.productId,
          quantity: l.quantity,
          priceCents: l.priceCents,
        })),
      },
    },
  });
  return NextResponse.json({ url: `/checkout/success?order=${order.id}` });
}
