"use client";

import { Box, Typography, Stack, Paper } from "@mui/material";

import {
  AnalyticsOutlined,
  SecurityOutlined,
  GroupsOutlined,
  TrendingUpOutlined,
} from "@mui/icons-material";

const features = [
  {
    icon: <TrendingUpOutlined />,
    title: "Real-time Analytics",
    description: "Get instant insights and live updates across all your data.",
  },
  {
    icon: <SecurityOutlined />,
    title: "Secure & Reliable",
    description:
      "Enterprise-grade security to keep your data safe and protected.",
  },
  {
    icon: <GroupsOutlined />,
    title: "Collaborate Easily",
    description: "Invite your team and collaborate seamlessly in one place.",
  },
];

export default function AuthBrandPanel() {
  return (
    <Box
      sx={{
        width: "44%",
        minHeight: "100%",
        background:
          "radial-gradient(circle at 80% 10%, rgba(79,45,237,0.25), transparent 25%), linear-gradient(145deg, #07112f 0%, #030824 55%, #02051b 100%)",
        color: "#fff",
        p: {
          xs: 4,
          md: 5,
        },
        display: "flex",
        flexDirection: "column",
        position: "relative",
        overflow: "hidden",

        "@media (max-width: 900px)": {
          display: "none",
        },
      }}
    >
      {/* Logo */}
      <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            color: "#6C4BFF",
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
              color: "#D2D7EA",
              mt: 0.7,
            }}
          >
            Real-time Insights
          </Typography>
        </Box>
      </Stack>

      {/* Heading */}
      <Box sx={{ mt: 8, maxWidth: 470 }}>
        <Typography
          sx={{
            fontSize: {
              md: 32,
              lg: 35,
            },
            fontWeight: 700,
            lineHeight: 1.3,
          }}
        >
          Create your account
        </Typography>

        <Typography
          component="span"
          sx={{
            fontSize: {
              md: 32,
              lg: 35,
            },
            fontWeight: 700,
            lineHeight: 1.3,
            color: "#6C4BFF",
            display: "block",
          }}
        >
          and get started
        </Typography>

        <Typography
          sx={{
            mt: 2.5,
            color: "#D0D6E8",
            lineHeight: 1.7,
            fontSize: 16,
          }}
        >
          Join thousands of businesses using our real-time analytics platform to
          make smarter, data-driven decisions.
        </Typography>
      </Box>

      {/* Features */}
      <Stack spacing={3.2} sx={{ mt: 4 }}>
        {features.map((feature) => (
          <Stack
            key={feature.title}
            direction="row"
            spacing={2}
            sx= {{
              alignItems: "center",
            }}
          >
            <Box
              sx={{
                minWidth: 56,
                height: 56,
                borderRadius: "50%",
                background: "rgba(79,45,237,0.28)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#8A72FF",
              }}
            >
              {feature.icon}
            </Box>

            <Box>
              <Typography
                sx={{
                  fontWeight: 700,
                  fontSize: 16,
                }}
              >
                {feature.title}
              </Typography>

              <Typography
                sx={{
                  color: "#B9C1D7",
                  mt: 0.6,
                  lineHeight: 1.5,
                  fontSize: 14,
                }}
              >
                {feature.description}
              </Typography>
            </Box>
          </Stack>
        ))}
      </Stack>

      {/* Dashboard preview */}
      <Paper
        elevation={0}
        sx={{
          mt: 5,
          p: 2,
          background: "rgba(15, 27, 67, 0.7)",
          border: "1px solid rgba(108,75,255,0.4)",
          borderRadius: 2,
          color: "#fff",
        }}
      >
        <Typography
          sx={{
            fontWeight: 600,
            fontSize: 14,
            mb: 2,
          }}
        >
          Dashboard Overview
        </Typography>

        <Stack direction="row" spacing={1.2}>
          {[
            ["Total Revenue", "₹12,45,678", "12.5%"],
            ["Users", "24,521", "8.2%"],
            ["Orders", "8,432", "15.3%"],
          ].map(([label, value, growth]) => (
            <Box
              key={label}
              sx={{
                flex: 1,
                p: 1.5,
                borderRadius: 1.5,
                background: "rgba(255,255,255,0.04)",
              }}
            >
              <Typography
                sx={{
                  fontSize: 10,
                  color: "#AAB4CF",
                }}
              >
                {label}
              </Typography>

              <Typography
                sx={{
                  fontSize: 14,
                  fontWeight: 700,
                  mt: 0.5,
                }}
              >
                {value}
              </Typography>

              <Typography
                sx={{
                  fontSize: 10,
                  color: "#22C55E",
                  mt: 0.5,
                }}
              >
                ↑ {growth}
              </Typography>
            </Box>
          ))}
        </Stack>

        {/* Simple chart */}
        <Box
          sx={{
            height: 130,
            mt: 2,
            borderRadius: 1.5,
            background:
              "linear-gradient(180deg, rgba(79,45,237,0.18), rgba(79,45,237,0.02))",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 500 150"
            preserveAspectRatio="none"
          >
            <polyline
              points="0,120 45,105 90,85 130,100 175,90 220,110 265,70 310,65 355,85 395,50 440,30 480,42 500,25"
              fill="none"
              stroke="#6C4BFF"
              strokeWidth="3"
            />
          </svg>
        </Box>
      </Paper>
    </Box>
  );
}
