import React, { useState } from "react";
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  X
} from "lucide-react";
import "./Register.css";

const Register = ({ closeRegister, openLogin }) => {
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    console.log("Register Data:", formData);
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
                required
              />
              <span
                className="toggle-eye"
                onClick={() => setShowPass(!showPass)}
              >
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
                required
              />
              <span
                className="toggle-eye"
                onClick={() => setShowConfirm(!showConfirm)}
              >
                {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
              </span>
            </div>
          </div>

          <button className="eco-register-btn" type="submit">
            Create Account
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
