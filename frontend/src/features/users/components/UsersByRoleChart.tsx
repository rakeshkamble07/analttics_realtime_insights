"use client";

import { Box, Typography } from "@mui/material";
import { useTheme } from "@mui/material/styles";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

import ChartCard from "./ChartCard";
import { roleData } from "@/data/users";

const roleColors = ["#4f46e5", "#60a5fa", "#4ade80", "#fb923c", "#ec4899"];

export default function UsersByRoleChart() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  return (
    <ChartCard title="Users by Role">
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          height: 210,
        }}
      >
        <Box
          sx={{
            width: "48%",
            height: 190,
          }}
        >
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={roleData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={48}
                outerRadius={74}
                paddingAngle={1}
              >
                {roleData.map((_, index) => (
                  <Cell key={index} fill={roleColors[index]} />
                ))}
              </Pie>

              <Tooltip
                contentStyle={{
                  backgroundColor: isDark ? "#0F172A" : "#FFFFFF",
                  borderColor: isDark ? "#334155" : "#E2E8F0",
                  borderRadius: 8,
                  color: isDark ? "#F8FAFC" : "#0F172A",
                  fontSize: 12,
                }}
                itemStyle={{ color: isDark ? "#F8FAFC" : "#0F172A" }}
                labelStyle={{ color: isDark ? "#F8FAFC" : "#0F172A" }}
              />
            </PieChart>
          </ResponsiveContainer>
        </Box>

        <Box
          sx={{
            flex: 1,
          }}
        >
          {roleData.map((role, index) => (
            <Box
              key={role.name}
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                mb: 1.2,
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 0.8,
                }}
              >
                <Box
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    bgcolor: roleColors[index],
                  }}
                />

                <Typography
                  sx={{
                    fontSize: 10.5,
                    color: "var(--text-secondary)",
                  }}
                >
                  {role.name}
                </Typography>
              </Box>

              <Typography
                sx={{
                  fontSize: 10.5,
                  color: "var(--text-secondary)",
                  whiteSpace: "nowrap",
                }}
              >
                {role.value.toLocaleString()} ({role.percentage})
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </ChartCard>
  );
}
