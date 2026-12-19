
"use client";

import { useState } from "react";
import { Menu, Moon, Sun, X, ArrowUpRight } from "lucide-react";
import type { DeveloperTheme } from "../developerTypes";

interface Props {
  name: string;
  theme: DeveloperTheme;
  onThemeChange: (theme: DeveloperTheme) => void;
}

const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function DeveloperNavbar({
  name,
  theme,
  onThemeChange,
}: Props) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
<header
  className="sticky top-0 z-50 border-b backdrop-blur-xl"
  style={{
    borderColor: "var(--dev-border)",
    backgroundColor: "var(--dev-bg)",
  }}
>      <nav className="flex h-[76px] items-center justify-between">
        <a href="#home" className="text-lg font-bold tracking-tight">
          {name.split(" ")[0]}
          <span style={{ color: "var(--dev-accent)" }}>.</span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs transition-colors hover:text-[var(--dev-accent)]"
              style={{ color: "var(--dev-muted)" }}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onThemeChange(theme === "dark" ? "light" : "dark")}
            aria-label="Toggle color theme"
            className="rounded-full border p-2.5"
            style={{ borderColor: "var(--dev-border)" }}
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-md bg-[var(--dev-text)] px-4 py-2.5 text-xs font-semibold text-[var(--dev-bg)] sm:flex"
          >
            Let's Talk <ArrowUpRight size={14} />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-md border p-2 lg:hidden"
            style={{ borderColor: "var(--dev-border)" }}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div
          className="absolute left-0 right-0 top-full border-b p-6 lg:hidden"
          style={{
            backgroundColor: "var(--dev-bg)",
            borderColor: "var(--dev-border)",
          }}
        >
          <div className="flex flex-col gap-5">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
