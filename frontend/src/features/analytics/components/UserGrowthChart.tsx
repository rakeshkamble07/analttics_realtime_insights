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

const data = [
  { day: "May 18", users: 2100 },
  { day: "May 19", users: 2200 },
  { day: "May 20", users: 3500 },
  { day: "May 21", users: 4500 },
  { day: "May 22", users: 3100 },
  { day: "May 23", users: 3200 },
  { day: "May 24", users: 3600 },
];

export default function UserGrowthChart() {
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
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography fontWeight={700}>User Growth</Typography>

        <Select
          size="small"
          defaultValue="week"
          sx={{
            minWidth: 95,
            fontSize: 12,
          }}
        >
          <MenuItem value="week">This Week</MenuItem>
          <MenuItem value="month">This Month</MenuItem>
        </Select>
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 1,
          mt: 1.5,
          borderBottom: "1px solid",
          borderColor: "divider",
          pb: 1.5,
        }}
      >
        <Summary label="Total Users" value="24,521" change="8.2%" />

        <Summary label="This Week" value="5,245" change="9.1%" />

        <Summary label="Last Week" value="4,804" />

        <Summary label="This Month" value="24,521" change="8.2%" />
      </Box>

      <Box sx={{ height: 240, mt: 1 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="usersGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#16A34A" stopOpacity={0.2} />

                <stop offset="100%" stopColor="#16A34A" stopOpacity={0.02} />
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
              tick={{ fontSize: 11 }}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11 }}
              tickFormatter={(value) => `${value / 1000}K`}
            />

            <Tooltip />

            <Area
              type="monotone"
              dataKey="users"
              stroke="#16A34A"
              strokeWidth={2}
              fill="url(#usersGradient)"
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

      {/* Value + change inline */}
      <Box
        sx={{
          display: "flex",
          alignItems: "baseline",
          gap: 0.5,
          mt: 0.3,
          flexWrap: "nowrap",
        }}
      >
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
