"use client";

import { Box, Typography } from "@mui/material";

import { LineChart } from "@mui/x-charts";

import TrendingUpRoundedIcon from "@mui/icons-material/TrendingUpRounded";
import PeopleOutlineOutlinedIcon from "@mui/icons-material/PeopleOutlineOutlined";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import BarChartRoundedIcon from "@mui/icons-material/BarChartRounded";
import { useThemeContext } from "@/context/ThemeContext";

export default function SignupDashboardPreview() {
  const { resolvedMode } = useThemeContext();
  const isDark = resolvedMode === "dark";
  const cardBackground = isDark ? "rgba(23,37,76,0.72)" : "#FFFFFF";
  const cardBorder = isDark
    ? "1px solid rgba(255,255,255,0.08)"
    : "1px solid #E2E8F0";
  const primaryText = isDark ? "#FFFFFF" : "#0F172A";
  const chartText = isDark ? "rgba(255,255,255,0.45)" : "#64748B";

  return (
    <Box
      sx={{
        mt: 5,
        width: "100%",
        // maxWidth: 620,
        border: isDark ? "1px solid rgba(99,117,255,0.3)" : "1px solid #E2E8F0",
        borderRadius: 3,
        background: isDark
          ? "linear-gradient(180deg, rgba(11,21,52,0.98), rgba(7,15,38,0.98))"
          : "linear-gradient(180deg, #FFFFFF, #F8FAFC)",
        boxShadow: isDark
          ? "0 20px 60px rgba(0,0,0,0.35)"
          : "0 12px 32px rgba(15,23,42,0.08)",
        overflow: "hidden",
      }}
    >
      {/* Dashboard Header */}
      <Box
        sx={{
          px: 2,
          pt: 2,
          pb: 1,
        }}
      >
        <Typography
          sx={{
            color: primaryText,
            fontSize: 13,
            fontWeight: 600,
          }}
        >
          Dashboard Overview
        </Typography>
      </Box>

      {/* Metric cards */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 1.5,
          px: 2,
        }}
      >
        <OverviewCard
          isDark={isDark}
          icon={<TrendingUpRoundedIcon />}
          title="Total Revenue"
          value="₹12,45,678"
          growth="12.5%"
        />

        <OverviewCard
          isDark={isDark}
          icon={<PeopleOutlineOutlinedIcon />}
          title="Users"
          value="24,521"
          growth="8.2%"
        />

        <OverviewCard
          isDark={isDark}
          icon={<ShoppingCartOutlinedIcon />}
          title="Orders"
          value="8,432"
          growth="15.3%"
        />
      </Box>

      {/* Revenue Overview */}
      <Box
        sx={{
          mx: 2,
          mt: 1.5,
          mb: 2,
          p: 2,
          borderRadius: 2,

          background: cardBackground,

          border: cardBorder,
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
          }}
        >
          <Box
            sx={{
              width: 28,
              height: 28,
              borderRadius: 1,

              display: "flex",
              alignItems: "center",
              justifyContent: "center",

              background: "rgba(99,91,255,0.15)",

              color: "#7564ff",
            }}
          >
            <BarChartRoundedIcon sx={{ fontSize: 17 }} />
          </Box>

          <Typography
            sx={{
              color: primaryText,
              fontSize: 13,
              fontWeight: 600,
            }}
          >
            Revenue Overview
          </Typography>
        </Box>

        <Box
          sx={{
            mt: 1,
            display: "flex",
            alignItems: "baseline",
            gap: 1,
          }}
        >
          <Typography
            sx={{
              color: primaryText,
              fontSize: 20,
              fontWeight: 600,
            }}
          >
            ₹12.45L
          </Typography>

          <Typography
            sx={{
              color: "#38d996",
              fontSize: 10,
            }}
          >
            ↗ 12.5%
          </Typography>
        </Box>

        {/* Revenue chart */}
        <Box
          sx={{
            mt: 1,
            width: "100%",
            overflow: "hidden",
          }}
        >
          <LineChart
            height={170}
            series={[
              {
                data: [18, 25, 34, 28, 40, 35, 44, 43, 55, 49, 61, 57, 66, 62],
                showMark: true,
                color: "#635bff",
              },
            ]}
            xAxis={[
              {
                scaleType: "point",
                data: [
                  "May 12",
                  "May 13",
                  "May 14",
                  "May 15",
                  "May 16",
                  "May 17",
                  "May 18",
                  "May 19",
                  "May 20",
                  "May 21",
                  "May 22",
                  "May 23",
                  "May 24",
                  "May 25",
                ],
                tickLabelStyle: {
                  fill: chartText,
                  fontSize: 8,
                },
              },
            ]}
            yAxis={[
              {
                width: 35,
                tickLabelStyle: {
                  fill: chartText,
                  fontSize: 8,
                },
              },
            ]}
            grid={{
              horizontal: true,
            }}
            sx={{
              "& .MuiChartsAxis-line": {
                stroke: isDark ? "rgba(255,255,255,0.08)" : "#E2E8F0",
              },

              "& .MuiChartsAxis-tick": {
                stroke: isDark ? "rgba(255,255,255,0.08)" : "#E2E8F0",
              },

              "& .MuiChartsGrid-line": {
                stroke: isDark ? "rgba(255,255,255,0.06)" : "#E2E8F0",
              },

              "& .MuiLineElement-root": {
                strokeWidth: 2,
              },

              "& .MuiMarkElement-root": {
                strokeWidth: 1,
              },
            }}
          />
        </Box>
      </Box>
    </Box>
  );
}

function OverviewCard({
  icon,
  title,
  value,
  growth,
  isDark,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
  growth: string;
  isDark: boolean;
}) {
  return (
    <Box
      sx={{
        minWidth: 0,
        p: 1.5,
        borderRadius: 2,

        background: isDark ? "rgba(23,37,76,0.72)" : "#FFFFFF",

        border: isDark ? "1px solid rgba(255,255,255,0.08)" : "1px solid #E2E8F0",
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1,
        }}
      >
        <Box
          sx={{
            width: 25,
            height: 25,
            borderRadius: 1,

            display: "flex",
            alignItems: "center",
            justifyContent: "center",

            color: isDark ? "#7160FF" : "#4F2DED",

            background: isDark ? "rgba(99,91,255,0.13)" : "#EEF2FF",
          }}
        >
          {icon}
        </Box>

        <Typography
          sx={{
            minWidth: 0,
            color: isDark ? "rgba(255,255,255,0.6)" : "#64748B",
            fontSize: 9,

            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {title}
        </Typography>
      </Box>

      <Typography
        sx={{
          mt: 1,
          color: isDark ? "#FFFFFF" : "#0F172A",
          fontSize: 15,
          fontWeight: 600,
        }}
      >
        {value}
      </Typography>

      <Typography
        sx={{
          mt: 0.4,
          color: "#38d996",
          fontSize: 8,
        }}
      >
        ↗ {growth}
      </Typography>
    </Box>
  );
}
