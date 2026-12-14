"use client";

import { Box } from "@mui/material";

import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import LocalOfferOutlinedIcon from "@mui/icons-material/LocalOfferOutlined";
import CardGiftcardOutlinedIcon from "@mui/icons-material/CardGiftcardOutlined";

import StatCard from "@/components/ui/StatCard";
import { Product } from "../product.types";

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
});

export default function ProductStats({ products }: { products: Product[] }) {
  const activeCount = products.filter((product) => product.is_active).length;
  const outOfStockCount = products.filter(
    (product) => product.stock_quantity === 0,
  ).length;
  const averagePrice = products.length
    ? products.reduce((sum, product) => sum + Number(product.price), 0) /
      products.length
    : 0;
  const stats = [
    {
      title: "Total Products",
      value: products.length.toLocaleString("en-IN"),
      change: "In catalog",
      positive: true,
      icon: <Inventory2OutlinedIcon sx={{ fontSize: 22, color: "#4f46e5" }} />,
      iconBackground: "#eef2ff",
    },
    {
      title: "Active Products",
      value: activeCount.toLocaleString("en-IN"),
      change: "Available in catalog",
      positive: true,
      icon: <ShoppingBagOutlinedIcon sx={{ fontSize: 22, color: "#16a34a" }} />,
      iconBackground: "#ecfdf5",
    },
    {
      title: "Average Price",
      value: currency.format(averagePrice),
      change: "Across listed products",
      positive: true,
      icon: <LocalOfferOutlinedIcon sx={{ fontSize: 22, color: "#ec4899" }} />,
      iconBackground: "#fdf2f8",
    },
    {
      title: "Out of Stock",
      value: outOfStockCount.toLocaleString("en-IN"),
      change: "Products needing stock",
      positive: outOfStockCount === 0,
      icon: <CardGiftcardOutlinedIcon sx={{ fontSize: 22, color: "#9333ea" }} />,
      iconBackground: "#faf5ff",
    },
  ];

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(2, minmax(0, 1fr))",
          md: "repeat(3, minmax(0, 1fr))",
          lg: "repeat(4, minmax(0, 1fr))",
        },
        gap: 1.5,
        mb: 2,
      }}
    >
      {stats.map((stat) => (
        <StatCard
          key={stat.title}
          title={stat.title}
          value={stat.value}
          change={stat.change}
          positive={stat.positive}
          icon={stat.icon}
          iconBackground={stat.iconBackground}
        />
      ))}
    </Box>
  );
}
