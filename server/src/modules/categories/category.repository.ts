
import { pool } from "../../config/databases.js";

export const findAllCategories = async () => {
  const result = await pool.query(`
    SELECT
      id,
      name,
      name_es AS "nameEs"
    FROM categories
    ORDER BY id ASC
  `);

  return result.rows;
};
