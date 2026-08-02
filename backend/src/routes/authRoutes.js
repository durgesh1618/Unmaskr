const express = require("express");

const router = express.Router();

const { register, login, verify } = require("../controllers/authController");

router.post("/register", register);

router.post("/verify-otp", verify);

router.post("/login", login);

module.exports = router;