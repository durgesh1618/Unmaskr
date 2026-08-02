const { analyzeContent } = require("../services/analyzeService");

const analyzeText = async (req, res) => {
  try {

    const { text } = req.body;

    if (!text) {
      return res.status(400).json({ error: "Text is required" });
    }

    const result = await analyzeContent(text, null);

    res.json(result);

  } catch (error) {

    res.status(500).json({ error: error.message });

  }
};

module.exports = {
  analyzeText
};