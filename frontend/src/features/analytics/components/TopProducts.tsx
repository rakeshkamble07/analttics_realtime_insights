"use client";

import {
  Box,
  Button,
  Card,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography, } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import HeadphonesOutlinedIcon from "@mui/icons-material/HeadphonesOutlined";
import WatchOutlinedIcon from "@mui/icons-material/WatchOutlined";
import SmartphoneOutlinedIcon from "@mui/icons-material/SmartphoneOutlined";
import SpeakerOutlinedIcon from "@mui/icons-material/SpeakerOutlined";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";

const products = [
  {
    product: "Wireless Headphones",
    category: "Audio",
    sales: "1,245",
    revenue: "₹18,67,500",
    change: "12.5%",
    type: "positive" as const,
    icon: HeadphonesOutlinedIcon,
    iconBg: "#EEF2FF",
    iconColor: "#4F46E5",
    darkBg: "rgba(99, 102, 241, 0.2)",
    darkColor: "#A5B4FC",
  },
  {
    product: "Smart Watch",
    category: "Wearables",
    sales: "982",
    revenue: "₹14,45,200",
    change: "8.3%",
    type: "positive" as const,
    icon: WatchOutlinedIcon,
    iconBg: "#F0FDF4",
    iconColor: "#16A34A",
    darkBg: "rgba(16, 185, 129, 0.2)",
    darkColor: "#6EE7B7",
  },
  {
    product: "Smartphone",
    category: "Mobile",
    sales: "654",
    revenue: "₹12,45,300",
    change: "2.1%",
    type: "negative" as const,
    icon: SmartphoneOutlinedIcon,
    iconBg: "#FFF1F2",
    iconColor: "#E11D48",
    darkBg: "rgba(239, 68, 68, 0.2)",
    darkColor: "#FCA5A5",
  },
  {
    product: "Bluetooth Speaker",
    category: "Audio",
    sales: "532",
    revenue: "₹6,32,450",
    change: "5.6%",
    type: "positive" as const,
    icon: SpeakerOutlinedIcon,
    iconBg: "#FFFBEB",
    iconColor: "#D97706",
    darkBg: "rgba(245, 158, 11, 0.2)",
    darkColor: "#FCD34D",
  },
];

export default function TopProducts() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  const headCellSx = {
    fontSize: 11,
    fontWeight: 600,
    color: "text.secondary",
    textTransform: "uppercase" as const,
    letterSpacing: 0.5,
    py: 1,
    backgroundColor: isDark ? "#131B2E" : "#F9FAFB",
    borderBottom: "1px solid",
    borderColor: "divider",
    whiteSpace: "nowrap" as const,
  };

  return (
    <Card
      sx={{
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 2,
        boxShadow: "none",
      }}
    >
      {/* Card Header */}
      <Box
        sx={{
          px: 2,
          py: 1.5,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: "1px solid",
          borderColor: "divider",
        }}
      >
        <Box>
          <Typography fontWeight={700} fontSize={15} color="text.primary">
            Top Products
          </Typography>
          <Typography fontSize={12} color="text.secondary" sx={{ mt: 0.2 }}>
            Best performing products this period
          </Typography>
        </Box>

        <Button
          variant="outlined"
          size="small"
          sx={{
            textTransform: "none",
            fontSize: 12,
            color: "text.primary",
            borderColor: "divider",
            fontWeight: 500,
            px: 1.5,
            "&:hover": {
              borderColor: "text.secondary",
              backgroundColor: isDark ? "#131B2E" : "#F9FAFB",
            },
          }}
        >
          View All
        </Button>
      </Box>

      {/* Table */}
      <TableContainer>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell sx={{ ...headCellSx, pl: 2 }}>Product</TableCell>
              <TableCell sx={headCellSx}>Category</TableCell>
              <TableCell sx={{ ...headCellSx }} align="right">Sales</TableCell>
              <TableCell sx={{ ...headCellSx }} align="right">Revenue</TableCell>
              <TableCell sx={{ ...headCellSx }} align="right">Change</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {products.map((item, index) => {
              const Icon = item.icon;
              const isPositive = item.type === "positive";

              return (
                <TableRow
                  key={item.product}
                  sx={{
                    "&:hover": {
                      backgroundColor: isDark ? "#131B2E" : "#F9FAFB",
                    },
                    cursor: "default",
                    "& td": {
                      borderBottom:
                        index === products.length - 1
                          ? "none"
                          : "1px solid",
                      borderColor: "divider",
                      py: 1.4,
                    },
                  }}
                >
                  {/* Product name + icon */}
                  <TableCell sx={{ pl: 2 }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                      <Box
                        sx={{
                          width: 34,
                          height: 34,
                          borderRadius: 1.5,
                          backgroundColor: isDark ? item.darkBg : item.iconBg,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        <Icon
                          sx={{
                            fontSize: 17,
                            color: isDark ? item.darkColor : item.iconColor,
                          }}
                        />
                      </Box>

                      <Typography
                        fontSize={13}
                        fontWeight={600}
                        color="text.primary"
                        sx={{ whiteSpace: "nowrap" }}
                      >
                        {item.product}
                      </Typography>
                    </Box>
                  </TableCell>

                  {/* Category badge */}
                  <TableCell>
                    <Chip
                      label={item.category}
                      size="small"
                      sx={{
                        fontSize: 11,
                        fontWeight: 500,
                        height: 20,
                        backgroundColor: isDark
                          ? "rgba(255, 255, 255, 0.08)"
                          : "#F3F4F6",
                        color: isDark ? "#E2E8F0" : "#374151",
                        borderRadius: 1,
                        "& .MuiChip-label": { px: 1 },
                      }}
                    />
                  </TableCell>

                  {/* Sales */}
                  <TableCell align="right">
                    <Typography fontSize={13} fontWeight={600} color="text.primary">
                      {item.sales}
                    </Typography>
                  </TableCell>

                  {/* Revenue */}
                  <TableCell align="right">
                    <Typography fontSize={13} fontWeight={700} color="text.primary">
                      {item.revenue}
                    </Typography>
                  </TableCell>

                  {/* Change badge */}
                  <TableCell align="right">
                    <Box
                      sx={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 0.3,
                        px: 0.8,
                        py: 0.3,
                        borderRadius: 1,
                        backgroundColor: isPositive
                          ? isDark
                            ? "rgba(16, 185, 129, 0.2)"
                            : "#F0FDF4"
                          : isDark
                          ? "rgba(239, 68, 68, 0.2)"
                          : "#FFF1F2",
                      }}
                    >
                      {isPositive ? (
                        <TrendingUpIcon
                          sx={{
                            fontSize: 12,
                            color: isDark ? "#6EE7B7" : "#16A34A",
                          }}
                        />
                      ) : (
                        <TrendingDownIcon
                          sx={{
                            fontSize: 12,
                            color: isDark ? "#FCA5A5" : "#E11D48",
                          }}
                        />
                      )}
                      <Typography
                        fontSize={11}
                        fontWeight={700}
                        color={
                          isPositive
                            ? isDark
                              ? "#6EE7B7"
                              : "#16A34A"
                            : isDark
                            ? "#FCA5A5"
                            : "#E11D48"
                        }
                      >
                        {item.change}
                      </Typography>
                    </Box>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </Card>
  );
}
