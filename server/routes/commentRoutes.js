import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import {
    createComment, 
    getArtworkComments,
    deleteComment
} from "../controllers/commentController.js";

const router = express.Router();

router.get("/:artworkId", getArtworkComments);

router.post("/:artworkId", protect, createComment);

router.delete("/:commentId", protect, deleteComment);

export default router;