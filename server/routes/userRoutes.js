import express from "express";
import Users from "../models/User.js";
import User from "../models/User.js";

const router = express.Router();

router.get("/community", async (req, res) => {
    try {
        const [users, totalMembers] = await Promise.all([
            User.find({})
                .select("username role")
                .select({ role: 1, username: 1 })
                .lean(),
                
            User.countDocuments()

        ]);

        users.sort((a,b) => {
            if (a.role === "admin" && b.role !== "admin") return -1;
            if (a.role !== "admin" && b.role === "admin") return 1;
            return a.username.localeCompare(b.username);

        });
        res.status(200).json({
            success: true,
            totalMembers,
            users
        });

    } catch (error) {
        console.error("Error loading community members:", error);

        res.status(500).json({
            success:false,
            message: "Unable to load community members."
        });
    }
});
export default router;