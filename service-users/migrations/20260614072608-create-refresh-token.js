"use strict";
/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable("refresh_tokens", {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER,
            },
            token: {
                type: Sequelize.TEXT,
            },
            user_id: {
                type: Sequelize.INTEGER,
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
        await queryInterface.addConstraint("refresh_tokens", {
            type: "foreign key",
            fields: ["user_id"],
            name: "REFRESH_TOKENS_USER_ID",
            references: {
                table: "users",
                field: "id",
            },
        });
    },
    async down(queryInterface, Sequelize) {
        await queryInterface.dropTable("refresh_tokens");
    },
};
