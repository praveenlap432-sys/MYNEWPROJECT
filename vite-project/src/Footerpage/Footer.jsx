import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Left */}
        <div className="footer-section">
          <h3>Casagrand</h3>
          <p>
            Building premium homes with modern design, superior quality, and
            sustainable living spaces across South India.
          </p>
        </div>

        {/* Middle */}
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/about">About Us</a></li>
            <li><a href="/projects">Projects</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        {/* Right */}
        <div className="footer-section">
          <h4>Contact</h4>
          <p>📍 Chennai, Tamil Nadu</p>
          <p>📞 +91 98765 43210</p>
          <p>✉️ info@casagrand.com</p>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Casagrand. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;
