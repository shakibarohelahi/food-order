import express from "express";
import * as foodController from "../controllers/food.js";

const router = express.Router();

/**
 * @swagger
 * /foods:
 *   get:
 *     summary: دریافت همه غذاها یا غذاهای یک دسته مشخص
 *     parameters:
 *       - in: query
 *         name: categoryId
 *         schema:
 *           type: string
 *         required: false
 *         description: شناسه دسته برای فیلتر غذاها
 *     responses:
 *       200:
 *         description: لیست غذاها
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                   name:
 *                     type: string
 *                   categoryId:
 *                     type: string
 */
router.get("/", foodController.getFoods);

/**
 * @swagger
 * /foods/{id}:
 *   get:
 *     summary: دریافت یک غذا با شناسه مشخص
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: شناسه غذا
 *     responses:
 *       200:
 *         description: جزئیات غذا
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: string
 *                 name:
 *                   type: string
 *                 categoryId:
 *                   type: string
 */
router.get("/:id", foodController.getFoodById);

/**
 * @swagger
 * /foods:
 *   post:
 *     summary: ایجاد غذای جدید
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - categoryId
 *             properties:
 *               name:
 *                 type: string
 *               categoryId:
 *                 type: string
 *     responses:
 *       201:
 *         description: غذای جدید ایجاد شد
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: string
 *                 name:
 *                   type: string
 *                 categoryId:
 *                   type: string
 */
router.post("/", foodController.createFood);

/**
 * @swagger
 * /foods/{id}:
 *   put:
 *     summary: بروزرسانی اطلاعات یک غذا
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: شناسه غذا
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - categoryId
 *             properties:
 *               name:
 *                 type: string
 *               categoryId:
 *                 type: string
 *     responses:
 *       200:
 *         description: غذای بروزرسانی شد
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: string
 *                 name:
 *                   type: string
 *                 categoryId:
 *                   type: string
 */
router.put("/:id", foodController.updateFood);

/**
 * @swagger
 * /foods/{id}:
 *   delete:
 *     summary: حذف یک غذا
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: شناسه غذا
 *     responses:
 *       200:
 *         description: غذای حذف شد
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 */
router.delete("/:id", foodController.deleteFood);

export default router;
