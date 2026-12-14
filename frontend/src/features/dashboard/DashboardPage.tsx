import { Box } from "@mui/material";

import DashboardHeader from "./components/DashboardHeader";
import DashboardStats from "./components/DashboardStats";
import RevenueOverview from "./components/RevenueOverview";
import UsersOverview from "./components/UsersOverview";
import TrafficSources from "./components/TrafficSources";
import RecentOrders from "./components/RecentOrders";
import ActivityFeed from "./components/ActivityFeed";

export default function DashboardPage() {
  return (
    <Box>
      <DashboardHeader />

      <DashboardStats />

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "repeat(2, 1fr)",
            lg: "repeat(3, 1fr)",
          },
          gap: 2,
          mt: 2,
        }}
      >
        <RevenueOverview />

        <UsersOverview />

        <TrafficSources />
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            lg: "2fr 1fr",
          },
          gap: 2,
          mt: 2,
        }}
      >
        <RecentOrders />

        <ActivityFeed />
      </Box>
    </Box>
  );
}
