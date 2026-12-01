import "dotenv/config";
import express from "express";
import cors from "cors";
import { pool } from "./config/databases.js";
import productRoutes from "./modules/products/product.routes.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());


app.get('/api/health', async (_req, res)=> {
    try {
        const result = await pool.query('SELECT NOW()');
    
        res.json({
            status: 'ok',
            database: 'Connected',
            timestamp: result.rows[0].now,
        })
    } catch (error) {
        console.error('Database connection error:', error);
        
        res.status(500).json({
            status: 'error',
            database: 'Disconnected',
            timestamp: null,
        })
    }
})

app.use("/api/products", productRoutes);

app.use((
  error: Error & { code?: string },
  _req: express.Request,
  res: express.Response,
  _next: express.NextFunction
) => {
  console.error(error);

  if (error.message === "Product not found.") {
    return res.status(404).json({
      message: error.message,
    });
  }

  // PostgreSQL: Unique constraint violation
  if (error.code === "23505") {
    return res.status(409).json({
      message: "A record with this value already exists.",
    });
  }

  // PostgreSQL: Foreign key violation
  if (error.code === "23503") {
    return res.status(400).json({
      message: "The referenced record does not exist.",
    });
  }

  return res.status(500).json({
    message: "Internal server error.",
  });
});

app.listen(PORT, () => {
    console.log(`Dama Shop API running on http://localhost:${PORT}`)
})