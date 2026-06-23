const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { Users } = require("../../../models");
const Validator = require("fastest-validator");
const v = new Validator();

module.exports = async (req, res) => {
    const schema = {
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

    const user = await Users.findOne({
        where: { email: req.body.email },
    });

    if (!user) {
        return res.status(404).json({
            status: "error",
            message: "user not found",
        });
    }

    const isPasswordValid = await bcrypt.compare(
        req.body.password,
        user.password,
    );

    if (!isPasswordValid) {
        return res.status(401).json({
            status: "error",
            message: "Wrong Password",
        });
    }

    // Pembuatan JWT untuk KantinQ
    const token = jwt.sign(
        { id: user.id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: "1d" },
    );

    res.json({
        status: "success",
        data: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
        },
        token: token,
    });
};
