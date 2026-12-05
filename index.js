require ('dotenv').config();
const express = require('express');
const cors= require('cors');
const app = express();
app.use(cors());
app.use(express.json());
const connectDb = require('./config/connectDb');
const bcrypt = require('bcryptjs');
const token = require('jsonwebtoken')



connectDb();


app.get('/', (req,res) => {
    res.send({message: 'Hello from echoBazar'});
});

app.post("/registration", async (req,res)=>{
 const {name, email, password, confirmPassword} = req.body;
 if(!name || !email || !password || !confirmPassword){
    return res.json({
        success: false,
    message: "All fields are required"});
 }else if(password !== confirmPassword){
    return res.json({
        success: false,
    message: "Password and confirm password do not match"});
 }
 
 const existingUser = await new User({
    name: name,
    email: email,
    password: password,
    confirmPassword: confirmPassword
 });

 await existingUser.save();
 
 
 
    res.json({
        success: true,
        message: "Registration successful"});
 


const token = jwt.sign({
  id: user._id,
  email: user.email,
  role: user.role
}, process.env.JWT_SECRET, {expiresIn: '1min'});


res.json({
  success: true,
  message: 'Registration successful',
  token: token
});

const transporter = nodemailer.createTransport({
  service: "gmail", 
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },

});
try {
  const info = await transporter.sendMail({
    from: '19202103336@cse.bubt.edu.bd', 
    to: "alice@example.com, bob@example.com", 
    subject: "Hello", 
    text: "Hello world?", 
    html: `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Verify Your Email Address</title></head><body style="margin:0;padding:0;background-color:#f1f5f9;font-family:Arial,Helvetica,sans-serif;color:#0f172a"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f1f5f9;padding:30px 10px"><tr><td align="center"><table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:600px;background:#fff;border-radius:12px;overflow:hidden"><tr><td style="padding:28px 30px;border-bottom:1px solid #eef2f7"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"><tr><td align="left"><span style="font-size:26px;font-weight:700;color:#0f172a">Your<span style="color:#2563eb">Brand</span></span></td><td align="right" style="font-size:12px;color:#64748b">Secure &bull; Simple</td></tr></table></td></tr><tr><td align="center" style="padding:45px 30px 30px"><div style="font-size:55px;margin-bottom:20px">&#9993;</div><h1 style="font-size:30px;line-height:1.3;margin:0 0 22px;color:#0f172a">Verify Your Email Address</h1><p style="font-size:16px;line-height:1.8;color:#475569;margin:0 0 12px">Hello{{user_name}},</p><p style="font-size:16px;line-height:1.8;color:#475569;margin:0 0 28px">Thank you for creating an account with YourBrand! To keep your account safe and secure, please verify your email address by clicking the button below.</p><table role="presentation" cellspacing="0" cellpadding="0" border="0"><tr><td align="center" bgcolor="#2563eb" style="border-radius:8px"><a href="{{verification_url}}" target="_blank" style="display:inline-block;padding:17px 32px;color:#fff;font-size:16px;font-weight:700;text-decoration:none;border-radius:8px">Verify Email Address &rarr;</a></td></tr></table><p style="font-size:14px;color:#64748b;margin:30px 0 12px">Or enter this verification code:</p><div style="display:inline-block;padding:15px 28px;background:#eff6ff;border-radius:8px;color:#1d4ed8;font-size:28px;font-weight:700;letter-spacing:8px">{{verification_code}}</div><p style="font-size:13px;color:#64748b;line-height:1.7;margin:25px 0 0">This verification link or code expires in<strong>24 hours</strong>.</p></td></tr><tr><td style="padding:22px 30px;background:#f8fafc;border-top:1px solid #eef2f7"><p style="font-size:14px;line-height:1.8;color:#475569;margin:0"><strong style="color:#0f172a">Security notice:</strong>If you didn't create an account with YourBrand, you can safely ignore this email.</p></td></tr><tr><td align="center" style="padding:28px 25px;background:#fff"><p style="font-size:14px;color:#475569;line-height:1.8;margin:0 0 10px">Best regards,<br><strong style="color:#2563eb">The YourBrand Team</strong></p><p style="font-size:12px;color:#94a3b8;line-height:1.8;margin:15px 0 0">Need help? Contact us at<a href="mailto:support@yourbrand.com" style="color:#2563eb;text-decoration:none">support@yourbrand.com</a></p><p style="font-size:11px;color:#94a3b8;margin:18px 0 0">&copy; 2026 YourBrand. All rights reserved.</p></td></tr></table></td></tr></table></body></html>`, 
  });

  console.log("Message sent: %s", info.messageId);
  
  console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
} catch (err) {
  console.error("Error while sending mail:", err);
}
});

 const PORT = process.env.PORT || 3000;

app.listen(PORT, () =>{
    console.log(`localhost: ${PORT}`);
});

