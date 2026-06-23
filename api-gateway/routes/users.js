const express = require("express");
const router = express.Router();
const { createProxyMiddleware } = require("http-proxy-middleware");
const { verifyAndInjectHeader } = require("../middlewares/auth");

// Area Publik (Tanpa Auth)
router.post(
    "/users/register",
    createProxyMiddleware({
        target: process.env.URL_SERVICE_USERS,
        changeOrigin: true,
    }),
);

router.post(
    "/users/login",
    createProxyMiddleware({
        target: process.env.URL_SERVICE_USERS,
        changeOrigin: true,
    }),
);

// Area Khusus Admin
router.post(
    "/users/register-seller",
    verifyAndInjectHeader(["admin"]),
    createProxyMiddleware({
        target: process.env.URL_SERVICE_USERS,
        changeOrigin: true,
    }),
);

router.get(
    "/users",
    verifyAndInjectHeader(["admin"]),
    createProxyMiddleware({
        target: process.env.URL_SERVICE_USERS,
        changeOrigin: true,
    }),
);

// Area Privat Umum (Bisa diakses semua role yang sedang login)
router.post(
    "/users/logout",
    verifyAndInjectHeader([]),
    createProxyMiddleware({
        target: process.env.URL_SERVICE_USERS,
        changeOrigin: true,
    }),
);

router.get(
    "/users/:id",
    verifyAndInjectHeader([]),
    createProxyMiddleware({
        target: process.env.URL_SERVICE_USERS,
        changeOrigin: true,
    }),
);

router.put(
    "/users/:id",
    verifyAndInjectHeader([]),
    createProxyMiddleware({
        target: process.env.URL_SERVICE_USERS,
        changeOrigin: true,
    }),
);

// GET /refresh_tokens (Wajib PUBLIK / Tanpa verifyAndInjectHeader)
router.get(
    "/refresh_tokens",
    createProxyMiddleware({
        target: process.env.URL_SERVICE_USERS,
        changeOrigin: true,
    }),
);

// POST /refresh_tokens (Wajib PRIVAT / Pakai verifyAndInjectHeader)
router.post(
    "/refresh_tokens",
    verifyAndInjectHeader([]),
    createProxyMiddleware({
        target: process.env.URL_SERVICE_USERS,
        changeOrigin: true,
    }),
);

module.exports = router;
