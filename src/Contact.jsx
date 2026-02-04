import React, { useState } from "react";
import "./Contact.css";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
    alert("Message Sent Successfully ✅");
  };

  return (
    <div className="contact-page">
      <div className="contact-container">
        {/* LEFT INFO */}
        <div className="contact-info">
          <h1>Contact Us</h1>
          <p>Have questions or need help? We're here for you.</p>

          <div className="info-item">📧 support@veventz.com</div>
          <div className="info-item">📞 +91 1234567890</div>
          <div className="info-item">📍 Guntur, India</div>
        </div>

        {/* RIGHT FORM */}
        <div className="contact-form">
          <h2>Send Message</h2>

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            onChange={handleChange}
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            onChange={handleChange}
          ></textarea>

          <button onClick={handleSubmit}>Send</button>
        </div>
      </div>
    </div>
  );
};

export default Contact;
