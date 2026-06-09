import React, { useState } from "react";
import { Leaf, Sprout, Flower2, ArrowRight } from "lucide-react";

import Plants from "../../Features/Plant/Plants";
import Planters from "../../Features/Planter/Planters";
import Seeds from "../../Features/Seed/Seeds";

import "./ProductPage.css";

const ProductPage = () => {
  const [activeTab, setActiveTab] = useState("plants");

  return (
    <div className="product-page">

      {/* HERO */}
      <section className="eco-hero">

        <div className="hero-overlay"></div>

        <div className="hero-left">
          <span className="eco-badge">
            🌿 Sustainable Living Starts Here
          </span>

          <h1>
            Bring Nature
            <br />
            Into Your Home
          </h1>

          <p>
            Discover premium indoor plants, decorative planters,
            and high-quality seeds designed to transform your
            space into a thriving green sanctuary.
          </p>

          <div className="hero-actions">
            <button className="primary-btn">
              Shop Collection
              <ArrowRight size={18} />
            </button>

            <button className="secondary-btn">
              Learn More
            </button>
          </div>
        </div>

        <div className="hero-right">
          <img
            src="https://images.unsplash.com/photo-1466692476868-aef1dfb1e735"
            alt="EcoGrow"
          />
        </div>

      </section>

      {/* STATS */}

      <section className="eco-stats">
        <div className="stat-card">
          <h2>5K+</h2>
          <p>Happy Gardeners</p>
        </div>

        <div className="stat-card">
          <h2>300+</h2>
          <p>Plant Varieties</p>
        </div>

        <div className="stat-card">
          <h2>100%</h2>
          <p>Organic Products</p>
        </div>

        <div className="stat-card">
          <h2>24/7</h2>
          <p>Plant Care Support</p>
        </div>
      </section>

      {/* CATEGORY HEADER */}

      <section className="shop-header">
        <h2>Explore Our Collection</h2>
        <p>
          Carefully curated products to help your plants thrive.
        </p>
      </section>

      {/* TABS */}

      <div className="category-tabs">

        <button
          className={activeTab === "plants" ? "active" : ""}
          onClick={() => setActiveTab("plants")}
        >
          <Leaf size={18} />
          Plants
        </button>

        <button
          className={activeTab === "planters" ? "active" : ""}
          onClick={() => setActiveTab("planters")}
        >
          <Flower2 size={18} />
          Planters
        </button>

        <button
          className={activeTab === "seeds" ? "active" : ""}
          onClick={() => setActiveTab("seeds")}
        >
          <Sprout size={18} />
          Seeds
        </button>

      </div>

      {/* PRODUCTS */}

      <section className="products-section">
        {activeTab === "plants" && <Plants />}
        {activeTab === "planters" && <Planters />}
        {activeTab === "seeds" && <Seeds />}
      </section>

    </div>
  );
};

export default ProductPage;