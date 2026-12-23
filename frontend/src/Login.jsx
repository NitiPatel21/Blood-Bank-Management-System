
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        "https://blood-bank-backend-tp8x.onrender.com/api/login/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ username, password }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("access_token", data.access);
        localStorage.setItem("refresh_token", data.refresh);
        localStorage.setItem("is_staff", String(data.is_staff));

        alert("Login Successful!");

        if (data.is_staff === true) {
          navigate("/admin-dashboard");
        } else {
          navigate("/user-dashboard");
        }
      } else {
        setError("Invalid Username or Password!");
      }
    } catch (error) {
      setError("Backend Server Connection Failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">

        {/* Left Side - Login Form */}
        <div className="login-right">
          <div className="login-logo">🩸 Blood Bank</div>

          <h2>Welcome Back!</h2>
          <p className="login-subtitle">
            Login to your account
          </p>

          <form onSubmit={handleSubmit}>
            <label>Username</label>
            <input
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />

            <label>Password</label>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {error && (
              <p className="login-error">{error}</p>
            )}

            <button type="submit" disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <p className="forgot-link">
            <Link to="/forgot-password">
              Forgot Password?
            </Link>
          </p>

          <p className="register-text">
            Don't have an account?
            <Link to="/register"> Register Now</Link>
          </p>

          <Link to="/" className="back-home">
            ← Back to Home
          </Link>
        </div>

        {/* Right Side - Image */}
        <div className="login-left">
          <img
            src="https://images.pexels.com/photos/37553387/pexels-photo-37553387.jpeg"
            alt="Blood Donation"
          />

          <div className="login-image-caption">
            <h1>Donate Blood</h1>
            <h2>Save Lives!</h2>
            <p>
              Your small contribution can give someone
              a second chance at life.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Login;
