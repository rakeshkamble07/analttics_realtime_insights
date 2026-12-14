"use client";

import { Box, Card, Typography } from "@mui/material";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const devices = [
  { name: "Desktop", value: 65.4, color: "#2563EB" },
  { name: "Mobile", value: 28.7, color: "#4CAF82" },
  { name: "Tablet", value: 5.9, color: "#F59E0B" },
];

export default function DeviceBreakdown() {
  return (
    <Card
      sx={{
        p: 2,
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 2,
        boxShadow: "none",
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Typography fontWeight={700} fontSize={16} color="text.primary">
        Device Breakdown
      </Typography>

      {/* Chart + Legend */}
      <Box sx={{ display: "flex", alignItems: "center", mt: 1, flex: 1 }}>
        {/* Donut — needs explicit pixel height on the wrapping Box */}
        <Box sx={{ width: "55%", height: 180 }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={devices}
                dataKey="value"
                innerRadius={50}
                outerRadius={72}
                paddingAngle={2}
                stroke="none"
              >
                {devices.map((item) => (
                  <Cell key={item.name} fill={item.color} />
                ))}
              </Pie>

              <Tooltip
                formatter={(value) => [`${value}%`, "Share"]}
                contentStyle={{
                  backgroundColor: "#1F2937",
                  borderRadius: 8,
                  border: "none",
                  color: "#fff",
                  fontSize: 12,
                }}
                itemStyle={{ color: "#fff" }}
              />
            </PieChart>
          </ResponsiveContainer>
        </Box>

        {/* Legend */}
        <Box sx={{ flex: 1, display: "flex", flexDirection: "column", gap: 2 }}>
          {devices.map((device) => (
            <Box
              key={device.name}
              sx={{ display: "flex", justifyContent: "space-between" }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Box
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    backgroundColor: device.color,
                    flexShrink: 0,
                  }}
                />
                <Typography fontSize={12} color="text.secondary">
                  {device.name}
                </Typography>
              </Box>
              <Typography fontSize={12} fontWeight={700} color="text.primary">
                {device.value}%
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>

      {/* Footer */}
      <Box
        sx={{
          borderTop: "1px solid",
          borderColor: "divider",
          pt: 1.5,
          mt: "auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography variant="body2" sx={{ color: "text.secondary", fontSize: 13 }}>
          Total Sessions
        </Typography>
        <Typography fontWeight={700} sx={{ color: "text.primary", fontSize: 15 }}>
          45,862
        </Typography>
      </Box>
    </Card>
  );
}
