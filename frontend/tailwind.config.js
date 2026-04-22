/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1200px",
      },
    },
    extend: {
      colors: {
        neon: {
          blue: "hsl(var(--neon-blue))",
          purple: "hsl(var(--neon-purple))",
          red: "hsl(var(--neon-red))",
          magenta: "hsl(var(--neon-magenta))"
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
      },
      backgroundImage: {
        "gradient-brand": "linear-gradient(135deg, hsl(var(--neon-blue)), hsl(var(--neon-purple)))",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Space Grotesk", "sans-serif"],
      },
      keyframes: {
        "float-blob": {
          "0%, 100%": { transform: "translateY(0) scale(1)", opacity: 0.3 },
          "50%": { transform: "translateY(-20px) scale(1.05)", opacity: 0.5 },
        },
        "fade-up": {
          "0%": { opacity: 0, transform: "translateY(10px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        "pulse-red": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(255, 0, 60, 0.4)" },
          "50%": { boxShadow: "0 0 15px 5px rgba(255, 0, 60, 0.4)" },
        },
        "shimmer": {
          "100%": { transform: "translateX(100%)" },
        }
      },
      animation: {
        "float-blob": "float-blob 6s ease-in-out infinite",
        "fade-up": "fade-up 0.4s ease-out forwards",
        "pulse-red": "pulse-red 2s infinite",
        "shimmer": "shimmer 2s infinite",
      },
    },
  },
  plugins: [],
}
