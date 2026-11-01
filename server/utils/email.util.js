
import nodemailer from "nodemailer";

export const sendOTPEmail = async (email, otp) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
  const info = await transporter.sendMail({
  from: `"E-Arth" <${process.env.EMAIL_USER}>`,
  to: email,
  subject: "Your E-Arth Verification Code",
    html: `
      <div style="font-family: Arial, sans-serif; padding: 20px;">
        <h2 style="color: #8b5cf6;">Welcome to E-Arth!</h2>
        <p>Use the verification code below to complete your registration.</p>
        <h1 style="letter-spacing: 8px; color: #8b5cf6;">
          ${otp}
        </h1>
        <p>This code expires in <strong>5 minutes</strong>.</p>
        <p>If you did not request this code, please ignore this email.</p>
        <hr />
        <p style="color: #888;">E-Arth – Where Art Meets Expression.</p>
      </div>
    `,
  });
  console.log("OTP email result:", info);
};
