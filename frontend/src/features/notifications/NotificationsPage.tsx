"use client";

import { useMemo, useState } from "react";
import { Box } from "@mui/material";

import { data } from "@/data/notifications";

import NotificationHeader from "./components/NotificationHeader";
import NotificationStats from "./components/NotificationStats";
import NotificationList from "./components/NotificationList";
import NotificationFilters from "./components/NotificationFilters";
import RecentActivity from "./components/RecentActivity";

export default function NotificationsPage() {
  const [tab, setTab] = useState("All");
  const [filtersOpen, setFiltersOpen] = useState(true);

  const [type, setType] = useState("All Types");
  const [priority, setPriority] = useState("All Priorities");
  const [status, setStatus] = useState("All Status");
  const [recipient, setRecipient] = useState("All Recipients");

  const [notifications, setNotifications] = useState(
    data.notifications
  );

  const unreadCount = notifications.filter(
    (item) => item.status === "Unread"
  ).length;

  const filteredNotifications = useMemo(() => {
    return notifications.filter((notification) => {
      const typeMatch =
        type === "All Types" || notification.type === type;

      const priorityMatch =
        priority === "All Priorities" ||
        notification.priority === priority;

      const statusMatch =
        status === "All Status" ||
        notification.status === status;

      const recipientMatch =
        recipient === "All Recipients" ||
        notification.recipient === recipient;

      let tabMatch = true;

      switch (tab) {
        case "Unread":
          tabMatch = notification.status === "Unread";
          break;

        case "System Alerts":
          tabMatch = notification.type === "System Alert";
          break;

        case "Email":
          tabMatch = notification.icon === "email";
          break;

        case "Push":
          tabMatch = notification.icon === "notifications";
          break;

        case "SMS":
          tabMatch = notification.icon === "sms";
          break;

        default:
          tabMatch = true;
      }

      return (
        typeMatch &&
        priorityMatch &&
        statusMatch &&
        recipientMatch &&
        tabMatch
      );
    });
  }, [
    notifications,
    type,
    priority,
    status,
    recipient,
    tab,
  ]);

  const handleMarkAllRead = () => {
    setNotifications((current) =>
      current.map((item) => ({
        ...item,
        status: "Read",
      }))
    );
  };

  const handleToggleRead = (id: number) => {
    setNotifications((current) =>
      current.map((item) =>
        item.id === id
          ? {
              ...item,
              status:
                item.status === "Unread"
                  ? "Read"
                  : "Unread",
            }
          : item
      )
    );
  };

  const handleClearFilters = () => {
    setType("All Types");
    setPriority("All Priorities");
    setStatus("All Status");
    setRecipient("All Recipients");
    setTab("All");
  };

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: 1600,
        mx: "auto",
      }}
    >
      {/* HEADER */}
      <NotificationHeader
        filtersOpen={filtersOpen}
        onToggleFilters={() => setFiltersOpen((open) => !open)}
        onMarkAllRead={handleMarkAllRead}
      />

      {/* STATS */}
      <NotificationStats
        stats={data.stats}
        unreadCount={unreadCount}
      />

      {/* MAIN CONTENT */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "minmax(0, 1fr)",
            lg: filtersOpen ? "280px minmax(0, 1fr)" : "minmax(0, 1fr)",
          },
          gap: 2,
          alignItems: "start",
        }}
      >
        {filtersOpen && (
          <Box sx={{ minWidth: 0, display: "grid", gap: 2 }}>
            <NotificationFilters
              type={type}
              priority={priority}
              status={status}
              recipient={recipient}
              setType={setType}
              setPriority={setPriority}
              setStatus={setStatus}
              setRecipient={setRecipient}
              onClear={handleClearFilters}
            />
            <RecentActivity activities={data.recentActivity} />
          </Box>
        )}

        <Box sx={{ minWidth: 0 }}>
          <NotificationList
            notifications={filteredNotifications}
            tab={tab}
            unreadCount={unreadCount}
            onTabChange={setTab}
            onToggleRead={handleToggleRead}
          />
        </Box>
      </Box>
    </Box>
  );
}