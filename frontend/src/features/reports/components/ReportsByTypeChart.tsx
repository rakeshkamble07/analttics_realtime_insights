"use client";

import { Box, Card, CardContent, Typography } from "@mui/material";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";

import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";

import { reportsByTypeData } from "@/data/reportsData";

const COLORS = ["#2f5bea", "#40a878", "#ff9f1c", "#7351c9", "#df55a5"];

export default function ReportsByTypeChart() {
  const total = reportsByTypeData.reduce((sum, item) => sum + item.value, 0);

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
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.7 }}>
          <Typography
            sx={{
              fontSize: 14,
              fontWeight: 700,
              color: "var(--text-primary)",
            }}
          >
            Reports by Type
          </Typography>

          <InfoOutlinedIcon
            sx={{
              fontSize: 15,
              color: "var(--text-muted)",
            }}
          />
        </Box>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            height: 220,
            mt: 0.5,
          }}
        >
          <Box
            sx={{
              position: "relative",
              width: "46%",
              height: 190,
              flexShrink: 0,
            }}
          >
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={reportsByTypeData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={68}
                  paddingAngle={1}
                  stroke="#fff"
                  strokeWidth={2}
                >
                  {reportsByTypeData.map((_, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <Box
              sx={{
                position: "absolute",
                inset: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                pointerEvents: "none",
              }}
            >
              <Typography sx={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)" }}>
                {total}
              </Typography>
              <Typography sx={{ fontSize: 9, color: "var(--text-muted)" }}>
                reports
              </Typography>
            </Box>
          </Box>

          <Box
            sx={{
              flex: 1,
              minWidth: 0,
              display: "flex",
              flexDirection: "column",
              gap: 1.35,
              pl: 0.5,
            }}
          >
            {reportsByTypeData.map((item, index) => {
              const percentage = ((item.value / total) * 100).toFixed(1);

              return (
                <Box
                  key={item.name}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    minWidth: 0,
                    gap: 0.75,
                  }}
                >
                  <Box
                    sx={{
                      width: 7,
                      height: 7,
                      borderRadius: "50%",
                      backgroundColor: COLORS[index % COLORS.length],
                      flexShrink: 0,
                    }}
                  />

                  <Typography
                    sx={{
                      fontSize: 10,
                      color: "var(--text-primary)",
                      flex: 1,
                      minWidth: 0,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {item.name.replace(" Reports", "")}
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: 9.5,
                      color: "var(--text-muted)",
                      whiteSpace: "nowrap",
                      flexShrink: 0,
                    }}
                  >
                    {item.value} · {percentage}%
                  </Typography>
                </Box>
              );
            })}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}
