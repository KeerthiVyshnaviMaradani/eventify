import React from "react";
import "./MyBookings.css";

function MyBookings() {
  const myBookings = [
    {
      id: 1,
      eventName: "Wedding Ceremony",
      date: "12 Feb 2026",
      location: "Hyderabad",
      status: "Confirmed",
    },
    {
      id: 2,
      eventName: "Birthday Party",
      date: "20 Mar 2026",
      location: "Bangalore",
      status: "Pending",
    },
    {
      id: 3,
      eventName: "Corporate Meeting",
      date: "5 Apr 2026",
      location: "Chennai",
      status: "Confirmed",
    },
  ];

  return (
    <div className="mybookings-container">
      <h2>My Bookings</h2>

      <div className="mybooking-list">
        {myBookings.map((b) => (
          <div key={b.id} className="mybooking-card">
            <h3>{b.eventName}</h3>
            <p>
              <b>Date:</b> {b.date}
            </p>
            <p>
              <b>Location:</b> {b.location}
            </p>
            <p>
              <b>Status:</b>
              <span
                className={b.status === "Confirmed" ? "confirmed" : "pending"}
              >
                {b.status}
              </span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MyBookings;
