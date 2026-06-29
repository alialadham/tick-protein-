import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AppProviders } from "@/components/providers/app-providers";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { MiniCart } from "@/components/cart/mini-cart";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    default: `${site.fullName} — ${site.slogan}`,
    template: `%s · ${site.fullName}`,
  },
  description: site.shortPitch,
  metadataBase: new URL("https://tickprotein.jo"),
  openGraph: {
    title: `${site.fullName} — ${site.slogan}`,
    description: site.shortPitch,
    locale: "en_JO",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#15120f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className="h-full"
    >
      <body className="flex min-h-full flex-col">
        <div className="grain pointer-events-none fixed inset-0 z-[45] opacity-[0.045] mix-blend-screen" aria-hidden />
        <AppProviders>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[1001] focus:rounded-full focus:bg-carbon focus:px-4 focus:py-2 focus:text-sm focus:text-bone"
          >
            Skip to content
          </a>
          <AnnouncementBar />
          <Navbar />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <MiniCart />
        </AppProviders>
      </body>
    </html>
  );
}
