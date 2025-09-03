import { DataTypes } from "sequelize";
import { v4 as uuidv4 } from "uuid";

const defineCategory = (sequelize) => {
  const Category = sequelize?.define(
    "Category",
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
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
    },
    {
      tableName: "categories",
      timestamps: true,
    }
  );

  const CategoryOperations = {
    getAll: async () => {
      try {
        return await Category.findAll();
      } catch (error) {
        throw new Error(`Error fetching categories: ${error.message}`);
      }
    },
    getById: async (id) => {
      try {
        const category = await Category.findByPk(id);
        if (!category) throw new Error("Category not found");
        return category;
      } catch (error) {
        throw new Error(`Error fetching category: ${error.message}`);
      }
    },
    create: async (name, description) => {
      try {
        const category = await Category.create({ name, description });
        return category;
      } catch (error) {
        throw new Error(`Error creating category: ${error.message}`);
      }
    },
    update: async (id, name, description) => {
      try {
        const category = await Category.findByPk(id);
        if (!category) throw new Error("Category not found");
        await category.update({ name, description });
        return category;
      } catch (error) {
        throw new Error(`Error updating category: ${error.message}`);
      }
    },
    delete: async (id) => {
      try {
        const category = await Category.findByPk(id);
        if (!category) throw new Error("Category not found");
        await category.destroy();
        return { message: "Category deleted successfully" };
      } catch (error) {
        throw new Error(`Error deleting category: ${error.message}`);
      }
    },
  };
  return { Category, CategoryOperations };
};

export { defineCategory };
