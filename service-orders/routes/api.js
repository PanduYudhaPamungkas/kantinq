const express = require("express");
const router = express.Router();
const BuyerOrderController = require("../controllers/BuyerOrderController");
const SellerOrderController = require("../controllers/SellerOrderController");

// ROUTE AREA PEMBELI (BUYER)
router.post("/buyer/orders", BuyerOrderController.createOrder);
router.get("/buyer/orders", BuyerOrderController.getBuyerOrders);
router.get("/buyer/orders/:id", BuyerOrderController.getOrderById);
router.put("/buyer/orders/:id/cancel", BuyerOrderController.cancelOrder);

// ROUTE AREA PENJUAL (SELLER)
router.get("/seller/orders", SellerOrderController.getSellerOrders);
router.put(
    "/seller/orders/:id/status",
    SellerOrderController.updateOrderStatus,
);
router.get("/seller/orders/:id", SellerOrderController.getSellerOrderById);

module.exports = router;
