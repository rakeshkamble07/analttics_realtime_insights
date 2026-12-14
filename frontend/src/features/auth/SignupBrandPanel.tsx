"use client";

import { Box, Stack, Typography } from "@mui/material";
import SignupDashboardPreview from "./SignupDashboardPreview";
import AnalyticsOutlined from "@mui/icons-material/AnalyticsOutlined";
import React from "react";
import BarChartOutlined from "@mui/icons-material/BarChartOutlined";
import { GroupsOutlined, SecurityOutlined } from "@mui/icons-material";
import { useThemeContext } from "@/context/ThemeContext";

export default function SignupBrandPanel() {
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
        Create your account
      </Typography>

      <Typography
        sx={{
          fontSize: 38,
          fontWeight: 700,
        }}
      >
        and{" "}
        <Box
          component="span"
          sx={{ color: isDark ? "#8B78FF" : "#4F2DED" }}
        >
          get started
        </Box>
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
        Join thousands of businesses using our real-time analytics platform to
        make smarter, data-driven decisions.
      </Typography>

      {/* Features */}
      <Box
        sx={{
          mt: 3.5,
          display: "flex",
          flexDirection: "column",
          gap: 2.5,
        }}
      >
        <FeatureItem
          icon={<BarChartOutlined />}
          title="Real-time Analytics"
          description="Get instant insights and live updates across all your data."
          iconBackground="rgba(79, 48, 204, 0.55)"
          isDark={isDark}
        />

        <FeatureItem
          icon={<SecurityOutlined />}
          title="Secure & Reliable"
          description="Enterprise-grade security to keep your data safe and protected."
          iconBackground="rgba(18, 132, 98, 0.40)"
          isDark={isDark}
        />

        <FeatureItem
          icon={<GroupsOutlined />}
          title="Collaborate Easily"
          description="Invite your team and collaborate seamlessly in one place."
          iconBackground="rgba(25, 88, 200, 0.45)"
          isDark={isDark}
        />
      </Box>

      <SignupDashboardPreview />
    </Box>
  );
}

function FeatureItem({
  icon,
  title,
  description,
  iconBackground,
  isDark,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  iconBackground: string;
  isDark: boolean;
}) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "flex-start",
        gap: 1.8,
      }}
    >
      <Box
        sx={{
          flexShrink: 0,
          width: 56,
          height: 56,
          borderRadius: "50%",
          backgroundColor: iconBackground,
          color: "#FFFFFF",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          border: "1px solid rgba(120, 130, 255, 0.12)",
        }}
      >
        {/* {React.isValidElement(icon)
          ? React.cloneElement(icon, {
              sx: {
                color: isDark ? "#FFFFFF" : "#0F172A",
                fontSize: 28,
              },
            })
          : icon} */}
        {icon}
      </Box>

      <Box>
        <Typography
          sx={{
            fontSize: 15,
            fontWeight: 600,
            color: isDark ? "#FFFFFF" : "#0F172A",
          }}
        >
          {title}
        </Typography>

        <Typography
          sx={{
            mt: 0.4,
            fontSize: 13,
            lineHeight: 1.55,
            color: isDark ? "#b6bfd6" : "#64748B",
          }}
        >
          {description}
        </Typography>
      </Box>
    </Box>
  );
}
