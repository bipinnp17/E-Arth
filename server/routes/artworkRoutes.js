import express from "express";
import { protect, adminOnly } from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";
import { uploadArtworkImage } from "../controllers/imageController.js";
import { createArtwork,
    createPersonalArtwork,
    getMyArtworks,
    getPublicArtworks,
    updateArtwork,
    deleteArtwork,
    getPendingArtworks,
    approveArtwork,
    rejectArtwork,
    getArtworkStats,
    getPersonalArtworks
 } from "../controllers/artworkController.js";

const router = express.Router();

router.get(
    "/admin/stats",
    protect,
    adminOnly,
    getArtworkStats
);


//public approved artworks
router.get("/", getPublicArtworks)
router.get("/personal", getPersonalArtworks);

router.get(
    "/admin/pending",
    protect,
    adminOnly,
    getPendingArtworks
);

//only logged user submit the work
router.get("/my", protect, getMyArtworks);
router.post("/", protect, createArtwork);
router.post(
    "/personal",
    protect,
    adminOnly,
    createPersonalArtwork
);
router.post(
    "/upload",
    protect,
    upload.single("image"),
    uploadArtworkImage
);
router.patch(
    "/admin/:id/approve",
    protect,
    adminOnly,
    approveArtwork
);

router.patch(
    "/admin/:id/reject",
    protect,
    adminOnly,
    rejectArtwork
);
router.patch("/:id", protect, updateArtwork);
router.delete("/:id", protect, deleteArtwork);

export default router;
