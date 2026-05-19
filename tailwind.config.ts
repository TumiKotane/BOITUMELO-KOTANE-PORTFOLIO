import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // VSCode Dark+ inspired palette
        background: "#1e1e1e",
        "editor-bg": "#1e1e1e",
        "sidebar-bg": "#252526",
        "activitybar-bg": "#333333",
        "titlebar-bg": "#3c3c3c",
        "tab-active": "#1e1e1e",
        "tab-inactive": "#2d2d2d",
        "statusbar-bg": "#007acc",
        "statusbar-text": "#ffffff",
        surface: "#252526",
        border: "#3c3c3c",
        "border-subtle": "#2d2d2d",
        accent: "#007acc",
        "accent-hover": "#1a8fd1",
        "accent-focus": "#0098ff",
        text: {
          primary: "#d4d4d4",
          secondary: "#858585",
          muted: "#6a6a6a",
        },
        // Syntax highlighting colors
        syntax: {
          keyword: "#569cd6",
          string: "#ce9178",
          number: "#b5cea8",
          function: "#dcdcaa",
          variable: "#9cdcfe",
          type: "#4ec9b0",
          comment: "#6a9955",
          operator: "#d4d4d4",
          class: "#4ec9b0",
          property: "#9cdcfe",
        },
        // UI state colors
        "line-highlight": "#2a2d2e",
        "selection": "#264f78",
        "find-match": "#515c6a",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Consolas", "Courier New", "monospace"],
      },
      fontSize: {
        body: ["0.8125rem", { lineHeight: "1.6" }],
        subheading: ["1rem", { lineHeight: "1.5" }],
        heading: ["1.25rem", { lineHeight: "1.4" }],
        display: ["1.5rem", { lineHeight: "1.3" }],
        hero: ["2rem", { lineHeight: "1.2" }],
        "editor": ["0.875rem", { lineHeight: "1.5" }],
        "sidebar": ["0.8125rem", { lineHeight: "1.4" }],
        "statusbar": ["0.75rem", { lineHeight: "1.4" }],
        "tab": ["0.8125rem", { lineHeight: "2.25rem" }],
      },
      maxWidth: {
        content: "1280px",
      },
      animation: {
        marquee: "marquee 30s linear infinite",
        "cursor-blink": "blink 1s step-end infinite",
        "typing": "typing 3.5s steps(40, end)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        typing: {
          "from": { width: "0" },
          "to": { width: "100%" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
