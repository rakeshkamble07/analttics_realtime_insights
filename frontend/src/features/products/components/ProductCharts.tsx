"use client";

import { Alert, Box, Grid } from "@mui/material";

import RevenueChart from "./RevenueChart";
import CategoryChart from "./CategoryChart";
import ProductsAddedChart from "./ProductsAddedChart";

export default function ProductCharts() {
  return (
    <Box sx={{ mb: 2 }}>
      <Alert severity="info" sx={{ mb: 2 }}>
        Sales and revenue charts still use sample data; the Products API does
        not provide historical analytics.
      </Alert>
      <Grid container spacing={2}>
        <Grid
          size={{
            xs: 12,
            lg: 8,
          }}
        >
          <RevenueChart />
        </Grid>

        <Grid
          size={{
            xs: 12,
            lg: 4,
          }}
        >
          <CategoryChart />
        </Grid>

        <Grid size={12}>
          <ProductsAddedChart />
        </Grid>
      </Grid>
    </Box>
  );
}
