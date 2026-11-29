import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { pool } from "./config/databases";

dotenv.config();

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

app.listen(PORT, () => {
    console.log(`Dama Shop API running on http://localhost:${PORT}`)
})