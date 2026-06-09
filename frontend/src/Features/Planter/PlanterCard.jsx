import React from "react";
import { ShoppingCart, Package, Droplets } from "lucide-react";
import "./PlanterCard.css";
import { useNavigate } from "react-router-dom";

const PlanterCard = ({ planter }) => {
  const navigate = useNavigate();

  const handleBuyNow = () => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      alert("Please login first");
      return;
    }

    localStorage.setItem("selectedPlanter", JSON.stringify(planter));

    navigate(`/checkout/planter/${planter.id}`);
  };
  return (
    <div className="eco-card">
      <div className="card-image">
        <img
          src={
            planter.imageUrl ||
            "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735"
          }
          alt={planter.shape}
        />
      </div>

      <div className="card-body">
        <div className="plant-tag">
          <Package size={14} />
          {planter.shape}
        </div>

        <h3>{planter.color} Planter</h3>

        <div className="plant-details">
          <span>📏 {planter.height} cm</span>
          <span>🪴 {planter.capacity} L</span>
        </div>

        <div className="plant-details">
          <span>💧 {planter.drainage_holes}</span>
          <span>📦 {planter.stock} Available</span>
        </div>

        <div className="plant-details">
          <span>
            <Droplets size={14} />
            {planter.drainage_holes}
          </span>

          <span>Stock: {planter.stock}</span>
        </div>

        <div className="price-row">₹{planter.cost}</div>

        <button className="cart-btn" onClick={handleBuyNow}>
          <ShoppingCart size={18} />
          Add To Cart
        </button>
      </div>
    </div>
  );
};

export default PlanterCard;
