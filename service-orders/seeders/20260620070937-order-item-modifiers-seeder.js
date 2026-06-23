module.exports = {
    async up(queryInterface) {
        await queryInterface.bulkInsert("order_item_modifiers", [
            {
                id: 1,
                order_item_id: 1,
                modifier_id: 1,
                modifier_name: "Nasi Putih",
            },
            {
                id: 2,
                order_item_id: 1,
                modifier_id: 6,
                modifier_name: "Extra Pedas",
            },

            {
                id: 3,
                order_item_id: 2,
                modifier_id: 5,
                modifier_name: "Pedas",
            },

            {
                id: 4,
                order_item_id: 3,
                modifier_id: 11,
                modifier_name: "Less Sugar",
            },
            {
                id: 5,
                order_item_id: 3,
                modifier_id: 13,
                modifier_name: "Dengan Es",
            },

            {
                id: 6,
                order_item_id: 4,
                modifier_id: 9,
                modifier_name: "Bakso Urat",
            },

            {
                id: 7,
                order_item_id: 5,
                modifier_id: 10,
                modifier_name: "Normal",
            },
            {
                id: 8,
                order_item_id: 5,
                modifier_id: 14,
                modifier_name: "Tanpa Es",
            },

            {
                id: 9,
                order_item_id: 6,
                modifier_id: 2,
                modifier_name: "Tanpa Nasi",
            },
            {
                id: 10,
                order_item_id: 6,
                modifier_id: 3,
                modifier_name: "Tidak Pedas",
            },
        ]);
    },

    async down(queryInterface) {
        await queryInterface.bulkDelete("order_item_modifiers", null, {});
    },
};
