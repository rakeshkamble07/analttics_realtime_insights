"use client";

import {
  Box,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";

import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
} from "recharts";

import { data } from "@/data/products";

const COLORS = [
  "#2563eb",
  "#22a968",
  "#f59e0b",
  "#8b5cf6",
  "#ec4899",
];

export default function CategoryChart() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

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
      <Typography
        sx={{
          fontSize: "14px",
          fontWeight: 700,
          color: "text.primary",
        }}
      >
        Top Selling Categories
      </Typography>

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          height: 205,
          gap: 1,
        }}
      >
        {/* Donut */}
        <Box
          sx={{
            width: "52%",
            height: 180,
          }}
        >
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data.categories}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={68}
                paddingAngle={1}
                stroke={isDark ? "#1E293B" : "#fff"}
                strokeWidth={2}
              >
                {data.categories.map((item, index) => (
                  <Cell
                    key={item.name}
                    fill={COLORS[index]}
                  />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </Box>

        {/* Legend */}
        <Stack
          spacing={1.5}
          sx={{
            flex: 1,
          }}
        >
          {data.categories.map((item, index) => (
            <Box
              key={item.name}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 0.8,
              }}
            >
              <Box
                sx={{
                  width: 7,
                  height: 7,
                  minWidth: 7,
                  borderRadius: "50%",
                  backgroundColor: COLORS[index],
                }}
              />

              <Typography
                sx={{
                  flex: 1,
                  fontSize: "10px",
                  color: "text.secondary",
                }}
              >
                {item.name}
              </Typography>

              <Typography
                sx={{
                  fontSize: "10px",
                  fontWeight: 600,
                  color: "text.primary",
                }}
              >
                {item.value}%
              </Typography>

              <Typography
                sx={{
                  fontSize: "9px",
                  color: "text.secondary",
                }}
              >
                ({item.count.toLocaleString()})
              </Typography>
            </Box>
          ))}
        </Stack>
      </Box>
    </Paper>
  );
}