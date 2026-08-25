/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#F8FAFC", // Crisp clean light background
        foreground: "#0F172A", // Deep readable slate
        card: {
          DEFAULT: "#FFFFFF",
          hover: "#F8FAFC",
          border: "#E2E8F0",
        },
        primary: {
          DEFAULT: "#059669", // Emerald 600
          hover: "#047857",   // Emerald 700
          light: "#ECFDF5",   // Emerald 50
          glow: "rgba(5, 150, 105, 0.2)",
        },
        secondary: {
          DEFAULT: "#0D9488", // Teal 600
          hover: "#0F766E",
          light: "#F0FDFA",
          glow: "rgba(13, 148, 136, 0.2)",
        },
        accent: {
          emerald: "#10B981", // Success / Satisfied
          amber: "#D97706",   // Warning / Moderate gap
          rose: "#E11D48",    // Critical gap / Struggling
          indigo: "#4F46E5",
        },
        border: "#E2E8F0",
        muted: {
          DEFAULT: "#64748B",
          foreground: "#64748B",
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
      boxShadow: {
        'green-glow': '0 4px 20px -2px rgba(16, 185, 129, 0.25)',
        'card-soft': '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
      },
      animation: {
        "pulse-glow": "pulseGlow 2.5s infinite ease-in-out",
      },
      keyframes: {
        pulseGlow: {
          "0%, 100%": { opacity: 0.7, transform: "scale(1)" },
          "50%": { opacity: 1, transform: "scale(1.02)" },
        },
      },
    },
  },
  plugins: [],
}
