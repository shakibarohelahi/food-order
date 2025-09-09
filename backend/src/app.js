import express from "express";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import cors from "cors";

import userRoutes from "./routes/user.js";
import categoryRoutes from "./routes/category.js";
import foodRoutes from "./routes/food.js";
import orderRoutes from "./routes/order.js";
import { initializeDatabase } from "./config/db.js";

// اضافه کردن Swagger
import { swaggerUi, specs } from "./swagger.js";

dotenv.config();

const app = express();

app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true, // اگر کوکی یا Authorization header می‌فرستی
  })
);

app.use(bodyParser.json());

(async () => {
  await initializeDatabase();
})();

// ثبت روت‌ها
app.use("/api/users", userRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/foods", foodRoutes);
app.use("/api/orders", orderRoutes);

// اضافه کردن route Swagger
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs));

// خطای 404
app.use((req, res) => {
  res.status(404).json({ error: "Not Found" });
});

export default app;
