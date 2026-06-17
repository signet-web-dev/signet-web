/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",

  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],

  theme: {
    extend: {
      /* =========================
      COLORS
      ========================= */

      colors: {
        background: "#fbf8fb",

        surface: "#fbf8fb",
        "surface-dim": "#dbd9dc",

        "surface-container-lowest": "#ffffff",
        "surface-container-low": "#f5f3f5",
        "surface-container": "#efedef",
        "surface-container-high": "#eae7ea",
        "surface-container-highest": "#e4e2e4",

        "surface-variant": "#e4e2e4",

        primary: "#080606",
        "on-primary": "#ffffff",
        "primary-container": "#221e1f",
        "primary-fixed": "#e9e0e1",
        "primary-fixed-dim": "#cdc4c5",

        secondary: "#6f5d00",
        "secondary-container": "#fdd814",
        "secondary-fixed": "#ffe262",
        "secondary-fixed-dim": "#e7c500",

        tertiary: "#010800",
        "tertiary-container": "#062500",
        "tertiary-fixed": "#b7f39c",
        "tertiary-fixed-dim": "#9cd682",

        outline: "#7e7577",
        "outline-variant": "#cfc4c6",

        error: "#ba1a1a",
        "error-container": "#ffdad6",

        "on-background": "#1b1b1d",
        "on-surface": "#1b1b1d",
        "on-surface-variant": "#4c4547",

        "inverse-surface": "#303032",
        "inverse-on-surface": "#f2f0f2",
      },

      /* =========================
      TYPOGRAPHY
      ========================= */

      fontFamily: {
        display: ["Rubik", "sans-serif"],
        headline: ["Rubik", "sans-serif"],
        body: ["Inter", "sans-serif"],
        label: ["IBM Plex Sans", "sans-serif"],
      },

      fontSize: {
        "display-lg": [
          "48px",
          {
            lineHeight: "1.1",
            fontWeight: "700",
          },
        ],

        "headline-lg": [
          "32px",
          {
            lineHeight: "1.2",
            fontWeight: "700",
          },
        ],

        "headline-md": [
          "24px",
          {
            lineHeight: "1.3",
            fontWeight: "500",
          },
        ],

        "body-lg": [
          "18px",
          {
            lineHeight: "1.6",
            fontWeight: "400",
          },
        ],

        "body-md": [
          "16px",
          {
            lineHeight: "1.5",
            fontWeight: "400",
          },
        ],

        "label-sm": [
          "12px",
          {
            lineHeight: "1.2",
            fontWeight: "500",
          },
        ],

        "label-bold": [
          "14px",
          {
            lineHeight: "1.2",
            letterSpacing: "0.05em",
            fontWeight: "600",
          },
        ],
      },

      /* =========================
      SPACING
      ========================= */

      spacing: {
        base: "8px",

        "gutter-mobile": "16px",
        "gutter-desktop": "24px",

        "margin-mobile": "16px",

        "container-max": "1280px",
      },

      /* =========================
      BORDER RADIUS
      ========================= */

      borderRadius: {
        sm: "2px",
        DEFAULT: "4px",
        md: "8px",
        lg: "12px",
        xl: "16px",
        "2xl": "24px",
        full: "9999px",
      },

      /* =========================
      SHADOWS
      ========================= */

      boxShadow: {
        card: "0 2px 10px rgba(0,0,0,0.04)",
        soft: "0 4px 20px rgba(0,0,0,0.06)",
      },

      /* =========================
      CONTAINER
      ========================= */

      maxWidth: {
        "container-max": "1280px",
      },

      /* =========================
      ANIMATION
      ========================= */

      transitionTimingFunction: {
        smooth: "cubic-bezier(0.4, 0, 0.2, 1)",
      },

      transitionDuration: {
        250: "250ms",
        400: "400ms",
      },
    },
  },

  plugins: [],
};
