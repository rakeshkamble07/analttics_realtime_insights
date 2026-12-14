"use client";

import { Box } from "@mui/material";

import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutlined";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";

import StatCard from "@/components/ui/StatCard";
import { Order } from "../order.types";

const iconMap = {
  orders: <ShoppingCartOutlinedIcon sx={{ fontSize: 22, color: "#4F2DED" }} />,
  completed: <CheckCircleOutlineIcon sx={{ fontSize: 22, color: "#16A34A" }} />,
  processing: <AccessTimeOutlinedIcon sx={{ fontSize: 22, color: "#D97706" }} />,
  cancelled: <CancelOutlinedIcon sx={{ fontSize: 22, color: "#EF4444" }} />,
  revenue: <CurrencyRupeeIcon sx={{ fontSize: 22, color: "#2563EB" }} />,
  average: <TrendingUpIcon sx={{ fontSize: 22, color: "#7C3AED" }} />,
};

const iconBgMap = {
  orders: "#F0EDFF",
  completed: "#E8F8EF",
  processing: "#FFF4E2",
  cancelled: "#FFEAF3",
  revenue: "#EDF4FF",
  average: "#F1EEFF",
};

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
});

export default function OrderStats({ orders }: { orders: Order[] }) {
  const completed = orders.filter((order) => order.status === "Completed");
  const processingCount = orders.filter(
    (order) => order.status === "Processing",
  ).length;
  const cancelledCount = orders.filter(
    (order) => order.status === "Cancelled",
  ).length;
  const revenue = completed.reduce((total, order) => total + order.amount, 0);
  const average = orders.length
    ? orders.reduce((total, order) => total + order.amount, 0) / orders.length
    : 0;
  const stats = [
    { title: "Orders Loaded", value: orders.length.toLocaleString("en-IN"), icon: "orders" },
    { title: "Completed Orders", value: completed.length.toLocaleString("en-IN"), icon: "completed" },
    { title: "Processing Orders", value: processingCount.toLocaleString("en-IN"), icon: "processing" },
    { title: "Cancelled Orders", value: cancelledCount.toLocaleString("en-IN"), icon: "cancelled" },
    { title: "Completed Revenue", value: currency.format(revenue), icon: "revenue" },
    { title: "Avg. Order Value", value: currency.format(average), icon: "average" },
  ];

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(2, minmax(0, 1fr))",
          md: "repeat(3, minmax(0, 1fr))",
          lg: "repeat(6, minmax(0, 1fr))",
        },
        gap: 1.5,
        mb: 2,
      }}
    >
      {stats.map((stat) => (
        <Box key={stat.title}>
          <StatCard
            title={stat.title}
            value={stat.value}
            change="Current"
            comparison="from loaded orders"
            showChangeIndicator={false}
            icon={iconMap[stat.icon as keyof typeof iconMap]}
            iconBackground={iconBgMap[stat.icon as keyof typeof iconBgMap]}
          />
        </Box>
      ))}
    </Box>
  );
}
