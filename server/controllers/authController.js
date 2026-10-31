import bcrypt from "bcryptjs";
import User from "../models/User.js";
import jwt from "jsonwebtoken";

export const registerUser = async (req, res) => {
    try{
        const { username, email, password } = req.body;
        if(!username || !email || !password){
            return res.status(400).json({
                success: false,
                message: "Username, email, and password are required."
            });
        }
        //password length
        if(password.length < 8){
            return res.status(400).json({
                success:false,
                message: "Password must be at least 8 characters long."
            });
        }
        const existingUser = await User.findOne({
            $or: [
                {username: username.trim() },
                {email: email.trim().toLowerCase() }
            ]
        });
        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "Username or email is already registered."
            });
        }
        //hashing before  saving password
        const hashedPassword = await bcrypt.hash(password, 12);
        const user = await User.create({
            username: username.trim(),
            email: email.trim().toLowerCase(),
            password: hashedPassword
        });

        return res.status(201).json({
            success: true,
            message: "E-Arth account created successfully!",
            data: {
                user: {
                    id: user._id,
                    username: user.username,
                    email: user.email,
                    role: user.role,
                    createdAt: user.createdAt
                }
            }
        });
    } catch (error) {
    console.error("Registration error:", error);

    if (error.code === 11000) {
        return res.status(409).json({
            success: false,
            message: "Username or email is already registered."
        });
    }

    return res.status(500).json({
        success: false,
        message: "An unexpected error occurred during registration."
        });
    }
};

export const loginUser = async (req,res) => {
    try {
        const { email, password } = req.body || {};

        if (!email || !password){
            return res.status(400).json({
                success: false,
                message: "Email and password are required."
            });
        }

        const user =  await User.findOne({
            email: email.trim().toLowerCase()

        }).select("+password");

        
        
       
        if (!user){
            return res.status(401).json({
                success: false,
                message: "Invalid email or password."
            });
        }

        const isPasswordValid = await bcrypt.compare(
            password,
            user.password
        );
    
        if (!isPasswordValid){
            return res.status(401).json({
                success: false,
                message: "Invalid email or password."
            });
        }
        const token = jwt.sign(
            {
                userId: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES_IN || "1d"
            }
        );
        return res.status(200).json({
            success: true, 
            message: "Login Successful!",
            data: {
                token,
                user: {
                    id: user._id,
                    username: user.username,
                    email: user.email,
                    role: user.role
                }
            }
        });
    } catch (error) {
        console.error("Login error:", error);
        return res.status(500).json({
            success: false,
            message: "An unexpected error occurred during login."
        });
    }
};