"use client";

import { useState } from "react";
import { CheckCircle2, ImagePlus, Lock } from "lucide-react";
import { useStore } from "@/components/providers/store-provider";
import { useAuth } from "@/components/providers/auth-provider";
import { newReview } from "@/lib/reviews";
import { products } from "@/lib/products";
import { PageHeader } from "@/components/layout/page-header";
import { Stars, StarRating } from "@/components/ui/star-rating";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";

export default function ReviewsPage() {
  const { reviews, submitReview } = useStore();
  const { user } = useAuth();
  const [rating, setRating] = useState(5);
  const [photo, setPhoto] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const approved = reviews
    .filter((r) => r.status === "approved")
    .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));

  const avg = approved.length
    ? (approved.reduce((s, r) => s + r.rating, 0) / approved.length).toFixed(1)
    : "—";

  const onPhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2_500_000) return; // keep mock localStorage small
    const reader = new FileReader();
    reader.onload = () => setPhoto(String(reader.result));
    reader.readAsDataURL(file);
  };

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    submitReview(
      newReview({
        name: String(f.get("name") || user?.name || "Anonymous"),
        rating,
        title: String(f.get("title") || "") || undefined,
        body: String(f.get("body")),
        product: String(f.get("product") || "") || undefined,
        photo,
      })
    );
    setDone(true);
    setPhoto(null);
    (e.target as HTMLFormElement).reset();
    setRating(5);
  };

  return (
    <>
      <PageHeader eyebrow="Reviews" title="Real cans, real opinions.">
        <div className="mt-5 flex items-center gap-3">
          <Stars rating={Number(avg) || 0} size={20} />
          <span className="tnum text-lg font-bold">{avg}</span>
          <span className="text-muted">· {approved.length} published reviews</span>
        </div>
      </PageHeader>

      <section className="bg-carbon py-16">
        <div className="shell grid gap-12 lg:grid-cols-[1.6fr_1fr] lg:items-start">
          {/* Public reviews */}
          <div>
            <h2 className="mb-6 text-2xl font-bold tracking-tight">What people are saying</h2>
            {approved.length === 0 ? (
                <p className="rounded-2xl border border-dashed border-line-strong bg-chalk p-10 text-center text-muted">
                No published reviews yet — be the first.
              </p>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2">
                {approved.map((r, i) => (
                  <Reveal key={r.id} delay={(i % 2) * 0.06}>
                    <figure className="lift flex h-full flex-col rounded-2xl border border-line bg-chalk p-6 shadow-card">
                      <Stars rating={r.rating} />
                      {r.photo && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={r.photo} alt="" className="mt-4 h-40 w-full rounded-xl object-cover" />
                      )}
                      {r.title && <figcaption className="mt-4 text-lg font-bold tracking-tight">{r.title}</figcaption>}
                      <blockquote className="mt-2 flex-1 text-sm leading-relaxed text-muted">“{r.body}”</blockquote>
                      <div className="mt-5 flex items-center gap-3 border-t border-line pt-4 text-sm">
                <span className="grid size-9 place-items-center rounded-full bg-black font-display font-bold text-bone">{r.name.charAt(0)}</span>
                        <div>
                          <p className="font-semibold leading-tight">{r.name}</p>
                          {r.product && <p className="text-xs text-muted">{r.product}</p>}
                        </div>
                      </div>
                    </figure>
                  </Reveal>
                ))}
              </div>
            )}
          </div>

          {/* Submit form */}
          <div className="lg:sticky lg:top-24">
            {done ? (
              <div className="flex flex-col items-start rounded-2xl border border-line bg-chalk p-7 shadow-card">
                <CheckCircle2 className="size-9 text-success" aria-hidden />
                <h2 className="mt-4 text-2xl font-bold tracking-tight">Thanks for the review!</h2>
                <p className="mt-2 text-sm text-muted">It&apos;s been submitted for approval and will appear here once our team publishes it.</p>
                <button onClick={() => setDone(false)} className="mt-4 text-sm font-semibold text-tick hover:underline">Write another</button>
              </div>
            ) : (
              <form onSubmit={submit} className="rounded-2xl border border-line bg-chalk p-7 shadow-card">
                <h2 className="text-2xl font-bold tracking-tight">Leave a review</h2>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-muted">
                  <Lock className="size-3.5" aria-hidden /> Reviews are moderated before they appear publicly.
                </p>

                <div className="mt-5 space-y-4">
                  <div>
                    <Label>Your rating</Label>
                    <StarRating value={rating} onChange={setRating} />
                  </div>
                  <div>
                    <Label htmlFor="name" required>Name</Label>
                    <Input id="name" name="name" required defaultValue={user?.name} />
                  </div>
                  <div>
                    <Label htmlFor="product">Product</Label>
                    <Select id="product" name="product" defaultValue="">
                      <option value="">General</option>
                      {products.map((p) => <option key={p.id} value={p.name}>{p.name}</option>)}
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="title">Title</Label>
                    <Input id="title" name="title" placeholder="Sum it up" />
                  </div>
                  <div>
                    <Label htmlFor="body" required>Review</Label>
                    <Textarea id="body" name="body" required placeholder="What did you think?" />
                  </div>
                  <div>
                    <Label htmlFor="photo">Photo (optional)</Label>
                    <label htmlFor="photo" className="flex cursor-pointer items-center gap-2 rounded-md border border-dashed border-line-strong px-4 py-3 text-sm text-muted transition-colors hover:border-tick/60">
                      <ImagePlus className="size-4" aria-hidden />
                      {photo ? "Photo added — tap to replace" : "Add a photo"}
                      <input id="photo" type="file" accept="image/*" className="sr-only" onChange={onPhoto} />
                    </label>
                  </div>
                  <Button type="submit" size="lg" className="w-full">Submit review</Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
