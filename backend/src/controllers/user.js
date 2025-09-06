import { UserOperations } from "../config/db.js";
import { sendSuccess, sendError } from "../utils/response.js";

export const getUsers = async (req, res) => {
  try {
    const users = await UserOperations.getAll();
    return sendSuccess(res, users, "لیست کاربران با موفقیت دریافت شد");
  } catch (error) {
    return sendError(res, `خطا در دریافت کاربران: ${error.message}`, 500);
  }
};

export const getUserById = async (req, res) => {
  try {
    const user = await UserOperations.getById(req.params.id);
    if (!user) {
      return sendError(res, "کاربری با این شناسه پیدا نشد", 404);
    }
    return sendSuccess(res, user, "کاربر با موفقیت دریافت شد");
  } catch (error) {
    return sendError(res, `خطا در دریافت کاربر: ${error.message}`, 500);
  }
};

export const createUser = async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return sendError(res, "نام کاربری و رمز عبور الزامی است", 400);
  }
  try {
    const user = await UserOperations.create(username, password);
    return sendSuccess(res, user, "کاربر جدید با موفقیت ایجاد شد");
  } catch (error) {
    return sendError(res, `خطا در ایجاد کاربر: ${error.message}`, 500);
  }
};

export const updateUser = async (req, res) => {
  const { password } = req.body;
  if (!password) {
    return sendError(res, "رمز عبور الزامی است", 400);
  }
  try {
    const user = await UserOperations.update(req.params.id, password);
    if (!user) {
      return sendError(res, "کاربری با این شناسه پیدا نشد", 404);
    }
    return sendSuccess(res, user, "رمز عبور کاربر با موفقیت بروزرسانی شد");
  } catch (error) {
    return sendError(res, `خطا در بروزرسانی کاربر: ${error.message}`, 500);
  }
};

export const deleteUser = async (req, res) => {
  try {
    const result = await UserOperations.delete(req.params.id);
    if (!result) {
      return sendError(res, "کاربری با این شناسه پیدا نشد", 404);
    }
    return sendSuccess(res, result, "کاربر با موفقیت حذف شد");
  } catch (error) {
    return sendError(res, `خطا در حذف کاربر: ${error.message}`, 500);
  }
};
