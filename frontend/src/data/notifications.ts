export type NotificationType =
  | "System Alert"
  | "Order"
  | "User"
  | "Report"
  | "Support"
  | "Product";

export type NotificationPriority = "High" | "Medium" | "Low";

export type NotificationStatus = "Unread" | "Read";

export interface NotificationItem {
  id: number;
  title: string;
  description: string;
  type: NotificationType;
  priority: NotificationPriority;
  recipient: string;
  time: string;
  status: NotificationStatus;
  icon: string;
}

export interface NotificationStat {
  title: string;
  value: string;
  change?: string;
  changeType?: "positive" | "negative";
  icon: string;
}

export const data = {
  stats: [
    {
      title: "Total Notifications",
      value: "1,245",
      change: "18.6%",
      changeType: "positive",
      icon: "notifications",
    },
    {
      title: "Email Notifications",
      value: "624",
      change: "15.2%",
      changeType: "positive",
      icon: "email",
    },
    {
      title: "Push Notifications",
      value: "486",
      change: "21.7%",
      changeType: "positive",
      icon: "share",
    },
    {
      title: "SMS Notifications",
      value: "135",
      change: "4.8%",
      changeType: "negative",
      icon: "sms",
    },
    {
      title: "Unread Notifications",
      value: "3",
      icon: "visibility",
    },
  ] satisfies NotificationStat[],

  notifications: [
    {
      id: 1,
      title: "Revenue Target Achieved 🎉",
      description:
        "Congratulations! You’ve achieved 100% of your monthly revenue target.",
      type: "System Alert",
      priority: "High",
      recipient: "All Admins",
      time: "2 min ago",
      status: "Unread",
      icon: "trending",
    },
    {
      id: 2,
      title: "New Order Received",
      description:
        "Order #ORD-1024 has been placed by Jane Cooper.",
      type: "Order",
      priority: "Medium",
      recipient: "Sales Team",
      time: "15 min ago",
      status: "Unread",
      icon: "cart",
    },
    {
      id: 3,
      title: "New User Registered",
      description:
        "Devon Lane has created a new account.",
      type: "User",
      priority: "Low",
      recipient: "All Admins",
      time: "1 hour ago",
      status: "Unread",
      icon: "user",
    },
    {
      id: 4,
      title: "Weekly Report Generated",
      description:
        "Weekly Sales Summary report is ready to download.",
      type: "Report",
      priority: "Medium",
      recipient: "John Doe",
      time: "2 hours ago",
      status: "Read",
      icon: "report",
    },
    {
      id: 5,
      title: "Server CPU Usage High",
      description:
        "Server CPU usage is above 80% on Production server.",
      type: "System Alert",
      priority: "High",
      recipient: "DevOps Team",
      time: "3 hours ago",
      status: "Read",
      icon: "warning",
    },
    {
      id: 6,
      title: "New Message from Support",
      description:
        "You have a new message from Robert Fox.",
      type: "Support",
      priority: "Low",
      recipient: "John Doe",
      time: "5 hours ago",
      status: "Read",
      icon: "email",
    },
    {
      id: 7,
      title: "Product Back in Stock",
      description:
        "Smart Watch (SKU: SW-2002) is back in stock.",
      type: "Product",
      priority: "Medium",
      recipient: "Inventory Team",
      time: "Yesterday",
      status: "Read",
      icon: "tag",
    },
    {
      id: 8,
      title: "Payment Successfully Received",
      description:
        "Payment for order #ORD-1019 has been received.",
      type: "Order",
      priority: "Low",
      recipient: "Finance Team",
      time: "Yesterday",
      status: "Read",
      icon: "cart",
    },
    {
      id: 9,
      title: "Database Backup Completed",
      description:
        "Daily production database backup completed successfully.",
      type: "System Alert",
      priority: "Low",
      recipient: "DevOps Team",
      time: "Yesterday",
      status: "Read",
      icon: "report",
    },
    {
      id: 10,
      title: "New Support Ticket",
      description:
        "A new support ticket has been created by Kristin Watson.",
      type: "Support",
      priority: "Medium",
      recipient: "Support Team",
      time: "2 days ago",
      status: "Read",
      icon: "email",
    },
  ] satisfies NotificationItem[],

  recentActivity: [
    {
      id: 1,
      text: "System backup completed successfully",
      time: "10 min ago",
      type: "success",
    },
    {
      id: 2,
      text: "New user signup: Kristin Watson",
      time: "45 min ago",
      type: "info",
    },
    {
      id: 3,
      text: "Weekly sales report generated",
      time: "1 hour ago",
      type: "info",
    },
    {
      id: 4,
      text: "Server health check completed",
      time: "2 hours ago",
      type: "success",
    },
  ],

  filters: {
    types: [
      "All Types",
      "System Alert",
      "Order",
      "User",
      "Report",
      "Support",
      "Product",
    ],
    priorities: [
      "All Priorities",
      "High",
      "Medium",
      "Low",
    ],
    statuses: [
      "All Status",
      "Unread",
      "Read",
    ],
    recipients: [
      "All Recipients",
      "All Admins",
      "Sales Team",
      "DevOps Team",
      "Support Team",
      "Inventory Team",
      "Finance Team",
      "John Doe",
    ],
  },
};