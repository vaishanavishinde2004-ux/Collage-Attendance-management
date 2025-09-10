import React from "react";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebaseConfi"; // ✅ Ensure path is correct
import "../App.css"; // ✅ Your custom CSS

export default function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      console.log("User signed out");
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout failed:", error.message);
    }
  };

  return (
    <div className="sidebar">
      {/* Sidebar Header */}
      <h2 className="sidebar-title">Admin Panel</h2>

      {/* Navigation Menu */}
      <div className="menu">
        <div className="menu-item" onClick={() => navigate("/dashboard")}>
          Dashboard
        </div>
        <div className="menu-item" onClick={() => navigate("/students")}>
          Students
        </div>
        <div className="menu-item" onClick={() => navigate("/teachers")}>
          Teachers
        </div>
        <div className="menu-item" onClick={() => navigate("/subjects")}>
          Subjects
        </div>
        <div className="menu-item" onClick={() => navigate("/attendance")}>
          Attendance
        </div>
        <div className="menu-item" onClick={() => navigate("/courses")}>
          Courses
        </div>
        <div className="menu-item" onClick={() => navigate("/attendance-report")}>
          Attendance Report
        </div>
        <div className="menu-item" onClick={() => navigate("/class-timetable")}>
          Class Time Table
        </div>
      </div>

      {/* Logout at Bottom */}
      <div className="menu-bottom">
        <div className="menu-item logout" onClick={handleLogout}>
          Logout
        </div>
      </div>
    </div>
  );
}
