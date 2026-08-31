"use client";

import { useState, useEffect } from "react";
import { X, ShieldCheck, CreditCard, Loader2 } from "lucide-react";
import { formatCurrency } from "../lib/formatCurrency";
import { generateTicketCode } from "../lib/generateTicketCode";
import { ReservationSuccess } from "./ReservationSuccess";

export function PaymentSheet({
  isOpen,
  onClose,
  flightInfo,
  selectedSeats,
  total,
  onPaymentSuccess,
}) {
  const [cardNumber, setCardNumber] = useState("");
  const [cardHolder, setCardHolder] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [ticketCode, setTicketCode] = useState("");
  const [errors, setErrors] = useState({});

  // Reset del estado al abrir/cerrar
  useEffect(() => {
    if (isOpen) {
      setIsProcessing(false);
      setIsConfirmed(false);
      setErrors({});
    }
  }, [isOpen]);

  // Manejador de tecla Escape para accesibilidad
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen && !isProcessing) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, isProcessing, onClose]);

  if (!isOpen) return null;

  // Formateador de tarjeta: 4242 4242 4242 4242
  const handleCardNumberChange = (e) => {
    const raw = e.target.value.replace(/\D/g, "").slice(0, 16);
    const parts = raw.match(/[\s\S]{1,4}/g) || [];
    setCardNumber(parts.join(" "));
    if (errors.cardNumber) setErrors((prev) => ({ ...prev, cardNumber: null }));
  };

  // Formateador de fecha: MM/AA
  const handleExpiryChange = (e) => {
    const raw = e.target.value.replace(/\D/g, "").slice(0, 4);
    if (raw.length >= 3) {
      setExpiry(`${raw.slice(0, 2)}/${raw.slice(2)}`);
    } else {
      setExpiry(raw);
    }
    if (errors.expiry) setErrors((prev) => ({ ...prev, expiry: null }));
  };

  // Formateador de CVC
  const handleCvcChange = (e) => {
    const raw = e.target.value.replace(/\D/g, "").slice(0, 4);
    setCvc(raw);
    if (errors.cvc) setErrors((prev) => ({ ...prev, cvc: null }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validaciones
    const newErrors = {};
    const cleanNum = cardNumber.replace(/\s/g, "");
    if (cleanNum.length < 15) {
      newErrors.cardNumber = "Ingresa los 16 dígitos de la tarjeta";
    }
    if (!cardHolder.trim() || cardHolder.trim().length < 3) {
      newErrors.cardHolder = "Ingresa el nombre del titular";
    }
    if (expiry.length < 5) {
      newErrors.expiry = "Formato MM/AA";
    }
    if (cvc.length < 3) {
      newErrors.cvc = "3 o 4 dígitos";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Iniciar procesamiento simulado
    setIsProcessing(true);
    setTimeout(() => {
      const generatedCode = generateTicketCode("SKY");
      setTicketCode(generatedCode);
      setIsProcessing(false);
      setIsConfirmed(true);
      if (onPaymentSuccess) {
        onPaymentSuccess({ ticketCode: generatedCode, seats: selectedSeats, total });
      }
    }, 1200);
  };

  const handleDone = () => {
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="payment-dialog-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-brand-ink/70 backdrop-blur-sm p-0 sm:p-4 transition-all duration-300"
      onClick={(e) => {
        if (e.target === e.currentTarget && !isProcessing) {
          onClose();
        }
      }}
    >
      <div className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-t-[32px] sm:rounded-[32px] bg-white p-6 sm:p-8 shadow-2xl animate-in slide-in-from-bottom-6 sm:zoom-in-95 duration-200">
        
        {/* Botón de cierre */}
        <button
          type="button"
          disabled={isProcessing}
          onClick={onClose}
          aria-label="Cerrar ventana de pago"
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-brand-ink transition disabled:opacity-30"
        >
          <X className="h-4 w-4" />
        </button>

        {isConfirmed ? (
          <ReservationSuccess
            ticketCode={ticketCode}
            flightInfo={flightInfo}
            selectedSeats={selectedSeats}
            total={total}
            onDone={handleDone}
          />
        ) : (
          <div>
            {/* Cabecera */}
            <div className="pr-10">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-violet">
                PASARELA SEGURA
              </span>
              <h2
                id="payment-dialog-title"
                className="text-xl sm:text-2xl font-black tracking-tight text-brand-ink mt-0.5"
              >
                Completa tu reserva
              </h2>
            </div>

            {/* Resumen del pedido en miniatura */}
            <div className="mt-5 rounded-2xl bg-[#F6F6F9] p-4 border border-slate-200/80 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-brand-ink">
                  {flightInfo.origin} → {flightInfo.destination} · {selectedSeats.length} {selectedSeats.length === 1 ? "asiento" : "asientos"}
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Asientos: {selectedSeats.map((s) => s.label).join(", ")}
                </p>
              </div>
              <div className="text-right">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Total</span>
                <span className="text-lg font-black text-brand-ink">
                  {formatCurrency(total)}
                </span>
              </div>
            </div>

            {/* Formulario de Pago */}
            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              {/* Número de Tarjeta */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                  Número de Tarjeta
                </label>
                <div className="relative mt-1">
                  <input
                    type="text"
                    inputMode="numeric"
                    placeholder="4242 4242 4242 4242"
                    value={cardNumber}
                    onChange={handleCardNumberChange}
                    disabled={isProcessing}
                    className={`w-full rounded-xl border bg-white px-4 py-3 pl-11 text-sm font-medium tracking-wide outline-none transition focus:ring-2 ${
                      errors.cardNumber
                        ? "border-red-400 focus:ring-red-200"
                        : "border-slate-200 focus:border-brand-violet focus:ring-brand-violet/20"
                    }`}
                  />
                  <CreditCard className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                </div>
                {errors.cardNumber && (
                  <p className="mt-1 text-[11px] font-semibold text-red-500">
                    {errors.cardNumber}
                  </p>
                )}
              </div>

              {/* Titular */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                  Titular de la Tarjeta
                </label>
                <input
                  type="text"
                  placeholder="NOMBRE APELLIDO"
                  value={cardHolder}
                  onChange={(e) => {
                    setCardHolder(e.target.value.toUpperCase());
                    if (errors.cardHolder) setErrors((prev) => ({ ...prev, cardHolder: null }));
                  }}
                  disabled={isProcessing}
                  className={`mt-1 w-full rounded-xl border bg-white px-4 py-3 text-sm font-medium uppercase outline-none transition focus:ring-2 ${
                    errors.cardHolder
                      ? "border-red-400 focus:ring-red-200"
                      : "border-slate-200 focus:border-brand-violet focus:ring-brand-violet/20"
                  }`}
                />
                {errors.cardHolder && (
                  <p className="mt-1 text-[11px] font-semibold text-red-500">
                    {errors.cardHolder}
                  </p>
                )}
              </div>

              {/* Vencimiento y CVC */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Vencimiento
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    placeholder="MM/AA"
                    value={expiry}
                    onChange={handleExpiryChange}
                    disabled={isProcessing}
                    className={`mt-1 w-full rounded-xl border bg-white px-4 py-3 text-sm font-medium outline-none transition focus:ring-2 ${
                      errors.expiry
                        ? "border-red-400 focus:ring-red-200"
                        : "border-slate-200 focus:border-brand-violet focus:ring-brand-violet/20"
                    }`}
                  />
                  {errors.expiry && (
                    <p className="mt-1 text-[11px] font-semibold text-red-500">
                      {errors.expiry}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                    CVC
                  </label>
                  <input
                    type="password"
                    inputMode="numeric"
                    placeholder="123"
                    value={cvc}
                    onChange={handleCvcChange}
                    disabled={isProcessing}
                    className={`mt-1 w-full rounded-xl border bg-white px-4 py-3 text-sm font-medium outline-none transition focus:ring-2 ${
                      errors.cvc
                        ? "border-red-400 focus:ring-red-200"
                        : "border-slate-200 focus:border-brand-violet focus:ring-brand-violet/20"
                    }`}
                  />
                  {errors.cvc && (
                    <p className="mt-1 text-[11px] font-semibold text-red-500">
                      {errors.cvc}
                    </p>
                  )}
                </div>
              </div>

              {/* Badge de seguridad */}
              <div className="flex items-center gap-2 pt-1 text-[11px] text-slate-400">
                <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>Pago simulado protegido con cifrado SSL bancario.</span>
              </div>

              {/* Botón Pagar */}
              <button
                type="submit"
                disabled={isProcessing}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-brand-ink py-4 px-6 font-black text-white transition hover:bg-brand-violet active:scale-95 disabled:opacity-75 shadow-lg shadow-brand-ink/10"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span>Procesando pago...</span>
                  </>
                ) : (
                  <span>Pagar y reservar ({formatCurrency(total)})</span>
                )}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
