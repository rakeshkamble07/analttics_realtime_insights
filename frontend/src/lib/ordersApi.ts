import { API_BASE_URL } from "./authApi";
import {
  Order,
  OrderPayload,
  OrderStatus,
  PaymentMethod,
} from "@/features/orders/order.types";

interface ApiOrder {
  id: string;
  order_number: string;
  customer: string;
  product: string;
  amount: string | number;
  status: OrderStatus;
  payment_method: PaymentMethod;
  created_at: string;
}

export class OrderApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = "OrderApiError";
  }
}

function getErrorMessage(result: unknown): string {
  const detail =
    typeof result === "object" && result !== null && "detail" in result
      ? result.detail
      : undefined;
  const message = Array.isArray(detail)
    ? detail
        .map((item) =>
          typeof item === "object" &&
          item !== null &&
          "msg" in item &&
          typeof item.msg === "string"
            ? item.msg
            : "",
        )
        .filter(Boolean)
        .join(" ")
    : typeof detail === "string"
      ? detail
      : "";
  return message || "The order request failed. Please try again.";
}

async function request(
  path: string,
  init: RequestInit = {},
): Promise<unknown> {
  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}/api/v1${path}`, {
      ...init,
      credentials: "include",
      headers: {
        Accept: "application/json",
        ...(init.body ? { "Content-Type": "application/json" } : {}),
        ...init.headers,
      },
    });
  } catch {
    throw new OrderApiError(
      "Cannot reach the API. Check that the backend is running.",
      0,
    );
  }

  if (response.status === 204) return null;

  let result: unknown;
  try {
    result = await response.json();
  } catch {
    throw new Error("The order API returned an invalid response.");
  }
  if (!response.ok) {
    throw new OrderApiError(getErrorMessage(result), response.status);
  }
  return result;
}

function isApiOrder(value: unknown): value is ApiOrder {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    typeof value.id === "string" &&
    "order_number" in value &&
    typeof value.order_number === "string" &&
    "customer" in value &&
    typeof value.customer === "string" &&
    "product" in value &&
    typeof value.product === "string" &&
    "amount" in value &&
    (typeof value.amount === "string" || typeof value.amount === "number") &&
    "status" in value &&
    (value.status === "Completed" ||
      value.status === "Processing" ||
      value.status === "Cancelled" ||
      value.status === "Refunded") &&
    "payment_method" in value &&
    (value.payment_method === "Credit Card" ||
      value.payment_method === "UPI" ||
      value.payment_method === "Net Banking" ||
      value.payment_method === "Wallet") &&
    "created_at" in value &&
    typeof value.created_at === "string"
  );
}

function parseOrder(value: unknown): Order {
  if (!isApiOrder(value)) {
    throw new Error("The order API returned an invalid order.");
  }
  return {
    id: value.id,
    orderNumber: value.order_number,
    customer: value.customer,
    product: value.product,
    amount: Number(value.amount),
    status: value.status,
    paymentMethod: value.payment_method,
    createdAt: value.created_at,
    date: new Intl.DateTimeFormat("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(value.created_at)),
  };
}

function serializeOrder(payload: OrderPayload) {
  return {
    customer: payload.customer,
    product: payload.product,
    amount: payload.amount.toFixed(2),
    status: payload.status,
    payment_method: payload.paymentMethod,
  };
}

export async function listOrders(): Promise<Order[]> {
  const result = await request("/orders?limit=100");
  if (!Array.isArray(result)) {
    throw new Error("The order API returned an invalid order list.");
  }
  return result.map(parseOrder);
}

export async function getOrder(orderId: string): Promise<Order> {
  return parseOrder(await request(`/orders/${encodeURIComponent(orderId)}`));
}

export async function createOrder(payload: OrderPayload): Promise<Order> {
  return parseOrder(
    await request("/orders", {
      method: "POST",
      body: JSON.stringify(serializeOrder(payload)),
    }),
  );
}

export async function updateOrder(
  orderId: string,
  payload: Partial<OrderPayload>,
): Promise<Order> {
  const serialized: Record<string, string | number> = {};
  if (payload.customer !== undefined) serialized.customer = payload.customer;
  if (payload.product !== undefined) serialized.product = payload.product;
  if (payload.amount !== undefined) serialized.amount = payload.amount.toFixed(2);
  if (payload.status !== undefined) serialized.status = payload.status;
  if (payload.paymentMethod !== undefined) {
    serialized.payment_method = payload.paymentMethod;
  }
  return parseOrder(
    await request(`/orders/${encodeURIComponent(orderId)}`, {
      method: "PATCH",
      body: JSON.stringify(serialized),
    }),
  );
}

export async function deleteOrder(orderId: string): Promise<void> {
  await request(`/orders/${encodeURIComponent(orderId)}`, {
    method: "DELETE",
  });
}
