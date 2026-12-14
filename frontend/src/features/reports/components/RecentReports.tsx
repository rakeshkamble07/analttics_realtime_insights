"use client";

import { useState } from "react";
import {
  Box,
  Button,
  Checkbox,
  Chip,
  IconButton,
  MenuItem,
  Paper,
  Select,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

import DownloadOutlinedIcon from "@mui/icons-material/DownloadOutlined";
import RefreshOutlinedIcon from "@mui/icons-material/Refresh";
import PictureAsPdfOutlinedIcon from "@mui/icons-material/PictureAsPdfOutlined";
import GridOnOutlinedIcon from "@mui/icons-material/GridOnOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";

import { useTheme } from "@mui/material/styles";

import { recentReports } from "@/data/reportsData";

type Report = (typeof recentReports)[number];

const ROWS_OPTIONS = [5, 10, 20];

const typeColors: Record<
  string,
  { bg: string; color: string; darkBg: string; darkColor: string }
> = {
  Sales: {
    bg: "#eee9ff",
    color: "#5036d9",
    darkBg: "rgba(129, 140, 248, 0.2)",
    darkColor: "#C7D2FE",
  },
  Financial: {
    bg: "#eaf1ff",
    color: "#315fe5",
    darkBg: "rgba(59, 130, 246, 0.2)",
    darkColor: "#93C5FD",
  },
  User: {
    bg: "#e4f7ee",
    color: "#238a5b",
    darkBg: "rgba(16, 185, 129, 0.2)",
    darkColor: "#6EE7B7",
  },
  Product: {
    bg: "#fff1df",
    color: "#e47700",
    darkBg: "rgba(245, 158, 11, 0.2)",
    darkColor: "#FCD34D",
  },
  Orders: {
    bg: "#fff1df",
    color: "#e47700",
    darkBg: "rgba(245, 158, 11, 0.2)",
    darkColor: "#FCD34D",
  },
};

function FormatIcon({ format }: { format: string }) {
  if (format === "PDF") {
    return <PictureAsPdfOutlinedIcon sx={{ fontSize: 18, color: "#ef4444" }} />;
  }
  if (format === "Excel") {
    return <GridOnOutlinedIcon sx={{ fontSize: 18, color: "#16a34a" }} />;
  }
  return <DescriptionOutlinedIcon sx={{ fontSize: 18, color: "var(--text-muted)" }} />;
}

export default function RecentReports({ reports }: { reports: Report[] }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [selected, setSelected] = useState<Set<number>>(new Set());

  const totalPages = Math.max(1, Math.ceil(reports.length / rowsPerPage));
  const safePage = Math.min(page, totalPages - 1);
  const pageReports = reports.slice(
    safePage * rowsPerPage,
    (safePage + 1) * rowsPerPage
  );
  const allSelected =
    pageReports.length > 0 &&
    pageReports.every((report) => selected.has(report.id));
  const indeterminate =
    !allSelected && pageReports.some((report) => selected.has(report.id));

  const toggleAll = () => {
    setSelected((current) => {
      const next = new Set(current);
      if (allSelected) pageReports.forEach((report) => next.delete(report.id));
      else pageReports.forEach((report) => next.add(report.id));
      return next;
    });
  };

  const toggleReport = (id: number) => {
    setSelected((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <Paper
      elevation={0}
      sx={{
        minWidth: 0,
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 2,
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          alignItems: { xs: "flex-start", sm: "center" },
          justifyContent: "space-between",
          gap: 1.5,
          p: 1.5,
          borderBottom: "1px solid",
          borderColor: "divider",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Typography sx={{ fontSize: 14, fontWeight: 700, color: "text.primary" }}>
            Recent Reports
          </Typography>
          <Box
            sx={{
              px: 1,
              py: 0.2,
              borderRadius: 5,
              bgcolor: isDark ? "rgba(99, 102, 241, 0.2)" : "#F0EDFF",
              color: isDark ? "#A5B4FC" : "#4F2DED",
              fontSize: 10,
              fontWeight: 700,
            }}
          >
            {reports.length}
          </Box>
          {selected.size > 0 && (
            <Chip
              label={`${selected.size} selected`}
              size="small"
              onDelete={() => setSelected(new Set())}
              sx={{
                height: 22,
                fontSize: 10,
                bgcolor: isDark ? "rgba(99, 102, 241, 0.2)" : "#EEF2FF",
                color: isDark ? "#A5B4FC" : "#4F2DED",
              }}
            />
          )}
        </Box>
      </Box>

      <Box sx={{ overflowX: "auto" }}>
        <Table size="small" sx={{ minWidth: 850 }}>
          <TableHead>
            <TableRow sx={{ bgcolor: isDark ? "#131B2E" : "#FCFCFD" }}>
              <TableCell padding="checkbox">
                <Checkbox
                  size="small"
                  checked={allSelected}
                  indeterminate={indeterminate}
                  onChange={toggleAll}
                />
              </TableCell>
              {[
                "Report Name",
                "Type",
                "Generated By",
                "Generated On",
                "Format",
                "Status",
                "Actions",
              ].map((heading) => (
                <TableCell
                  key={heading}
                  sx={{
                    fontSize: 10,
                    fontWeight: 700,
                    color: "text.secondary",
                    py: 1.2,
                    whiteSpace: "nowrap",
                  }}
                >
                  {heading}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {pageReports.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} sx={{ py: 6, textAlign: "center" }}>
                  <Typography sx={{ fontSize: 13, color: "text.secondary" }}>
                    No reports match the selected filters.
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              pageReports.map((report) => {
                const typeStyle = typeColors[report.type];
                return (
                  <TableRow
                    key={report.id}
                    hover
                    sx={{
                      "&:hover": {
                        bgcolor: isDark ? "rgba(255, 255, 255, 0.03) !important" : undefined,
                      },
                    }}
                  >
                    <TableCell padding="checkbox">
                      <Checkbox
                        size="small"
                        checked={selected.has(report.id)}
                        onChange={() => toggleReport(report.id)}
                      />
                    </TableCell>
                    <TableCell
                      sx={{
                        fontSize: 11,
                        color: "text.primary",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {report.name}
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={report.type}
                        size="small"
                        sx={{
                          height: 20,
                          fontSize: 9,
                          fontWeight: 600,
                          bgcolor: isDark
                            ? typeStyle?.darkBg ?? "rgba(255, 255, 255, 0.08)"
                            : typeStyle?.bg ?? "#f2f4f7",
                          color: isDark
                            ? typeStyle?.darkColor ?? "#E2E8F0"
                            : typeStyle?.color ?? "#344054",
                        }}
                      />
                    </TableCell>
                    <TableCell
                      sx={{
                        fontSize: 10,
                        color: "text.secondary",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {report.generatedBy}
                    </TableCell>
                    <TableCell
                      sx={{
                        fontSize: 10,
                        color: "text.secondary",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {report.generatedOn}
                    </TableCell>
                    <TableCell>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 0.7,
                          fontSize: 10,
                          color: "text.primary",
                        }}
                      >
                        <FormatIcon format={report.format} />
                        {report.format}
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={report.status}
                        size="small"
                        sx={{
                          height: 20,
                          fontSize: 9,
                          fontWeight: 600,
                          bgcolor:
                            report.status === "Completed"
                              ? isDark
                                ? "rgba(16, 185, 129, 0.2)"
                                : "#dcfce7"
                              : isDark
                              ? "rgba(239, 68, 68, 0.2)"
                              : "#fee2e2",
                          color:
                            report.status === "Completed"
                              ? isDark
                                ? "#6EE7B7"
                                : "#15803d"
                              : isDark
                              ? "#FCA5A5"
                              : "#dc2626",
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <IconButton size="small" aria-label="Download report" sx={{ color: "text.secondary" }}>
                        {report.status === "Failed" ? (
                          <RefreshOutlinedIcon sx={{ fontSize: 17 }} />
                        ) : (
                          <DownloadOutlinedIcon sx={{ fontSize: 17 }} />
                        )}
                      </IconButton>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </Box>

      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "center" },
          gap: 1.5,
          px: 2,
          py: 1.4,
          borderTop: "1px solid",
          borderColor: "divider",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <Typography sx={{ fontSize: 11, color: "text.secondary" }}>
            Showing{" "}
            <strong style={{ color: isDark ? "#F1F5F9" : "#344054" }}>
              {reports.length === 0 ? 0 : safePage * rowsPerPage + 1}
            </strong>{" "}
            –{" "}
            <strong style={{ color: isDark ? "#F1F5F9" : "#344054" }}>
              {Math.min((safePage + 1) * rowsPerPage, reports.length)}
            </strong>{" "}
            of <strong style={{ color: isDark ? "#F1F5F9" : "#344054" }}>{reports.length}</strong>{" "}
            reports
          </Typography>
          <Select
            size="small"
            value={rowsPerPage}
            onChange={(event) => {
              setRowsPerPage(Number(event.target.value));
              setPage(0);
            }}
            sx={{
              height: 26,
              fontSize: 11,
              color: "text.primary",
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "divider",
              },
            }}
          >
            {ROWS_OPTIONS.map((count) => (
              <MenuItem key={count} value={count} sx={{ fontSize: 11 }}>
                {count} / page
              </MenuItem>
            ))}
          </Select>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
          <IconButton
            size="small"
            disabled={safePage === 0}
            onClick={() => setPage((current) => Math.max(0, current - 1))}
            sx={{ border: "1px solid", borderColor: "divider", borderRadius: 1, color: "text.primary" }}
            aria-label="Previous page"
          >
            <KeyboardArrowLeftIcon sx={{ fontSize: 16 }} />
          </IconButton>
          <Button
            size="small"
            variant="contained"
            sx={{ minWidth: 30, height: 30, fontSize: 10, boxShadow: "none" }}
          >
            {safePage + 1}
          </Button>
          <Typography sx={{ px: 0.4, fontSize: 11, color: "text.secondary" }}>
            of {totalPages}
          </Typography>
          <IconButton
            size="small"
            disabled={safePage >= totalPages - 1}
            onClick={() =>
              setPage((current) => Math.min(totalPages - 1, current + 1))
            }
            sx={{ border: "1px solid", borderColor: "divider", borderRadius: 1, color: "text.primary" }}
            aria-label="Next page"
          >
            <KeyboardArrowRightIcon sx={{ fontSize: 16 }} />
          </IconButton>
        </Box>
      </Box>
    </Paper>
  );
}
