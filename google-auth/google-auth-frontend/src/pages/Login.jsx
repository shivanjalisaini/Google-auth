import { useState } from "react";
import axios from "axios";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    alert("Email/Password login API can be added here");
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Welcome Back</h2>
        <p style={styles.subtitle}>Login to your account</p>

        {/* Email Password Login */}
        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={styles.input}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={styles.input}
          />

          <button type="submit" style={styles.loginBtn}>
            Sign In
          </button>
        </form>

        {/* Divider */}
        <div style={styles.divider}>
          <span style={styles.line}></span>
          <span style={styles.or}>OR</span>
          <span style={styles.line}></span>
        </div>

        {/* Google Login */}
        <a href="http://localhost:5000/auth/google" style={styles.googleBtn}>
          <img
            src="https://developers.google.com/identity/images/g-logo.png"
            alt="google"
            style={styles.googleIcon}
          />
          Continue with Google
        </a>

        <p style={styles.footerText}>
          Don't have an account? <span style={styles.signup}>Sign up</span>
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
    alignItems: "center",
    background: "linear-gradient(135deg, #667eea, #764ba2)"
  },
  card: {
    width: 350,
    padding: 30,
    borderRadius: 10,
    background: "#fff",
    boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
    textAlign: "center"
  },
  title: {
    marginBottom: 5
  },
  subtitle: {
    color: "#666",
    marginBottom: 20
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: 12
  },
  input: {
    padding: 12,
    borderRadius: 6,
    border: "1px solid #ddd",
    fontSize: 14
  },
  loginBtn: {
    padding: 12,
    background: "#667eea",
    border: "none",
    borderRadius: 6,
    color: "#fff",
    fontSize: 15,
    cursor: "pointer"
  },
  divider: {
    display: "flex",
    alignItems: "center",
    margin: "20px 0"
  },
  line: {
    flex: 1,
    height: 1,
    background: "#ddd"
  },
  or: {
    margin: "0 10px",
    color: "#888",
    fontSize: 13
  },
  googleBtn: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    padding: 12,
    border: "1px solid #ddd",
    borderRadius: 6,
    textDecoration: "none",
    color: "#333",
    fontWeight: 500
  },
  googleIcon: {
    width: 18
  },
  footerText: {
    marginTop: 15,
    fontSize: 13,
    color: "#666"
  },
  signup: {
    color: "#667eea",
    cursor: "pointer"
  }
};
