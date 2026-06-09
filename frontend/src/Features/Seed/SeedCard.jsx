import React from "react";
import {
  ShoppingCart,
  Sprout,
  Droplets,
  Thermometer,
  Star,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./SeedCard.css";

const SeedCard = ({ seed }) => {
  const navigate = useNavigate();

  const handleBuyNow = () => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      alert("Please login first");
      return;
    }

    localStorage.setItem("selectedPlanter", JSON.stringify(seed));

    navigate(`/checkout/seed/${seed.id}`);
  };
  return (
    <div className="seed-card">
      <div className="seed-image-wrapper">
        <img
          src={
            seed.imageUrl ||
            "https://images.unsplash.com/photo-1471193945509-9ad0617afabf"
          }
          alt={seed.name}
          className="seed-image"
        />

        <div className="seed-type">
          <Sprout size={14} />
          {seed.type}
        </div>
      </div>

      <div className="seed-content">
        <h3>{seed.name}</h3>

        <p>{seed.description}</p>

        <div className="seed-info-grid">
          <div className="seed-info">
            <Droplets size={16} />
            <span>{seed.watering}</span>
          </div>

          <div className="seed-info">
            <Thermometer size={16} />
            <span>{seed.temperature}</span>
          </div>

          <div className="seed-info">
            🌱
            <span>{seed.stock} Left</span>
          </div>

          <div className="seed-info">
            <Star size={16} />
            <span>{seed.difficulty_level}</span>
          </div>
        </div>

        <div className="power-pack-row">
          {seed.seeds_powerpack ? (
            <span className="power-pack">⚡ Power Pack</span>
          ) : (
            <span className="normal-pack">Standard Pack</span>
          )}

          <span className="bloom-time">🌸 {seed.bloom_time}</span>
        </div>

        <div className="seed-price">₹{seed.cost}</div>

        <button className="seed-cart-btn" onClick={handleBuyNow}>
          <ShoppingCart size={18} />
          Add To Cart
        </button>
      </div>
    </div>
  );
};

export default SeedCard;
