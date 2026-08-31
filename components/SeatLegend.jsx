"use client";

export function SeatLegend() {
  return (
    <div
      aria-label="Leyenda del mapa de asientos"
      className="flex flex-wrap items-center gap-3.5 sm:gap-5 text-xs text-slate-600 select-none"
    >
      {/* Disponible */}
      <div className="flex items-center gap-2">
        <span
          className="h-3 w-3 rounded-[4px] bg-[#E8E8EE] border border-slate-300 shadow-sm"
          aria-hidden="true"
        />
        <span className="font-medium">Disponible</span>
      </div>

      {/* Ocupado */}
      <div className="flex items-center gap-2">
        <span
          className="h-3 w-3 rounded-[4px] bg-brand-occupied shadow-sm"
          aria-hidden="true"
        />
        <span className="font-medium text-slate-500">Ocupado</span>
      </div>

      {/* Tu selección */}
      <div className="flex items-center gap-2">
        <span
          className="h-3 w-3 rounded-[4px] bg-brand-violet shadow-sm ring-2 ring-brand-violet/20"
          aria-hidden="true"
        />
        <span className="font-semibold text-brand-ink">Tu selección</span>
      </div>
    </div>
  );
}
