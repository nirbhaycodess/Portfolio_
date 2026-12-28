module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        primary: ['"Space Grotesk"', '"Inter"', "system-ui", "sans-serif"],
        sans: ['"Inter"', "system-ui", "-apple-system", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        surface: {
          base: "#0A0B0D",
          elevated: "#111318",
          card: "#14171D",
          border: "#222630",
          hover: "#1A1E26",
        },
        ink: {
          primary: "#F3F4F6",
          secondary: "#A1A7B3",
          muted: "#6B7280",
        },
        accent: {
          cyan: "#38BDF8",
          emerald: "#34D399",
          amber: "#FBBF24",
          slate: "#94A3B8",
        },
        // Backward-compatible tokens
        "light-content": "#A1A7B3",
        "dark-heading": "#111318",
        "dark-content": "#4B5563",
        "light-heading": "#F3F4F6",
        "dark-mode": "#0A0B0D",
        "dark-card": "#14171D",
        "green-text": "#018C0F",
        greenbg: "#D7FFE0",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      minHeight: {
        11: "2.75rem",
      },
      minWidth: {
        11: "2.75rem",
      },
    },
  },
  plugins: [],
};
