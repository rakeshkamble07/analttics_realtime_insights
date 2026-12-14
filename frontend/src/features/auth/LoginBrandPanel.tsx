"use client";

import { Box, Stack, Typography } from "@mui/material";
import LoginDashboardPreview from "./LoginDashboardPreview";
import AnalyticsOutlined from "@mui/icons-material/AnalyticsOutlined";
import { useThemeContext } from "@/context/ThemeContext";

export default function LoginBrandPanel() {
  const { resolvedMode } = useThemeContext();
  const isDark = resolvedMode === "dark";

  return (
    <Box
      sx={{
        minHeight: "100vh",
        px: 6,
        py: 5,
        color: isDark ? "#F8FAFC" : "#0F172A",
        background: isDark
          ? "radial-gradient(circle at 80% 0%, rgba(98,45,190,.45), transparent 35%), linear-gradient(135deg, #071126, #090d2b)"
          : "radial-gradient(circle at 80% 0%, rgba(98,45,190,.12), transparent 35%), linear-gradient(135deg, #FFFFFF, #F3F5FC)",
      }}
    >
      {/* Logo */}
      <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            color: isDark ? "#8B78FF" : "#4F2DED",
          }}
        >
          <AnalyticsOutlined sx={{ fontSize: 42 }} />
        </Box>

        <Box>
          <Typography
            sx={{
              fontSize: 25,
              fontWeight: 700,
              lineHeight: 1,
            }}
          >
            Analytics
          </Typography>

          <Typography
            sx={{
              fontSize: 14,
              color: isDark ? "#D2D7EA" : "#64748B",
              mt: 0.7,
            }}
          >
            Real-time Insights
          </Typography>
        </Box>
      </Stack>

      <Typography
        sx={{
          mt: 4,
          fontSize: 38,
          fontWeight: 700,
        }}
      >
        Welcome back!
      </Typography>

      <Typography
        sx={{
          fontSize: 38,
          fontWeight: 700,
        }}
      >
        <Box
          component="span"
          sx={{ color: isDark ? "#8B78FF" : "#4F2DED" }}
        >
          Sign in
        </Box>{" "}
        to your account
      </Typography>

      <Typography
        sx={{
          mt: 3,
          maxWidth: 500,
          fontSize: 17,
          lineHeight: 1.7,
          color: isDark ? "rgba(255,255,255,.75)" : "#475569",
        }}
      >
        Access your dashboard, insights and real-time
        analytics all in one place.
      </Typography>

      <LoginDashboardPreview />
    </Box>
  );
}