module.exports = {
    async up(queryInterface) {
        await queryInterface.bulkInsert("orders", [
            {
                id: "ORD-2026001",
                buyer_id: 2,
                seller_id: 3,
                total_amount: 32000,
                status: "PENDING",
                notes: "Sambalnya dipisah",
                createdAt: new Date(),
                updatedAt: new Date(),
            },
            {
                id: "ORD-2026002",
                buyer_id: 4,
                seller_id: 3,
                total_amount: 23000,
                status: "PROCESSING",
                notes: null,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
            {
                id: "ORD-2026003",
                buyer_id: 2,
                seller_id: 3,
                total_amount: 17000,
                status: "READY_FOR_PICKUP",
                notes: "Tanpa sendok",
                createdAt: new Date(),
                updatedAt: new Date(),
            },
            {
                id: "ORD-2026004",
                buyer_id: 4,
                seller_id: 3,
                total_amount: 12000,
                status: "COMPLETED",
                notes: null,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
            {
                id: "ORD-2026005",
                buyer_id: 2,
                seller_id: 3,
                total_amount: 15000,
                status: "CANCELLED",
                notes: "Bahan habis",
                createdAt: new Date(),
                updatedAt: new Date(),
            },
        ]);
    },

    async down(queryInterface) {
        await queryInterface.bulkDelete("orders", null, {});
    },
};
