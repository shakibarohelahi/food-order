import { FoodOperations } from "../config/db.js";

export const getFoods = async (req, res) => {
  try {
    const foods = await FoodOperations.getAll();
    res.json(foods);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getFoodById = async (req, res) => {
  try {
    const food = await FoodOperations.getById(req.params.id);
    res.json(food);
  } catch (error) {
    if (error.message === "Food not found") {
      return res.status(404).json({ error: "Food not found" });
    }
    res.status(500).json({ error: error.message });
  }
};

export const createFood = async (req, res) => {
  const { name, categoryId } = req.body;
  if (!name || !categoryId) {
    return res.status(400).json({ error: "Name and categoryId are required" });
  }
  try {
    const food = await FoodOperations.create(name, categoryId);
    res.status(201).json(food);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateFood = async (req, res) => {
  const { name, categoryId } = req.body;
  if (!name || !categoryId) {
    return res.status(400).json({ error: "Name and categoryId are required" });
  }
  try {
    const food = await FoodOperations.update(req.params.id, name, categoryId);
    res.json(food);
  } catch (error) {
    if (error.message === "Food not found") {
      return res.status(404).json({ error: "Food not found" });
    }
    res.status(500).json({ error: error.message });
  }
};

export const deleteFood = async (req, res) => {
  try {
    const result = await FoodOperations.delete(req.params.id);
    res.json(result);
  } catch (error) {
    if (error.message === "Food not found") {
      return res.status(404).json({ error: "Food not found" });
    }
    res.status(500).json({ error: error.message });
  }
};
