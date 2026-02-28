/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"] ,
  theme: {
    extend: {
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Manrope", "sans-serif"]
      },
      colors: {
        ink: {
          900: "#0b1220",
          800: "#121a2b",
          700: "#1a2338"
        },
        haze: {
          50: "#f7f8fb",
          100: "#eef1f6",
          200: "#e2e7f0"
        },
        steel: {
          600: "#4b5d77",
          500: "#607595",
          400: "#7d91ad"
        },
        accent: {
          600: "#1c5d6b",
          500: "#2a7281",
          400: "#3d8c9a"
        }
      },
      boxShadow: {
        soft: "0 18px 60px -28px rgba(15, 23, 42, 0.35)",
        lift: "0 20px 40px -24px rgba(17, 24, 39, 0.45)",
        tile: "0 12px 26px -20px rgba(15, 23, 42, 0.4)"
      }
    }
  },
  plugins: []
};
