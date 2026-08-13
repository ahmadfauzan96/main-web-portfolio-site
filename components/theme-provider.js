"use client";
import { ThemeProvider as NextThemesProvider } from "next-themes";

/**
 * @param {{children: React.ReactNode}} props
 */
export default function ThemeProvider({ children, ...props }) {
  return (
    <NextThemesProvider
      {...props}
      scriptProps={
        typeof window === "undefined" ? { type: "application/json; charset=utf-8" } : undefined
      }
    >
      {children}
    </NextThemesProvider>
  );
}
