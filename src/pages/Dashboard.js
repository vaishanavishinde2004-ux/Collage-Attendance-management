import React from "react";
import "../App.css";

export default function Dashboard() {
  return (
    <div className="container">
      <h1>College Attendance Management – Dashboard</h1>

      <section className="stats">
        <div className="card">
          <h3>Total Students</h3>
          <p>250</p>
        </div>
        <div className="card">
          <h3>Total Teachers</h3>
          <p>25</p>
        </div>
        <div className="card">
          <h3>Subject</h3>
          <p>3</p>
        </div>
        <div className="card">
          <h3>Lesson</h3>
          <p>3</p>
        </div>
        <div className="card">
          <h3>Attendance</h3>
          <p>70%</p>
          
        </div>
        <div className="card">
          <h3>Courses</h3>
          <p>10</p>
        </div>
        <div className="card">
          <h3>Attendance Taken Today</h3>
          <p>22 / 30</p>
        </div>
      </section>

      <section className="table">
        <h2>Attendance Summary</h2>
        <table>
          <thead>
            <tr>
              <th>Category</th>
              <th>Present</th>
              <th>Absent</th>
              <th>Percentage</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Today</td>
              <td>210</td>
              <td>40</td>
              <td>84%</td>
            </tr>
              <tr>
              <td>This Week</td>
              <td>1200</td>
              <td>180</td>
              <td>87%</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* <section className="quick-actions">
        <h2>Quick Actions</h2>
        <button>Take Attendance</button>
        <button>Manage Students</button>
        <button>Manage Teachers</button>
        <button>Attendance Reports</button>
        <button>Class Settings</button>
      </section> */}

      {/* <section className="notifications">
        <h2>Alerts / Notifications</h2>
        <ul>
          <li>⚠️ 5 Students have attendance below 75%</li>
          <li>🔔 2 Teachers haven’t submitted attendance today</li>
        </ul>
      </section> */}
    </div>
  );
}