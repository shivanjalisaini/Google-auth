import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div style={styles.nav}>
      <h2 style={styles.logo}>MyApp</h2>

      <div style={styles.right}>
        <button style={styles.btn} onClick={() => navigate("/dashboard")}>
          Dashboard
        </button>
        <button style={styles.btn} onClick={() => navigate("/profile")}>
          Profile
        </button>
        <button style={styles.logout} onClick={logout}>
          Logout
        </button>
      </div>
    </div>
  );
}

const styles = {
  nav: {
    height: 60,
    background: "#1e293b",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 20px",
    color: "#fff"
  },
  logo: {
    margin: 0
  },
  right: {
    display: "flex",
    gap: 12
  },
  btn: {
    background: "transparent",
    border: "1px solid #94a3b8",
    color: "#fff",
    padding: "6px 12px",
    borderRadius: 6,
    cursor: "pointer"
  },
  logout: {
    background: "#ef4444",
    border: "none",
    color: "#fff",
    padding: "6px 14px",
    borderRadius: 6,
    cursor: "pointer"
  }
};
