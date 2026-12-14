import { API_BASE_URL } from "./authApi";
import { Product, ProductPayload } from "@/features/products/product.types";

export class ProductApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = "ProductApiError";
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
  return message || "The product request failed. Please try again.";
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
    throw new ProductApiError(
      "Cannot reach the API. Check that the backend is running.",
      0,
    );
  }

  if (response.status === 204) {
    if (!response.ok) {
      throw new ProductApiError("The product request failed.", response.status);
    }
    return null;
  }

  let result: unknown;
  try {
    result = await response.json();
  } catch {
    throw new Error("The product API returned an invalid response.");
  }

  if (!response.ok) {
    throw new ProductApiError(getErrorMessage(result), response.status);
  }
  return result;
}

function isProduct(value: unknown): value is Product {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    typeof value.id === "string" &&
    "sku" in value &&
    typeof value.sku === "string" &&
    "name" in value &&
    typeof value.name === "string" &&
    "category" in value &&
    typeof value.category === "string" &&
    "description" in value &&
    (typeof value.description === "string" || value.description === null) &&
    "price" in value &&
    (typeof value.price === "string" || typeof value.price === "number") &&
    "stock_quantity" in value &&
    typeof value.stock_quantity === "number" &&
    "image_url" in value &&
    (typeof value.image_url === "string" || value.image_url === null) &&
    "is_active" in value &&
    typeof value.is_active === "boolean" &&
    "created_at" in value &&
    typeof value.created_at === "string"
  );
}

function parseProduct(value: unknown): Product {
  if (!isProduct(value)) {
    throw new Error("The product API returned an invalid product.");
  }
  return { ...value, price: String(value.price) };
}

export async function listProducts(): Promise<Product[]> {
  const result = await request("/products?limit=100");
  if (!Array.isArray(result)) {
    throw new Error("The product API returned an invalid product list.");
  }
  return result.map(parseProduct);
}

export async function getProduct(productId: string): Promise<Product> {
  return parseProduct(await request(`/products/${encodeURIComponent(productId)}`));
}

export async function createProduct(payload: ProductPayload): Promise<Product> {
  return parseProduct(
    await request("/products", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  );
}

export async function updateProduct(
  productId: string,
  payload: ProductPayload,
): Promise<Product> {
  return parseProduct(
    await request(`/products/${encodeURIComponent(productId)}`, {
      method: "PUT",
      body: JSON.stringify(payload),
    }),
  );
}

export async function deleteProduct(productId: string): Promise<void> {
  await request(`/products/${encodeURIComponent(productId)}`, {
    method: "DELETE",
  });
}
