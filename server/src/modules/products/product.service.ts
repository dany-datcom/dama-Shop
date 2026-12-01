
import * as productRepository from "./product.repository.js";
import type {
  CreateProductInput,
  UpdateProductInput,
} from "./product.schema.js";

export const getAllProducts = async () => {
  return productRepository.findAllProducts();
};

export const getProductById = async (id: number) => {
  const product = await productRepository.findProductById(id);

  if (!product) {
    throw new Error("Product not found.");
  }

  return product;
};

export const addProduct = async (data: CreateProductInput) => {
  return productRepository.createProduct(data);
};

export const editProduct = async (
  id: number,
  data: UpdateProductInput
) => {
  await getProductById(id);

  const product = await productRepository.updateProduct(id, data);

  if (!product) {
    throw new Error("Product could not be updated.");
  }

  return product;
};

export const removeProduct = async (id: number) => {
  const product = await productRepository.deactivateProduct(id);

  if (!product) {
    throw new Error("Product not found.");
  }

  return { message: "Product deactivated successfully." };
};
