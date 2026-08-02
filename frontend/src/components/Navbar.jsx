import { useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();

  const isActive = (path) =>
    location.pathname === path ? styles.active : {};

  return (
    <div style={styles.nav}>
      <h3 className="neon">Unmaskr</h3>

      <div>
        <span
          style={{ ...styles.link, ...isActive("/dashboard") }}
          onClick={() => (window.location.href = "/dashboard")}
        >
          Dashboard
        </span>

        <span
          style={{ ...styles.link, ...isActive("/analyze") }}
          onClick={() => (window.location.href = "/analyze")}
        >
          Analyze
        </span>

        <span
          style={styles.logout}
          onClick={() => {
            localStorage.clear();
            window.location.href = "/";
          }}
        >
          Logout
        </span>
      </div>
    </div>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px 30px",
    borderBottom: "1px solid rgba(0,255,255,0.2)"
  },
  link: {
    margin: "0 10px",
    cursor: "pointer",
    transition: "0.3s"
  },
  active: {
    color: "#00f0ff",
    textShadow: "0 0 10px #00f0ff"
  },
  logout: {
    marginLeft: "15px",
    color: "red",
    cursor: "pointer"
  }
};