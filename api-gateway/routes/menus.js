const express = require("express");
const router = express.Router();
const { createProxyMiddleware } = require("http-proxy-middleware");
const { verifyAndInjectHeader } = require("../middlewares/auth");

// Area Buyer (Melihat Menu)
router.use(
    "/api/buyer/menus",
    verifyAndInjectHeader(["buyer"]),
    createProxyMiddleware({
        target: process.env.URL_SERVICE_MENUS,
        changeOrigin: true,
        pathRewrite: (path, req) => req.originalUrl,
    }),
);

// Area Seller (Manajemen Menu)
router.use(
    "/api/seller/menus",
    verifyAndInjectHeader(["seller"]),
    createProxyMiddleware({
        target: process.env.URL_SERVICE_MENUS,
        changeOrigin: true,
        pathRewrite: (path, req) => req.originalUrl,
    }),
);

// Area Seller (Manajemen  Modifiers)
router.use(
    "/api/seller/modifiers",
    verifyAndInjectHeader(["seller"]),
    createProxyMiddleware({
        target: process.env.URL_SERVICE_MENUS,
        changeOrigin: true,
        pathRewrite: (path, req) => req.originalUrl,
    }),
);

module.exports = router;
