import mongoose from "mongoose";
const { Schema } = mongoose;

const artworkSchema = new Schema(
    {
        title: {
            type: String,
            required:true,
            trim: true,
            minlength: 2,
            maxlength: 100
        },
        description: {
            type: String,
            trim: true,
            maxlength: 2000,
            default: ""
        },
        imageUrl: {
            type: String,
            required: true,
            trim: true
        },
        imagePublicId: {
            type: String,
            default: null
        },

        category: {
            type: String,
            required:true,
            enum: [
                "Anime",
                "Portrait",
                "Digital Art",
                "Traditional Art",
                "Character Design",
                "Other"
            ]
        },
        artworkCollection: {
            type: String,
            enum: ["community", "personal"],
            default: "community"
        },
        artist: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        status: {
            type: String,
            enum: [ "pending", "approved", "rejected"],
            default: "pending"
        },
        rejectionReason: {
            type: String,
            trim: true,
            maxlength: 500,
            default: ""
        }

    },
    { timestamps: true }
);

const Artwork = mongoose.model("Artwork", artworkSchema);
export default Artwork;
