import { useEffect, useMemo, useState } from "react";
import { Plus, LayoutGrid, Search, Ticket, Clock, CheckCircle2, Vault } from "lucide-react";
import { Coupon, CouponInput, couponApi, daysUntil } from "@/lib/coupon-api";
import { CouponCard } from "@/components/coupon/CouponCard";
import { CouponFormModal } from "@/components/coupon/CouponFormModal";
import { ConfirmDialog } from "@/components/coupon/ConfirmDialog";
import { SuggestPanel } from "@/components/coupon/SuggestPanel";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

type View = "dashboard" | "suggest";
type Filter = "all" | "expiring" | "fresh";

const Index = () => {
  const [view, setView] = useState<View>("dashboard");
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<Filter>("all");

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Coupon | null>(null);
  const [deleting, setDeleting] = useState<Coupon | null>(null);

  const refresh = async () => {
    try {
       const all = await couponApi.list();
       setCoupons(all);
    } catch(e) {
       toast.error("Could not fetch coupons");
    }
  };

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        await refresh();
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const active = useMemo(() => coupons.filter((c) => !c.used), [coupons]);

  const stats = useMemo(() => {
    const expiring = active.filter((c) => {
      const d = daysUntil(c.expiryDate);
      return d >= 0 && d <= 7;
    }).length;
    const used = Object.values(coupons).filter((c) => c.used).length;
    return { total: active.length, expiring, used };
  }, [active, coupons]);

  const visible = useMemo(() => {
    if (filter === "expiring") {
      return active.filter((c) => {
        const d = daysUntil(c.expiryDate);
        return d >= 0 && d <= 7;
      });
    }
    if (filter === "fresh") {
      return active.filter((c) => daysUntil(c.expiryDate) > 7);
    }
    return active;
  }, [active, filter]);

  // Handlers
  const onCreate = async (input: CouponInput) => {
    await couponApi.create(input);
    await refresh();
    toast.success("Coupon added to your vault");
  };
  const onUpdate = async (input: CouponInput) => {
    if (!editing) return;
    await couponApi.update(editing.id, input);
    setEditing(null);
    await refresh();
    toast.success("Coupon updated");
  };
  const onMarkUsed = async (c: Coupon) => {
    await couponApi.markUsed(c.id);
    await refresh();
    toast.success(`${c.brand} marked as used`);
  };
  const onConfirmDelete = async () => {
    if (!deleting) return;
    await couponApi.remove(deleting.id);
    setDeleting(null);
    await refresh();
    toast.success("Coupon deleted");
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Animated background blobs */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -left-40 h-[420px] w-[420px] rounded-full bg-neon-purple/20 blur-[120px] animate-float-blob" />
        <div className="absolute top-1/3 -right-32 h-[420px] w-[420px] rounded-full bg-neon-blue/20 blur-[120px] animate-float-blob" style={{ animationDelay: "2s" }} />
        <div className="absolute bottom-0 left-1/3 h-[360px] w-[360px] rounded-full bg-neon-magenta/15 blur-[120px] animate-float-blob" style={{ animationDelay: "4s" }} />
      </div>

      {/* Sticky frosted nav */}
      <header className="sticky top-0 z-40">
        <div className="glass border-b border-white/5">
          <div className="container flex items-center justify-between h-16">
            <div className="flex items-center gap-2.5">
              <div className="h-9 w-9 rounded-xl bg-gradient-brand grid place-items-center shadow-[0_0_20px_-4px_hsl(var(--neon-blue)/0.6)]">
                <Vault className="h-4 w-4 text-primary-foreground" />
              </div>
              <div>
                <p className="font-display text-lg font-semibold leading-none">CouponVault</p>
                <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground mt-1">
                  Premium discount manager
                </p>
              </div>
            </div>

            <nav className="hidden sm:flex items-center gap-1 p-1 rounded-full bg-white/[0.03] border border-white/10">
              <NavBtn active={view === "dashboard"} onClick={() => setView("dashboard")} icon={<LayoutGrid className="h-4 w-4" />}>
                Dashboard
              </NavBtn>
              <NavBtn active={view === "suggest"} onClick={() => setView("suggest")} icon={<Search className="h-4 w-4" />}>
                Suggest
              </NavBtn>
            </nav>

            <button
              onClick={() => { setEditing(null); setModalOpen(true); }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold bg-gradient-brand text-primary-foreground shadow-[0_10px_30px_-10px_hsl(var(--neon-blue)/0.6)] active:scale-[0.96] transition-transform hover:brightness-110 cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">Add coupon</span>
            </button>
          </div>

          {/* Mobile nav */}
          <div className="sm:hidden container pb-3 flex items-center gap-1 p-1">
            <div className="flex w-full p-1 rounded-full bg-white/[0.03] border border-white/10">
              <NavBtn active={view === "dashboard"} onClick={() => setView("dashboard")} icon={<LayoutGrid className="h-4 w-4" />} fluid>
                Dashboard
              </NavBtn>
              <NavBtn active={view === "suggest"} onClick={() => setView("suggest")} icon={<Search className="h-4 w-4" />} fluid>
                Suggest
              </NavBtn>
            </div>
          </div>
        </div>
      </header>

      <main className="container py-10 sm:py-14">
        {view === "dashboard" ? (
          <>
            {/* Hero */}
            <section className="max-w-3xl">
              <p className="text-xs uppercase tracking-[0.3em] text-neon-blue">Your vault</p>
              <h1 className="mt-2 font-display text-4xl sm:text-5xl font-semibold leading-tight">
                Never miss a <span className="text-gradient">discount</span> again.
              </h1>
              <p className="mt-3 text-muted-foreground max-w-xl">
                Store every coupon in one beautiful place. Filter by urgency, copy in one tap and let CouponVault remind you before they expire.
              </p>
            </section>

            {/* Stats */}
            <section className="mt-8 grid grid-cols-3 gap-3 sm:gap-4">
              <StatCard icon={<Ticket className="h-4 w-4" />} label="Active" value={stats.total} accent="blue" />
              <StatCard icon={<Clock className="h-4 w-4" />} label="Expiring < 7d" value={stats.expiring} accent="red" pulse={stats.expiring > 0} />
              <StatCard icon={<CheckCircle2 className="h-4 w-4" />} label="Total" value={coupons.length} accent="purple" />
            </section>

            {/* Filters */}
            <section className="mt-8 flex items-center justify-between flex-wrap gap-3">
              <div className="inline-flex p-1 rounded-full bg-white/[0.03] border border-white/10">
                <FilterBtn active={filter === "all"} onClick={() => setFilter("all")}>All</FilterBtn>
                <FilterBtn active={filter === "expiring"} onClick={() => setFilter("expiring")}>Expiring soon</FilterBtn>
                <FilterBtn active={filter === "fresh"} onClick={() => setFilter("fresh")}>Fresh</FilterBtn>
              </div>
              <p className="text-xs text-muted-foreground">
                {visible.length} {visible.length === 1 ? "coupon" : "coupons"}
              </p>
            </section>

            {/* Grid / Empty / Loading */}
            <section className="mt-6">
              {loading ? (
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div
                      key={i}
                      className="h-64 rounded-2xl glass animate-pulse"
                      style={{ animationDelay: `${i * 80}ms` }}
                    />
                  ))}
                </div>
              ) : visible.length === 0 ? (
                <EmptyState onAdd={() => { setEditing(null); setModalOpen(true); }} />
              ) : (
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {visible.map((c, i) => (
                    <CouponCard
                      key={c.id}
                      coupon={c}
                      index={i}
                      onEdit={(c: Coupon) => { setEditing(c); setModalOpen(true); }}
                      onDelete={(c: Coupon) => setDeleting(c)}
                      onMarkUsed={onMarkUsed}
                    />
                  ))}
                </div>
              )}
            </section>
          </>
        ) : (
          <SuggestPanel
            onEdit={(c) => { setEditing(c); setModalOpen(true); }}
            onDelete={(c) => setDeleting(c)}
            onMarkUsed={onMarkUsed}
          />
        )}
      </main>

      <footer className="container py-10 text-center text-xs text-muted-foreground">
        Crafted with neon · CouponVault © {new Date().getFullYear()}
      </footer>

      <CouponFormModal
        open={modalOpen}
        initial={editing}
        onClose={() => { setModalOpen(false); setEditing(null); }}
        onSubmit={editing ? onUpdate : onCreate}
      />
      <ConfirmDialog
        open={!!deleting}
        title="Delete this coupon?"
        message={deleting ? `"${deleting.brand} — ${deleting.title}" will be permanently removed from your vault.` : ""}
        confirmLabel="Delete coupon"
        onClose={() => setDeleting(null)}
        onConfirm={onConfirmDelete}
      />
    </div>
  );
};

