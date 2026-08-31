"use client";

import { ArrowUpRight, Grid3X3, Sparkles } from "lucide-react";

export function CabinPreviewCard({ activeCabinName }) {
  return (
    <aside
      aria-label="Experiencia inmersiva 3D de cabina"
      className="hidden lg:flex flex-col justify-between h-full min-h-[380px] w-64 lg:w-[250px] xl:w-[270px] shrink-0 rounded-3xl bg-brand-ink p-6 xl:p-7 text-white shadow-soft transition-all duration-300 hover:shadow-2xl relative overflow-hidden group"
    >
      {/* Resplandor decorativo de fondo */}
      <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-brand-lime/10 blur-3xl pointer-events-none" />

      {/* Cabecera de la tarjeta */}
      <div>
        <div className="flex items-start justify-between gap-3">
          {/* Icono verde lima cuadrado con bordes redondeados y matriz de puntos */}
          <div className="flex h-11 w-11 xl:h-12 xl:w-12 items-center justify-center rounded-2xl bg-brand-lime text-brand-ink shadow-limeGlow transition-transform group-hover:scale-105">
            <Grid3X3 className="h-5 w-5 xl:h-6 xl:w-6 stroke-[2.5]" />
          </div>

          {/* Flecha diagonal superior derecha */}
          <button
            type="button"
            aria-label="Explorar vista 3D (Próximamente)"
            className="flex h-8 w-8 xl:h-9 xl:w-9 items-center justify-center rounded-full bg-white/10 text-white/80 transition-all hover:bg-white/20 hover:text-white"
          >
            <ArrowUpRight className="h-4 w-4 xl:h-5 xl:w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* Indicador de sección activa actual */}
        <div className="mt-6 xl:mt-8 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium text-slate-300">
          <Sparkles className="h-3 w-3 text-brand-lime shrink-0" />
          <span className="truncate max-w-[170px]">{activeCabinName}</span>
        </div>
      </div>

      {/* Pie de la tarjeta con título y descripción */}
      <div className="mt-6 xl:mt-8">
        <h2 className="text-lg xl:text-xl font-bold tracking-tight text-white">
          3D Rendering
        </h2>
        <p className="mt-2 text-xs leading-relaxed text-slate-400">
          Recorre la cabina de tu avión con visualización 3D y siente lo que te
          espera a bordo.
        </p>

        <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-1.5 text-[10px] xl:text-[11px] text-slate-400">
          <span>Resolución 4K UHD</span>
          <span className="rounded-full bg-brand-lime/10 px-2 py-0.5 font-bold text-brand-lime">
            Próximamente
          </span>
        </div>
      </div>
    </aside>
  );
}
