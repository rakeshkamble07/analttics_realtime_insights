"use client";

import { useMemo, useState } from "react";
import {
  Box,
  Button,
  Card,
  Checkbox,
  IconButton,
  Menu,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  Tooltip,
  Typography,
} from "@mui/material";

import {
  DownloadOutlined,
  FilterListOff,
  MoreVert,
  SettingsOutlined,
} from "@mui/icons-material";

import { users } from "@/data/users";
import { User } from "@/types/user";
import UserTableRow from "./UserTableRow";
import UsersPagination from "./UsersPagination";
import { FilterState } from "./UserFilters";

const headCells = [
  { id: "name", label: "USER", sortable: true },
  { id: "email", label: "EMAIL", sortable: true },
  { id: "role", label: "ROLE", sortable: true },
  { id: "status", label: "STATUS", sortable: true },
  { id: "joinedDate", label: "JOINED DATE", sortable: true },
  { id: "lastActive", label: "LAST ACTIVE", sortable: false },
  { id: "actions", label: "ACTIONS", sortable: false, align: "right" as const },
];

const TOTAL_DATABASE_USERS = 24521;
const ROWS_PER_PAGE = 7;

interface UsersTableProps {
  filters?: FilterState;
  onClearFilters?: () => void;
  onSearchChange?: (val: string) => void;
}

