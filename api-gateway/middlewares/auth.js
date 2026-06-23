require("dotenv").config();

const jwt = require("jsonwebtoken");

const verifyAndInjectHeader = (allowedRoles = []) => {
    return (req, res, next) => {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                status: "error",
                message: "Gateway: Token tidak ditemukan!",
            });
        }

        const token = authHeader.split(" ")[1];

        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            if (
                allowedRoles.length > 0 &&
                !allowedRoles.includes(decoded.role)
            ) {
                return res.status(403).json({
                    status: "error",
                    message: `Gateway: Akses ditolak untuk role ${decoded.role}!`,
                });
            }

            req.headers["x-user-id"] = decoded.id.toString();
            req.headers["x-user-role"] = decoded.role;

            next();
        } catch (error) {
            return res.status(401).json({
                status: "error",
                message: "Gateway: Token tidak valid/kedaluwarsa!",
            });
        }
    };
};

module.exports = { verifyAndInjectHeader };
