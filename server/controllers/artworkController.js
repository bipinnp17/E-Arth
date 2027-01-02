import mongoose from "mongoose";
import Artwork from "../models/Artwork.js";
import cloudinary from "../config/cloudinary.js";

export const createArtwork = async (req, res) => {
    try{
        const{ title,
             description,
              imageUrl,
              imagePublicId,
               category } = req.body || {};
        //validate required fields
        if (!title || !imageUrl || !category){
            return res.status(400).json({
                success: false,
                message: "Title, image URL, and category are required."
            });
        }
        const artwork = await Artwork.create({
            title,
            description,
            imageUrl,
            imagePublicId,
            category,
            artist: req.user.id
        });
        return res.status(201).json({
            success: true,
            message: "Artwork submitted for review!",
            data: { artwork }
        });
    } catch (error) {
        console.error("Create artwork error:", error);
        if(error.name === "ValidationError"){
            return res.status(400).json({
                success:false,
                message:error.message
            });
        }
        return res.status(500).json({
            success: false,
            message: "An unexpected error occured while submitting artwork."
        });
    }
};
export const getMyArtworks = async (req, res) => {
    try {
        const artworks = await Artwork.find({
            artist: req.user.id
        }).sort({ createdAt: -1 });
        return res.status(200).json({
            success: true,
            count: artworks.length,
            data: { artworks }
        });

    }catch (error){
        console.error("Get my artworks error:", error);

        return res.status(500).json({
            success: false,
            message: "An unexpected error occured while retrieving your artworks"
        });
    }
};
export const getPublicArtworks = async (req, res) => {
    try {
        const artworks = await Artwork.find({
            status: "approved",
            artworkCollection: "community"
        })
        .populate("artist", "username")
        .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: artworks.length,
            data: { artworks }
        });
    } catch (error ) {
        console.error("Get public artworks error:", error);
        return res.status(500).json({
            success: false,
            message: "An unexpected error occured while retrieving public artworks."

        });
    }
    
};

export const updateArtwork = async (req, res) => {
    try {
        const { id } = req.params;
        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid artwork ID."
            });
        }
        const artwork = await Artwork.findById(id);

        if (!artwork) {
            return res.status(404).json({
                success: false,
                message: "Artwork not found."
            });

        }

        //only owner can edit
        if (artwork.artist.toString() !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: "You can only edit you own artwork."
            });
        }
         const allowedFields = [
            "title",
            "description",
            "category"
        ];
        const updates = Object.keys(req.body);

        if(
            updates.length === 0 || updates.some((field) => !allowedFields.includes(field))
        ) {
            return res.status(400).json({
                success: false,
                message: "Only title, description, and category can be updated."
            });
        }
        for (const field of updates) {
            artwork[field] = req.body[field];
        }
        //edited art must be reviewed again
        artwork.status = "pending";

        await artwork.save();
        return res.status(200).json({
            success: true,
            message: "Artwork updated and submitted for review!",
            data: { artwork }
        });
    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: error.message
            });

        }

        console.error("Update artwork error:", error.message);
        return res.status(500).json({
            success: false,
            message: "Failed to update artwork."
        });
    }
};

export const deleteArtwork = async (req, res) => {
    try {
        const { id } = req.params;
        if  (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid artwork ID."
            });
        }

        const artwork = await Artwork.findById(id); 
        if (!artwork) {
            return res.status(404).json({
                success: false,
                message: "Artwork not found."
            });
        }
        if (artwork.artist.toString() !== req.user.id) {
            return res.status(403).json({
                success:false,
                message: "You can only delete your own artwork."
            });
        }
        await artwork.deleteOne();
        if(
            artwork.imagePublicId &&
            artwork.imagePublicId.startsWith("e-arth/artworks/")
        ) {
            try {
                const result = await cloudinary.uploader.destroy(
                    artwork.imagePublicId,
                    { resource_type: "image" }
                );
                if (result.result != "ok" && result.result !== "not found") {
                    console.error(
                        "Cloudinary image deletion was not confirmed:",
                        result.result
                    );
                }
            } catch (cloudinaryError) {
                console.error(
                    "Cloudinary image deletion failed:",
                    cloudinaryError.message
                );
            }
        }

        return res.status(200).json({
            success: true,
            message: "Artwork deleted successfully!"
        });
    } catch (error) {
        console.error("Delete artwork error:", error.message);
        return res.status(500).json({
            success: false,
            message:"Failed to delete artwork."
        });
    }
};


