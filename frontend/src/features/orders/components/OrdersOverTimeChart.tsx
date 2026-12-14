"use client";

import { useState } from "react";
import { Box, Paper, Typography, Select, MenuItem } from "@mui/material";
import { useTheme } from "@mui/material/styles";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const dataWeek = [
  { day: "May 18", orders: 1000 },
  { day: "May 19", orders: 1300 },
  { day: "May 20", orders: 1400 },
  { day: "May 21", orders: 2100 },
  { day: "May 22", orders: 1150 },
  { day: "May 23", orders: 1180 },
  { day: "May 24", orders: 1400 },
];

const dataMonth = [
  { day: "Week 1", orders: 7400 },
  { day: "Week 2", orders: 8100 },
  { day: "Week 3", orders: 9200 },
  { day: "Week 4", orders: 8900 },
];

export default function OrdersOverTimeChart() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const [range, setRange] = useState("week");

  const data = range === "week" ? dataWeek : dataMonth;

  return (
    <Paper
      elevation={0}
      sx={{
        height: 320,
        p: 2.5,
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 2.5,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        bgcolor: "background.paper",
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          mb: 1,
        }}
      >
        <Box>
          <Typography
            sx={{
              fontWeight: 700,
              fontSize: 15,
              color: "text.primary",
            }}
          >
            Orders Over Time
          </Typography>
          <Typography sx={{ fontSize: 12, color: "text.secondary", mt: 0.3 }}>
            Order volume trajectory and daily placement count
          </Typography>
        </Box>

        <Select
          value={range}
          onChange={(e) => setRange(e.target.value)}
          size="small"
          sx={{
            height: 30,
            fontSize: 12,
            minWidth: 105,
            color: "text.primary",
            bgcolor: isDark ? "#131B2E" : "#F8FAFC",
            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: "divider",
            },
            "&:hover .MuiOutlinedInput-notchedOutline": {
              borderColor: "text.secondary",
            },
            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
              borderColor: "#4F2DED",
            },
          }}
        >
          <MenuItem value="week" sx={{ fontSize: 12 }}>This Week</MenuItem>
          <MenuItem value="month" sx={{ fontSize: 12 }}>This Month</MenuItem>
        </Select>
      </Box>

      <Box sx={{ flex: 1, minHeight: 220, width: "100%", mt: 1 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="ordersGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#4F2DED" stopOpacity={0.25} />
                <stop offset="100%" stopColor="#4F2DED" stopOpacity={0.01} />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke={isDark ? "#334155" : "#F2F4F7"}
            />

            <XAxis
              dataKey="day"
              tick={{
                fontSize: 11,
                fill: isDark ? "#94A3B8" : "#667085",
              }}
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              tick={{
                fontSize: 11,
                fill: isDark ? "#94A3B8" : "#667085",
              }}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip
              content={({ active, payload, label }) => {
                if (active && payload && payload.length) {
                  return (
                    <Box
                      sx={{
                        bgcolor: "#1E293B",
                        color: "#fff",
                        px: 1.5,
                        py: 1,
                        borderRadius: 1.5,
                        boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                        fontSize: 12,
                      }}
                    >
                      <Typography sx={{ fontSize: 11, color: "var(--text-muted)" }}>
                        {label}
                      </Typography>
                      <Typography sx={{ fontWeight: 700, fontSize: 13, mt: 0.3 }}>
                        {payload[0].value?.toLocaleString()} Orders
                      </Typography>
                    </Box>
                  );
                }
                return null;
              }}
            />

            <Area
              type="monotone"
              dataKey="orders"
              stroke="#4F2DED"
              strokeWidth={2.5}
              fill="url(#ordersGradient)"
              dot={{
                r: 3,
                fill: "#4F2DED",
                strokeWidth: 2,
                stroke: isDark ? "#1E293B" : "#fff",
              }}
              activeDot={{
                r: 6,
                fill: "#4F2DED",
                stroke: isDark ? "#1E293B" : "#fff",
                strokeWidth: 2,
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </Box>
    </Paper>
  );
}