function NavBtn({
  active, onClick, icon, children, fluid,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  children: React.ReactNode;
  fluid?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "inline-flex items-center justify-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium transition-all",
        fluid && "flex-1",
        active
          ? "bg-gradient-brand text-primary-foreground shadow-[0_8px_20px_-8px_hsl(var(--neon-blue)/0.6)]"
          : "text-muted-foreground cursor-pointer hover:text-foreground hover:bg-white/5",
      )}
    >
      {icon}
      {children}
    </button>
  );
}

function FilterBtn({
  active, onClick, children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "px-4 py-1.5 rounded-full text-sm font-medium transition-all cursor-pointer hover:bg-white/5",
        active
          ? "bg-white/10 text-foreground border border-white/10"
          : "text-muted-foreground hover:text-foreground",
      )}
    >
      {children}
    </button>
  );
}

function StatCard({
  icon, label, value, accent, pulse,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  accent: "blue" | "purple" | "red";
  pulse?: boolean;
}) {
  const colors = {
    blue: "text-neon-blue border-neon-blue/30 bg-neon-blue/10",
    purple: "text-neon-purple border-neon-purple/30 bg-neon-purple/10",
    red: "text-neon-red border-neon-red/30 bg-neon-red/10",
  }[accent];
  return (
    <div className="glass rounded-2xl p-4 sm:p-5 border border-white/10 relative overflow-hidden">
      <div className="flex items-center gap-2">
        <span className={cn("h-7 w-7 grid place-items-center rounded-lg border", colors, pulse && "animate-pulse-red")}>
          {icon}
        </span>
        <p className="text-xs uppercase tracking-wider text-muted-foreground">{label}</p>
      </div>
      <p className="mt-3 font-display text-3xl font-semibold">{value}</p>
    </div>
  );
}

