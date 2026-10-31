import mongoose from "mongoose";
import Comment from "../models/Comment.js";
import Artwork from "../models/Artwork.js";

export const createComment = async (req, res) => {
    try {
        const { artworkId } = req.params;
        const { text } = req.body;

        if (!mongoose.isValidObjectId(artworkId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid artwork ID."
            });

        }
        if (typeof text !== "string" || !text.trim()) {
            return res.status(400).json({
                success: false,
                message: "Comment text is required."
            });
        }
        if (text.trim().length > 1000) {
            return res.status(400).json({
                success: false,
                message: "Comment cannot exceed 1000 characters."
            });
        }

        const artwork = await Artwork.findOne({
            _id: artworkId,
            status: "approved"
        });

        if (!artwork) {
            return res.status(404).json({
                success: false,
                message: "Approved artwork not found."
            });
        }
        const comment = await Comment.create({
            user: req.user.id,
            artwork: artworkId,
            text: text.trim()
        });
        await comment.populate("user", "username");

        return res.status(201).json({
            success: true,
            message: "Comment added successfully!",
            data: {
                comment
            }
        });
    } catch (error) {
        console.error("Create comment error:", error.message);
        return res.status(500).json({
            success: false,
            message: "Failed to add comment."
        });
    }

};

export const getArtworkComments = async (req, res) => {
    try {
        const { artworkId } = req.params;

        if (!mongoose.isValidObjectId(artworkId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid artwork ID."
            });

        }
        const artwork = await Artwork.findOne({
            _id: artworkId,
            status: "approved"
        });

        if (!artwork) {
            return res.status(404).json({
                success: false,
                message: "Approved artwork not found."
            });
        }
        const comments = await Comment.find({
            artwork:artworkId
        })
        .populate("user", "username")
        .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: comments.length,
            data: {
                comments
            }
        });
    } catch (error) {
        console.error("Get comments error:", error.message);
        return res.status(500).json({
            success: false,
            message: "Failed to retrieve comments."
        });
    }
};

export const deleteComment = async (req, res) => {
    try {
        const { commentId } = req.params;

        if (!mongoose.isValidObjectId(commentId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid comment ID."
            });

        }
        const comment = await Comment.findById(commentId);

        if(!comment){
            return res.status(404).json({
                success: false,
                message: "Comment not found."
            });
        }
        if  (comment.user.toString() !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: "You can only delete your own comments."
            });
        }
        await comment.deleteOne();
        return res.status(200).json({
            success: true,
            message: "Comment deleted successfully!"
        });
    } catch (error) {
        console.error("Delete comment error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to delete comment."
        });
    }

};