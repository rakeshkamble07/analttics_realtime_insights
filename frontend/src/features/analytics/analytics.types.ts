export interface AnalyticsStat {
  title: string;
  value: string;
  change: string;
  changeType: "positive" | "negative";
}

export interface RevenueData {
  day: string;
  revenue: number;
}

export interface UserGrowthData {
  day: string;
  users: number;
}

export interface TrafficSource {
  name: string;
  value: number;
}

export interface TopPage {
  page: string;
  views: number;
  sessions: number;
}

export interface DeviceData {
  name: string;
  value: number;
}

export interface TopProduct {
  product: string;
  sales: number;
  revenue: string;
  change: string;
  changeType: "positive" | "negative";
}
