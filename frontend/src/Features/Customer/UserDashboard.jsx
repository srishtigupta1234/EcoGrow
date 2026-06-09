import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getProfile } from "../../State/Customer/Action";
import { getOrders } from "../../State/Customer/Action";
import { GiPlantWatering } from "react-icons/gi";
import "./UserDashboard.css";

const UserDashboard = () => {
  const dispatch = useDispatch();

  const { auth } = useSelector((store) => store);
  const { orders, loading } = useSelector((store) => store.customer);
  const customer = JSON.parse(localStorage.getItem("user") || "{}");
  const customerId = customer.customer_id;

  useEffect(() => {
    dispatch(getProfile());
    dispatch(getOrders(customerId));
  }, [dispatch]);

  const pendingOrders =
    orders?.filter((o) => o.orderStatus === "PENDING").length || 0;

  const deliveredOrders =
    orders?.filter((o) => o.orderStatus === "DELIVERED").length || 0;

  return (
    <div className="dashboard">
      <div className="dashboard-banner">
        <div>
          <h1>Welcome Back <GiPlantWatering/></h1>
          <p>Manage your profile and orders</p>
        </div>

        <div className="dashboard-avatar">
          {auth?.user?.customer_name?.charAt(0)?.toUpperCase()}
        </div>
      </div>

      <div className="profile-card">
        <h2>My Profile</h2>

        <div className="profile-grid">
          <div>
            <span>Name</span>
            <p>{auth?.user?.customer_name}</p>
          </div>

          <div>
            <span>Email</span>
            <p>{auth?.user?.email}</p>
          </div>

          <div>
            <span>Phone</span>
            <p>{auth?.user?.mobile} 9089674523 </p>
          </div>

          <div>
            <span>Role</span>
            <p>{auth?.user?.type} Customer</p>
          </div>
        </div>
      </div>

      <div className="stats-section">
        <div className="stat-card">
          <h3>{orders?.length || 0}</h3>
          <p>Total Orders</p>
        </div>

        <div className="stat-card">
          <h3>{pendingOrders}</h3>
          <p>Pending Orders</p>
        </div>

        <div className="stat-card">
          <h3>{deliveredOrders}</h3>
          <p>Delivered Orders</p>
        </div>
      </div>

      <div className="orders-section">
        <h2>My Orders</h2>

        {loading ? (
          <div className="loading">Loading Orders...</div>
        ) : orders?.length > 0 ? (
          orders.map((order) => (
            <div className="order-card" key={order.id}>
              <div className="order-top">
                <div>
                  <h3>Order #{order.id}</h3>
                  <p className="order-date">
                    {new Date(order.date).toLocaleDateString()}
                  </p>
                </div>

                <span className="status">Confirmed</span>
              </div>

              <div className="order-details-grid">
                <div className="detail-box">
                  <span>Product</span>
                  <h4>{order.item}</h4>
                </div>

                <div className="detail-box">
                  <span>Quantity</span>
                  <h4>{order.quantity}</h4>
                </div>

                <div className="detail-box">
                  <span>Payment Mode</span>
                  <h4>{order.transaction_mode}</h4>
                </div>

                <div className="detail-box">
                  <span>Total Amount</span>
                  <h4>₹{order.cost}</h4>
                </div>
              </div>

              {order.product && (
                <div className="ordered-product">
                  <img
                    src={
                      order.product?.imageUrl ||
                      "https://via.placeholder.com/150"
                    }
                    alt={order.product?.common_name}
                    className="order-product-image"
                  />

                  <div className="product-info">
                    <h4>{order.product?.common_name || order.item}</h4>

                    <p>Quantity: {order.quantity}</p>

                    <p>Payment: {order.transaction_mode}</p>

                    <p>Total: ₹{order.cost}</p>

                    <p>
                      Ordered On: {new Date(order.date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="empty-orders">No Orders Found</div>
        )}
      </div>
    </div>
  );
};

export default UserDashboard;
