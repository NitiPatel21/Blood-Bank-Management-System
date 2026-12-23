
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./ForgotPassword.css";

function ForgotPassword() {
  const [username, setUsername] = useState("");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [step, setStep] = useState(1);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const getQuestion = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(
        "https://blood-bank-backend-tp8x.onrender.com/api/forgot-password/question/",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setQuestion(data.security_question);
        setStep(2);
      } else {
        setError(data.error || "Username not found.");
      }
    } catch {
      setError("Backend Server Connection Failed!");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(
        "https://blood-bank-backend-tp8x.onrender.com/api/forgot-password/reset/",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            username,
            security_answer: answer,
            new_password: newPassword,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setMessage(data.message);
        setStep(3);
      } else {
        setError(
          Array.isArray(data.error)
            ? data.error.join(" ")
            : data.error || "Password reset failed."
        );
      }
    } catch {
      setError("Backend Server Connection Failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="forgot-page">
      <div className="forgot-container">
        <h1>🩸 Forgot Password</h1>
        <p className="forgot-subtitle">
          Reset your Blood Bank account password
        </p>

        {step === 1 && (
          <form onSubmit={getQuestion}>
            <label>Username</label>
            <input
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
            <button type="submit" disabled={loading}>
              {loading ? "Please wait..." : "Continue"}
            </button>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={handleReset}>
            <label>Security Question</label>
            <p className="security-question">{question}</p>

            <label>Security Answer</label>
            <input
              type="text"
              placeholder="Enter your security answer"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              required
            />

            <label>New Password</label>
            <input
              type="password"
              placeholder="Enter new password (minimum 8 characters)"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              minLength={8}
              required
            />

            <button type="submit" disabled={loading}>
              {loading ? "Resetting..." : "Reset Password"}
            </button>
          </form>
        )}

        {step === 3 && (
          <div className="success-message">
            <h3>Success!</h3>
            <p>{message}</p>
            <Link to="/login">Go to Login</Link>
          </div>
        )}

        {error && <p className="forgot-error">{error}</p>}

        {step !== 3 && (
          <p className="forgot-back">
            <Link to="/login">← Back to Login</Link>
          </p>
        )}
      </div>
    </div>
  );
}

export default ForgotPassword;
