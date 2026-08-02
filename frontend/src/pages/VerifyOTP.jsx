import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../services/api";

export default function VerifyOTP() {
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email || "";

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [timeLeft, setTimeLeft] = useState(120);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // ⏳ Countdown Timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // 🔢 Handle OTP Input
  const handleChange = (value, index) => {
    if (!/^[0-9]?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto move forward
    if (value && index < 5) {
      document.getElementById(`otp-${index + 1}`)?.focus();
    }

    // Auto move backward
    if (!value && index > 0) {
      document.getElementById(`otp-${index - 1}`)?.focus();
    }
  };

  // ✅ VERIFY OTP
const handleVerify = async () => {
  const finalOtp = otp.join("").trim();

  console.log("👉 EMAIL:", email);
  console.log("👉 OTP:", finalOtp);

  if (finalOtp.length !== 6) {
    setMessage("Enter complete 6-digit OTP");
    return;
  }

  setLoading(true);
  setMessage("");

  try {
    const res = await API.post("/auth/verify-otp", {
      email,
      otp: finalOtp
    });

    console.log("✅ RESPONSE:", res.data);

    setMessage("Identity Verified ✅");

    setTimeout(() => {
      navigate("/");
    }, 1500);

  } catch (err) {
  console.log("❌ FULL ERROR:", err);
  console.log("❌ BACKEND RESPONSE:", err.response?.data);

  setMessage(
    err.response?.data?.error ||
    err.response?.data?.message ||
    "Invalid OTP"
  );
 } finally {
    setLoading(false);
  }
};

  return (
    <div style={styles.container}>
      <div style={styles.card} className="glass fade-in">
        <h2 className="neon">🔐 Verify Identity</h2>

        <p style={{ fontSize: "14px", opacity: 0.7 }}>
          OTP sent to {email}
        </p>

        {/* OTP INPUTS */}
        <div style={styles.otpContainer}>
          {otp.map((digit, index) => (
            <input
              key={index}
              id={`otp-${index}`}
              style={styles.otpBox}
              maxLength="1"
              value={digit}
              onChange={(e) => handleChange(e.target.value, index)}
            />
          ))}
        </div>

        {/* TIMER */}
        <p style={{ marginTop: "10px", color: "#ffcc00" }}>
          ⏳ Expires in: {timeLeft}s
        </p>

        {/* BUTTON */}
        <button style={styles.button} onClick={handleVerify}>
          {loading ? "🔍 Verifying Identity..." : "Verify OTP"}
        </button>

        {/* MESSAGE */}
        {message && (
          <p style={{ marginTop: "10px", color: "#00f0ff" }}>
            {message}
          </p>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },
  card: {
    padding: "40px",
    width: "360px",
    textAlign: "center"
  },
  otpContainer: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "20px"
  },
  otpBox: {
    width: "45px",
    height: "50px",
    textAlign: "center",
    fontSize: "20px",
    border: "1px solid #00f0ff",
    background: "transparent",
    color: "white",
    borderRadius: "8px",
    outline: "none",
    transition: "0.3s",
    boxShadow: "0 0 10px rgba(0,255,255,0.2)"
  },
  button: {
    marginTop: "20px",
    padding: "12px",
    width: "100%",
    background: "linear-gradient(90deg,#00f0ff,#6a00ff)",
    border: "none",
    color: "white",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold"
  }
};