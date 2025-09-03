import { Sequelize } from "sequelize";
import path from "path";
import { fileURLToPath } from "url";
import { defineUser } from "../models/user.js";
import { defineCategory } from "../models/category.js";
import { defineFood } from "../models/food.js";
import { defineOrder } from "../models/order.js";

// Convert import.meta.url to __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Database path
const dbPath = path.resolve(__dirname, "../database.db");

// Initialize Sequelize
const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: dbPath,
  logging: false, // Disable logging for cleaner console output
});

const { Category, CategoryOperations } = defineCategory(sequelize);
const { Food, FoodOperations } = defineFood(sequelize);
const { Order, OrderOperations } = defineOrder(sequelize);
const { User, UserOperations } = defineUser(sequelize);

// Define associations
Order.belongsTo(User, { foreignKey: "userId" });
Order.belongsTo(Food, { foreignKey: "foodId" });
Food.belongsTo(Category, { foreignKey: "categoryId" });

const initializeDatabase = async () => {
  try {
    await sequelize.sync({ force: false }); // Use force: true in development to drop and recreate tables
    console.log("Database synchronized");
  } catch (error) {
    console.error("Error synchronizing database:", error);
    throw error;
  }
};

export {
  sequelize,
  CategoryOperations,
  FoodOperations,
  UserOperations,
  OrderOperations,
  initializeDatabase,
};
