"use client";

import {
  Box,
  Card,
  CardContent,
  MenuItem,
  Select,
  Typography,
} from "@mui/material";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const trafficData = [
  {
    name: "Direct",
    value: 40.2,
  },
  {
    name: "Organic Search",
    value: 28.6,
  },
  {
    name: "Social Media",
    value: 18.7,
  },
  {
    name: "Referral",
    value: 7.3,
  },
  {
    name: "Email",
    value: 5.2,
  },
];

const COLORS = ["#2563EB", "#4CAF82", "#7C5AC7", "#F59E0B", "#9B51E0"];

export default function TrafficSources() {
  return (
    <Card
      sx={{
        height: "100%",
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 3,
        boxShadow: "none",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <CardContent
        sx={{
          p: 2.5,
          flex: 1,
          display: "flex",
          flexDirection: "column",
          "&:last-child": { pb: 2.5 },
        }}
      >
        {/* Header */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 1.5,
          }}
        >
          <Typography fontWeight={700} fontSize={16} color="text.primary">
            Top Traffic Sources
          </Typography>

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

        {/* Chart + Legend Container */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            my: "auto",
            gap: 1.5,
            py: 1,
          }}
        >
          {/* Donut Chart with Center Metric */}
          <Box
            sx={{
              position: "relative",
              width: "48%",
              height: 180,
              minWidth: 130,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={trafficData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={65}
                  paddingAngle={3}
                  stroke="none"
                >
                  {trafficData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index]} />
                  ))}
                </Pie>

                <Tooltip
                  formatter={(value) => [`${value}%`, "Traffic"]}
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

            {/* Center Donut Metric */}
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
              <Typography
                sx={{
                  fontSize: 15,
                  fontWeight: 700,
                  color: "text.primary",
                  lineHeight: 1.1,
                }}
              >
                45.8K
              </Typography>
              <Typography
                sx={{
                  fontSize: 10,
                  color: "text.secondary",
                  textTransform: "uppercase",
                  letterSpacing: 0.5,
                  fontWeight: 500,
                }}
              >
                Visits
              </Typography>
            </Box>
          </Box>

          {/* Legend */}
          <Box
            sx={{
              flex: 1,
              minWidth: 0,
              display: "flex",
              flexDirection: "column",
              gap: 1.2,
            }}
          >
            {trafficData.map((item, index) => (
              <Box
                key={item.name}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 1,
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    minWidth: 0,
                  }}
                >
                  <Box
                    sx={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      backgroundColor: COLORS[index],
                      flexShrink: 0,
                    }}
                  />

                  <Typography
                    variant="body2"
                    sx={{
                      fontSize: 12,
                      color: "text.secondary",
                      fontWeight: 500,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {item.name}
                  </Typography>
                </Box>

                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: 700,
                    fontSize: 12,
                    color: "text.primary",
                    flexShrink: 0,
                  }}
                >
                  {item.value}%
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
            mt: "auto",
            pt: 2,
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
      </CardContent>
    </Card>
  );
}
