"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, BriefcaseBusiness, MapPin } from "lucide-react";
import { heroProduct, heroProductSecondary } from "@/lib/products";
import { site } from "@/lib/site";
import { Magnetic } from "@/components/ui/magnetic";

const ease = [0.22, 1, 0.36, 1] as const;

const stats = [
  { value: "32g", label: "Protein per shake" },
  { value: "25g", label: "Protein pudding" },
  { value: "0", label: "Preservatives" },
  { value: "JO", label: "Made in Jordan" },
];

export function Hero() {
  const reduce = useReducedMotion();

  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease },
  });

  return (
    <section className="relative overflow-hidden border-b border-line bg-carbon">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-44 top-10 size-[34rem] rounded-full bg-tick/25 blur-[120px]" />
        <div className="absolute -right-32 top-14 size-[30rem] rounded-full bg-oxblood/80 blur-[120px]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(226,35,26,0.15)_1px,transparent_1px),linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:88px_88px] opacity-25" />
      </div>

      <div className="shell relative grid min-h-[680px] items-center gap-10 py-12 lg:grid-cols-[0.92fr_1.08fr] lg:py-16">
        <div className="relative z-10">
          <motion.p {...rise(0)} className="eyebrow inline-flex items-center gap-2 text-muted">
            <span className="h-px w-8 bg-tick" /> {site.city} · Premium protein
          </motion.p>

          <motion.h1
            {...rise(0.08)}
            className="mt-5 font-display text-[clamp(5rem,15vw,10rem)] font-extrabold italic leading-[0.72] tracking-[-0.05em] text-bone"
          >
            TICK
          </motion.h1>
          <motion.h2
            {...rise(0.12)}
            className="mt-3 font-display text-[clamp(2rem,4.6vw,4.4rem)] font-extrabold uppercase leading-none tracking-tight text-bone"
          >
            Your <span className="text-tick">fitness</span> goals
          </motion.h2>

          <motion.p {...rise(0.18)} className="mt-6 max-w-md text-lg leading-relaxed text-muted">
            High protein. Great taste. Convenient healthy options. Fuel your day with TICK shakes and spoonable protein puddings.
          </motion.p>

          <motion.div {...rise(0.26)} className="mt-8 flex flex-wrap items-center gap-3">
            <Magnetic>
              <Link
                href="/shop"
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-md bg-tick px-8 text-sm font-extrabold uppercase tracking-wide text-white shadow-[0_18px_42px_-18px_rgba(226,35,26,0.95)] transition-colors hover:bg-tick-dark"
              >
                Shop now
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </Link>
            </Magnetic>
            <Link
              href="/locations"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-md border border-white/22 px-6 text-sm font-extrabold uppercase tracking-wide text-bone transition-colors hover:border-tick hover:text-tick"
            >
              <MapPin className="size-4" aria-hidden /> Find TICK near you
            </Link>
            <Link
              href="/b2b"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-md border border-white/22 px-6 text-sm font-extrabold uppercase tracking-wide text-bone transition-colors hover:border-tick hover:text-tick"
            >
              <BriefcaseBusiness className="size-4" aria-hidden /> B2B Bulk Orders
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease }}
          className="relative mx-auto h-[430px] w-full max-w-2xl lg:h-[560px]"
        >
          <div aria-hidden className="absolute inset-x-6 bottom-10 h-32 rounded-full bg-tick/18 blur-3xl" />

          <motion.div
            className="absolute left-0 top-14 h-[68%] w-[48%] -rotate-12"
            animate={reduce ? undefined : { y: [0, -16, 0], rotate: [-12, -10, -12] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <Image
              src={heroProduct.image!}
              alt={heroProduct.name}
              fill
              priority
              sizes="(max-width: 1024px) 44vw, 360px"
              className="object-contain drop-shadow-[0_34px_40px_rgba(0,0,0,0.75)]"
            />
          </motion.div>

          <motion.div
            className="absolute right-0 top-4 h-[86%] w-[58%] rotate-6"
            animate={reduce ? undefined : { y: [0, 18, 0], rotate: [6, 4, 6] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
          >
            <Image
              src={heroProductSecondary.image!}
              alt={heroProductSecondary.name}
              fill
              priority
              sizes="(max-width: 1024px) 52vw, 460px"
              className="object-contain drop-shadow-[0_34px_44px_rgba(0,0,0,0.85)]"
            />
          </motion.div>

          <motion.span
            {...rise(0.5)}
            className="tnum absolute right-4 top-8 rounded-full border border-tick/50 bg-black/72 px-4 py-2 text-sm font-extrabold uppercase text-bone shadow-lift backdrop-blur"
          >
            Gold Standard Whey
          </motion.span>
          <motion.span
            {...rise(0.6)}
            className="tnum absolute bottom-10 left-8 rounded-full bg-tick px-4 py-2 text-sm font-extrabold uppercase text-white shadow-lift"
          >
            2.50 JOD
          </motion.span>
        </motion.div>
      </div>

      <div className="relative border-t border-line bg-black/55">
        <div className="shell grid grid-cols-2 gap-px sm:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.36 + i * 0.06, ease }}
              className="border-x border-line px-5 py-5 text-center"
            >
              <p className="tnum text-2xl font-extrabold text-bone">{s.value}</p>
              <p className="mt-1 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-muted">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
