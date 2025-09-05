// backend/api/index.js
import express from "express";
import cors from "cors";
import connectDB from "../config/db.js";
import taskRoutes from "../routes/taskRoutes.js";

// ✅ Connect to MongoDB Atlas (reuses connection in serverless)
await connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Routes
app.use("/api/tasks", taskRoutes);

// ✅ Health check (to confirm it's running on Vercel)
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Backend running on Vercel 🚀" });
});

// ❗ No app.listen here — Vercel handles that
export default app;
