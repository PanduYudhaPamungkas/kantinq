const { Users } = require("../../../models");

module.exports = async (req, res) => {
    const id = req.params.id;
    const currentUserId = req.headers["x-user-id"];
    const currentUserRole = req.headers["x-user-role"];

    if (currentUserRole !== "admin" && currentUserId !== id) {
        return res.status(403).json({
            status: "error",
            message:
                "Akses ditolak! Anda hanya diizinkan melihat data profil Anda sendiri.",
        });
    }

    const user = await Users.findByPk(id, {
        attributes: ["id", "name", "email", "role"],
    });

    if (!user) {
        return res.status(404).json({
            status: "error",
            message: "user not found",
        });
    }

    return res.json({
        status: "success",
        data: user,
    });
};
