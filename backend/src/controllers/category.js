import { CategoryOperations } from "../config/db.js";
import { sendSuccess, sendError } from "../utils/response.js";

export const getCategories = async (req, res) => {
  try {
    const categories = await CategoryOperations.getAll();
    return sendSuccess(res, categories, "دسته‌ها با موفقیت دریافت شدند");
  } catch (error) {
    return sendError(res, `خطا در دریافت دسته‌ها: ${error.message}`, 500);
  }
};

export const getCategoryById = async (req, res) => {
  try {
    const category = await CategoryOperations.getById(req.params.id);
    if (!category) {
      return sendError(res, "دسته‌ای با این شناسه پیدا نشد", 404);
    }
    return sendSuccess(res, category, "دسته مورد نظر با موفقیت دریافت شد");
  } catch (error) {
    return sendError(res, `خطا در دریافت دسته: ${error.message}`, 500);
  }
};

export const createCategory = async (req, res) => {
  const { name, description } = req.body;
  if (!name) {
    return sendError(res, "نام دسته الزامی است", 400);
  }
  try {
    const category = await CategoryOperations.create(name, description);
    return sendSuccess(res, category, "دسته جدید با موفقیت ایجاد شد");
  } catch (error) {
    return sendError(res, `خطا در ایجاد دسته: ${error.message}`, 500);
  }
};

export const updateCategory = async (req, res) => {
  const { name, description } = req.body;
  if (!name) {
    return sendError(res, "نام دسته الزامی است", 400);
  }
  try {
    const category = await CategoryOperations.update(
      req.params.id,
      name,
      description
    );
    if (!category) {
      return sendError(res, "دسته‌ای با این شناسه پیدا نشد", 404);
    }
    return sendSuccess(res, category, "دسته با موفقیت بروزرسانی شد");
  } catch (error) {
    return sendError(res, `خطا در بروزرسانی دسته: ${error.message}`, 500);
  }
};

export const deleteCategory = async (req, res) => {
  try {
    const result = await CategoryOperations.delete(req.params.id);
    if (!result) {
      return sendError(res, "دسته‌ای با این شناسه پیدا نشد", 404);
    }
    return sendSuccess(res, result, "دسته با موفقیت حذف شد");
  } catch (error) {
    return sendError(res, `خطا در حذف دسته: ${error.message}`, 500);
  }
};
