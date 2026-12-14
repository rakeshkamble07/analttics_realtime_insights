"use client";

import React, { useMemo } from "react";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

import { ThemeContextProvider, useThemeContext } from "@/context/ThemeContext";
import { getAppTheme } from "@/theme/theme";

interface MuiProviderProps {
  children: React.ReactNode;
}

function InnerThemeProvider({ children }: { children: React.ReactNode }) {
  const { resolvedMode } = useThemeContext();

  const theme = useMemo(() => {
    return getAppTheme(resolvedMode);
  }, [resolvedMode]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}

export default function MuiProvider({ children }: MuiProviderProps) {
  return (
    <ThemeContextProvider>
      <InnerThemeProvider>{children}</InnerThemeProvider>
    </ThemeContextProvider>
  );
}
