
export const sendOTPEmail = async (email, otp) => {
  const response = await fetch(
    'https://api.brevo.com/v3/smtp/email',
    {
      method: 'POST',
      headers: {
        'accept': 'application/json',
        'api-key': process.env.BREVO_API_KEY,
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        sender: {
          name: 'E-Arth',
          email: process.env.BREVO_SENDER_EMAIL,
        },
        to: [{ email }],
        subject: 'Your E-Arth Verification Code',
        htmlContent: `
          <div style="font-family: Arial, sans-serif; max-width: 500px; margin: auto;">
            <h2>Welcome to E-Arth!</h2>
            <p>Use this verification code to complete your registration:</p>
            <h1 style="letter-spacing: 8px;">${otp}</h1>
            <p>This code will expire shortly. Do not share it with anyone.</p>
            <p>Thank you,<br>E-Arth Team</p>
          </div>
        `,
      }),
    }
  );

  const result = await response.json();

  if (!response.ok) {
    console.error('Brevo email error:', result);
    throw new Error(
      result.message || 'Unable to send verification email.'
    );
  }

  return result;
};
