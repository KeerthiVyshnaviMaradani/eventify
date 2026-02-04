import React, { useState } from "react";
import "./EventManagerLogin.css";

function EventManagerLogin() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    eventsConducted: "",
    place: "",
    experience: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Event Manager Registered Successfully!");
    console.log(form);
  };

  return (
    <div className="manager-bg">
      <div className="manager-card">
        <h2>Event Manager Login</h2>
        <p className="sub">Register / Login as Event Manager</p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="eventsConducted"
            placeholder="No. of Events Conducted"
            onChange={handleChange}
          />

          <input
            type="text"
            name="place"
            placeholder="City / Place"
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="experience"
            placeholder="Years of Experience"
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Create Password"
            onChange={handleChange}
            required
          />

          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
}

export default EventManagerLogin;
