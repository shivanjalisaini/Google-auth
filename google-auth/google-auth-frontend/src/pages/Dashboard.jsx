import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

export default function Dashboard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
  const params = new URLSearchParams(window.location.search);
  const tokenFromUrl = params.get("token");

  if (tokenFromUrl) {
    localStorage.setItem("token", tokenFromUrl);
    window.history.replaceState({}, document.title, "/dashboard");
  }

  const token = localStorage.getItem("token");

  if (!token) return;

  axios.get("http://localhost:5000/auth/profile", {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }).then(res => setUser(res.data))
    .catch(() => localStorage.removeItem("token"));
}, []);


  return (
    <div>
      <Navbar />

      <div style={styles.container}>
        <h1 style={styles.title}>Welcome to Dashboard 🚀</h1>
        <p style={styles.subtitle}>You are successfully logged in.</p>

        {/* Stats */}
        <div style={styles.statsGrid}>
          <StatCard title="Account Type" value="Google OAuth" />
          <StatCard title="Session" value="Active" />
          <StatCard title="Logins" value="1" />
          <StatCard title="Last Login" value="Just now" />
        </div>

        {/* User Info */}
        {user && (
          <div style={styles.profileCard}>
            <img src={user.avatar} alt="profile" style={styles.avatar} />
            <div>
              <h2>{user.name}</h2>
              <p>{user.email}</p>
              <small>User ID: {user._id}</small>
            </div>
          </div>
        )}

        {/* Activity */}
        <div style={styles.activity}>
          <h3>Recent Activity</h3>
          <ul>
            <li>✅ Logged in via Google</li>
            <li>🔐 JWT Session generated</li>
            <li>📦 Profile loaded</li>
            <li>🚀 Dashboard accessed</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value }) {
  return (
    <div style={styles.statCard}>
      <p style={styles.statTitle}>{title}</p>
      <h2>{value}</h2>
    </div>
  );
}

const styles = {
  container: {
    padding: 30,
    background: "#f8fafc",
    minHeight: "calc(100vh - 60px)"
  },
  title: {
    marginBottom: 5
  },
  subtitle: {
    color: "#64748b"
  },
  statsGrid: {
    marginTop: 25,
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: 20
  },
  statCard: {
    background: "#fff",
    padding: 20,
    borderRadius: 12,
    boxShadow: "0 5px 15px rgba(0,0,0,0.08)"
  },
  statTitle: {
    color: "#64748b",
    marginBottom: 5
  },
  profileCard: {
    marginTop: 30,
    background: "#fff",
    padding: 25,
    borderRadius: 15,
    display: "flex",
    gap: 20,
    alignItems: "center",
    boxShadow: "0 5px 15px rgba(0,0,0,0.08)"
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: "50%",
    border: "3px solid #6366f1"
  },
  activity: {
    marginTop: 30,
    background: "#fff",
    padding: 25,
    borderRadius: 15,
    boxShadow: "0 5px 15px rgba(0,0,0,0.08)"
  }
};
