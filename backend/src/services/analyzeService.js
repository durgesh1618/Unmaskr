const detectManipulation = require("../utils/detector");
const Scan = require("../../models/Scan");

const analyzeContent = async (text, userId = null) => {

  const result = await detectManipulation(text);

  // save to database
  const scan = await Scan.create({
    text,
    riskScore: result.riskScore,
    flags: result.flags,
    verdict: result.verdict,
    user: userId
  });

  return {
    originalText: text,
    riskScore: result.riskScore,
    flags: result.flags,
    verdict: result.verdict,
    scanId: scan._id
  };
};

module.exports = {
  analyzeContent
};