export const createPersonalArtwork = async (req, res) => {
    try {
        const { title, description, imageUrl, imagePublicId, category } = req.body || {};

        if (!title || !imageUrl || !category) {
            return res.status(400).json({
                success: false,
                message: "Title, image path, and category are required."
            });
        }

        
        if (!imageUrl.startsWith("https://res.cloudinary.com/")) {
            return res.status(400).json({ success: false, message: "Invalid image URL." });
        }

        const artwork = await Artwork.create({
            title,
            description: description || "",
            imageUrl,
            imagePublicId: null,
            category,
            artworkCollection: "personal",
            artist: req.user.id,
            status: "approved"
        });

        return res.status(201).json({
            success: true,
            message: "Personal artwork registered successfully!",
            data: { artwork }
        });
    } catch (error) {
        console.error("Create personal artwork error:", error);

        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to register personal artwork."
        });
    }
};

export const getPersonalArtworks = async (req, res) => {
    try {
        const artworks = await Artwork.find({
            artworkCollection: "personal",
            status: "approved",
            imageUrl: /^https:/  
        }).sort({ createdAt: 1 });
        res.json({ success: true, data: { artworks } });
    } catch (error) {
        console.error("Get personal artworks error:", error);
        res.status(500).json({ success: false, message: "Could not load artworks." });
    }
};


export const getPendingArtworks = async (req, res) => {
    try {
        const artworks = await Artwork.find({
            status: "pending",
            artworkCollection: "community"
        })
            .populate("artist", "username")
            .sort({ createdAt: 1 });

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


export const approveArtwork = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid artwork ID."
            });
        }

        const artwork = await Artwork.findOne({
            _id: id,
            artworkCollection: "community",
            status: "pending"
        });

        if (!artwork) {
            return res.status(404).json({
                success: false,
                message: "Pending community artwork not found."
            });
        }

        artwork.status = "approved";
        artwork.rejectionReason = "";

        await artwork.save();

        return res.status(200).json({
            success: true,
            message: "Artwork approved successfully!",
            data: { artwork }
        });
    } catch (error) {
        console.error("Approve artwork error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to approve artwork."
        });
    }
};

export const rejectArtwork = async (req, res) => {
    try {
        const { id } = req.params;
        const { rejectionReason } = req.body || {};

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid artwork ID."
            });
        }

        if (
            typeof rejectionReason !== "string" ||
            !rejectionReason.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "A rejection reason is required."
            });
        }

        if (rejectionReason.trim().length > 500) {
            return res.status(400).json({
                success: false,
                message: "Rejection reason cannot exceed 500 characters."
            });
        }

        const artwork = await Artwork.findOne({
            _id: id,
            artworkCollection: "community",
            status: "pending"
        });

        if (!artwork) {
            return res.status(404).json({
                success: false,
                message: "Pending community artwork not found."
            });
        }

        artwork.status = "rejected";
        artwork.rejectionReason = rejectionReason.trim();

        await artwork.save();

        return res.status(200).json({
            success: true,
            message: "Artwork rejected successfully.",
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


export const getArtworkStats = async (req, res) => {
    try {
        const stats = await Artwork.aggregate([
            {
                $match: {
                    artworkCollection: "community"
                }
            },
            {
                $group: {
                    _id: "$status",
                    count: { $sum: 1 }
                }
            }
        ]);

        const counts = {
            pending: 0,
            approved: 0,
            rejected: 0
        };

        stats.forEach((item) => {
            counts[item._id] = item.count;
        });

        return res.status(200).json({
            success: true,
            data: {
                total: counts.pending + counts.approved + counts.rejected,
                pending: counts.pending,
                approved: counts.approved,
                rejected: counts.rejected
            }
        });
    } catch (error) {
        console.error("Get artwork stats error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to retrieve artwork statistics."
        });
    }
};
