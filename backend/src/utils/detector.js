const axios = require("axios");

const detectManipulation = async (text) => {
  try {
    const response = await axios.post("http://127.0.0.1:8000/predict", {
      text,
    });

    const data = response.data;

    let score = 0;
    let flags = [];
    const lowerText = text.toLowerCase();

    // 🔥 ML DETECTION (slightly relaxed threshold)
    if (data.urgency > 0.4) {
      score += 30;
      flags.push("Urgency Pressure");
    }

    if (data.fear > 0.4) {
      score += 25;
      flags.push("Fear Tactic");
    }

    if (data.reward > 0.4) {
      score += 20;
      flags.push("Reward Scam");
    }

    if (data.authority > 0.4) {
      score += 25;
      flags.push("Authority Impersonation");
    }

    // 🚨 RULE BOOST (synonyms + behavior detection)

    const urgencyWords = [
      "urgent", "immediately", "now", "asap", "right away", "instantly"
    ];

    const rewardWords = [
      "win", "earn", "money", "cash", "prize", "reward", "bonus"
    ];

    const fearWords = [
      "blocked", "suspended", "warning", "legal", "penalty"
    ];

    const actionWords = [
      "click", "link", "verify", "login", "update"
    ];

    // urgency boost
    if (urgencyWords.some(word => lowerText.includes(word))) {
      score += 15;
      if (!flags.includes("Urgency Pressure")) {
        flags.push("Urgency Pressure");
      }
    }

    // reward boost
    if (rewardWords.some(word => lowerText.includes(word))) {
      score += 15;
      if (!flags.includes("Reward Scam")) {
        flags.push("Reward Scam");
      }
    }

    // fear boost
    if (fearWords.some(word => lowerText.includes(word))) {
      score += 15;
      if (!flags.includes("Fear Tactic")) {
        flags.push("Fear Tactic");
      }
    }

    // suspicious action
    if (actionWords.some(word => lowerText.includes(word))) {
      score += 10;
      if (!flags.includes("Suspicious Action")) {
        flags.push("Suspicious Action");
      }
    }

    // limit score
    if (score > 100) score = 100;

    let verdict = "Low";
    if (score > 70) verdict = "High";
    else if (score > 40) verdict = "Moderate";

    return {
      riskScore: score,
      flags,
      verdict,
    };

  } catch (error) {
    console.error("ML Service Error:", error.message);

    return {
      riskScore: 0,
      flags: [],
      verdict: "Low",
    };
  }
};

module.exports = detectManipulation;