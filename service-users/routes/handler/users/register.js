const bcrypt = require("bcrypt");
const { Users } = require("../../../models");
const Validator = require("fastest-validator");
const v = new Validator();

module.exports = async (req, res) => {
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

    const user = await Users.findOne({
        where: { email: req.body.email },
    });

    if (user) {
        return res.status(409).json({
            status: "error",
            message: "email already exist",
        });
    }

    const password = await bcrypt.hash(req.body.password, 10);

    const data = {
        name: req.body.name,
        email: req.body.email,
        password,
        role: "buyer",
    };

    const createdUser = await Users.create(data);

    return res.json({
        status: "success",
        data: {
            id: createdUser.id,
            name: createdUser.name,
            role: createdUser.role,
        },
    });
};
