// Card rate (2.9% + 30¢). Gross-up so Innovare nets the full amount after Stripe's cut.
// shortcut: uses card rate for every method (ACH/Cash App cost less), split per method if overcharging matters.
export const PASS_FEE = process.env.NEXT_PUBLIC_PAY_COVER_FEE !== "false";

export function feeCents(amountCents: number) {
  if (!PASS_FEE) return 0;
  return Math.ceil((amountCents + 30) / (1 - 0.029)) - amountCents;
}

export const usd = (cents: number) =>
  (cents / 100).toLocaleString("en-US", { style: "currency", currency: "USD" });
