import React, { useState } from "react";
import "./Home.css";
import { FaLeaf, FaSeedling, FaTree, FaRecycle } from "react-icons/fa";
import Register from "./Register";
import Login from "./Login";

const Home = () => {
  const [showRegister, setShowRegister] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  const closeRegister = () => setShowRegister(false);
  const closeLogin = () => setShowLogin(false);

  const openLogin = () => {
    setShowRegister(false);   // close register form
    setShowLogin(true);       // open login form
  };

  const openRegister = () => {
    setShowLogin(false);
    setShowRegister(true);
  };

  return (
    <div className="home">

      <section className="hero">
        <div className="hero-content">
          <h1>
            Grow Naturally with <span>EcoGrow</span>
          </h1>
          <p>
            Your trusted partner in sustainable gardening, eco-friendly
            fertilizers, organic seeds, and plant care solutions.
          </p>

          <button 
            onClick={() => setShowRegister(true)} 
            className="shop-btn"
          >
            Explore Products
          </button>

          {showRegister && (
            <Register 
              closeRegister={closeRegister} 
              openLogin={openLogin} 
            />
          )}

          {showLogin && (
            <Login 
              closeLogin={closeLogin} 
              openRegister={openRegister} 
            />
          )}

        </div>

        <div className="hero-img">
          <img
            src="https://www.vaniperen.com/wp-content/uploads/2021/12/Plants-for-Plants-header-young-plant-fruit-growing.jpg"
            alt="plants"
          />
        </div>
      </section>

      <section className="about">
        <h2>Why EcoGrow?</h2>
        <p>
          At EcoGrow, we focus on providing nature-friendly gardening solutions.  
          We believe in building a sustainable, green future through organic products.
        </p>
      </section>

      <section className="features">
        <div className="feature-card">
          <FaLeaf className="icon" />
          <h3>Eco-Friendly</h3>
          <p>All products are organic and safe for the environment.</p>
        </div>

        <div className="feature-card">
          <FaSeedling className="icon" />
          <h3>High Quality</h3>
          <p>Premium seeds and fertilizers for healthy plant growth.</p>
        </div>

        <div className="feature-card">
          <FaTree className="icon" />
          <h3>Sustainable</h3>
          <p>Helping you build a long-term green ecosystem.</p>
        </div>

        <div className="feature-card">
          <FaRecycle className="icon" />
          <h3>Recyclable</h3>
          <p>Packaging made using recyclable materials.</p>
        </div>
      </section>

     
      <section className="products-preview">
        <h2>Popular Products</h2>
        <div className="product-grid">
          <div className="product-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsuD_yD-c578RTU370f0-1Ckn1FLXYGd9BnBYgyTANVRi0P9YnKN5vXOcySw3Zzd2ce1I&usqp=CAU" alt="Organic Fertilizer" />
            <h3>Organic Fertilizer</h3>
          </div>
          <div className="product-card">
            <img src="https://www.ugaoo.com/cdn/shop/articles/high-angle-woman-holding-seeds-planting-with-pot.jpg?v=1674492767" alt="Plant Seeds" />
            <h3>Plant Seeds</h3>
          </div>
          <div className="product-card">
            <img src="https://hips.hearstapps.com/hmg-prod/images/lot-of-houseplants-growing-on-window-sill-from-left-royalty-free-image-1747254223.pjpeg" alt="Indoor Plants" />
            <h3>Indoor Plants</h3>
          </div>
        </div>
      </section>

      <section className="cta">
        <h2>Join the Eco-Friendly Gardening Revolution!</h2>
        <button className="cta-btn"  onClick={() => setShowRegister(true)}  >Get Started</button>
      </section>

    </div>
  );
};

export default Home;
