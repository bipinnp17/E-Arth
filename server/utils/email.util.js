
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export const sendOTPEmail = async (email, otp) => {
  const { data, error } = await resend.emails.send({
    from: 'E-Arth <onboarding@resend.dev>',
    to: [email],
    subject: 'Your E-Arth Verification Code',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 500px; margin: auto;">
        <h2>Welcome to E-Arth!</h2>
        <p>Use the following verification code to complete your registration:</p>
        <h1 style="letter-spacing: 8px;">${otp}</h1>
        <p>This code will expire shortly. Do not share it with anyone.</p>
        <p>Thank you,<br>E-Arth Team</p>
      </div>
    `,
  });

  if (error) {
    console.error('Resend email error:', error);
    throw new Error(error.message || 'Unable to send verification email.');
  }

  return data;
};
