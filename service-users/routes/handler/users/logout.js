const { Users, RefreshToken } = require("../../../models");

module.exports = async (req, res) => {
    const currentUserId = req.headers["x-user-id"];

    if (!currentUserId) {
        return res.status(401).json({
            status: "error",
            message: "Unauthorized",
        });
    }

    const user = await Users.findByPk(currentUserId);

    if (!user) {
        return res.status(404).json({
            status: "error",
            message: "user not found",
        });
    }

    await RefreshToken.destroy({
        where: {
            user_id: currentUserId,
        },
    });

    return res.json({
        status: "success",
        message: "Refresh token revoked successfully",
    });
};
