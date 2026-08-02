const nodemailer = require("nodemailer");

const sendOTPEmail = async (email, otp) => {

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });

  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: email,
    subject: "Unmaskr Verification Code",
    text: `Your OTP is ${otp}. It expires in 2 minutes.`
  });

};

module.exports = sendOTPEmail;