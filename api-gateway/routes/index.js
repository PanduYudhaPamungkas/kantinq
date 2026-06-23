require("dotenv").config();
const express = require("express");
const router = express.Router();

const usersRoutes = require("./users");
const menusRoutes = require("./menus");
const ordersRoutes = require("./orders");

router.use("/", usersRoutes);
router.use("/", menusRoutes);
router.use("/", ordersRoutes);

module.exports = router;
