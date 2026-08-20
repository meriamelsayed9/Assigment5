const { User } = require("../models/associations");


const createUser = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        const existingUser = await User.findOne({
            where: { email },
        });

        if (existingUser) {
            return res.status(409).json({
                message: "Email already exists",
            });
        }


        const user = User.build({
            name,
            email,
            password,
            role,
        });


        await user.save();

        res.status(201).json({
            message: "User created successfully",
            user,
        });
    } catch (error) {
        res.status(400).json({
            message: "Validation error",
            error: error.message,
        });
    }
};



const updateUser = async (req, res) => {
    try {
        const { id } = req.params;

        const user = await User.findByPk(id);

        if (user) {
            await user.update(req.body, {
                validate: false,
            });
        } else {
            await User.create(
                {
                    id,
                    ...req.body,
                },
                {
                    validate: false,
                }
            );
        }

        res.status(200).json({
            message: "User created or updated successfully",
        });
    } catch (error) {
        res.status(400).json({
            message: "Validation error",
            error: error.message,
        });
    }
};


const getUserByEmail = async (req, res) => {
    try {
        const { email } = req.query;

        if (!email) {
            return res.status(400).json({
                message: "Email is required",
            });
        }

        const user = await User.findOne({
            where: { email },
        });

        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({
            message: "Failed to find user",
            error: error.message,
        });
    }
};



const getUserById = async (req, res) => {
    try {
        const { id } = req.params;

        const user = await User.findByPk(id, {
            attributes: {
                exclude: ["role"],
            },
        });

        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({
            message: "Failed to find user",
            error: error.message,
        });
    }
};


module.exports = {
    createUser,
    updateUser,
    getUserByEmail,
    getUserById,
};