"use client";

import { Box, Typography } from "@mui/material";
import { BarChart, LineChart } from "@mui/x-charts";
import BarChartRoundedIcon from "@mui/icons-material/BarChartRounded";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import PersonOutlined from "@mui/icons-material/PersonOutlined";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import NotificationsNoneOutlinedIcon from "@mui/icons-material/NotificationsNoneOutlined";

const cardData = [
  {
    title: "Total Revenue",
    value: "₹12,45,678",
    growth: "12.5%",
  },
  {
    title: "Users",
    value: "24,521",
    growth: "8.2%",
  },
];

function DashboardIcon({
  icon,
  active = false,
}: {
  icon?: React.ReactNode;
  active?: boolean;
}) {
  return (
    <Box
      sx={{
        width: 42,
        height: 42,
        borderRadius: 1.5,

        display: "flex",
        alignItems: "center",
        justifyContent: "center",

        color: active ? "#7357ff" : "rgba(255,255,255,0.65)",

        backgroundColor: active ? "rgba(91,70,255,0.15)" : "transparent",
      }}
    >
      {icon ?? <BarChartRoundedIcon />}
    </Box>
  );
}

function StatCard({
  title,
  value,
  growth,
}: {
  title: string;
  value: string;
  growth: string;
}) {
  return (
    <Box
      sx={{
        borderRadius: 2,
        p: 2,
        background: "rgba(25,37,78,0.75)",
      }}
    >
      <Typography
        sx={{
          fontSize: 11,
          color: "rgba(255,255,255,0.6)",
        }}
      >
        {title}
      </Typography>

      <Typography
        sx={{
          mt: 0.5,
          color: "#fff",
          fontSize: 17,
          fontWeight: 600,
        }}
      >
        {value}
      </Typography>

      <Typography
        sx={{
          mt: 0.5,
          color: "#39d98a",
          fontSize: 10,
        }}
      >
        ↗ {growth} vs last month
      </Typography>
    </Box>
  );
}

export default function DashboardPreview() {
  return (
    <Box
      sx={{
        mt: 6,
        width: "100%",
        maxWidth: 620,

        border: "1px solid rgba(110,130,255,0.25)",
        borderRadius: 4,

        background:
          "linear-gradient(180deg, rgba(15,23,58,0.95), rgba(7,15,38,0.95))",

        overflow: "hidden",

        boxShadow: "0 20px 60px rgba(0,0,0,0.35)",
      }}
    >
      <Box
        sx={{
          display: "flex",
          minHeight: 360,
        }}
      >
        {/* Sidebar */}
        <Box
          sx={{
            width: 76,
            borderRight: "1px solid rgba(255,255,255,0.08)",

            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            py: 2,
            gap: 2,
          }}
        >
          <DashboardIcon active />

          <DashboardIcon icon={<HomeOutlinedIcon />} />

          <DashboardIcon icon={<BarChartRoundedIcon />} />

          <DashboardIcon icon={<PersonOutlined />} />

          <DashboardIcon icon={<ShoppingCartOutlinedIcon />} />

          <Box sx={{ flex: 1 }} />

          <DashboardIcon icon={<NotificationsNoneOutlinedIcon />} />

          <DashboardIcon icon={<SettingsOutlinedIcon />} />
        </Box>

        {/* Dashboard content */}
        <Box
          sx={{
            flex: 1,
            p: 2,
            minWidth: 0,
          }}
        >
          {/* Stats */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 1.5,
            }}
          >
            <StatCard title="Total Revenue" value="₹12,45,678" growth="12.5%" />

            <StatCard title="Users" value="24,521" growth="8.2%" />
          </Box>

          {/* Orders */}
          <Box
            sx={{
              mt: 1.5,
              borderRadius: 2,
              p: 2,

              background: "rgba(25,37,78,0.75)",
            }}
          >
            <Typography
              sx={{
                fontSize: 12,
                color: "rgba(255,255,255,0.65)",
              }}
            >
              Orders
            </Typography>

            <Typography
              sx={{
                mt: 0.5,
                fontSize: 20,
                fontWeight: 600,
                color: "#fff",
              }}
            >
              8,432
            </Typography>

            <Typography
              sx={{
                mt: 0.5,
                fontSize: 11,
                color: "#39d98a",
              }}
            >
              ↗ 15.3% vs last month
            </Typography>

            <Box
              sx={{
                mt: -5,
                display: "flex",
                justifyContent: "flex-end",
              }}
            >
              <LineChart
                width={230}
                height={80}
                series={[
                  {
                    data: [20, 28, 24, 34, 29, 40, 35, 48],
                    color: "#2dd4bf",
                    showMark: false,
                  },
                ]}
                xAxis={[
                  {
                    scaleType: "point",
                    data: ["1", "2", "3", "4", "5", "6", "7", "8"],
                  },
                ]}
                yAxis={[{ width: 0 }]}
                sx={{
                  "& .MuiChartsAxis-root": {
                    display: "none",
                  },
                }}
              />
            </Box>
          </Box>

          {/* Sales overview */}
          <Box
            sx={{
              mt: 1.5,
              borderRadius: 2,
              p: 2,

              background: "rgba(25,37,78,0.75)",
            }}
          >
            <Typography
              sx={{
                color: "#fff",
                fontSize: 13,
                fontWeight: 600,
              }}
            >
              Sales Overview
            </Typography>

            <BarChart
              height={190}
              series={[
                {
                  data: [18, 31, 25, 28, 34, 21, 36],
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
                  width: 35,
                },
              ]}
              sx={{
                mt: 1,

                "& .MuiChartsAxis-line": {
                  stroke: "rgba(255,255,255,0.1)",
                },

                "& .MuiChartsAxis-tick": {
                  stroke: "rgba(255,255,255,0.1)",
                },

                "& .MuiChartsAxis-tickLabel": {
                  fill: "rgba(255,255,255,0.55)",
                  fontSize: 9,
                },

                "& .MuiChartsGrid-line": {
                  stroke: "rgba(255,255,255,0.06)",
                },
              }}
              grid={{
                horizontal: true,
              }}
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
