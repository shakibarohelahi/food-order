import express from "express";
import * as foodController from "../controllers/food.js";

const router = express.Router();

router.get("/", foodController.getFoods);
router.get("/:id", foodController.getFoodById);
router.post("/", foodController.createFood);
router.put("/:id", foodController.updateFood);
router.delete("/:id", foodController.deleteFood);

export default router;
