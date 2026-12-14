"use client";

import {
  Box,
  Card,
  Chip,
  LinearProgress,
  MenuItem,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import InsertDriveFileOutlinedIcon from "@mui/icons-material/InsertDriveFileOutlined";

const pages = [
  { page: "/dashboard", views: 12456, sessions: 8124, viewsMax: 12456 },
  { page: "/products", views: 8732, sessions: 6245, viewsMax: 12456 },
  { page: "/orders", views: 6521, sessions: 4531, viewsMax: 12456 },
  { page: "/analytics", views: 4215, sessions: 3245, viewsMax: 12456 },
  { page: "/users", views: 3125, sessions: 2145, viewsMax: 12456 },
];

function fmt(n: number) {
  return n.toLocaleString("en-IN");
}

export default function TopPages() {
  return (
    <Card
      sx={{
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 2,
        boxShadow: "none",
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Header */}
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
        <Typography fontWeight={700} fontSize={15} color="text.primary">
          Top Pages
        </Typography>

        <Select
          size="small"
          defaultValue="week"
          sx={{
            minWidth: 90,
            fontSize: 12,
            color: "text.primary",
            "& .MuiSelect-select": { py: 0.6 },
            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: "divider",
            },
          }}
        >
          <MenuItem value="week">This Week</MenuItem>
          <MenuItem value="month">This Month</MenuItem>
        </Select>
      </Box>

      {/* Table */}
      <TableContainer sx={{ flex: 1 }}>
        <Table size="small">
          <TableHead>
            <TableRow sx={{ backgroundColor: (theme) => (theme.palette.mode === "dark" ? "#131B2E" : "#F9FAFB") }}>
              <TableCell
                sx={{
                  fontSize: 11,
                  fontWeight: 600,
                  color: "text.secondary",
                  textTransform: "uppercase",
                  letterSpacing: 0.5,
                  py: 1,
                  borderBottom: "1px solid",
                  borderColor: "divider",
                }}
              >
                Page
              </TableCell>

              <TableCell
                align="right"
                sx={{
                  fontSize: 11,
                  fontWeight: 600,
                  color: "text.secondary",
                  textTransform: "uppercase",
                  letterSpacing: 0.5,
                  py: 1,
                  borderBottom: "1px solid",
                  borderColor: "divider",
                  whiteSpace: "nowrap",
                }}
              >
                Views
              </TableCell>

              <TableCell
                align="right"
                sx={{
                  fontSize: 11,
                  fontWeight: 600,
                  color: "text.secondary",
                  textTransform: "uppercase",
                  letterSpacing: 0.5,
                  py: 1,
                  borderBottom: "1px solid",
                  borderColor: "divider",
                  whiteSpace: "nowrap",
                }}
              >
                Sessions
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {pages.map((item, index) => {
              const pct = Math.round((item.views / item.viewsMax) * 100);
              return (
                <TableRow
                  key={item.page}
                  sx={{
                    "&:hover": {
                      backgroundColor: (theme) =>
                        theme.palette.mode === "dark"
                          ? "#131B2E"
                          : "#F9FAFB",
                    },
                    cursor: "default",
                    "& td": {
                      borderBottom:
                        index === pages.length - 1
                          ? "none"
                          : "1px solid",
                      borderColor: "divider",
                      py: 1.2,
                    },
                  }}
                >
                  {/* Page column with icon + progress */}
                  <TableCell sx={{ minWidth: 0 }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <Box
                        sx={{
                          width: 28,
                          height: 28,
                          borderRadius: 1,
                          backgroundColor: (theme) =>
                            theme.palette.mode === "dark"
                              ? "rgba(99, 102, 241, 0.2)"
                              : "#EEF2FF",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        <InsertDriveFileOutlinedIcon
                          sx={{
                            fontSize: 14,
                            color: (theme) =>
                              theme.palette.mode === "dark"
                                ? "#A5B4FC"
                                : "#4F46E5",
                          }}
                        />
                      </Box>

                      <Box sx={{ minWidth: 0 }}>
                        <Typography
                          fontSize={12}
                          fontWeight={600}
                          color="text.primary"
                          sx={{
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {item.page}
                        </Typography>

                        {/* Traffic bar */}
                        <LinearProgress
                          variant="determinate"
                          value={pct}
                          sx={{
                            mt: 0.4,
                            height: 3,
                            borderRadius: 4,
                            backgroundColor: (theme) =>
                              theme.palette.mode === "dark"
                                ? "#1E293B"
                                : "#E5E7EB",
                            "& .MuiLinearProgress-bar": {
                              backgroundColor: "#4F46E5",
                              borderRadius: 4,
                            },
                          }}
                        />
                      </Box>
                    </Box>
                  </TableCell>

                  {/* Views */}
                  <TableCell align="right">
                    <Typography fontSize={12} fontWeight={600} color="text.primary">
                      {fmt(item.views)}
                    </Typography>
                  </TableCell>

                  {/* Sessions */}
                  <TableCell align="right">
                    <Typography fontSize={12} color="text.secondary">
                      {fmt(item.sessions)}
                    </Typography>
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
