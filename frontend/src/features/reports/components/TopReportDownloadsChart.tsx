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
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { topReportDownloads } from "@/data/reportsData";

export default function TopReportDownloadsChart() {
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
            mb: 1.5,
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
              Top Report Downloads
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
              minWidth: 92,
              height: 28,
              fontSize: 10,
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "var(--border)",
              },
            }}
          >
            <MenuItem value="This Month">This Month</MenuItem>
            <MenuItem value="Last Month">Last Month</MenuItem>
          </Select>
        </Box>

        <Box sx={{ width: "100%", height: 205 }}>
          <ResponsiveContainer>
            <BarChart
              data={topReportDownloads}
              layout="vertical"
              margin={{
                top: 5,
                right: 15,
                left: 0,
                bottom: 0,
              }}
            >
              <XAxis
                type="number"
                domain={[0, 400]}
                ticks={[0, 100, 200, 300, 400]}
                tick={{
                  fontSize: 9,
                  fill: "#707a8d",
                }}
                axisLine={false}
                tickLine={false}
              />

              <YAxis
                type="category"
                dataKey="name"
                width={105}
                tick={{
                  fontSize: 9,
                  fill: "#30394c",
                }}
                axisLine={false}
                tickLine={false}
              />

              <Tooltip
                contentStyle={{
                  borderRadius: 8,
                  border: "1px solid #e5e7eb",
                  fontSize: 11,
                }}
              />

              <Bar
                dataKey="value"
                fill="#5b45e8"
                radius={[3, 3, 3, 3]}
                barSize={16}
              />
            </BarChart>
          </ResponsiveContainer>
        </Box>
      </CardContent>
    </Card>
  );
}
