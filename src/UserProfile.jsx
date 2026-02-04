import React from "react";
import "./UserProfile.css";

const UserProfile = () => {
  // Example user data, you can fetch this from backend later
  const user = {
    name: "Vyshnavi M.K.",
    email: "vyshnavi@example.com",
    phone: "+91 9876543210",
    address: "123, MG Road, Bangalore, India",
    profilePic: "https://i.pravatar.cc/150?img=5",
    upcomingEvents: [
      { id: 1, title: "Tech Conference 2026", date: "10 Feb 2026" },
      { id: 2, title: "Music Concert", date: "15 Mar 2026" },
    ],
    pastEvents: [
      { id: 1, title: "Art Workshop", date: "12 Jan 2026" },
      { id: 2, title: "Startup Meetup", date: "05 Jan 2026" },
    ],
  };

  return (
    <div className="userprofile-container">
      <div className="userprofile-card">
        <div className="userprofile-header">
          <img
            src={user.profilePic}
            alt="Profile"
            className="userprofile-pic"
          />
          <h2>{user.name}</h2>
          <p>{user.email}</p>
        </div>

        <div className="userprofile-details">
          <h3>Contact Information</h3>
          <p>
            <strong>Phone:</strong> {user.phone}
          </p>
          <p>
            <strong>Address:</strong> {user.address}
          </p>
        </div>

        <div className="userprofile-events">
          <h3>Upcoming Events</h3>
          <ul>
            {user.upcomingEvents.map((event) => (
              <li key={event.id}>
                {event.title} - {event.date}
              </li>
            ))}
          </ul>

          <h3>Past Events</h3>
          <ul>
            {user.pastEvents.map((event) => (
              <li key={event.id}>
                {event.title} - {event.date}
              </li>
            ))}
          </ul>
        </div>

        <div className="userprofile-actions">
          <button>Edit Profile</button>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
