
import type { CSSProperties } from "react";
import type { DeveloperTheme } from "../developerTypes";

export const developerThemes: Record<DeveloperTheme, CSSProperties> = {
  dark: {
    "--dev-bg": "#08090B",
    "--dev-surface": "#111317",
    "--dev-surface-hover": "#191C22",
    "--dev-text": "#F5F5F5",
    "--dev-muted": "#969BA5",
    "--dev-border": "rgba(255,255,255,0.11)",
    "--dev-accent": "#648BFF",
    "--dev-accent-soft": "rgba(75,115,255,0.16)",
    colorScheme: "dark",
  } as CSSProperties,

  light: {
    "--dev-bg": "#F8F8F6",
    "--dev-surface": "#FFFFFF",
    "--dev-surface-hover": "#F0F0EE",
    "--dev-text": "#101114",
    "--dev-muted": "#666B75",
    "--dev-border": "rgba(0,0,0,0.12)",
    "--dev-accent": "#365FEA",
    "--dev-accent-soft": "rgba(54,95,234,0.10)",
    colorScheme: "light",
  } as CSSProperties,
};

export const developerLayout = {
  maxWidth: "1440px",
  pagePadding: "clamp(22px, 5.5vw, 84px)",
};
