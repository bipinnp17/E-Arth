import cloudinary from "../config/cloudinary.js";

const uploadBufferToCloudinary = (buffer) => {
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
            {
                folder: "e-arth/artworks",
                resource_type: "image"
            },
            (error, result) => {
                if(error) {
                    reject(error);
                }else{
                    resolve(result);
                }
            }
        );
        stream.end(buffer);
    });
};

export const uploadArtworkImage = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please select an image to upload."
            });
        }
        const result = await uploadBufferToCloudinary(req.file.buffer);

        return res.status(201).json({
            success: true,
            message: "Image upload successfully!",
            data: {
                imageUrl: result.secure_url,
                publicId: result.public_id

            }
        });
    } catch (error) {
        console.error("Image upload failed:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to upload image. Please try again."
        });
    }
};