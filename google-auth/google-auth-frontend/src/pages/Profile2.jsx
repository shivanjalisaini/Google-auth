import axios from "axios";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/");
      return;
    }

    axios.get("http://localhost:5000/auth/profile", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
    .then(res => setUser(res.data))
    .catch(err => {
      console.error("Profile API Error:", err.response?.data || err.message);

      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        navigate("/");
      }
    });

  }, []);

  if (!user) return <h2 style={{ textAlign: "center" }}>Loading...</h2>;

  return (
    <div>
      <Navbar />
      <div style={styles.container}>
        <div style={styles.card}>
          <img src={user.avatar} alt="profile" style={styles.avatar} />
          <h2>{user.name}</h2>
          <p>{user.email}</p>

          <button style={styles.logout} onClick={logout}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

function logout() {
  localStorage.removeItem("token");
  window.location.href = "/";
}

const styles = {
  container: {
    height: "calc(100vh - 60px)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f1f5f9"
  },
  card: {
    background: "#fff",
    padding: 40,
    borderRadius: 15,
    textAlign: "center",
    width: 320,
    boxShadow: "0 10px 25px rgba(0,0,0,0.12)"
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: "50%",
    objectFit: "cover",
    marginBottom: 15,
    border: "4px solid #6366f1"
  },
  logout: {
    marginTop: 20,
    padding: "10px 18px",
    background: "#ef4444",
    border: "none",
    color: "#fff",
    borderRadius: 6,
    cursor: "pointer"
  }
};
