function EventCard({ event }) {
  return (
    <div style={{ border: "1px solid gray", padding: "10px", margin: "10px" }}>
      <h3>{event.title}</h3>
      <p>Date: {event.date}</p>
      <p>Venue: {event.venue}</p>
      <button>Register</button>
    </div>
  );
}

export default EventCard;
