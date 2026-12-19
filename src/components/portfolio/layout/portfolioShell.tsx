
"use client";

import { useState, type ReactNode } from "react";
import PortfolioNavbar from "./portfolioNavbar";

export type PortfolioTheme = "light" | "dark";

interface PortfolioShellProps {
  children: ReactNode;
  name: string;
  initialTheme?: PortfolioTheme;
  accentColor?: string;
}

export default function PortfolioShell({
  children,
  name,
  initialTheme = "light",
  accentColor = "#356AE6",
}: PortfolioShellProps) {
  const [theme, setTheme] = useState<PortfolioTheme>(initialTheme);

  return (
    <div
      className="portfolio-theme"
      data-theme={theme}
      style={
        {
          "--portfolio-accent": accentColor,
        } as React.CSSProperties
      }
    >
      <main className="mx-auto min-h-screen w-full max-w-[1440px] overflow-hidden">
        <PortfolioNavbar
          name={name}
          theme={theme}
          onThemeChange={setTheme}
        />

        {children}
      </main>
    </div>
  );
}
