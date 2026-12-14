"use client";

import { CalendarMonthOutlined, FilterListOutlined } from "@mui/icons-material";
import { Box, Button, Typography } from "@mui/material";

export default function DashboardHeader() {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: {
          xs: "flex-start",
          sm: "center",
        },
        flexDirection: {
          xs: "column",
          sm: "row",
        },
        gap: 2,
      }}
    >
      <Box>
        <Typography
          variant="h4"
          sx={{
            fontSize: 26,
            fontWeight: 700,
          }}
        >
          Dashboard
        </Typography>

        <Typography
          sx={{
            mt: 0.5,
            fontSize: 14,
            color: "text.secondary",
          }}
        >
          Welcome back, John! Here&apos;s what&apos;s happening with your analytics.
        </Typography>
      </Box>

      <Box sx={{ display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap" }}>
        <Button
          variant="outlined"
          startIcon={<CalendarMonthOutlined sx={{ fontSize: 18, color: "text.secondary" }} />}
          sx={{
            textTransform: "none",
            color: "text.primary",
            borderColor: "divider",
            fontSize: 14,
            fontWeight: 500,
            height: 38,
            backgroundColor: (theme) =>
              theme.palette.mode === "dark" ? "#131B2E" : "#fff",
            whiteSpace: "nowrap",
            "&:hover": {
              borderColor: "text.secondary",
              backgroundColor: (theme) =>
                theme.palette.mode === "dark" ? "#1E293B" : "#F9FAFB",
            },
          }}
        >
          May 18, 2024 - May 24, 2024
        </Button>

        <Button
          variant="outlined"
          startIcon={<FilterListOutlined sx={{ fontSize: 18 }} />}
          sx={{
            textTransform: "none",
            color: "text.primary",
            borderColor: "divider",
            fontSize: 14,
            fontWeight: 500,
            height: 38,
            backgroundColor: (theme) =>
              theme.palette.mode === "dark" ? "#131B2E" : "#fff",
            whiteSpace: "nowrap",
            "&:hover": {
              borderColor: "text.secondary",
              backgroundColor: (theme) =>
                theme.palette.mode === "dark" ? "#1E293B" : "#F9FAFB",
            },
          }}
        >
          Filters
        </Button>
      </Box>
    </Box>
  );
}
