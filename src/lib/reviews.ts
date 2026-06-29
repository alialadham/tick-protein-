import type { Review } from "./types";

// Seed reviews. Approved ones show publicly; the pending one demonstrates the
// admin moderation queue. Submitted reviews always start as "pending".
export const SEED_REVIEWS: Review[] = [
  {
    id: "rev-001",
    name: "Lara H.",
    rating: 5,
    title: "My gym bag staple",
    body: "The strawberry chia shake is the only one I've found in Amman that doesn't taste like a supplement. 32g protein and it's genuinely a treat after lifting.",
    product: "Protein Shake",
    status: "approved",
    featured: true,
    createdAt: "2026-05-02T09:20:00.000Z",
  },
  {
    id: "rev-002",
    name: "Omar K.",
    rating: 5,
    title: "Pudding > cheat meal",
    body: "Lotus pudding hits the dessert craving completely and I still hit my macros. Bought 12, the bulk price made it cheaper than buying 10.",
    product: "Protein Pudding",
    status: "approved",
    featured: true,
    createdAt: "2026-05-11T18:05:00.000Z",
  },
  {
    id: "rev-003",
    name: "Dana S.",
    rating: 4,
    title: "Coffee flavor is dangerous",
    body: "Replaced my afternoon latte with the coffee shake. Same kick, way more protein. Would love an even bigger can.",
    product: "Protein Shake",
    status: "approved",
    featured: true,
    createdAt: "2026-05-19T13:40:00.000Z",
  },
  {
    id: "rev-004",
    name: "Yousef A.",
    rating: 5,
    title: "Coach approved",
    body: "I stock these at the gym front desk now. Members ask for the Oreo pudding by name. Quality is consistent every batch.",
    product: "Protein Pudding",
    status: "approved",
    featured: false,
    createdAt: "2026-06-01T07:15:00.000Z",
  },
  {
    id: "rev-005",
    name: "Reem T.",
    rating: 5,
    title: "Free delivery got me",
    body: "Ordered 8 to unlock free delivery and now it's a monthly habit. Hazelnut chocolate is the move.",
    product: "Protein Shake",
    status: "approved",
    featured: false,
    createdAt: "2026-06-10T20:30:00.000Z",
  },
  {
    id: "rev-006",
    name: "Hidden Tester",
    rating: 5,
    title: "Pending example",
    body: "This review is seeded as pending so you can try approving it from the admin dashboard.",
    product: "Protein Pudding",
    status: "pending",
    featured: false,
    createdAt: "2026-06-22T11:00:00.000Z",
  },
];

export function newReview(
  data: Pick<Review, "name" | "rating" | "body"> &
    Partial<Pick<Review, "title" | "product" | "photo">>
): Review {
  return {
    id: `rev-${Date.now().toString(36)}`,
    name: data.name,
    rating: data.rating,
    title: data.title,
    body: data.body,
    product: data.product,
    photo: data.photo ?? null,
    status: "pending",
    featured: false,
    createdAt: new Date().toISOString(),
  };
}
