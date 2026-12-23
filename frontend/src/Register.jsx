
import React, { useState } from "react";
import "./Register.css";

function Register() {
  const [formData, setFormData] = useState({
    full_name: "",
    username: "",
    email: "",
    password: "",
    confirm_password: "",
    security_question: "",
    security_answer: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (formData.password !== formData.confirm_password) {
      setMessage("Passwords do not match!");
      return;
    }

    if (formData.password.length < 8) {
      setMessage("Password must be at least 8 characters.");
      return;
    }

    if (!formData.security_question || !formData.security_answer.trim()) {
      setMessage("Please select a security question and enter its answer.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
      "https://blood-bank-backend-tp8x.onrender.com/api/register/",        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            full_name: formData.full_name,
            username: formData.username,
            email: formData.email,
            password: formData.password,
            security_question: formData.security_question,
            security_answer: formData.security_answer.trim(),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        const errorMessage = Object.entries(data)
          .map(([key, value]) => `${key}: ${value}`)
          .join(" | ");

        throw new Error(errorMessage || "Registration failed");
      }

      setMessage("Registration successful! You can now Login.");

      setFormData({
        full_name: "",
        username: "",
        email: "",
        password: "",
        confirm_password: "",
        security_question: "",
        security_answer: "",
      });

    } catch (error) {
      setMessage(error.message || "Backend connection failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-container">

      {/* Left Side - Registration Form */}
      <div className="register-card">
        <h1>Create Account</h1>
        <p>Join Blood Bank Management System</p>

        <form onSubmit={handleSubmit}>
          <label>Full Name</label>
          <input
            type="text"
            name="full_name"
            placeholder="Enter your full name"
            value={formData.full_name}
            onChange={handleChange}
            required
          />

          <label>Username</label>
          <input
            type="text"
            name="username"
            placeholder="Enter username"
            value={formData.username}
            onChange={handleChange}
            required
          />

          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Enter password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <label>Confirm Password</label>
          <input
            type="password"
            name="confirm_password"
            placeholder="Confirm password"
            value={formData.confirm_password}
            onChange={handleChange}
            required
          />

          <label>Security Question</label>
          <select
            name="security_question"
            value={formData.security_question}
            onChange={handleChange}
            required
          >
            <option value="">Select Security Question</option>
            <option value="city">What is your favourite city?</option>
            <option value="school">What was your first school name?</option>
            <option value="friend">What is your childhood friend's name?</option>
            <option value="food">What is your favourite food?</option>
          </select>

          <label>Security Answer</label>
          <input
            type="text"
            name="security_answer"
            placeholder="Enter your answer"
            value={formData.security_answer}
            onChange={handleChange}
            required
          />

          {message && (
            <p className="register-message">{message}</p>
          )}

          <button type="submit" disabled={loading}>
            {loading ? "Registering..." : "Register"}
          </button>
        </form>
      </div>

      {/* Right Side - Different Blood Donation Image */}
      <div className="register-image">
        <img
          src="https://images.pexels.com/photos/13009648/pexels-photo-13009648.jpeg?auto=compress&cs=tinysrgb&w=1200"
          alt="Volunteer donating blood in hospital"
        />

        <div className="register-image-caption">
          <h2>Become a Life Saver!</h2>
          <p>
            Join our community of blood donors.
            Your one donation can save someone's life.
          </p>
        </div>
      </div>

    </div>
  );
}

export default Register;
