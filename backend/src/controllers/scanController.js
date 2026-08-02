const Scan = require("../../models/Scan");

const getScans = async (req, res) => {
  try {

    const scans = await Scan.find().sort({ createdAt: -1 });

    res.json(scans);

  } catch (error) {

    res.status(500).json({ error: error.message });

  }
};

module.exports = {
  getScans
};