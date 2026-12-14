"use client";

import {
  Box,
  Typography,
} from "@mui/material";
import {
  BarChart,
  LineChart,
} from "@mui/x-charts";
import BarChartRoundedIcon from "@mui/icons-material/BarChartRounded";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import PeopleOutlineOutlinedIcon from "@mui/icons-material/PeopleOutlineOutlined";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import NotificationsNoneOutlinedIcon from "@mui/icons-material/NotificationsNoneOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import { useThemeContext } from "@/context/ThemeContext";

export default function LoginDashboardPreview() {
  const { resolvedMode } = useThemeContext();
  const isDark = resolvedMode === "dark";
  const cardBackground = isDark ? "rgba(23,37,76,0.72)" : "#FFFFFF";
  const cardBorder = isDark
    ? "1px solid rgba(255,255,255,0.08)"
    : "1px solid #E2E8F0";
  const primaryText = isDark ? "#FFFFFF" : "#0F172A";
  const secondaryText = isDark ? "#CBD5E1" : "#64748B";
  const chartText = isDark ? "rgba(255,255,255,0.48)" : "#64748B";

  return (
    <Box
      sx={{
        mt: 6,
        width: "100%",
        // maxWidth: 620,
        border: isDark ? "1px solid rgba(91, 117, 255, 0.25)" : "1px solid #E2E8F0",
        borderRadius: 3,
        overflow: "hidden",
        background: isDark
          ? "linear-gradient(180deg, rgba(12,23,55,0.98), rgba(7,16,40,0.98))"
          : "linear-gradient(180deg, #FFFFFF, #F8FAFC)",
        boxShadow: isDark
          ? "0 20px 60px rgba(0,0,0,0.35)"
          : "0 12px 32px rgba(15,23,42,0.08)",
      }}
    >
      <Box
        sx={{
          display: "flex",
          minHeight: 500,
        }}
      >
        {/* Sidebar */}
        <Box
          sx={{
            width: 78,
            flexShrink: 0,
            borderRight: isDark
              ? "1px solid rgba(255,255,255,0.08)"
              : "1px solid #E2E8F0",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            py: 2,
            gap: 1,
          }}
        >
          <SidebarIcon
            isDark={isDark}
            active
            icon={<BarChartRoundedIcon />}
          />

          <SidebarIcon
            isDark={isDark}
            icon={<HomeOutlinedIcon />}
          />

          <SidebarIcon
            isDark={isDark}
            icon={<BarChartRoundedIcon />}
          />

          <SidebarIcon
            isDark={isDark}
            icon={<PeopleOutlineOutlinedIcon />}
          />

          <SidebarIcon
            isDark={isDark}
            icon={<ShoppingCartOutlinedIcon />}
          />

          <SidebarIcon
            isDark={isDark}
            icon={<Inventory2OutlinedIcon />}
          />

          <SidebarIcon
            isDark={isDark}
            icon={<DescriptionOutlinedIcon />}
          />

          <Box sx={{ flex: 1 }} />

          <SidebarIcon
            isDark={isDark}
            icon={<NotificationsNoneOutlinedIcon />}
          />

          <SidebarIcon
            isDark={isDark}
            icon={<SettingsOutlinedIcon />}
          />
        </Box>

        {/* Main dashboard */}
        <Box
          sx={{
            flex: 1,
            minWidth: 0,
            p: 2,
          }}
        >
          {/* Top cards */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 1.5,
            }}
          >
            <MetricCard
              isDark={isDark}
              title="Total Revenue"
              value="₹12,45,678"
              growth="12.5%"
              chartData={[
                20,
                25,
                23,
                29,
                26,
                34,
                31,
                39,
              ]}
            />

            <MetricCard
              isDark={isDark}
              title="Users"
              value="24,521"
              growth="8.2%"
              chartData={[
                18,
                20,
                19,
                23,
                21,
                26,
                24,
                30,
              ]}
            />
          </Box>

          {/* Orders */}
          <Box
            sx={{
              mt: 1.5,
              p: 2,
              borderRadius: 2,
              background: cardBackground,
              border: cardBorder,
            }}
          >
            <Typography
              sx={{
                color: secondaryText,
                fontSize: 11,
              }}
            >
              Orders
            </Typography>

            <Typography
              sx={{
                mt: 0.5,
                color: primaryText,
                fontSize: 20,
                fontWeight: 600,
              }}
            >
              8,432
            </Typography>

            <Typography
              sx={{
                mt: 0.4,
                color: "#38d996",
                fontSize: 10,
              }}
            >
              ↗ 15.3%{" "}
              <Box
                component="span"
                sx={{
                  color: isDark ? "rgba(255,255,255,0.45)" : "#94A3B8",
                }}
              >
                vs last month
              </Box>
            </Typography>

            <Box
              sx={{
                height: 70,
                mt: -4,
                display: "flex",
                justifyContent: "flex-end",
              }}
            >
              <LineChart
                width={260}
                height={90}
                series={[
                  {
                    data: [
                      20,
                      32,
                      27,
                      30,
                      25,
                      38,
                      34,
                      44,
                      40,
                      52,
                    ],
                    showMark: false,
                    color: "#2dd4bf",
                  },
                ]}
                xAxis={[
                  {
                    scaleType: "point",
                    data: [
                      "1",
                      "2",
                      "3",
                      "4",
                      "5",
                      "6",
                      "7",
                      "8",
                      "9",
                      "10",
                    ],
                  },
                ]}
                yAxis={[
                  {
                    disableTicks: true,
                    disableLine: true,
                  },
                ]}
                sx={{
                  "& .MuiChartsAxis-root": {
                    display: "none",
                  },
                }}
              />
            </Box>
          </Box>

          {/* Sales Overview */}
          <Box
            sx={{
              mt: 1.5,
              p: 2,
              borderRadius: 2,
              background: cardBackground,
              border: cardBorder,
            }}
          >
            <Typography
              sx={{
                color: primaryText,
                fontSize: 13,
                fontWeight: 600,
              }}
            >
              Sales Overview
            </Typography>

            <BarChart
              height={205}
              series={[
                {
                  data: [
                    18,
                    31,
                    26,
                    29,
                    34,
                    20,
                    37,
                  ],
                  color: "#635bff",
                },
              ]}
              xAxis={[
                {
                  scaleType: "band",
                  data: [
                    "May 12",
                    "May 13",
                    "May 14",
                    "May 15",
                    "May 16",
                    "May 17",
                    "May 18",
                  ],
                },
              ]}
              yAxis={[
                {
                  width: 30,
                },
              ]}
              grid={{
                horizontal: true,
              }}
              sx={{
                mt: 1,

                "& .MuiChartsAxis-line": {
                  stroke:
                    isDark ? "rgba(255,255,255,0.08)" : "#E2E8F0",
                },

                "& .MuiChartsAxis-tick": {
                  stroke:
                    isDark ? "rgba(255,255,255,0.08)" : "#E2E8F0",
                },

                "& .MuiChartsAxis-tickLabel": {
                  fill:
                    chartText,
                  fontSize: 8,
                },

                "& .MuiChartsGrid-line": {
                  stroke:
                    isDark ? "rgba(255,255,255,0.06)" : "#E2E8F0",
                },
              }}
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}


