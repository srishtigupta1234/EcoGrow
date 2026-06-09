import { useDispatch } from "react-redux";
import { placeOrder } from "../../State/Customer/Action";
import { MapPin, Leaf, ShieldCheck, Plus, Minus } from "lucide-react"; 
import { useState, useEffect } from "react";
import { useNavigate, useLocation, useParams } from "react-router-dom";
import { getProductById } from "../../State/Customer/Action";
import "./CheckoutPage.css";

function CheckoutPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { type, id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  const getUser = () => {
    return JSON.parse(localStorage.getItem("user"));
  };

  const user = getUser();

  useEffect(() => {
    const fetchProduct = async () => {
      const result = await dispatch(getProductById(type, id));

      if (result && result.success) {
        setProduct(result.data);
      }
      setLoading(false);
    };

    fetchProduct();
  }, [dispatch, type, id]);

  // Quantity Handlers (Prevents going below 1 or exceeding available stock)
  const handleIncrement = () => {
    if (product?.stock && quantity < product.stock) {
      setQuantity((prev) => prev + 1);
    }
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  if (loading) {
    return (
      <div className="checkout-container">
        <div className="checkout-header">
          <h2>Loading Product...</h2>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="checkout-container">
        <div className="checkout-header">
          <h2>Product not found</h2>
        </div>
      </div>
    );
  }

  const saveAddress = () => {
    const user = JSON.parse(localStorage.getItem("user")) || {};

    user.customer_address = customer_address;
    localStorage.setItem("user", JSON.stringify(user));

    const state = location.state;

    // if user came from checkout → resume checkout flow
    if (state?.fromCheckout) {
      navigate(`/checkout/${state.type}/${state.productId}`, {
        state: {
          quantity: state.quantity,
        },
      });
    } else {
      navigate("/");
    }
  };
  const productName = product.common_name || product.name;
  const productCost = product.cost || 0;
  const totalCost = quantity * productCost;
  const customerId = user.customer_id || user.id;
  const userType = localStorage.getItem("userType");

  const handlePlaceOrder = async () => {
    // 1. Auth check
    if (!user) {
      alert("Please login first");
      return;
    }

    if (userType === "Admin") {
      alert(
        "Admins cannot place orders. Please register/login as a customer account.",
      );
      return;
    }
    // 2. Address check (IMPORTANT FIX)
    if (!user?.customer_address) {
      alert("Please update your profile");

      navigate("/profile", {
        state: {
          fromCheckout: true,
          productId: id,
          type,
          quantity,
        },
      });

      return;
    }

    // 3. Place order
   const result = await dispatch(
  placeOrder(
    {
      item: productName,
      quantity,
      cost: totalCost,
      transaction_mode: "Cash On Delivery",
      date: new Date().toISOString().split("T")[0],
    },
    customerId
  )
);

    // 4. Success
    if (result && result.success) {
      navigate("/order-success", {
        state: {
          product,
          quantity,
          totalCost,
          order: result.data,
        },
      });
    }
  };

  return (
    <div className="checkout-container">
      <div className="checkout-header">
        <h1>🌿 Secure Checkout</h1>
        <p>Review your order before placing it</p>
      </div>

      <div className="checkout-layout">
        {/* Left Section: Product and Address */}
        <div className="left-section">
          <div className="product-card">
            <img
              src={product.imageUrl || "https://via.placeholder.com/340"}
              alt={productName}
            />

            <div className="product-details">
              <span className="category-badge">
                <Leaf size={14} />
                {product.type || "Plants"}
              </span>

              <h2>{productName}</h2>
              <p className="product-description">{product.description}</p>

              <div className="product-meta">
                {product.color && <span>🎨 Color: {product.color}</span>}
                <span>📦 Stock: {product.stock || 0} left</span>
                <span>💰 Price: ₹{productCost}</span>
              </div>

              {/* Plant Specific Metadata Chips */}
              <div className="product-meta" style={{ marginTop: "15px" }}>
                {product.height && (
                  <span className="meta-chip">
                    🌿 Height: {product.height} cm
                  </span>
                )}
                {product.spread && (
                  <span className="meta-chip">
                    🌱 Spread: {product.spread} cm
                  </span>
                )}
                {product.temperature && (
                  <span className="meta-chip">
                    🌡️ Temp: {product.temperature}
                  </span>
                )}
                {product.difficulty_level && (
                  <span className="meta-chip">
                    ⭐ {product.difficulty_level}
                  </span>
                )}
                {product.medicinal_use && (
                  <span className="meta-chip">💊 {product.medicinal_use}</span>
                )}
                {product.bloom_time && (
                  <span className="meta-chip">
                    🌸 Bloom: {product.bloom_time}
                  </span>
                )}
              </div>

              {/* Quantity Section matching your custom design classes */}
              <div className="quantity-section">
                <h4>Select Quantity</h4>
                <div className="quantity-controls">
                  <button
                    type="button"
                    onClick={handleDecrement}
                    disabled={quantity <= 1}
                  >
                    <Minus size={16} />
                  </button>
                  <span>{quantity}</span>
                  <button
                    type="button"
                    onClick={handleIncrement}
                    disabled={quantity >= (product.stock || 99)}
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Address Card */}
          <div className="address-card">
            <div className="card-title">
              <MapPin size={20} />
              Delivery Address
            </div>

            <div className="address-content">
              {user?.customer_address ? (
                <>
                  <p>
                    {user.customer_address.house_no},{" "}
                    {user.customer_address.colony}
                  </p>

                  <p>
                    {user.customer_address.city}, {user.customer_address.state}
                  </p>

                  <p>{user.customer_address.pincode}</p>
                </>
              ) : (
                <p style={{ color: "#d32f2f" }}>
                  ⚠️ No delivery address found. Please update your profile.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Right Section: Sticky Summary */}
        <div className="summary-card">
          <h3>Order Summary</h3>

          <div className="summary-row">
            <span>Product</span>
            <span style={{ fontWeight: 600 }}>{productName}</span>
          </div>

          <div className="summary-row">
            <span>Category</span>
            <span>{product.type || "Plants"}</span>
          </div>

          <div className="summary-row">
            <span>Unit Price</span>
            <span>₹{productCost}</span>
          </div>

          <div className="summary-row">
            <span>Quantity</span>
            <span>{quantity}</span>
          </div>

          <div className="summary-row">
            <span>Delivery</span>
            <span style={{ color: "#2e7d32", fontWeight: 600 }}>FREE</span>
          </div>

          <div className="summary-row">
            <span>Payment Mode</span>
            <span>Cash On Delivery</span>
          </div>

          {/* Secure styling block provided by your CSS */}
          <div className="secure-box">
            <ShieldCheck size={20} />
            <span>Secure 256-bit SSL encrypted checkout.</span>
          </div>

          <div className="summary-total">
            <span>Total Amount</span>
            <span>₹{totalCost}</span>
          </div>

          <button
            className="place-order-btn"
            onClick={handlePlaceOrder}
            disabled={userType === "Admin"}
          >
            {userType === "Admin"
              ? "Register as Customer to Order"
              : "Place Order"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default CheckoutPage;
