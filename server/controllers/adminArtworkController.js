import mongoose from "mongoose";
import Artwork from "../models/Artwork.js";

export const getPendingArtworks = async (req, res) => {
    try {
        const artworks = await Artwork.find({
            status: "pending"
        })
        .populate("artist", "username email")
        .sort({ createdAt: -1 });
        return res.status(200).json({
            success: true,
            count: artworks.length,
            data: { artworks }
        });
    } catch (error) {
        console.error("Get pending artworks error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to retrieve pending artworks."
        });
    }
};
//approve an artwork
export const approveArtwork = async (req, res) => {
    try{
        const { id } = req.params;
        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid work ID."
            });
        }
        const artwork = await Artwork.findById(id);

        if (!artwork){
            return res.status(404).json({
                success: false,
                message: "Artwork not found."
            });
        }

        artwork.status = "approved";
        artwork.rejectionReason = "";
        
        await artwork.save();

        return res.status(200).json({
            success: true, 
            message: "artwork approved successfully!",
            data: { artwork }
        });

    }catch (error) {
        console.error("Approve artwork error:", error);
        return res.status(500).json({
            success: false,
            message: "An unexpected error cccured while approving artwork."
        });
    }
};

//reject an artwork
export const rejectArtwork = async (req, res) => {
    try{
        const {id } = req.params;
        const { reason } = req.body || {};

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid artwork ID."
            });
        }

        if (!reason || !reason.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please provide a rejection reason."
            });
        }

        const artwork = await Artwork.findById(id);

        if (!artwork){
            return res.status(404).json({
                success: false,
                message: "Artwork not found."
            });
        }
        artwork.status = "rejected";
        artwork.rejectionReason = reason.trim();

        await artwork.save();

        return res.status(200).json({
            success: true,
            message: "Artwork rejected successfully!",
            data: { artwork }
        });
    } catch (error) {
        console.error("Reject artwork error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to reject artwork."
        });
    }
};