const { Users, RefreshToken } = require("../../../models");
const Validator = require("fastest-validator");
const v = new Validator();

module.exports = async (req, res) => {
    const currentUserId = req.headers["x-user-id"];
    const refreshToken = req.body.refresh_token;

    if (!currentUserId) {
        return res.status(401).json({
            status: "error",
            message: "Unauthorized! Token tidak ditemukan.",
        });
    }

    const schema = {
        refresh_token: "string|empty:false",
    };

    const validate = v.validate(req.body, schema);

    if (validate.length) {
        return res.status(400).json({
            status: "error",
            message: validate,
        });
    }

    const user = await Users.findByPk(currentUserId);

    if (!user) {
        return res.status(404).json({
            status: "error",
            message: "user not found",
        });
    }

    const createdRefreshToken = await RefreshToken.create({
        token: refreshToken,
        user_id: currentUserId,
    });

    return res.json({
        status: "success",
        data: {
            id: createdRefreshToken.id,
        },
    });
};
