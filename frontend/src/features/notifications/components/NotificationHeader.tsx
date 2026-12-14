"use client";

import {
  Box,
  Button,
  Stack,
  Typography,
} from "@mui/material";

import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import CheckOutlinedIcon from "@mui/icons-material/CheckOutlined";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import FilterListOutlinedIcon from "@mui/icons-material/FilterListOutlined";

interface NotificationHeaderProps {
  onMarkAllRead: () => void;
  filtersOpen: boolean;
  onToggleFilters: () => void;
}

export default function NotificationHeader({
  onMarkAllRead,
  filtersOpen,
  onToggleFilters,
}: NotificationHeaderProps) {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: { xs: "flex-start", sm: "center" },
        flexDirection: { xs: "column", sm: "row" },
        gap: 2,
        mb: 2,
      }}
    >
      <Box sx={{ minWidth: 0 }}>
        <Typography
          variant="h4"
          sx={{ fontSize: 26, fontWeight: 700, color: "text.primary" }}
        >
          Notifications
        </Typography>
        <Typography sx={{ mt: 0.5, fontSize: 14, color: "text.secondary" }}>
          Manage and monitor all system notifications, alerts and messages.
        </Typography>
      </Box>

      <Stack
        direction="row"
        useFlexGap
        spacing={1}
        sx={{ flexWrap: "wrap", flexShrink: 0 }}
      >
        <Button
          variant="outlined"
          startIcon={<CalendarMonthOutlinedIcon sx={{ fontSize: 17, color: "text.secondary" }} />}
          endIcon={<KeyboardArrowDownIcon sx={{ fontSize: 18, color: "text.secondary" }} />}
          sx={{
            height: 38,
            px: 1.5,
            borderColor: "divider",
            borderRadius: 1.5,
            color: "text.primary",
            backgroundColor: (theme) =>
              theme.palette.mode === "dark" ? "#131B2E" : "#FFFFFF",
            textTransform: "none",
            fontSize: 14,
            whiteSpace: "nowrap",
            "&:hover": {
              borderColor: "text.secondary",
              backgroundColor: (theme) =>
                theme.palette.mode === "dark" ? "#1E293B" : "#F8FAFC",
            },
          }}
        >
          May 18, 2024 - May 24, 2024
        </Button>

        <Button
          variant="outlined"
          onClick={onToggleFilters}
          startIcon={<FilterListOutlinedIcon sx={{ fontSize: 18 }} />}
          sx={{
            height: 38,
            px: 1.5,
            borderColor: (theme) =>
              filtersOpen
                ? theme.palette.mode === "dark"
                  ? "#6366F1"
                  : "#4F2DED"
                : "divider",
            color: (theme) =>
              filtersOpen
                ? theme.palette.mode === "dark"
                  ? "#A5B4FC"
                  : "#4F2DED"
                : "text.primary",
            backgroundColor: (theme) =>
              filtersOpen
                ? theme.palette.mode === "dark"
                  ? "rgba(99, 102, 241, 0.2)"
                  : "#EEF2FF"
                : theme.palette.mode === "dark"
                ? "#131B2E"
                : "#FFFFFF",
            textTransform: "none",
            fontSize: 14,
            whiteSpace: "nowrap",
            "&:hover": {
              borderColor: (theme) =>
                filtersOpen
                  ? theme.palette.mode === "dark"
                    ? "#818CF8"
                    : "#4F2DED"
                  : "text.secondary",
              backgroundColor: (theme) =>
                filtersOpen
                  ? theme.palette.mode === "dark"
                    ? "rgba(99, 102, 241, 0.3)"
                    : "#EEF2FF"
                  : theme.palette.mode === "dark"
                  ? "#1E293B"
                  : "#F8FAFC",
            },
          }}
        >
          Filters
        </Button>

        <Button
          variant="outlined"
          startIcon={<CheckOutlinedIcon sx={{ fontSize: 17 }} />}
          onClick={onMarkAllRead}
          sx={{
            height: 38,
            px: 1.5,
            borderColor: "divider",
            borderRadius: 1.5,
            color: "text.primary",
            backgroundColor: (theme) =>
              theme.palette.mode === "dark" ? "#131B2E" : "#FFFFFF",
            textTransform: "none",
            fontSize: 14,
            whiteSpace: "nowrap",
            "&:hover": {
              borderColor: "text.secondary",
              backgroundColor: (theme) =>
                theme.palette.mode === "dark" ? "#1E293B" : "#F8FAFC",
            },
          }}
        >
          Mark all as read
        </Button>
      </Stack>
    </Box>
  );
}