import { DataTypes, Op } from "sequelize";
import { v4 as uuidv4 } from "uuid";
import moment from "jalali-moment";

const defineOrder = (sequelize, User, Food) => {
  const Order = sequelize?.define(
    "Order",
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: () => uuidv4(),
        primaryKey: true,
      },
      userId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
          model: "users",
          key: "id",
        },
      },
      foodId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
          model: "foods",
          key: "id",
        },
      },
      orderDate: {
        type: DataTypes.DATEONLY,
        allowNull: false,
        validate: {
          isDate: true,
        },
      },
    },
    {
      tableName: "orders",
      timestamps: true,
    }
  );

  // Order operations with business rules
  const OrderOperations = {
    getAll: async () => {
      try {
        const today = moment().locale("fa");
        const startOfWeek = moment().locale("fa").subtract(7, "days").toDate(); // One week ago
        const endOfMonth = moment().locale("fa").endOf("jMonth").toDate(); // End of current Persian month

        // Purge orders older than 1 week or outside the current Persian month
        await Order.destroy({
          where: {
            createdAt: {
              [Op.or]: [{ [Op.lt]: startOfWeek }, { [Op.gt]: endOfMonth }],
            },
          },
        });
        return await Order.findAll();
      } catch (error) {
        throw new Error(`Error fetching orders: ${error.message}`);
      }
    },
    getById: async (id) => {
      try {
        const order = await Order.findByPk(id);
        if (!order) throw new Error("Order not found");
        return order;
      } catch (error) {
        throw new Error(`Error fetching order: ${error.message}`);
      }
    },
    create: async (userId, foodId, orderDate) => {
      try {
        const today = moment().locale("fa");
        const dayOfMonth = today.jDate();
        const currentMonth = today.jMonth();
        const currentYear = today.jYear();

        // Check if today is between 27th and 31st of the Persian month
        if (dayOfMonth < 27 || dayOfMonth > 31) {
          throw new Error(
            "Orders can only be placed between the 27th and 31st of the Persian month"
          );
        }

        // Validate that orderDate is in the next Persian month
        const orderDatePersian = moment(orderDate).locale("fa");
        const nextMonth = currentMonth === 12 ? 1 : currentMonth + 1;
        const nextYear = currentMonth === 12 ? currentYear + 1 : currentYear;
        if (
          orderDatePersian.jMonth() !== nextMonth ||
          orderDatePersian.jYear() !== nextYear
        ) {
          throw new Error("Orders must be for the next Persian month");
        }

        // Check if user already has an order for this day
        const existingOrder = await Order.findOne({
          where: { userId, orderDate },
        });
        if (existingOrder) {
          throw new Error("User can only place one order per day");
        }

        const order = await Order.create({ userId, foodId, orderDate });
        return order;
      } catch (error) {
        throw new Error(`Error creating order: ${error.message}`);
      }
    },
  };
  return { Order, OrderOperations };
};

export { defineOrder };
