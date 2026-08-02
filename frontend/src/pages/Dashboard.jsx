import { useEffect, useState } from "react";
import API from "../services/api";
// import Navbar from "../components/Navbar";

export default function Dashboard() {
  const [scans, setScans] = useState([]);
  const [loading, setLoading] = useState(true);

  // 👇 GET USER NAME
  const fullName = localStorage.getItem("name") || "User";
  const cleanName = fullName.replace(/[^a-zA-Z ]/g, "");
  const firstName = cleanName.split(" ")[0];

  useEffect(() => {
    const fetchScans = async () => {
      try {
        const res = await API.get("/scans");
        console.log("SCANS:", res.data);

        setScans(res.data);
      } catch (err) {
        console.log("ERROR:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchScans();
  }, []);

  // 🔄 LOADING SCREEN
  if (loading) {
    return (
      <div style={styles.center}>
        <h2 className="neon">🧠 Loading AI Intelligence...</h2>
      </div>
    );
  }

  return (
    // <>
    // <Navbar />
    <div style={styles.container}>

      {/* 🔥 WELCOME MESSAGE */}
      <h2 className="neon">👋 Welcome, {firstName}</h2>
      <p style={{ opacity: 0.6 }}>
        Your AI threat detection dashboard is ready.
      </p>

      {/* 🔥 ACTION BUTTON */}
      <button
        style={styles.button}
        onClick={() => window.location.href = "/analyze"}
      >
        🚀 Analyze New Text
      </button>

      {/* 🔥 LOGOUT BUTTON */}
      <button
        style={styles.logout}
        onClick={() => {
          localStorage.clear();
          window.location.href = "/";
        }}
      >
        Logout
      </button>

      {/* 🔥 SCANS */}
      {scans.length === 0 ? (
        <p style={{ opacity: 0.6, marginTop: "20px" }}>
          No scans yet...
        </p>
      ) : (
        <div style={styles.grid}>
          {scans.map((scan, index) => (
            <div key={index} style={styles.card} className="glass">
              <p><strong>Text:</strong></p>
              <p style={{ opacity: 0.7 }}>{scan.text}</p>

              <p>Risk Score: {scan.riskScore}</p>

              <p style={{
                color:
                  scan.verdict === "High"
                    ? "red"
                    : scan.verdict === "Moderate"
                    ? "yellow"
                    : "lime"
              }}>
                {scan.verdict}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
    // </>
  );
}

const styles = {
  container: {
    padding: "40px"
  },
  center: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },
  button: {
    marginTop: "15px",
    padding: "10px 20px",
    background: "linear-gradient(90deg,#00f0ff,#6a00ff)",
    border: "none",
    color: "white",
    borderRadius: "8px",
    cursor: "pointer"
  },
  logout: {
    marginLeft: "10px",
    padding: "10px 15px",
    background: "red",
    border: "none",
    color: "white",
    borderRadius: "6px",
    cursor: "pointer"
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
    gap: "20px",
    marginTop: "20px"
  },
  card: {
    padding: "20px"
  }
};