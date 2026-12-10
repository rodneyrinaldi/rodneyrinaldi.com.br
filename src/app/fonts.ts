import localFont from "next/font/local";

// All four families are open source (SIL Open Font License) and served from this domain.
export const sans = localFont({
  src: "../fonts/google-sans-flex.woff2",
  weight: "100 900",
  variable: "--font-sans",
  display: "swap",
});

export const code = localFont({
  src: "../fonts/google-sans-code.woff2",
  weight: "300 800",
  variable: "--font-code",
  display: "swap",
});

export const serif = localFont({
  src: [
    { path: "../fonts/instrument-serif.woff2", weight: "400", style: "normal" },
    { path: "../fonts/instrument-serif-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-serif",
  display: "swap",
});

export const textSerif = localFont({
  src: [
    { path: "../fonts/source-serif-4.woff2", weight: "400", style: "normal" },
    { path: "../fonts/source-serif-4-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-text-serif",
  display: "swap",
  preload: false,
});
