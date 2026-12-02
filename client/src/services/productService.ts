
import type { Product } from "@/types/product";
import type { Category } from "@/types/category";

const API_URL = import.meta.env.VITE_API_URL?.replace(/\/+$/, "");

function getApiUrl(): string {
  if (!API_URL) {
    throw new Error("VITE_API_URL is not configured.");
  }

  return API_URL;
}

export async function getProducts(): Promise<Product[]> {
  const response = await fetch(`${getApiUrl()}/products`);

  if (!response.ok) {
    throw new Error("Failed to fetch products.");
  }

  return response.json();
}

export async function getCategories(): Promise<Category[]> {
  const response = await fetch(`${getApiUrl()}/categories`);

  if (!response.ok) {
    throw new Error("Failed to fetch categories.");
  }

  return response.json();
}
