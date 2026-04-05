import { useEffect, useState } from "react";

function AdminDashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalEvents: 0,
    activeRegistrations: 0,
  });

  useEffect(() => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const events = JSON.parse(localStorage.getItem("events")) || [];

    const activeRegistrations = events.reduce(
      (sum, e) => sum + (e.registrations?.length || 0),
      0
    );

    setStats({
      totalUsers: users.length,
      totalEvents: events.length,
      activeRegistrations,
    });
  }, []);

  const generateReport = () => {
    const content = `
College Event Management Report

Total Users: ${stats.totalUsers}
Total Events: ${stats.totalEvents}
Active Registrations: ${stats.activeRegistrations}
    `;

    const blob = new Blob([content], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "Admin-Report.txt";
    link.click();
  };

return (
  <div className="container">
    <h2>Admin Dashboard</h2>

    <div className="dashboard-grid">
      <div className="dashboard-card">
        <h3>Total Users</h3>
        <h1>{stats.totalUsers}</h1>
      </div>

      <div className="dashboard-card">
        <h3>Total Events</h3>
        <h1>{stats.totalEvents}</h1>
      </div>

      <div className="dashboard-card">
        <h3>Active Registrations</h3>
        <h1>{stats.activeRegistrations}</h1>
      </div>
    </div>

    {/* ✅ Add this button */}
    <div style={{ marginTop: "30px" }}>
      <button className="btn btn-primary" onClick={generateReport}>
        Generate Report
      </button>
    </div>
  </div>
);


}

export default AdminDashboard;
