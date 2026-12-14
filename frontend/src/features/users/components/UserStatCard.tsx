"use client";

import { Box, Card, Typography } from "@mui/material";

import {
  GroupsOutlined,
  PersonOutlined,
  PersonAddOutlined,
  ReplayOutlined,
  PersonOffOutlined,
  ShieldOutlined,
  TrendingUp,
  TrendingDown,
} from "@mui/icons-material";

import { UserStat } from "@/types/user";

interface Props {
  stat: UserStat;
}

const iconMap = {
  users: GroupsOutlined,
  active: PersonOutlined,
  new: PersonAddOutlined,
  returning: ReplayOutlined,
  inactive: PersonOffOutlined,
  banned: ShieldOutlined,
};

export default function UserStatCard({ stat }: Props) {
  const Icon = iconMap[stat.icon as keyof typeof iconMap];

  const isPositive = stat.trend === "up";

  return (
    <Card
      elevation={0}
      sx={{
        height: 112,
        p: 1.8,
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 2,
        boxShadow: (theme) => theme.palette.mode === "dark" ? "none" : "0 1px 2px rgba(15,23,42,0.02)",
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1.3,
        }}
      >
        <Box
          sx={{
            width: 42,
            height: 42,
            borderRadius: 1.5,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            bgcolor: (theme) => theme.palette.mode === "dark" ? "rgba(99, 102, 241, 0.15)" : "#eef2ff",
            color: (theme) => theme.palette.mode === "dark" ? "#818cf8" : "#4f46e5",
          }}
        >
          <Icon sx={{ fontSize: 24 }} />
        </Box>

        <Box>
          <Typography
            sx={{
              fontSize: 12,
              color: "text.secondary",
              mb: 0.3,
            }}
          >
            {stat.title}
          </Typography>

          <Typography
            sx={{
              fontSize: 22,
              lineHeight: 1,
              fontWeight: 700,
              color: "text.primary",
            }}
          >
            {stat.value}
          </Typography>
        </Box>
      </Box>

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          mt: 1.2,
          gap: 0.4,
        }}
      >
        {isPositive ? (
          <TrendingUp
            sx={{
              fontSize: 13,
              color: "#16a34a",
            }}
          />
        ) : (
          <TrendingDown
            sx={{
              fontSize: 13,
              color: "#dc2626",
            }}
          />
        )}

        <Typography
          sx={{
            fontSize: 10.5,
            fontWeight: 600,
            color: isPositive ? "#16a34a" : "#dc2626",
          }}
        >
          {stat.percentage}
        </Typography>

        <Typography
          sx={{
            fontSize: 10.5,
            color: "text.secondary",
            ml: 0.3,
          }}
        >
          vs last week
        </Typography>
      </Box>
    </Card>
  );
}
