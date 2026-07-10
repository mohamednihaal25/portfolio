"use client";

import { ThemeProvider } from "next-themes";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    // forcedTheme locks to dark permanently — no toggle possible
    <ThemeProvider
      attribute="class"
      forcedTheme="dark"
      storageKey="portfolio-theme"
    >
      {children}
    </ThemeProvider>
  );
}
