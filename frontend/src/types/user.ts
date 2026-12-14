export type UserRole =
  | "Admin"
  | "Manager"
  | "Editor"
  | "Viewer"
  | "Customer";

export type UserStatus = "Active" | "Inactive" | "Banned";

export interface User {
  id: number;
  name: string;
  email: string;
  avatar: string;
  role: UserRole;
  status: UserStatus;
  joinedDate: string;
  lastActive: string;
  country: string;
}

export interface UserStat {
  title: string;
  value: string;
  percentage: string;
  trend: "up" | "down";
  icon: string;
}