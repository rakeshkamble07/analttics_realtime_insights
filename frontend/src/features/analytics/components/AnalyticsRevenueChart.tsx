"use client";

import { Box, Card, MenuItem, Select, Typography } from "@mui/material";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";

const data = [
  { day: "May 18", revenue: 105000 },
  { day: "May 19", revenue: 102000 },
  { day: "May 20", revenue: 160000 },
  { day: "May 21", revenue: 140000 },
  { day: "May 22", revenue: 182450 },
  { day: "May 23", revenue: 155000 },
  { day: "May 24", revenue: 165000 },
];

export default function AnalyticsRevenueChart() {
  return (
    <Card
      sx={{
        p: 2,
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 2,
        boxShadow: "none",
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
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 0.7,
          }}
        >
          <Typography fontWeight={700}>Revenue Overview</Typography>

          <InfoOutlinedIcon
            sx={{
              fontSize: 16,
              color: "text.secondary",
            }}
          />
        </Box>

        <Select
          size="small"
          defaultValue="week"
          sx={{
            fontSize: 12,
            minWidth: 95,
          }}
        >
          <MenuItem value="week">This Week</MenuItem>
          <MenuItem value="month">This Month</MenuItem>
          <MenuItem value="year">This Year</MenuItem>
        </Select>
      </Box>

      {/* Summary — 4 equal columns matching the design */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 1,
          mt: 1.5,
          mb: 1,
          borderBottom: "1px solid",
          borderColor: "divider",
          pb: 1.5,
        }}
      >
        <Summary label="Total Revenue" value="₹12,45,678" change="12.5%" />

        <Summary label="This Week" value="₹3,25,456" change="8.3%" />

        <Summary label="Last Week" value="₹3,00,421" />

        <Summary label="This Month" value="₹12,45,678" change="12.5%" />
      </Box>

      {/* Chart */}
      <Box sx={{ height: 240, mt: 1 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2563EB" stopOpacity={0.25} />

                <stop offset="100%" stopColor="#2563EB" stopOpacity={0.02} />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#E5E7EB"
            />

            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{
                fontSize: 11,
                fill: "#64748B",
              }}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{
                fontSize: 11,
                fill: "#64748B",
              }}
              tickFormatter={(value) => `₹${value / 1000}K`}
            />

            <Tooltip />

            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#2563EB"
              strokeWidth={2}
              fill="url(#revenueGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </Box>
    </Card>
  );
}

function Summary({
  label,
  value,
  change,
}: {
  label: string;
  value: string;
  change?: string;
}) {
  return (
    <Box sx={{ minWidth: 0 }}>
      {/* Label */}
      <Typography
        sx={{
          fontSize: 10,
          color: "text.secondary",
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
        }}
      >
        {label}
      </Typography>

      {/* Value + change on same row */}
      <Box sx={{ display: "flex", alignItems: "baseline", gap: 0.5, mt: 0.3, flexWrap: "nowrap" }}>
        <Typography
          sx={{
            fontSize: 13,
            fontWeight: 700,
            color: "text.primary",
            whiteSpace: "nowrap",
          }}
        >
          {value}
        </Typography>

        {change && (
          <Typography
            sx={{
              fontSize: 10,
              color: "success.main",
              fontWeight: 600,
              whiteSpace: "nowrap",
            }}
          >
            ↗ {change}
          </Typography>
        )}
      </Box>
    </Box>
  );
}
