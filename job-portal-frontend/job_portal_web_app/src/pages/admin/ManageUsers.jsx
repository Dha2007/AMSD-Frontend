import { useEffect, useState } from "react";

function ManageUsers() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
    setUsers(storedUsers);
  }, []);

  const approveOrganizer = (id) => {
    const updated = users.map((user) =>
      user.id === id ? { ...user, approved: true } : user
    );

    localStorage.setItem("users", JSON.stringify(updated));
    setUsers(updated);
  };

  const deleteUser = (id) => {
    const updated = users.filter((user) => user.id !== id);
    localStorage.setItem("users", JSON.stringify(updated));
    setUsers(updated);
  };

  return (
    <div>
      <h2>Manage Users</h2>

      {users.length === 0 ? (
        <p>No users found.</p>
      ) : (
        users.map((user) => (
          <div key={user.id} style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Role:</strong> {user.role}</p>
            <p>
              <strong>Status:</strong>{" "}
              {user.role === "organizer"
                ? user.approved
                  ? "Approved"
                  : "Pending"
                : "Active"}
            </p>

            {user.role === "organizer" && !user.approved && (
              <button onClick={() => approveOrganizer(user.id)}>
                Approve Organizer
              </button>
            )}

            <button onClick={() => deleteUser(user.id)}>
              Delete User
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default ManageUsers;
