import { OrderOperations } from "../config/db.js";

export const getOrders = async (req, res) => {
  try {
    const orders = await OrderOperations.getAll();
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getOrderById = async (req, res) => {
  try {
    const order = await OrderOperations.getById(req.params.id);
    res.json(order);
  } catch (error) {
    if (error.message === "Order not found") {
      return res.status(404).json({ error: "Order not found" });
    }
    res.status(500).json({ error: error.message });
  }
};

export const createOrder = async (req, res) => {
  const { userId, foodId, orderDate } = req.body;
  if (!userId || !foodId || !orderDate) {
    return res
      .status(400)
      .json({ error: "userId, foodId, and orderDate are required" });
  }
  try {
    const order = await OrderOperations.create(userId, foodId, orderDate);
    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
