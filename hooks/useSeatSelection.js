"use client";

import { useState, useMemo, useCallback } from "react";

const MAX_SEATS = 4;

export function useSeatSelection(initialSeats = []) {
  const [selectedSeats, setSelectedSeats] = useState(initialSeats);
  const [limitWarning, setLimitWarning] = useState(false);

  const isSelected = useCallback(
    (seatId) => selectedSeats.some((s) => s.id === seatId),
    [selectedSeats]
  );

  const removeSeat = useCallback((seatId) => {
    setSelectedSeats((prev) => prev.filter((s) => s.id !== seatId));
    setLimitWarning(false);
  }, []);

  const clearSelection = useCallback(() => {
    setSelectedSeats([]);
    setLimitWarning(false);
  }, []);

  const toggleSeat = useCallback(
    (seat) => {
      const alreadySelected = selectedSeats.some((s) => s.id === seat.id);

      if (alreadySelected) {
        setSelectedSeats((prev) => prev.filter((s) => s.id !== seat.id));
        setLimitWarning(false);
        return { action: "removed", seat };
      }

      if (selectedSeats.length >= MAX_SEATS) {
        setLimitWarning(true);
        setTimeout(() => setLimitWarning(false), 3000);
        return {
          action: "blocked",
          reason: `Límite alcanzado: máximo ${MAX_SEATS} asientos por reserva.`,
        };
      }

      const newSeatItem = {
        id: seat.id,
        row: seat.row,
        letter: seat.letter,
        cabinId: seat.cabinId,
        cabinName: seat.cabinName,
        price: seat.price,
        label: `${seat.row}${seat.letter}`,
      };

      setSelectedSeats((prev) => [...prev, newSeatItem]);
      setLimitWarning(false);
      return { action: "added", seat: newSeatItem };
    },
    [selectedSeats]
  );

  const total = useMemo(() => {
    return selectedSeats.reduce((sum, s) => sum + (s.price || 0), 0);
  }, [selectedSeats]);

  const cabinBreakdown = useMemo(() => {
    const map = {};
    for (const seat of selectedSeats) {
      if (!map[seat.cabinName]) {
        map[seat.cabinName] = {
          name: seat.cabinName,
          count: 0,
          pricePerSeat: seat.price,
          subtotal: 0,
          seats: [],
        };
      }
      map[seat.cabinName].count += 1;
      map[seat.cabinName].subtotal += seat.price;
      map[seat.cabinName].seats.push(seat.label);
    }
    return Object.values(map);
  }, [selectedSeats]);

  return {
    selectedSeats,
    selectedCount: selectedSeats.length,
    maxSeats: MAX_SEATS,
    limitWarning,
    dismissWarning: () => setLimitWarning(false),
    toggleSeat,
    removeSeat,
    clearSelection,
    isSelected,
    getTotal: () => total,
    total,
    getCabinBreakdown: () => cabinBreakdown,
    cabinBreakdown,
  };
}
