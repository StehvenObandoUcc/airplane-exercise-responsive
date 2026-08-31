"use client";

import { Check, Plane, QrCode, Download } from "lucide-react";
import { formatCurrency } from "../lib/formatCurrency";

export function ReservationSuccess({
  ticketCode,
  flightInfo,
  selectedSeats,
  total,
  onDone,
}) {
  return (
    <div className="flex flex-col items-center text-center py-2 animate-in fade-in zoom-in-95 duration-300">
      {/* Icono de verificación verde lima */}
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-lime text-brand-ink shadow-limeGlow mb-4">
        <Check className="h-8 w-8 stroke-[3]" />
      </div>

      <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-brand-ink">
        ¡Reserva confirmada!
      </h2>
      <p className="mt-1 text-xs sm:text-sm text-slate-500">
        Hemos emitido tus tarjetas de embarque digitales con éxito.
      </p>

      {/* Tarjeta de pase de abordar / Resumen de ticket */}
      <div className="mt-6 w-full rounded-3xl bg-[#F6F6F9] p-5 border border-slate-200/90 text-left relative overflow-hidden shadow-inner">
        {/* Cabecera del ticket */}
        <div className="flex items-center justify-between border-b border-slate-200 pb-3.5">
          <div className="flex items-center gap-2">
            <Plane className="h-4 w-4 text-brand-violet" />
            <span className="text-xs font-black uppercase tracking-wider text-brand-ink">
              {flightInfo.airline}
            </span>
          </div>
          <span className="rounded-full bg-emerald-500/10 text-emerald-700 px-2.5 py-0.5 text-[11px] font-bold">
            CONFIRMADO
          </span>
        </div>

        {/* Código de reserva grande */}
        <div className="my-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
              CÓDIGO DE RESERVA (PNR)
            </span>
            <p className="text-2xl font-black tracking-wider text-brand-violet font-mono">
              {ticketCode}
            </p>
          </div>
          <div className="h-10 w-10 flex items-center justify-center bg-white rounded-xl shadow-sm border border-slate-200">
            <QrCode className="h-6 w-6 text-slate-800" />
          </div>
        </div>

        {/* Ruta y Vuelo */}
        <div className="grid grid-cols-2 gap-3 py-3 border-y border-dashed border-slate-300">
          <div>
            <span className="text-[10px] font-bold uppercase text-slate-400">
              ORIGEN
            </span>
            <p className="text-base font-black text-brand-ink">{flightInfo.origin}</p>
            <p className="text-[11px] text-slate-500">{flightInfo.originCity}</p>
          </div>
          <div className="text-right">
            <span className="text-[10px] font-bold uppercase text-slate-400">
              DESTINO
            </span>
            <p className="text-base font-black text-brand-ink">{flightInfo.destination}</p>
            <p className="text-[11px] text-slate-500">{flightInfo.destinationCity}</p>
          </div>
        </div>

        {/* Asientos y Total */}
        <div className="mt-3.5 flex items-center justify-between text-xs">
          <div>
            <span className="text-[10px] font-bold uppercase text-slate-400 block">
              ASIENTOS ({selectedSeats.length})
            </span>
            <span className="font-bold text-brand-ink">
              {selectedSeats.map((s) => s.label).join(" · ")}
            </span>
          </div>

          <div className="text-right">
            <span className="text-[10px] font-bold uppercase text-slate-400 block">
              TOTAL PAGADO
            </span>
            <span className="text-base font-black text-brand-ink">
              {formatCurrency(total)}
            </span>
          </div>
        </div>
      </div>

      {/* Botones de acción */}
      <div className="mt-6 flex w-full flex-col sm:flex-row gap-2.5">
        <button
          type="button"
          onClick={onDone}
          className="flex-1 rounded-2xl bg-brand-ink py-3.5 px-6 font-bold text-white shadow-sm transition hover:bg-slate-800 active:scale-95"
        >
          Listo
        </button>
      </div>
    </div>
  );
}
