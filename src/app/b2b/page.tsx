import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, Handshake, Phone, Truck, Users } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { B2BForm } from "@/components/b2b/b2b-form";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "B2B & Wholesale",
  description: "Partner with TICK — wholesale supply, corporate orders, and distribution across Jordan. Bulk inquiries only.",
};

const opportunities = [
  { icon: Handshake, title: "Partnerships", body: "Co-branded fridges and stocking deals for gyms and studios that want a protein their members trust." },
  { icon: Truck, title: "Wholesale supply", body: "Reliable, scheduled supply of shakes and puddings at volume rates tailored to your demand." },
  { icon: Users, title: "Corporate orders", body: "Stock the office, the team, or the event with healthy options people actually reach for." },
  { icon: Building2, title: "Distribution", body: "Become a TICK distributor and bring the brand to new areas across the Kingdom." },
];

export default function B2BPage() {
  return (
    <>
      <PageHeader
        eyebrow="For business"
        title="Stock the protein your members ask for."
        description="TICK partners with gyms, markets, cafés, offices and distributors across Jordan. Wholesale and partnership pricing is quoted per volume — share your needs below."
      >
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="#inquiry" className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-tick px-7 text-base font-semibold text-white transition-colors hover:bg-tick-dark">
            Become a Partner
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </Link>
          <Link href="#inquiry" className="inline-flex h-12 items-center justify-center rounded-md border border-white/20 px-7 text-base font-semibold text-bone transition-colors hover:border-tick hover:text-tick">
            Request Bulk Supply
          </Link>
          <a href={site.phoneHref} className="inline-flex h-12 items-center justify-center gap-2 rounded-md border border-white/20 px-7 text-base font-semibold text-bone transition-colors hover:border-tick hover:text-tick">
            <Phone className="size-4" aria-hidden /> Contact Sales
          </a>
        </div>
      </PageHeader>

      <section className="bg-carbon py-20 text-bone sm:py-24">
        <div className="shell">
          <Reveal>
            <SectionHeading
              tone="dark"
              eyebrow="Ways to work together"
              title="Four ways TICK fits your business."
              description="From a single fridge to Kingdom-wide distribution — pick the partnership that matches your volume."
            />
          </Reveal>
        </div>
        <div className="shell mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {opportunities.map((o, i) => {
            const Icon = o.icon;
            return (
              <Reveal key={o.title} delay={i * 0.05}>
                <div className="card-sheen flex h-full flex-col gap-4 rounded-2xl border border-line bg-chalk p-7 shadow-card transition-colors hover:border-tick/45 hover:bg-graphite">
                  <span className="grid size-11 place-items-center rounded-xl bg-tick text-white">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="text-lg font-bold">{o.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-dark">{o.body}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
        <div className="shell mt-8">
          <p className="rounded-2xl border border-line bg-black/35 px-5 py-4 text-sm text-muted-dark">
            Note: B2B pricing isn&apos;t published publicly — every quote is tailored to volume and partnership type.
          </p>
        </div>
      </section>

      <B2BForm />
    </>
  );
}
