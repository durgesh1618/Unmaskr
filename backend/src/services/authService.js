const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const User = require("../../models/User");
const PendingUser = require("../../models/PendingUser");

const sendOTPEmail = require("../utils/mailer");

// generate 6 digit OTP
const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};


// REGISTER (OTP flow)
const registerUser = async (name, email, password) => {

  const existingUser = await User.findOne({ email });
  if (existingUser) throw new Error("User already exists");

  const otp = generateOTP();

  const hashedOTP = await bcrypt.hash(otp, 10);
  const hashedPassword = await bcrypt.hash(password, 10);

  const otpExpiry = new Date(Date.now() + 2 * 60 * 1000);

  await PendingUser.findOneAndUpdate(
    { email },
    {
      name,
      email,
      password: hashedPassword,
      otp: hashedOTP,
      otpExpiry
    },
    { upsert: true, new: true }
  );

  await sendOTPEmail(email, otp);

  return { message: "OTP sent to email" };
};


// VERIFY OTP
const verifyOTP = async (email, otp) => {

  const pending = await PendingUser.findOne({ email });

  if (!pending) throw new Error("No pending registration found");

  if (pending.otpExpiry < new Date()) {
    throw new Error("OTP expired");
  }

  const isMatch = await bcrypt.compare(otp, pending.otp);

  if (!isMatch) throw new Error("Invalid OTP");

  const user = await User.create({
    name: pending.name,
    email: pending.email,
    password: pending.password
  });

  await PendingUser.deleteOne({ email });

  return { message: "User verified & registered", user };
};


// LOGIN (UNCHANGED)
const loginUser = async (email, password) => {

  const user = await User.findOne({ email });

  if (!user) throw new Error("User not found");

  const match = await bcrypt.compare(password, user.password);

  if (!match) throw new Error("Invalid credentials");

  const token = jwt.sign(
    { id: user._id },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  return { user, token };
};


module.exports = {
  registerUser,
  verifyOTP,
  loginUser
};