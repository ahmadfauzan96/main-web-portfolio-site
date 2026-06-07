"use client";
import { ThemeProvider as NextThemesProvider } from "next-themes";

export default function ThemeProvider({ children, ...props }) {
  return (
    <NextThemesProvider
      {...props}
      scriptProps={typeof window === "undefined" ? { type: "application/json" } : undefined}
    >
      {children}
    </NextThemesProvider>
  );
}
