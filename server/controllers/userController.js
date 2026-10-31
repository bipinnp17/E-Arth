import User from "../models/User.js";

export const getAllUsers = async (req, res) => {
    try {
        const users = await User.find()
        .select("username email role createdAt")
        .sort({
            createdAt: 1
        });
    users.sort((a,b) => {
        if (a.role === "admin" && b.role !== "admin") return -1;
        if (a.role !== "admin" && b.role === "admin") return 1;

        return 0;
    });
        return res.status(200).json({
            success: true,
            count: users.length,
            data: {
                users
            }
        });
    } catch (error) {
        console.error("Get all users error:", error.message);
        return res.status(500).json({
            success:false,
            message: "Failed to retrieve users."
        });
    }
};