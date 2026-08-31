"use client";

import { useState } from "react";
import { CABINS, FLIGHT_INFO } from "../data/cabinData";
import { useSeatSelection } from "../hooks/useSeatSelection";
import { FlightHeader } from "../components/FlightHeader";
import { AircraftIllustration } from "../components/AircraftIllustration";
import { CabinTabs } from "../components/CabinTabs";
import { SeatLegend } from "../components/SeatLegend";
import { CabinPreviewCard } from "../components/CabinPreviewCard";
import { SeatMap } from "../components/SeatMap";
import { BookingSummary } from "../components/BookingSummary";
import { PaymentSheet } from "../components/PaymentSheet";

export default function SeatSelectionPage() {
  const [activeCabinId, setActiveCabinId] = useState("1");
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);

  const {
    selectedSeats,
    selectedCount,
    total,
    limitWarning,
    toggleSeat,
    removeSeat,
    clearSelection,
  } = useSeatSelection([
    // Asientos de demostración iniciales (como en la referencia visual)
    {
      id: "1A",
      row: 1,
      letter: "A",
      cabinId: "1",
      cabinName: "Section 1 (Business Class)",
      price: 480,
      label: "1A",
    },
    {
      id: "2A",
      row: 2,
      letter: "A",
      cabinId: "1",
      cabinName: "Section 1 (Business Class)",
      price: 480,
      label: "2A",
    },
    {
      id: "3A",
      row: 3,
      letter: "A",
      cabinId: "1",
      cabinName: "Section 1 (Business Class)",
      price: 480,
      label: "3A",
    },
    {
      id: "4A",
      row: 4,
      letter: "A",
      cabinId: "1",
      cabinName: "Section 1 (Business Class)",
      price: 480,
      label: "4A",
    },
  ]);

  const activeCabin = CABINS.find((c) => c.id === activeCabinId) || CABINS[0];

  const handlePaymentSuccess = () => {
    // La confirmación se muestra dentro del modal de pago
  };

  const handleClosePayment = () => {
    setIsPaymentOpen(false);
  };

  return (
    <main className="min-h-screen bg-brand-bg px-3 py-4 sm:px-6 sm:py-8 lg:px-10 lg:py-10 flex flex-col justify-center">
      {/* Contenedor Principal Blanco con Bordes Curvos y Sombra Suave */}
      <div className="mx-auto w-full max-w-6xl rounded-3xl sm:rounded-[36px] lg:rounded-[42px] bg-white p-4 sm:p-7 lg:p-10 shadow-soft border border-slate-100/90 relative">
        
        {/* Header Superior del Vuelo */}
        <FlightHeader
          flightInfo={FLIGHT_INFO}
          onBack={() => {
            if (selectedCount > 0) {
              clearSelection();
            }
          }}
        />

        {/* Ilustración Panorámica del Avión con Selector de Cabina y Navegación por Scroll/Swipe */}
        <div className="mt-4 sm:mt-6">
          <AircraftIllustration
            cabins={CABINS}
            activeCabin={activeCabin}
            onSelectCabin={setActiveCabinId}
          />
        </div>

        {/* Barra de Control: Selector de Cabina (1, 2, 3) y Leyenda de Asientos */}
        <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <CabinTabs
            cabins={CABINS}
            activeCabinId={activeCabinId}
            onSelectCabin={setActiveCabinId}
          />
          <SeatLegend />
        </div>

        {/* Contenido Principal: Tarjeta 3D Rendering (Desktop) y Mapa de Asientos */}
        <div className="mt-6 flex flex-col lg:flex-row items-stretch gap-6">
          {/* Tarjeta lateral 3D Rendering solo para Desktop */}
          <CabinPreviewCard activeCabinName={activeCabin.shortTitle} />

          {/* Mapa de asientos interactivo y dinámico */}
          <div className="flex-1 flex flex-col justify-between gap-4">
            <SeatMap
              cabins={CABINS}
              activeCabinId={activeCabinId}
              selectedSeats={selectedSeats}
              onToggleSeat={toggleSeat}
            />

            {/* Barra de Resumen Flotante Desktop (dentro del contenedor de asientos) */}
            <div className="hidden lg:block">
              <BookingSummary
                selectedSeats={selectedSeats}
                selectedCount={selectedCount}
                total={total}
                limitWarning={limitWarning}
                onRemoveSeat={removeSeat}
                onOpenCheckout={() => setIsPaymentOpen(true)}
              />
            </div>
          </div>
        </div>

        {/* Barra de Resumen Fija Mobile */}
        <div className="block lg:hidden">
          <BookingSummary
            selectedSeats={selectedSeats}
            selectedCount={selectedCount}
            total={total}
            limitWarning={limitWarning}
            onRemoveSeat={removeSeat}
            onOpenCheckout={() => setIsPaymentOpen(true)}
          />
        </div>

      </div>

      {/* Espacio adicional inferior en mobile para que el contenido no sea tapado por la barra fija */}
      <div className="h-28 lg:hidden" aria-hidden="true" />

      {/* Modal / Bottom Sheet de Pago */}
      <PaymentSheet
        isOpen={isPaymentOpen}
        onClose={handleClosePayment}
        flightInfo={FLIGHT_INFO}
        selectedSeats={selectedSeats}
        total={total}
        onPaymentSuccess={handlePaymentSuccess}
      />
    </main>
  );
}
