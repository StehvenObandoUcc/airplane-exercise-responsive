"use client";

import { useMemo, useRef } from "react";
import { Compass, Eye, MoveHorizontal } from "lucide-react";

export function AircraftIllustration({
  cabins = [],
  activeCabin,
  onSelectCabin,
}) {
  const windowDots = useMemo(() => Array.from({ length: 26 }, (_, i) => i), []);
  const lastScrollTime = useRef(0);
  const touchStartX = useRef(0);

  // Coordenadas calculadas y proporcionales para cada sección
  const cabinPositions = {
    "1": { left: "12%", width: "26%" },
    "2": { left: "37%", width: "26%" },
    "3": { left: "62%", width: "26%" },
  };

  const currentPos = cabinPositions[activeCabin?.id] || cabinPositions["1"];
  const cabinIds = cabins.map((c) => c.id);

  // Cambiar sección al siguiente o anterior
  const handleNavigate = (direction) => {
    if (!onSelectCabin || cabinIds.length === 0) return;
    const currentIndex = cabinIds.indexOf(activeCabin?.id);
    if (currentIndex === -1) return;

    if (direction === "next" && currentIndex < cabinIds.length - 1) {
      onSelectCabin(cabinIds[currentIndex + 1]);
    } else if (direction === "prev" && currentIndex > 0) {
      onSelectCabin(cabinIds[currentIndex - 1]);
    }
  };

  // Manejar scroll de rueda sobre el avión
  const handleWheel = (e) => {
    const now = Date.now();
    if (now - lastScrollTime.current < 250) return;

    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(delta) > 15) {
      lastScrollTime.current = now;
      if (delta > 0) {
        handleNavigate("next");
      } else {
        handleNavigate("prev");
      }
    }
  };

  // Manejar deslizamiento táctil (touch swipe)
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX;

    if (Math.abs(diff) > 30) {
      if (diff > 0) {
        handleNavigate("next");
      } else {
        handleNavigate("prev");
      }
    }
  };

  return (
    <section
      aria-label="Plano esquemático del avión interactivo"
      onWheel={handleWheel}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full rounded-3xl border border-slate-200/70 bg-[#F9F9FB] p-4 sm:p-6 lg:p-8 bg-grid-dots overflow-hidden shadow-sm select-none cursor-ew-resize group"
      title="Haz scroll, desliza o haz clic sobre el avión para cambiar de sección"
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

      {/* Indicador de gesto de scroll sutil en hover */}
      <div className="absolute right-4 top-4 hidden md:flex items-center gap-1.5 rounded-full bg-white/80 backdrop-blur-sm px-2.5 py-1 text-[10px] font-semibold text-slate-400 opacity-60 group-hover:opacity-100 transition-opacity">
        <MoveHorizontal className="h-3 w-3 text-slate-500" />
        <span>Scroll en el avión para navegar</span>
      </div>

      {/* Contenedor central del avión */}
      <div className="relative mx-auto flex h-28 sm:h-36 lg:h-44 w-full max-w-4xl items-center justify-center">
        
        {/* --- ESTELA BLANCA DE VAPOR (CONTRAILS AERODINÁMICOS) DETRÁS DEL AVIÓN --- */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden flex items-center justify-center">
          {/* Estela superior (saliendo detrás del ala superior) */}
          <div className="absolute top-[28%] sm:top-[26%] left-[45%] right-0 h-[3px] sm:h-[4px] bg-gradient-to-r from-white via-white/80 to-transparent blur-[1.5px] rounded-full animate-contrail-1" />

          {/* Estela inferior (saliendo detrás del ala inferior) */}
          <div className="absolute bottom-[28%] sm:bottom-[26%] left-[45%] right-0 h-[3px] sm:h-[4px] bg-gradient-to-r from-white via-white/80 to-transparent blur-[1.5px] rounded-full animate-contrail-2" />

          {/* Estela central (saliendo detrás de la cola del avión) */}
          <div className="absolute top-1/2 -translate-y-1/2 left-[78%] right-0 h-[2.5px] sm:h-[3.5px] bg-gradient-to-r from-white via-slate-100/90 to-transparent blur-[1px] rounded-full animate-contrail-3" />
        </div>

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
            className="relative z-10 flex h-full w-full items-center rounded-full border border-white bg-gradient-to-b from-white via-[#F4F4F6] to-[#E2E2E8] shadow-[0_12px_28px_rgba(0,0,0,0.09),inset_0_2px_4px_rgba(255,255,255,1)] cursor-pointer"
          >
            {/* Zonas de clic directo en el fuselaje para seleccionar cabina */}
            <div
              onClick={() => onSelectCabin?.("1")}
              title="Sección 1 (Business Class)"
              className="absolute left-0 w-[33%] h-full z-30"
            />
            <div
              onClick={() => onSelectCabin?.("2")}
              title="Sección 2 (Premium Class)"
              className="absolute left-[33%] w-[34%] h-full z-30"
            />
            <div
              onClick={() => onSelectCabin?.("3")}
              title="Sección 3 (Economy Class)"
              className="absolute left-[67%] w-[33%] h-full z-30"
            />

            {/* Cabina de Pilotos / Nariz (Izquierda) */}
            <div className="absolute -left-1 sm:-left-2 flex h-full items-center pointer-events-none">
              <div className="ml-3 sm:ml-4 h-3 sm:h-4 w-4 sm:w-6 rounded-l-full rounded-r-sm bg-gradient-to-r from-slate-700 to-slate-800 opacity-85 shadow-inner" />
            </div>

            {/* Fila de ventanillas */}
            <div className="flex w-full items-center justify-between pl-10 sm:pl-14 pr-6 sm:pr-10 pointer-events-none">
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
              {/* Etiqueta superior negra con nombre de la clase (Visible en Desktop, oculta en Mobile) */}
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
