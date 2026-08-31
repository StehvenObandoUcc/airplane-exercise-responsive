"use client";

import { useEffect, useState, useRef } from "react";
import { SelectedSeatChip } from "./SelectedSeatChip";
import { formatCurrency } from "../lib/formatCurrency";
import { AlertCircle, Sparkles } from "lucide-react";

/**
 * Componente que interpola y anima el precio numéricamente
 * tanto cuando sube (incrementa) como cuando baja (decrementa)
 */
function AnimatedPrice({ value, className = "" }) {
  const [displayValue, setDisplayValue] = useState(value);
  const prevValueRef = useRef(value);

  useEffect(() => {
    const startValue = prevValueRef.current;
    const endValue = value;
    prevValueRef.current = value;

    if (startValue === endValue) return;

    const duration = 300; // milisegundos de transición
    let startTimestamp = null;
    let frameId;

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const elapsed = timestamp - startTimestamp;
      const progress = Math.min(elapsed / duration, 1);
      // Easing suave (easeOutCubic)
      const ease = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(startValue + (endValue - startValue) * ease);
      setDisplayValue(current);

      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      } else {
        setDisplayValue(endValue);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [value]);

  return <span className={className}>{formatCurrency(displayValue)}</span>;
}

export function BookingSummary({
  selectedSeats,
  selectedCount,
  total,
  limitWarning,
  onRemoveSeat,
  onOpenCheckout,
}) {
  const hasSeats = selectedCount > 0;

  return (
    <section aria-label="Resumen de reserva" className="w-full">
      {/* Alerta flotante cuando se intenta seleccionar un 5to asiento */}
      {limitWarning && (
        <div
          role="alert"
          className="mb-3 flex items-center gap-2 rounded-2xl bg-amber-500/10 border border-amber-500/30 px-4 py-2.5 text-xs font-semibold text-amber-700 dark:text-amber-400 animate-in fade-in slide-in-from-bottom-2 duration-200"
        >
          <AlertCircle className="h-4 w-4 shrink-0 text-amber-600 animate-bounce" />
          <span>Máximo 4 asientos por reserva. Elimina uno para cambiar tu elección.</span>
        </div>
      )}

      {/* --- VISTA DESKTOP: BARRA FLOTANTE BLANCA (Referencia 1) --- */}
      <div className="hidden lg:flex items-center justify-between gap-6 rounded-3xl bg-white p-3.5 pl-6 pr-4 shadow-soft border border-slate-100/90 transition-all">
        {/* Lista de chips de asientos seleccionados */}
        <div className="flex items-center gap-2 flex-wrap min-h-[40px]">
          {hasSeats ? (
            <div className="flex items-center gap-2 flex-wrap">
              {selectedSeats.map((seat) => (
                <SelectedSeatChip
                  key={seat.id}
                  seat={seat}
                  onRemove={onRemoveSeat}
                  variant="dark"
                />
              ))}
            </div>
          ) : (
            <span className="text-xs font-medium text-slate-400 select-none flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-slate-300" />
              Haz clic en los asientos disponibles para agregarlos (máx. 4).
            </span>
          )}
        </div>

        {/* Total con contador numérico animado (sube y baja) y botón de confirmación */}
        <div className="flex items-center gap-6 shrink-0">
          <div className="text-right">
            <span className="block text-[10px] font-bold uppercase tracking-widest text-slate-400">
              TOTAL
            </span>
            <AnimatedPrice
              value={total}
              className="text-2xl font-black text-brand-ink tracking-tight inline-block font-mono"
            />
          </div>

          <button
            type="button"
            disabled={!hasSeats}
            onClick={onOpenCheckout}
            className={`rounded-2xl px-7 py-3.5 text-sm font-black tracking-tight transition-all duration-300 shadow-sm ${
              hasSeats
                ? "bg-brand-lime text-brand-ink shadow-limeGlow hover:brightness-95 hover:scale-105 active:scale-95"
                : "bg-slate-200 text-slate-400 cursor-not-allowed opacity-60"
            }`}
          >
            {hasSeats ? `Confirmar (${selectedCount})` : "Elige asientos"}
          </button>
        </div>
      </div>

      {/* --- VISTA MOBILE: BARRA INFERIOR FIJA NEGRA (Referencia 2) --- */}
      <div className="block lg:hidden fixed inset-x-0 bottom-0 z-30 rounded-t-[32px] bg-brand-ink px-5 pt-3 pb-6 text-white shadow-[0_-10px_30px_rgba(0,0,0,0.3)] transition-all">
        {/* Handle visual superior */}
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-white/20" />

        {/* Fila de chips scrolleable horizontalmente */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3">
          {hasSeats ? (
            selectedSeats.map((seat) => (
              <SelectedSeatChip
                key={seat.id}
                seat={seat}
                onRemove={onRemoveSeat}
                variant="mobile-dark"
              />
            ))
          ) : (
            <span className="text-xs text-slate-400 py-1">
              Ningún asiento seleccionado (máx. 4)
            </span>
          )}
        </div>

        {/* Total animado numéricamente y botón de acción */}
        <div className="mt-1 flex items-center justify-between gap-4">
          <div>
            <span className="block text-[10px] font-bold uppercase tracking-widest text-slate-400">
              TOTAL
            </span>
            <AnimatedPrice
              value={total}
              className="text-2xl font-black tracking-tight text-white inline-block font-mono"
            />
          </div>

          <button
            type="button"
            disabled={!hasSeats}
            onClick={onOpenCheckout}
            className={`flex-1 max-w-[220px] rounded-2xl py-3.5 px-4 text-center text-sm font-black tracking-tight transition-all active:scale-95 ${
              hasSeats
                ? "bg-brand-lime text-brand-ink shadow-limeGlow hover:scale-105"
                : "bg-white/10 text-white/40 cursor-not-allowed"
            }`}
          >
            {hasSeats ? `Confirmar (${selectedCount})` : "Seleccionar"}
          </button>
        </div>
      </div>
    </section>
  );
}
