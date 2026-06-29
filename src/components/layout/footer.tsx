import Link from "next/link";
import { Heart, Phone, Wallet } from "lucide-react";
import { site } from "@/lib/site";
import { TickLogo } from "@/components/brand/tick-logo";

const columns = [
  {
    title: "Shop",
    links: [
      { label: "All products", href: "/shop" },
      { label: "Protein Shakes", href: "/shop/shake-strawberry-chia" },
      { label: "Protein Puddings", href: "/shop/pudding-lotus" },
      { label: "Find a store", href: "/locations" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "B2B & wholesale", href: "/b2b" },
      { label: "Reviews", href: "/reviews" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Sign in", href: "/login" },
      { label: "Create account", href: "/register" },
      { label: "My orders", href: "/account/orders" },
      { label: "Cart", href: "/cart" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-black text-bone">
      <div className="shell grid gap-12 py-16 lg:grid-cols-[1.4fr_2fr]">
        <div>
          <TickLogo className="text-2xl" />
          <p className="mt-5 max-w-sm font-display text-3xl font-bold leading-[1.05] tracking-tight">
            {site.slogan}
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">{site.shortPitch}</p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={site.phoneHref}
              className="inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-sm transition-colors hover:border-tick hover:text-tick"
            >
              <Phone className="size-4" aria-hidden /> {site.phone}
            </a>
            <span className="inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-sm text-muted">
              <Wallet className="size-4 text-ember" aria-hidden /> Zain Cash {site.zainCash}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="eyebrow mb-4 text-muted">{col.title}</h3>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-sm text-bone/90 transition-colors hover:text-tick">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-graphite-2">
        <div className="shell flex flex-col items-center justify-between gap-3 py-6 text-xs text-muted sm:flex-row">
          <p className="inline-flex items-center gap-1.5">
            © {new Date().getFullYear()} TICK Protein. Made with <Heart className="size-3 text-tick" aria-hidden /> in {site.city}.
          </p>
          <div className="flex gap-4">
            {site.social.map((s) => (
              s.href ? (
                <a key={s.label} href={s.href} className="transition-colors hover:text-bone">
                  {s.label}
                </a>
              ) : (
                <span key={s.label} className="text-muted/80" title="Coming soon">
                  {s.label}
                </span>
              )
            ))}
          </div>
        </div>
      </div>
      <div className="bg-tick py-3 text-center font-display text-sm font-extrabold uppercase tracking-[0.14em] text-white sm:text-base">
        High protein. Great taste. Convenient healthy options.
      </div>
    </footer>
  );
}
