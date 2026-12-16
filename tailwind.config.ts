import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    // Grids open at `tablet`, the statement pins from `wide`, nav links show from `nav`, and the
    // program cards sit four in a row from `desk`.
    screens: { tablet: "700px", wide: "801px", nav: "901px", desk: "1100px" },
    extend: {
      colors: {
        paper: "#FFF6EA",
        ink: "#2B1B2E",
        tangerine: "#FF8A4C",
        sun: "#FFCB45",
        rose: "#FF9DB0",
        leaf: "#7DCB9C",
        lilac: "#CDB1F5",
        // Color blocks below the hero.
        butter: "#FFE29A",
        sage: "#CFE3C0",
        coral: "#F6A98F",
        sky: "#BCDCF5",
        // The hero tile already uses `lilac`, so the block color has its own name.
        "lilac-soft": "#DCC8F4",
      },
      fontFamily: {
        display: ["var(--font-display)", '"Helvetica Neue"', "Arial", "sans-serif"],
        body: ["var(--font-body)", '"Helvetica Neue"', "Arial", "sans-serif"],
      },
      // How far color blocks, cards and photo frames sit in from the page edge.
      spacing: { edge: "max(12px, 1.5vw)" },
      borderRadius: { block: "28px", frame: "24px", photo: "20px" },
      backgroundImage: {
        // Placeholder tones for photo slots without a src.
        "tone-sand": "linear-gradient(155deg,#EAD6BE,#C8A583)",
        "tone-dusk": "linear-gradient(155deg,#6A4459,#2B1B2E)",
        "tone-gold": "linear-gradient(155deg,#F8DE96,#E3A741)",
        "tone-clay": "linear-gradient(155deg,#F2AE88,#C8603A)",
      },
      transitionTimingFunction: { settle: "cubic-bezier(.2,.8,.2,1)" },
    },
  },
  plugins: [
    // html.anim is set before first paint when motion is allowed (see lib/motion-boot.ts).
    plugin(({ addVariant }) => addVariant("anim", "html.anim &")),
  ],
};

export default config;
