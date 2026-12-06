const verifyEmail = require('../utilities/emailSender');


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
    const { token } =  req.params;
    jwtverify(token, process.env.JWT_SECRET, async (err, decoded) => {
        if(err) {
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
        let existingUser = await User.findOne({userId : userId});
        if(!existingUser) {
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
}

module.exports = {
    registrationController,
    verifyEmailController
}
