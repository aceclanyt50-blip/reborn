import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    screens: {
      xs: "375px",
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },
    extend: {
      colors: {
        ink: "var(--ink)",
        bone: "var(--bone)",
        paper: "var(--bone)",
        surface: "var(--surface)",
        hairline: "var(--hairline)",
        "hairline-dark": "var(--hairline-dark)",
        muted: "var(--muted)",
        "muted-dark": "var(--muted-dark)",
        charcoal: "var(--charcoal)",
        grey: "var(--grey)",
        navy: "var(--navy)",
        brown: "var(--brown)",
        olive: "var(--olive)",
        offwhite: "var(--offwhite)",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-display)"],
      },
      letterSpacing: {
        wide2: "0.12em",
        wide3: "0.22em",
        tightest: "-0.03em",
      },
      maxWidth: {
        content: "1440px",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "reveal": {
          "0%": { transform: "scaleX(1)" },
          "100%": { transform: "scaleX(0)" },
        },
        "slide-in-right": {
          "0%": { transform: "translateX(100%)" },
          "100%": { transform: "translateX(0)" },
        },
        "marquee": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.9s cubic-bezier(0.16,1,0.3,1) both",
        "fade-in": "fade-in 0.8s ease both",
        "slide-in-right": "slide-in-right 0.45s cubic-bezier(0.16,1,0.3,1) both",
        marquee: "marquee 28s linear infinite",
      },
      transitionTimingFunction: {
        premium: "cubic-bezier(0.16,1,0.3,1)",
      },
    },
  },
  plugins: [],
};
export default config;
