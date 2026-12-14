"use client";

import { DarkModeOutlined, LightModeOutlined } from "@mui/icons-material";
import { IconButton, Tooltip } from "@mui/material";

import { useThemeContext } from "@/context/ThemeContext";

export default function AuthThemeToggle() {
  const { resolvedMode, toggleTheme } = useThemeContext();
  const isDark = resolvedMode === "dark";

  return (
    <Tooltip title={isDark ? "Switch to light mode" : "Switch to dark mode"}>
      <IconButton
        size="small"
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        onClick={toggleTheme}
        sx={{
          width: 38,
          height: 38,
          flexShrink: 0,
          color: isDark ? "#FBBF24" : "#475569",
          border: "1px solid var(--border)",
          borderRadius: 1.5,
        }}
      >
        {isDark ? <LightModeOutlined /> : <DarkModeOutlined />}
      </IconButton>
    </Tooltip>
  );
}
