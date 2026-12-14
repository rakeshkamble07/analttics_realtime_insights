"use client";

import { useState } from "react";
import { Box } from "@mui/material";
import UsersPageHeader from "./components/UsersPageHeader";
import UserStats from "./components/UserStats";
import UserAnalytics from "./components/UserAnalytics";
import UsersManagement from "./components/UsersManagement";

export default function UsersPage() {
  const [filterOpen, setFilterOpen] = useState(true);

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: 1600,
        mx: "auto",
      }}
    >
      <UsersPageHeader
        filterOpen={filterOpen}
        onToggleFilter={() => setFilterOpen((prev) => !prev)}
      />

      <UserStats />

      <UserAnalytics />

      <UsersManagement filterOpen={filterOpen} />
    </Box>
  );
}