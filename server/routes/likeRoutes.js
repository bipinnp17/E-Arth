import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import {
    likeArtwork,
    unlikeArtwork,
    getArtworkLikeStatus
} from "../controllers/likeController.js";

const router = express.Router();

router.get("/:artworkId", getArtworkLikeStatus);

router.post("/:artworkId", protect, likeArtwork);

router.delete("/:artworkId", protect, unlikeArtwork);

export default router;