import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { authorizeRole } from "../middleware/authorizeRole.js";
import { getAllUsers } from "../controllers/userController.js";
import {
    getPendingArtworks,
    approveArtwork,
    rejectArtwork
} from "../controllers/adminArtworkController.js";
const router = express.Router();

router.use(protect, authorizeRole("admin"));

router.get("/artworks/pending", getPendingArtworks);

router.get("/users", getAllUsers);

//all below routes require an admin account
router.use(protect, authorizeRole("admin"));

//approve artwork
router.patch("/artworks/:id/approve", approveArtwork);

//reject
router.patch("/artworks/:id/reject", rejectArtwork);

export default router;