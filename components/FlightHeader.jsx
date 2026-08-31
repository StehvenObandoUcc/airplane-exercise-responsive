"use client";

import { ArrowLeft } from "lucide-react";

export function FlightHeader({ flightInfo, onBack }) {
  const {
    origin,
    destination,
    aircraftModel,
    flightCode,
    dateFormatted,
    status,
    passenger,
  } = flightInfo;

  return (
    <header className="w-full">
      {/* --- VISTA DESKTOP / TABLET (md+) --- */}
      <div className="hidden md:flex items-center justify-between gap-4 pb-2">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold tracking-tight text-brand-ink">
            Elige tu asiento
          </h1>
          <div className="mt-1 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-brand-muted">
            <span>{origin} → {destination}</span>
            <span>·</span>
            <span>{aircraftModel} / {flightCode}</span>
            <span>·</span>
            <span>{dateFormatted}</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Indicador de Check-in */}
          <div className="flex items-center gap-2 rounded-full border border-slate-200/90 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
            </span>
            <span>{status}</span>
          </div>

          {/* Avatar del Pasajero */}
          <div className="flex items-center gap-2.5 rounded-full border border-slate-200/90 bg-white p-1 pr-3.5 shadow-sm">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E3C5A8] text-xs font-bold text-stone-900 shadow-inner">
              {passenger.initials}
            </div>
            <div className="text-left text-xs leading-tight">
              <p className="font-semibold text-brand-ink">{passenger.name}</p>
              <p className="text-[10px] text-brand-muted">{passenger.loyaltyTier}</p>
            </div>
          </div>
        </div>
      </div>

      {/* --- VISTA MOBILE (hasta md) --- */}
      <div className="flex md:hidden items-center justify-between gap-2 py-1">
        {/* Botón de retroceso circular */}
        <button
          type="button"
          onClick={onBack}
          aria-label="Volver al paso anterior"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/80 bg-white text-brand-ink shadow-sm active:scale-95 transition-transform"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>

        {/* Título y ruta centrada */}
        <div className="text-center">
          <h1 className="text-base font-bold tracking-tight text-brand-ink">
            Elige tu asiento
          </h1>
          <p className="text-[11px] font-medium tracking-wide text-brand-muted">
            {origin} → {destination} · {dateFormatted}
          </p>
        </div>

        {/* Avatar compacto */}
        <div
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E3C5A8] text-xs font-bold text-stone-900 shadow-sm"
          title={`${passenger.name} (${passenger.loyaltyTier})`}
        >
          {passenger.initials}
        </div>
      </div>
    </header>
  );
}
