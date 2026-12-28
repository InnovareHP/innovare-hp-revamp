"use client";

import FooterBar from "@/components/LandingPage/shared/FooterBar";
import Navigation from "@/components/LandingPage/Navigation/Navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { feeCents, usd } from "@/lib/payFee";
import { useState } from "react";
import Turnstile from "react-turnstile";
import { toast } from "sonner";

const PORTAL_URL = process.env.NEXT_PUBLIC_STRIPE_PORTAL_URL;

const PayPage = () => {
  const [amount, setAmount] = useState("");
  const [interval, setInterval] = useState<"one-time" | "monthly">("one-time");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [business, setBusiness] = useState("");
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const cents = Math.round(Number(amount) * 100);
  const valid = Number.isFinite(cents) && cents >= 100;
  const fee = valid ? feeCents(cents) : 0;
  const per = interval === "monthly" ? " / month" : "";

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return toast.error("Please complete the security check.");
    setLoading(true);
    try {
      const res = await fetch("/api/pay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount, interval, name, business, email, turnstileToken: token }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) throw new Error(data.error ?? "Could not start checkout");
      window.location.href = data.url;
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not start checkout");
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col bg-white text-ink">
      <Navigation isFieldNotes={true} />

      <main id="main-content" className="flex flex-1 flex-col" tabIndex={-1}>
        <header className="bg-brand-deep pt-28 pb-14 text-white sm:pt-32">
          <div className="hp-container">
            <h1 className="text-[clamp(1.875rem,6vw,3.5rem)] leading-[1.15] font-semibold">
              Make a <span className="font-bold text-brand-glow">Payment</span>
            </h1>
            <p className="mt-4 text-white/70">Secure checkout powered by Stripe.</p>
          </div>
        </header>

        <section className="hp-container flex flex-1 items-center justify-center py-12 sm:py-16">
          <form onSubmit={submit} className="w-full max-w-md space-y-5">
            <div className="space-y-2">
              <Label htmlFor="amount">Amount (USD)</Label>
              <Input
                id="amount"
                type="number"
                inputMode="decimal"
                min="1"
                max="100000"
                step="0.01"
                required
                placeholder="500"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </div>

            <fieldset className="space-y-2">
              <legend className="text-sm font-medium">Frequency</legend>
              <div className="grid grid-cols-2 gap-2">
                {(["one-time", "monthly"] as const).map((opt) => (
                  <label
                    key={opt}
                    className={`cursor-pointer rounded-md border px-4 py-3 text-center text-sm has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand ${
                      interval === opt ? "border-brand bg-brand/10 font-semibold" : "border-input"
                    }`}
                  >
                    <input
                      type="radio"
                      name="interval"
                      value={opt}
                      checked={interval === opt}
                      onChange={() => setInterval(opt)}
                      className="sr-only"
                    />
                    {opt === "one-time" ? "One-time" : "Monthly"}
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="space-y-2">
              <Label htmlFor="name">Full name <span aria-hidden className="text-destructive">*</span></Label>
              <Input id="name" required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="business">Business name <span aria-hidden className="text-destructive">*</span></Label>
              <Input
                id="business"
                required
                autoComplete="organization"
                value={business}
                onChange={(e) => setBusiness(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email <span aria-hidden className="text-destructive">*</span></Label>
              <Input
                id="email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            {valid && (
              <p aria-live="polite" className="rounded-md bg-muted px-4 py-3 text-sm">
                {fee
                  ? `${usd(cents)} + ${usd(fee)} processing fee = `
                  : ""}
                <strong>
                  {usd(cents + fee)}
                  {per}
                </strong>
              </p>
            )}

            <Turnstile
              sitekey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? ""}
              theme="light"
              size="flexible"
              onVerify={setToken}
              onExpire={() => setToken(null)}
              onError={() => setToken(null)}
            />

            <Button type="submit" className="w-full" disabled={loading || !valid}>
              {loading ? "Redirecting…" : "Pay"}
            </Button>

            {PORTAL_URL && (
              <p className="text-center text-sm">
                <a href={PORTAL_URL} className="underline">
                  Manage my payments
                </a>
              </p>
            )}
          </form>
        </section>
      </main>

      <FooterBar />
    </div>
  );
};

export default PayPage;
