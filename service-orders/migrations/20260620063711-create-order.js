"use strict";
/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable("orders", {
            id: {
                allowNull: false,
                primaryKey: true,
                type: Sequelize.STRING,
            },
            buyer_id: {
                type: Sequelize.INTEGER,
                allowNull: false,
            },
            seller_id: {
                type: Sequelize.INTEGER,
                allowNull: false,
            },
            total_amount: {
                type: Sequelize.INTEGER,
                allowNull: false,
            },
            status: {
                type: Sequelize.ENUM(
                    "PENDING",
                    "PROCESSING",
                    "READY_FOR_PICKUP",
                    "COMPLETED",
                    "CANCELLED",
                ),
                defaultValue: "PENDING",
            },
            notes: {
                type: Sequelize.TEXT,
                allowNull: true,
            },
            createdAt: {
                allowNull: false,
                type: Sequelize.DATE,
                defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
            },
            updatedAt: {
                allowNull: false,
                type: Sequelize.DATE,
                defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
            },
        });
    },
    async down(queryInterface, Sequelize) {
        await queryInterface.dropTable("orders");
    },
};
