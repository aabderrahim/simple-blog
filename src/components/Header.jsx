import React, { useState } from "react";
import { Link } from "react-router-dom";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="header-nav">
      <Link to="/" className="blog-title">Blogly</Link>
      
      <div className="desktop-links">
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <div className="menu-container">
        <button className="menu-button" onClick={toggleMenu}>
          <div className="hamburger-line"></div>
          <div className="hamburger-line"></div>
          <div className="hamburger-line"></div>
        </button>
        <div className={`menu-links ${isMenuOpen ? "open" : ""}`}>
          <Link to="/about" onClick={toggleMenu}>About</Link>
          <Link to="/contact" onClick={toggleMenu}>Contact</Link>
        </div>
      </div>
    </nav>
  );
};

export default Header;