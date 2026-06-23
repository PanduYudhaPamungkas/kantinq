"use strict";
const bcrypt = require("bcrypt");

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.bulkInsert(
            "users",
            [
                {
                    name: "Admin KantinQ",
                    email: "admin@kantinq.com",
                    password: await bcrypt.hash("12345678", 10),
                    role: "admin",
                    createdAt: new Date(),
                    updatedAt: new Date(),
                },
                {
                    name: "Pandu Yudha Pamungkas",
                    email: "pnduyuhdpmngkas@kantinq.com",
                    password: await bcrypt.hash("12345678", 10),
                    role: "buyer",
                    createdAt: new Date(),
                    updatedAt: new Date(),
                },
                {
                    name: "Kantin Bu Mi",
                    email: "penjual@kantinq.com",
                    password: await bcrypt.hash("12345678", 10),
                    role: "seller",
                    createdAt: new Date(),
                    updatedAt: new Date(),
                },
            ],
            {},
        );
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.bulkDelete("users", null, {});
    },
};
