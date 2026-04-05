import { useState } from "react";

const dummyEvents = [
  { id: 1, title: "Hackathon 2026", type: "Competition", date: "2026-03-10", result: "Winner: Team Alpha" },
  { id: 2, title: "AI Workshop", type: "Workshop", date: "2026-03-15", result: null },
  { id: 3, title: "Coding Contest", type: "Competition", date: "2026-03-20", result: "Winner: John Doe" },
];

function BrowseEvents({ registrations, setRegistrations }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const handleRegister = (event) => {
    if (!registrations.find((r) => r.id === event.id)) {
      const updated = [...registrations, event];
      setRegistrations(updated);
      localStorage.setItem("registrations", JSON.stringify(updated));
      alert("Registered successfully!");
    }
  };

  const filteredEvents = dummyEvents.filter((event) => {
    return (
      event.title.toLowerCase().includes(search.toLowerCase()) &&
      (filter === "All" || event.type === filter)
    );
  });

  return (
    <div>
      <h2>Browse Events</h2>

      <input
        type="text"
        placeholder="Search event..."
        onChange={(e) => setSearch(e.target.value)}
      />

      <select onChange={(e) => setFilter(e.target.value)}>
        <option value="All">All</option>
        <option value="Workshop">Workshop</option>
        <option value="Competition">Competition</option>
      </select>

      {filteredEvents.map((event) => (
        <div key={event.id}>
          <h3>{event.title}</h3>
          <p>{event.type}</p>
          <p>{event.date}</p>
          <button onClick={() => handleRegister(event)}>Register</button>
        </div>
      ))}
    </div>
  );
}

export default BrowseEvents;
