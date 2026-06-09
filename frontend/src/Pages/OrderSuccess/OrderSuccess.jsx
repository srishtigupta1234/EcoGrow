import { React } from "react";
import {
  CheckCircle,
  ShoppingBag,
  Home,
  Package,
  Calendar,
  CreditCard,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import "./OrderSuccessPage.css";
import Confetti from "react-confetti";
import { useWindowSize } from "react-use";
import { useEffect } from "react";

function OrderSuccessPage() {
  const navigate = useNavigate();
  const { state } = useLocation();

  const order = state?.order;
  const product = state?.product;
  const quantity = state?.quantity;
  const totalCost = state?.totalCost;
  const { width, height } = useWindowSize();

  useEffect(() => {
    const audio = new Audio(
      "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav",
    );

    audio.play();
  }, []);
  if (!order) {
    return (
      <div className="success-page">
        <div className="success-card">
          <h2>No Order Found</h2>

          <button className="home-btn" onClick={() => navigate("/")}>
            Go Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="success-page">
      <Confetti
        width={width}
        height={height}
        recycle={false}
        numberOfPieces={500}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          zIndex: 99999,
          pointerEvents: "none",
        }}
      />

      <div className="success-card">
        <div className="success-icon">
          <CheckCircle size={90} />
        </div>

        <h1>Order Placed Successfully 🎉</h1>

        <p className="success-subtitle">
          Thank you for shopping with EcoGrow 🌿
        </p>

        <p className="delivery-message">
          Your order has been confirmed and will be processed shortly. Estimated
          delivery: 3–5 business days.
        </p>
        <div className="success-divider"></div>

        {/* Product Preview */}
        {product?.imageUrl && (
          <div className="success-product">
            <img src={product.imageUrl} alt={product.name} />
          </div>
        )}

        {/* Order Details */}
        <div className="order-details">
          <div className="detail-row">
            <span>
              <Package size={16} />
              Product
            </span>

            <strong>{product?.name}</strong>
          </div>

          <div className="detail-row">
            <span>Category</span>

            <strong>{product?.type}</strong>
          </div>

          <div className="detail-row">
            <span>Quantity</span>

            <strong>{quantity}</strong>
          </div>

          <div className="detail-row">
            <span>
              <CreditCard size={16} />
              Payment
            </span>

            <strong>Cash On Delivery</strong>
          </div>

          <div className="detail-row">
            <span>
              <Calendar size={16} />
              Order Date
            </span>

            <strong>
              {order.order_date || new Date().toLocaleDateString()}
            </strong>
          </div>

          {order.order_id && (
            <div className="detail-row">
              <span>Order ID</span>

              <strong>#{order.order_id}</strong>
            </div>
          )}

          <div className="detail-row total">
            <span>Total Amount</span>

            <strong>₹{totalCost}</strong>
          </div>
        </div>

        {/* Product Information */}
        <div className="product-info-box">
          <h3>Product Information</h3>

          <p>{product?.description}</p>

          <div className="product-tags">
            {product?.stock && <span>📦 Stock: {product.stock}</span>}

            {product?.cost && <span>💰 Price: ₹{product.cost}</span>}

            {product?.height && <span>🌿 Height: {product.height} cm</span>}

            {product?.spread && <span>🌱 Spread: {product.spread} cm</span>}

            {product?.temperature && <span>🌡️ {product.temperature}</span>}

            {product?.difficulty_level && (
              <span>⭐ {product.difficulty_level}</span>
            )}

            {product?.medicinal_use && <span>💊 {product.medicinal_use}</span>}
          </div>
        </div>

        <div className="success-actions">
          <button
            className="continue-btn"
            onClick={() => navigate("/products")}
          >
            <ShoppingBag size={18} />
            Continue Shopping
          </button>

          <button className="home-btn" onClick={() => navigate("/")}>
            <Home size={18} />
            Go Home
          </button>
        </div>
      </div>
    </div>
  );
}

export default OrderSuccessPage;
