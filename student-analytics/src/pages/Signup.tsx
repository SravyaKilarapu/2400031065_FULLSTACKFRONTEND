import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import "./Auth.css";

function Signup() {
  const navigate = useNavigate();

  const [role, setRole] = useState("teacher");

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSignup = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    const userData = {
      ...formData,
      role: role,
    };

    localStorage.setItem("user", JSON.stringify(userData));

    alert(`${role === "teacher" ? "Teacher" : "Student"} Account Created Successfully!`);

    navigate("/");
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h2>Create Account</h2>

        {/* Role Toggle */}
        <div className="toggle-wrapper">
          <div className="toggle-container">
            <div className={`toggle-slider ${role}`}></div>

            <div
              className="toggle-option"
              onClick={() => setRole("teacher")}
            >
              Teacher
            </div>

            <div
              className="toggle-option"
              onClick={() => setRole("student")}
            >
              Student
            </div>
          </div>
        </div>

        <form onSubmit={handleSignup}>
          <div className="input-box">
            <input
              type="text"
              name="firstName"
              placeholder="First Name"
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-box">
            <input
              type="text"
              name="lastName"
              placeholder="Last Name"
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-box">
            <input
              type="email"
              name="email"
              placeholder="Email"
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-box">
            <input
              type="text"
              name="mobile"
              placeholder="Mobile Number"
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-box">
            <input
              type="password"
              name="password"
              placeholder="Password"
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-box">
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="auth-btn">
            Sign Up as {role === "teacher" ? "Teacher" : "Student"}
          </button>
        </form>

        <p className="bottom-text">
          Already have an account? <Link to="/">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;