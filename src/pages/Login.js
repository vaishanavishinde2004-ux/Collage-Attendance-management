import React, { useState } from "react";
import { auth, db } from "../firebaseConfi";
import { signInWithEmailAndPassword } from "firebase/auth";
import { ref, get } from "firebase/database";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ email: "", pass: "" });
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const userCredential = await signInWithEmailAndPassword(auth, form.email, form.pass);
      const userRef = ref(db, `user/${userCredential.user.uid}`);
      const snapshot = await get(userRef);
      if (snapshot.exists()) {
        const role = snapshot.val().role;
        if (role === "admin") {
          navigate("/admin-dashboard");
        } else {
          navigate("/subadmin-dashboard");

        }
      }
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <>
      {/* Inline CSS */}
      <style>{`
        body {
          margin: 0;
          padding: 0;
          font-family: Arial, sans-serif;
          background-image: url('https://www.vpimsr.edu.in/images/about/slide1.jpg');
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          min-height: 120vh;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .auth-form {
          background-color: rgba(255, 255, 255, 0.9);
          padding: 2rem;
          border-radius: 8px;
          max-width: 400px;
          width: 100%;
          box-shadow: 0px 0px 10px rgba(0,0,0,0.2);
          z-index: 1;
        }

        .auth-form h2 {
          margin-bottom: 1rem;
          text-align: center;
        }

        .auth-form input {
          width: 100%;
          padding: 0.75rem;
          margin-bottom: 1rem;
          border: 1px solid #ccc;
          border-radius: 4px;
          font-size: 1rem;
        }

        .auth-form button {
          width: 100%;
          padding: 0.75rem;
          background-color: #007BFF;
          color: white;
          border: none;
          border-radius: 4px;
          font-size: 1rem;
          cursor: pointer;
        }

        .auth-form button:hover {
          background-color: #0056b3;
        }

        .auth-form p {
          margin-top: 1rem;
          text-align: center;
        }

        .auth-form a {
          color: #007BFF;
          text-decoration: none;
        }

        .auth-form a:hover {
          text-decoration: underline;
        }
      `}</style>

      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>Login</h2>
        <input
          name="email"
          placeholder="Email"
          type="email"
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
        <button type="submit">Login</button>
        <p>
          Don't have an account? <Link to="/signup">Sign Up</Link>
        </p>
      </form>
    </>
  );
}
