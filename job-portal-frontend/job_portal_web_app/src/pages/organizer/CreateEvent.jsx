import { useState } from "react";

function CreateEvent() {
  const [event, setEvent] = useState({
    title: "",
    description: "",
    date: "",
    venue: "",
    maxParticipants: "",
    deadline: "",
  });

  const handleChange = (e) => {
    setEvent({ ...event, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    const events = JSON.parse(localStorage.getItem("events")) || [];
    events.push({ ...event, id: Date.now(), registrations: [], results: "" });
    localStorage.setItem("events", JSON.stringify(events));
    alert("Event Created Successfully!");
  };

  return (
    <div>
      <h2>Create Event</h2>

      <input name="title" placeholder="Title" onChange={handleChange} />
      <input name="description" placeholder="Description" onChange={handleChange} />
      <input type="date" name="date" onChange={handleChange} />
      <input name="venue" placeholder="Venue" onChange={handleChange} />
      <input name="maxParticipants" placeholder="Max Participants" onChange={handleChange} />
      <input type="date" name="deadline" onChange={handleChange} />

      <button onClick={handleSubmit}>Create Event</button>
    </div>
  );
}

export default CreateEvent;
