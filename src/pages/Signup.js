import React, { useState } from "react";
import { auth, db } from "../firebaseConfi";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { ref, set } from "firebase/database";
import { useNavigate, Link } from "react-router-dom";
import "../App.css";

export default function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    mob: "",
    pass: "",
    confirmPass: "",
    role: "subadmin", // default role
  });

  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.pass !== form.confirmPass) {
      alert("Passwords do not match!");
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        form.email,
        form.pass
      );

      const uid = userCredential.user.uid;

      await set(ref(db, "user/" + uid), {
        name: form.name,
        email: form.email,
        mob: form.mob,
        role: form.role,
      });

      // 🔁 Redirect user to appropriate dashboard
      if (form.role === "admin") {
        navigate("/admin-dashboard");
      } else if (form.role === "subadmin") {
        navigate("/SubAdminDashboard");
      } else {
        navigate("/dashboard"); // fallback
      }
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <h2>Create Account</h2>

      <input name="name" placeholder="Name" onChange={handleChange} required />
      <input
        name="email"
        placeholder="Email"
        type="email"
        onChange={handleChange}
        required
      />
      <input
        name="mob"
        placeholder="Mobile"
        onChange={handleChange}
        required
      />
      <input
        name="pass"
        placeholder="Password"
        type="password"
        onChange={handleChange}
        required
      />
      <input
        name="confirmPass"
        placeholder="Confirm Password"
        type="password"
        onChange={handleChange}
        required
      />

      <select name="role" value={form.role} onChange={handleChange}>
        <option value="subadmin">Subadmin</option>
        <option value="admin">Admin</option>
      </select>

      <button type="submit">Sign Up</button>

      <p>
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </form>
  );
}
