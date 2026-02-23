import express from "express";
import cors from "cors";

import authRoutes from "./routes/auth.routes.js";
import productRoutes from "./routes/product.routes.js";
import { notFound, errorHandler } from "./middleware/error.middleware.js";

const app = express();

// Middlewares
app.use(express.json());

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || "*",
    credentials: true,
  })
);

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Server is healthy ✅" });
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);

// Errors
app.use(notFound);
app.use(errorHandler);

export default app;