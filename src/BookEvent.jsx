import React, { useState } from "react";
import "./BookEvent.css";

/* Event-wise requirements */
const eventRequirements = {
  Wedding: ["Stage", "Decoration", "Catering", "Photography", "DJ", "Lighting"],
  Birthday: ["Cake", "Balloons", "DJ", "Photography", "Return Gifts"],
  Corporate: ["Projector", "Sound System", "Stage", "Seating Arrangement"],
  Engagement: ["Stage", "Catering", "Photography"],
  Anniversary: ["Decoration", "Cake", "Music"],
};

function BookEvent() {
  const [eventType, setEventType] = useState("");
  const [date, setDate] = useState("");
  const [members, setMembers] = useState("");
  const [selectedReq, setSelectedReq] = useState([]);
  const [notes, setNotes] = useState("");

  const handleCheckbox = (item) => {
    if (selectedReq.includes(item)) {
      setSelectedReq(selectedReq.filter((r) => r !== item));
    } else {
      setSelectedReq([...selectedReq, item]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({
      eventType,
      date,
      members,
      selectedReq,
      notes,
    });
    alert("Booking Submitted Successfully!");
  };

  return (
    <div className="book-container">
      <h2>Book Event</h2>

      <form onSubmit={handleSubmit}>
        {/* Event Type & Date */}
        <div className="row">
          <select
            value={eventType}
            onChange={(e) => setEventType(e.target.value)}
            required
          >
            <option value="">Select Event Type</option>
            <option>Wedding</option>
            <option>Birthday</option>
            <option>Corporate</option>
            <option>Engagement</option>
            <option>Anniversary</option>
          </select>

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </div>

        {/* Show after event selected */}
        {eventType && (
          <>
            <input
              type="number"
              placeholder="No. of Members Attending"
              value={members}
              onChange={(e) => setMembers(e.target.value)}
              required
            />

            <h4>Requirements</h4>

            <div className="checkbox-grid">
              {eventRequirements[eventType].map((item, index) => (
                <label key={index}>
                  {item}
                  <input
                    type="checkbox"
                    checked={selectedReq.includes(item)}
                    onChange={() => handleCheckbox(item)}
                  />
                </label>
              ))}
            </div>

            <textarea
              placeholder="Other Requirements..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />

            <button
              type="submit"
              onClick={() => {
                window.location.href = "/home";
              }}
            >
              Confirm Booking
            </button>
          </>
        )}
      </form>
    </div>
  );
}

export default BookEvent;
