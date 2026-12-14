"use client";

import { Box, Chip, Paper, Typography } from "@mui/material";
import CheckCircleOutlinedIcon from "@mui/icons-material/CheckCircleOutlined";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const data = [
  {
    name: "Completed",
    value: 7245,
    percentage: "85.9%",
  },
  {
    name: "Processing",
    value: 842,
    percentage: "10.0%",
  },
  {
    name: "Cancelled",
    value: 112,
    percentage: "1.3%",
  },
  {
    name: "Refunded",
    value: 58,
    percentage: "0.7%",
  },
];

const colors = ["#16A34A", "#F59E0B", "#EF4444", "#8B5CF6"];

export default function OrderStatusChart() {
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
            Order Status Distribution
          </Typography>
          <Typography sx={{ fontSize: 12, color: "text.secondary", mt: 0.3 }}>
            Fulfillment breakdown by current status
          </Typography>
        </Box>

        <Chip
          icon={<CheckCircleOutlinedIcon sx={{ fontSize: 14, color: "#16A34A !important" }} />}
          label="95.9% Fulfilled"
          size="small"
          sx={{
            height: 24,
            fontSize: 11,
            fontWeight: 600,
            bgcolor: (theme) =>
              theme.palette.mode === "dark"
                ? "rgba(22, 163, 74, 0.2)"
                : "#E8F8EF",
            color: (theme) =>
              theme.palette.mode === "dark" ? "#86EFAC" : "#16A34A",
            border: "1px solid",
            borderColor: (theme) =>
              theme.palette.mode === "dark"
                ? "rgba(22, 163, 74, 0.3)"
                : "#BBF7D0",
          }}
        />
      </Box>

      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          alignItems: "center",
          justifyContent: "space-around",
          flex: 1,
          minHeight: 220,
          width: "100%",
        }}
      >
        <Box sx={{ width: { xs: "100%", sm: "50%" }, height: 210, position: "relative" }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const item = payload[0].payload;
                    return (
                      <Box
                        sx={{
                          bgcolor: "#1E293B",
                          color: "#fff",
                          px: 1.5,
                          py: 0.8,
                          borderRadius: 1.5,
                          fontSize: 12,
                          boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                        }}
                      >
                        <Typography sx={{ fontSize: 12, fontWeight: 600 }}>
                          {item.name}: {item.value.toLocaleString()} ({item.percentage})
                        </Typography>
                      </Box>
                    );
                  }
                  return null;
                }}
              />
              <Pie
                data={data}
                dataKey="value"
                innerRadius={55}
                outerRadius={80}
                paddingAngle={2}
              >
                {data.map((entry, index) => (
                  <Cell key={entry.name} fill={colors[index]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>

          {/* Center Stat */}
          <Box
            sx={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              textAlign: "center",
              pointerEvents: "none",
            }}
          >
            <Typography sx={{ fontSize: 18, fontWeight: 700, color: "text.primary", lineHeight: 1.1 }}>
              8,257
            </Typography>
            <Typography sx={{ fontSize: 11, color: "text.secondary", fontWeight: 500 }}>
              Total
            </Typography>
          </Box>
        </Box>

        <Box sx={{ display: "flex", flexDirection: "column", gap: 1.2, width: { xs: "100%", sm: "45%" }, px: 1 }}>
          {data.map((item, index) => (
            <Box
              key={item.name}
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                p: 0.6,
                px: 1,
                borderRadius: 1.5,
                bgcolor: (theme) =>
                  theme.palette.mode === "dark" ? "#131B2E" : "#F8FAFC",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Box
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    bgcolor: colors[index],
                  }}
                />
                <Typography sx={{ fontSize: 12, color: "text.primary", fontWeight: 500 }}>
                  {item.name}
                </Typography>
              </Box>

              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Typography sx={{ fontSize: 12, fontWeight: 700, color: "text.primary" }}>
                  {item.percentage}
                </Typography>
                <Typography sx={{ fontSize: 11, color: "text.secondary" }}>
                  ({item.value.toLocaleString()})
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Paper>
  );
}
