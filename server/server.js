import express from "express";
import { createServer} from "http";
import { Server } from "socket.io";
import cors from "cors";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { authorizeRole } from "./middleware/authorizeRole.js";
import { protect } from "./middleware/authMiddleware.js";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import artworkRoutes from "./routes/artworkRoutes.js";
import adminArtworkRoutes from "./routes/adminArtworkRoutes.js";
import likeRoutes from "./routes/likeRoutes.js";
import commentRoutes from "./routes/commentRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import messageRoutes from "./routes/messageRoutes.js";


dotenv.config();
const app = express();
const server = createServer(app);

const PORT =process.env.PORT || 5000;

const allowedOrigins = [
    "http://127.0.0.1:3000",
    "http://localhost:3000",
    "https://e-arth17.netlify.app",
    "https://6ae6365a5778dc0f6a72310a--e-arth.netlify.app"
];

app.use(cors({
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    }
}));
const io = new Server(server, {
    cors:{
        origin: allowedOrigins,
        methods: ["GET", "POST"],
    }
});
app.set("io", io);
io.use((socket, next) => {
    try {
        const token = socket.handshake.auth.token;
        if (!token) {
            return next(new Error("Authentication required."));

        }
        const decoded = jwt.verify(token,process.env.JWT_SECRET);

        socket.user = {
            id: decoded.userId,
            role: decoded.role
        };
        next();

    
    } catch (error) {
        next(new Error("Invalid or expired token."));
    }
});
io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    socket.join(socket.user.id);

    socket.on("disconnect", () => {
        console.log("User disconnected:", socket.id);

    });
});
app.use(express.json());
app.use("/api/admin", adminArtworkRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/artworks", artworkRoutes);
app.use("/api/likes", likeRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/users", userRoutes);
app.use("/api/messages", messageRoutes);


app.get("/api/health", (req, res) =>{
    res.status(200).json({
        success: true,
        message: "E-Arth backend is running!"
    });
});
app.get("/api/auth/me", protect, (req, res) => {
    res.status(200).json({
        success:true,
        message: "Authenticated successfully!",
        user: req.user
    });
});
app.get(
    "/api/admin/test",
    protect,
    authorizeRole("admin"),
    (req, res) => {
        res.status(200).json({
            success: true,
            message: "Welcome to the admin area!",
            user: req.user
        });
    }
);

//server start
const startServer = async ()=> {
    await connectDB();
    server.listen(PORT, () => {
    
console.log(`E-Arth server running on http://localhost:${PORT}`);

});
};

startServer();