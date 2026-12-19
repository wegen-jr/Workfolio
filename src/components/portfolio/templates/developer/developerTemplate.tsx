
"use client";

import { useState, type ReactNode } from "react";
import DeveloperNavbar from "./components/developerNavbar";
import {
  developerThemes,
  developerLayout,
} from "./styles/developerTheme";
import type { DeveloperTheme } from "./developerTypes";

interface DeveloperTemplateProps {
  children: ReactNode;
  name: string;
  initialTheme?: DeveloperTheme;
}

export default function DeveloperTemplate({
  children,
  name,
  initialTheme = "dark",
}: DeveloperTemplateProps) {
  const [theme, setTheme] = useState<DeveloperTheme>(initialTheme);

  return (
    <div
      style={{
        ...developerThemes[theme],
        backgroundColor: "var(--dev-bg)",
        color: "var(--dev-text)",
        minHeight: "100vh",
        transition: "background-color 250ms, color 250ms",
      }}
        className="overflow-x-clip"    >
      <div
        className="mx-auto w-full"
        style={{
          maxWidth: developerLayout.maxWidth,
          paddingInline: developerLayout.pagePadding,
        }}
      >
        <DeveloperNavbar
          name={name}
          theme={theme}
          onThemeChange={setTheme}
        />
        {children}
      </div>
    </div>
  );
}
