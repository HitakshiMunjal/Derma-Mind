import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <h3 className="footer-logo">DermaMind</h3>
      <p className="footer-tagline">Your Personal Skin AI Expert</p>
      <nav className="footer-nav">
        <a href="#" className="footer-link">Privacy Policy</a>
        <a href="#" className="footer-link">Terms of Service</a>
        <a href="#" className="footer-link">Contact us</a>
      </nav>
      <p className="copyright">© 2024 DermaMind. All rights reserved.</p>
    </footer>
  );
};

export default Footer;