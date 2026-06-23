module.exports = {
    async up(queryInterface) {
        await queryInterface.bulkInsert("order_items", [
            {
                id: 1,
                order_id: "ORD-2026001",
                menu_id: 1,
                menu_name: "Ayam Geprek",
                qty: 2,
                subtotal_price: 32000,
                createdAt: new Date(),
                updatedAt: new Date(),
            },

            {
                id: 2,
                order_id: "ORD-2026002",
                menu_id: 5,
                menu_name: "Nasi Goreng Gila",
                qty: 1,
                subtotal_price: 18000,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
            {
                id: 3,
                order_id: "ORD-2026002",
                menu_id: 3,
                menu_name: "Es Teh",
                qty: 1,
                subtotal_price: 5000,
                createdAt: new Date(),
                updatedAt: new Date(),
            },

            {
                id: 4,
                order_id: "ORD-2026003",
                menu_id: 2,
                menu_name: "Mie Ayam Bakso",
                qty: 1,
                subtotal_price: 17000,
                createdAt: new Date(),
                updatedAt: new Date(),
            },

            {
                id: 5,
                order_id: "ORD-2026004",
                menu_id: 4,
                menu_name: "Kopi Susu",
                qty: 1,
                subtotal_price: 12000,
                createdAt: new Date(),
                updatedAt: new Date(),
            },

            {
                id: 6,
                order_id: "ORD-2026005",
                menu_id: 1,
                menu_name: "Ayam Geprek",
                qty: 1,
                subtotal_price: 15000,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
        ]);
    },

    async down(queryInterface) {
        await queryInterface.bulkDelete("order_items", null, {});
    },
};
