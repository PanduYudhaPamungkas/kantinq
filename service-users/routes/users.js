const express = require("express");
const router = express.Router();

// PERBAIKAN DI SINI: Gunakan ./ karena folder handler bersebelahan dengan file users.js
const usersHandler = require("./handler/users");

// Endpoint ini langsung mengeksekusi logika dari folder handler
router.post("/register", usersHandler.register);
router.post("/login", usersHandler.login);
router.post("/register-seller", usersHandler.registerSeller);
router.get("/", usersHandler.getUsers);
router.get("/:id", usersHandler.getUser);
router.put("/:id", usersHandler.update);
router.post("/logout", usersHandler.logout);

module.exports = router;
