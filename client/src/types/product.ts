export interface ProductImage {
  id: number;
  imageUrl: string;
  altText: string | null;
  displayOrder: number;
  isPrimary: boolean;
}

export interface ProductVariant {
  id: number;
  sku: string;
  color: string | null;
  size: string | null;
  price: number;
  stock: number;
}

export interface Product {
  id: string;
  categoryId: string;
  name: string;
  nameEs: string | null;
  slug: string;
  description: string | null;
  descriptionEs: string | null;
  material: string | null;
  rating: string | null;
  isFeatured: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  categoryName: string;
  categoryNameEs: string | null;
  images: ProductImage[];
  variants: ProductVariant[];
}