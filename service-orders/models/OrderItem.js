"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
    class OrderItem extends Model {
        static associate(models) {
            // BelongsTo: Dimiliki oleh Order
            OrderItem.belongsTo(models.Order, {
                foreignKey: "order_id",
                as: "order",
            });
            // HasMany: 1 OrderItem punya banyak OrderItemModifier
            OrderItem.hasMany(models.OrderItemModifier, {
                foreignKey: "order_item_id",
                as: "modifiers",
                onDelete: "CASCADE",
            });
        }
    }
    OrderItem.init(
        {
            order_id: DataTypes.STRING,
            menu_id: DataTypes.INTEGER,
            menu_name: DataTypes.STRING,
            qty: DataTypes.INTEGER,
            subtotal_price: DataTypes.INTEGER,
        },
        {
            sequelize,
            modelName: "OrderItem",
            tableName: "order_items",
        },
    );
    return OrderItem;
};
