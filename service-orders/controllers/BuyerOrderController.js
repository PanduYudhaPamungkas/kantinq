const { Order, OrderItem, OrderItemModifier, sequelize } = require("../models");

class BuyerOrderController {
    // POST: Membuat Pesanan Baru (Buyer)
    static async createOrder(req, res) {
        const { seller_id, items, notes } = req.body;
        const buyer_id = req.header("x-user-id");

        console.log("CEK HEADER MASUK:", req.headers);
        console.log("BUYER ID:", buyer_id);

        if (
            !seller_id ||
            !items ||
            !Array.isArray(items) ||
            items.length === 0
        ) {
            return res.status(422).json({
                status: "error",
                message: "Validasi gagal: seller_id dan items wajib diisi.",
            });
        }
        const t = await sequelize.transaction();

        try {
            let total_amount = 0;
            items.forEach((item) => {
                total_amount += item.subtotal_price;
            });

            const order = await Order.create(
                {
                    buyer_id,
                    seller_id,
                    total_amount,
                    status: "PENDING",
                    notes: notes || null,
                },
                { transaction: t },
            );
            for (const item of items) {
                const orderItem = await OrderItem.create(
                    {
                        order_id: order.id,
                        menu_id: item.menu_id,
                        menu_name: item.menu_name,
                        qty: item.qty,
                        subtotal_price: item.subtotal_price,
                    },
                    { transaction: t },
                );
                if (
                    item.modifiers &&
                    Array.isArray(item.modifiers) &&
                    item.modifiers.length > 0
                ) {
                    const modifiersData = item.modifiers.map((mod) => ({
                        order_item_id: orderItem.id,
                        modifier_id: mod.modifier_id,
                        modifier_name: mod.modifier_name, // Snapshot
                    }));

                    await OrderItemModifier.bulkCreate(modifiersData, {
                        transaction: t,
                    });
                }
            }
            await t.commit();
            const createdOrder = await Order.findByPk(order.id, {
                include: [
                    {
                        model: OrderItem,
                        as: "items",
                        include: [
                            {
                                model: OrderItemModifier,
                                as: "modifiers",
                            },
                        ],
                    },
                ],
            });

            return res.status(201).json({
                status: "success",
                message:
                    "Pesanan berhasil dibuat, menunggu konfirmasi penjual.",
                data: createdOrder,
            });
        } catch (error) {
            await t.rollback();
            return res.status(500).json({
                status: "error",
                message: "Gagal membuat pesanan: " + error.message,
            });
        }
    }

    // GET: Melihat Riwayat Pesanan Sendiri (Buyer)
    static async getBuyerOrders(req, res) {
        try {
            const buyer_id = req.header("x-user-id");

            const orders = await Order.findAll({
                where: { buyer_id },
                order: [["createdAt", "DESC"]],
                include: [
                    {
                        model: OrderItem,
                        as: "items",
                        include: [
                            { model: OrderItemModifier, as: "modifiers" },
                        ],
                    },
                ],
            });

            return res.status(200).json({
                status: "success",
                message: "Berhasil mengambil riwayat pesanan Anda.",
                data: orders,
            });
        } catch (error) {
            return res.status(500).json({
                status: "error",
                message: "Gagal mengambil riwayat pesanan: " + error.message,
            });
        }
    }

    // GET: Melihat Detail Satu Pesanan Sendiri (Buyer)
    static async getOrderById(req, res) {
        try {
            const { id } = req.params;
            const buyer_id = req.header("x-user-id");

            const order = await Order.findOne({
                where: { id, buyer_id },
                include: [
                    {
                        model: OrderItem,
                        as: "items",
                        include: [
                            { model: OrderItemModifier, as: "modifiers" },
                        ],
                    },
                ],
            });

            if (!order) {
                return res.status(404).json({
                    status: "error",
                    message: "Pesanan tidak ditemukan atau bukan milik Anda.",
                });
            }

            return res.status(200).json({
                status: "success",
                message: "Berhasil mengambil detail pesanan.",
                data: order,
            });
        } catch (error) {
            return res.status(500).json({
                status: "error",
                message: "Gagal mengambil detail pesanan: " + error.message,
            });
        }
    }

    // PUT: Membatalkan Pesanan Sendiri (Buyer)
    static async cancelOrder(req, res) {
        try {
            const { id } = req.params;
            const buyer_id = req.header("x-user-id");

            // Cari pesanan
            const order = await Order.findOne({ where: { id, buyer_id } });

            if (!order) {
                return res.status(404).json({
                    status: "error",
                    message: "Pesanan tidak ditemukan.",
                });
            }
            if (order.status !== "PENDING") {
                return res.status(400).json({
                    status: "error",
                    message:
                        "Gagal membatalkan: Pesanan sudah mulai dimasak atau sudah selesai oleh kantin.",
                });
            }
            order.status = "CANCELLED";
            await order.save();

            return res.status(200).json({
                status: "success",
                message: `Pesanan ${id} berhasil Anda batalkan.`,
                data: {
                    id: order.id,
                    status: order.status,
                },
            });
        } catch (error) {
            return res.status(500).json({
                status: "error",
                message: "Gagal membatalkan pesanan: " + error.message,
            });
        }
    }
}

module.exports = BuyerOrderController;
