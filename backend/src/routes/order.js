import express from "express";
import * as orderController from "../controllers/order.js";

const router = express.Router();

router.get("/", orderController.getOrders);
router.get("/:id", orderController.getOrderById);
router.post("/", orderController.createOrder);

export default router;
