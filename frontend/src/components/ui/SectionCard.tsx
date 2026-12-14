"use client";

import { Box, Typography } from "@mui/material";
import { useThemeContext } from "@/context/ThemeContext";

interface SectionCardProps {
  title: string;
  children: React.ReactNode;
  action?: React.ReactNode;
}

export default function SectionCard({
  title,
  children,
  action,
}: SectionCardProps) {
  const { resolvedMode } = useThemeContext();
  const isDark = resolvedMode === "dark";

  return (
    <Box
      sx={{
        backgroundColor: isDark ? "#0F172A" : "#FFFFFF",
        border: isDark ? "1px solid #1E293B" : "1px solid #E5E8EF",
        borderRadius: 2,
        overflow: "hidden",
        boxShadow: isDark ? "0 1px 3px rgba(0,0,0,0.3)" : "0 1px 2px rgba(15,23,42,0.02)",
        transition: "background-color 0.2s ease, border-color 0.2s ease",
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          px: 2,
          py: 1.5,
          borderBottom: isDark ? "1px solid #1E293B" : "1px solid #F1F5F9",
        }}
      >
        <Typography
          sx={{
            fontSize: 16,
            fontWeight: 700,
            color: isDark ? "#F8FAFC" : "#0F172A",
          }}
        >
          {title}
        </Typography>

        {action}
      </Box>

      {children}
    </Box>
  );
}
