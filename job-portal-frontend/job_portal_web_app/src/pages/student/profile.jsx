import { useState, useEffect } from "react";

function Profile() {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
  });

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("profile"));
    if (saved) setProfile(saved);
  }, []);

  const handleSave = () => {
    localStorage.setItem("profile", JSON.stringify(profile));
    alert("Profile Updated!");
  };

  return (
    <div>
      <h2>Profile Management</h2>

      <input
        type="text"
        placeholder="Name"
        value={profile.name}
        onChange={(e) => setProfile({ ...profile, name: e.target.value })}
      />

      <input
        type="email"
        placeholder="Email"
        value={profile.email}
        onChange={(e) => setProfile({ ...profile, email: e.target.value })}
      />

      <button onClick={handleSave}>Save</button>
    </div>
  );
}

export default Profile;
