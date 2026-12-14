"use client";

import { useMemo, useState } from "react";
import { Box } from "@mui/material";

import { recentReports } from "@/data/reportsData";
import RecentReports from "./RecentReports";
import ReportFilters, { ReportFiltersState } from "./ReportFilters";
import ScheduledReports from "./ScheduledReports";
import ReportCategories from "./ReportCategories";

const DEFAULT_FILTERS: ReportFiltersState = {
  search: "",
  type: "All Types",
  status: "All Status",
  format: "All Formats",
};

interface ReportsManagementProps {
  filterOpen: boolean;
}

export default function ReportsManagement({
  filterOpen,
}: ReportsManagementProps) {
  const [filters, setFilters] = useState<ReportFiltersState>(DEFAULT_FILTERS);

  const filteredReports = useMemo(() => {
    const search = filters.search.trim().toLowerCase();
    return recentReports.filter((report) => {
      const matchesSearch =
        !search ||
        report.name.toLowerCase().includes(search) ||
        report.generatedBy.toLowerCase().includes(search);
      const matchesType =
        filters.type === "All Types" || report.type === filters.type;
      const matchesStatus =
        filters.status === "All Status" || report.status === filters.status;
      const matchesFormat =
        filters.format === "All Formats" || report.format === filters.format;
      return matchesSearch && matchesType && matchesStatus && matchesFormat;
    });
  }, [filters]);

  const handleFilterChange = (
    key: keyof ReportFiltersState,
    value: string
  ) => {
    setFilters((current) => ({ ...current, [key]: value }));
  };

  const clearFilters = () => setFilters(DEFAULT_FILTERS);

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          lg: filterOpen ? "260px minmax(0, 1fr)" : "1fr",
        },
        gap: 2,
        mt: 2,
        alignItems: "start",
      }}
    >
      {filterOpen && (
        <ReportFilters
          filters={filters}
          onFilterChange={handleFilterChange}
          onClearAll={clearFilters}
        />
      )}
      <Box sx={{ minWidth: 0, display: "grid", gap: 2 }}>
        <RecentReports reports={filteredReports} />
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", xl: "repeat(2, minmax(0, 1fr))" },
            gap: 2,
          }}
        >
          <ScheduledReports />
          <ReportCategories />
        </Box>
      </Box>
    </Box>
  );
}
