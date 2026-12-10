import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: { DEFAULT: "1.25rem", md: "2rem" }, screens: { "2xl": "1200px" } },
    extend: {
      colors: {
        cream: { DEFAULT: "#FAF8F4", 100: "#F5F2EB", 200: "#EDE8DD" },
        ink: { DEFAULT: "#1C2420", soft: "#4A544F", muted: "#7A847F" },
        sage: { 50: "#EEF5F0", 100: "#DCEBE1", 200: "#B9D7C3", 400: "#6FAE86", 500: "#3F8F63", 600: "#2F7650", 700: "#255E40" },
        sky: { 50: "#EEF4FA", 100: "#DCE8F5", 400: "#6C9BCB", 500: "#4A7FB5" },
      },
      fontFamily: { sans: ["var(--font-jakarta)", "system-ui", "sans-serif"] },
      boxShadow: {
        soft: "0 1px 2px rgba(28,36,32,.04), 0 8px 24px -8px rgba(28,36,32,.08)",
        lift: "0 2px 4px rgba(28,36,32,.04), 0 20px 40px -12px rgba(28,36,32,.16)",
      },
      borderRadius: { "4xl": "2rem" },
    },
  },
  plugins: [],
};
export default config;
