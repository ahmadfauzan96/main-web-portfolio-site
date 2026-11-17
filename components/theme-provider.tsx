"use client";
import {
  ThemeProvider as NextThemesProvider,
  type ThemeProviderProps as NextThemeProviderProps,
} from "next-themes";
import type { JSX, ReactNode } from "react";

interface ThemeProviderProps extends NextThemeProviderProps {
  children: ReactNode;
}

export default function ThemeProvider({ children, ...props }: ThemeProviderProps): JSX.Element {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}
