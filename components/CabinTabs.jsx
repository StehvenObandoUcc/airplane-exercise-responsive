"use client";

export function CabinTabs({ cabins, activeCabinId, onSelectCabin }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-4">
      <span
        id="sections-label"
        className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400 select-none"
      >
        SECTIONS
      </span>

      <div
        role="tablist"
        aria-labelledby="sections-label"
        className="inline-flex w-full sm:w-auto items-center rounded-full bg-[#EFEFF2] p-1 shadow-inner"
      >
        {cabins.map((cabin) => {
          const isActive = cabin.id === activeCabinId;
          return (
            <button
              key={cabin.id}
              role="tab"
              id={`tab-${cabin.id}`}
              aria-selected={isActive}
              aria-controls={`panel-${cabin.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => onSelectCabin(cabin.id)}
              className={`flex-1 sm:flex-initial min-w-[54px] sm:min-w-[68px] py-1.5 px-4 sm:px-6 rounded-full text-xs sm:text-sm font-bold tracking-tight transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-violet focus-visible:ring-offset-2 ${
                isActive
                  ? "bg-brand-ink text-white shadow-sm scale-100"
                  : "text-slate-500 hover:text-brand-ink hover:bg-white/60 active:scale-95"
              }`}
            >
              {cabin.tabNumber}
            </button>
          );
        })}
      </div>
    </div>
  );
}
