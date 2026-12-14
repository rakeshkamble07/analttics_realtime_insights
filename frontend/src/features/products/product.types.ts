export type ProductStatus = "Active" | "Inactive" | "Low Stock" | "Out of Stock";

export interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  description: string | null;
  price: string;
  stock_quantity: number;
  image_url: string | null;
  is_active: boolean;
  created_at: string;
}

export type ProductPayload = Omit<Product, "id" | "created_at">;

export interface ProductFormValues {
  sku: string;
  name: string;
  description: string;
  category: string;
  price: string;
  stock_quantity: number;
  image_url: string;
  is_active: boolean;
}

export interface ProductFilterState {
  search: string;
  category: string;
  status: string;
  priceRange: string;
  stockRange: string;
}

export const DEFAULT_PRODUCT_FILTERS: ProductFilterState = {
  search: "",
  category: "All Categories",
  status: "All Status",
  priceRange: "All Prices",
  stockRange: "All Stock",
};
