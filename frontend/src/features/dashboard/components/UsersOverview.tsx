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

const usersData = [
  { day: "May 18", users: 22000 },
  { day: "May 19", users: 25000 },
  { day: "May 20", users: 35000 },
  { day: "May 21", users: 45000 },
  { day: "May 22", users: 32000 },
  { day: "May 23", users: 33000 },
  { day: "May 24", users: 38000 },
];

export default function UsersOverview() {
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
            justifyContent: "space-between",
            alignItems: "flex-start",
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
                Users Overview
              </Typography>

              <InfoOutlinedIcon
                sx={{
                  fontSize: 17,
                  color: "text.secondary",
                }}
              />
            </Box>

            <Typography variant="h4" fontWeight={700} color="text.primary" sx={{ mt: 1 }}>
              24,521
            </Typography>

            <Typography
              variant="body2"
              sx={{
                mt: 0.5,
                color: "success.main",
                fontWeight: 600,
              }}
            >
              ↗ 8.2%{" "}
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
              data={usersData}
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
                tickFormatter={(value) => `${value / 1000}K`}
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
                formatter={(value) => [Number(value).toLocaleString(), "Users"]}
              />

              <Line
                type="monotone"
                dataKey="users"
                stroke="#16A34A"
                strokeWidth={2.5}
                dot={{
                  r: 4,
                  fill: "#16A34A",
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
