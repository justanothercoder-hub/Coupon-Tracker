import { Copy, Edit2, CheckCircle2, Trash2, ClockAlert } from "lucide-react";
import { Coupon, daysUntil } from "@/lib/coupon-api";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export function CouponCard({ coupon, index, onEdit, onDelete, onMarkUsed }: any) {
  const diffDays = daysUntil(coupon.expiryDate);
  const expiringSoon = diffDays !== Infinity && diffDays >= 0 && diffDays <= 7;
  const expired = diffDays !== Infinity && diffDays < 0;

  const copyCode = () => {
    navigator.clipboard.writeText(coupon.couponCode);
    toast.success("Coupon code copied!");
  };

  return (
    <div className={cn("glass rounded-3xl p-5 border flex flex-col justify-between animate-fade-up relative overflow-hidden group min-h-[250px]", 
      expired ? "opacity-60 grayscale" : "hover:-translate-y-1 transition-all border-white/10",
      expiringSoon && "animate-pulse-red"
    )} style={{ animationDelay: `${index * 50}ms` }}>
      
      {/* Background glow hover */}
      {!expired && <div className="absolute inset-0 bg-neon-purple/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />}

      <div>
        <div className="flex justify-between items-start gap-2 mb-3">
            <div>
              <h3 className="font-display font-semibold text-xl leading-tight">
                {expired ? <s className="text-muted-foreground">{coupon.brand}</s> : coupon.brand}
              </h3>
              <span className="inline-flex mt-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/10 text-white/80">
                  {coupon.category}
              </span>
            </div>
            
            {expiringSoon ? (
                 <span className="inline-flex items-center gap-1 bg-neon-red/10 text-neon-red text-xs px-2 py-1 rounded-md font-medium border border-neon-red/20"><ClockAlert className="h-3 w-3"/> Soon</span>
            ) : expired ? (
                 <span className="bg-white/5 text-muted-foreground text-xs px-2 py-1 rounded-md font-medium">Expired</span>
            ) : (
                <span className="bg-neon-blue/10 text-neon-blue text-xs px-2 py-1 rounded-md font-medium">Active</span>
            )}
        </div>

        <p className="text-sm text-foreground/90 font-medium mb-4">{coupon.title}</p>
        
        <div className="flex items-center gap-2 mb-4">
           <div className="font-mono bg-black/40 px-3 py-1.5 rounded-lg border border-white/5 text-neon-blue font-bold tracking-widest text-sm flex-1 truncate text-center">
             {coupon.couponCode}
           </div>
           <button onClick={copyCode} className="p-2 glass rounded-lg hover:bg-white/10 hover:text-white transition-colors text-muted-foreground z-10">
             <Copy className="h-4 w-4" />
           </button>
        </div>
        
        <div className="space-y-1 mb-6 text-xs text-muted-foreground">
            <p className="text-neon-blue font-semibold">
               Discount: {coupon.discountType === 'PERCENTAGE' ? `${coupon.discountValue}% Off` : `₹${coupon.discountValue} Off`}
            </p>
            {coupon.minimumOrder && <p>Min Order: ₹{coupon.minimumOrder}</p>}
            {coupon.expiryDate ? (
               <p className={expired ? "text-neon-red" : ""}>{expired ? `Expired on ${coupon.expiryDate}` : `Expires: ${coupon.expiryDate}`}</p>
            ) : <p>No expiry</p>}
            {coupon.notes && <p className="italic mt-2 opacity-70">"{coupon.notes}"</p>}
        </div>
      </div>

      <div className="flex justify-end gap-2 border-t border-white/5 pt-4 mt-auto">
         <button onClick={(e) => { e.stopPropagation(); onEdit(coupon); }} className="p-2 rounded-xl text-muted-foreground hover:text-neon-blue hover:bg-neon-blue/10 transition-colors z-10"><Edit2 className="h-4 w-4" /></button>
         <button onClick={(e) => { e.stopPropagation(); onDelete(coupon); }} className="p-2 rounded-xl text-muted-foreground hover:text-neon-red hover:bg-neon-red/10 transition-colors z-10"><Trash2 className="h-4 w-4" /></button>
         <button onClick={(e) => { e.stopPropagation(); onMarkUsed(coupon); }} className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-neon-purple/20 text-neon-purple hover:bg-neon-purple/30 text-sm font-semibold transition-colors z-10"><CheckCircle2 className="h-4 w-4"/> Use</button>
      </div>
    </div>
  );
}
