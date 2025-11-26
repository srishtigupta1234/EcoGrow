import React, { useState } from "react";
import { Mail, Lock, Eye, EyeOff, X } from "lucide-react";
import "./Login.css";

const Login = ({ closeLogin, openRegister }) => {
  const [showPass, setShowPass] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    console.log("Login Data:", formData);
  };

  return (
    <div className="eco-login-container">
      <div className="eco-login-box">

        {/* Close Button */}
        <button className="login-close-btn" onClick={closeLogin}>
          <X size={22} />
        </button>

        <h1 className="eco-login-title">
          Welcome Back to <span>EcoGrow</span>
        </h1>
        <p className="eco-login-subtext">Login to continue your green journey 🌿</p>

        <form onSubmit={handleLogin}>

          {/* Email */}
          <div className="eco-login-input-group">
            <label>Email</label>
            <div className="eco-login-input-wrapper">
              <Mail className="eco-login-icon" />
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                required
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Password */}
          <div className="eco-login-input-group">
            <label>Password</label>
            <div className="eco-login-input-wrapper">
              <Lock className="eco-login-icon" />
              <input
                type={showPass ? "text" : "password"}
                name="password"
                placeholder="Enter your password"
                required
                onChange={handleChange}
              />
              <span
                className="eco-login-eye"
                onClick={() => setShowPass(!showPass)}
              >
                {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
              </span>
            </div>
          </div>

          <button className="eco-login-btn" type="submit">
            Login
          </button>

          <p className="eco-login-switch">
            Don't have an account?{" "}
            <span onClick={openRegister}>Register</span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
