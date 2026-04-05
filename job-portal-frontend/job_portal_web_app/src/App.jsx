import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

import StudentDashboard from "./pages/student/StudentDashboard";
import BrowseEvents from "./pages/student/BrowseEvents";
import MyRegistrations from "./pages/student/MyRegistrations";

import OrganizerDashboard from "./pages/organizer/OrganizerDashboard";
import CreateEvent from "./pages/organizer/CreateEvent";
import ManageEvents from "./pages/organizer/ManageEvents";

import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageUsers from "./pages/admin/ManageUsers";
import ManageEventsAdmin from "./pages/admin/ManageEvents";

function App() {
  const [user, setUser] = useState(null);
  const [registrations, setRegistrations] = useState([]);

  return (
    <Router>
      <Navbar user={user} setUser={setUser} />

      <Routes>
        <Route path="/" element={<Login setUser={setUser} />} />
        <Route path="/register" element={<Register />} />

        {user?.role === "student" && (
          <>
            <Route
              path="/student"
              element={<StudentDashboard registrations={registrations} />}
            />

            <Route
              path="/browse"
              element={
                <BrowseEvents
                  registrations={registrations}
                  setRegistrations={setRegistrations}
                />
              }
            />

            <Route
              path="/my-registrations"
              element={<MyRegistrations registrations={registrations} />}
            />
          </>
        )}

        {user?.role === "organizer" && (
          <>
            <Route path="/organizer" element={<OrganizerDashboard />} />
            <Route path="/create-event" element={<CreateEvent />} />
            <Route path="/manage-events" element={<ManageEvents />} />
          </>
        )}

        {user?.role === "admin" && (
          <>
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/manage-users" element={<ManageUsers />} />
            <Route path="/admin-events" element={<ManageEventsAdmin />} />
          </>
        )}

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;
