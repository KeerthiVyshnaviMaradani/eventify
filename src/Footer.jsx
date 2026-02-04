import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Column 1 */}
        <div className="footer-col">
          <h2>VEVENTZ</h2>
          <p>
            VEVENTZ helps you discover, create, and manage events effortlessly.
            Your one-stop solution for amazing event experiences.
          </p>
        </div>

        {/* Column 2 */}
        <div className="footer-col">
          <h3>Quick Links</h3>
          <ul>
            <li>Home</li>
            <li>Login</li>
            <li>Signup</li>
            <li>Events</li>
          </ul>
        </div>

        {/* Column 3 */}
        <div className="footer-col">
          <h3>Contact</h3>
          <p>Email: sVEVENTZ.com</p>
          <p>Phone: +91 9676304206</p>
        </div>
      </div>

      <hr />

      <p className="copyright">© 2026 VEVENTZ. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
