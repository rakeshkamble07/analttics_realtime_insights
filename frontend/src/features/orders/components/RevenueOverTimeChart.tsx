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
  { day: "May 18", revenue: 100000 },
  { day: "May 19", revenue: 120000 },
  { day: "May 20", revenue: 150000 },
  { day: "May 21", revenue: 135000 },
  { day: "May 22", revenue: 165000 },
  { day: "May 23", revenue: 210000 },
  { day: "May 24", revenue: 170000 },
];

const dataMonth = [
  { day: "Week 1", revenue: 980000 },
  { day: "Week 2", revenue: 1120000 },
  { day: "Week 3", revenue: 1340000 },
  { day: "Week 4", revenue: 1245678 },
];

export default function RevenueOverTimeChart() {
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
            Revenue Over Time
          </Typography>
          <Typography sx={{ fontSize: 12, color: "text.secondary", mt: 0.3 }}>
            Gross sales generated from completed orders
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
              borderColor: "#2563EB",
            },
          }}
        >
          <MenuItem value="week" sx={{ fontSize: 12 }}>This Week</MenuItem>
          <MenuItem value="month" sx={{ fontSize: 12 }}>This Month</MenuItem>
        </Select>
      </Box>

      <Box sx={{ flex: 1, minHeight: 220, width: "100%", mt: 1 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2563EB" stopOpacity={0.25} />
                <stop offset="100%" stopColor="#2563EB" stopOpacity={0.01} />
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
              tickFormatter={(value) =>
                value >= 1000000
                  ? `₹${(value / 100000).toFixed(1)}L`
                  : `₹${value / 1000}K`
              }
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
                        ₹{Number(payload[0].value).toLocaleString("en-IN")}
                      </Typography>
                    </Box>
                  );
                }
                return null;
              }}
            />

            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#2563EB"
              strokeWidth={2.5}
              fill="url(#revenueGradient)"
              dot={{
                r: 3,
                fill: "#2563EB",
                strokeWidth: 2,
                stroke: isDark ? "#1E293B" : "#fff",
              }}
              activeDot={{
                r: 6,
                fill: "#2563EB",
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
