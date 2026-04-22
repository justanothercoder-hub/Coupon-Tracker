export type Coupon = {
  id: number;
  title: string;
  brand: string;
  category: string;
  couponCode: string;
  discountType: "PERCENTAGE" | "FLAT";
  discountValue: number;
  minimumOrder: number | null;
  expiryDate: string | null;
  used: boolean;
  notes: string | null;
  createdAt: string;
};

export type CouponInput = Omit<Coupon, "id" | "used" | "createdAt">;

const API_URL = "http://localhost:8080/coupons";

export const couponApi = {
  list: async (): Promise<Coupon[]> => {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error("Failed to fetch coupons");
    return res.json();
  },
  suggest: async (q: string): Promise<Coupon[]> => {
    const res = await fetch(`${API_URL}/suggest?q=${encodeURIComponent(q)}`);
    if (!res.ok) throw new Error("Failed to search coupons");
    return res.json();
  },
  create: async (data: CouponInput): Promise<Coupon> => {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Failed to create");
    return res.json();
  },
  update: async (id: number, data: CouponInput): Promise<Coupon> => {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Failed to update");
    return res.json();
  },
  remove: async (id: number): Promise<void> => {
    const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error("Failed to delete");
  },
  markUsed: async (id: number): Promise<Coupon> => {
    const res = await fetch(`${API_URL}/${id}/use`, { method: "PATCH" });
    if (!res.ok) throw new Error("Failed to mark used");
    return res.json();
  },
};

export function daysUntil(dateString: string | null): number {
  if (!dateString) return Infinity;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(dateString);
  return Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}
