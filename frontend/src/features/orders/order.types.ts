export type OrderStatus = "Completed" | "Processing" | "Cancelled" | "Refunded";

export type PaymentMethod = "Credit Card" | "UPI" | "Net Banking" | "Wallet";

export interface Order {
  id: string;
  orderNumber?: string;
  customer: string;
  avatar?: string;
  date: string;
  createdAt?: string;
  product: string;
  amount: number;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
}

export type OrderPayload = Pick<
  Order,
  "customer" | "product" | "amount" | "status" | "paymentMethod"
>;

export interface OrderStat {
  title: string;
  value: string;
  change: string;
  changeType: "positive" | "negative";
  icon: string;
}

export interface OrderFilterState {
  search: string;
  status: string;
  paymentMethod: string;
  amountRange: string;
  dateRange: string;
}

