require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());
const connectDb = require('./config/connectDb');
const {registrationController, verifyEmailController, logInController, ForgotPasswordController, resetPasswordController} = require('./controller/authController');



connectDb();


app.get('/', (req, res) => {
  res.send({ message: 'Hello from echoBazar' });
});

app.post("/registration", registrationController);
app.get("/verifyEmail/:token", verifyEmailController);
app.post("/login", logInController);
app.post("/forgotPassword", ForgotPasswordController);
app.get("/resetPassword/:token", resetPasswordController);
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`localhost: ${PORT}`);
});

