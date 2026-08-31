"use client";

import { useMemo } from "react";
import { SeatButton } from "./SeatButton";
import { formatCurrency } from "../lib/formatCurrency";

export function SeatMap({
  cabins = [],
  activeCabinId = "1",
  selectedSeats = [],
  onToggleSeat,
}) {
  const cabinsList = Array.isArray(cabins) ? cabins : [];
  const activeCabin =
    cabinsList.find((c) => c.id === activeCabinId) ||
    cabinsList[0] || {
      id: "1",
      name: "Cabina",
      price: 0,
      rows: [1, 2, 3, 4, 5, 6, 7, 8],
      leftColumns: ["A", "B", "C"],
      rightColumns: ["D", "E", "F"],
      occupiedSeats: [],
    };

  const occupiedSet = useMemo(
    () => new Set(activeCabin.occupiedSeats),
    [activeCabin.occupiedSeats]
  );
  const selectedSet = useMemo(
    () => new Set(selectedSeats.map((s) => s.id)),
    [selectedSeats]
  );

  const totalSeatsInActiveCabin =
    activeCabin.rows.length *
    (activeCabin.leftColumns.length + activeCabin.rightColumns.length);
  const freeSeatsCount =
    totalSeatsInActiveCabin - activeCabin.occupiedSeats.length;

  return (
    <div
      className="relative flex-1 rounded-3xl bg-[#F4F4F7] p-4 sm:p-6 lg:p-7 border border-slate-200/80 shadow-sm flex flex-col justify-between overflow-hidden"
    >
      {/* Cabecera del panel de asientos con información dinámica */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 sm:pb-5 border-b border-slate-200/70">
        <div>
          <h2
            key={activeCabin.name}
            className="text-base sm:text-lg font-bold tracking-tight text-brand-ink animate-in fade-in duration-200"
          >
            {activeCabin.name}
          </h2>
        </div>

        <div
          key={activeCabin.price}
          className="text-xs font-medium text-slate-500 flex items-center gap-1.5 animate-in fade-in duration-200"
        >
          <span className="font-semibold text-brand-ink">{freeSeatsCount} libres</span>
          <span>·</span>
          <span>{formatCurrency(activeCabin.price)} / asiento</span>
        </div>
      </div>

      {/* --- VISTA DESKTOP: DISPOSICIÓN HORIZONTAL CENTRADA Y ESTABLE (Referencia 1) --- */}
      <div className="hidden lg:flex items-center justify-center py-6 px-2 w-full my-auto overflow-x-auto no-scrollbar">
        <div
          key={activeCabin.id}
          className="flex items-center justify-center gap-5 xl:gap-7 animate-in fade-in slide-in-from-right-4 duration-300 select-none"
        >
          {/* Mamparo / Franja diagonal izquierda */}
          <div
            className="w-4 h-64 shrink-0 rounded-xl border border-slate-300/80 opacity-60 flex flex-col justify-between py-2"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, #cbd5e1, #cbd5e1 4px, transparent 4px, transparent 8px)",
            }}
            aria-hidden="true"
          />

          {/* Grilla horizontal de asientos con tamaño estándar fijo */}
          <div className="flex flex-col gap-3">
            {/* Números de fila en la parte superior (1..8) */}
            <div className="flex pl-8 gap-3">
              {activeCabin.rows.map((rowNum) => (
                <div
                  key={rowNum}
                  className="w-10 text-center text-xs font-bold text-slate-400 select-none"
                >
                  {rowNum}
                </div>
              ))}
            </div>

            {/* Grupo superior de columnas (A, B, C) */}
            <div className="flex flex-col gap-2">
              {activeCabin.leftColumns.map((letter) => (
                <div key={letter} className="flex items-center gap-3">
                  <span className="w-5 text-center text-xs font-bold text-slate-400 select-none shrink-0">
                    {letter}
                  </span>
                  <div className="flex gap-3">
                    {activeCabin.rows.map((rowNum) => {
                      const seatId = `${rowNum}${letter}`;
                      const isOccupied = occupiedSet.has(seatId);
                      const isSelected = selectedSet.has(seatId);

                      return (
                        <SeatButton
                          key={seatId}
                          id={seatId}
                          row={rowNum}
                          letter={letter}
                          cabinId={activeCabin.id}
                          cabinName={activeCabin.name}
                          price={activeCabin.price}
                          isOccupied={isOccupied}
                          isSelected={isSelected}
                          onToggle={onToggleSeat}
                        />
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Pasillo central horizontal */}
            <div
              className="h-5 flex items-center pl-8 select-none"
              aria-hidden="true"
            >
              <div className="w-full border-t border-dashed border-slate-300/80 opacity-70" />
            </div>

            {/* Grupo inferior de columnas (D, E, F) */}
            <div className="flex flex-col gap-2">
              {activeCabin.rightColumns.map((letter) => (
                <div key={letter} className="flex items-center gap-3">
                  <span className="w-5 text-center text-xs font-bold text-slate-400 select-none shrink-0">
                    {letter}
                  </span>
                  <div className="flex gap-3">
                    {activeCabin.rows.map((rowNum) => {
                      const seatId = `${rowNum}${letter}`;
                      const isOccupied = occupiedSet.has(seatId);
                      const isSelected = selectedSet.has(seatId);

                      return (
                        <SeatButton
                          key={seatId}
                          id={seatId}
                          row={rowNum}
                          letter={letter}
                          cabinId={activeCabin.id}
                          cabinName={activeCabin.name}
                          price={activeCabin.price}
                          isOccupied={isOccupied}
                          isSelected={isSelected}
                          onToggle={onToggleSeat}
                        />
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mamparo / Franja diagonal derecha */}
          <div
            className="w-4 h-64 shrink-0 rounded-xl border border-slate-300/80 opacity-60 flex flex-col justify-between py-2"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, #cbd5e1, #cbd5e1 4px, transparent 4px, transparent 8px)",
            }}
            aria-hidden="true"
          />
        </div>
      </div>

      {/* --- VISTA MOBILE / TABLET: DISPOSICIÓN VERTICAL FLUIDA (Referencia 2) --- */}
      <div
        key={`mobile-${activeCabin.id}`}
        className="flex lg:hidden flex-col items-center py-3 w-full max-h-[440px] overflow-y-auto no-scrollbar animate-in fade-in duration-300"
      >
        {/* Cabecera de letras de columna */}
        <div className="grid grid-cols-[repeat(3,minmax(34px,42px))_30px_repeat(3,minmax(34px,42px))] gap-1.5 sm:gap-2 mb-2.5 text-center text-xs font-bold text-slate-400 select-none">
          {activeCabin.leftColumns.map((l) => (
            <span key={l}>{l}</span>
          ))}
          <span className="text-[10px] text-slate-300">FILA</span>
          {activeCabin.rightColumns.map((r) => (
            <span key={r}>{r}</span>
          ))}
        </div>

        {/* Filas verticales con número en el pasillo central */}
        <div className="flex flex-col gap-2 w-fit">
          {activeCabin.rows.map((rowNum) => (
            <div
              key={rowNum}
              className="grid grid-cols-[repeat(3,minmax(34px,42px))_30px_repeat(3,minmax(34px,42px))] items-center gap-1.5 sm:gap-2"
            >
              {/* Asientos Izquierda (A, B, C) */}
              {activeCabin.leftColumns.map((letter) => {
                const seatId = `${rowNum}${letter}`;
                const isOccupied = occupiedSet.has(seatId);
                const isSelected = selectedSet.has(seatId);

                return (
                  <SeatButton
                    key={seatId}
                    id={seatId}
                    row={rowNum}
                    letter={letter}
                    cabinId={activeCabin.id}
                    cabinName={activeCabin.name}
                    price={activeCabin.price}
                    isOccupied={isOccupied}
                    isSelected={isSelected}
                    onToggle={onToggleSeat}
                  />
                );
              })}

              {/* Número de fila en el pasillo central */}
              <div className="text-center text-xs font-bold text-slate-400 select-none">
                {rowNum}
              </div>

              {/* Asientos Derecha (D, E, F) */}
              {activeCabin.rightColumns.map((letter) => {
                const seatId = `${rowNum}${letter}`;
                const isOccupied = occupiedSet.has(seatId);
                const isSelected = selectedSet.has(seatId);

                return (
                  <SeatButton
                    key={seatId}
                    id={seatId}
                    row={rowNum}
                    letter={letter}
                    cabinId={activeCabin.id}
                    cabinName={activeCabin.name}
                    price={activeCabin.price}
                    isOccupied={isOccupied}
                    isSelected={isSelected}
                    onToggle={onToggleSeat}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
