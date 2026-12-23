
import React, { useState } from "react";
import axios from "axios";
import "./Contact.css";

const API_URL = "https://blood-bank-backend-tp8x.onrender.com/api/";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSuccess("");
    setError("");
    setLoading(true);

    try {
      const response = await axios.post(
        `${API_URL}contact/`,
        formData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      setSuccess(
        response.data.message || "Message sent successfully!"
      );

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });

    } catch (err) {
      console.error("Contact Error:", err.response?.data || err);

      setError(
        err.response?.data
          ? JSON.stringify(err.response.data)
          : "Message send failed. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-page">

      <section className="contact-hero">
        <h1>Contact Us</h1>
        <p>We are here to help you. Get in touch with us.</p>
      </section>

      <div className="contact-container">

        <div className="contact-info">
          <h2>Get In Touch</h2>

          <div className="contact-item">
            <h3>📍 Address</h3>
            <p>Blood Bank Management System, Gujarat, India</p>
          </div>

          <div className="contact-item">
            <h3>📞 Phone</h3>
            <p>+91 98765 43210</p>
          </div>

          <div className="contact-item">
            <h3>✉️ Email</h3>
            <p>bloodbank@example.com</p>
          </div>

          <div className="contact-item">
            <h3>🕒 Working Hours</h3>
            <p>Monday - Saturday: 9 AM - 6 PM</p>
          </div>
        </div>

        <div className="contact-form-card">
          <h2>Send Us a Message</h2>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
              required
            />

            <textarea
              name="message"
              placeholder="Write your Message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            />

            <button type="submit" disabled={loading}>
              {loading ? "Sending..." : "Send Message"}
            </button>

            {success && (
              <p className="contact-success">{success}</p>
            )}

            {error && (
              <p className="contact-error">{error}</p>
            )}

          </form>
        </div>

      </div>
    </div>
  );
}

export default Contact;
