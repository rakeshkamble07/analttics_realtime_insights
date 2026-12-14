"use client";

import React from "react";
import {
  Box,
  Card,
  CardContent,
  MenuItem,
  Select,
  Typography,
} from "@mui/material";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { reportsGeneratedData } from "@/data/reportsData";

export default function ReportsGeneratedChart() {
  return (
    <Card
      elevation={0}
      sx={{
        height: "100%",
        border: "1px solid #e7e9ef",
        borderRadius: "10px",
      }}
    >
      <CardContent sx={{ p: 2 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 2,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.7 }}>
            <Typography
              sx={{
                fontSize: 14,
                fontWeight: 700,
                color: "var(--text-primary)",
              }}
            >
              Reports Generated Over Time
            </Typography>

            <InfoOutlinedIcon
              sx={{
                fontSize: 15,
                color: "var(--text-muted)",
              }}
            />
          </Box>

          <Select
            size="small"
            defaultValue="This Month"
            sx={{
              minWidth: 100,
              height: 28,
              fontSize: 10,
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "var(--border)",
              },
            }}
          >
            <MenuItem value="This Month">This Month</MenuItem>
            <MenuItem value="Last Month">Last Month</MenuItem>
            <MenuItem value="This Year">This Year</MenuItem>
          </Select>
        </Box>

        <Box sx={{ width: "100%", height: 205 }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={reportsGeneratedData}
              margin={{
                top: 10,
                right: 5,
                left: -20,
                bottom: 0,
              }}
            >
              <defs>
                <linearGradient
                  id="reportsGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#5437e8" stopOpacity={0.25} />
                  <stop offset="100%" stopColor="#5437e8" stopOpacity={0.02} />
                </linearGradient>
              </defs>

              <XAxis
                dataKey="date"
                tick={{
                  fontSize: 10,
                  fill: "#68738a",
                }}
                axisLine={false}
                tickLine={false}
                interval={2}
              />

              <YAxis
                tick={{
                  fontSize: 10,
                  fill: "#68738a",
                }}
                axisLine={false}
                tickLine={false}
                domain={[0, 50]}
                ticks={[0, 10, 20, 30, 40, 50]}
              />

              <Tooltip
                contentStyle={{
                  borderRadius: 8,
                  border: "1px solid #e5e7eb",
                  fontSize: 11,
                  boxShadow: "0 5px 20px rgba(0,0,0,0.08)",
                }}
              />

              <Area
                type="monotone"
                dataKey="reports"
                stroke="#5437e8"
                strokeWidth={2}
                fill="url(#reportsGradient)"
                dot={{
                  r: 3,
                  fill: "#5437e8",
                  strokeWidth: 0,
                }}
                activeDot={{
                  r: 5,
                }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </Box>
      </CardContent>
    </Card>
  );
}
