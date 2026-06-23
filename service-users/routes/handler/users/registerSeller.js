const bcrypt = require("bcrypt");
const { Users } = require("../../../models"); // Pastikan 'User' sesuai dengan nama yang berhasil di file login Anda
const Validator = require("fastest-validator");
const v = new Validator();

module.exports = async (req, res) => {
    const currentUserRole = req.headers["x-user-role"];

    if (currentUserRole !== "admin") {
        return res.status(403).json({
            status: "error",
            message:
                "Akses ditolak! Hanya admin yang dapat mendaftarkan akun seller.",
        });
    }

    const schema = {
        name: "string|empty:false",
        email: "email|empty:false",
        password: "string|min:6",
    };

    const validate = v.validate(req.body, schema);

    if (validate.length) {
        return res.status(400).json({
            status: "error",
            message: validate,
        });
    }

    // Cek apakah email sudah terpakai
    const user = await Users.findOne({
        where: { email: req.body.email },
    });

    if (user) {
        return res.status(409).json({
            status: "error",
            message: "email already exist",
        });
    }

    // Hash password yang diberikan oleh Admin
    const password = await bcrypt.hash(req.body.password, 10);

    // Buat akun dengan role 'seller'
    const data = {
        name: req.body.name,
        email: req.body.email,
        password,
        role: "seller", // Hardcode menjadi seller
    };

    const createdUser = await Users.create(data);

    return res.json({
        status: "success",
        message: "Akun Seller berhasil dibuat oleh Admin",
        data: {
            id: createdUser.id,
            name: createdUser.name,
            email: createdUser.email,
            role: createdUser.role,
        },
    });
};
