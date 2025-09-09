import { FoodOperations } from "../config/db.js";
import { sendSuccess, sendError } from "../utils/response.js";

export const getFoods = async (req, res) => {
  try {
    const { categoryId } = req.query; // ← اضافه کردن query param اختیاری
    let foods;
    if (categoryId) {
      // اگر categoryId ارسال شده بود، فقط غذاهای آن دسته را برگردان
      foods = await FoodOperations.getByCategory(categoryId);
    } else {
      // اگر categoryId ارسال نشده بود، همه غذاها را برگردان
      foods = await FoodOperations.getAll();
    }
    return sendSuccess(res, foods, "لیست غذاها با موفقیت دریافت شد");
  } catch (error) {
    return sendError(res, `خطا در دریافت غذاها: ${error.message}`, 500);
  }
};

export const getFoodById = async (req, res) => {
  try {
    const food = await FoodOperations.getById(req.params.id);
    if (!food) {
      return sendError(res, "غذا با این شناسه پیدا نشد", 404);
    }
    return sendSuccess(res, food, "غذا با موفقیت دریافت شد");
  } catch (error) {
    return sendError(res, `خطا در دریافت غذا: ${error.message}`, 500);
  }
};

export const createFood = async (req, res) => {
  const { name, categoryId } = req.body;
  if (!name || !categoryId) {
    return sendError(res, "نام غذا و شناسه دسته الزامی است", 400);
  }
  try {
    const food = await FoodOperations.create(name, categoryId);
    return sendSuccess(res, food, "غذای جدید با موفقیت ایجاد شد");
  } catch (error) {
    return sendError(res, `خطا در ایجاد غذا: ${error.message}`, 500);
  }
};

export const updateFood = async (req, res) => {
  const { name, categoryId } = req.body;
  if (!name || !categoryId) {
    return sendError(res, "نام غذا و شناسه دسته الزامی است", 400);
  }
  try {
    const food = await FoodOperations.update(req.params.id, name, categoryId);
    if (!food) {
      return sendError(res, "غذا با این شناسه پیدا نشد", 404);
    }
    return sendSuccess(res, food, "غذا با موفقیت بروزرسانی شد");
  } catch (error) {
    return sendError(res, `خطا در بروزرسانی غذا: ${error.message}`, 500);
  }
};

export const deleteFood = async (req, res) => {
  try {
    const result = await FoodOperations.delete(req.params.id);
    if (!result) {
      return sendError(res, "غذا با این شناسه پیدا نشد", 404);
    }
    return sendSuccess(res, result, "غذا با موفقیت حذف شد");
  } catch (error) {
    return sendError(res, `خطا در حذف غذا: ${error.message}`, 500);
  }
};
