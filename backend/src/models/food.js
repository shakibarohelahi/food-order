import { DataTypes } from "sequelize";
import { v4 as uuidv4 } from "uuid";

const defineFood = (sequelize, Category) => {
  const Food = sequelize.define(
    "Food",
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: () => uuidv4(),
        primaryKey: true,
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
          notEmpty: true,
        },
      },
      categoryId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
          model: "categories",
          key: "id",
        },
      },
    },
    {
      tableName: "foods",
      timestamps: true,
    }
  );

  const FoodOperations = {
    getAll: async () => {
      try {
        return await Food.findAll();
      } catch (error) {
        throw new Error(`Error fetching foods: ${error.message}`);
      }
    },
    getById: async (id) => {
      try {
        const food = await Food.findByPk(id);
        if (!food) throw new Error("Food not found");
        return food;
      } catch (error) {
        throw new Error(`Error fetching food: ${error.message}`);
      }
    },
    getByCategory: async (categoryId) => {
      try {
        return await Food.findAll({ where: { categoryId } });
      } catch (error) {
        throw new Error(`Error fetching foods by category: ${error.message}`);
      }
    },
    create: async (name, categoryId) => {
      try {
        const food = await Food.create({ name, categoryId });
        return food;
      } catch (error) {
        throw new Error(`Error creating food: ${error.message}`);
      }
    },
    update: async (id, name, categoryId) => {
      try {
        const food = await Food.findByPk(id);
        if (!food) throw new Error("Food not found");
        await food.update({ name, categoryId });
        return food;
      } catch (error) {
        throw new Error(`Error updating food: ${error.message}`);
      }
    },
    delete: async (id) => {
      try {
        const food = await Food.findByPk(id);
        if (!food) throw new Error("Food not found");
        await food.destroy();
        return { message: "Food deleted successfully" };
      } catch (error) {
        throw new Error(`Error deleting food: ${error.message}`);
      }
    },
  };
  return { Food, FoodOperations };
};

export { defineFood };
