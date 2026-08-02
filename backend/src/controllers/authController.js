const { registerUser, loginUser, verifyOTP } = require("../services/authService");


// REGISTER (now sends OTP, not direct user creation)
const register = async (req, res) => {
  try {

    const { name, email, password } = req.body;

    const result = await registerUser(name, email, password);

    res.status(200).json(result);

  } catch (error) {

    res.status(400).json({
      error: error.message
    });

  }
};


// VERIFY OTP
const verify = async (req, res) => {
  try {

    const { email, otp } = req.body;

    const result = await verifyOTP(email, otp);

    res.json(result);

  } catch (error) {

    res.status(400).json({
      error: error.message
    });

  }
};


// LOGIN (unchanged)
const login = async (req, res) => {
  try {

    const { email, password } = req.body;

    const data = await loginUser(email, password);

    res.json(data);

  } catch (error) {

    res.status(400).json({
      error: error.message
    });

  }
};


module.exports = {
  register,
  verify,
  login
};