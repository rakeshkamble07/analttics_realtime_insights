"use client";

import { useState } from "react";
import {
  Add,
  CalendarMonthOutlined,
  FilterListOutlined,
  KeyboardArrowDownOutlined,
} from "@mui/icons-material";
import { Box, Button, Menu, MenuItem, Typography } from "@mui/material";

interface ReportsHeaderProps {
  filterOpen: boolean;
  onToggleFilter: () => void;
}

const DATE_RANGES = [
  {
    label: "May 18 - May 24, 2024",
    value: "May 18, 2024 - May 24, 2024",
  },
  {
    label: "May 11 - May 17, 2024",
    value: "May 11, 2024 - May 17, 2024",
  },
  { label: "April 2024", value: "April 2024" },
];

export default function ReportsHeader({
  filterOpen,
  onToggleFilter,
}: ReportsHeaderProps) {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [dateRange, setDateRange] = useState(DATE_RANGES[0].value);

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
      <Box>
        <Typography
          variant="h4"
          sx={{ fontSize: 26, fontWeight: 700, color: "text.primary" }}
        >
          Reports
        </Typography>
        <Typography sx={{ mt: 0.5, fontSize: 14, color: "text.secondary" }}>
          Generate, schedule and manage detailed reports.
        </Typography>
      </Box>

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1,
          flexWrap: "wrap",
        }}
      >
        <Button
          variant="outlined"
          startIcon={<CalendarMonthOutlined sx={{ fontSize: 18, color: "text.secondary" }} />}
          endIcon={<KeyboardArrowDownOutlined sx={{ fontSize: 18, color: "text.secondary" }} />}
          onClick={(event) => setAnchorEl(event.currentTarget)}
          sx={{
            textTransform: "none",
            color: "text.primary",
            borderColor: "divider",
            fontSize: 13,
            height: 38,
            bgcolor: (theme) =>
              theme.palette.mode === "dark" ? "#131B2E" : "#fff",
            whiteSpace: "nowrap",
            "&:hover": {
              borderColor: "text.secondary",
              backgroundColor: (theme) =>
                theme.palette.mode === "dark" ? "#1E293B" : "#F9FAFB",
            },
          }}
        >
          {DATE_RANGES.find((range) => range.value === dateRange)?.label}
        </Button>
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={() => setAnchorEl(null)}
          slotProps={{
            paper: {
              sx: {
                mt: 0.5,
                borderRadius: 2,
                border: "1px solid",
                borderColor: "divider",
              },
            },
          }}
        >
          {DATE_RANGES.map((range) => (
            <MenuItem
              key={range.value}
              onClick={() => {
                setDateRange(range.value);
                setAnchorEl(null);
              }}
            >
              {range.value}
            </MenuItem>
          ))}
        </Menu>

        <Button
          variant="outlined"
          onClick={onToggleFilter}
          startIcon={<FilterListOutlined sx={{ fontSize: 18 }} />}
          sx={{
            textTransform: "none",
            color: (theme) =>
              filterOpen
                ? theme.palette.mode === "dark"
                  ? "#A5B4FC"
                  : "#4F2DED"
                : "text.primary",
            borderColor: (theme) =>
              filterOpen
                ? theme.palette.mode === "dark"
                  ? "#6366F1"
                  : "#4F2DED"
                : "divider",
            bgcolor: (theme) =>
              filterOpen
                ? theme.palette.mode === "dark"
                  ? "rgba(99, 102, 241, 0.2)"
                  : "#EEF2FF"
                : theme.palette.mode === "dark"
                ? "#131B2E"
                : "#fff",
            fontSize: 13,
            height: 38,
            whiteSpace: "nowrap",
            "&:hover": {
              borderColor: (theme) =>
                filterOpen
                  ? theme.palette.mode === "dark"
                    ? "#818CF8"
                    : "#4F2DED"
                  : "text.secondary",
              backgroundColor: (theme) =>
                filterOpen
                  ? theme.palette.mode === "dark"
                    ? "rgba(99, 102, 241, 0.3)"
                    : "#EEF2FF"
                  : theme.palette.mode === "dark"
                  ? "#1E293B"
                  : "#F9FAFB",
            },
          }}
        >
          Filters
        </Button>
        <Button
          variant="contained"
          startIcon={<Add sx={{ fontSize: 18 }} />}
          sx={{
            height: 38,
            px: 2,
            bgcolor: "#4F2DED",
            textTransform: "none",
            borderRadius: 1.5,
            fontSize: 13,
            fontWeight: 600,
            boxShadow: "none",
            whiteSpace: "nowrap",
            "&:hover": { bgcolor: "#4324D6", boxShadow: "none" },
          }}
        >
          Create Report
        </Button>
      </Box>
    </Box>
  );
}
