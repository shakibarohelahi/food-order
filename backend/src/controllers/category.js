import { CategoryOperations } from "../config/db.js";

export const getCategories = async (req, res) => {
  try {
    const categories = await CategoryOperations.getAll();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getCategoryById = async (req, res) => {
  try {
    const category = await CategoryOperations.getById(req.params.id);
    res.json(category);
  } catch (error) {
    if (error.message === "Category not found") {
      return res.status(404).json({ error: "Category not found" });
    }
    res.status(500).json({ error: error.message });
  }
};

export const createCategory = async (req, res) => {
  const { name, description } = req.body;
  if (!name) {
    return res.status(400).json({ error: "Name is required" });
  }
  try {
    const category = await CategoryOperations.create(name, description);
    res.status(201).json(category);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateCategory = async (req, res) => {
  const { name, description } = req.body;
  if (!name) {
    return res.status(400).json({ error: "Name is required" });
  }
  try {
    const category = await CategoryOperations.update(
      req.params.id,
      name,
      description
    );
    res.json(category);
  } catch (error) {
    if (error.message === "Category not found") {
      return res.status(404).json({ error: "Category not found" });
    }
    res.status(500).json({ error: error.message });
  }
};

export const deleteCategory = async (req, res) => {
  try {
    const result = await CategoryOperations.delete(req.params.id);
    res.json(result);
  } catch (error) {
    if (error.message === "Category not found") {
      return res.status(404).json({ error: "Category not found" });
    }
    res.status(500).json({ error: error.message });
  }
};
