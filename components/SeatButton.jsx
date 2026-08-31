"use client";

export function SeatButton({
  id,
  row,
  letter,
  cabinId,
  cabinName,
  price,
  isOccupied,
  isSelected,
  onToggle,
}) {
  const seatLabel = `${row}${letter}`;

  const handleClick = () => {
    if (isOccupied) return;
    onToggle({
      id,
      row,
      letter,
      cabinId,
      cabinName,
      price,
    });
  };

  return (
    <button
      type="button"
      id={`seat-${id}`}
      disabled={isOccupied}
      onClick={handleClick}
      aria-label={`Asiento ${seatLabel}, ${
        isOccupied
          ? "Ocupado"
          : isSelected
          ? "Seleccionado, precio USD " + price
          : "Disponible, precio USD " + price
      }`}
      aria-pressed={isSelected}
      className={`group relative flex flex-col items-center justify-between h-9 sm:h-10 w-9 sm:w-10 rounded-xl p-1 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-violet focus-visible:ring-offset-2 select-none shrink-0 ${
        isOccupied
          ? "bg-[#B7B7C0] cursor-not-allowed opacity-90"
          : isSelected
          ? "bg-brand-violet text-white shadow-glow scale-105 ring-2 ring-brand-violet/40 animate-in zoom-in-75 duration-200"
          : "bg-[#EAEAF0] hover:bg-[#DFDFE7] hover:scale-105 active:scale-90 border border-slate-200/60 shadow-sm"
      }`}
    >
      {/* Respaldo / Cabecero superior */}
      <div
        className={`w-full flex-1 rounded-t-lg flex items-center justify-center transition-all ${
          isSelected
            ? "bg-transparent font-black text-white text-[11px]"
            : isOccupied
            ? "bg-[#A6A6B0]"
            : "bg-[#DFDFE6] group-hover:bg-[#D4D4DC]"
        }`}
      >
        {isSelected ? (
          <span className="animate-in fade-in zoom-in-50 duration-150">{row}</span>
        ) : (
          <span className="text-[9px] font-semibold text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity">
            {letter}
          </span>
        )}
      </div>

      {/* Cojín inferior / División ergonómica del asiento */}
      <div
        className={`w-full h-2 rounded-b-lg mt-0.5 transition-colors ${
          isSelected
            ? "bg-white/30"
            : isOccupied
            ? "bg-[#9696A0]"
            : "bg-[#CECED8] group-hover:bg-[#C2C2CC]"
        }`}
      />
    </button>
  );
}
