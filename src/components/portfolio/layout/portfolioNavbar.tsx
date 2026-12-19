
"use client";

import { Menu, Moon, Sun, X } from "lucide-react";
import { useState } from "react";
import type { PortfolioTheme } from "./portfolioShell";

interface PortfolioNavbarProps {
  name: string;
  theme: PortfolioTheme;
  onThemeChange: (theme: PortfolioTheme) => void;
}

const navigation = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function PortfolioNavbar({
  name,
  theme,
  onThemeChange,
}: PortfolioNavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const isDark = theme === "dark";

  const initials = name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  function toggleTheme() {
    onThemeChange(isDark ? "light" : "dark");
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--portfolio-border)] bg-[var(--portfolio-bg)]/90 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        <a href="#home" className="flex items-center gap-3">
          <div
            className="flex h-10 w-10 items-center justify-center rounded-xl text-sm font-bold text-white"
            style={{ backgroundColor: "var(--portfolio-accent)" }}
          >
            {initials}
          </div>

          <span className="text-lg font-semibold tracking-tight text-[var(--portfolio-text)]">
            {name}
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-[var(--portfolio-muted)] transition hover:text-[var(--portfolio-text)]"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-4 md:flex">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
            className="rounded-full border border-[var(--portfolio-border)] p-2.5 text-[var(--portfolio-muted)] transition hover:bg-[var(--portfolio-surface-secondary)]"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <a
            href="#contact"
            className="rounded-lg px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
            style={{ backgroundColor: "var(--portfolio-accent)" }}
          >
            Let's Talk
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
            className="rounded-lg border border-[var(--portfolio-border)] p-2.5 text-[var(--portfolio-muted)]"
          >
            {isDark ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          <button
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="rounded-lg p-2 text-[var(--portfolio-text)] hover:bg-[var(--portfolio-surface-secondary)]"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="border-t border-[var(--portfolio-border)] bg-[var(--portfolio-bg)] px-6 py-5 md:hidden">
          <div className="flex flex-col gap-5">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm font-medium text-[var(--portfolio-muted)] transition hover:text-[var(--portfolio-text)]"
              >
                {item.label}
              </a>
            ))}

            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-5 py-3 text-center text-sm font-semibold text-white"
              style={{ backgroundColor: "var(--portfolio-accent)" }}
            >
              Let's Talk
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
