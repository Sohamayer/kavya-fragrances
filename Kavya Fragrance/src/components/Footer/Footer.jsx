import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';
import logo from '../../assets/Kavya-Logo.png';

const Footer = () => {
  return (
    <footer className="main-footer">
      <div className="footer-container">
        {/* Section 1: Brand & Logo */}
        <div className="footer-section brand-info">
          <Link to="/" className="footer-logo">
            <img src={logo} alt="Kavya Fragrances Logo" />
          </Link>
          <p className="footer-description">
            Experience the essence of luxury. We craft premium fragrances and 
            air fresheners designed to elevate your lifestyle and surround you with elegance.
          </p>
        </div>

        {/* Section 2: Quick Links */}
        <div className="footer-section">
          <h3 className="footer-heading">Quick Links</h3>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul> 
        </div>

        {/* Section 3: Products */}
        <div className="footer-section">
          <h3 className="footer-heading">Our Products</h3>
          <ul className="footer-links">
            <li><Link to="/products/air-fresheners">Air Fresheners</Link></li>
            <li><Link to="/products/perfumes">Exquisite Perfumes</Link></li>
          </ul>
        </div>

        {/* Section 4: Contact Details */}
        <div className="footer-section">
          <h3 className="footer-heading">Contact</h3>
          <div className="contact-details">
            <p>Email: info@kavyafragrances.com</p>
            <p>Phone: +91 98765 43210</p>
            <p>Mumbai, Maharashtra, India</p>
            <div className="footer-mini-map">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.11609823277!2d72.74109995709657!3d19.08219783958221!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                title="Mumbai Location"
              ></iframe>
              <div className="map-glass-overlay"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Kavya Fragrances. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;