export default function UsersTable({
  filters,
  onClearFilters,
}: UsersTableProps = {}) {
  const [selected, setSelected] = useState<number[]>([]);
  const [orderBy, setOrderBy] = useState<keyof User>("name");
  const [order, setOrder] = useState<"asc" | "desc">("asc");
  const [page, setPage] = useState(1);
  const [toolbarMenuAnchor, setToolbarMenuAnchor] = useState<null | HTMLElement>(null);

  const isFiltered = Boolean(
    filters &&
      ((filters.search && filters.search.trim().length > 0) ||
        (filters.role && filters.role !== "All Roles") ||
        (filters.status && filters.status !== "All Status") ||
        (filters.country && filters.country !== "All Countries") ||
        filters.joinedDate)
  );

  // Filter dataset based on active filters
  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const q = filters?.search?.trim().toLowerCase();
      if (q) {
        const matchesName = user.name.toLowerCase().includes(q);
        const matchesEmail = user.email.toLowerCase().includes(q);
        const matchesRole = user.role.toLowerCase().includes(q);
        const matchesCountry = user.country.toLowerCase().includes(q);
        if (!matchesName && !matchesEmail && !matchesRole && !matchesCountry) {
          return false;
        }
      }

      if (filters?.role && filters.role !== "All Roles") {
        if (user.role.toLowerCase() !== filters.role.toLowerCase()) return false;
      }

      if (filters?.status && filters.status !== "All Status") {
        if (user.status.toLowerCase() !== filters.status.toLowerCase()) return false;
      }

      if (filters?.country && filters.country !== "All Countries") {
        if (user.country.toLowerCase() !== filters.country.toLowerCase()) return false;
      }

      return true;
    });
  }, [filters]);

  // Sort filtered users
  const sortedUsers = useMemo(() => {
    return [...filteredUsers].sort((a, b) => {
      const aVal = a[orderBy] ?? "";
      const bVal = b[orderBy] ?? "";

      if (typeof aVal === "string" && typeof bVal === "string") {
        return order === "asc"
          ? aVal.localeCompare(bVal)
          : bVal.localeCompare(aVal);
      }

      if (aVal < bVal) return order === "asc" ? -1 : 1;
      if (aVal > bVal) return order === "asc" ? 1 : -1;
      return 0;
    });
  }, [filteredUsers, orderBy, order]);

  // Total pages: if filtered, use filtered length; otherwise use simulated database total (3504 pages)
  const totalPages = isFiltered
    ? Math.max(1, Math.ceil(sortedUsers.length / ROWS_PER_PAGE))
    : Math.ceil(TOTAL_DATABASE_USERS / ROWS_PER_PAGE);

  const safePage = Math.min(page, totalPages);

  // Paginated user slice: dynamically cycles through mock users so any page has realistic data
  const paginatedUsers = useMemo(() => {
    if (sortedUsers.length === 0) return [];
    if (isFiltered) {
      const start = (safePage - 1) * ROWS_PER_PAGE;
      return sortedUsers.slice(start, start + ROWS_PER_PAGE);
    }
    const start = ((safePage - 1) * ROWS_PER_PAGE) % sortedUsers.length;
    // Circular slice if needed to always show ROWS_PER_PAGE
    const end = start + ROWS_PER_PAGE;
    if (end <= sortedUsers.length) {
      return sortedUsers.slice(start, end);
    }
    return [
      ...sortedUsers.slice(start),
      ...sortedUsers.slice(0, end - sortedUsers.length),
    ];
  }, [sortedUsers, safePage, isFiltered]);

  const handleSort = (column: string) => {
    const isAsc = orderBy === column && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(column as keyof User);
  };

  const handleSelectAllCurrent = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      const pageIds = paginatedUsers.map((u) => u.id);
      setSelected((prev) => Array.from(new Set([...prev, ...pageIds])));
    } else {
      const pageIds = new Set(paginatedUsers.map((u) => u.id));
      setSelected((prev) => prev.filter((id) => !pageIds.has(id)));
    }
  };

  const handleSelect = (id: number) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const currentPageIds = paginatedUsers.map((u) => u.id);
  const allCurrentSelected =
    currentPageIds.length > 0 &&
    currentPageIds.every((id) => selected.includes(id));
  const someCurrentSelected =
    currentPageIds.some((id) => selected.includes(id)) && !allCurrentSelected;

  return (
    <Card
      elevation={0}
      sx={{
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 2,
        overflow: "hidden",
        backgroundColor: "var(--surface)",
      }}
    >
      {/* Table Toolbar */}
      <Box
        sx={{
          px: 2.5,
          py: 1.5,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 1.5,
          borderBottom: "1px solid",
          borderColor: "divider",
          bgcolor: selected.length > 0 ? "action.selected" : "background.paper",
          transition: "background-color 0.2s ease",
        }}
      >
        {selected.length > 0 ? (
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <Typography sx={{ fontSize: 13.5, fontWeight: 600, color: "primary.main" }}>
              {selected.length} user{selected.length > 1 ? "s" : ""} selected
            </Typography>
            <Button
              size="small"
              variant="outlined"
              startIcon={<FilterListOff sx={{ fontSize: 13 }} />}
              onClick={() => setSelected([])}
              sx={{
                height: 30,
                fontSize: 11.5,
                textTransform: "none",
                borderColor: "primary.main",
                color: "primary.main",
                "&:hover": { bgcolor: "action.hover" },
              }}
            >
              Deselect
            </Button>
          </Box>
        ) : (
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <Typography sx={{ fontSize: 15, fontWeight: 700, color: "text.primary" }}>
              All Users{" "}
              <Box
                component="span"
                sx={{ color: "text.secondary", fontWeight: 500, fontSize: 14 }}
              >
                ({isFiltered ? filteredUsers.length : TOTAL_DATABASE_USERS.toLocaleString()})
              </Box>
            </Typography>
          </Box>
        )}

        {/* Toolbar Action Buttons (Matching Screenshot) */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Tooltip title="Manage columns">
            <Button
              size="small"
              variant="outlined"
              startIcon={<SettingsOutlined sx={{ fontSize: 15 }} />}
              sx={toolbarBtnSx}
            >
              Columns
            </Button>
          </Tooltip>

          <Tooltip title="Import users list">
            <Button
              size="small"
              variant="outlined"
              startIcon={<DownloadOutlined sx={{ fontSize: 15 }} />}
              sx={toolbarBtnSx}
            >
              Import
            </Button>
          </Tooltip>

          <Tooltip title="More options">
            <IconButton
              size="small"
              onClick={(e) => setToolbarMenuAnchor(e.currentTarget)}
              sx={{
                border: "1px solid var(--border)",
                borderRadius: 1.5,
                width: 34,
                height: 34,
                color: "var(--text-muted)",
                "&:hover": { bgcolor: "var(--surface-muted)", borderColor: "var(--border)" },
              }}
            >
              <MoreVert sx={{ fontSize: 18 }} />
            </IconButton>
          </Tooltip>

          <Menu
            anchorEl={toolbarMenuAnchor}
            open={Boolean(toolbarMenuAnchor)}
            onClose={() => setToolbarMenuAnchor(null)}
            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            transformOrigin={{ vertical: "top", horizontal: "right" }}
            slotProps={{
              paper: {
                sx: {
                  minWidth: 160,
                  borderRadius: 2,
                  boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                  border: "1px solid var(--border)",
                },
              },
            }}
          >
            <MenuItem
              onClick={() => setToolbarMenuAnchor(null)}
              sx={{ fontSize: 12.5 }}
            >
              Export CSV
            </MenuItem>
            <MenuItem
              onClick={() => setToolbarMenuAnchor(null)}
              sx={{ fontSize: 12.5 }}
            >
              Export Excel
            </MenuItem>
            <MenuItem
              onClick={() => setToolbarMenuAnchor(null)}
              sx={{ fontSize: 12.5 }}
            >
              Print List
            </MenuItem>
          </Menu>
        </Box>
      </Box>

      {/* Table Content */}
      <TableContainer sx={{ overflowX: "auto" }}>
        <Table
          size="small"
          sx={{
            minWidth: 860,
            "& .MuiTableCell-root": {
              borderBottom: "1px solid",
              borderColor: "divider",
              py: 1.4,
            },
          }}
        >
          <TableHead>
            <TableRow sx={{ bgcolor: (theme) => theme.palette.mode === "dark" ? "#131B2E" : "#fafbfc" }}>
              <TableCell padding="checkbox" sx={{ pl: 2 }}>
                <Checkbox
                  size="small"
                  checked={allCurrentSelected}
                  indeterminate={someCurrentSelected}
                  onChange={handleSelectAllCurrent}
                  sx={{
                    color: "text.disabled",
                    "&.Mui-checked": { color: "primary.main" },
                    "&.MuiCheckbox-indeterminate": { color: "primary.main" },
                  }}
                />
              </TableCell>

              {headCells.map((cell) => (
                <TableCell
                  key={cell.id}
                  align={cell.align || "left"}
                  sx={{
                    fontSize: 11,
                    fontWeight: 700,
                    color: "var(--text-muted)",
                    letterSpacing: "0.05em",
                    whiteSpace: "nowrap",
                    pr: cell.align === "right" ? 2 : 1,
                  }}
                >
                  {cell.sortable ? (
                    <TableSortLabel
                      active={orderBy === cell.id}
                      direction={orderBy === cell.id ? order : "asc"}
                      onClick={() => handleSort(cell.id)}
                      sx={{
                        fontSize: 11,
                        fontWeight: 700,
                        color: orderBy === cell.id
                          ? "primary.main"
                          : "text.secondary",
                        letterSpacing: "0.05em",
                        "& .MuiTableSortLabel-icon": {
                          fontSize: 14,
                          opacity: orderBy === cell.id ? 1 : 0.35,
                          color: orderBy === cell.id
                            ? "primary.main"
                            : "text.disabled",
                        },
                        "&.Mui-active": { color: "primary.main" },
                      }}
                    >
                      {cell.label}
                    </TableSortLabel>
                  ) : (
                    cell.label
                  )}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {paginatedUsers.length > 0 ? (
              paginatedUsers.map((user) => (
                <UserTableRow
                  key={user.id}
                  user={user}
                  selected={selected.includes(user.id)}
                  onSelect={() => handleSelect(user.id)}
                />
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={8} sx={{ py: 6, textAlign: "center" }}>
                  <Typography sx={{ fontSize: 14, fontWeight: 600, color: "var(--text-secondary)" }}>
                    No users found matching your filters.
                  </Typography>
                  <Typography sx={{ fontSize: 12, color: "var(--text-muted)", mt: 0.5 }}>
                    Try adjusting your search query or clear the filters.
                  </Typography>
                  {onClearFilters && (
                    <Button
                      size="small"
                      variant="outlined"
                      onClick={onClearFilters}
                      sx={{
                        mt: 1.5,
                        textTransform: "none",
                        fontSize: 12,
                        borderColor: "primary.main",
                        color: "primary.main",
                      }}
                    >
                      Clear Filters
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Table Footer with Working Pagination */}
      <Box
        sx={{
          px: 2.5,
          py: 1.5,
          borderTop: "1px solid",
          borderColor: "divider",
          bgcolor: (theme) => theme.palette.mode === "dark" ? "#131B2E" : "#fafbfc",
        }}
      >
        <UsersPagination
          page={safePage}
          totalPages={totalPages}
          onPageChange={(newPage) => setPage(newPage)}
          rowsPerPage={ROWS_PER_PAGE}
          totalCount={isFiltered ? filteredUsers.length : TOTAL_DATABASE_USERS}
          displayTotal={TOTAL_DATABASE_USERS}
        />
      </Box>
    </Card>
  );
}

const toolbarBtnSx = {
  height: 34,
  textTransform: "none",
  fontSize: 12.5,
  fontWeight: 500,
  borderColor: "divider",
  color: "text.secondary",
  borderRadius: 1.5,
  px: 1.5,
  "&:hover": { borderColor: "primary.main", color: "primary.main", bgcolor: "action.hover" },
};
