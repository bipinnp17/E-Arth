import mongoose from "mongoose";
import Conversation from "../models/Conversation.js";
import Message from "../models/Message.js";
import User from "../models/User.js";

export const getOrCreateConversation = async (req, res) => {
    try {
        const currentUserId = req.user.id;
        const { recipientId } = req.body;

        if (!recipientId) {
            return res.status(400).json({
                success: false,
                message: "Recipient ID is required."
            });
        }
        if (!mongoose.isObjectIdOrHexString(recipientId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid recipient ID."
            });
        }
        if (currentUserId.toString() === recipientId.toString()) {
            return res.status(400).json({
                success: false,
                message: "You cannot message yourself."
            });
        }
        const recipient = await User.findById(recipientId).select("username role");

        if (!recipient) {
            return res.status(404).json({
                success: false,
                message: "Recipient not found."
            });
        }
        if (recipient.role === "admin") {
            return res.status(403).json({
                success: false,
                message: "You cannot start a conversation with the admin."
            });

        }
        const conversationKey = [currentUserId, recipientId]
        .sort()
        .join("_"); 
        let conversation = await Conversation.findOne({
            conversationKey: conversationKey
        });
        if (!conversation) {
            conversation = await Conversation.create({
                participants: [currentUserId, recipientId],
                conversationKey

            });
        }
        return res.status(200).json({
            success: true,
            conversation
        });
    }
    catch (error) {
        console.error("Get/Create Conversation Error:", error);

        return res.status(500).json({
            success: false,
            message: "Success error while opening conversation>"
        });
    }
};

export const getConversations = async (req,res) => {
    try {
        const currentUserId = req.user.id;
        const conversations = await Conversation.find({
            participants: currentUserId
        })
            .populate("participants", "username role")
            .populate("lastMessage")
            .sort({ updatedAt: -1 });
        
            return res.status(200).json({
                success:true,
                conversations
            });
    }catch (error) {
        console.error("Get Conversation Error:", error);

        return res.status(500).json({
            success: false,
            message: "Server error while fetching conversations."
        });
    }
};

export const getMessages = async (req, res) => {
    try {
        const { conversationId } = req.params;
        const currentUserId = req.user.id;

        if (!mongoose.isObjectIdOrHexString(conversationId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid Conversation ID."
            });
        }

        const conversation  = await Conversation.findOne({
            _id: conversationId,
            participants: currentUserId
        });

        if (!conversation) {
            return res.status(404).json({
                success: false,
                message: "Conversation not found."
            });
        }
        const unreadIds = await Message.find({
            conversation: conversationId,
            sender: { $ne: currentUserId },
            readBy: { $ne: currentUserId }
        }).distinct("_id");

        await Message.updateMany(
            {
                conversation: conversationId,
                sender: { $ne: currentUserId },
                readBy: { $ne: currentUserId }
            },
            {
                $addToSet: { readBy: currentUserId }
            }
        );


        const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
        const limit = 30;
        const skip = (page - 1) * limit;

        const messages = await Message.find({ conversation: conversationId })
            .populate("sender", "username role")
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);
        
        messages.reverse();

        return res.status(200).json({
            success:true,
            messages,
            unreadIds,
            currentPage: page,
            hasMore: skip + messages.length < await Message.countDocuments({
                conversation: conversationId
            })
        });
    } catch (error) {
        console.error("Get Messages Error:", error);

        return res.status(500).json({
            success: false,
            message: "Server error while fetching messages."
        })
    }
};

export const sendMessage = async (req, res) => {
    try {
        const { conversationId } = req.params;
        const { text } = req.body;
        const currentUserId = req.user.id;

        if (!mongoose.isObjectIdOrHexString(conversationId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid conversation ID."
            });
        }
        if (typeof text !== "string" || !text.trim()) {
            return res.status(400).json({
                success: false,
                message: "Message cannot be empty."
            });
        }

        if (text.trim().length > 2000) {
            return res.status(400).json({
                success: false,
                message: "Message cannot exceed 2000 characters."

            });
        }

        const conversation =  await Conversation.findOne({
            _id: conversationId,
            participants: currentUserId
        });

        if (!conversation) {
            return res.status(404).json({
                success: false,
                message:"Conversation not found."
            });
        }

        if (conversation.participants.length !== 2) {
            return res.status(400).json({
                success: false,
                message: "Invalid conversation participants."
            });
        }

        const newMessage = await Message.create({
            conversation: conversationId,
            sender: currentUserId,
            text: text.trim()
        });

        conversation.lastMessage = newMessage._id;
        await conversation.save();

        await newMessage.populate("sender", "username role");

        const recipientId = conversation.participants.find(
            (participantId) => participantId.toString() !== currentUserId.toString()

        );

        const io = req.app.get("io");

        io.to(recipientId.toString()).emit("newMessage", newMessage);

        return res.status(201).json({
            success: true,
            message: "Message sent successfully.",
            newMessage
        });
    } catch (error) {
        console.error("Send Message Error:", error);

        return res.status(500).json({
            success: false,
            message: "Server error while sending message."
        });
    }
    
};

export const getUnreadCount = async (req, res) => {
    try {
        const currentUserId = req.user.id;

        const conversations = await Conversation.find({
            participants: currentUserId
        }).select("_id");

        const conversationIds = conversations.map(
            (conversation) => conversation._id
        );

        const unreadCount = await Message.countDocuments({
            conversation: { $in: conversationIds },
            sender: { $ne: currentUserId },
            readBy: { $ne: currentUserId }
        });

        return res.status(200).json({
            success: true,
            unreadCount

        });
    } catch (error) {
        console.error("Get Unread Count Error:", error);

        return res.status(500).json({
            success: false,
            message: "Server error while fetching unread count."
        });
    }
};