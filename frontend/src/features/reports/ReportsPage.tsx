"use client";

import { useState } from "react";
import { Box, Grid } from "@mui/material";

import ReportsHeader from "./components/ReportsHeader";
import ReportStats from "./components/ReportStats";
import ReportsGeneratedChart from "./components/ReportsGeneratedChart";
import ReportsByTypeChart from "./components/ReportsByTypeChart";
import TopReportDownloadsChart from "./components/TopReportDownloadsChart";
import ReportsManagement from "./components/ReportsManagement";

export default function ReportsPage() {
  const [filterOpen, setFilterOpen] = useState(true);

  return (
    <Box sx={{ width: "100%", maxWidth: 1600, mx: "auto" }}>
      <ReportsHeader
        filterOpen={filterOpen}
        onToggleFilter={() => setFilterOpen((open) => !open)}
      />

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
        <ReportStats />
      </Box>

      <Grid container spacing={2} sx={{ mb: 2 }}>
        <Grid size={{ xs: 12, lg: 4 }}>
          <ReportsGeneratedChart />
        </Grid>
        <Grid size={{ xs: 12, md: 6, lg: 4 }}>
          <ReportsByTypeChart />
        </Grid>
        <Grid size={{ xs: 12, md: 6, lg: 4 }}>
          <TopReportDownloadsChart />
        </Grid>
      </Grid>

      <ReportsManagement filterOpen={filterOpen} />
    </Box>
  );
}
