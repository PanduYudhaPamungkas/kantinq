"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
    class Order extends Model {
        static associate(models) {
            // Relasi One-to-Many: 1 Order punya banyak OrderItem
            Order.hasMany(models.OrderItem, {
                foreignKey: "order_id",
                as: "items",
                onDelete: "CASCADE",
            });
        }
    }
    Order.init(
        {
            id: {
                type: DataTypes.STRING,
                primaryKey: true,
                allowNull: false,
            },
            buyer_id: DataTypes.INTEGER,
            seller_id: DataTypes.INTEGER,
            total_amount: DataTypes.INTEGER,
            status: {
                type: DataTypes.ENUM(
                    "PENDING",
                    "PROCESSING",
                    "READY_FOR_PICKUP",
                    "COMPLETED",
                    "CANCELLED",
                ),
                defaultValue: "PENDING",
            },
            notes: DataTypes.TEXT,
        },
        {
            sequelize,
            modelName: "Order",
            tableName: "orders",
            hooks: {
                beforeValidate: (order) => {
                    if (!order.id) {
                        const randomStr = Math.random()
                            .toString(36)
                            .substring(2, 7)
                            .toUpperCase();
                        order.id = `ORD-${Date.now().toString().slice(-4)}${randomStr}`;
                    }
                },
            },
        },
    );
    return Order;
};
