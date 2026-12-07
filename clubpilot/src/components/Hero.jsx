import React from 'react';
import heroImage from "../logo.jpeg";

function Hero() {
  return (
    <section className="page-intro">
      <div className="shining-part">
        <div className="glowing-part1"></div>
        <div className="glowing-part-2"></div>
      </div>

      <div className="club-pilot-main-writing">
        <div className="hero-image-wrapper" data-aos="zoom-out">
          <img src={heroImage} alt="Logo" className="hero-image-top" />
        </div>
        <div className="club-pilot-text">Club Pilot</div>

        <h1 className="club-pilot-the-Complete-part" data-aos="fade-up" data-aos-duration="900" data-aos-delay="100">
          The Complete <span>Club Management System.</span>
        </h1>

        <p className="club-pilot-para" data-aos="fade-up" data-aos-duration="800" data-aos-delay="200">
          Manage members, events, finances &amp; approvals seamlessly. Built for admins and club leaders to work together efficiently.
        </p>
      </div>
    </section>
  );
}

export default Hero;