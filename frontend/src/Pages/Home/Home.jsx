import React, { useState, useEffect } from "react";
import "./Home.css";
import {
  FaLeaf,
  FaSeedling,
  FaTree,
  FaRecycle,
  FaChevronRight,
  FaBookOpen,
  FaAward,
  FaCalendarCheck,
} from "react-icons/fa";
import Register from "../../Auth/Register";
import Login from "../../Auth/Login";
import { useDispatch, useSelector } from "react-redux";
import { getPlants, getSeeds, getPlanters } from "../../State/Customer/Action";
import { useNavigate } from "react-router-dom";
import hero from "../../assets/hero.png";

const Home = () => {
  const [showRegister, setShowRegister] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [activeTab, setActiveTab] = useState("all"); // State for active product filter
  const [activeTip, setActiveTip] = useState(0); // State for interactive care guide section

  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Get data from Redux
  const { plants, seeds, planters } = useSelector((store) => store.customer);
  const { isAuthenticated } = useSelector((store) => store.auth);

  // Fetch data on component mount
  useEffect(() => {
    dispatch(getPlants());
    dispatch(getSeeds());
    dispatch(getPlanters());
  }, [dispatch]);
  const tabs = [
    { value: "all", label: "All Products" },
    { value: "plants", label: "Plants" },
    { value: "seeds", label: "Seeds" },
    { value: "planters", label: "Planters" },
  ];
  // Dynamic Interactive Garden Guide Data Source
  const seasonalTips = [
    {
      title: "Efficient Monsoon Watering",
      desc: "During periods of high humidity, reduce surface misting frequencies. Check the soil down to two inches before applying water to prevent root rot conditions.",
      scope: "Pre-Monsoon Care",
    },
    {
      title: "Defending Delicate Foliage",
      desc: "Move tender tropical plants away from direct southern windows. Filtered afternoon sunlight prevents brown leaf scorching during maximum temperature spikes.",
      scope: "Summer Placement",
    },
    {
      title: "Organic Soil Enrichment Mix",
      desc: "Incorporate a 1:4 ratio of organic vermicompost to fresh topsoil. This natural composition enhances vital soil aeration and microflora retention.",
      scope: "Soil Nutrition",
    },
  ];

  // Filtered Product Logic based on selection tabs
  const getFilteredPreview = () => {
    const totalPlants = plants || [];
    const totalSeeds = seeds || [];
    const totalPlanters = planters || [];

    if (activeTab === "plants") return totalPlants.slice(0, 4);
    if (activeTab === "seeds") return totalSeeds.slice(0, 4);
    if (activeTab === "planters") return totalPlanters.slice(0, 4);

    // Default "All" layout configuration mix
    return [
      ...totalPlants.slice(0, 2),
      ...totalSeeds.slice(0, 2),
      ...totalPlanters.slice(0, 2),
    ];
  };

  const previewProducts = getFilteredPreview();
  const closeRegister = () => setShowRegister(false);
  const closeLogin = () => setShowLogin(false);

  const openLogin = () => {
    setShowRegister(false);
    setShowLogin(true);
  };

  const openRegister = () => {
    setShowLogin(false);
    setShowRegister(true);
  };

  return (
    <div className="home">
      {/* 1. Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">
            <FaAward /> No. 1 Sustainable Plant Ecosystem
          </div>
          <h1>
            Grow Naturally with <span>EcoGrow</span>
          </h1>
          <p>
            Your trusted partner in sustainable gardening, eco-friendly
            fertilizers, organic seeds, and plant care solutions.
          </p>

          <div className="hero-action-cluster">
            <button
              className="shop-btn"
              onClick={() => {
                if (isAuthenticated) {
                  navigate("/products");
                } else {
                  setShowRegister(true);
                }
              }}
            >
              Explore Products{" "}
              <FaChevronRight size={12} style={{ marginLeft: "6px" }} />
            </button>

            <button
              className="secondary-hero-btn"
              onClick={() => navigate("/about")}
            >
              Our Green Mission
            </button>
          </div>

          {showRegister && (
            <Register closeRegister={closeRegister} openLogin={openLogin} />
          )}

          {showLogin && (
            <Login closeLogin={closeLogin} openRegister={openRegister} />
          )}
        </div>

        <div className="hero-img">
          <div className="blob-decorator"></div>
          <img src={hero} alt="EcoGrow sustainable indoor cultivation setup" />
        </div>
      </section>

      {/* 2. Metric Highlight Analytics Banner */}
      <section className="metric-strip">
        <div className="metric-item">
          <h2>15,000+</h2>
          <p>Trees Planted Wildly</p>
        </div>
        <div className="metric-item">
          <h2>98%</h2>
          <p>Organic Verification</p>
        </div>
        <div className="metric-item">
          <h2>45k</h2>
          <p>Happy Green Gardeners</p>
        </div>
      </section>

      {/* 3. Value Props (Why EcoGrow) */}
      <section className="about">
        <h2>Why EcoGrow?</h2>
        <p>
          At EcoGrow, we focus on providing nature-friendly gardening solutions.
          We believe in building a sustainable, green future through organic
          products.
        </p>
      </section>

      <section className="features">
        <div className="feature-card">
          <div className="icon-wrapper">
            <FaLeaf className="icon" />
          </div>
          <h3>Eco-Friendly</h3>
          <p>All products are organic and safe for the environment.</p>
        </div>

        <div className="feature-card">
          <div className="icon-wrapper">
            <FaSeedling className="icon" />
          </div>
          <h3>High Quality</h3>
          <p>Premium seeds and fertilizers for healthy plant growth.</p>
        </div>

        <div className="feature-card">
          <div className="icon-wrapper">
            <FaTree className="icon" />
          </div>
          <h3>Sustainable</h3>
          <p>Helping you build a long-term green ecosystem.</p>
        </div>

        <div className="feature-card">
          <div className="icon-wrapper">
            <FaRecycle className="icon" />
          </div>
          <h3>Recyclable</h3>
          <p>Packaging made using recyclable materials.</p>
        </div>
      </section>

      {/* 4. Creative Interlude: Interactive Botanical Care Guide */}
      <section className="care-guide-section">
        <div className="care-guide-container">
          <div className="care-info-panel">
            <span className="section-mini-tag">
              <FaBookOpen /> Expert Almanac
            </span>
            <h2>Seasonal Botanical Maintenance</h2>
            <p>
              Our agronomists update these critical care operations weekly based
              on standard zone variations.
            </p>

            <div className="tip-accordions">
              {seasonalTips.map((tip, idx) => (
                <div
                  key={idx}
                  className={`tip-tab ${activeTip === idx ? "active" : ""}`}
                  onClick={() => setActiveTip(idx)}
                >
                  <h4>{tip.title}</h4>
                  {activeTip === idx && <p>{tip.desc}</p>}
                </div>
              ))}
            </div>
          </div>

          <div className="quiz-teaser-card">
            <FaCalendarCheck size={40} className="teaser-icon" />
            <h3>Struggling with Plant Health?</h3>
            <p>
              Take our rapid 2-minute diagnostic quiz to build an accurate,
              custom watering schedule tailored directly to your space
              configuration.
            </p>
            <button
              className="quiz-btn"
              onClick={() => navigate("/diagnostic")}
            >
              Start Diagnostic Check
            </button>
          </div>
        </div>
      </section>

      {/* 5. Functional Filtered Products Preview Area */}
      <section className="products-preview">
        <div className="section-header">
          <div className="header-titles">
            <h2>Popular Products</h2>
            <p>
              Handpicked, healthy choices ready to transition directly into your
              home space.
            </p>
          </div>
          <button
            className="view-all-btn"
            onClick={() => navigate("/products")}
          >
            View All Products →
          </button>
        </div>

        <div className="filter-tabs-container">
          {tabs.map((tab) => (
            <button
              key={tab.value}
              className={`filter-tab-btn ${
                activeTab === tab.value ? "active" : ""
              }`}
              onClick={() => setActiveTab(tab.value)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="product-grid">
          {previewProducts.length > 0 ? (
            previewProducts.map((product, index) => {
              const type = product.medicinal_use
                ? "plant"
                : product.drainage_holes !== undefined
                  ? "planter"
                  : "seed";

              const productName =
                product.common_name || product.name || "Eco Item";
              const displayType = product.type || product.shape || type;

              return (
                <div
                  key={product.id || index}
                  className="product-card"
                  onClick={() => navigate(`/checkout/${type}/${product.id}`)}
                >
                  <div className="img-container">
                    <img
                      src={
                        product.imageUrl ||
                        "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735"
                      }
                      alt={productName}
                    />
                  </div>

                  <div className="product-info">
                    <span className="product-type">{displayType}</span>
                    <h3>{productName}</h3>
                    <div className="card-footer-row">
                      <p className="product-price">₹{product.cost || 0}</p>
                      <span className="quick-buy-link">Order Now</span>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="empty-state-grid">
              <p>Fetching fresh inventory batches... Give us a quick moment.</p>
            </div>
          )}
        </div>
      </section>

      {/* 6. High Conversion Call-To-Action Banner */}
      <section className="cta">
        <div className="cta-backing-ring"></div>
        <h2>Join the Eco-Friendly Gardening Revolution!</h2>
        <p>
          Sign up now to unlock an instant 15% discount code applied directly to
          your primary organic order.
        </p>
        <button
          className="cta-btn"
          onClick={() => {
            if (isAuthenticated) {
              navigate("/products");
            } else {
              setShowRegister(true);
            }
          }}
        >
          Get Started Today
        </button>
      </section>
    </div>
  );
};

export default Home;
