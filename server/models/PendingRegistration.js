import mongoose from "mongoose";

const pendingRegistrationSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            required: true
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },
        password: {
            type: String,
            required: true
        },
        otpHash: {
            type: String,
            required: true
        },
        attempts: {
            type: Number,
            default: 0
        },
        expiresAt: {
            type: Date,
            required: true,
            index: { expires: 0 } 
        },
        resendAfter: {
            type: Date,
            required: true
        }
    },
    {
        timestamps: true
    }
);

const PendingRegistration = mongoose.model("PendingRegistration", pendingRegistrationSchema);

export default PendingRegistration;