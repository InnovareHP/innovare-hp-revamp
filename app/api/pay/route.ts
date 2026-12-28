import { feeCents } from "@/lib/payFee";
import { stripe } from "@/lib/stripe";
import { validateWithRetry } from "@/lib/turnstile";
import { headers } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { amount, interval, name, business, email, turnstileToken } = await req.json();
    const amountCents = Math.round(Number(amount) * 100);
    const cleanName = String(name ?? "").trim().slice(0, 100);
    const cleanBusiness = String(business ?? "").trim().slice(0, 100);
    const cleanEmail = String(email ?? "").trim().toLowerCase();

    if (
      !Number.isFinite(amountCents) ||
      amountCents < 100 ||
      amountCents > 10_000_000 ||
      !["one-time", "monthly"].includes(interval) ||
      !cleanName ||
      !cleanBusiness ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail) ||
      !turnstileToken
    ) {
      return NextResponse.json(
        { error: "Enter an amount between $1 and $100,000, your name, business name and a valid email." },
        { status: 400 }
      );
    }

    const h = await headers();
    const ip = h.get("cf-connecting-ip") ?? h.get("x-forwarded-for")?.split(",")[0] ?? undefined;
    const verification = await validateWithRetry(turnstileToken, ip);
    if (!verification?.success) {
      return NextResponse.json({ error: "Security verification failed" }, { status: 403 });
    }

    // One Stripe customer per email so the Customer Portal shows all their payments.
    const existing = await stripe.customers.list({ email: cleanEmail, limit: 1 });
    const customer =
      existing.data[0] ?? (await stripe.customers.create({
        email: cleanEmail,
        name: cleanName,
        metadata: { business_name: cleanBusiness },
      }));

    const fee = feeCents(amountCents);
    const monthly = interval === "monthly";
    const origin = process.env.NEXT_PUBLIC_APP_URL;

    const session = await stripe.checkout.sessions.create({
      mode: monthly ? "subscription" : "payment",
      customer: customer.id,
      payment_method_types: ["card", "us_bank_account"],
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "usd",
            unit_amount: amountCents + fee,
            product_data: {
              name: "Payment to Innovare HP",
              ...(fee && { description: `Includes ${(fee / 100).toFixed(2)} USD processing fee` }),
            },
            ...(monthly && { recurring: { interval: "month" as const } }),
          },
        },
      ],
      ...(!monthly && { payment_intent_data: { receipt_email: cleanEmail } }),
      metadata: { name: cleanName, business_name: cleanBusiness, amount_cents: amountCents, fee_cents: fee },
      success_url: `${origin}/pay/thank-you`,
      cancel_url: `${origin}/pay`,
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("Pay checkout error:", error);
    return NextResponse.json({ error: "Could not start checkout" }, { status: 500 });
  }
}
