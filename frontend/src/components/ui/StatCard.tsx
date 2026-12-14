"use client";

import { Box, Typography } from "@mui/material";
import { useThemeContext } from "@/context/ThemeContext";

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  comparison?: string;
  positive?: boolean;
  showChangeIndicator?: boolean;
  wrapTitle?: boolean;
  icon: React.ReactNode;
  iconBackground?: string;
}

export default function StatCard({
  title,
  value,
  change,
  comparison = "vs last week",
  positive = true,
  showChangeIndicator = true,
  wrapTitle = false,
  icon,
  iconBackground = "#eef2ff",
}: StatCardProps) {
  const { resolvedMode } = useThemeContext();
  const isDark = resolvedMode === "dark";

  return (
    <Box
      sx={{
        backgroundColor: isDark ? "#0F172A" : "#FFFFFF",
        border: isDark ? "1px solid #1E293B" : "1px solid #E5E8EF",
        borderRadius: 2,
        p: { xs: 1.5, md: 1.75, xl: 2 },
        boxShadow: isDark ? "0 1px 3px rgba(0,0,0,0.3)" : "0 1px 2px rgba(15,23,42,0.02)",
        transition: "background-color 0.2s ease, border-color 0.2s ease",
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1.2,
        }}
      >
        <Box
          sx={{
            width: { xs: 40, md: 44, xl: 48 },
            height: { xs: 40, md: 44, xl: 48 },
            flexShrink: 0,
            borderRadius: 1.5,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: isDark ? "rgba(255, 255, 255, 0.06)" : iconBackground,
            color: isDark ? "#818CF8" : "inherit",
          }}
        >
          {icon}
        </Box>

        <Box sx={{ minWidth: 0, flex: 1 }}>
          <Typography
            sx={{
              fontSize: wrapTitle ? { xs: 10.5, xl: 12 } : { xs: 11.5, xl: 13 },
              color: isDark ? "#94A3B8" : "#667085",
              whiteSpace: wrapTitle ? "normal" : "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
              ...(wrapTitle && {
                display: "-webkit-box",
                WebkitBoxOrient: "vertical",
                WebkitLineClamp: 2,
                lineHeight: 1.15,
              }),
            }}
          >
            {title}
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: 18, md: 20, xl: 22 },
              fontWeight: 700,
              mt: 0.3,
              color: isDark ? "#F8FAFC" : "#0F172A",
              whiteSpace: wrapTitle ? "normal" : "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {value}
          </Typography>
        </Box>
      </Box>

      <Typography
        sx={{
          mt: 1.5,
          fontSize: 12,
          color: positive ? (isDark ? "#34D399" : "#12B76A") : (isDark ? "#F87171" : "#F04438"),
          fontWeight: 600,
        }}
      >
        {showChangeIndicator ? `${positive ? "↗" : "↘"} ` : ""}
        {change}
        <Box
          component="span"
          sx={{
            color: isDark ? "#94A3B8" : "#667085",
            ml: 0.5,
            fontWeight: 400,
          }}
        >
          {comparison}
        </Box>
      </Typography>
    </Box>
  );
}
