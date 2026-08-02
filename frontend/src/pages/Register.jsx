import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleRegister = async () => {
    setLoading(true);
    setMessage("");
    if (!form.name || !form.email || !form.password) {
        setMessage("All fields are required");
        return;
    }
    console.log("Sending Register Data:", form);

    try {
      const res = await API.post("/auth/register", form);

      setMessage("OTP sent to your email");

      // Move to OTP page
      setTimeout(() => {
        navigate("/verify-otp", { state: { email: form.email } });
      }, 1000);

    } catch (err) {
      setMessage(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card} className="glass">
        <h2 className="neon">🧠 Create Secure Identity</h2>

        <input
          style={styles.input}
          placeholder="Full Name"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          style={styles.input}
          placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          type="password"
          style={styles.input}
          placeholder="Password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button style={styles.button} onClick={handleRegister}>
          {loading ? "Generating Secure OTP..." : "Register"}
        </button>

        {message && (
          <p style={{ marginTop: "10px", color: "#00f0ff" }}>{message}</p>
        )}

        <p style={{ marginTop: "10px" }}>
          Already verified?{" "}
          <span
            style={{ color: "#00f0ff", cursor: "pointer" }}
            onClick={() => navigate("/")}
          >
            Login
          </span>
        </p>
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
    width: "340px",
    textAlign: "center"
  },
  input: {
    width: "100%",
    padding: "12px",
    marginTop: "15px",
    background: "transparent",
    border: "1px solid #00f0ff",
    color: "white",
    borderRadius: "8px"
  },
  button: {
    marginTop: "20px",
    padding: "12px",
    width: "100%",
    background: "linear-gradient(90deg,#00f0ff,#6a00ff)",
    border: "none",
    color: "white",
    borderRadius: "8px",
    cursor: "pointer"
  }
};