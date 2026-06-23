"use strict";
/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable("order_item_modifiers", {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER,
            },
            order_item_id: {
                type: Sequelize.INTEGER,
                allowNull: false,
            },
            modifier_id: {
                type: Sequelize.INTEGER,
                allowNull: false,
            },
            modifier_name: {
                type: Sequelize.STRING,
                allowNull: false,
            },
        });
    },
    async down(queryInterface, Sequelize) {
        await queryInterface.dropTable("order_item_modifiers");
    },
};
