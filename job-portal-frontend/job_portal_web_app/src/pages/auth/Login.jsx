import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login({ setUser }) {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
    role: "student"
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setUser(form);

    if (form.role === "student") navigate("/student");
    if (form.role === "organizer") navigate("/organizer");
    if (form.role === "admin") navigate("/admin");
  };

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input type="email" placeholder="Email"
          onChange={(e) => setForm({...form, email: e.target.value})} required />

        <input type="password" placeholder="Password"
          onChange={(e) => setForm({...form, password: e.target.value})} required />

        <select onChange={(e) => setForm({...form, role: e.target.value})}>
          <option value="student">Student</option>
          <option value="organizer">Organizer</option>
          <option value="admin">Admin</option>
        </select>

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;
