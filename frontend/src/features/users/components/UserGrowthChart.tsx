"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { Box } from "@mui/material";
import { useTheme } from "@mui/material/styles";

import ChartCard from "./ChartCard";
import { growthData } from "@/data/users";

export default function UserGrowthChart() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  return (
    <ChartCard title="User Growth">
      <Box
        sx={{
          width: "100%",
          height: 205,
          mt: 1,
        }}
      >
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={growthData}
            margin={{
              top: 10,
              right: 5,
              left: -15,
              bottom: 0,
            }}
          >
            <defs>
              <linearGradient
                id="userGrowthGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#6366f1" stopOpacity={0.28} />

                <stop offset="100%" stopColor="#6366f1" stopOpacity={0.03} />
              </linearGradient>
            </defs>

            <CartesianGrid
              stroke={isDark ? "#334155" : "#eef2f7"}
              vertical={false}
            />

            <XAxis
              dataKey="date"
              tick={{
                fontSize: 10,
                fill: isDark ? "#94A3B8" : "#64748b",
              }}
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              domain={[0, 5000]}
              ticks={[0, 1000, 2000, 3000, 4000, 5000]}
              tickFormatter={(value) =>
                value === 0 ? "0" : `${value / 1000}K`
              }
              tick={{
                fontSize: 10,
                fill: isDark ? "#94A3B8" : "#64748b",
              }}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip
              contentStyle={{
                backgroundColor: isDark ? "#0F172A" : "#FFFFFF",
                borderRadius: 8,
                border: `1px solid ${isDark ? "#334155" : "#e2e8f0"}`,
                color: isDark ? "#F8FAFC" : "#0F172A",
                fontSize: 12,
              }}
            />

            <Area
              type="monotone"
              dataKey="users"
              stroke={isDark ? "#818CF8" : "#4f46e5"}
              strokeWidth={2}
              fill="url(#userGrowthGradient)"
              dot={{
                r: 4,
                fill: isDark ? "#818CF8" : "#4f46e5",
                stroke: isDark ? "#0F172A" : "#fff",
                strokeWidth: 2,
              }}
              activeDot={{
                r: 5,
                fill: isDark ? "#818CF8" : "#4f46e5",
                stroke: isDark ? "#0F172A" : "#fff",
                strokeWidth: 2,
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </Box>
    </ChartCard>
  );
}
