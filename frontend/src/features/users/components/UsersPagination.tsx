"use client";

import { Box, IconButton, Tooltip, Typography } from "@mui/material";
import { ChevronLeft, ChevronRight } from "@mui/icons-material";

export interface UsersPaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (newPage: number) => void;
  rowsPerPage?: number;
  totalCount?: number;
  displayTotal?: number;
}

export default function UsersPagination({
  page,
  totalPages,
  onPageChange,
  rowsPerPage = 7,
  totalCount,
  displayTotal = 24521,
}: UsersPaginationProps) {
  const safeTotalPages = Math.max(1, totalPages);

  const goTo = (targetPage: number) => {
    if (targetPage >= 1 && targetPage <= safeTotalPages) {
      onPageChange(targetPage);
    }
  };

  // Generate pagination window: e.g. [1, 2, 3, "...", 3504]
  const getVisiblePages = () => {
    if (safeTotalPages <= 5) {
      return Array.from({ length: safeTotalPages }, (_, i) => i + 1);
    }

    if (page <= 2) {
      return [1, 2, 3, "...", safeTotalPages];
    }

    if (page === 3) {
      return [1, 2, 3, 4, "...", safeTotalPages];
    }

    if (page >= safeTotalPages - 2) {
      return [
        1,
        "...",
        safeTotalPages - 2,
        safeTotalPages - 1,
        safeTotalPages,
      ];
    }

    return [1, "...", page - 1, page, page + 1, "...", safeTotalPages];
  };

  const visiblePages = getVisiblePages();

  const effectiveTotal = totalCount !== undefined ? totalCount : displayTotal;
  const startItem = effectiveTotal === 0 ? 0 : (page - 1) * rowsPerPage + 1;
  const endItem = Math.min(page * rowsPerPage, effectiveTotal);

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: 1.5,
        width: "100%",
      }}
    >
      {/* Left: Showing info text */}
      <Typography sx={{ fontSize: 13, color: "var(--text-muted)" }}>
        Showing{" "}
        <Box component="span" sx={{ fontWeight: 600, color: "var(--text-primary)" }}>
          {startItem} to {endItem}
        </Box>{" "}
        of{" "}
        <Box component="span" sx={{ fontWeight: 600, color: "var(--text-primary)" }}>
          {effectiveTotal.toLocaleString()}
        </Box>{" "}
        users
      </Typography>

      {/* Right: Page Buttons */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 0.6 }}>
        <Tooltip title="Previous page">
          <span>
            <IconButton
              size="small"
              disabled={page <= 1}
              onClick={() => goTo(page - 1)}
              sx={navBtnSx}
            >
              <ChevronLeft sx={{ fontSize: 18 }} />
            </IconButton>
          </span>
        </Tooltip>

        {visiblePages.map((item, idx) => {
          if (item === "...") {
            return (
              <Box
                key={`ellipsis-${idx}`}
                sx={{
                  px: 0.6,
                  color: "var(--text-muted)",
                  fontSize: 13,
                  fontWeight: 600,
                  userSelect: "none",
                }}
              >
                …
              </Box>
            );
          }

          const pageNum = item as number;
          const isActive = pageNum === page;

          return (
            <Box
              key={pageNum}
              onClick={() => goTo(pageNum)}
              sx={{
                minWidth: 32,
                height: 32,
                px: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 1.5,
                fontSize: 13,
                fontWeight: isActive ? 700 : 500,
                color: isActive ? "#ffffff" : "text.primary",
                bgcolor: isActive ? "primary.main" : "background.paper",
                border: "1px solid",
                borderColor: isActive ? "primary.main" : "divider",
                cursor: "pointer",
                transition: "all 0.15s ease",
                boxShadow: isActive
                  ? "0 2px 6px rgba(79, 45, 237, 0.3)"
                  : "none",
                "&:hover": {
                  bgcolor: isActive ? "primary.dark" : "action.hover",
                  borderColor: isActive ? "primary.dark" : "divider",
                },
              }}
            >
              {pageNum}
            </Box>
          );
        })}

        <Tooltip title="Next page">
          <span>
            <IconButton
              size="small"
              disabled={page >= safeTotalPages}
              onClick={() => goTo(page + 1)}
              sx={navBtnSx}
            >
              <ChevronRight sx={{ fontSize: 18 }} />
            </IconButton>
          </span>
        </Tooltip>
      </Box>
    </Box>
  );
}

const navBtnSx = {
  border: "1px solid var(--border)",
  borderRadius: 1.5,
  width: 32,
  height: 32,
  color: "var(--text-muted)",
  bgcolor: "var(--surface)",
  "&:hover": { bgcolor: "var(--surface-muted)", borderColor: "var(--border)" },
  "&.Mui-disabled": { opacity: 0.35, bgcolor: "var(--surface-muted)" },
};
