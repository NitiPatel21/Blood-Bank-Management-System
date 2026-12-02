
import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home-page">

      {/* Navbar */}
      <nav className="home-navbar">
        <h2>🩸 Blood Bank</h2>

        <div className="home-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/login">Login</Link>
          <Link to="/register" className="register-btn">
            Register
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>
            Donate Blood,
            <span> Save Lives!</span>
          </h1>

          <p>
            Your one donation can give someone another chance
            to live. Join our blood donation community and
            help save lives.
          </p>

          <div className="hero-buttons">
            <Link to="/register" className="primary-btn">
              Become a Donor
            </Link>

            <Link to="/login" className="secondary-btn">
              Login
            </Link>
          </div>
        </div>

        <div className="hero-image">
          🩸
          <h2>Every Drop Counts</h2>
          <p>Be a Hero. Donate Blood.</p>
        </div>
      </section>

      {/* Information Cards */}
      <section className="home-cards">
        <div className="home-card">
          <h2>❤️</h2>
          <h3>Save Lives</h3>
          <p>Your blood donation can save someone's life.</p>
        </div>

        <div className="home-card">
          <h2>🩸</h2>
          <h3>Donate Blood</h3>
          <p>Become a blood donor and help people in need.</p>
        </div>

        <div className="home-card">
          <h2>🤝</h2>
          <h3>Join Community</h3>
          <p>Be part of a community that cares for others.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <p>© 2026 Blood Bank Management System | Donate Blood, Save Lives!</p>
      </footer>

    </div>
  );
}

export default Home;
