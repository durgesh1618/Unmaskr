const express = require("express");
const router = express.Router();

const { getScans } = require("../controllers/scanController");

router.get("/", getScans);

module.exports = router;