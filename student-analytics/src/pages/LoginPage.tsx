import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Auth.css";

function generateCaptchaText() {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let text = "";
  for (let i = 0; i < 6; i++) {
    text += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return text;
}

export default function LoginPage() {
  const navigate = useNavigate();
  const [role, setRole] = useState<"teacher" | "student">("teacher");
  const [captchaText, setCaptchaText] = useState(generateCaptchaText());
  const [captchaInput, setCaptchaInput] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    if (captchaInput !== captchaText) {
      alert("Incorrect CAPTCHA");
      setCaptchaText(generateCaptchaText());
      return;
    }

    if (role === "teacher") {
      navigate("/teacher");
    } else {
      navigate("/student/s1");
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <div className="login-icon">🎓</div>

        <h2>Student Performance Analytics</h2>
        <p className="subtitle">
          Track progress, analyze performance, and drive academic success
        </p>

        <div className="role-toggle">
          <button
            className={role === "teacher" ? "active" : ""}
            onClick={() => setRole("teacher")}
          >
            Teacher
          </button>
          <button
            className={role === "student" ? "active" : ""}
            onClick={() => setRole("student")}
          >
            Student
          </button>
        </div>

        <form onSubmit={handleLogin}>
          <label>Email</label>
          <input type="email" required />

          <label>Password</label>
          <input type="password" required />

          <label>CAPTCHA *</label>
          <div className="captcha-display">
            <span className="captcha-text">{captchaText}</span>
            <button
              type="button"
              className="refresh-btn"
              onClick={() => setCaptchaText(generateCaptchaText())}
            >
              ↻
            </button>
          </div>

          <input
            type="text"
            placeholder="Enter CAPTCHA"
            value={captchaInput}
            onChange={(e) => setCaptchaInput(e.target.value)}
            required
          />

          <button type="submit" className="login-btn">
            Login as {role === "teacher" ? "Teacher" : "Student"}
          </button>
        </form>

        <p className="signup-text">
          Don’t have an account? <Link to="/signup">Sign up</Link>
        </p>
      </div>
    </div>
  );
}