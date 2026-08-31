/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: "#F6F6F8",
          card: "#FFFFFF",
          subtle: "#F2F2F5",
          ink: "#121214",
          violet: "#5A3FEA",
          lime: "#C8FF3D",
          occupied: "#B7B7C0",
          border: "#E5E5EB",
          status: "#22C55E",
          muted: "#8E8E9A",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "-apple-system", "sans-serif"],
      },
      boxShadow: {
        card: "0 10px 40px -10px rgba(18, 18, 20, 0.08)",
        soft: "0 20px 50px -12px rgba(18, 18, 20, 0.12)",
        glow: "0 0 20px rgba(90, 63, 234, 0.35)",
        limeGlow: "0 10px 25px -5px rgba(200, 255, 61, 0.4)",
        plane: "0 25px 40px -15px rgba(0, 0, 0, 0.15)",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
    },
  },
  plugins: [],
};
