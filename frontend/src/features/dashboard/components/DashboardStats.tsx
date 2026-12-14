"use client";

import {
  AttachMoneyOutlined,
  GroupOutlined,
  ShoppingCartOutlined,
  TrendingUpOutlined,
  PersonOutlined,
} from "@mui/icons-material";
import { Box } from "@mui/material";
import StatCard from "@/components/ui/StatCard";

const stats = [
  {
    title: "Total Revenue",
    value: "₹12,45,678",
    change: "12.5%",
    icon: <AttachMoneyOutlined />,
    iconBackground: "#eef2ff",
  },
  {
    title: "Total Users",
    value: "24,521",
    change: "8.2%",
    icon: <GroupOutlined />,
    iconBackground: "#ecfdf3",
  },
  {
    title: "Total Orders",
    value: "8,432",
    change: "15.3%",
    icon: <ShoppingCartOutlined />,
    iconBackground: "#eff6ff",
  },
  {
    title: "Conversion Rate",
    value: "3.45%",
    change: "2.1%",
    positive: false,
    icon: <TrendingUpOutlined />,
    iconBackground: "#fff7ed",
  },
  {
    title: "Active Users",
    value: "1,250",
    change: "9.5%",
    icon: <PersonOutlined />,
    iconBackground: "#fdf2f8",
  },
];

export default function DashboardStats() {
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
        mt: 2,
      }}
    >
      {stats.map((stat, index) => (
        <Box
          key={stat.title}
          sx={{
            gridColumn: index === stats.length - 1 ? { sm: "span 2", lg: "auto" } : "auto",
          }}
        >
          <StatCard {...stat} />
        </Box>
      ))}
    </Box>
  );
}
