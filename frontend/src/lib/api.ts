import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { Order, OrderPayload, OrderStatus, PaymentMethod } from "@/features/orders/order.types";
import { Product, ProductPayload } from "@/features/products/product.types";

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ?? "http://localhost:8000";

export interface AuthenticatedUser {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string | null;
  created_at: string;
}

export interface RegisterPayload {
  first_name: string;
  last_name: string;
  email: string;
  phone: string | null;
  password: string;
  agree_terms: true;
}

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

export function getApiErrorMessage(error: unknown, fallback: string): string {
  if (typeof error === "object" && error !== null && "data" in error) {
    const data = error.data;
    if (typeof data === "object" && data !== null && "detail" in data) {
      const detail = data.detail;
      if (typeof detail === "string") return detail;
      if (Array.isArray(detail)) {
        const messages = detail
          .map((item) =>
            typeof item === "object" && item !== null && "msg" in item
              ? String(item.msg)
              : "",
          )
          .filter(Boolean);
        if (messages.length) return messages.join(" ");
      }
    }
  }
  if (typeof error === "object" && error !== null && "error" in error) {
    const message = error.error;
    if (typeof message === "string" && message) return message;
  }
  return fallback;
}

function parseOrder(value: ApiOrder): Order {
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

function serializeOrder(payload: Partial<OrderPayload>) {
  const result: Record<string, string | number> = {};
  if (payload.customer !== undefined) result.customer = payload.customer;
  if (payload.product !== undefined) result.product = payload.product;
  if (payload.amount !== undefined) result.amount = payload.amount.toFixed(2);
  if (payload.status !== undefined) result.status = payload.status;
  if (payload.paymentMethod !== undefined) {
    result.payment_method = payload.paymentMethod;
  }
  return result;
}

export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: `${API_BASE_URL}/api/v1`,
    credentials: "include",
    prepareHeaders: (headers) => {
      headers.set("Accept", "application/json");
      return headers;
    },
  }),
  tagTypes: ["Auth", "Orders", "Products"],
  endpoints: (builder) => ({
    login: builder.mutation<void, { email: string; password: string }>({
      query: (body) => ({ url: "/auth/login", method: "POST", body }),
      invalidatesTags: ["Auth"],
    }),
    register: builder.mutation<void, RegisterPayload>({
      query: (body) => ({ url: "/auth/register", method: "POST", body }),
      invalidatesTags: ["Auth"],
    }),
    logout: builder.mutation<void, void>({
      query: () => ({ url: "/auth/logout", method: "POST" }),
      invalidatesTags: ["Auth", "Orders", "Products"],
    }),
    getCurrentUser: builder.query<AuthenticatedUser, void>({
      query: () => "/auth/me",
      providesTags: ["Auth"],
    }),
    listOrders: builder.query<Order[], void>({
      query: () => "/orders?limit=100",
      transformResponse: (response: ApiOrder[]) => response.map(parseOrder),
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: "Orders" as const, id })),
              { type: "Orders" as const, id: "LIST" },
            ]
          : [{ type: "Orders" as const, id: "LIST" }],
    }),
    getOrder: builder.query<Order, string>({
      query: (orderId) => `/orders/${encodeURIComponent(orderId)}`,
      transformResponse: (response: ApiOrder) => parseOrder(response),
      providesTags: (_result, _error, id) => [{ type: "Orders", id }],
    }),
    createOrder: builder.mutation<Order, OrderPayload>({
      query: (body) => ({
        url: "/orders",
        method: "POST",
        body: serializeOrder(body),
      }),
      transformResponse: (response: ApiOrder) => parseOrder(response),
      invalidatesTags: [{ type: "Orders", id: "LIST" }],
    }),
    updateOrder: builder.mutation<
      Order,
      { orderId: string; payload: Partial<OrderPayload> }
    >({
      query: ({ orderId, payload }) => ({
        url: `/orders/${encodeURIComponent(orderId)}`,
        method: "PATCH",
        body: serializeOrder(payload),
      }),
      transformResponse: (response: ApiOrder) => parseOrder(response),
      invalidatesTags: (_result, _error, { orderId }) => [
        { type: "Orders", id: "LIST" },
        { type: "Orders", id: orderId },
      ],
    }),
    deleteOrder: builder.mutation<void, string>({
      query: (orderId) => ({
        url: `/orders/${encodeURIComponent(orderId)}`,
        method: "DELETE",
      }),
      invalidatesTags: (_result, _error, orderId) => [
        { type: "Orders", id: "LIST" },
        { type: "Orders", id: orderId },
      ],
    }),
    listProducts: builder.query<Product[], void>({
      query: () => "/products?limit=100",
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: "Products" as const, id })),
              { type: "Products" as const, id: "LIST" },
            ]
          : [{ type: "Products" as const, id: "LIST" }],
    }),
    getProduct: builder.query<Product, string>({
      query: (productId) => `/products/${encodeURIComponent(productId)}`,
      providesTags: (_result, _error, id) => [{ type: "Products", id }],
    }),
    createProduct: builder.mutation<Product, ProductPayload>({
      query: (body) => ({ url: "/products", method: "POST", body }),
      invalidatesTags: [{ type: "Products", id: "LIST" }],
    }),
    updateProduct: builder.mutation<
      Product,
      { productId: string; payload: ProductPayload }
    >({
      query: ({ productId, payload }) => ({
        url: `/products/${encodeURIComponent(productId)}`,
        method: "PUT",
        body: payload,
      }),
      invalidatesTags: (_result, _error, { productId }) => [
        { type: "Products", id: "LIST" },
        { type: "Products", id: productId },
      ],
    }),
    deleteProduct: builder.mutation<void, string>({
      query: (productId) => ({
        url: `/products/${encodeURIComponent(productId)}`,
        method: "DELETE",
      }),
      invalidatesTags: (_result, _error, productId) => [
        { type: "Products", id: "LIST" },
        { type: "Products", id: productId },
      ],
    }),
  }),
});

export const {
  useLoginMutation,
  useRegisterMutation,
  useLogoutMutation,
  useGetCurrentUserQuery,
  useListOrdersQuery,
  useGetOrderQuery,
  useLazyGetOrderQuery,
  useCreateOrderMutation,
  useUpdateOrderMutation,
  useDeleteOrderMutation,
  useListProductsQuery,
  useGetProductQuery,
  useLazyGetProductQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
} = api;
