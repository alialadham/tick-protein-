"use client";

import { useState } from "react";
import { CheckCircle2, Mail, MessageCircle, Phone, Wallet } from "lucide-react";
import { useToast } from "@/components/providers/toast-provider";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { site } from "@/lib/site";

export default function ContactPage() {
  const { toast } = useToast();
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    toast("Message sent — we'll reply by email soon.");
    (e.target as HTMLFormElement).reset();
  };

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Talk to TICK."
        description="Questions about an order, a flavor, or stocking TICK? We're quick to reply."
      />

      <section className="bg-carbon py-16">
        <div className="shell grid gap-10 lg:grid-cols-2 lg:items-start">
          {/* Methods */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight">Reach us directly</h2>
            <a href={site.phoneHref} className="flex items-center gap-4 rounded-2xl border border-line bg-chalk p-5 shadow-card transition-colors hover:border-tick">
              <span className="grid size-12 place-items-center rounded-xl bg-tick text-white"><Phone className="size-5" aria-hidden /></span>
              <span>
                <span className="block text-sm text-muted">Call us</span>
                <span className="tnum block text-lg font-bold">{site.phone}</span>
              </span>
            </a>

            {site.whatsappHref ? (
              <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-2xl border border-line bg-chalk p-5 shadow-card transition-colors hover:border-tick">
                <span className="grid size-12 place-items-center rounded-xl bg-success text-white"><MessageCircle className="size-5" aria-hidden /></span>
                <span>
                  <span className="block text-sm text-muted">WhatsApp</span>
                  <span className="block text-lg font-bold">Message us</span>
                </span>
              </a>
            ) : (
              <a href={site.phoneHref} className="flex items-center gap-4 rounded-2xl border border-dashed border-line-strong bg-chalk/60 p-5 transition-colors hover:border-tick">
                <span className="grid size-12 place-items-center rounded-xl bg-line-strong text-bone"><MessageCircle className="size-5" aria-hidden /></span>
                <span>
                  <span className="block text-sm text-muted">WhatsApp</span>
                  <span className="block font-semibold">Coming soon</span>
                  <span className="block text-xs text-muted">Tap here to call us instead.</span>
                </span>
              </a>
            )}

            <a href={site.emailHref} className="flex items-center gap-4 rounded-2xl border border-line bg-chalk p-5 shadow-card transition-colors hover:border-tick">
              <span className="grid size-12 place-items-center rounded-xl bg-black text-bone"><Mail className="size-5" aria-hidden /></span>
              <span>
                <span className="block text-sm text-muted">Email</span>
                <span className="block text-lg font-bold">{site.email}</span>
              </span>
            </a>

            <div className="flex items-center gap-4 rounded-2xl border border-line bg-chalk p-5 shadow-card">
              <span className="grid size-12 place-items-center rounded-xl bg-ember text-black"><Wallet className="size-5" aria-hidden /></span>
              <span>
                <span className="block text-sm text-muted">Zain Cash</span>
                <span className="tnum block text-lg font-bold">{site.zainCash}</span>
                <span className="block text-xs text-muted">Reference your order code when paying.</span>
              </span>
            </div>

            <div className="rounded-2xl border border-line bg-chalk p-5 shadow-card">
              <p className="text-sm text-muted">Follow us</p>
              <div className="mt-2 flex gap-4">
                {site.social.map((s) => (
                  s.href ? (
                    <a key={s.label} href={s.href} className="font-semibold transition-colors hover:text-tick">{s.label}</a>
                  ) : (
                    <span key={s.label} className="font-semibold text-muted" title="Coming soon">{s.label}</span>
                  )
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          {sent ? (
            <div className="flex flex-col items-start rounded-2xl border border-line bg-chalk p-8 shadow-card">
              <CheckCircle2 className="size-10 text-success" aria-hidden />
              <h2 className="mt-4 text-2xl font-bold tracking-tight">Message sent.</h2>
              <p className="mt-2 text-muted">Thanks for reaching out — we&apos;ll get back to you by email.</p>
              <button onClick={() => setSent(false)} className="mt-5 text-sm font-semibold text-tick hover:underline">Send another</button>
            </div>
          ) : (
            <form onSubmit={submit} className="rounded-2xl border border-line bg-chalk p-7 shadow-card">
              <h2 className="mb-5 text-2xl font-bold tracking-tight">Send us a message</h2>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="cname" required>Name</Label>
                  <Input id="cname" name="name" required autoComplete="name" />
                </div>
                <div>
                  <Label htmlFor="cemail" required>Email</Label>
                  <Input id="cemail" name="email" type="email" required autoComplete="email" />
                </div>
                <div>
                  <Label htmlFor="cmsg" required>Message</Label>
                  <Textarea id="cmsg" name="message" required placeholder="How can we help?" className="min-h-36" />
                </div>
                <Button type="submit" size="lg" className="w-full">Send message</Button>
              </div>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
