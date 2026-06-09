import React from "react";
import { useNavigate } from "react-router-dom";
import { 
  FaLeaf, 
  FaEarthAmericas, 
  FaHandHoldingHeart, 
  FaChevronRight, 
  FaPlantWilt, 
  FaSeedling, 
  FaShieldCat,
  FaCircle 
} from "react-icons/fa6";
import about from "../../assets/about.jpg"
import "./About.css";

const About = () => {
  const navigate = useNavigate();

  return (
    <div className="about-wrapper">
      
      {/* 1. PREMIUM HEADER HERO */}
      <section className="about-hero">
        <div className="hero-overlay-shapes"></div>
        <div className="hero-inner-content">
          <span className="about-subtitle-badge">
            <FaLeaf /> Our Corporate Manifesto
          </span>
          <h1>About <span>EcoGrow</span></h1>
          <p>
            Growing a greener future starts with small, deliberate steps — and EcoGrow engineering is here to help you take them seamlessly.
          </p>
        </div>
      </section>

      {/* 2. REAL-TIME IMPACT STATS BAR */}
      <section className="about-stats-ribbon">
        <div className="stat-node">
          <h3>100%</h3>
          <p>Biodegradable Formulations</p>
        </div>
        <div className="stat-node">
          <h3>Zero</h3>
          <p>Synthetic Chemical Residuals</p>
        </div>
        <div className="stat-node">
          <h3>45K+</h3>
          <p>Hobbyist Ecosystems Managed</p>
        </div>
      </section>

      {/* 3. CORE MISSION & VALUE PROP SPLIT */}
      <section className="about-main">
        <div className="about-left">
          <div className="image-card-accent"></div>
          <img
            src={about}
            alt="EcoGrow Sustainable Gardening Ecosystem Maintenance"
          />
        </div>

        <div className="about-right">
          <div className="content-block">
            <h2>Who We Are</h2>
            <p>
              EcoGrow is a modern horticultural brand engineered to standardize eco-conscious urban living. We operate under the philosophy that integrating clean vegetation brings physiological balance, air purity, and enhanced focus to residential and commercial environments.
            </p>
          </div>

          <div className="content-block">
            <h2>Our Mission</h2>
            <p>
              To democratize sustainable botany by making structurally resilient flora, toxin-free soils, and organic nutrient feeds globally accessible. Every micro-decision in our supply chain prioritizes ecological preservation over short-term production yields.
            </p>
          </div>

          <div className="why-us-block">
            <h2>The EcoGrow Standard</h2>
            <div className="why-us-grid">
              <div className="why-us-item">
                <FaCircle className="check-icon" />
                <span>100% Organically Verified & Traceable Sourcing</span>
              </div>
              <div className="why-us-item">
                <FaShieldCat className="check-icon" />
                <span>Strictly Pet-Safe & Child-Friendly Varieties</span>
              </div>
              <div className="why-us-item">
                <FaSeedling className="check-icon" />
                <span>Agronomist-Tested Viability Benchmarks</span>
              </div>
              <div className="why-us-item">
                <FaPlantWilt className="check-icon" />
                <span>Comprehensive Lifetime Diagnostic Support</span>
              </div>
            </div>
          </div>

          <button className="about-btn" onClick={() => navigate("/products")}>
            Explore Sustainable Catalog <FaChevronRight size={13} />
          </button>
        </div>
      </section>

      {/* 4. VALUE ARCHITECTURE GRID */}
      <section className="about-values">
        <div className="values-header">
          <h2>Our Structural Principles</h2>
          <p>The standard design values guiding our production pipelines daily.</p>
        </div>

        <div className="value-grid">
          <div className="value-card">
            <div className="val-icon-box">
              <FaSeedling />
            </div>
            <h3>True Sustainability</h3>
            <p>
              From zero-plastic substrate vessels to optimized green shipping footprints, we ensure our loops stay entirely closed.
            </p>
          </div>

          <div className="value-card">
            <div className="val-icon-box">
              <FaEarthAmericas />
            </div>
            <h3>Biosphere Integrity</h3>
            <p>
              We completely eliminate harmful synthetic synthetic inputs, shielding local bee networks, microflora, and aquifers.
            </p>
          </div>

          <div className="value-card">
            <div className="val-icon-box">
              <FaHandHoldingHeart />
            </div>
            <h3>Agronomic Transparency</h3>
            <p>
              Whether you are planting your first seedling or managing a greenhouse conservatory, our consultants walk you through every step.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;