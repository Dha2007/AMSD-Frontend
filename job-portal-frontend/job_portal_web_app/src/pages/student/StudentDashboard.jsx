function StudentDashboard({ registrations }) {
  return (
  <div className="container">
    <h2>Student Dashboard</h2>

    <div className="dashboard-grid">
      <div className="dashboard-card">
        <h3>Total Registered Events</h3>
        <h1>{registrations.length}</h1>
      </div>

      <div className="dashboard-card">
        <h3>Upcoming Events</h3>
        <h1>{registrations.length}</h1>
      </div>
    </div>
  </div>
);

}

export default StudentDashboard;
