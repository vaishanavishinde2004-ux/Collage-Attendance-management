import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="app">
      {/* Navbar */}
      <header className="navbar">
        <div className="logo">AttendEase</div>
        <nav>
          <Link to="/"><a href="/">Home</a></Link>
          <a href="/about">About</a>
          <a href="/features">Features</a>
          <a href="/contact">Contact</a>

          <div className="dropdown">
            <button className="dropbtn">Modules</button>
            <div className="dropdown-content">
              <a href="/modules/student">Student Dashboard</a>
              <a href="/modules/faculty">Faculty Panel</a>
              <a href="/modules/admin">Admin Panel</a>
              <a href="/modules/reports">Attendance Reports</a>
            </div>
          </div>
        </nav>
        <div className="search-login">
          <input type="text" placeholder="Search student, course..." />
          <button className="login-btn" onClick={() => navigate("/login")}>Login</button>
          <button className="signup-btn" onClick={() => navigate("/signup")}>Sign Up</button>
        </div>
      </header>

      {/* Hero */}
      <div className="hero-section">
        <h1>Welcome to AttendEase</h1>
        <p>
          Simplify attendance tracking, monitor academic engagement, and streamline reporting for students and faculty.
        </p>
      </div>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-logo">AttendEase</div>
          <p className="footer-text">© 2025 AttendEase. All rights reserved.</p>
        </div>
      </footer>

      {/* CSS */}
      <style>{`
        body {
          margin: 0;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        .app {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 100vh;
          background-image: url('https://images.unsplash.com/photo-1571260899304-425eee4c7efc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80');
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          color: white;
        }

        .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 15px 40px;
          background: linear-gradient(to right, #1E88E5, #42A5F5);
          color: white;
          height: 50px;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.15);
          gap: 30px;
        }

        .logo { font-size: 24px; font-weight: bold; letter-spacing: 1px; }
        nav a { margin: 0 15px; text-decoration: none; color: white; font-weight: 500; }
        nav a:hover { text-decoration: underline; color: #ffd700; }

        .dropdown { position: relative; display: inline-block; }
        .dropbtn {
          background: none; border: none; color: white;
          font-weight: 500; cursor: pointer; padding: 0;
          font-size: 16px;
        }
        .dropdown-content {
          display: none; position: absolute;
          background-color: white; min-width: 160px;
          box-shadow: 0px 8px 20px rgba(0,0,0,0.2);
          z-index: 1; border-radius: 10px; overflow: hidden; top: 30px;
        }
        .dropdown-content a {
          color: #1E88E5; padding: 12px 16px;
          text-decoration: none; display: block; font-weight: 500;
        }
        .dropdown-content a:hover { background-color: #f1f1f1; padding-left: 20px; }
        .dropdown:hover .dropdown-content { display: block; }

        .search-login { display: flex; align-items: center; gap: 10px; }
        .search-login input {
          padding: 6px 12px; border-radius: 20px; border: none;
        }
        .login-btn, .signup-btn {
          border: none; padding: 8px 16px;
          border-radius: 30px; cursor: pointer; font-weight: bold;
        }
        .login-btn { background: #1565C0; color: white; }
        .signup-btn { background: white; color: #1565C0; }

        .hero-section {
          text-align: center; margin: auto;
          max-width: 700px; color: white;
          text-shadow: 2px 2px 6px rgba(0,0,0,0.6);
        }
        .hero-section h1 { font-size: 40px; margin-bottom: 15px; }
        .hero-section p { font-size: 18px; }

        .footer {
         background: linear-gradient(to right, #1E88E5, #42A5F5);
         color: white;
         padding: 15px 10%;
         border-top-left-radius: 20px;
         border-top-right-radius: 20px;
         box-shadow: 0px -2px 10px rgba(0,0,0,0.1);
        }
        .footer-content { text-align: center; }
        .footer-logo {
          font-size: 20px; font-weight: bold;
          margin-bottom: 5px; letter-spacing: 1px;
        }
        .footer-text {
          font-size: 14px; color: #e0e0e0; margin-top: 5px;
        }
      `}</style>
    </div>
  );
}
