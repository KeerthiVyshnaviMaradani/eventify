import React, { useState } from "react";
import "./EventManagerBookings.css";

export default function EventManagerBookings() {
  const [search, setSearch] = useState("");

  const bookings = [
    {
      id: 1,
      user: "Keerthi Vyshnavi",
      event: "Wedding",
      date: "24 Feb 2026",
      members: 300,
      place: "Hyderabad",
      requirements: ["Stage", "Catering", "Photography"],
      status: "Pending",
    },
    {
      id: 2,
      user: "Rahul",
      event: "Birthday",
      date: "10 Jan 2026",
      members: 50,
      place: "Bangalore",
      requirements: ["Cake", "Decoration", "DJ"],
      status: "Confirmed",
    },
    {
      id: 3,
      user: "Sneha",
      event: "Corporate",
      date: "5 Dec 2025",
      members: 150,
      place: "Chennai",
      requirements: ["Projector", "Sound System"],
      status: "Completed",
    },
  ];

  const filtered = bookings.filter(
    (b) =>
      b.user.toLowerCase().includes(search.toLowerCase()) ||
      b.event.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="manager-container">
      <h2>All User Bookings</h2>

      {/* Search */}
      <input
        className="search"
        placeholder="Search by user or event..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Table Header */}
      <div className="table-header">
        <span>User</span>
        <span>Event</span>
        <span>Date</span>
        <span>Members</span>
        <span>Place</span>
        <span>Requirements</span>
        <span>Status</span>
        <span>Action</span>
      </div>

      {/* Rows */}
      {filtered.map((b) => (
        <div key={b.id} className="table-row">
          <span>{b.user}</span>
          <span>{b.event}</span>
          <span>{b.date}</span>
          <span>{b.members}</span>
          <span>{b.place}</span>

          <span className="req">{b.requirements.join(", ")}</span>

          <span className={`status ${b.status.toLowerCase()}`}>{b.status}</span>

          <span>
            <button className="approve">Approve</button>
            <button className="reject">Reject</button>
          </span>
        </div>
      ))}
    </div>
  );
}
