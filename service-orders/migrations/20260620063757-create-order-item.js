"use strict";
/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable("order_items", {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER,
            },
            order_id: {
                type: Sequelize.STRING,
                allowNull: false,
            },
            menu_id: {
                type: Sequelize.INTEGER,
                allowNull: false,
            },
            menu_name: {
                type: Sequelize.STRING,
                allowNull: false,
            },
            qty: {
                type: Sequelize.INTEGER,
                allowNull: false,
            },
            subtotal_price: {
                type: Sequelize.INTEGER,
                allowNull: false,
            },
            createdAt: {
                allowNull: false,
                type: Sequelize.DATE,
            },
            updatedAt: {
                allowNull: false,
                type: Sequelize.DATE,
            },
        });
    },
    async down(queryInterface, Sequelize) {
        await queryInterface.dropTable("order_items");
    },
};
