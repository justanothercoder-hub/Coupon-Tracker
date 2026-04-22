import { useState, useEffect } from "react";
import { CouponInput } from "@/lib/coupon-api";

export function CouponFormModal({ open, initial, onClose, onSubmit }: any) {
  const [formData, setFormData] = useState<CouponInput>({
    title: "", brand: "", category: "Food", couponCode: "", discountType: "PERCENTAGE", discountValue: 0, minimumOrder: null as any, expiryDate: "", notes: ""
  });

  useEffect(() => {
    if (initial) setFormData({ ...initial });
    else setFormData({ title: "", brand: "", category: "Food", couponCode: "", discountType: "PERCENTAGE", discountValue: 0, minimumOrder: "", expiryDate: "", notes: "" });
  }, [initial, open]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
       ...formData,
       discountValue: Number(formData.discountValue),
       minimumOrder: formData.minimumOrder ? Number(formData.minimumOrder) : null,
       expiryDate: formData.expiryDate || null,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="w-full max-w-md rounded-[32px] glass p-6 md:p-8 animate-fade-up border border-white/10 m-auto mt-10 mb-10">
        <h2 className="font-display text-2xl font-semibold mb-6">{initial ? "Edit Coupon" : "Add Coupon"}</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input required placeholder="Brand (e.g. Zomato)" className="input-field" value={formData.brand} onChange={e => setFormData({...formData, brand: e.target.value})} />
            <input required placeholder="Title (e.g. 20% off above ₹299)" className="input-field" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
            <select required className="input-field" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}>
                <option value="Food">🍔 Food</option><option value="Shopping">🛍️ Shopping</option><option value="Travel">✈️ Travel</option><option value="Jewellery">💎 Jewellery</option><option value="Other">🎁 Other</option>
            </select>
            <input required placeholder="Coupon Code (e.g. ZOM20)" className="input-field font-mono" value={formData.couponCode} onChange={e => setFormData({...formData, couponCode: e.target.value})} />
            
            <div className="flex gap-2">
                <select className="input-field w-1/3" value={formData.discountType} onChange={e => setFormData({...formData, discountType: e.target.value as any})}>
                   <option value="PERCENTAGE">% Off</option><option value="FLAT">₹ Flat</option>
                </select>
                <input required type="number" placeholder="Value (e.g. 20)" className="input-field flex-1" value={formData.discountValue || ""} onChange={e => setFormData({...formData, discountValue: e.target.value as any})} />
            </div>

            <input type="number" placeholder="Min Order (Optional)" className="input-field" value={formData.minimumOrder || ""} onChange={e => setFormData({...formData, minimumOrder: e.target.value as any})} />
            
            <label className="text-xs text-muted-foreground mt-2 mb-[-8px]">Expiry Date (Optional)</label>
            <input type="date" className="input-field" value={formData.expiryDate || ""} onChange={e => setFormData({...formData, expiryDate: e.target.value})} />
            <textarea placeholder="Notes (Optional)" className="input-field min-h-[80px]" value={formData.notes || ""} onChange={e => setFormData({...formData, notes: e.target.value})} />

            <div className="flex justify-end gap-3 mt-4">
                <button type="button" onClick={onClose} className="px-5 py-2.5 rounded-xl font-medium border border-white/10 hover:bg-white/5 disabled:opacity-50">Cancel</button>
                <button type="submit" className="px-5 py-2.5 rounded-xl font-semibold bg-gradient-brand text-white hover:brightness-110 active:scale-95 transition-all">Save Coupon</button>
            </div>
        </form>
      </div>
      <style>{`
        .input-field {
            width: 100%;
            background: rgba(0,0,0,0.3);
            border: 1px solid rgba(255,255,255,0.05);
            padding: 12px 16px;
            border-radius: 12px;
            outline: none;
            color: white;
            transition: border-color 0.2s;
            color-scheme: dark;
        }
        .input-field:focus { border-color: hsl(var(--neon-blue)/0.5); }
      `}</style>
    </div>
  )
}
