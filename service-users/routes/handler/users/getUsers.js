const { Users } = require("../../../models");

module.exports = async (req, res) => {
    const currentUserRole = req.headers["x-user-role"];

    if (currentUserRole !== "admin") {
        return res.status(403).json({
            status: "error",
            message:
                "Akses ditolak! Hanya admin yang diizinkan melihat daftar pengguna.",
        });
    }

    const userIds = req.query.user_ids || [];

    const sqlOptions = {
        attributes: ["id", "name", "email", "role"],
    };

    if (userIds.length) {
        sqlOptions.where = {
            id: userIds,
        };
    }

    const users = await Users.findAll(sqlOptions);

    if (!users || users.length === 0) {
        return res.status(404).json({
            status: "error",
            message: "users not found",
        });
    }

    return res.json({
        status: "success",
        data: users,
    });
};
