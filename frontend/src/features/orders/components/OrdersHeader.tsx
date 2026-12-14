"use client";

import { useState } from "react";
import { Box, Button, Menu, MenuItem, Typography } from "@mui/material";
import {
  Add,
  CalendarMonthOutlined,
  DownloadOutlined,
  FilterListOutlined,
  KeyboardArrowDownOutlined,
} from "@mui/icons-material";

interface OrdersHeaderProps {
  onToggleFilter?: () => void;
  filterOpen?: boolean;
  onNewOrder: () => void;
}

export default function OrdersHeader({
  onToggleFilter,
  filterOpen = true,
  onNewOrder,
}: OrdersHeaderProps) {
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
      {/* Left side text: Title + Subtitle (matches UsersPageHeader, DashboardHeader & AnalyticsHeader) */}
      <Box>
        <Typography
          variant="h4"
          sx={{
            fontSize: 26,
            fontWeight: 700,
            color: "text.primary",
          }}
        >
          Orders
        </Typography>

        <Typography
          sx={{
            mt: 0.5,
            fontSize: 14,
            color: "text.secondary",
          }}
        >
          Track and manage all customer orders, fulfillments, and revenue metrics.
        </Typography>
      </Box>

      {/* Right side: Actions aligned horizontally */}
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
            <CalendarMonthOutlined sx={{ fontSize: 18, color: "text.secondary" }} />
          }
          endIcon={
            <KeyboardArrowDownOutlined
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
          <MenuItem
            onClick={() => handleSelectRange("May 18, 2024 - May 24, 2024")}
          >
            May 18, 2024 - May 24, 2024
          </MenuItem>
          <MenuItem
            onClick={() => handleSelectRange("May 11, 2024 - May 17, 2024")}
          >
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
            fontSize: 14,
            fontWeight: 500,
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
          variant="outlined"
          startIcon={<DownloadOutlined sx={{ fontSize: 18 }} />}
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

        <Button
          variant="contained"
          onClick={onNewOrder}
          startIcon={<Add sx={{ fontSize: 18 }} />}
          sx={{
            height: 38,
            px: 2,
            bgcolor: "#4F2DED",
            textTransform: "none",
            borderRadius: 1.5,
            fontSize: 14,
            fontWeight: 600,
            boxShadow: "none",
            whiteSpace: "nowrap",
            "&:hover": {
              bgcolor: "#4324D6",
              boxShadow: "none",
            },
          }}
        >
          New Order
        </Button>
      </Box>
    </Box>
  );
}
