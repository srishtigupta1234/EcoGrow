import React from "react";
import {
  Heart,
  ShoppingCart,
  Leaf,
  Thermometer,
  Ruler,
  Star,
} from "lucide-react";
import "./PlantCard.css";
import { useNavigate } from "react-router-dom";

const PlantCard = ({ plant }) => {
  const navigate = useNavigate();

  const handleBuyNow = () => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      alert("Please login first");
      return;
    }
    console.log(plant.id);
    navigate(`/checkout/plant/${plant.id}`);
  };
  return (
    <div className="plant-card">
      <div className="plant-image-wrapper">
        <button className="favorite-btn">
          <Heart size={18} />
        </button>

        <img
          src={
            plant.imageUrl ||
            "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735"
          }
          alt={plant.common_name}
          className="plant-image"
        />

        <div className="plant-category">
          <Leaf size={14} />
          {plant.type}
        </div>
      </div>

      <div className="plant-content">
        <h3>{plant.common_name}</h3>

        <p>{plant.description}</p>

        <div className="plant-info-grid">
          <div className="info-box">
            <Thermometer size={16} />
            <span>{plant.temperature}</span>
          </div>

          <div className="info-box">
            <Ruler size={16} />
            <span>{plant.height} cm</span>
          </div>

          <div className="info-box">
            🌱
            <span>{plant.stock} Left</span>
          </div>

          <div className="info-box">
            <Star size={16} />
            <span>{plant.difficulty_level}</span>
          </div>
        </div>

        <div className="price-section">
          <h2>₹{plant.cost}</h2>

          <span className="eco-badge">Eco Friendly</span>
        </div>

        <button className="add-cart-btn" onClick={handleBuyNow}>
          <ShoppingCart size={18} />
          Add To Cart
        </button>
      </div>
    </div>
  );
};

export default PlantCard;