function EmptyState({ onAdd }: { onAdd: () => void }) {
  return (
    <div className="relative grid place-items-center text-center py-20 px-6 rounded-3xl glass border border-white/10 overflow-hidden">
      <div aria-hidden className="absolute inset-0 -z-0">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-64 w-64 rounded-full bg-gradient-brand opacity-30 blur-3xl animate-float-blob" />
      </div>
      <div className="relative">
        <div className="mx-auto h-20 w-20 rounded-3xl bg-gradient-brand grid place-items-center shadow-[0_20px_60px_-10px_hsl(var(--neon-purple)/0.6)]">
          <Vault className="h-8 w-8 text-primary-foreground" />
        </div>
        <h3 className="mt-6 font-display text-2xl font-semibold">Your vault is empty.</h3>
        <p className="mt-2 text-sm text-muted-foreground max-w-sm mx-auto">
          Add your first coupon and start building a glowing collection of savings.
        </p>
        <button
          onClick={onAdd}
          className={cn(
            "relative mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold",
            "bg-gradient-brand text-primary-foreground overflow-hidden cursor-pointer",
            "shadow-[0_10px_40px_-10px_hsl(var(--neon-blue)/0.7)] active:scale-[0.96] transition-transform hover:brightness-110",
          )}
        >
          <span
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(110deg,transparent_30%,hsl(0_0%_100%/0.45)_50%,transparent_70%)] bg-[length:200%_100%] animate-shimmer"
            style={{pointerEvents: 'none'}}
          />
          <Plus className="h-4 w-4 relative" />
          <span className="relative">Add your first coupon</span>
        </button>
      </div>
    </div>
  );
}

export default Index;
