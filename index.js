require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());
const connectDb = require('./config/connectDb');
const bcrypt = require('bcryptjs');
const token = require('jsonwebtoken');
const {registrationController, verifyEmailController} = require('./controller/authController');



connectDb();


app.get('/', (req, res) => {
  res.send({ message: 'Hello from echoBazar' });
});

app.post("/registration", registrationController);
app.get("/verifyEmail/:token", verifyEmailController);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`localhost: ${PORT}`);
});

