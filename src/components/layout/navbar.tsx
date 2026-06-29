"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Search, ShieldCheck, ShoppingBag, User, X } from "lucide-react";
import { site } from "@/lib/site";
import { useCart } from "@/components/providers/cart-provider";
import { useAuth } from "@/components/providers/auth-provider";
import { useMiniCart } from "@/components/cart/mini-cart-context";
import { TickLogo } from "@/components/brand/tick-logo";
import { cn } from "@/lib/utils";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");
}

export function Navbar() {
  const pathname = usePathname();
  const { totalQty, hydrated } = useCart();
  const { user, isAdmin, hydrated: authReady, logout } = useAuth();
  const { setOpen: setCartOpen } = useMiniCart();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const cartCount = hydrated ? totalQty : 0;

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-line bg-carbon/92 backdrop-blur-md transition-colors duration-300",
        scrolled ? "shadow-[0_18px_40px_-34px_rgba(0,0,0,1)]" : ""
      )}
    >
      <div className="shell flex h-16 items-center justify-between gap-4">
        <Link href="/" aria-label="TICK Protein — home" className="shrink-0">
          <TickLogo className="text-xl" />
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {site.nav.map((l) => {
            const active = isActive(pathname, l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                  active ? "text-bone" : "text-muted hover:text-bone"
                )}
              >
                {l.label}
                {active && <motion.span layoutId="nav-underline" className="absolute inset-x-3.5 -bottom-px h-0.5 rounded-full bg-tick" />}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1">
          {authReady && isAdmin && (
            <Link
              href="/admin"
              className="hidden items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-muted transition-colors hover:text-bone sm:inline-flex"
            >
              <ShieldCheck className="size-4" aria-hidden />
              Admin
            </Link>
          )}

          <Link
            href="/shop"
            aria-label="Search products"
            className="hidden size-10 items-center justify-center rounded-full text-bone transition-colors hover:bg-white/[0.06] sm:inline-flex"
          >
            <Search className="size-[18px]" aria-hidden />
          </Link>

          {authReady && !user && (
            <>
              <Link
                href="/login"
                className="hidden rounded-full px-3 py-2 text-sm font-semibold text-bone transition-colors hover:bg-white/[0.06] sm:inline-flex"
              >
                Sign in
              </Link>
              <Link
                href="/register"
                className="hidden rounded-full border border-white/20 bg-white/[0.03] px-3 py-2 text-sm font-semibold text-bone transition-colors hover:border-tick hover:text-tick lg:inline-flex"
              >
                Create account
              </Link>
            </>
          )}

          <Link
            href={user ? "/account" : "/login"}
            aria-label={user ? "Account" : "Sign in"}
            className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-bone transition-colors hover:bg-white/[0.06]"
          >
            <User className="size-[18px]" aria-hidden />
            <span className="hidden lg:inline">
              {authReady && user ? user.name.split(" ")[0] : "Account"}
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label={`Open cart, ${cartCount} item${cartCount === 1 ? "" : "s"}`}
            className="relative inline-flex size-10 items-center justify-center rounded-full text-bone transition-colors hover:bg-white/[0.06]"
          >
            <ShoppingBag className="size-[19px]" aria-hidden />
            {cartCount > 0 && (
              <motion.span
                key={cartCount}
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 20 }}
                className="tnum absolute -right-0.5 -top-0.5 grid min-w-5 place-items-center rounded-full bg-tick px-1 text-[0.65rem] font-bold leading-5 text-white"
              >
                {cartCount}
              </motion.span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="inline-flex size-10 items-center justify-center rounded-full text-bone transition-colors hover:bg-white/[0.06] md:hidden"
          >
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-line bg-carbon md:hidden"
          >
            <div className="shell flex flex-col py-3">
              {site.nav.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-xl px-3 py-3 text-base font-medium transition-colors",
                    isActive(pathname, l.href) ? "bg-tick text-white" : "text-bone hover:bg-white/[0.06]"
                  )}
                >
                  {l.label}
                </Link>
              ))}
              {authReady && isAdmin && (
                <Link href="/admin" onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 text-base font-medium text-bone hover:bg-white/[0.06]">
                  Admin dashboard
                </Link>
              )}
              <div className="mt-2 border-t border-line pt-2">
                {authReady && user ? (
                  <>
                    <Link href="/account" onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3 text-base font-medium text-bone hover:bg-white/[0.06]">
                      Account
                    </Link>
                    <Link href="/account/orders" onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3 text-base font-medium text-bone hover:bg-white/[0.06]">
                      My orders
                    </Link>
                    <button
                      type="button"
                      onClick={() => { logout(); setOpen(false); }}
                      className="block w-full rounded-xl px-3 py-3 text-left text-base font-medium text-bone hover:bg-white/[0.06]"
                    >
                      Sign out
                    </button>
                  </>
                ) : (
                  <>
                    <Link href="/login" onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3 text-base font-medium text-bone hover:bg-white/[0.06]">
                      Sign in
                    </Link>
                    <Link href="/register" onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3 text-base font-medium text-bone hover:bg-white/[0.06]">
                      Create account
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
