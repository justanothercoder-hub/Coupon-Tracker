import { useState } from "react";
import { Search } from "lucide-react";
import { Coupon, couponApi } from "@/lib/coupon-api";
import { CouponCard } from "./CouponCard";

export function SuggestPanel({
  onEdit, onDelete, onMarkUsed
}: {
  onEdit: (c: Coupon) => void; onDelete: (c: Coupon) => void; onMarkUsed: (c: Coupon) => void;
}) {
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<Coupon[] | null>(null);

  const search = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!q.trim()) return;
    setLoading(true);
    try {
      const res = await couponApi.suggest(q);
      setResults(res);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <form onSubmit={search} className="relative mb-10">
        <input 
          autoFocus
          className="w-full h-16 pl-14 pr-32 rounded-2xl glass text-lg font-medium outline-none focus:border-neon-blue/50 transition-colors placeholder:text-muted-foreground"
          placeholder="What are you buying? e.g. Zomato, Travel... (press enter key)"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-muted-foreground h-6 w-6" />
        <button disabled={loading} type="submit" className="absolute right-2 top-2 bottom-2 px-6 rounded-xl bg-gradient-brand text-primary-foreground font-semibold active:scale-95 transition-transform">
          {loading ? "..." : "Find"}
        </button>
      </form>
      
      {results && results.length === 0 && (
        <div className="text-center py-20 text-muted-foreground">No matching coupons found for "{q}"</div>
      )}
      
      {results && results.length > 0 && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-2">
          {results.map((c, i) => (
             <CouponCard key={c.id} coupon={c} index={i} onEdit={onEdit} onDelete={onDelete} onMarkUsed={onMarkUsed} />
          ))}
        </div>
      )}
    </div>
  );
}
