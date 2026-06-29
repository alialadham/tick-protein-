import Link from "next/link";
import { TickLogo } from "@/components/brand/tick-logo";

export default function NotFound() {
  return (
    <div className="bg-bone">
      <div className="shell flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
        <TickLogo className="text-2xl" />
        <p className="tnum mt-8 font-display text-7xl font-extrabold tracking-tight text-tick">404</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight">This page didn&apos;t make the cut.</h1>
        <p className="mt-2 max-w-sm text-muted">The page you&apos;re after isn&apos;t here — but your next protein hit is.</p>
        <div className="mt-6 flex gap-3">
          <Link href="/" className="inline-flex h-12 items-center rounded-full bg-tick px-7 font-semibold text-white transition-colors hover:bg-tick-dark">Back home</Link>
          <Link href="/shop" className="inline-flex h-12 items-center rounded-full border border-carbon/25 px-7 font-semibold text-carbon transition-colors hover:bg-carbon hover:text-bone">Shop</Link>
        </div>
      </div>
    </div>
  );
}
