"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type ThemePreference = "light" | "dark" | "system";
export type ResolvedMode = "light" | "dark";

interface ThemeContextType {
  mode: ThemePreference;
  resolvedMode: ResolvedMode;
  toggleTheme: () => void;
  setMode: (mode: ThemePreference) => void;
}

const ThemeContext = createContext<ThemeContextType>({
  mode: "light",
  resolvedMode: "light",
  toggleTheme: () => {},
  setMode: () => {},
});

export function ThemeContextProvider({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = useState<ThemePreference>("light");
  const [resolvedMode, setResolvedMode] = useState<ResolvedMode>("light");
  const [mounted, setMounted] = useState(false);

  // Initialize theme from localStorage or system on mount
  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem("theme_mode") as ThemePreference | null;
    if (saved && (saved === "light" || saved === "dark" || saved === "system")) {
      setModeState(saved);
    } else {
      setModeState("light");
    }
  }, []);

  // Update resolved mode and document class
  useEffect(() => {
    if (!mounted) return;

    let target: ResolvedMode = "light";
    if (mode === "system") {
      const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      target = systemDark ? "dark" : "light";
    } else {
      target = mode;
    }

    setResolvedMode(target);

    // Apply or remove .dark class on root html element
    const root = document.documentElement;
    if (target === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }

    // Persist preference
    localStorage.setItem("theme_mode", mode);
  }, [mode, mounted]);

  // Listen to system preference changes if in system mode
  useEffect(() => {
    if (mode !== "system") return;

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = (e: MediaQueryListEvent) => {
      const newResolved: ResolvedMode = e.matches ? "dark" : "light";
      setResolvedMode(newResolved);
      if (newResolved === "dark") {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, [mode]);

  const toggleTheme = () => {
    setModeState((current) => {
      const next: ThemePreference = resolvedMode === "light" ? "dark" : "light";
      return next;
    });
  };

  const setMode = (newMode: ThemePreference) => {
    setModeState(newMode);
  };

  return (
    <ThemeContext.Provider
      value={{
        mode,
        resolvedMode,
        toggleTheme,
        setMode,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useThemeContext() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useThemeContext must be used within a ThemeContextProvider");
  }
  return context;
}
