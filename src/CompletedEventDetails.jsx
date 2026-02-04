import React from "react";
import "./CompletedEventDetails.css";

export default function CompletedEventDetails() {
  const event = {
    title: "Royal Wedding Ceremony",
    client: "Keerthi Vyshnavi",
    date: "24 Feb 2026",
    location: "Hyderabad",
    guests: 350,
    rating: 4.9,
    description:
      "A luxurious royal wedding organized with premium decorations, live music, professional photography and world-class catering services.",
    services: [
      "Stage Decoration",
      "Floral Theme Setup",
      "Catering",
      "Photography",
      "Videography",
      "DJ & Music",
      "Lighting",
      "Seating Arrangement",
    ],
    images: [
      "https://images.unsplash.com/photo-1523438885200-e635ba2c371e",
      "https://images.unsplash.com/photo-1519741497674-611481863552",
      "https://images.unsplash.com/photo-1529634891083-18f8b9f8c6af",
    ],
    review:
      "Everything was perfectly managed. Decorations were stunning and the team was extremely professional!",
  };

  return (
    <div className="showcase-container">
      {/* Hero Section */}
      <div
        className="hero"
        style={{ backgroundImage: `url(${event.images[0]})` }}
      >
        <div className="overlay">
          <h1>{event.title}</h1>
          <p>
            {event.location} • {event.date}
          </p>
        </div>
      </div>

      {/* Event Info */}
      <div className="info-section">
        <div className="info-box">
          <h3>Event Overview</h3>
          <p>{event.description}</p>

          <p>
            <b>Client:</b> {event.client}
          </p>
          <p>
            <b>Guests:</b> {event.guests}
          </p>
          <p>
            <b>Rating:</b> ⭐ {event.rating}/5
          </p>
        </div>

        <div className="info-box">
          <h3>Services Provided</h3>
          <ul>
            {event.services.map((s, i) => (
              <li key={i}>✔ {s}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Gallery */}
      <div className="gallery">
        {event.images.map((img, i) => (
          <img key={i} src={img} alt="event" />
        ))}
      </div>

      {/* Review */}
      <div className="review-box">
        <h3>Client Review</h3>
        <p>"{event.review}"</p>
      </div>
    </div>
  );
}
