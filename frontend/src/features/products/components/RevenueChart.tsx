"use client";

import { useState } from "react";
import {
  Box,
  FormControl,
  MenuItem,
  Paper,
  Select,
  SelectChangeEvent,
  Typography, } from "@mui/material";
import { useTheme } from "@mui/material/styles";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { data } from "@/data/products";

type FilterType = "week" | "month" | "year";

export default function RevenueChart() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const [filter, setFilter] = useState<FilterType>("week");

  const chartData = data.revenue[filter];

  const handleFilterChange = (
    event: SelectChangeEvent<FilterType>
  ) => {
    setFilter(event.target.value as FilterType);
  };

  return (
    <Paper
      elevation={0}
      sx={{
        height: 265,
        p: 2,
        border: "1px solid",
        borderColor: "divider",
        borderRadius: "8px",
        backgroundColor: "background.paper",
      }}
    >
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography
          sx={{
            fontSize: "14px",
            fontWeight: 700,
            color: "text.primary",
          }}
        >
          Revenue Over Time
        </Typography>

        <FormControl size="small">
          <Select
            value={filter}
            onChange={handleFilterChange}
            displayEmpty
            sx={{
              height: 30,
              minWidth: 92,
              fontSize: "10px",
              color: "text.primary",
              borderRadius: "6px",

              "& .MuiSelect-select": {
                py: 0.6,
                px: 1,
              },

              "& fieldset": {
                borderColor: "divider",
              },
            }}
          >
            <MenuItem value="week">This Week</MenuItem>
            <MenuItem value="month">This Month</MenuItem>
            <MenuItem value="year">This Year</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {/* Chart */}
      <Box
        sx={{
          width: "100%",
          height: 205,
          mt: 1.5,
        }}
      >
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={chartData}
            margin={{
              top: 10,
              right: 5,
              left: -15,
              bottom: 0,
            }}
          >
            <defs>
              <linearGradient
                id="revenueGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor="#4f46e5"
                  stopOpacity={0.28}
                />

                <stop
                  offset="100%"
                  stopColor="#4f46e5"
                  stopOpacity={0.02}
                />
              </linearGradient>
            </defs>

            <CartesianGrid
              stroke={isDark ? "#334155" : "#eef2f7"}
              vertical={false}
            />

            <XAxis
              dataKey="label"
              tick={{
                fontSize: 9,
                fill: isDark ? "#94A3B8" : "#64748b",
              }}
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              tick={{
                fontSize: 9,
                fill: isDark ? "#94A3B8" : "#64748b",
              }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(value) =>
                value >= 1000
                  ? `₹${value / 1000}K`
                  : `₹${value}`
              }
            />

            <Tooltip
              contentStyle={{
                backgroundColor: isDark ? "#1E293B" : "#fff",
                borderRadius: 8,
                border: isDark ? "1px solid #334155" : "1px solid #e2e8f0",
                color: isDark ? "#F8FAFC" : "#111827",
                boxShadow:
                  "0 4px 12px rgba(0,0,0,0.08)",
                fontSize: 11,
              }}
              formatter={(value) => [
                `₹${Number(value).toLocaleString("en-IN")}`,
                "Revenue",
              ]}
            />

            <Area
              type="monotone"
              dataKey="value"
              stroke="#315ee8"
              strokeWidth={2.5}
              fill="url(#revenueGradient)"
              dot={{
                r: 3,
                fill: "#315ee8",
                strokeWidth: 2,
                stroke: isDark ? "#1E293B" : "#fff",
              }}
              activeDot={{
                r: 5,
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </Box>
    </Paper>
  );
}