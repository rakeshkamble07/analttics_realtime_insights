"use client";

import { Box } from "@mui/material";
import {
  GroupOutlined,
  PersonOutlined,
  PersonAddOutlined,
  ReplayOutlined,
  PersonOffOutlined,
} from "@mui/icons-material";
import StatCard from "@/components/ui/StatCard";

const userKpiStats = [
  {
    title: "Total Users",
    value: "24,521",
    change: "8.2%",
    positive: true,
    icon: <GroupOutlined sx={{ color: "#10b981", fontSize: 24 }} />,
    iconBackground: "#ecfdf3",
  },
  {
    title: "Active Users",
    value: "1,250",
    change: "9.5%",
    positive: true,
    icon: <PersonOutlined sx={{ color: "#4F2DED", fontSize: 24 }} />,
    iconBackground: "#eef2ff",
  },
  {
    title: "New Users",
    value: "1,245",
    change: "12.3%",
    positive: true,
    icon: <PersonAddOutlined sx={{ color: "#0284c7", fontSize: 24 }} />,
    iconBackground: "#e0f2fe",
  },
  {
    title: "Returning Users",
    value: "8,752",
    change: "6.1%",
    positive: true,
    icon: <ReplayOutlined sx={{ color: "#d97706", fontSize: 24 }} />,
    iconBackground: "#fef3c7",
  },
  {
    title: "Inactive Users",
    value: "342",
    change: "4.3%",
    positive: false,
    icon: <PersonOffOutlined sx={{ color: "#ef4444", fontSize: 24 }} />,
    iconBackground: "#fee2e2",
  },
];

export default function UserStats() {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "1fr 1fr",
          lg: "repeat(5, 1fr)",
        },
        gap: 2,
        mb: 2,
      }}
    >
      {userKpiStats.map((stat, index) => (
        <Box
          key={stat.title}
          sx={{
            gridColumn:
              index === userKpiStats.length - 1
                ? { sm: "span 2", lg: "auto" }
                : "auto",
          }}
        >
          <StatCard {...stat} />
        </Box>
      ))}
    </Box>
  );
}
