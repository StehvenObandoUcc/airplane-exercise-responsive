import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  title: "Elige tu asiento — Skyline Airways | BOG → MDE",
  description:
    "Selección interactiva de asientos para el vuelo BOG → MDE. Experiencia de reserva premium, clara y fluida con mapa de cabina en tiempo real.",
  keywords: ["vuelos", "asientos", "check-in", "Bogota", "Medellin", "aerolinea"],
  authors: [{ name: "Stehven Obando" }],
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${inter.variable} font-sans antialiased`}>
      <body className="min-h-screen bg-brand-bg text-brand-ink selection:bg-brand-violet selection:text-white">
        {children}
      </body>
    </html>
  );
}
