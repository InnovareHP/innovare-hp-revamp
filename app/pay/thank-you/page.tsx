import FooterBar from "@/components/LandingPage/shared/FooterBar";
import Navigation from "@/components/LandingPage/Navigation/Navigation";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Payment Received | Innovare HP",
  robots: { index: false, follow: false },
};

const PORTAL_URL = process.env.NEXT_PUBLIC_STRIPE_PORTAL_URL;

const page = () => (
  <div className="flex min-h-screen flex-col bg-white text-ink">
    <Navigation isFieldNotes={true} />
    <main id="main-content" className="hp-container flex flex-1 flex-col items-center justify-center pt-36 pb-20 text-center">
      <h1 className="text-[clamp(1.875rem,6vw,3rem)] font-semibold">Thank you, payment received</h1>
      <p className="mt-4 text-muted-foreground">Stripe has emailed your receipt.</p>
      <div className="mt-8 flex justify-center gap-6 text-sm underline">
        <Link href="/">Back to home</Link>
        {PORTAL_URL && <a href={PORTAL_URL}>Manage my payments</a>}
      </div>
    </main>
    <FooterBar />
  </div>
);

export default page;
