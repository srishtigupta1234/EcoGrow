import React from 'react'
import { NavLink } from 'react-router-dom'
import { FaLeaf } from "react-icons/fa";
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className='navbar'>
      <div className="nav-logo">
        <FaLeaf className="leaf-icon" />
        <h2>EcoGrow</h2>
      </div>
      <div className="nav-links">
        <NavLink to="/" className={(e) => e.isActive ? "active-link" : ""}>Home</NavLink>
        <NavLink to="/about" className={(e) => e.isActive ? "active-link" : ""}>About</NavLink>
        <NavLink to="/contact" className={(e) => e.isActive ? "active-link" : ""}>Contact</NavLink>
      </div>

    </nav>
  )
}

export default Navbar
