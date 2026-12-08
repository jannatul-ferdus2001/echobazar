const verifyEmail = require('../utilities/emailSender');
const bcrypt = require('bcryptjs');
const {ForgotPasswordEmail} = require('../utilities/emailSender')

const registrationController = async (req, res) => {
  const { name, email, password, confirmPassword } = req.body;
  if (!name || !email || !password || !confirmPassword) {
    return res.json({
      success: false,
      message: "All fields are required"
    });
  } else if (password !== confirmPassword) {
    return res.json({
      success: false,
      message: "Password and confirm password do not match"
    });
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
    message: "Registration successful"
  });



  const token = jwt.sign({
    id: user._id,
    email: user.email,
    role: user.role
  }, process.env.JWT_SECRET, { expiresIn: '1min' });


  res.json({
    success: true,
    message: 'Registration successful',
    token: token
  });

  verifyEmail(email, token);

};


const verifyEmailController = async (req, res) => {
  const { token } = req.params;
  jwtverify(token, process.env.JWT_SECRET, async (err, decoded) => {
    if (err) {
      return res.json({
        success: false,
        message: "Invalid or expired token"
      });
    }
    res.json({
      success: true,
      message: "Email verified successfully"
    });

    let userId = decoded.id;
    let existingUser = await User.findOne({ userId: userId });
    if (!existingUser) {
      return res.json({
        success: false,
        message: "User not found"
      });
    }
    existingUser.isverified = true;
    await existingUser.save();

    res.json({
      success: true,
      message: "Email verified successfully"
    });
  });
};


const logInController = async (req, res) => {
  const { email, password } = req.body;

  let existingUser = await User.findOne({ email: email });
  if (!existingUser) {
    return res.json({
      success: false,
      message: "User not found"
    });
  }
  if (existingUser.password !== password) {
    return res.json({
      success: false,
      message: "Incorrect password"
    });
  }

  let passwordMatch = bcrypt.compareSync(password, 10);
  if (!passwordMatch) {
    return res.json({
      success: false,
      message: "Incorrect password"
    });
  }

  res.json({
    success: true,
    message: "Login successful",
    user: existingUser
  });

  let token = jwt.sign({
    id: existingUser._id,
  }, process.env.JWT_SECRET, { expiresIn: '1min' });

  res.json({
    success: true,
    message: "Login successful",
    token: token
  });

}

const ForgotPasswordController = async (req, res) => {
  const { email } = req.body;

  let existingUser = await User.findOne({ email: email });

  if (!email) {
    return res.json({
      success: false,

    });
  }
  if (!existingUser) {
    return res.json({
      success: false,
      message: "User not found"
    });
  }
  let token = jwt.sign({
    id: existingUser._id,
  }, process.env.JWT_SECRET, { expiresIn: '1min' });
  
await ForgotPasswordEmail(email, token);

res.json({
  success: true,
  message: "Forgot password email sent successfully",
})

};

const resetPasswordController = async (req, res) => {
  const { token } = req.params;
  const {newPassword, confrimedPassword} = req.body;

  if (!newPassword || !confrimedPassword) {
    return res.json({
      success: false,
      message: "Please provide new password and confirmed password"
    });
  
  }
   if (newPassword !== confrimedPassword) {
    return res.json({
      success: false,
      message: "Password and confirmed password do not match"
    });
   }

   jwt.verify(token, process.env.JWT_SECRET, async (err, decoded) =>{
    if(err){
      return res.json({
        success: false,
        message: "Invalid or expired token"
      })
    }
    const {id} = decoded;

    const existingUser = await User.findOne({ _id: id });
    if(!existingUser){
      return res.json({
        success: false,
        message:"User not found"
      })
    }
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    existingUser.password = hashedPassword;
    await existingUser.save();

    res.json({
      success: true,
      message:"Password reset successfully"
    })
   });
}

module.exports = {
  registrationController,
  verifyEmailController,
  logInController,
  ForgotPasswordController,
  resetPasswordController
}
