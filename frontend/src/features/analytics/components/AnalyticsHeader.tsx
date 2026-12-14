"use client";

import { useState } from "react";
import { Box, Button, Menu, MenuItem, Typography } from "@mui/material";

import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import FilterListOutlinedIcon from "@mui/icons-material/FilterListOutlined";
import DownloadOutlinedIcon from "@mui/icons-material/DownloadOutlined";
import KeyboardArrowDownOutlinedIcon from "@mui/icons-material/KeyboardArrowDownOutlined";

export default function AnalyticsHeader() {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedRange, setSelectedRange] = useState(
    "May 18, 2024 - May 24, 2024"
  );

  const handleOpenMenu = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleCloseMenu = () => {
    setAnchorEl(null);
  };

  const handleSelectRange = (range: string) => {
    setSelectedRange(range);
    handleCloseMenu();
  };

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
        mb: 2,
      }}
    >
      {/* Left side text: Title + Subtitle (mirrors DashboardHeader) */}
      <Box>
        <Typography
          variant="h4"
          sx={{
            fontSize: 26,
            fontWeight: 700,
          }}
        >
          Analytics
        </Typography>

        <Typography
          sx={{
            mt: 0.5,
            fontSize: 14,
            color: "text.secondary",
          }}
        >
          Track your key metrics, traffic, and revenue insights.
        </Typography>
      </Box>

      {/* Right side: Data filters aligned on the same horizontal row */}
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
          startIcon={
            <CalendarMonthOutlinedIcon
              sx={{ fontSize: 18, color: "text.secondary" }}
            />
          }
          endIcon={
            <KeyboardArrowDownOutlinedIcon
              sx={{ fontSize: 18, color: "text.secondary" }}
            />
          }
          onClick={handleOpenMenu}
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
          {selectedRange}
        </Button>

        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleCloseMenu}
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
          transformOrigin={{ vertical: "top", horizontal: "right" }}
          slotProps={{
            paper: {
              sx: {
                mt: 0.5,
                borderRadius: 2,
                boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                border: "1px solid",
                borderColor: "divider",
              },
            },
          }}
        >
          <MenuItem onClick={() => handleSelectRange("May 18, 2024 - May 24, 2024")}>
            May 18, 2024 - May 24, 2024
          </MenuItem>
          <MenuItem onClick={() => handleSelectRange("May 11, 2024 - May 17, 2024")}>
            May 11, 2024 - May 17, 2024
          </MenuItem>
          <MenuItem onClick={() => handleSelectRange("This Month")}>
            This Month
          </MenuItem>
          <MenuItem onClick={() => handleSelectRange("Last 30 Days")}>
            Last 30 Days
          </MenuItem>
        </Menu>

        <Button
          variant="outlined"
          startIcon={<FilterListOutlinedIcon sx={{ fontSize: 18 }} />}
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

        <Button
          variant="outlined"
          startIcon={<DownloadOutlinedIcon sx={{ fontSize: 18 }} />}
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
          Export
        </Button>
      </Box>
    </Box>
  );
}
