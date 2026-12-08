const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },

  });
     

const verifyEmail = async (email, token) => {


  try {
    const info = await transporter.sendMail({
      from: '19202103336@cse.bubt.edu.bd',
      to: email,
      subject: "Verify Your Email Address",
      html: `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Verify Your Email Address</title></head><body style="margin:0;padding:0;background-color:#f1f5f9;font-family:Arial,Helvetica,sans-serif;color:#0f172a"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f1f5f9;padding:30px 10px"><tr><td align="center"><table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:600px;background:#fff;border-radius:12px;overflow:hidden"><tr><td style="padding:28px 30px;border-bottom:1px solid #eef2f7"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"><tr><td align="left"><span style="font-size:26px;font-weight:700;color:#0f172a">Your<span style="color:#2563eb">Brand</span></span></td><td align="right" style="font-size:12px;color:#64748b">Secure &bull; Simple</td></tr></table></td></tr><tr><td align="center" style="padding:45px 30px 30px"><div style="font-size:55px;margin-bottom:20px">&#9993;</div><h1 style="font-size:30px;line-height:1.3;margin:0 0 22px;color:#0f172a">Verify Your Email Address</h1><p style="font-size:16px;line-height:1.8;color:#475569;margin:0 0 12px">Hello{{user_name}},</p><p style="font-size:16px;line-height:1.8;color:#475569;margin:0 0 28px">Thank you for creating an account with YourBrand! To keep your account safe and secure, please verify your email address by clicking the button below.</p><table role="presentation" cellspacing="0" cellpadding="0" border="0"><tr><td align="center" bgcolor="#2563eb" style="border-radius:8px"><a href="https://localhost:5173/${token}" target="_blank" style="display:inline-block;padding:17px 32px;color:#fff;font-size:16px;font-weight:700;text-decoration:none;border-radius:8px">Verify Email Address &rarr;</a></td></tr></table><p style="font-size:14px;color:#64748b;margin:30px 0 12px">Or enter this verification code:</p><div style="display:inline-block;padding:15px 28px;background:#eff6ff;border-radius:8px;color:#1d4ed8;font-size:28px;font-weight:700;letter-spacing:8px">{{verification_code}}</div><p style="font-size:13px;color:#64748b;line-height:1.7;margin:25px 0 0">This verification link or code expires in<strong>24 hours</strong>.</p></td></tr><tr><td style="padding:22px 30px;background:#f8fafc;border-top:1px solid #eef2f7"><p style="font-size:14px;line-height:1.8;color:#475569;margin:0"><strong style="color:#0f172a">Security notice:</strong>If you didn't create an account with YourBrand, you can safely ignore this email.</p></td></tr><tr><td align="center" style="padding:28px 25px;background:#fff"><p style="font-size:14px;color:#475569;line-height:1.8;margin:0 0 10px">Best regards,<br><strong style="color:#2563eb">The YourBrand Team</strong></p><p style="font-size:12px;color:#94a3b8;line-height:1.8;margin:15px 0 0">Need help? Contact us at<a href="https://localhost:5173/${token}" style="color:#2563eb;text-decoration:none"><a href="https://localhost:5173/${token}"></a></p><p style="font-size:11px;color:#94a3b8;margin:18px 0 0">&copy; 2026 YourBrand. All rights reserved.</p></td></tr></table></td></tr></table></body></html>`,
    });

    console.log("Message sent: %s", info.messageId);

    console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
  } catch (err) {
    console.error("Error while sending mail:", err);
  };
};

const ForgotPasswordEmail = async (email, token) => {
  try {
    const info = await transporter.sendMail({
      from: '19202103336@cse.bubt.edu.bd',
      to: email,
      subject: "Forgot Password Request",
      html: `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Reset Your Password</title></head><body style="margin:0;padding:0;background-color:#f4f5f7;font-family:Arial,Helvetica,sans-serif"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f4f5f7;padding:40px 12px"><tr><td align="center"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:560px;background-color:#fff;border-radius:12px;overflow:hidden"><tr><td align="center" style="background-color:#6c4cf1;padding:30px 20px"><h1 style="margin:0;color:#fff;font-size:26px;font-weight:700">YourBrand</h1></td></tr><tr><td style="padding:40px 32px 24px"><h2 style="margin:0 0 18px;color:#1f2937;font-size:24px;line-height:1.4;text-align:center">Reset Your Password</h2><p style="margin:0 0 18px;color:#4b5563;font-size:15px;line-height:1.8">Hello,</p><p style="margin:0 0 26px;color:#4b5563;font-size:15px;line-height:1.8">We received a request to reset the password for your account. Click the button below to choose a new password.</p><table role="presentation" cellspacing="0" cellpadding="0" border="0" align="center" style="margin:0 auto 28px"><tr><td align="center" bgcolor="#6c4cf1" style="border-radius:6px"><a href="https://localhost:5173/${token}" target="_blank" style="display:inline-block;padding:15px 32px;color:#fff;font-size:15px;font-weight:700;text-decoration:none;border-radius:6px"><a href="https://localhost:5173/${token}">Reset Password</a></td></tr></table><p style="margin:0 0 12px;color:#6b7280;font-size:13px;line-height:1.7">If the button doesn't work, copy and paste this link into your browser:</p><p style="margin:0 0 26px;font-size:13px;line-height:1.7;word-break:break-all"><a href="https://localhost:5173/${token}" style="color:#6c4cf1;text-decoration:underline">{{RESET_PASSWORD_URL}}</a></p><table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f9fafb;border-left:4px solid #6c4cf1;border-radius:4px"><tr><td style="padding:16px"><p style="margin:0;color:#4b5563;font-size:13px;line-height:1.7"><strong style="color:#1f2937">Security Notice</strong><br>If you didn't request a password reset, you can safely ignore this email. Your password will remain unchanged.</p></td></tr></table><p style="margin:28px 0 0;color:#4b5563;font-size:14px;line-height:1.7">Best regards,<br><strong>The YourBrand Team</strong></p></td></tr><tr><td align="center" style="padding:22px 20px;background-color:#f9fafb;border-top:1px solid #eee"><p style="margin:0 0 8px;color:#9ca3af;font-size:12px;line-height:1.6">This is an automated email. Please do not reply.</p><p style="margin:0;color:#9ca3af;font-size:12px">&copy; 2０２６ YourBrand. All rights reserved.</p></td></tr></table></td></tr></table></body></html>`,
    });

    console.log("Message sent: %s", info.messageId);

    console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
  } catch (err) {
    console.error("Error while sending mail:", err);
  }
    
}

module.exports = { verifyEmail, ForgotPasswordEmail };