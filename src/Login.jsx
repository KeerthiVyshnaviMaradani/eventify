import React from "react";
import { Link } from "react-router-dom";
import "./Login.css";
import Footer from "./Footer";

const Login = () => {
  return (
    <div className="login-container">
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo">📅</div>

        <div className="nav-links">
          <Link to="/home">Home</Link>
          <Link to="/contact">CONTACT US</Link>
        </div>
      </nav>

      {/* CONTENT */}
      <div className="content">
        {/* LEFT */}
        <div className="left-section">
          <h1>VEVENTZ</h1>
          <p className="tagline">"Simplify" your Events</p>

          <p className="description">
            Explore the magic of our application 'VEVENTZ'. A go-to solution for
            managing amazing events effortlessly. From easy sign-ups to
            registering and managing event schedules, our user-friendly platform
            has everything you need for a flawless experience.
          </p>
        </div>

        {/* RIGHT CARD */}
        <div className="login-card">
          <h2 style={{ marginBottom: "20px", color: "yellow" }}>Login Here</h2>

          <input type="text" placeholder="Enter Username Here" />
          <input type="password" placeholder="Enter Password Here" />

          {/* LOGIN */}
          <Link to="/home" className="login-btn">
            Login
          </Link>

          {/* SIGNUP */}
          <p className="signup-text">
            Don't have an account?{" "}
            <Link to="/signup" className="signup-link">
              Sign up here
            </Link>
          </p>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Login;
