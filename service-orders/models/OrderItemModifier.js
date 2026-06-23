"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
    class OrderItemModifier extends Model {
        static associate(models) {
            // BelongsTo: Dimiliki oleh OrderItem
            OrderItemModifier.belongsTo(models.OrderItem, {
                foreignKey: "order_item_id",
                as: "order_item",
            });
        }
    }
    OrderItemModifier.init(
        {
            order_item_id: DataTypes.INTEGER,
            modifier_id: DataTypes.INTEGER,
            modifier_name: DataTypes.STRING,
        },
        {
            sequelize,
            modelName: "OrderItemModifier",
            tableName: "order_item_modifiers",
            timestamps: false,
        },
    );
    return OrderItemModifier;
};
