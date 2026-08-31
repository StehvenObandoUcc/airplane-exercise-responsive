"use client";

import { useMemo } from "react";
import { Compass, Eye } from "lucide-react";

export function AircraftIllustration({ activeCabin }) {
  // Generar ventanillas a lo largo del fuselaje
  const windowDots = useMemo(() => Array.from({ length: 26 }, (_, i) => i), []);

  // Coordenadas calculadas y proporcionales para cada sección
  const cabinPositions = {
    "1": { left: "12%", width: "26%" },
    "2": { left: "37%", width: "26%" },
    "3": { left: "62%", width: "26%" },
  };

  const currentPos = cabinPositions[activeCabin?.id] || cabinPositions["1"];

  return (
    <section
      aria-label="Plano esquemático del avión"
      className="relative w-full rounded-3xl border border-slate-200/70 bg-[#F9F9FB] p-4 sm:p-6 lg:p-8 bg-grid-dots overflow-hidden shadow-sm"
    >
      {/* Botones de control decorativos (solo desktop) */}
      <div className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 hidden md:flex flex-col gap-2.5 z-10">
        <div
          title="Modo visualización aérea"
          className="flex h-9 w-9 items-center justify-center rounded-2xl border border-slate-200/90 bg-white text-slate-600 shadow-sm transition hover:text-brand-ink hover:scale-105 active:scale-95"
        >
          <Compass className="h-4 w-4 rotate-45" />
        </div>
        <div
          title="Vista de cabina activa"
          className="flex h-9 w-9 items-center justify-center rounded-2xl border border-slate-200/90 bg-white text-slate-600 shadow-sm transition hover:text-brand-ink hover:scale-105 active:scale-95"
        >
          <Eye className="h-4 w-4" />
        </div>
      </div>

      {/* Contenedor central del avión */}
      <div className="relative mx-auto flex h-28 sm:h-36 lg:h-44 w-full max-w-4xl items-center justify-center">
        
        {/* --- ESTRUCTURA DEL AVIÓN --- */}
        <div className="relative w-[94%] sm:w-[88%] lg:w-[84%] h-12 sm:h-14 lg:h-16 flex items-center">
          
          {/* Ala Superior (Ángulo aerodinámico hacia atrás) */}
          <div
            className="absolute -top-7 sm:-top-9 lg:-top-12 left-[32%] sm:left-[35%] w-24 sm:w-36 lg:w-48 h-10 sm:h-14 lg:h-18 origin-bottom-left -rotate-[24deg] skew-x-[-32deg] rounded-tl-3xl bg-gradient-to-t from-slate-300 via-slate-200 to-slate-100 opacity-80 shadow-md transition-all duration-500"
            aria-hidden="true"
          />

          {/* Ala Inferior */}
          <div
            className="absolute -bottom-7 sm:-bottom-9 lg:-bottom-12 left-[32%] sm:left-[35%] w-24 sm:w-36 lg:w-48 h-10 sm:h-14 lg:h-18 origin-top-left rotate-[24deg] skew-x-[32deg] rounded-bl-3xl bg-gradient-to-b from-slate-300 via-slate-200 to-slate-100 opacity-80 shadow-md transition-all duration-500"
            aria-hidden="true"
          />

          {/* Estabilizador Horizontal / Cola Superior */}
          <div
            className="absolute -top-4 sm:-top-5 lg:-top-7 right-2 sm:right-3 w-10 sm:w-16 lg:w-20 h-6 sm:h-8 lg:h-10 origin-bottom-right -rotate-[30deg] skew-x-[-25deg] rounded-tl-xl bg-gradient-to-t from-slate-300 to-slate-200 opacity-70"
            aria-hidden="true"
          />

          {/* Estabilizador Horizontal / Cola Inferior */}
          <div
            className="absolute -bottom-4 sm:-bottom-5 lg:-bottom-7 right-2 sm:right-3 w-10 sm:w-16 lg:w-20 h-6 sm:h-8 lg:h-10 origin-top-right rotate-[30deg] skew-x-[25deg] rounded-bl-xl bg-gradient-to-b from-slate-300 to-slate-200 opacity-70"
            aria-hidden="true"
          />

          {/* Sombra de suelo aerodinámica */}
          <div
            className="absolute -bottom-6 left-[8%] right-[8%] h-5 bg-gradient-to-b from-slate-400/20 to-transparent blur-md rounded-full"
            aria-hidden="true"
          />

          {/* --- FUSELAJE PRINCIPAL --- */}
          <div
            className="relative z-10 flex h-full w-full items-center rounded-full border border-white bg-gradient-to-b from-white via-[#F4F4F6] to-[#E2E2E8] shadow-[0_12px_28px_rgba(0,0,0,0.09),inset_0_2px_4px_rgba(255,255,255,1)]"
          >
            {/* Cabina de Pilotos / Nariz (Izquierda) */}
            <div className="absolute -left-1 sm:-left-2 flex h-full items-center">
              <div className="ml-3 sm:ml-4 h-3 sm:h-4 w-4 sm:w-6 rounded-l-full rounded-r-sm bg-gradient-to-r from-slate-700 to-slate-800 opacity-85 shadow-inner" />
            </div>

            {/* Fila de ventanillas */}
            <div className="flex w-full items-center justify-between pl-10 sm:pl-14 pr-6 sm:pr-10">
              {windowDots.map((index) => (
                <span
                  key={index}
                  className="h-1 sm:h-1.5 w-1 sm:w-1.5 rounded-full bg-slate-400/80 shadow-[inset_0_1px_1px_rgba(0,0,0,0.4)]"
                />
              ))}
            </div>

            {/* --- RECUADRO RESALTADO NEGRO CON ANIMACIÓN FLUIDA --- */}
            <div
              style={{
                left: currentPos.left,
                width: currentPos.width,
                transition: "all 500ms cubic-bezier(0.4, 0, 0.2, 1)",
              }}
              className="absolute -top-3.5 sm:-top-5 -bottom-3.5 sm:-bottom-5 z-20 rounded-2xl border-2 border-brand-ink bg-brand-ink/[0.04] backdrop-blur-[1px] shadow-[0_6px_20px_rgba(0,0,0,0.12)] pointer-events-none"
            >
              {/* Etiqueta superior negra con nombre de la clase (Solo visible en Desktop/Tablet, oculta en Mobile) */}
              <div
                className="hidden md:flex absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-brand-ink px-3 py-0.5 text-[9px] sm:text-[10px] font-extrabold uppercase tracking-wider text-white shadow-lg whitespace-nowrap items-center justify-center transition-all duration-300"
              >
                <span>{activeCabin.badgeLabel}</span>
              </div>

              {/* Indicadores de límites laterales sutiles */}
              <div className="absolute inset-x-0 bottom-0 h-1 bg-brand-ink/30 rounded-b-xl" />
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
