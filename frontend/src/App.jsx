import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import VerifyOTP from "./pages/VerifyOTP";
import Dashboard from "./pages/Dashboard";
import Analyze from "./pages/Analyze";

/* 🔥 PARTICLES COMPONENT */
function Particles() {
  const particles = Array.from({ length: 40 });

  return (
    <>
      {particles.map((_, i) => (
        <div
          key={i}
          className="particle"
          style={{
            position: "fixed",
            width: "3px",
            height: "3px",
            background: "#00f0ff",
            borderRadius: "50%",
            left: Math.random() * 100 + "vw",
            top: Math.random() * 100 + "vh",
            animation: "floatParticles linear infinite",
            animationDuration: (5 + Math.random() * 10) + "s",
            opacity: Math.random(),
            zIndex: -1
          }}
        />
      ))}
    </>
  );
}

function App() {
  return (
    <Router>

      {/* 🔥 BACKGROUND EFFECTS */}
      <Particles />
      <div className="scanline"></div>

      {/* 🔥 ROUTES */}
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verify-otp" element={<VerifyOTP />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/analyze" element={<Analyze />} />
      </Routes>

    </Router>
  );
}

export default App;