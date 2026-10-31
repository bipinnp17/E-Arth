import mongoose from "mongoose";
import Like from "../models/Like.js";
import Artwork from "../models/Artwork.js";
import jwt from "jsonwebtoken";

//like an artwork
export const likeArtwork = async (req, res) => {
    try {
        const { artworkId } = req.params;
        const userId = req.user.id;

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
        const existingLike = await Like.findOne({
            user: userId,
            artwork: artworkId
        });
        if (existingLike) {
            return res.status(409).json({
                success: false,
                message: "You have already liked this artwork."
            });
        }
        await Like.create({
            user: userId,
            artwork: artworkId
        });

        const likeCount = await Like.countDocuments({
            artwork: artworkId
        });
        return res.status(201).json({
            success: true,
            message: "Artwork liked successfully!",
            data: {
                liked: true,
                likeCount
            }
        });
    } catch (error) {
        if (error.code === 10000) {
            return res.status(409).json({
                success:false,
                message: "You have already liked this artwork."
            });
        }
        console.error("Like artwork error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to like artwork."
        });
    }
};

//unlike the artwork
export const unlikeArtwork = async (req, res) => {
    try{
        const { artworkId } = req.params;
        const userId = req.user.id;
        if (!mongoose.isValidObjectId(artworkId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid artwork ID."
            });
        }
        const result = await Like.deleteOne({
            user: userId,
            artwork: artworkId
        });
        if (result.deletedCount === 0) {
            return res.status(404).json({
                success: false,
                message: "You have not liked this artwork."
            });
            
        }
        const likeCount = await Like.countDocuments({
                artwork: artworkId
            });
            return res.status(200).json({
                success: true,
                message:"Artwork unliked successfully!",
                data: {
                    liked: false,
                    likeCount
                }
            });

        } catch (error) {
        console.error("Unlike artwork error:", error.message);
        return res.status(500).json({
            success: false,
            message: "Failed to unlike artwork."
        });
    }
};
export const getArtworkLikeStatus = async (req, res) => {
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

        const likeCount = await Like.countDocuments({
          artwork: artworkId,
        });

        const token = req.headers.authorization?.startsWith("Bearer ")
          ? req.headers.authorization.split(" ")[1]
          : null;

        let liked = false;

        if (token) {
          try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            liked = Boolean(
              await Like.exists({
                artwork: artworkId,
                user: decoded.userId,
              }));
          } catch {
            liked = false;
          }
        }

        return res.status(200).json({
            success: true,
            data: {
                likeCount,
                liked
            }
        });
    } catch (error) {
        console.error("Get artwork like status error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to retrieve artwork like status."
        });
    }
};