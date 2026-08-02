import { useState } from "react";
import API from "../services/api";

export default function Analyze() {
  const [text, setText] = useState("");
  const [scanning, setScanning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState(null);

  // 🔥 SINGLE CORRECT HIGHLIGHT FUNCTION
  function highlightText(text, flags) {
    const patterns = {
      urgency: ["urgent", "immediately", "now"],
      fear: ["locked", "suspended", "blocked"],
      reward: ["reward", "claim", "prize"],
      authority: ["official", "bank", "authority"]
    };

    let highlighted = text;

    flags.forEach(flag => {
      const words = patterns[flag] || [];

      words.forEach(word => {
        const regex = new RegExp(word, "gi");
        highlighted = highlighted.replace(
          regex,
          match => `<span style="
            color:#ff4d4d;
            background:rgba(255,0,0,0.2);
            padding:2px 4px;
            border-radius:4px
          ">${match}</span>`
        );
      });
    });

    return highlighted;
  }

  const handleAnalyze = async () => {
    if (!text) return;

    setScanning(true);
    setResult(null);
    setProgress(0);

    let value = 0;
    const interval = setInterval(() => {
      value += 5;
      setProgress(value);
      if (value >= 100) clearInterval(interval);
    }, 100);

    try {
      const res = await API.post("/analyze", { text });

      setTimeout(() => {
        setResult(res.data);
        setScanning(false);
      }, 3000);

    } catch (err) {
      console.log(err);
      setScanning(false);
    }
  };

  return (
    <div style={styles.container}>
      <h2 className="neon">🧠 AI Manipulation Detector</h2>

      {/* INPUT */}
      {!scanning && (
        <>
          <textarea
            style={styles.textarea}
            placeholder="Paste suspicious message here..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />

          <button style={styles.button} onClick={handleAnalyze}>
            Analyze
          </button>
        </>
      )}

      {/* SCANNING */}
      {scanning && (
        <div style={styles.scanner}>
          <div style={styles.orb}></div>

          <p className="neon" style={{ marginTop: "20px" }}>
            <span className="typing">
              🧠 Scanning linguistic patterns...
            </span>
          </p>

          <div style={styles.progressBar}>
            <div style={{ ...styles.progressFill, width: progress + "%" }} />
          </div>
        </div>
      )}

      {/* RESULT */}
      {result && (
        <div style={styles.result} className="glass fade-in">

          <h3 className="neon">🧠 Analysis Complete</h3>

          {/* RISK BAR */}
          <div style={styles.meterContainer}>
            <div style={{
              ...styles.meterFill,
              width: result.riskScore + "%",
              background:
                result.verdict === "High"
                  ? "red"
                  : result.verdict === "Moderate"
                  ? "yellow"
                  : "lime"
            }}>
              {result.riskScore}%
            </div>
          </div>

          {/* VERDICT */}
          <p style={{ marginTop: "15px", fontSize: "18px" }}>
            Verdict:{" "}
            <span style={{
              color:
                result.verdict === "High"
                  ? "red"
                  : result.verdict === "Moderate"
                  ? "yellow"
                  : "lime"
            }}>
              {result.verdict}
            </span>
          </p>

          {/* FLAGS */}
          <div style={{ marginTop: "15px" }}>
            <strong>Detected Patterns:</strong>
            <div>
              {result.flags.map((flag, i) => (
                <span key={i} style={styles.flag}>
                  ⚠️ {flag}
                </span>
              ))}
            </div>
          </div>

          {/* HIGHLIGHTED TEXT */}
          <div style={{ marginTop: "20px" }}>
            <strong>Analyzed Text:</strong>
            <p
              dangerouslySetInnerHTML={{
                __html: highlightText(text, result.flags)
              }}
            />
          </div>

          {/* AI INSIGHTS */}
          <div style={{ marginTop: "20px" }}>
            <strong>AI Insights:</strong>
            <ul>
              {result.flags.map((flag, i) => (
                <li key={i} style={{ color: "#ff4d4d" }}>
                  ⚠️ Detected {flag}
                </li>
              ))}
            </ul>
          </div>

          <button
  style={styles.reset}
  onClick={() => {
    setResult(null);
    setText("");
    setProgress(0);
  }}
>
  🔄 Analyze Another Text
</button>

        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    padding: "40px",
    textAlign: "center"
  },

  textarea: {
    width: "60%",
    height: "120px",
    marginTop: "20px",
    padding: "10px",
    borderRadius: "10px",
    background: "#0a0f1f",
    color: "white",
    border: "1px solid #00f0ff"
  },

  button: {
    marginTop: "15px",
    padding: "12px 25px",
    background: "linear-gradient(90deg,#00f0ff,#6a00ff)",
    border: "none",
    borderRadius: "8px",
    color: "white",
    cursor: "pointer"
  },

  scanner: {
    marginTop: "40px"
  },

  orb: {
    width: "150px",
    height: "150px",
    margin: "auto",
    borderRadius: "50%",
    border: "2px solid #00f0ff",
    animation: "rotateOrb 3s linear infinite",
    boxShadow: "0 0 30px #00f0ff"
  },

  progressBar: {
    width: "60%",
    height: "8px",
    background: "#111",
    margin: "20px auto",
    borderRadius: "10px"
  },

  progressFill: {
    height: "100%",
    background: "#00f0ff",
    borderRadius: "10px",
    transition: "0.2s"
  },

  result: {
    marginTop: "20px",
    padding: "20px"
  },

  meterContainer: {
    width: "80%",
    height: "20px",
    background: "#111",
    borderRadius: "20px",
    margin: "20px auto",
    overflow: "hidden"
  },

  meterFill: {
    height: "100%",
    textAlign: "center",
    color: "black",
    fontWeight: "bold",
    transition: "1s ease"
  },

  flag: {
    display: "inline-block",
    margin: "5px",
    padding: "8px 12px",
    background: "rgba(255,0,0,0.1)",
    border: "1px solid red",
    borderRadius: "6px",
    animation: "fadeIn 0.5s ease"
  },

  reset: {
  marginTop: "20px",
  padding: "10px 20px",
  background: "linear-gradient(90deg,#ff4d4d,#ff0000)",
  border: "none",
  borderRadius: "8px",
  color: "white",
  cursor: "pointer"
}

};