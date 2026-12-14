"use client";

import {
  Box,
  Card,
  CardContent,
  MenuItem,
  Select,
  Typography,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";

const revenueData = [
  { day: "May 18", revenue: 100000 },
  { day: "May 19", revenue: 90000 },
  { day: "May 20", revenue: 150000 },
  { day: "May 21", revenue: 130000 },
  { day: "May 22", revenue: 210000 },
  { day: "May 23", revenue: 170000 },
  { day: "May 24", revenue: 175000 },
];

const formatRevenue = (value: number) => {
  if (value >= 100000) {
    return `₹${value / 1000}K`;
  }

  return `₹${value}`;
};

export default function RevenueOverview() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  return (
    <Card
      sx={{
        height: "100%",
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 3,
        boxShadow: "none",
      }}
    >
      <CardContent sx={{ p: 2.5 }}>
        {/* Header */}
        <Box
          sx={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            mb: 2,
          }}
        >
          <Box>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              <Typography fontWeight={700} fontSize={16} color="text.primary">
                Revenue Overview
              </Typography>

              <InfoOutlinedIcon
                sx={{
                  fontSize: 17,
                  color: "text.secondary",
                }}
              />
            </Box>

            <Typography variant="h4" fontWeight={700} color="text.primary" sx={{ mt: 1 }}>
              ₹12,45,678
            </Typography>

            <Typography
              variant="body2"
              sx={{
                mt: 0.5,
                color: "success.main",
                fontWeight: 600,
              }}
            >
              ↗ 12.5%{" "}
              <Box
                component="span"
                sx={{
                  color: "text.secondary",
                  fontWeight: 400,
                }}
              >
                vs last week
              </Box>
            </Typography>
          </Box>

          <Select
            size="small"
            defaultValue="week"
            sx={{
              minWidth: 105,
              fontSize: 13,
              color: "text.primary",
              alignSelf: "flex-start",
              "& .MuiSelect-select": {
                py: 0.8,
              },
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "divider",
              },
            }}
          >
            <MenuItem value="week">This Week</MenuItem>
            <MenuItem value="month">This Month</MenuItem>
            <MenuItem value="year">This Year</MenuItem>
          </Select>
        </Box>

        {/* Chart */}
        <Box sx={{ width: "100%", height: 240 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={revenueData}
              margin={{
                top: 10,
                right: 10,
                left: 0,
                bottom: 0,
              }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke={isDark ? "#334155" : "#E5E7EB"}
              />

              <XAxis
                dataKey="day"
                axisLine={false}
                tickLine={false}
                tick={{
                  fontSize: 11,
                  fill: isDark ? "#94A3B8" : "#64748B",
                }}
              />

              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{
                  fontSize: 11,
                  fill: isDark ? "#94A3B8" : "#64748B",
                }}
                tickFormatter={formatRevenue}
              />

              <Tooltip
                contentStyle={{
                  backgroundColor: isDark ? "#1E293B" : "#fff",
                  borderRadius: 8,
                  border: isDark ? "1px solid #334155" : "1px solid #e2e8f0",
                  color: isDark ? "#F8FAFC" : "#111827",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                  fontSize: 12,
                }}
                formatter={(value) => [
                  `₹${Number(value).toLocaleString("en-IN")}`,
                  "Revenue",
                ]}
              />

              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#2563EB"
                strokeWidth={2.5}
                dot={{
                  r: 4,
                  fill: "#2563EB",
                  stroke: isDark ? "#1E293B" : "#fff",
                  strokeWidth: 2,
                }}
                activeDot={{
                  r: 6,
                }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Box>
      </CardContent>
    </Card>
  );
}
