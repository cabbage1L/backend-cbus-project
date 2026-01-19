import express from 'express';
import cors from 'cors';
import mountRoutes from "./Routes/mountRoutes.js";
import dotenv from 'dotenv';
import db from './config/db.js';
import initDB from './data/initDB.js';

dotenv.config();
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());

await initDB();

app.get("/health", async (req, res) => {
  try {
    const r = await db.query("SELECT 1 AS ok");
    res.json({ ok: true, db: r.rows[0].ok });
  } catch (e) {
    res.status(500).json({ ok: false, error: e.message });
  }
});

mountRoutes(app);

app.listen(port, ()=> {
    console.log(`server is runing on port ${port}`)
})