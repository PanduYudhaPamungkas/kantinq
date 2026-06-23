require("dotenv").config();

const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const gatewayRoutes = require("./routes/index");
const app = express();

app.use(cors());
app.use(morgan("dev"));
app.use("/", gatewayRoutes);
app.use((req, res) => {
    res.status(404).json({
        status: "error",
        message: "Endpoint API Gateway tidak ditemukan.",
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`API GATEWAY AKTIF DI PORT ${PORT}`);
});
