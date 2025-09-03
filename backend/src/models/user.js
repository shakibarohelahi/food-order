import { DataTypes } from "sequelize";
import { v4 as uuidv4 } from "uuid";

const defineUser = (sequelize) => {
  const User = sequelize?.define(
    "User",
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: () => uuidv4(),
        primaryKey: true,
      },
      username: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
          notEmpty: true,
        },
      },
      password: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: true,
        },
      },
    },
    {
      tableName: "users",
      timestamps: false,
    }
  );

  const UserOperations = {
    getAll: async () => {
      try {
        return await User.findAll();
      } catch (error) {
        throw new Error(`Error fetching users: ${error.message}`);
      }
    },
    getById: async (id) => {
      try {
        const user = await User.findByPk(id);
        if (!user) throw new Error("User not found");
        return user;
      } catch (error) {
        throw new Error(`Error fetching user: ${error.message}`);
      }
    },
    create: async (username, password) => {
      try {
        const user = await User.create({ username, password });
        return user;
      } catch (error) {
        throw new Error(`Error creating user: ${error.message}`);
      }
    },
    update: async (id, password) => {
      try {
        const user = await User.findByPk(id);
        if (!user) throw new Error("User not found");
        await user.update({ password });
        return user;
      } catch (error) {
        throw new Error(`Error updating user: ${error.message}`);
      }
    },
    delete: async (id) => {
      try {
        const user = await User.findByPk(id);
        if (!user) throw new Error("User not found");
        await user.destroy();
        return { message: "User deleted successfully" };
      } catch (error) {
        throw new Error(`Error deleting user: ${error.message}`);
      }
    },
  };

  return { User, UserOperations };
};

export { defineUser };
