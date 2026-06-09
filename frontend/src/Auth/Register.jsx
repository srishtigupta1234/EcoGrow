import React, { useState, useEffect } from "react";
import { User, Mail, Lock, Eye, EyeOff, X } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { register } from "../State/Auth/Action";
import "./Register.css";

const Register = ({ closeRegister, openLogin }) => {
  const [showPass, setShowPass]       = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [formData, setFormData] = useState({
    name:            "",
    email:           "",
    password:        "",
    confirmPassword: "",
  });

  const dispatch = useDispatch();
  const { loading, error, isAuthenticated } = useSelector((state) => state.auth);

  // Auto-close on successful registration
  useEffect(() => {
    if (isAuthenticated) closeRegister();
  }, [isAuthenticated]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    // Clear password mismatch error while user is typing
    if (e.target.name === "password" || e.target.name === "confirmPassword") {
      setPasswordError("");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setPasswordError("Passwords do not match!");
      return;
    }

    dispatch(
      register({
        customer_name:     formData.name,
        email:    formData.email,
        password: formData.password,
      })
    );
  };

  return (
    <div className="eco-register-container">
      <div className="eco-register-box">

        {/* CLOSE BUTTON */}
        <button className="close-btn" onClick={closeRegister}>
          <X size={22} />
        </button>

        <h1 className="eco-title">
          Join <span>EcoGrow</span>
        </h1>
        <p className="eco-subtext">Let's grow a greener future together 🌿</p>

        <form onSubmit={handleSubmit}>

          {/* API Error */}
          {error && (
            <div className="eco-register-error">{error}</div>
          )}

          {/* NAME */}
          <div className="eco-input-group">
            <label>Full Name</label>
            <div className="eco-input-wrapper">
              <User className="eco-icon" />
              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                onChange={handleChange}
                disabled={loading}
                required
              />
            </div>
          </div>

          {/* EMAIL */}
          <div className="eco-input-group">
            <label>Email</label>
            <div className="eco-input-wrapper">
              <Mail className="eco-icon" />
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                onChange={handleChange}
                disabled={loading}
                required
              />
            </div>
          </div>

          {/* PASSWORD */}
          <div className="eco-input-group">
            <label>Password</label>
            <div className="eco-input-wrapper">
              <Lock className="eco-icon" />
              <input
                type={showPass ? "text" : "password"}
                name="password"
                placeholder="Create a password"
                onChange={handleChange}
                disabled={loading}
                required
              />
              <span className="toggle-eye" onClick={() => setShowPass(!showPass)}>
                {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
              </span>
            </div>
          </div>

          {/* CONFIRM PASSWORD */}
          <div className="eco-input-group">
            <label>Confirm Password</label>
            <div className="eco-input-wrapper">
              <Lock className="eco-icon" />
              <input
                type={showConfirm ? "text" : "password"}
                name="confirmPassword"
                placeholder="Re-enter your password"
                onChange={handleChange}
                disabled={loading}
                required
              />
              <span className="toggle-eye" onClick={() => setShowConfirm(!showConfirm)}>
                {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
              </span>
            </div>
            {/* Password mismatch error */}
            {passwordError && (
              <p className="eco-field-error">{passwordError}</p>
            )}
          </div>

          <button
            className={`eco-register-btn ${loading ? "eco-register-btn--loading" : ""}`}
            type="submit"
            disabled={loading}
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>

          <p className="eco-login-text">
            Already have an account?
            <span className="eco-login-link" onClick={openLogin}> Login</span>
          </p>

        </form>
      </div>
    </div>
  );
};

export default Register;