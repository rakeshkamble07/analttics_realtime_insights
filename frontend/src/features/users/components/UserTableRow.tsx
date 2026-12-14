"use client";

import { useState } from "react";
import {
  Avatar,
  Box,
  Checkbox,
  IconButton,
  Menu,
  MenuItem,
  TableCell,
  TableRow,
  Tooltip,
  Typography,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";

import {
  DeleteOutlined,
  EditOutlined,
  MoreVert,
  PersonOutlined,
  ShieldOutlined,
} from "@mui/icons-material";
import { User } from "@/types/user";

interface Props {
  user: User;
  selected?: boolean;
  onSelect?: () => void;
}

const roleStyles: Record<
  User["role"],
  { bg: string; color: string; dot: string; border: string; darkBg: string; darkColor: string; darkBorder: string }
> = {
  Admin: { bg: "#EDE9FE", color: "#5B21B6", dot: "#8B5CF6", border: "#DDD6FE", darkBg: "rgba(139, 92, 246, 0.15)", darkColor: "#C4B5FD", darkBorder: "rgba(139, 92, 246, 0.3)" },
  Manager: { bg: "#DBEAFE", color: "#1D4ED8", dot: "#3B82F6", border: "#BFDBFE", darkBg: "rgba(59, 130, 246, 0.15)", darkColor: "#93C5FD", darkBorder: "rgba(59, 130, 246, 0.3)" },
  Editor: { bg: "#DCFCE7", color: "#15803D", dot: "#22C55E", border: "#BBF7D0", darkBg: "rgba(34, 197, 94, 0.15)", darkColor: "#86EFAC", darkBorder: "rgba(34, 197, 94, 0.3)" },
  Viewer: { bg: "#FEF3C7", color: "#92400E", dot: "#F59E0B", border: "#FDE68A", darkBg: "rgba(245, 158, 11, 0.15)", darkColor: "#FDE047", darkBorder: "rgba(245, 158, 11, 0.3)" },
  Customer: { bg: "#FCE7F3", color: "#9D174D", dot: "#EC4899", border: "#FBCFE8", darkBg: "rgba(236, 72, 153, 0.15)", darkColor: "#F9A8D4", darkBorder: "rgba(236, 72, 153, 0.3)" },
};

const statusStyles: Record<
  string,
  { bg: string; color: string; dot: string; border: string; darkBg: string; darkColor: string; darkBorder: string }
> = {
  Active: { bg: "#DCFCE7", color: "#15803D", dot: "#22C55E", border: "#BBF7D0", darkBg: "rgba(34, 197, 94, 0.15)", darkColor: "#86EFAC", darkBorder: "rgba(34, 197, 94, 0.3)" },
  Inactive: { bg: "#F1F5F9", color: "var(--text-secondary)", dot: "#94A3B8", border: "#E2E8F0", darkBg: "rgba(148, 163, 184, 0.15)", darkColor: "#CBD5E1", darkBorder: "rgba(148, 163, 184, 0.3)" },
  Banned: { bg: "#FEE2E2", color: "#B91C1C", dot: "#EF4444", border: "#FECACA", darkBg: "rgba(239, 68, 68, 0.15)", darkColor: "#FCA5A5", darkBorder: "rgba(239, 68, 68, 0.3)" },
};

export default function UserTableRow({ user, selected = false, onSelect }: Props) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const role = roleStyles[user.role] || roleStyles.Customer;
  const status = statusStyles[user.status] ?? statusStyles.Inactive;

  const handleOpenMenu = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setAnchorEl(e.currentTarget);
  };

  const handleCloseMenu = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setAnchorEl(null);
  };

  return (
    <TableRow
      hover
      selected={selected}
      onClick={onSelect}
      sx={{
        cursor: "pointer",
        transition: "background-color 0.15s ease",
        "&.Mui-selected": {
          bgcolor: isDark ? "#1E1B4B !important" : "#F5F3FF !important",
        },
        "&.Mui-selected:hover": {
          bgcolor: isDark ? "#2E2868 !important" : "#EDE9FE !important",
        },
        "&:hover": {
          bgcolor: isDark ? "#131B2E" : "#F8FAFC",
        },
        "& td": {
          borderBottom: "1px solid",
          borderColor: "divider",
          py: 1.3,
        },
      }}
    >
      {/* Checkbox */}
      <TableCell padding="checkbox" sx={{ pl: 2 }}>
        <Checkbox
          size="small"
          checked={selected}
          onChange={onSelect}
          onClick={(e) => e.stopPropagation()}
          sx={{
            color: "text.disabled",
            "&.Mui-checked": { color: "primary.main" },
          }}
        />
      </TableCell>

      {/* User */}
      <TableCell>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.4 }}>
          <Avatar
            src={user.avatar}
            alt={user.name}
            sx={{
              width: 34,
              height: 34,
              border: "1.5px solid",
              borderColor: "divider",
              fontSize: 13,
              fontWeight: 600,
            }}
          />
          <Typography
            sx={{ fontSize: 13.5, fontWeight: 600, color: "text.primary" }}
          >
            {user.name}
          </Typography>
        </Box>
      </TableCell>

      {/* Email */}
      <TableCell>
        <Typography sx={{ fontSize: 13, color: "text.secondary" }}>
          {user.email}
        </Typography>
      </TableCell>

      {/* Role */}
      <TableCell>
        <Box
          sx={{
            display: "inline-flex",
            alignItems: "center",
            gap: 0.6,
            px: 1.2,
            py: 0.4,
            borderRadius: 4,
            bgcolor: isDark ? role.darkBg : role.bg,
            color: isDark ? role.darkColor : role.color,
            border: `1px solid ${isDark ? role.darkBorder : role.border}`,
          }}
        >
          <Box
            sx={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              bgcolor: role.dot,
            }}
          />
          <Typography sx={{ fontSize: 11.5, fontWeight: 600, color: "inherit", lineHeight: 1 }}>
            {user.role}
          </Typography>
        </Box>
      </TableCell>

      {/* Status */}
      <TableCell>
        <Box
          sx={{
            display: "inline-flex",
            alignItems: "center",
            gap: 0.6,
            px: 1.2,
            py: 0.4,
            borderRadius: 4,
            bgcolor: isDark ? status.darkBg : status.bg,
            color: isDark ? status.darkColor : status.color,
            border: `1px solid ${isDark ? status.darkBorder : status.border}`,
          }}
        >
          <Box
            sx={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              bgcolor: status.dot,
            }}
          />
          <Typography sx={{ fontSize: 11.5, fontWeight: 600, color: "inherit", lineHeight: 1 }}>
            {user.status}
          </Typography>
        </Box>
      </TableCell>

      {/* Joined Date */}
      <TableCell>
        <Typography sx={{ fontSize: 13, color: "text.secondary" }}>
          {user.joinedDate}
        </Typography>
      </TableCell>

      {/* Last Active */}
      <TableCell>
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.8 }}>
          <Box
            sx={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              bgcolor: status.dot,
              flexShrink: 0,
            }}
          />
          <Typography sx={{ fontSize: 12.5, color: "text.secondary" }}>
            {user.lastActive}
          </Typography>
        </Box>
      </TableCell>

      {/* Actions */}
      <TableCell align="right" sx={{ pr: 2 }}>
        <Tooltip title="Actions">
          <IconButton
            size="small"
            onClick={handleOpenMenu}
            sx={{
              color: "text.secondary",
              borderRadius: 1.2,
              "&:hover": { bgcolor: "action.hover", color: "primary.main" },
            }}
          >
            <MoreVert sx={{ fontSize: 18 }} />
          </IconButton>
        </Tooltip>

        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={() => handleCloseMenu()}
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
          transformOrigin={{ vertical: "top", horizontal: "right" }}
          slotProps={{
            paper: {
              sx: {
                minWidth: 160,
                borderRadius: 2,
                boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                border: "1px solid var(--border)",
                py: 0.5,
              },
            },
          }}
        >
          <MenuItem
            onClick={(e) => handleCloseMenu(e)}
            sx={{ fontSize: 12.5, gap: 1, color: "var(--text-secondary)" }}
          >
            <PersonOutlined sx={{ fontSize: 16, color: "var(--text-muted)" }} />
            View Profile
          </MenuItem>
          <MenuItem
            onClick={(e) => handleCloseMenu(e)}
            sx={{ fontSize: 12.5, gap: 1, color: "var(--text-secondary)" }}
          >
            <EditOutlined sx={{ fontSize: 16, color: "var(--text-muted)" }} />
            Edit User
          </MenuItem>
          <MenuItem
            onClick={(e) => handleCloseMenu(e)}
            sx={{ fontSize: 12.5, gap: 1, color: "var(--text-secondary)" }}
          >
            <ShieldOutlined sx={{ fontSize: 16, color: "var(--text-muted)" }} />
            Change Role
          </MenuItem>
          <MenuItem
            onClick={(e) => handleCloseMenu(e)}
            sx={{ fontSize: 12.5, gap: 1, color: "#EF4444" }}
          >
            <DeleteOutlined sx={{ fontSize: 16, color: "#EF4444" }} />
            Delete User
          </MenuItem>
        </Menu>
      </TableCell>
    </TableRow>
  );
}
