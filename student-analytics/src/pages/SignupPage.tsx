import { useNavigate } from "react-router-dom";

export default function SignupPage() {
  const navigate = useNavigate();

  const handleSignup = () => {
    navigate("/");
  };

  return (
    <div className="app-shell app-shell--no-sidebar">
      <div style={{ textAlign: "center" }}>
        <h2>Signup Page</h2>
        <button className="btn" onClick={handleSignup}>
          Back to Login
        </button>
      </div>
    </div>
  );
}