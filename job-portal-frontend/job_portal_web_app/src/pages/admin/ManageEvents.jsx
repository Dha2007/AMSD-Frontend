import { useEffect, useState } from "react";

function ManageEventsAdmin() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("events")) || [];
    setEvents(stored);
  }, []);

  const deleteEvent = (id) => {
    const updated = events.filter((event) => event.id !== id);
    localStorage.setItem("events", JSON.stringify(updated));
    setEvents(updated);
  };

  return (
    <div className="container">
      <h2>Manage All Events</h2>

      {events.length === 0 ? (
        <div className="card">
          <p>No events available.</p>
        </div>
      ) : (
        events.map((event) => (
          <div key={event.id} className="card">
            <h3>{event.title}</h3>
            <p>{event.description}</p>

            <div style={{ marginTop: "10px" }}>
              <p><strong>Date:</strong> {event.date}</p>
              <p><strong>Venue:</strong> {event.venue}</p>
              <p><strong>Deadline:</strong> {event.deadline}</p>
            </div>

            <div style={{ marginTop: "15px" }}>
              <button
                className="btn btn-danger"
                onClick={() => deleteEvent(event.id)}
              >
                Delete Event
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default ManageEventsAdmin;
