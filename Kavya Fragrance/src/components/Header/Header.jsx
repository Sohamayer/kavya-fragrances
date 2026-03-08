import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Header.css';
import logo from '../../assets/Kavya-Logo.png';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProductOpen, setIsProductOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    setIsProductOpen(false); // Reset dropdown when closing menu
  };

  const toggleProductDropdown = (e) => {
    if (window.innerWidth <= 968) {
      e.preventDefault();
      setIsProductOpen(!isProductOpen);
    }
  };

  return (
    <header className="main-header">
      <div className="header-container">
        <div className="header-logo">
          <Link to="/" onClick={() => setIsMenuOpen(false)}>
            <img src={logo} alt="Kavya Fragrances" />
          </Link>
        </div>

        {/* Hamburger Icon */}
        <div className={`hamburger ${isMenuOpen ? 'active' : ''}`} onClick={toggleMenu}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>

        {/* Navigation */}
        <nav className={`header-nav ${isMenuOpen ? 'nav-active' : ''}`}>
          <ul className="nav-links">
            <li><a href="/" className="nav-item" onClick={() => setIsMenuOpen(false)}>Home</a></li>
            <li><a href="/about" className="nav-item" onClick={() => setIsMenuOpen(false)}>About</a></li>
            
            <li className={`nav-item-dropdown ${isProductOpen ? 'mobile-drop-open' : ''}`}>
              <a href="/products" className="nav-item" onClick={toggleProductDropdown}>
                Products
              </a>
              <div className="dropdown-panel">
                <a href="/products/air-fresheners" onClick={() => setIsMenuOpen(false)}>Air Fresheners</a>
                <a href="/products/perfumes" onClick={() => setIsMenuOpen(false)}>Perfumes</a>
              </div>
            </li>

            <li><a href="/contact" className="nav-item" onClick={() => setIsMenuOpen(false)}>Contact</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;