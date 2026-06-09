import React, { useState, useEffect } from "react";
import { Mail, Lock, Eye, EyeOff, X } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../State/Auth/Action";
import "./Login.css";

const Login = ({ closeLogin, openRegister }) => {
  const [showPass, setShowPass] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    type: "Customer",
  });

  const handleLogin = (e) => {
    e.preventDefault();
    dispatch(login(formData.email, formData.password, formData.type));
  };
  const dispatch = useDispatch();
  const { loading, error, isAuthenticated } = useSelector(
    (state) => state.auth,
  );

  // Close modal automatically on successful login
  useEffect(() => {
    if (isAuthenticated) closeLogin();
  }, [isAuthenticated]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="eco-login-container">
      <div className="eco-login-box">
        <button className="login-close-btn" onClick={closeLogin}>
          <X size={22} />
        </button>

        <h1 className="eco-login-title">
          Welcome Back to <span>EcoGrow</span>
        </h1>
        <p className="eco-login-subtext">
          Login to continue your green journey 🌿
        </p>

        <form onSubmit={handleLogin}>
          {error && <div className="eco-login-error">{error}</div>}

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
                disabled={loading}
              />
            </div>
          </div>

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
                disabled={loading}
              />
              <span
                className="eco-login-eye"
                onClick={() => setShowPass(!showPass)}
              >
                {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
              </span>
            </div>
          </div>

          <div className="eco-login-input-group">
            <label>Login As</label>

            <div className="eco-login-radio-group">
              <label className="eco-login-radio">
                <input
                  type="radio"
                  name="type"
                  value="Customer"
                  onChange={handleChange}
                  disabled={loading}
                  required
                />
                <span>Customer</span>
              </label>

              <label className="eco-login-radio">
                <input
                  type="radio"
                  name="type"
                  value="Admin"
                  onChange={handleChange}
                  disabled={loading}
                />
                <span>Admin</span>
              </label>
            </div>
          </div>

          <button
            className={`eco-login-btn ${loading ? "eco-login-btn--loading" : ""}`}
            type="submit"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          <p className="eco-login-switch">
            Don't have an account? <span onClick={openRegister}>Register</span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
