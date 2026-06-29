import type { Metadata } from "next";
import Link from "next/link";
import { Award, HeartHandshake, Lightbulb, ShieldCheck, Sparkles, Users } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { TickBullet } from "@/components/brand/tick-logo";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "TICK creates convenient, delicious, nutritious protein products that support active lifestyles across Amman.",
};

const values = [
  { icon: Award, title: "Quality", body: "We deliver products that meet the highest standards of quality, safety, and consistency." },
  { icon: Lightbulb, title: "Innovation", body: "We continuously develop new products and flavors to meet the evolving needs of our customers." },
  { icon: Users, title: "Customer focus", body: "Our customers are at the heart of everything we do, and their satisfaction drives our decisions." },
  { icon: ShieldCheck, title: "Integrity", body: "We conduct our business with honesty, transparency, and accountability." },
  { icon: HeartHandshake, title: "Passion", body: "We believe proper nutrition is the foundation of a healthier, more active life." },
  { icon: Sparkles, title: "Excellence", body: "We strive for excellence in every product, process, and customer experience." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our story"
        title="We make healthy living simple — and genuinely enjoyable."
        description="At TICK, we do more than create protein products. We create convenient, delicious, and nutritious options that support active lifestyles and help people achieve their fitness goals every day."
      >
        <p className="mt-6 font-display text-2xl font-bold tracking-tight text-tick">{site.slogan}</p>
      </PageHeader>

      <section className="bg-carbon py-16">
        <div className="shell">
          <Reveal>
            <p className="max-w-3xl text-xl leading-relaxed text-bone">
              Through quality, innovation, and dedication, we aim to make healthy living simple and enjoyable for everyone — turning the part of the day you used to feel guilty about into part of the plan.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Vision + Mission */}
      <section className="bg-carbon py-20 text-bone sm:py-24">
        <div className="shell grid gap-8 lg:grid-cols-2">
          <Reveal>
            <div className="flex h-full flex-col rounded-3xl border border-graphite-2 bg-graphite p-8">
              <p className="eyebrow text-ember">Vision</p>
              <p className="mt-4 text-2xl font-bold leading-snug tracking-tight">
                To become a leading healthy food and protein brand — empowering people to achieve their fitness and wellness goals through innovative, high-quality, and great-tasting products.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="flex h-full flex-col rounded-3xl border border-graphite-2 bg-graphite p-8">
              <p className="eyebrow text-ember">Mission</p>
              <p className="mt-4 text-2xl font-bold leading-snug tracking-tight">
                We are committed to creating high-protein products that combine exceptional taste, premium quality, and nutritional value — helping our customers reach their goals and maintain a healthy lifestyle.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="bg-carbon py-20 sm:py-24">
        <div className="shell">
          <Reveal>
            <SectionHeading tone="dark" eyebrow="What we stand for" title="Our values" />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <Reveal key={v.title} delay={i * 0.05}>
                  <div className="lift flex h-full flex-col gap-4 rounded-3xl border border-line bg-chalk p-7 shadow-card">
                    <span className="grid size-11 place-items-center rounded-xl bg-tick text-white">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <h3 className="flex items-center gap-2 text-lg font-bold">
                      <TickBullet /> {v.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted">{v.body}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.1}>
            <div className="mt-12 flex flex-wrap gap-3">
              <Link href="/shop" className="inline-flex h-12 items-center rounded-full bg-tick px-7 text-base font-semibold text-white transition-colors hover:bg-tick-dark">
                Shop the range
              </Link>
              <Link href="/b2b" className="inline-flex h-12 items-center rounded-md border border-white/20 px-7 text-base font-semibold text-bone transition-colors hover:border-tick hover:text-tick">
                Partner with us
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
