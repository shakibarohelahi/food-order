// utils/response.js
export const sendSuccess = (
  res,
  data = {},
  message = "عملیات موفق بود",
  meta = null
) => {
  const response = {
    status: "success",
    message,
    data,
  };
  if (meta) response.meta = meta;
  return res.json(response);
};

export const sendError = (
  res,
  message = "خطایی رخ داد",
  errors = [],
  statusCode = 400
) => {
  return res.status(statusCode).json({
    status: "error",
    message,
    errors,
  });
};
