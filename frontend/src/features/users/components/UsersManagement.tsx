"use client";

import { useState } from "react";
import { Box } from "@mui/material";

import UserFilters, { FilterState } from "./UserFilters";
import UsersTable from "./UsersTable";

interface UsersManagementProps {
  filterOpen?: boolean;
}

export default function UsersManagement({
  filterOpen = true,
}: UsersManagementProps) {
  const [filters, setFilters] = useState<FilterState>({
    search: "",
    role: "All Roles",
    status: "All Status",
    country: "All Countries",
    joinedDate: "",
  });

  const handleFilterChange = (key: keyof FilterState, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleClearAll = () => {
    setFilters({
      search: "",
      role: "All Roles",
      status: "All Status",
      country: "All Countries",
      joinedDate: "",
    });
  };

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          lg: filterOpen ? "250px 1fr" : "1fr",
        },
        gap: 2,
        mt: 2,
        alignItems: "start",
      }}
    >
      {filterOpen && (
        <UserFilters
          filters={filters}
          onFilterChange={handleFilterChange}
          onClearAll={handleClearAll}
        />
      )}

      <UsersTable
        filters={filters}
        onClearFilters={handleClearAll}
        onSearchChange={(val) => handleFilterChange("search", val)}
      />
    </Box>
  );
}
