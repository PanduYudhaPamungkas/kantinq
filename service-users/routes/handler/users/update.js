const bcrypt = require("bcrypt");
const { Users } = require("../../../models");
const Validator = require("fastest-validator");
const v = new Validator();

module.exports = async (req, res) => {
    const schema = {
        name: "string|empty:false|optional",
        email: "email|empty:false|optional",
        old_password: "string|min:6|optional",
        new_password: "string|min:6|optional",
    };

    const validate = v.validate(req.body, schema);

    if (validate.length) {
        return res.status(400).json({
            status: "error",
            message: validate,
        });
    }

    const id = req.params.id;

    const currentUserId = req.headers["x-user-id"];
    const currentUserRole = req.headers["x-user-role"];

    if (currentUserRole !== "admin" && currentUserId !== id) {
        return res.status(403).json({
            status: "error",
            message:
                "Akses ditolak! Anda hanya dapat mengubah profil Anda sendiri.",
        });
    }

    const user = await Users.findByPk(id);

    if (!user) {
        return res.status(404).json({
            status: "error",
            message: "user not found",
        });
    }

    const email = req.body.email;
    if (email) {
        const checkEmail = await Users.findOne({
            where: { email },
        });
        if (checkEmail && email !== user.email) {
            return res.status(409).json({
                status: "error",
                message: "email already exist",
            });
        }
    }

    let password = user.password;

    if (req.body.new_password) {
        if (!req.body.old_password) {
            return res.status(400).json({
                status: "error",
                message:
                    "Anda harus memasukkan old_password untuk membuat password baru",
            });
        }

        const isOldPasswordValid = await bcrypt.compare(
            req.body.old_password,
            user.password,
        );

        if (!isOldPasswordValid) {
            return res.status(401).json({
                status: "error",
                message: "Password lama Anda salah!",
            });
        }

        password = await bcrypt.hash(req.body.new_password, 10);
    }

    const name = req.body.name || user.name;

    await user.update({
        email: email || user.email,
        password,
        name,
    });

    return res.json({
        status: "success",
        message: "Profil berhasil diperbarui",
        data: {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
        },
    });
};
