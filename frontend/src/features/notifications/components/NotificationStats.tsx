"use client";

import { Box } from "@mui/material";

import NotificationsNoneOutlinedIcon from "@mui/icons-material/NotificationsNoneOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import ShareOutlinedIcon from "@mui/icons-material/ShareOutlined";
import SmsOutlinedIcon from "@mui/icons-material/SmsOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import StatCard from "@/components/ui/StatCard";
import type { SvgIconComponent } from "@mui/icons-material";

import { NotificationStat } from "@/data/notifications";

interface Props {
  stats: NotificationStat[];
  unreadCount: number;
}

const icons: Record<string, SvgIconComponent> = {
  notifications: NotificationsNoneOutlinedIcon,
  email: EmailOutlinedIcon,
  share: ShareOutlinedIcon,
  sms: SmsOutlinedIcon,
  visibility: VisibilityOutlinedIcon,
};

const iconStyles: Record<string, { color: string; background: string }> = {
  notifications: {
    color: "#5B21FF",
    background: "#F3EEFF",
  },
  email: {
    color: "#16A34A",
    background: "#ECFDF3",
  },
  share: {
    color: "#315BFF",
    background: "#EEF2FF",
  },
  sms: {
    color: "#F97316",
    background: "#FFF7ED",
  },
  visibility: {
    color: "#EC4899",
    background: "#FDF2F8",
  },
};

export default function NotificationStats({
  stats,
  unreadCount,
}: Props) {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(2, minmax(0, 1fr))",
          md: "repeat(3, minmax(0, 1fr))",
          lg: "repeat(5, minmax(0, 1fr))",
        },
        gap: 1.5,
        width: "100%",
        mb: 2,
      }}
    >
      {stats.map((stat) => {
        const Icon =
          icons[stat.icon as keyof typeof icons];

        const style = iconStyles[stat.icon];

        return (
          <Box
            key={stat.title}
            sx={{ minWidth: 0 }}
          >
            <StatCard
              title={stat.title}
              value={
                stat.title === "Unread Notifications"
                  ? String(unreadCount)
                  : stat.value
              }
              change={stat.change ?? "View unread"}
              comparison={stat.change ? "vs last month" : ""}
              positive={stat.changeType !== "negative"}
              showChangeIndicator={Boolean(stat.change)}
              wrapTitle
              icon={<Icon sx={{ fontSize: 22, color: style.color }} />}
              iconBackground={style.background}
            />
          </Box>
        );
      })}
    </Box>
  );
}