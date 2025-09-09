import swaggerJsdoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";

const options = {
  definition: {
    openapi: "3.0.0", // نسخه OpenAPI
    info: {
      title: "Food API", // عنوان پروژه
      version: "1.0.0", // نسخه API
      description: "API documentation for Food and Categories",
    },
    servers: [
      {
        url: "http://localhost:3000", // آدرس سرور
        description: "Development server",
      },
    ],
  },
  apis: ["./src/routes/*.js"], // مسیر فایل‌هایی که doc توشون هست
};

const specs = swaggerJsdoc(options);

export { swaggerUi, specs };
