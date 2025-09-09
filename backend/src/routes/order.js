import express from "express";
import * as orderController from "../controllers/order.js";

const router = express.Router();

/**
 * @swagger
 * /orders:
 *   get:
 *     summary: دریافت همه سفارش‌ها
 *     responses:
 *       200:
 *         description: لیست سفارش‌ها
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                   userId:
 *                     type: string
 *                   foodId:
 *                     type: string
 *                   orderDate:
 *                     type: string
 *                     format: date
 */
router.get("/", orderController.getOrders);

/**
 * @swagger
 * /orders/{id}:
 *   get:
 *     summary: دریافت یک سفارش با شناسه مشخص
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: شناسه سفارش
 *     responses:
 *       200:
 *         description: جزئیات سفارش
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: string
 *                 userId:
 *                   type: string
 *                 foodId:
 *                   type: string
 *                 orderDate:
 *                   type: string
 *                   format: date
 */
router.get("/:id", orderController.getOrderById);

/**
 * @swagger
 * /orders:
 *   post:
 *     summary: ایجاد سفارش جدید
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - userId
 *               - foodId
 *               - orderDate
 *             properties:
 *               userId:
 *                 type: string
 *               foodId:
 *                 type: string
 *               orderDate:
 *                 type: string
 *                 format: date
 *     responses:
 *       201:
 *         description: سفارش جدید ایجاد شد
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: string
 *                 userId:
 *                   type: string
 *                 foodId:
 *                   type: string
 *                 orderDate:
 *                   type: string
 *                   format: date
 */
router.post("/", orderController.createOrder);

export default router;
