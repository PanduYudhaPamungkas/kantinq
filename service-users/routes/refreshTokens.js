const express = require("express");
const router = express.Router();
const refreshTokensHandler = require("./handler/refresh-tokens");

// Endpoint: POST /refresh_tokens
router.post("/", refreshTokensHandler.create);

// Endpoint: GET /refresh_tokens?refresh_token=...
router.get("/", refreshTokensHandler.getToken);

module.exports = router;
