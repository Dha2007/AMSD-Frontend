import { useEffect, useState } from "react";

function OrganizerDashboard() {
  const [analytics, setAnalytics] = useState({
    totalEvents: 0,
    totalRegistrations: 0,
  });

  useEffect(() => {
    const events = JSON.parse(localStorage.getItem("events")) || [];
    const totalRegistrations = events.reduce(
      (sum, e) => sum + (e.registrations?.length || 0),
      0
    );

    setAnalytics({
      totalEvents: events.length,
      totalRegistrations,
    });
  }, []);

  return (
  <div className="container">
    <h2>Organizer Dashboard</h2>

    <div className="dashboard-grid">
      <div className="dashboard-card">
        <h3>Total Events</h3>
        <h1>{analytics.totalEvents}</h1>
      </div>

      <div className="dashboard-card">
        <h3>Total Registrations</h3>
        <h1>{analytics.totalRegistrations}</h1>
      </div>
    </div>
  </div>
);

}

export default OrganizerDashboard;
