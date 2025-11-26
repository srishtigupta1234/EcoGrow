import React from "react";
import "./Footer.css";
import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram, FaLinkedin, FaLeaf } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      {/* Brand */}
      <div className="footer-col">
        <div className="footer-logo">
          <FaLeaf className="leaf-icon" />
          <h2>EcoGrow</h2>
        </div>
        <p>
          Sustainable solutions to grow a greener future.  
          Join us in nurturing nature responsibly.
        </p>
      </div>

      {/* Quick Links */}
      <div className="footer-col">
        <h3>Quick Links</h3>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/products">Products</Link></li>
          <li><Link to="/about">About Us</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
      </div>

      {/* Contact */}
      <div className="footer-col">
        <h3>Contact</h3>
        <p>Email: support@ecogrow.com</p>
        <p>Phone: +91 98765 43210</p>
        <p>Location: Delhi, India</p>

        <div className="footer-social">
          <a href="#"><FaFacebook /></a>
          <a href="#"><FaInstagram /></a>
          <a href="#"><FaLinkedin /></a>
        </div>
      </div>

      {/* Newsletter */}
      <div className="footer-col">
        <h3>Subscribe</h3>
        <p>Get updates on eco-friendly products.</p>
        <div className="footer-input">
          <input type="email" placeholder="Enter your email" />
          <button>Subscribe</button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
