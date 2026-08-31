"use client";

import { X } from "lucide-react";

export function SelectedSeatChip({ seat, onRemove, variant = "dark" }) {
  const isDarkFooter = variant === "mobile-dark";

  return (
    <div
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold transition-all duration-300 transform hover:scale-105 active:scale-95 animate-in fade-in zoom-in-75 slide-in-from-bottom-2 ${
        isDarkFooter
          ? "bg-[#222228] text-white border border-white/10 shadow-sm"
          : "bg-brand-ink text-white shadow-sm hover:bg-slate-800 hover:shadow-md"
      }`}
    >
      <span className="tracking-tight">{seat.label}</span>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onRemove(seat.id);
        }}
        aria-label={`Eliminar asiento ${seat.label}`}
        className="flex h-4 w-4 items-center justify-center rounded-full bg-white/20 text-white hover:bg-red-500/80 active:scale-75 transition-all ml-0.5"
      >
        <X className="h-2.5 w-2.5 stroke-[3]" />
      </button>
    </div>
  );
}
