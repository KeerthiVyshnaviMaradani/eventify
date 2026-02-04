import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Signup.css";
import Footer from "./Footer";
import axios from "axios";

const Signup = () => {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    axios
      .post("http://localhost:2000/signup", {
        name: form.username,
        email: form.email,
        password: form.password,
      })
      .then((res) => {
        if (res.data.Status === "EX:_N") {
          alert("User already exists");
        } else if (res.data.Status === "OK") {
          alert("Signup successful");
        } else {
          alert("Something went wrong");
        }
      })
      .catch(() => {
        alert("Signup failed");
      });
  };

  return (
    <>
      <div className="signup-container">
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
            <h1>Eventify</h1>
            <p className="tagline">"Simplify" your Events</p>
          </div>

          {/* CARD */}
          <div className="signup-card">
            <button className="signup-title">Sign Up</button>

            <input
              type="text"
              name="username"
              placeholder="Enter Username"
              onChange={handleChange}
            />

            <input
              type="email"
              name="email"
              placeholder="Enter Email"
              onChange={handleChange}
            />

            <input
              type="password"
              name="password"
              placeholder="Enter Password"
              onChange={handleChange}
            />

            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              onChange={handleChange}
            />

            <div className="login-role-buttons">
              <button>User</button>
              <button>Event Manager</button>
            </div>

            <button className="signup-btn" onClick={handleSubmit}>
              Create Account
            </button>

            <p className="login-text">
              Already have an account?{" "}
              <Link to="/login" className="login-link">
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Signup;
