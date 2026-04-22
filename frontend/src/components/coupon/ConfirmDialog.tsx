import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function ConfirmDialog({
  open, title, message, confirmLabel, onClose, onConfirm
}: {
  open: boolean; title: string; message: ReactNode; confirmLabel: string; onClose: () => void; onConfirm: () => void;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 backdrop-blur-sm p-4">
      <div className="w-full max-w-sm rounded-[24px] glass p-6 border border-white/10 animate-fade-up">
        <h3 className="font-display text-lg font-semibold">{title}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{message}</p>
        <div className="mt-6 flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 rounded-full text-sm font-medium border border-white/10 hover:bg-white/5">Cancel</button>
          <button onClick={onConfirm} className="px-4 py-2 rounded-full text-sm font-semibold bg-neon-red text-white hover:brightness-110">{confirmLabel}</button>
        </div>
      </div>
    </div>
  )
}
