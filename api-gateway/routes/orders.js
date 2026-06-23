const express = require("express");
const router = express.Router();
const { createProxyMiddleware } = require("http-proxy-middleware");
const { verifyAndInjectHeader } = require("../middlewares/auth");

router.use(
    "/api/buyer",
    verifyAndInjectHeader(["buyer"]),
    createProxyMiddleware({
        target: process.env.URL_SERVICE_ORDERS,
        changeOrigin: true,
        pathRewrite: (path, req) => req.originalUrl,
    }),
);

router.use(
    "/api/seller",
    verifyAndInjectHeader(["seller"]),
    createProxyMiddleware({
        target: process.env.URL_SERVICE_ORDERS,
        changeOrigin: true,
        pathRewrite: (path, req) => req.originalUrl,
    }),
);

router.use(
    "/api/admin",
    verifyAndInjectHeader(["admin"]),
    createProxyMiddleware({
        target: process.env.URL_SERVICE_ORDERS,
        changeOrigin: true,
        pathRewrite: (path, req) => req.originalUrl,
    }),
);

module.exports = router;
