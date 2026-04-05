import { useState, useEffect } from "react";

function ManageEvents() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("events")) || [];
    setEvents(stored);
  }, []);

  const deleteEvent = (id) => {
    const updated = events.filter((e) => e.id !== id);
    localStorage.setItem("events", JSON.stringify(updated));
    setEvents(updated);
  };

  const uploadResult = (id, resultText) => {
    const updated = events.map((e) =>
      e.id === id ? { ...e, results: resultText } : e
    );
    localStorage.setItem("events", JSON.stringify(updated));
    setEvents(updated);
  };

  const generateCertificate = (eventTitle) => {
    const blob = new Blob(
      [`Certificate of Achievement\n\nEvent: ${eventTitle}`],
      { type: "text/plain" }
    );
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `${eventTitle}-certificate.txt`;
    link.click();
  };

  return (
    <div>
      <h2>Manage Events</h2>

      {events.map((event) => (
        <div key={event.id} style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
          <h3>{event.title}</h3>
          <p>{event.description}</p>
          <p>Date: {event.date}</p>
          <p>Venue: {event.venue}</p>
          <p>Max: {event.maxParticipants}</p>
          <p>Deadline: {event.deadline}</p>

          <button onClick={() => deleteEvent(event.id)}>Delete</button>

          <button onClick={() => generateCertificate(event.title)}>
            Generate Certificate
          </button>

          <br /><br />

          <input
            placeholder="Upload Results"
            onBlur={(e) => uploadResult(event.id, e.target.value)}
          />

          {event.results && <p><strong>Results:</strong> {event.results}</p>}

          <h4>Registered Students:</h4>
          {event.registrations?.length === 0
            ? "No registrations"
            : event.registrations.map((r, i) => (
                <p key={i}>{r.name || "Student"}</p>
              ))}
        </div>
      ))}
    </div>
  );
}

export default ManageEvents;
