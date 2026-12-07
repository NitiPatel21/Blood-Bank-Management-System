
import React from "react";
import "./About.css";

function About() {
  return (
    <div className="about-page">

      <section className="about-hero">
        <h1>About Us</h1>
        <p>Saving Lives Through Blood Donation</p>
      </section>

      <section className="about-main">

        <div className="about-content">
          <h2>Who We Are</h2>
          <p>
            Blood Bank Management System is a platform designed to
            connect blood donors with people who need blood.
            Our goal is to make blood availability and donation
            management simple, fast and reliable.
          </p>

          <h2>Our Mission</h2>
          <p>
            Our mission is to help save lives by managing blood
            donations, blood inventory and blood requests efficiently.
          </p>

          <h2>Our Vision</h2>
          <p>
            We aim to create a community where every person can
            access blood when needed and every donor can contribute
            to saving lives.
          </p>
        </div>

        <div className="about-image">
          <img
            src="https://www.smhbhopal.com/upload/events/sagar-multispeciality-blood-donation-camp-3-1724764946.png"
            alt="Blood Donation Camp"
          />

          <div className="about-image-caption">
            <h3>Be Someone's Hero</h3>
            <p>Donate Blood, Save Lives!</p>
          </div>
        </div>

      </section>

      <section className="about-highlight">
        <h2>Donate Blood, Save Lives!</h2>
        <p>Every drop of blood can make a difference.</p>
      </section>

    </div>
  );
}

export default About;
