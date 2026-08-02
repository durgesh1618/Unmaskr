import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await API.post("/auth/login", form);

      console.log("LOGIN RESPONSE:", res.data);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem(
        "name",
        res.data.user?.name || "User"
      );

      // Smooth transition
      // document.body.style.opacity = "0";

      navigate("/dashboard");

    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card} className="glass">
        <h2 className="neon">🔐 Unmaskr Access</h2>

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

        <button style={styles.button} onClick={handleLogin}>
          {loading ? "Scanning Identity..." : "Login"}
        </button>

        {error && <p style={{ color: "#ff4d4d" }}>{error}</p>}

        <p style={{ marginTop: "10px" }}>
          No access?{" "}
          <span
            style={{ color: "#00f0ff", cursor: "pointer" }}
            onClick={() => navigate("/register")}
          >
            Create Identity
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
    borderRadius: "8px",
    outline: "none"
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