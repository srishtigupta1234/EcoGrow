import React, { useState, useEffect, useRef } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../State/Auth/Action";

import {
  FiHome,
  FiInfo,
  FiShoppingBag,
  FiMail,
  FiUser,
  FiLogOut,
  FiMenu,
  FiX,
  FiLogIn,
  FiUserPlus,
} from "react-icons/fi";
import { RiLeafLine, RiShieldUserLine } from "react-icons/ri";
import Login from "../Auth/Login";
import Register from "../Auth/Register";
import "./Navbar.css";

const Navbar = () => {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const dropdownRef = useRef(null);

  const { isAuthenticated, user } = useSelector((state) => state.auth);

  const storedUserType = localStorage.getItem("userType");
  const isAdmin = storedUserType === "Admin" || user?.role === "ADMIN";

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  const getUserDisplayName = () => {
    return (
      user?.customer_name ||
      user?.admin_name ||
      user?.name ||
      user?.email ||
      "User"
    );
  };

  const getAvatarLetter = () => {
    const name =
      user?.customer_name || user?.admin_name || user?.name || user?.email;
    return name ? name.charAt(0).toUpperCase() : "U";
  };

  return (
    <nav className="navbar">
      <div className="nav-logo">
        <RiLeafLine className="leaf-icon" />
        <NavLink to="/">
          <h2>EcoGrow</h2>
        </NavLink>
      </div>

      {/* Mobile Toggle Button */}
      <button
        className="mobile-menu-toggle"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        {mobileMenuOpen ? <FiX /> : <FiMenu />}
      </button>

      {/* RENDER LINKS AND AVATAR IN ONE SINGLE flex-row LINK WRAPPER */}
      <div
        className={`nav-links-wrapper ${mobileMenuOpen ? "mobile-open" : ""}`}
      >
        <div className="nav-links">
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? "active-link" : "")}
            onClick={() => setMobileMenuOpen(false)}
          >
            <FiHome className="nav-link-icon" /> Home
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) => (isActive ? "active-link" : "")}
            onClick={() => setMobileMenuOpen(false)}
          >
            <FiInfo className="nav-link-icon" /> About
          </NavLink>
          <NavLink
            to="/products"
            className={({ isActive }) => (isActive ? "active-link" : "")}
            onClick={() => setMobileMenuOpen(false)}
          >
            <FiShoppingBag className="nav-link-icon" /> Products
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) => (isActive ? "active-link" : "")}
            onClick={() => setMobileMenuOpen(false)}
          >
            <FiMail className="nav-link-icon" /> Contact
          </NavLink>

          {isAuthenticated && isAdmin && (
            <NavLink
              to="/admin-dashboard"
              className="nav-admin-shortcut"
              onClick={() => setMobileMenuOpen(false)}
            >
              <RiShieldUserLine className="nav-link-icon" /> Admin Console
            </NavLink>
          )}

          {/* User Profile avatar inside our navigation flex track */}
          {isAuthenticated ? (
            <div className="nav-user-profile" ref={dropdownRef}>
              <div
                className={`user-avatar ${isAdmin ? "admin-avatar-border" : ""}`}
                onClick={() => setShowDropdown(!showDropdown)}
              >
                {getAvatarLetter()}
              </div>

              {showDropdown && (
                <div className="profile-dropdown animate-dropdown-fade">
                  <div className="dropdown-user-info">
                    <strong>{getUserDisplayName()}</strong>
                    <small>{user?.email}</small>
                    {isAdmin && (
                      <span className="dropdown-role-tag">Super Admin</span>
                    )}
                  </div>

                  <hr className="dropdown-divider" />

                  {/* 1. SEPARATE CORE DASHBOARD vs PERSONAL ACCOUNT SETTINGS */}
                  <div
                    className="dropdown-item"
                    onClick={() => {
                      if (isAdmin) {
                        navigate("/admin-dashboard");
                      } else {
                        navigate("/dashboard");
                      }
                      setShowDropdown(false);
                      setMobileMenuOpen(false);
                    }}
                  >
                    <FiUser className="dropdown-icon" />{" "}
                    {isAdmin ? "Admin Console" : "My Dashboard"}
                  </div>

                  {/* 2. DEDICATED PROFILE SETTINGS ACTION LINK */}
                  {!isAdmin && (
                    <div
                      className="dropdown-item"
                      onClick={() => {
                        navigate("/profile");
                        setShowDropdown(false);
                        setMobileMenuOpen(false);
                      }}
                    >
                      <FiUser
                        className="dropdown-icon"
                        style={{ color: "#1e5f1e" }}
                      />{" "}
                      Profile Settings
                    </div>
                  )}

                  <div
                    className="dropdown-item logout"
                    onClick={() => {
                      handleLogout();
                      setShowDropdown(false);
                      setMobileMenuOpen(false);
                    }}
                  >
                    <FiLogOut className="dropdown-icon" /> Logout
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="auth-buttons-group">
              <button
                className="nav-btn nav-btn-secondary"
                onClick={() => {
                  setIsLoginOpen(true);
                  setMobileMenuOpen(false);
                }}
              >
                <FiLogIn /> Login
              </button>
              <button
                className="nav-btn nav-btn-primary"
                onClick={() => {
                  setIsRegisterOpen(true);
                  setMobileMenuOpen(false);
                }}
              >
                <FiUserPlus /> Register
              </button>
            </div>
          )}
        </div>
      </div>

      {isLoginOpen && (
        <Login
          closeLogin={() => setIsLoginOpen(false)}
          openRegister={() => {
            setIsLoginOpen(false);
            setIsRegisterOpen(true);
          }}
        />
      )}

      {isRegisterOpen && (
        <Register
          closeRegister={() => setIsRegisterOpen(false)}
          openLogin={() => {
            setIsRegisterOpen(false);
            setIsLoginOpen(true);
          }}
        />
      )}
    </nav>
  );
};

export default Navbar;