import { Link } from "react-router-dom";

function Navbar({ user, setUser }) {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link to="/" className="logo">
          🎓 CampusEvents
        </Link>

        {user?.role === "student" && (
          <>
            <Link to="/browse" className="nav-link">Events</Link>
            <Link to="/my-registrations" className="nav-link">My Registrations</Link>
          </>
        )}

        {user?.role === "organizer" && (
          <>
            <Link to="/create-event" className="nav-link">Create Event</Link>
            <Link to="/manage-events" className="nav-link">Manage Events</Link>
          </>
        )}

        {user?.role === "admin" && (
          <>
            <Link to="/manage-users" className="nav-link">Users</Link>
            <Link to="/admin-events" className="nav-link">Events</Link>
          </>
        )}
      </div>

      {user && (
        <div className="nav-right">
          <span className="user-role">
            {user.role.toUpperCase()}
          </span>
          <button
            onClick={() => setUser(null)}
            className="logout-btn"
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
