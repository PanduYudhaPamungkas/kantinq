const { Order, OrderItem, OrderItemModifier, sequelize } = require("../models");

class SellerOrderController {
    // GET: Melihat Daftar Pesanan Masuk (Seller)
    static async getSellerOrders(req, res) {
        try {
            const seller_id = req.header("x-user-id");

            const orders = await Order.findAll({
                where: { seller_id },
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
                message: "Berhasil mengambil daftar pesanan masuk.",
                data: orders,
            });
        } catch (error) {
            return res.status(500).json({
                status: "error",
                message: "Gagal mengambil data pesanan: " + error.message,
            });
        }
        try {
            for (const item of items) {
                // Order Service bertindak sebagai klien, menembak API Menu Service (Laravel)
                const response = await fetch(
                    `http://localhost:8000/api/menus/${item.menu_id}`,
                );

                if (response.ok) {
                    const menuData = await response.json();
                    console.log(
                        `Validasi sukses: Menu ${menuData.name} tersedia.`,
                    );
                } else {
                    console.warn(
                        `Menu ID ${item.menu_id} tidak divalidasi, tapi proses dilanjutkan (Mode Demo).`,
                    );
                }
            }
        } catch (error) {
            console.error(
                "Gagal menghubungi Menu Service (Laravel mati/port berbeda).",
                error.message,
            );
            // Aplikasi TIDAK akan return error 500 di sini, pesanan tetap aman dilanjutkan!
        }
    }

    // PUT: Mengubah Status Pesanan (Seller)
    static async updateOrderStatus(req, res) {
        try {
            const { id } = req.params;
            const { status } = req.body;
            const seller_id = req.header("x-user-id");

            const allowedStatuses = [
                "PENDING",
                "PROCESSING",
                "READY_FOR_PICKUP",
                "COMPLETED",
                "CANCELLED",
            ];
            if (!allowedStatuses.includes(status)) {
                return res.status(400).json({
                    status: "error",
                    message: `Status tidak valid. Gunakan: ${allowedStatuses.join(", ")}`,
                });
            }
            const order = await Order.findOne({ where: { id, seller_id } });

            if (!order) {
                return res.status(404).json({
                    status: "error",
                    message:
                        "Pesanan tidak ditemukan atau Anda tidak berhak mengubahnya.",
                });
            }
            order.status = status;
            await order.save();

            return res.status(200).json({
                status: "success",
                message: `Status pesanan ${id} berhasil diubah menjadi ${status}`,
                data: {
                    id: order.id,
                    status: order.status,
                },
            });
        } catch (error) {
            return res.status(500).json({
                status: "error",
                message: "Gagal mengubah status pesanan: " + error.message,
            });
        }
    }

    // GET: Melihat Detail Pesanan Masuk (Seller)
    static async getSellerOrderById(req, res) {
        try {
            const { id } = req.params;
            const seller_id = req.header("x-user-id");

            const order = await Order.findOne({
                where: { id, seller_id },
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
                    message:
                        "Pesanan tidak ditemukan atau bukan milik warung Anda.",
                });
            }

            return res.status(200).json({
                status: "success",
                message: "Berhasil mengambil detail pesanan masuk.",
                data: order,
            });
        } catch (error) {
            return res.status(500).json({
                status: "error",
                message: "Gagal mengambil detail pesanan: " + error.message,
            });
        }
    }
}

module.exports = SellerOrderController;
