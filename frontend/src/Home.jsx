
import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  const bloodGroups = [
    "A+", "A-", "B+", "B-",
    "AB+", "AB-", "O+", "O-"
  ];

  const features = [
    {
      icon: "👥",
      title: "Donor Management",
      description:
        "Register, view and manage blood donor information easily."
    },
    {
      icon: "🩸",
      title: "Blood Inventory",
      description:
        "View available blood groups and manage blood unit records."
    },
    {
      icon: "❤️",
      title: "Donation Records",
      description:
        "Maintain and track blood donation details efficiently."
    },
    {
      icon: "📋",
      title: "Blood Requests",
      description:
        "Manage patient blood requests and update their status."
    },
    {
      icon: "🔐",
      title: "Secure Login",
      description:
        "Access the system through user registration and authentication."
    },
    {
      icon: "📊",
      title: "Dashboard",
      description:
        "View donors, donations, blood inventory and request summaries."
    }
  ];

  const steps = [
    {
      number: "01",
      icon: "📝",
      title: "Register",
      description:
        "Create an account and join our blood donation community."
    },
    {
      number: "02",
      icon: "🩸",
      title: "Donate Blood",
      description:
        "Register donor and donation details in the blood bank system."
    },
    {
      number: "03",
      icon: "🏥",
      title: "Manage Requests",
      description:
        "Manage patient blood requests and check available inventory."
    }
  ];

  return (
    <div className="home-page">

      {/* NAVBAR */}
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

      {/* HERO SECTION */}
      <section className="hero-section">

        <div className="hero-content">

          <span className="hero-tag">
            ❤️ Be Someone's Hero
          </span>

          <h1>
            Donate Blood,
            <span> Save Lives!</span>
          </h1>

          <p>
            Your one donation can give someone another
            chance to live. Join our blood donation
            community and help save lives.
          </p>

          <div className="hero-buttons">
            <Link to="/register" className="primary-btn">
              ❤️ Become a Donor
            </Link>

            <Link to="/login" className="secondary-btn">
              Login
            </Link>
          </div>

          <div className="hero-note">
            <span>🩸</span>
            <p>Every Donation Makes A Difference</p>
          </div>

        </div>

        {/* RIGHT SIDE IMAGE */}
        <div className="hero-image">
          <img
            src="https://images.pexels.com/photos/6823568/pexels-photo-6823568.jpeg"
            alt="Blood Donation"
          />

          <div className="image-caption">
            <h2>Every Drop Counts</h2>
            <p>Be a Hero. Donate Blood.</p>
          </div>
        </div>

      </section>

      {/* INFORMATION CARDS */}
      <section className="home-cards">

        <div className="home-card">
          <h2>❤️</h2>
          <h3>Save Lives</h3>
          <p>
            Your blood donation can help patients
            who need blood.
          </p>
        </div>

        <div className="home-card">
          <h2>🩸</h2>
          <h3>Donate Blood</h3>
          <p>
            Become a blood donor and help people
            during medical emergencies.
          </p>
        </div>

        <div className="home-card">
          <h2>🤝</h2>
          <h3>Join Community</h3>
          <p>
            Be part of a community that cares
            about saving lives.
          </p>
        </div>

      </section>

      {/* ABOUT OUR SYSTEM */}
      <section className="home-details">

        <div className="home-section-heading">
          <span>ABOUT OUR PROJECT</span>
          <h2>About Blood Bank Management System</h2>
          <p>
            A digital platform designed to simplify
            blood donation and blood bank management.
          </p>
        </div>

        <div className="home-about-content">
          <div className="home-about-icon">
            🏥
          </div>

          <div>
            <h3>Making Blood Management Easier</h3>

            <p>
              Blood Bank Management System is a full-stack
              web application developed to manage blood donors,
              blood donations, blood inventory and patient
              blood requests.
            </p>

            <p>
              The system helps organize blood bank information
              in one place and makes donor and request
              management easier for authorized users.
            </p>

            <Link to="/about" className="home-read-more">
              Learn More About Us →
            </Link>
          </div>
        </div>

      </section>

      {/* WHY DONATE BLOOD */}
      <section className="home-why-donate">

        <div className="home-section-heading">
          <span>MAKE A DIFFERENCE</span>
          <h2>Why Donate Blood?</h2>
          <p>
            Blood donation plays an important role
            in healthcare and emergency treatment.
          </p>
        </div>

        <div className="home-why-grid">

          <div className="home-why-card">
            <span>🚑</span>
            <h3>Emergency Support</h3>
            <p>
              Blood may be needed during accidents,
              surgeries and medical emergencies.
            </p>
          </div>

          <div className="home-why-card">
            <span>🏥</span>
            <h3>Patient Care</h3>
            <p>
              Blood and its components support
              patients receiving medical treatment.
            </p>
          </div>

          <div className="home-why-card">
            <span>💗</span>
            <h3>Humanity</h3>
            <p>
              Donating blood is a meaningful way
              to help people in need.
            </p>
          </div>

        </div>

      </section>

      {/* BLOOD GROUPS */}
      <section className="home-blood-groups">

        <div className="home-section-heading">
          <span>BLOOD INFORMATION</span>
          <h2>Different Blood Groups</h2>
          <p>
            Our system manages all eight common
            ABO and Rh blood group categories.
          </p>
        </div>

        <div className="blood-group-grid">
          {bloodGroups.map((group) => (
            <div className="blood-group-item" key={group}>
              <span>🩸</span>
              <h3>{group}</h3>
            </div>
          ))}
        </div>

      </section>

      {/* HOW OUR SYSTEM WORKS */}
      <section className="home-how-it-works">

        <div className="home-section-heading">
          <span>SIMPLE PROCESS</span>
          <h2>How Our System Works</h2>
          <p>
            A simple process to organize blood bank activities.
          </p>
        </div>

        <div className="home-process-grid">

          {steps.map((step) => (
            <div className="home-process-card" key={step.number}>

              <span className="process-number">
                {step.number}
              </span>

              <div className="process-icon">
                {step.icon}
              </div>

              <h3>{step.title}</h3>

              <p>{step.description}</p>

            </div>
          ))}

        </div>

      </section>

      {/* SYSTEM FEATURES */}
      <section className="home-system-features">

        <div className="home-section-heading">
          <span>OUR FEATURES</span>
          <h2>What Our System Provides</h2>
          <p>
            Useful features for organized blood bank management.
          </p>
        </div>

        <div className="home-feature-grid">

          {features.map((feature, index) => (
            <div className="home-feature-card" key={index}>

              <div className="feature-icon">
                {feature.icon}
              </div>

              <h3>{feature.title}</h3>

              <p>{feature.description}</p>

            </div>
          ))}

        </div>

      </section>

      {/* CALL TO ACTION */}
      <section className="home-cta">

        <h2>Be Someone's Hope Today!</h2>

        <p>
          Join our blood donation community.
          Your contribution can make a difference.
        </p>

        <Link to="/register" className="home-cta-btn">
          ❤️ Register as a Donor
        </Link>

      </section>

      {/* FOOTER */}
      <footer className="home-footer">

        <h3>🩸 Blood Bank Management System</h3>

        <p>
          Managing Donors, Donations, Inventory
          and Blood Requests.
        </p>

        <p>
          © 2026 Blood Bank Management System |
          Donate Blood, Save Lives!
        </p>

      </footer>

    </div>
  );
}

export default Home;
