import React from "react";
import "./EventManagerDashboard.css";

const EventManagerDashboard = () => {
  // Sample manager data
  const manager = {
    name: "John Doe",
    email: "johndoe@example.com",
    profilePic: "https://i.pravatar.cc/150?img=12",
    stats: {
      totalEvents: 12,
      upcomingEvents: 5,
      completedEvents: 7,
      totalBookings: 350,
    },
    events: [
      { id: 1, title: "Tech Expo 2026", date: "10 Feb 2026", venue: "Hall A", status: "Upcoming" },
      { id: 2, title: "Music Concert", date: "15 Mar 2026", venue: "Auditorium", status: "Upcoming" },
      { id: 3, title: "Art Workshop", date: "12 Jan 2026", venue: "Hall B", status: "Completed" },
      { id: 4, title: "Startup Meetup", date: "05 Jan 2026", venue: "Conference Room", status: "Completed" },
    ]
  };

  return (
    <div className="emd-container">
      <div className="emd-header">
        <img src={manager.profilePic} alt="Manager" className="emd-profile-pic" />
        <div>
          <h2>{manager.name}</h2>
          <p>{manager.email}</p>
        </div>
      </div>

      <div className="emd-stats">
        <div className="stat-card">
          <h3>Total Events</h3>
          <p>{manager.stats.totalEvents}</p>
        </div>
        <div className="stat-card">
          <h3>Upcoming Events</h3>
          <p>{manager.stats.upcomingEvents}</p>
        </div>
        <div className="stat-card">
          <h3>Completed Events</h3>
          <p>{manager.stats.completedEvents}</p>
        </div>
        <div className="stat-card">
          <h3>Total Bookings</h3>
          <p>{manager.stats.totalBookings}</p>
        </div>
      </div>

      <div className="emd-events">
        <h3>Events List</h3>
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Date</th>
              <th>Venue</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {manager.events.map(event => (
              <tr key={event.id}>
                <td>{event.title}</td>
                <td>{event.date}</td>
                <td>{event.venue}</td>
                <td className={event.status === "Upcoming" ? "status-upcoming" : "status-completed"}>
                  {event.status}
                </td>
                <td>
                  <button>Edit</button>
                  <button>View Bookings</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="emd-actions">
        <button>Add New Event</button>
      </div>
    </div>
  );
};

export default EventManagerDashboard;
