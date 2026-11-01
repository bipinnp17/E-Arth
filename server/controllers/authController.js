import bcrypt from "bcryptjs";
import User from "../models/User.js";
import jwt from "jsonwebtoken";
import PendingRegistration from "../models/PendingRegistration.js";
import { generateOTP, hashOTP } from "../utils/otp.util.js";
import { sendOTPEmail } from "../utils/email.util.js";

export const registerUser = async (req, res) => {
    try{
        const { username, email, password } = req.body;
        if(!username || !email || !password){
            return res.status(400).json({
                success: false,
                message: "Username, email, and password are required."
            });
        }

        const normalizedUsername = username.trim();
        const normalizedEmail = email.trim().toLowerCase();

        if (normalizedUsername.length < 3 || normalizedUsername.length > 30) {
            return res.status(400).json({
                success: false,
                message: "Username must be between 3 and 30 characters."
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                success: false,
                message: "Password must be at least 8 characters long."
            });
        }

        const existingUser = await User.findOne({
            $or: [
                { username: normalizedUsername },
                { email: normalizedEmail }
            ]
        });
        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "Username or email is already registered."
            });
        }

        const existingPending = await PendingRegistration.findOne({
            $or: [
                { username: normalizedUsername },
                { email: normalizedEmail }
            ]
        });
        if (existingPending) {
            return res.status(409).json({
                success: false,
                message: "A registration is already pending with this username or email. Please verify your email or try again later."

            });
        }

        const hashedPassword = await bcrypt.hash(password, 12);
        const otp = generateOTP();

        await PendingRegistration.create({
            username: normalizedUsername,
            email: normalizedEmail,
            password: hashedPassword,
            otpHash: hashOTP(otp),
            expiresAt: new Date(Date.now() + 5 * 60 * 1000),
            resendAfter: new Date(Date.now() + 60 * 1000)
        });

        try {
            await sendOTPEmail(normalizedEmail, otp);
        } catch (emailError) {
            await PendingRegistration.deleteOne({ email: normalizedEmail });    

            console.error("OTP email error:", emailError);

            return res.status(500).json({
                success: false,
                message: "Unable to send verification email. Please try again."
            });
        }
        return res.status(200).json({
            success: true,
            message: "Verification code sent to your email. Please verify to complete registration."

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

export const verifyOTP = async (req, res) => {
    try {
        const { email, otp } = req.body;
        if (!email || !otp) {
            return res.status(400).json({
                success: false,
                message: "Email and OTP are required."
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const pendingRegistration = await PendingRegistration.findOne({ email: normalizedEmail });
        if (!pendingRegistration) {
            return res.status(404).json({
                success: false,
                message: "No pending registration found. Please register again."

            });
        }

        if (pendingRegistration.expiresAt <= new Date()) {
            await PendingRegistration.deleteOne({ _id: pendingRegistration._id });

            return res.status(410).json({
                success: false,
                message: "OTP has expired. Please register again."
            });
        }
        if (pendingRegistration.attempts >= 5) {
            await PendingRegistration.deleteOne({ _id: pendingRegistration._id });

            return res.status(429).json({
                success: false,
                message: "Too many incorrect attempts yr. Please register again."
            });
        }

        if (hashOTP(otp) !== pendingRegistration.otpHash) {
            pendingRegistration.attempts += 1;
            await pendingRegistration.save();

            return res.status(401).json({
                success: false,
                message: "Invalid OTP. Please try again."
            });
        }

        const user = await User.create({
            username: pendingRegistration.username,
            email: pendingRegistration.email,
            password: pendingRegistration.password
        });

        await PendingRegistration.deleteOne({ _id: pendingRegistration._id });

        return res.status(201).json({
            success: true,
            message: "Registration successful! You can now log in.",
            data: {
                user: {
                    id: user._id,
                    username: user.username,
                    email: user.email,
                    role: user.role,
                    createdAt: user.createdAt,
                }
            }
        });
    } catch (error) {
        console.error("OTP verification error:", error);
        return res.status(500).json({
            success: false,
            message: "An unexpected error occurred during OTP verification."
        });
    }
};

export const resendOTP = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const pendingRegistration = await PendingRegistration.findOne({
      email: normalizedEmail,
    });
    if (!pendingRegistration) {
      return res.status(404).json({
        success: false,
        message: "No pending registration found. Please register again.",
      });
    }

    if (pendingRegistration.resendAfter > new Date()) {
      const remainingTime = Math.ceil(
        (pendingRegistration.resendAfter - Date.now()) / 1000,
      );

      return res.status(429).json({
        success: false,
        message: `Please wait ${remainingTime} seconds before requesting a new OTP.`,
      });
    }

    const otp = generateOTP();

    try {
      await sendOTPEmail(normalizedEmail, otp);
    } catch (emailError) {
      console.error("Resend OTP email error:", emailError);

      return res.status(500).json({
        success: false,
        message: "Unable to resend verification email. Please try again.",
      });
    }

    pendingRegistration.otpHash = hashOTP(otp);
    pendingRegistration.attempts = 0;
    pendingRegistration.expiresAt = new Date(Date.now() + 5 * 60 * 1000);
    pendingRegistration.resendAfter = new Date(Date.now() + 60 * 1000);

    await pendingRegistration.save();

    return res.status(200).json({
      success: true,
      message: "A new verification code has been sent to your email.",
    });
  } catch (error) {
    console.error("Resend OTP error:", error);
    return res.status(500).json({
      success: false,
      message: "An unexpected error occurred while resending OTP.",
    });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body || {};

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required.",
      });
    }

    const user = await User.findOne({
      email: email.trim().toLowerCase(),
    }).select("+password");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }
    const token = jwt.sign(
      {
        userId: user._id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: process.env.JWT_EXPIRES_IN || "1d",
      },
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
          role: user.role,
        },
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({
      success: false,
      message: "An unexpected error occurred during login.",
    });
  }
};