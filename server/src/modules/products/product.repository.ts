
import { pool } from "../../config/databases.js";


export const findAllProducts = async () => {
  const query = `
    SELECT
      p.id,
      p.category_id AS "categoryId",
      p.name,
      p.name_es AS "nameEs",
      p.slug,
      p.description,
      p.description_es AS "descriptionEs",
      p.material,
      p.rating,
      p.is_featured AS "isFeatured",
      p.is_active AS "isActive",
      p.created_at AS "createdAt",
      p.updated_at AS "updatedAt",
      c.name AS "categoryName",
      c.name_es AS "categoryNameEs",

      COALESCE((
        SELECT json_agg(
          json_build_object(
            'id', pi.id,
            'imageUrl', pi.image_url,
            'altText', pi.alt_text,
            'displayOrder', pi.display_order,
            'isPrimary', pi.is_primary
          )
          ORDER BY pi.display_order
        )
        FROM product_images pi
        WHERE pi.product_id = p.id
      ), '[]'::json) AS images,

      COALESCE((
        SELECT json_agg(
          json_build_object(
            'id', pv.id,
            'sku', pv.sku,
            'color', pv.color,
            'size', pv.size,
            'price', pv.price,
            'stock', pv.stock
          )
          ORDER BY pv.id
        )
        FROM product_variants pv
        WHERE pv.product_id = p.id
          AND pv.is_active = TRUE
      ), '[]'::json) AS variants

    FROM products p
    INNER JOIN categories c ON c.id = p.category_id
    WHERE p.is_active = TRUE
    ORDER BY p.created_at DESC;
  `;

  const result = await pool.query(query);
  return result.rows;
};

export const findProductById = async (id: number) => {
  const query = `
    SELECT
      p.id,
      p.category_id AS "categoryId",
      p.name,
      p.name_es AS "nameEs",
      p.slug,
      p.description,
      p.description_es AS "descriptionEs",
      p.material,
      p.rating,
      p.is_featured AS "isFeatured",
      p.is_active AS "isActive",
      p.created_at AS "createdAt",
      p.updated_at AS "updatedAt",
      c.name AS "categoryName",
      c.name_es AS "categoryNameEs",

      COALESCE((
        SELECT json_agg(
          json_build_object(
            'id', pi.id,
            'imageUrl', pi.image_url,
            'altText', pi.alt_text,
            'displayOrder', pi.display_order,
            'isPrimary', pi.is_primary
          )
          ORDER BY pi.display_order
        )
        FROM product_images pi
        WHERE pi.product_id = p.id
      ), '[]'::json) AS images,

      COALESCE((
        SELECT json_agg(
          json_build_object(
            'id', pv.id,
            'sku', pv.sku,
            'color', pv.color,
            'size', pv.size,
            'price', pv.price,
            'stock', pv.stock
          )
          ORDER BY pv.id
        )
        FROM product_variants pv
        WHERE pv.product_id = p.id
          AND pv.is_active = TRUE
      ), '[]'::json) AS variants

    FROM products p
    INNER JOIN categories c ON c.id = p.category_id
    WHERE p.id = $1
      AND p.is_active = TRUE;
  `;

  const result = await pool.query(query, [id]);
  return result.rows[0] ?? null;
};



import type {
  CreateProductInput,
  UpdateProductInput,
} from "./product.schema.js";

export const createProduct = async (data: CreateProductInput) => {
  const query = `
    INSERT INTO products (
      category_id,
      name,
      name_es,
      slug,
      description,
      description_es,
      material,
      rating,
      is_featured
    )
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
    RETURNING *;
  `;

  const values = [
    data.categoryId,
    data.name,
    data.nameEs ?? null,
    data.slug,
    data.description ?? null,
    data.descriptionEs ?? null,
    data.material ?? null,
    data.rating ?? null,
    data.isFeatured ?? false,
  ];

  const result = await pool.query(query, values);
  return result.rows[0];
};

export const updateProduct = async (
  id: number,
  data: UpdateProductInput
) => {
  const fields: Record<string, string> = {
    categoryId: "category_id",
    name: "name",
    nameEs: "name_es",
    slug: "slug",
    description: "description",
    descriptionEs: "description_es",
    material: "material",
    rating: "rating",
    isFeatured: "is_featured",
  };

  const entries = Object.entries(data);

  const setClause = entries
    .map(([key], index) => `${fields[key]} = $${index + 1}`)
    .join(", ");

  const values = entries.map(([, value]) => value);

  const query = `
    UPDATE products
    SET ${setClause}, updated_at = NOW()
    WHERE id = $${values.length + 1}
      AND is_active = TRUE
    RETURNING *;
  `;

  const result = await pool.query(query, [...values, id]);
  return result.rows[0] ?? null;
};

export const deactivateProduct = async (id: number) => {
  const query = `
    UPDATE products
    SET is_active = FALSE, updated_at = NOW()
    WHERE id = $1 AND is_active = TRUE
    RETURNING id;
  `;

  const result = await pool.query(query, [id]);
  return result.rows[0] ?? null;
};

