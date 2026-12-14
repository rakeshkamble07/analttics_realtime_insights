"use client";

import { Alert, Box } from "@mui/material";

import OrdersOverTimeChart from "./OrdersOverTimeChart";
import OrderStatusChart from "./OrderStatusChart";
import RevenueOverTimeChart from "./RevenueOverTimeChart";

export default function OrdersAnalytics() {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          lg: "1.45fr 1fr",
        },
        gap: 2,
        mt: 2,
      }}
    >
      <Alert severity="info" sx={{ gridColumn: "1 / -1" }}>
        Historical orders and revenue charts still use sample data; the Orders
        API currently provides order records only.
      </Alert>
      <OrdersOverTimeChart />

      <OrderStatusChart />

      <Box sx={{ gridColumn: "1 / -1" }}>
        <RevenueOverTimeChart />
      </Box>
    </Box>
  );
}
