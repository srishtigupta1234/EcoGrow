import React, { useState, useEffect } from "react";
import SidebarItem from "./SidebarItem";
import PlantManagement from "./Plants";
import PlanterManagement from "./Planters";
import SeedsManagement from "./Seeds";
import CustomerManagement from "./Customers";
import SupportManagement from "./SupportManagement";
import OrdersManagement from "./Orders";
import DashboardOverview from "./DashboardOverview";
import { getAdminProfile } from "../../State/Admin/Action";
import { useSelector, useDispatch } from "react-redux";

import { RiLeafLine, RiShieldUserLine, RiLineChartLine } from "react-icons/ri";
import { FiGrid, FiUsers } from "react-icons/fi";
import { GiSprout } from "react-icons/gi";
import { BiSupport } from "react-icons/bi";
import { MdReceiptLong } from "react-icons/md"; // Switched to specific icon for orders

import "./styles.css";

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [fallbackName, setFallbackName] = useState("Administrator");
  const dispatch = useDispatch();
  
  const { profile } = useSelector((state) => state.admin);

  // Parse the structured 'user' object key directly out of your actual localStorage layout
  useEffect(() => {
    try {
      const storedUserString = localStorage.getItem("user");
      if (storedUserString) {
        const userData = JSON.parse(storedUserString);
        
        if (userData.customer_name) {
          setFallbackName(userData.customer_name);
        } else if (userData.email) {
          // Fallback parsing email prefix (e.g. srishtigupta97527)
          const prefix = userData.email.split("@")[0];
          setFallbackName(prefix.charAt(0).toUpperCase() + prefix.slice(1));
        }
      }
    } catch (error) {
      console.error("Error reading fallback user credentials:", error);
    }
  }, []);

  // Dispatch API call to pull live data from session
  useEffect(() => {
    if (localStorage.getItem("jwt")) {
      dispatch(getAdminProfile());
    }
  }, [dispatch]);

  const menuItems = [
    { id: "overview", label: "Overview Metrics", icon: <RiLineChartLine /> },
    { id: "plants", label: "Plants Portfolio", icon: <RiLeafLine /> },
    { id: "planters", label: "Planters Stock", icon: <FiGrid /> },
    { id: "seeds", label: "Seeds Variety", icon: <GiSprout /> },
    { id: "orders", label: "Order Manifest", icon: <MdReceiptLong /> }, // Fixed duplicate icon
    { id: "customers", label: "User Directory", icon: <FiUsers /> },
    { id: "support", label: "Support Tickets", icon: <BiSupport /> },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "overview": return <DashboardOverview />;
      case "plants": return <PlantManagement />;
      case "planters": return <PlanterManagement />;
      case "seeds": return <SeedsManagement />;
      case "orders": return <OrdersManagement />;
      case "customers": return <CustomerManagement />;
      case "support": return <SupportManagement />;
      default: return <DashboardOverview />;
    }
  };

  return (
    <div className="dashboard-container">
      <div className="sidebar">
        
        {/* Safe Multi-Tier Dynamic User Display */}
        <div className="sidebar-profile-card">
          <div className="profile-avatar-wrapper">
            <RiShieldUserLine />
          </div>
          <div className="profile-info-block">
            {/* Added optional chaining and safe fallback variables */}
            <h4 className="profile-name">
              {profile?.customer_name || profile?.name || fallbackName}
            </h4>
            <span className="profile-role-badge">Super Admin</span>
          </div>
        </div>

        <nav className="sidebar-menu">
          {menuItems.map((item) => (
            <SidebarItem
              key={item.id}
              item={item}
              activeTab={activeTab}
              setActiveTab={setActiveTab}
            />
          ))}
        </nav>
      </div>

      <div className="content-container">{renderContent()}</div>
    </div>
  );
};

export default AdminDashboard;