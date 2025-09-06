import { OrderOperations } from "../config/db.js";
import { sendSuccess, sendError } from "../utils/response.js";

export const getOrders = async (req, res) => {
  try {
    const orders = await OrderOperations.getAll();
    return sendSuccess(res, orders, "لیست سفارش‌ها با موفقیت دریافت شد");
  } catch (error) {
    return sendError(res, `خطا در دریافت سفارش‌ها: ${error.message}`, 500);
  }
};

export const getOrderById = async (req, res) => {
  try {
    const order = await OrderOperations.getById(req.params.id);
    if (!order) {
      return sendError(res, "سفارشی با این شناسه پیدا نشد", 404);
    }
    return sendSuccess(res, order, "سفارش با موفقیت دریافت شد");
  } catch (error) {
    return sendError(res, `خطا در دریافت سفارش: ${error.message}`, 500);
  }
};

export const createOrder = async (req, res) => {
  const { userId, foodId, orderDate } = req.body;
  if (!userId || !foodId || !orderDate) {
    return sendError(res, "شناسه کاربر، غذا و تاریخ سفارش الزامی است", 400);
  }
  try {
    const order = await OrderOperations.create(userId, foodId, orderDate);
    return sendSuccess(res, order, "سفارش با موفقیت ایجاد شد");
  } catch (error) {
    return sendError(res, `خطا در ایجاد سفارش: ${error.message}`, 500);
  }
};