function SidebarIcon({
  icon,
  active = false,
  isDark,
}: {
  icon: React.ReactNode;
  active?: boolean;
  isDark: boolean;
}) {
  return (
    <Box
      sx={{
        width: 44,
        height: 44,
        borderRadius: 1.5,

        display: "flex",
        alignItems: "center",
        justifyContent: "center",

        color: active
          ? isDark ? "#765CFF" : "#4F2DED"
          : isDark ? "rgba(255,255,255,0.62)" : "#64748B",

        backgroundColor: active
          ? isDark ? "rgba(91,70,255,0.14)" : "#EEF2FF"
          : "transparent",
      }}
    >
      {icon}
    </Box>
  );
}


function MetricCard({
  title,
  value,
  growth,
  chartData,
  isDark,
}: {
  title: string;
  value: string;
  growth: string;
  chartData: number[];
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
        overflow: "hidden",
      }}
    >
      <Typography
        sx={{
          color: isDark ? "rgba(255,255,255,0.6)" : "#64748B",
          fontSize: 10,
        }}
      >
        {title}
      </Typography>

      <Typography
        sx={{
          mt: 0.5,
          color: isDark ? "#FFFFFF" : "#0F172A",
          fontSize: 17,
          fontWeight: 600,
        }}
      >
        {value}
      </Typography>

      <Typography
        sx={{
          mt: 0.4,
          color: "#38d996",
          fontSize: 9,
        }}
      >
        ↗ {growth}
      </Typography>

      <Box
        sx={{
          height: 35,
          mt: -2,
          display: "flex",
          justifyContent: "flex-end",
        }}
      >
        <LineChart
          width={100}
          height={55}
          series={[
            {
              data: chartData,
              showMark: false,
              color: "#635bff",
            },
          ]}
          xAxis={[
            {
              scaleType: "point",
              data: chartData.map(
                (_, index) => `${index}`
              ),
            },
          ]}
          yAxis={[
            {
              disableTicks: true,
              disableLine: true,
            },
          ]}
          sx={{
            "& .MuiChartsAxis-root": {
              display: "none",
            },
          }}
        />
      </Box>
    </Box>
  );
}