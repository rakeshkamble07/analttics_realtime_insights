"use client";

import { Box, Grid } from "@mui/material";

import AnalyticsHeader from "./components/AnalyticsHeader";
import AnalyticsRevenueChart from "./components/AnalyticsRevenueChart";
import UserGrowthChart from "./components/UserGrowthChart";
import TrafficSources from "@/features/dashboard/components/TrafficSources";
import TopPages from "./components/TopPages";
import DeviceBreakdown from "./components/DeviceBreakdown";
import TopProducts from "./components/TopProducts";
import StatCard from "@/components/ui/StatCard";

import AttachMoneyOutlinedIcon from "@mui/icons-material/AttachMoneyOutlined";
import PeopleOutlineOutlinedIcon from "@mui/icons-material/PeopleOutlineOutlined";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import TrendingUpOutlinedIcon from "@mui/icons-material/TrendingUpOutlined";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";

const stats = [
  {
    title: "Total Revenue",
    value: "₹12,45,678",
    change: "12.5%",
    positive: true,
    icon: <AttachMoneyOutlinedIcon />,
    iconBackground: "#E8E9FF",
  },
  {
    title: "Total Users",
    value: "24,521",
    change: "8.2%",
    positive: true,
    icon: <PeopleOutlineOutlinedIcon />,
    iconBackground: "#E5F7EC",
  },
  {
    title: "Total Orders",
    value: "8,432",
    change: "15.3%",
    positive: true,
    icon: <ShoppingCartOutlinedIcon />,
    iconBackground: "#FFF1DD",
  },
  {
    title: "Conversion Rate",
    value: "3.45%",
    change: "2.1%",
    positive: false,
    icon: <TrendingUpOutlinedIcon />,
    iconBackground: "#E5F8F7",
  },
  {
    title: "Avg. Order Value",
    value: "₹1,476",
    change: "5.6%",
    positive: true,
    icon: <ShoppingBagOutlinedIcon />,
    iconBackground: "#FFE7F3",
  },
];

export default function AnalyticsPage() {
  return (
    <Box>
      {/* Header — title left, filters right (matches DashboardHeader) */}
      <AnalyticsHeader />

      {/* KPI Cards — reuse same StatCard as Dashboard */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "1fr 1fr",
            lg: "repeat(5, 1fr)",
          },
          gap: 2,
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

      {/* Main Charts */}
      <Grid container spacing={1.5} sx={{ mt: 1.5 }}>
        <Grid size={{ xs: 12, lg: 6 }}>
          <AnalyticsRevenueChart />
        </Grid>

        <Grid size={{ xs: 12, lg: 6 }}>
          <UserGrowthChart />
        </Grid>
      </Grid>

      {/* Secondary Analytics */}
      <Grid container spacing={1.5} sx={{ mt: 1.5 }}>
        <Grid size={{ xs: 12, md: 4 }}>
          <TrafficSources />
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <TopPages />
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <DeviceBreakdown />
        </Grid>
      </Grid>

      {/* Products */}
      <Box sx={{ mt: 1.5 }}>
        <TopProducts />
      </Box>
    </Box>
  );
}
