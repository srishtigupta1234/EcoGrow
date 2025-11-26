import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="about-wrapper">

      {/* TOP BANNER */}
      <section className="about-hero">
        <h1>About <span>EcoGrow</span></h1>
        <p>
          Growing a greener future starts with small steps — EcoGrow helps you take them.
        </p>
      </section>

      {/* MAIN ABOUT SECTION */}
      <section className="about-main">
        <div className="about-left">
          <img
            src="https://cloudfrontgharpediabucket.gharpedia.com/uploads/2024/09/Indoor-Plants-Guide-01-0505180010.jpg"
            alt="EcoGrow Sustainable Gardening"
          />
        </div>

        <div className="about-right">
          <h2>Who We Are</h2>
          <p>
            EcoGrow is a sustainable plant and gardening brand dedicated to promoting
            eco-friendly living. We believe that greenery brings balance, positivity,
            and health into every space — and our goal is to make sustainable plant care
            accessible to everyone.
          </p>

          <h2>Our Mission</h2>
          <p>
            Our mission is to encourage a greener lifestyle by providing high-quality,
            environmentally conscious products. From home plants to organic fertilizers,
            we ensure everything supports nature instead of harming it.
          </p>

          <h2>Why EcoGrow?</h2>
          <ul>
            <li>✔ 100% eco-friendly & sustainable products</li>
            <li>✔ Affordable for every plant enthusiast</li>
            <li>✔ High-quality seeds, tools, and fertilizers</li>
            <li>✔ Safe for environment, pets, and kids</li>
            <li>✔ Guidance for new gardeners</li>
          </ul>

          <button className="about-btn">Explore Products</button>
        </div>
      </section>

      {/* VALUES SECTION */}
      <section className="about-values">
        <h2>Our Core Values</h2>

        <div className="value-grid">

          <div className="value-card">
            <h3>🌱 Sustainability</h3>
            <p>
              Every product we deliver is designed to be eco-friendly and safe for
              the environment.
            </p>
          </div>

          <div className="value-card">
            <h3>🌍 Nature First</h3>
            <p>
              We prioritize natural solutions over chemical-based alternatives
              to protect the planet.
            </p>
          </div>

          <div className="value-card">
            <h3>💚 Customer Care</h3>
            <p>
              From beginners to experts, we guide you at every step of your plant-care journey.
            </p>
          </div>

        </div>
      </section>

    </div>
  );
};

export default About;
