import express from "express";
import { protect } from "../middleware/authMiddleware.js";

import {
    getOrCreateConversation,
    getConversations,
    getMessages,
    sendMessage,
    getUnreadCount
} from "../controllers/messageController.js";

const router = express.Router();

router.post("/conversation", protect, getOrCreateConversation);
router.get("/conversations", protect, getConversations);
router.get("/unread-count", protect, getUnreadCount);
router.get("/:conversationId", protect, getMessages);
router.post("/:conversationId", protect, sendMessage);

export default router;


