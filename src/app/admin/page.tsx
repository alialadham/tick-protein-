"use client";

import { useState } from "react";
import { Check, LogOut, Package, ShieldCheck, Star, Users, Wallet, X } from "lucide-react";
import { useAuth } from "@/components/providers/auth-provider";
import { useStore } from "@/components/providers/store-provider";
import { products } from "@/lib/products";
import { locations, LOCATION_CATEGORIES } from "@/lib/locations";
import { ORDER_STATUSES, type OrderStatus } from "@/lib/types";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/account/status-badge";
import { Stars } from "@/components/ui/star-rating";
import { TickLogo } from "@/components/brand/tick-logo";
import { formatJOD } from "@/lib/utils";

export default function AdminPage() {
  const { isAdmin, hydrated } = useAuth();
  if (!hydrated) {
    return <div className="shell flex min-h-[60vh] items-center justify-center text-muted">Loading…</div>;
  }
  return isAdmin ? <Dashboard /> : <AdminLogin />;
}

function AdminLogin() {
  const { login, user, logout } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = login(email, password);
    if (!res.ok) setError(res.error ?? "Sign in failed.");
  };

  return (
    <div className="bg-carbon text-bone">
      <div className="shell flex min-h-[80vh] items-center justify-center py-16">
        <div className="w-full max-w-md">
          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-carbon px-4 py-2 text-sm font-semibold text-bone">
              <ShieldCheck className="size-4 text-tick" aria-hidden /> Admin
            </span>
            <h1 className="mt-6 text-3xl font-extrabold tracking-tight">Staff sign in</h1>
            <p className="mt-2 text-sm text-muted">Restricted area. Use the admin demo account to explore.</p>
          </div>

          {user && user.role !== "admin" ? (
            <div className="card-sheen mt-8 rounded-3xl border border-line bg-chalk p-7 text-center shadow-card">
              <p className="text-sm">
                You&apos;re signed in as <span className="font-semibold">{user.name}</span> ({user.role}), which can&apos;t access admin.
              </p>
              <button onClick={logout} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-tick hover:underline">
                <LogOut className="size-4" aria-hidden /> Switch account
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="card-sheen mt-8 space-y-4 rounded-3xl border border-line bg-chalk p-7 shadow-card">
              {error && <p role="alert" className="rounded-xl bg-tick/10 px-4 py-3 text-sm text-tick-dark">{error}</p>}
              <div>
                <Label htmlFor="aemail" required>Email</Label>
                <Input id="aemail" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <div>
                <Label htmlFor="apass" required>Password</Label>
                <Input id="apass" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
              </div>
              <Button type="submit" size="lg" className="w-full">Sign in</Button>
              <p className="text-center text-xs text-muted">Demo: admin@tick.jo · admin1234</p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value }: { icon: typeof Package; label: string; value: string }) {
  return (
    <div className="card-sheen rounded-2xl border border-line bg-chalk p-5 shadow-card">
      <Icon className="size-5 text-tick" aria-hidden />
      <p className="eyebrow mt-3 text-muted">{label}</p>
      <p className="tnum mt-1 text-2xl font-extrabold tracking-tight">{value}</p>
    </div>
  );
}

function Dashboard() {
  const { user, users, logout } = useAuth();
  const { orders, reviews, inquiries, updateOrderStatus, setReviewStatus, setInquiryStatus } = useStore();

  const revenue = orders.filter((o) => o.status !== "Cancelled").reduce((s, o) => s + o.total, 0);
  const pendingReviews = reviews.filter((r) => r.status === "pending");
  const publishedReviews = reviews.filter((r) => r.status === "approved");
  const openInquiries = inquiries.filter((q) => q.status === "New" || q.status === "In Review");
  const customers = users.filter((u) => u.role !== "admin");

  return (
    <div className="bg-carbon text-bone">
      <section className="border-b border-line bg-black/35">
        <div className="shell flex flex-wrap items-center justify-between gap-4 py-10">
          <div>
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-tick">
              <ShieldCheck className="size-4" aria-hidden /> Admin dashboard
            </span>
            <h1 className="mt-2 text-4xl font-extrabold tracking-tight">TICK control room</h1>
          </div>
          <div className="flex items-center gap-3">
            <TickLogo className="text-lg" />
            <button onClick={logout} className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.03] px-4 py-2.5 text-sm font-semibold text-bone transition-colors hover:border-tick hover:text-tick">
              <LogOut className="size-4" aria-hidden /> Sign out {user?.name.split(" ")[0]}
            </button>
          </div>
        </div>
      </section>

      <div className="shell py-10">
        <Tabs defaultValue="overview">
          <div className="no-scrollbar -mx-1 overflow-x-auto pb-2">
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="orders">Orders</TabsTrigger>
              <TabsTrigger value="customers">Customers</TabsTrigger>
              <TabsTrigger value="inquiries">Inquiries</TabsTrigger>
              <TabsTrigger value="reviews">Reviews</TabsTrigger>
              <TabsTrigger value="products">Products</TabsTrigger>
              <TabsTrigger value="locations">Locations</TabsTrigger>
            </TabsList>
          </div>

          {/* Overview */}
          <TabsContent value="overview" className="mt-8">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <StatCard icon={Package} label="Orders" value={String(orders.length)} />
              <StatCard icon={Wallet} label="Revenue" value={formatJOD(revenue)} />
              <StatCard icon={Users} label="Customers" value={String(customers.length)} />
              <StatCard icon={Star} label="Pending reviews" value={String(pendingReviews.length)} />
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="card-sheen rounded-2xl border border-line bg-chalk p-6 shadow-card">
                <h3 className="font-bold">Orders by status</h3>
                <ul className="mt-3 space-y-2 text-sm">
                  {ORDER_STATUSES.map((s) => {
                    const count = orders.filter((o) => o.status === s).length;
                    return (
                      <li key={s} className="flex items-center justify-between">
                        <StatusBadge status={s} />
                        <span className="tnum font-semibold">{count}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
              <div className="card-sheen rounded-2xl border border-line bg-chalk p-6 shadow-card">
                <h3 className="font-bold">To action</h3>
                <ul className="mt-3 space-y-2 text-sm text-muted">
                  <li className="flex justify-between"><span>Open B2B inquiries</span><span className="tnum font-semibold text-bone">{openInquiries.length}</span></li>
                  <li className="flex justify-between"><span>Reviews awaiting moderation</span><span className="tnum font-semibold text-bone">{pendingReviews.length}</span></li>
                  <li className="flex justify-between"><span>Orders pending confirmation</span><span className="tnum font-semibold text-bone">{orders.filter((o) => o.status === "Pending").length}</span></li>
                </ul>
              </div>
            </div>
          </TabsContent>

          {/* Orders */}
          <TabsContent value="orders" className="mt-8 space-y-3">
            {orders.length === 0 && <Empty label="No orders yet." />}
            {orders.map((o) => (
              <div key={o.code} className="card-sheen rounded-2xl border border-line bg-chalk p-5 shadow-card">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="tnum font-bold">{o.code}</p>
                    <p className="text-sm text-muted">{o.customer.name} · {o.customer.phone}</p>
                    <p className="text-xs text-muted">{new Date(o.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })} · {o.customer.area} · {o.paymentMethod}</p>
                  </div>
                  <div className="text-right">
                    <p className="tnum text-lg font-extrabold">{formatJOD(o.total)}</p>
                    <p className="tnum text-xs text-muted">{o.totalQty} cans</p>
                  </div>
                </div>
                <ul className="mt-3 flex flex-wrap gap-2 text-xs text-muted">
                  {o.items.map((l, i) => (
                    <li key={i} className="inline-flex items-center gap-1.5 rounded-md bg-black/35 px-2 py-1">
                      <span className="size-2 rounded-full" style={{ backgroundColor: l.flavorColor }} aria-hidden />
                      {l.qty}× {l.name} · {l.flavorName}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex items-center gap-3 border-t border-line pt-4">
                  <Label htmlFor={`st-${o.code}`} className="mb-0 text-xs text-muted">Status</Label>
                  <div className="w-52">
                    <Select id={`st-${o.code}`} value={o.status} onChange={(e) => updateOrderStatus(o.code, e.target.value as OrderStatus)}>
                      {ORDER_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                    </Select>
                  </div>
                  <StatusBadge status={o.status} />
                </div>
              </div>
            ))}
          </TabsContent>

          {/* Customers */}
          <TabsContent value="customers" className="mt-8 space-y-3">
            {customers.map((c) => {
              const cOrders = orders.filter((o) => o.userId === c.id);
              const spend = cOrders.reduce((s, o) => s + o.total, 0);
              return (
                <div key={c.id} className="card-sheen flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-chalk p-5 shadow-card">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-full bg-carbon font-display font-bold text-bone">{c.name.charAt(0)}</span>
                    <div>
                      <p className="font-semibold">{c.name} <Badge variant="outline" className="ml-1 capitalize">{c.role}</Badge></p>
                      <p className="text-sm text-muted">{c.email}{c.company ? ` · ${c.company}` : ""}</p>
                    </div>
                  </div>
                  <div className="text-right text-sm">
                    <p className="tnum font-semibold">{cOrders.length} orders</p>
                    <p className="tnum text-muted">{formatJOD(spend)} spent</p>
                  </div>
                </div>
              );
            })}
          </TabsContent>

          {/* Inquiries */}
          <TabsContent value="inquiries" className="mt-8 space-y-3">
            {inquiries.length === 0 && <Empty label="No B2B inquiries yet." />}
            {inquiries.map((q) => (
              <div key={q.id} className="card-sheen rounded-2xl border border-line bg-chalk p-5 shadow-card">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-bold">{q.company}</p>
                    <p className="text-sm text-muted">{q.contact} · {q.email} · {q.phone}</p>
                    <p className="mt-1 text-sm"><span className="text-muted">Type:</span> {q.businessType} · <span className="text-muted">Volume:</span> {q.monthlyQty}</p>
                    {q.message && <p className="mt-2 max-w-xl text-sm text-muted">“{q.message}”</p>}
                  </div>
                  <div className="w-44">
                    <Select value={q.status} onChange={(e) => setInquiryStatus(q.id, e.target.value as typeof q.status)}>
                      {["New", "In Review", "Contacted", "Closed"].map((s) => <option key={s} value={s}>{s}</option>)}
                    </Select>
                  </div>
                </div>
              </div>
            ))}
          </TabsContent>

          {/* Reviews */}
          <TabsContent value="reviews" className="mt-8">
            <h3 className="text-lg font-bold">Awaiting moderation <span className="tnum text-muted">({pendingReviews.length})</span></h3>
            <div className="mt-3 space-y-3">
              {pendingReviews.length === 0 && <Empty label="Nothing to moderate. 🎉" />}
              {pendingReviews.map((r) => (
                <div key={r.id} className="card-sheen rounded-2xl border border-tick/30 bg-chalk p-5 shadow-card">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <Stars rating={r.rating} />
                      {r.title && <p className="mt-2 font-bold">{r.title}</p>}
                      <p className="mt-1 text-sm text-muted">“{r.body}”</p>
                      <p className="mt-2 text-xs text-muted">{r.name}{r.product ? ` · ${r.product}` : ""}</p>
                      {r.photo && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={r.photo} alt="" className="mt-3 h-28 rounded-lg object-cover" />
                      )}
                    </div>
                    <div className="flex shrink-0 flex-col gap-2">
                      <button onClick={() => setReviewStatus(r.id, "approved")} className="inline-flex items-center gap-1.5 rounded-full bg-success px-3.5 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90">
                        <Check className="size-4" aria-hidden /> Approve
                      </button>
                      <button onClick={() => setReviewStatus(r.id, "rejected")} className="inline-flex items-center gap-1.5 rounded-full border border-line-strong px-3.5 py-2 text-sm font-semibold transition-colors hover:border-tick hover:text-tick">
                        <X className="size-4" aria-hidden /> Reject
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <h3 className="mt-8 text-lg font-bold">Published <span className="tnum text-muted">({publishedReviews.length})</span></h3>
            <div className="mt-3 space-y-2">
              {publishedReviews.map((r) => (
                <div key={r.id} className="card-sheen flex items-center justify-between gap-3 rounded-xl border border-line bg-chalk px-4 py-3 text-sm shadow-card">
                  <span className="flex items-center gap-3">
                    <Stars rating={r.rating} size={14} />
                    <span className="font-medium">{r.title ?? r.body.slice(0, 40)}</span>
                    <span className="text-muted">— {r.name}</span>
                  </span>
                  <button onClick={() => setReviewStatus(r.id, "rejected")} className="text-xs font-semibold text-muted transition-colors hover:text-tick">Unpublish</button>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* Products */}
          <TabsContent value="products" className="mt-8 space-y-3">
            {products.map((p) => (
              <div key={p.id} className="card-sheen flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-chalk p-5 shadow-card">
                <div>
                  <p className="font-bold">{p.name}</p>
                  <p className="tnum text-sm text-muted">{p.category} · {p.macros.protein}g protein · {p.macros.calories} kcal</p>
                </div>
                <span className="tnum font-bold">{formatJOD(p.priceUnit)}</span>
              </div>
            ))}
            <p className="text-xs text-muted">Products are defined in <code className="rounded bg-black/35 px-1.5 py-0.5 text-bone">src/lib/products.ts</code> — wire a CMS/Supabase table to make these editable.</p>
          </TabsContent>

          {/* Locations */}
          <TabsContent value="locations" className="mt-8">
            <div className="grid gap-4 sm:grid-cols-3">
              {LOCATION_CATEGORIES.map((cat) => (
                <div key={cat} className="card-sheen rounded-2xl border border-line bg-chalk p-5 shadow-card">
                  <p className="eyebrow text-muted">{cat}</p>
                  <p className="tnum mt-1 text-2xl font-extrabold">{locations.filter((l) => l.category === cat).length}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-muted">Locations live in <code className="rounded bg-black/35 px-1.5 py-0.5 text-bone">src/lib/locations.ts</code> — easy to update, ready to move to a database table.</p>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

function Empty({ label }: { label: string }) {
  return <div className="card-sheen rounded-2xl border border-dashed border-line-strong bg-chalk p-8 text-center text-sm text-muted">{label}</div>;
}
