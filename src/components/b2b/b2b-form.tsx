"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { useAuth } from "@/components/providers/auth-provider";
import { useStore } from "@/components/providers/store-provider";
import type { Inquiry } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

const BUSINESS_TYPES = ["Gym", "Café / Market", "Supplement store", "Corporate / Office", "Distributor", "Other"];
const QUANTITIES = ["Under 100 / month", "100–300 / month", "300–600 / month", "600–1,000 / month", "1,000+ / month"];

export function B2BForm() {
  const { user } = useAuth();
  const { submitInquiry, inquiries } = useStore();
  const [done, setDone] = useState(false);

  const myInquiries = user ? inquiries.filter((q) => q.userId === user.id) : [];

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const inquiry: Inquiry = {
      id: `inq-${Date.now().toString(36)}`,
      company: String(f.get("company")),
      contact: String(f.get("contact")),
      email: String(f.get("email")),
      phone: String(f.get("phone")),
      businessType: String(f.get("businessType")),
      monthlyQty: String(f.get("monthlyQty")),
      message: String(f.get("message") || ""),
      status: "New",
      userId: user?.id ?? null,
      createdAt: new Date().toISOString(),
    };
    submitInquiry(inquiry);
    setDone(true);
    window.scrollTo({ top: document.getElementById("inquiry")?.offsetTop ?? 0, behavior: "smooth" });
  };

  return (
    <section id="inquiry" className="border-t border-line bg-carbon py-20 sm:py-24">
      <div className="shell grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-start">
        <div>
          <p className="eyebrow text-tick">Bulk purchasing</p>
          <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-bone sm:text-5xl">Tell us what you need.</h2>
          <p className="mt-4 max-w-md text-lg text-muted">
            We tailor wholesale pricing to volume and partnership type — no fixed public rates. Send a few details and we&apos;ll come back with a quote.
          </p>

          {user?.role === "business" && myInquiries.length > 0 && (
            <div className="mt-8 rounded-2xl border border-line bg-chalk p-5 shadow-card">
              <h3 className="text-sm font-bold">Your inquiries</h3>
              <ul className="mt-3 space-y-2">
                {myInquiries.map((q) => (
                  <li key={q.id} className="flex items-center justify-between text-sm">
                    <span className="text-muted">{q.monthlyQty}</span>
                    <Badge variant="red">{q.status}</Badge>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {done ? (
          <div className="flex flex-col items-start rounded-2xl border border-line bg-chalk p-8 shadow-card">
            <CheckCircle2 className="size-10 text-success" aria-hidden />
            <h3 className="mt-4 text-2xl font-bold tracking-tight">Inquiry received.</h3>
            <p className="mt-2 text-muted">Our wholesale team will reach out within two business days. {user ? "You can track its status in your account." : ""}</p>
            <button onClick={() => setDone(false)} className="mt-5 text-sm font-semibold text-tick hover:underline">Submit another</button>
          </div>
        ) : (
          <form onSubmit={submit} className="rounded-2xl border border-line bg-chalk p-7 shadow-card">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="company" required>Company name</Label>
                <Input id="company" name="company" required defaultValue={user?.company} />
              </div>
              <div>
                <Label htmlFor="contact" required>Contact person</Label>
                <Input id="contact" name="contact" required defaultValue={user?.name} />
              </div>
              <div>
                <Label htmlFor="email" required>Email</Label>
                <Input id="email" name="email" type="email" required defaultValue={user?.email} />
              </div>
              <div>
                <Label htmlFor="phone" required>Phone number</Label>
                <Input id="phone" name="phone" type="tel" required defaultValue={user?.phone} placeholder="07XXXXXXXX" />
              </div>
              <div>
                <Label htmlFor="businessType" required>Business type</Label>
                <Select id="businessType" name="businessType" required defaultValue="">
                  <option value="" disabled>Select type</option>
                  {BUSINESS_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                </Select>
              </div>
              <div>
                <Label htmlFor="monthlyQty" required>Expected monthly quantity</Label>
                <Select id="monthlyQty" name="monthlyQty" required defaultValue="">
                  <option value="" disabled>Select volume</option>
                  {QUANTITIES.map((q) => <option key={q} value={q}>{q}</option>)}
                </Select>
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" name="message" placeholder="Tell us about your branches, timeline, or partnership idea." />
              </div>
            </div>
            <Button type="submit" size="lg" className="mt-5 w-full">Send inquiry</Button>
          </form>
        )}
      </div>
    </section>
  );
}
