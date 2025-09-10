// src/AdminDashboard.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth, db } from "../firebaseConfi";
import { ref, push, onValue, update, remove } from "firebase/database";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("students");
  

  // ---------------- State ----------------
  const [students, setStudents] = useState([]);
  const [faculty, setFaculty] = useState([]);
  const [courses, setCourses] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [timetable, setTimetable] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [leaves, setLeaves] = useState([]);
  const [notifications, setNotifications] = useState([]);

  const [editItem, setEditItem] = useState(null); // {type: "students", id: "abc", data: {...}}
  const [reportType, setReportType] = useState("attendance");
  const [studentFilter, setStudentFilter] = useState("");
const [subjectFilter, setSubjectFilter] = useState("");
const [courseFilter, setCourseFilter] = useState("");
const [dateFilter, setDateFilter] = useState("");


  // ---------------- Firebase Fetch ----------------
  useEffect(() => {
    const tables = [
      { name: "students", setter: setStudents },
      { name: "faculty", setter: setFaculty },
      { name: "courses", setter: setCourses },
      { name: "subjects", setter: setSubjects },
      { name: "timetable", setter: setTimetable },
      { name: "attendance", setter: setAttendance },
      { name: "leaves", setter: setLeaves },
      { name: "Reports", setter: setLeaves },
      { name: "notifications", setter: setNotifications },
    ];

    tables.forEach(({ name, setter }) => {
      const tableRef = ref(db, name);
      onValue(tableRef, (snapshot) => {
        const data = snapshot.val();
        if (data) {
          // Add key as id
          const arr = Object.keys(data).map((key) => ({ id: key, ...data[key] }));
          setter(arr);
        } else {
          setter([]);
        }
      });
    });
  }, []);

  // ---------------- Logout ----------------
  const handleLogout = async () => {
    await signOut(auth);
    navigate("/");
  };

  // ---------------- Save/Add ----------------
  const handleSave = (type, data, id = null) => {
    if (id) {
      // Update
      const itemRef = ref(db, `${type}/${id}`);
      update(itemRef, data);
      setEditItem(null);
    } else {
      // Add
      const dbRef = ref(db, type);
      push(dbRef, data);
    }
  };

  // ---------------- Delete ----------------
  const handleDelete = (type, id) => {
    const itemRef = ref(db, `${type}/${id}`);
    remove(itemRef);
    if (editItem?.id === id) setEditItem(null);
  };

  // ---------------- Edit ----------------
  const startEdit = (type, item) => {
    setEditItem({ type, id: item.id, data: item });
  };

  const cancelEdit = () => setEditItem(null);

  // ---------------- UI Components ----------------
  const renderForm = () => {
    const commonFormStyle = { display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "15px" };
    const inputStyle = { padding: "6px", border: "1px solid #ccc", borderRadius: "4px" };
    const buttonStyle = { padding: "6px 12px", background: "#27ae60", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" };

    switch (activeTab) {
      // ---------------- Students ----------------
      case "students":
        return (
          <div>
            <h2>Student Registration</h2>
            <form
              style={commonFormStyle}
              onSubmit={(e) => {
                e.preventDefault();
                const fd = {
                  name: e.target.name.value,
                  rollNo: e.target.rollNo.value,
                  courses: e.target.courses.value,
                  division: e.target.division.value,
                  prn: e.target.prn.value,
                  email: e.target.email.value,
                };
                handleSave("students", fd, editItem?.id);
                e.target.reset();
              }}
            >
              <input name="name" placeholder="Full Name" defaultValue={editItem?.data?.name || ""} style={inputStyle} required />
              <input name="rollNo" placeholder="Roll No" defaultValue={editItem?.data?.rollNo || ""} style={inputStyle} required />
              <input name="courses" placeholder="Courses" defaultValue={editItem?.data?.courses || ""} style={inputStyle} required />
              <input name="division" placeholder="Division" defaultValue={editItem?.data?.division || ""} style={inputStyle} required />
              <input name="prn" placeholder="PRN" defaultValue={editItem?.data?.prn || ""} style={inputStyle} required />
              <input name="email" type="email" placeholder="Email" defaultValue={editItem?.data?.email || ""} style={inputStyle} required />
              <button type="submit" style={buttonStyle}>{editItem ? "Update" : "Add"} Student</button>
              {editItem && <button type="button" onClick={cancelEdit} style={{ ...buttonStyle, background: "#e74c3c" }}>Cancel</button>}
            </form>

            {/* Table */}
            <h3>Registered Students</h3>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "#2980b9", color: "#fff" }}>
                  <th style={{ padding: "6px", border: "1px solid #ccc" }}>Name</th>
                  <th style={{ padding: "6px", border: "1px solid #ccc" }}>Roll No</th>
                  <th style={{ padding: "6px", border: "1px solid #ccc" }}>Courses</th>
                  <th style={{ padding: "6px", border: "1px solid #ccc" }}>Division</th>
                  <th style={{ padding: "6px", border: "1px solid #ccc" }}>PRN</th>
                  <th style={{ padding: "6px", border: "1px solid #ccc" }}>Email</th>
                  <th style={{ padding: "6px", border: "1px solid #ccc" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map((s) => (
                  <tr key={s.id}>
                    <td style={{ padding: "6px", border: "1px solid #ccc" }}>{s.name}</td>
                    <td style={{ padding: "6px", border: "1px solid #ccc" }}>{s.rollNo}</td>
                    <td style={{ padding: "6px", border: "1px solid #ccc" }}>{s.courses}</td>
                    <td style={{ padding: "6px", border: "1px solid #ccc" }}>{s.division}</td>
                    <td style={{ padding: "6px", border: "1px solid #ccc" }}>{s.prn}</td>
                    <td style={{ padding: "6px", border: "1px solid #ccc" }}>{s.email}</td>
                    <td style={{ padding: "6px", border: "1px solid #ccc" }}>
                      <button onClick={() => startEdit("students", s)}>Edit</button>{" "}
                      <button onClick={() => handleDelete("students", s.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );

      // ---------------- Faculty ----------------
      case "faculty":
        return (
          <div>
            <h2>Faculty Registration</h2>
            <form
              style={commonFormStyle}
              onSubmit={(e) => {
                e.preventDefault();
                const fd = {
                  name: e.target.name.value,
                  department: e.target.department.value,
                  subject: e.target.subject.value,
                  email: e.target.email.value,
                };
                handleSave("faculty", fd, editItem?.id);
                e.target.reset();
              }}
            >
              <input name="name" placeholder="Faculty Name" defaultValue={editItem?.data?.name || ""} style={inputStyle} required />
              <input name="department" placeholder="Department" defaultValue={editItem?.data?.department || ""} style={inputStyle} required />
              <input name="subject" placeholder="Subject" defaultValue={editItem?.data?.subject || ""} style={inputStyle} required />
              <input name="email" type="email" placeholder="Email" defaultValue={editItem?.data?.email || ""} style={inputStyle} required />
              <button type="submit" style={buttonStyle}>{editItem ? "Update" : "Add"} Faculty</button>
              {editItem && <button type="button" onClick={cancelEdit} style={{ ...buttonStyle, background: "#e74c3c" }}>Cancel</button>}
            </form>

            <h3>Registered Faculty</h3>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "#2980b9", color: "#fff" }}>
                  <th style={{ padding: "6px", border: "1px solid #ccc" }}>Name</th>
                  <th style={{ padding: "6px", border: "1px solid #ccc" }}>Department</th>
                  <th style={{ padding: "6px", border: "1px solid #ccc" }}>Subject</th>
                  <th style={{ padding: "6px", border: "1px solid #ccc" }}>Email</th>
                  <th style={{ padding: "6px", border: "1px solid #ccc" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {faculty.map((f) => (
                  <tr key={f.id}>
                    <td style={{ padding: "6px", border: "1px solid #ccc" }}>{f.name}</td>
                    <td style={{ padding: "6px", border: "1px solid #ccc" }}>{f.department}</td>
                    <td style={{ padding: "6px", border: "1px solid #ccc" }}>{f.subject}</td>
                    <td style={{ padding: "6px", border: "1px solid #ccc" }}>{f.email}</td>
                    <td style={{ padding: "6px", border: "1px solid #ccc" }}>
                      <button onClick={() => startEdit("faculty", f)}>Edit</button>{" "}
                      <button onClick={() => handleDelete("faculty", f.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );

      // ---------------- Courses ----------------
      case "courses":
  return (
    <div>
      <h2>Course Management</h2>

      {/* Courses List First */}
      <h3>Courses List</h3>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#2980b9", color: "#fff" }}>
            <th style={{ padding: "6px", border: "1px solid #ccc" }}>Code</th>
            <th style={{ padding: "6px", border: "1px solid #ccc" }}>Title</th>
            <th style={{ padding: "6px", border: "1px solid #ccc" }}>Duration</th>
            <th style={{ padding: "6px", border: "1px solid #ccc" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {[...courses].reverse().map((c) => (
            <tr key={c.id}>
              <td style={{ padding: "6px", border: "1px solid #ccc" }}>{c.code}</td>
              <td style={{ padding: "6px", border: "1px solid #ccc" }}>{c.title}</td>
              <td style={{ padding: "6px", border: "1px solid #ccc" }}>{c.duration}</td>
              <td style={{ padding: "6px", border: "1px solid #ccc" }}>
                <button onClick={() => startEdit("courses", c)}>Edit</button>{" "}
                <button onClick={() => handleDelete("courses", c.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Form After Table */}
      <form
        style={{ ...commonFormStyle, marginTop: "20px" }}
        onSubmit={(e) => {
          e.preventDefault();
          const fd = {
            code: e.target.code.value,
            title: e.target.title.value,
            duration: e.target.duration.value,
          };
          handleSave("courses", fd, editItem?.id);
          e.target.reset();
        }}
      >
        <input
          name="code"
          placeholder="Course Code"
          defaultValue={editItem?.data?.code || ""}
          style={inputStyle}
          required
        />
        <input
          name="title"
          placeholder="Course Title"
          defaultValue={editItem?.data?.title || ""}
          style={inputStyle}
          required
        />
        <input
          name="duration"
          placeholder="Duration"
          defaultValue={editItem?.data?.duration || ""}
          style={inputStyle}
          required
        />
        <button type="submit" style={buttonStyle}>
          {editItem ? "Update" : "Add"} Course
        </button>
        {editItem && (
          <button
            type="button"
            onClick={cancelEdit}
            style={{ ...buttonStyle, background: "#e74c3c" }}
          >
            Cancel
          </button>
        )}
      </form>
    </div>
  );
  

      // ---------------- Subjects ----------------
     case "subjects":
  return (
    <div>
      <h2>Subject Management</h2>
      <form
        style={commonFormStyle}
        onSubmit={(e) => {
          e.preventDefault();
          const fd = {
            name: e.target.name.value,
            code: e.target.code.value,
            course: e.target.course.value,
            teacher: e.target.teacher?.value,
          };
          handleSave("subjects", fd, editItem?.id);
          e.target.reset();
        }}
      >
        <input
          name="name"
          placeholder="Subject Name"
          defaultValue={editItem?.data?.name || ""}
          style={inputStyle}
          required
        />
        <input
          name="code"
          placeholder="Subject Code"
          defaultValue={editItem?.data?.code || ""}
          style={inputStyle}
          required
        />
        <input
          name="course"
          placeholder="Course"
          defaultValue={editItem?.data?.course || ""}
          style={inputStyle}
          required
        />
        <input
          name="teacher"
          placeholder="Teacher name"
          defaultValue={editItem?.data?.teacher || ""}
          style={inputStyle}
          required
        />
        <button type="submit" style={buttonStyle}>
          {editItem ? "Update" : "Add"} Subject
        </button>
        {editItem && (
          <button
            type="button"
            onClick={cancelEdit}
            style={{ ...buttonStyle, background: "#e74c3c" }}
          >
            Cancel
          </button>
        )}
      </form>

      <h3>Subjects List</h3>
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          marginTop: "15px",
        }}
      >
        <thead>
          <tr style={{ background: "#2980b9", color: "#fff" }}>
            <th style={{ padding: "6px", border: "1px solid #ccc" }}>Name</th>
            <th style={{ padding: "6px", border: "1px solid #ccc" }}>Code</th>
            <th style={{ padding: "6px", border: "1px solid #ccc" }}>Course</th>
            <th style={{ padding: "6px", border: "1px solid #ccc" }}>Teacher</th>
            <th style={{ padding: "6px", border: "1px solid #ccc" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {subjects.map((s) => (
            <tr key={s.id}>
              <td
                style={{
                  padding: "4px 8px",
                  border: "1px solid #ccc",
                  textAlign: "center",
                }}
              >
                {s.name}
              </td>
              <td
                style={{
                  padding: "4px 8px",
                  border: "1px solid #ccc",
                  textAlign: "center",
                }}
              >
                {s.code}
              </td>
              <td
                style={{
                  padding: "4px 8px",
                  border: "1px solid #ccc",
                  textAlign: "center",
                }}
              >
                {s.course}
              </td>
              <td
                style={{
                  padding: "4px 8px",
                  border: "1px solid #ccc",
                  textAlign: "center",
                }}
              >
                {s.teacher}
              </td>
              <td
                style={{
                  padding: "4px 8px",
                  border: "1px solid #ccc",
                  textAlign: "center",
                }}
              >
                <button onClick={() => startEdit("subjects", s)}>Edit</button>{" "}
                <button onClick={() => handleDelete("subjects", s.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );


      // ---------------- Timetable ----------------
      case "timetable":
        return (
          <div>
            <h2>Timetable</h2>
            <form
              style={commonFormStyle}
              onSubmit={(e) => {
                e.preventDefault();
                const fd = {
                  day: e.target.day.value,
                  subject: e.target.subject.value,
                  time: e.target.time.value,
                  division: e.target.division.value,
                  date: e.target.date.value,
                };
                handleSave("timetable", fd, editItem?.id);
                e.target.reset();
              }}
            >
              <input name="day" placeholder="Day" defaultValue={editItem?.data?.day || ""} style={inputStyle} required />
              <input name="subject" placeholder="Subject" defaultValue={editItem?.data?.subject || ""} style={inputStyle} required />
              <input name="time" placeholder="Time" defaultValue={editItem?.data?.time || ""} style={inputStyle} required />
              <input name="division" placeholder="Division" defaultValue={editItem?.data?.division || ""} style={inputStyle} required />
              <input name="date" type="date" defaultValue={editItem?.data?.date || ""} style={inputStyle} required />
              <button type="submit" style={buttonStyle}>{editItem ? "Update" : "Add"} Timetable</button>
              {editItem && <button type="button" onClick={cancelEdit} style={{ ...buttonStyle, background: "#e74c3c" }}>Cancel</button>}
            </form>

            <h3>Timetable List</h3>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "#2980b9", color: "#fff" }}>
                  <th style={{ padding: "6px", border: "1px solid #ccc" }}>Day</th>
                  <th style={{ padding: "6px", border: "1px solid #ccc" }}>Subject</th>
                  <th style={{ padding: "6px", border: "1px solid #ccc" }}>Time</th>
                  <th style={{ padding: "6px", border: "1px solid #ccc" }}>Division</th>
                  <th style={{ padding: "6px", border: "1px solid #ccc" }}>Date</th>
                  <th style={{ padding: "6px", border: "1px solid #ccc" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {timetable.map((t) => (
                  <tr key={t.id}>
                    <td style={{ padding: "6px", border: "1px solid #ccc" }}>{t.day}</td>
                    <td style={{ padding: "6px", border: "1px solid #ccc" }}>{t.subject}</td>
                    <td style={{ padding: "6px", border: "1px solid #ccc" }}>{t.time}</td>
                    <td style={{ padding: "6px", border: "1px solid #ccc" }}>{t.division}</td>
                    <td style={{ padding: "6px", border: "1px solid #ccc" }}>{t.date}</td>
                    <td style={{ padding: "6px", border: "1px solid #ccc" }}>
                      <button onClick={() => startEdit("timetable", t)}>Edit</button>{" "}
                      <button onClick={() => handleDelete("timetable", t.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );

      // ---------------- Attendance ----------------
      case "attendance":
  return (
    <div>
      <h2>Attendance</h2>
      <form
        style={commonFormStyle}
        onSubmit={(e) => {
          e.preventDefault();
          const fd = {
            name: e.target.name.value,
            rollNo: e.target.rollNo.value,
            division: e.target.division.value,
            subject: e.target.subject.value,
            course: e.target.course.value,   
            date: e.target.date.value,
            status: e.target.status.value,
          };
          handleSave("attendance", fd, editItem?.id);
          e.target.reset();
        }}
      >
        <input
          name="name"
          placeholder="Name"
          defaultValue={editItem?.data?.name || ""}
          style={inputStyle}
          required
        />
        <input
          name="rollNo"
          placeholder="Roll No"
          defaultValue={editItem?.data?.rollNo || ""}
          style={inputStyle}
          required
        />
        <input
          name="division"
          placeholder="Division"
          defaultValue={editItem?.data?.division || ""}
          style={inputStyle}
          required
        />
        <input
          name="subject"
          placeholder="Subject"
          defaultValue={editItem?.data?.subject || ""}
          style={inputStyle}
          required
        />
        <input
          name="course"   
          placeholder="Course"
          defaultValue={editItem?.data?.course || ""}
          style={inputStyle}
          required
        />
        <input
          name="date"
          type="date"
          defaultValue={editItem?.data?.date || ""}
          style={inputStyle}
          required
        />
        <select
          name="status"
          defaultValue={editItem?.data?.status || "Present"}
          style={inputStyle}
        >
          <option value="Present">Present</option>
          <option value="Absent">Absent</option>
        </select>
        <button type="submit" style={buttonStyle}>
          {editItem ? "Update" : "Add"} Attendance
        </button>
        {editItem && (
          <button
            type="button"
            onClick={cancelEdit}
            style={{ ...buttonStyle, background: "#e74c3c" }}
          >
            Cancel
          </button>
        )}
      </form>

      <h3>Attendance Records</h3>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#2980b9", color: "#fff" }}>
            <th style={{ padding: "6px", border: "1px solid #ccc" }}>Name</th>
            <th style={{ padding: "6px", border: "1px solid #ccc" }}>Roll No</th>
            <th style={{ padding: "6px", border: "1px solid #ccc" }}>Division</th>
            <th style={{ padding: "6px", border: "1px solid #ccc" }}>Subject</th>
            <th style={{ padding: "6px", border: "1px solid #ccc" }}>Course</th> 
            <th style={{ padding: "6px", border: "1px solid #ccc" }}>Date</th>
            <th style={{ padding: "6px", border: "1px solid #ccc" }}>Status</th>
            <th style={{ padding: "6px", border: "1px solid #ccc" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {attendance.map((a) => (
            <tr key={a.id}>
              <td style={{ padding: "6px", border: "1px solid #ccc" }}>{a.name}</td>
              <td style={{ padding: "6px", border: "1px solid #ccc" }}>{a.rollNo}</td>
              <td style={{ padding: "6px", border: "1px solid #ccc" }}>{a.division}</td>
              <td style={{ padding: "6px", border: "1px solid #ccc" }}>{a.subject}</td>
              <td style={{ padding: "6px", border: "1px solid #ccc" }}>{a.course}</td> 
              <td style={{ padding: "6px", border: "1px solid #ccc" }}>{a.date}</td>
              <td style={{ padding: "6px", border: "1px solid #ccc" }}>{a.status}</td>
              <td style={{ padding: "6px", border: "1px solid #ccc" }}>
                <button onClick={() => startEdit("attendance", a)}>Edit</button>{" "}
                <button onClick={() => handleDelete("attendance", a.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );


      // ---------------- Leaves ----------------
      case "leaves":
        return (
          <div>
            <h2>Leave Applications</h2>
            <form
              style={commonFormStyle}
              onSubmit={(e) => {
                e.preventDefault();
                const fd = {
                  student: e.target.student.value,
                  reason: e.target.reason.value,
                  date: e.target.date.value,
                };
                handleSave("leaves", fd, editItem?.id);
                e.target.reset();
              }}
            >
              <input name="student" placeholder="Student Name" defaultValue={editItem?.data?.student || ""} style={inputStyle} required />
              <input name="reason" placeholder="Reason" defaultValue={editItem?.data?.reason || ""} style={inputStyle} required />
              <input name="date" type="date" defaultValue={editItem?.data?.date || ""} style={inputStyle} required />
              <button type="submit" style={buttonStyle}>{editItem ? "Update" : "Add"} Leave</button>
              {editItem && <button type="button" onClick={cancelEdit} style={{ ...buttonStyle, background: "#e74c3c" }}>Cancel</button>}
            </form>

            <h3>Leaves List</h3>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "#2980b9", color: "#fff" }}>
                  <th style={{ padding: "6px", border: "1px solid #ccc" }}>Student</th>
                  <th style={{ padding: "6px", border: "1px solid #ccc" }}>Reason</th>
                  <th style={{ padding: "6px", border: "1px solid #ccc" }}>Date</th>
                  <th style={{ padding: "6px", border: "1px solid #ccc" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {leaves.map((l) => (
                  <tr key={l.id}>
                    <td style={{ padding: "6px", border: "1px solid #ccc" }}>{l.student}</td>
                    <td style={{ padding: "6px", border: "1px solid #ccc" }}>{l.reason}</td>
                    <td style={{ padding: "6px", border: "1px solid #ccc" }}>{l.date}</td>
                    <td style={{ padding: "6px", border: "1px solid #ccc" }}>
                      <button onClick={() => startEdit("leaves", l)}>Edit</button>{" "}
                      <button onClick={() => handleDelete("leaves", l.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );

      // ---------------- Notifications ----------------
      case "notifications":
        return (
          <div>
            <h2>Notifications</h2>
            <form
              style={commonFormStyle}
              onSubmit={(e) => {
                e.preventDefault();
                const fd = {
                  title: e.target.title.value,
                  message: e.target.message.value,
                  date: e.target.date.value,
                };
                handleSave("notifications", fd, editItem?.id);
                e.target.reset();
              }}
            >
              <input name="title" placeholder="Title" defaultValue={editItem?.data?.title || ""} style={inputStyle} required />
              <input name="message" placeholder="Message" defaultValue={editItem?.data?.message || ""} style={inputStyle} required />
              <input name="date" type="date" defaultValue={editItem?.data?.date || ""} style={inputStyle} required />
              <button type="submit" style={buttonStyle}>{editItem ? "Update" : "Send"} Notification</button>
              {editItem && <button type="button" onClick={cancelEdit} style={{ ...buttonStyle, background: "#e74c3c" }}>Cancel</button>}
            </form>

            <h3>Notifications List</h3>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "#2980b9", color: "#fff" }}>
                  <th style={{ padding: "6px", border: "1px solid #ccc" }}>Title</th>
                  <th style={{ padding: "6px", border: "1px solid #ccc" }}>Message</th>
                  <th style={{ padding: "6px", border: "1px solid #ccc" }}>Date</th>
                  <th style={{ padding: "6px", border: "1px solid #ccc" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {notifications.map((n) => (
                  <tr key={n.id}>
                    <td style={{ padding: "6px", border: "1px solid #ccc" }}>{n.title}</td>
                    <td style={{ padding: "6px", border: "1px solid #ccc" }}>{n.message}</td>
                    <td style={{ padding: "6px", border: "1px solid #ccc" }}>{n.date}</td>
                    <td style={{ padding: "6px", border: "1px solid #ccc" }}>
                      <button onClick={() => startEdit("notifications", n)}>Edit</button>{" "}
                      <button onClick={() => handleDelete("notifications", n.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
        // ---------------- Reports ----------------
     // ---------------- Reports ----------------
case "Reports":
  // 🔹 CSV Export Function
  const exportCSV = () => {
    const filteredData = attendance.filter((a) => {
      return (
        (studentFilter === "" || (a.name?.toLowerCase() || "").includes(studentFilter.toLowerCase())) &&
        (subjectFilter === "" || (a.subject?.toLowerCase() || "").includes(subjectFilter.toLowerCase())) &&
        (courseFilter === "" || (a.course?.toLowerCase() || "").includes(courseFilter.toLowerCase())) &&
        (dateFilter === "" || a.date === dateFilter)
      );
    });
    const csvData = filteredData.map(a => [
      a.name || "",
      a.rollNo || "",
      a.subject || "",
      a.course || "",
      a.date || "",
      a.status || "",
      a.leave || "No"
    ]);
    let csvContent = "data:text/csv;charset=utf-8,";
    csvData.forEach(rowArray => {
      let row = rowArray.join(",");
      csvContent += row + "\r\n";
    });
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "attendance_report.csv");
    document.body.appendChild(link);
    link.click();
  };

  // 🔹 Filtered Attendance
  const filteredAttendance = attendance.filter((a) => {
    return (
      (studentFilter === "" || (a.name?.toLowerCase() || "").includes(studentFilter.toLowerCase())) &&
      (subjectFilter === "" || (a.subject?.toLowerCase() || "").includes(subjectFilter.toLowerCase())) &&
      (courseFilter === "" || (a.course?.toLowerCase() || "").includes(courseFilter.toLowerCase())) &&
      (dateFilter === "" || a.date === dateFilter)
    );
  });

  // 🔹 Summary
  const total = filteredAttendance.length;
  const present = filteredAttendance.filter(a => a.status === "Present").length;
  const absent = filteredAttendance.filter(a => a.status === "Absent").length;
  const leaveCount = filteredAttendance.filter(a => a.leave === "Yes").length;

  return (
    <div>
      <h2>Attendance Report</h2>

      {/* 🔹 Filters */}
      <div style={{ marginBottom: "15px", display: "flex", gap: "10px", flexWrap: "wrap" }}>
        <input
          type="text"
          placeholder="Search by Student"
          value={studentFilter}
          onChange={(e) => setStudentFilter(e.target.value)}
          style={inputStyle}
        />
        <input
          type="text"
          placeholder="Search by Subject"
          value={subjectFilter}
          onChange={(e) => setSubjectFilter(e.target.value)}
          style={inputStyle}
        />
        <input
          type="text"
          placeholder="Search by Course"
          value={courseFilter}
          onChange={(e) => setCourseFilter(e.target.value)}
          style={inputStyle}
        />
        <input
          type="date"
          value={dateFilter}
          onChange={(e) => setDateFilter(e.target.value)}
          style={inputStyle}
        />
        <button
          onClick={exportCSV}
          style={{ padding: "6px 12px", background: "#27ae60", color: "#fff", border: "none", cursor: "pointer" }}
        >
          Export CSV
        </button>
      </div>

      {/* 🔹 Summary */}
      <p style={{ marginBottom: "10px" }}>
        Total: {total} | Present: {present} | Absent: {absent} | Leave: {leaveCount}
      </p>

      {/* 🔹 Filtered Attendance */}
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#2980b9", color: "#fff" }}>
            <th style={{ padding: "6px", border: "1px solid #ccc" }}>Name</th>
            <th style={{ padding: "6px", border: "1px solid #ccc" }}>Roll No</th>
            <th style={{ padding: "6px", border: "1px solid #ccc" }}>Subject</th>
            <th style={{ padding: "6px", border: "1px solid #ccc" }}>Course</th>
            <th style={{ padding: "6px", border: "1px solid #ccc" }}>Date</th>
            <th style={{ padding: "6px", border: "1px solid #ccc" }}>Status</th>
            <th style={{ padding: "6px", border: "1px solid #ccc" }}>Leave</th>
          </tr>
        </thead>
        <tbody>
          {filteredAttendance.map((a) => (
            <tr key={a.id}>
              <td style={{ padding: "6px", border: "1px solid #ccc" }}>{a.name || ""}</td>
              <td style={{ padding: "6px", border: "1px solid #ccc" }}>{a.rollNo || ""}</td>
              <td style={{ padding: "6px", border: "1px solid #ccc" }}>{a.subject || ""}</td>
              <td style={{ padding: "6px", border: "1px solid #ccc" }}>{a.course || ""}</td>
              <td style={{ padding: "6px", border: "1px solid #ccc" }}>{a.date || ""}</td>
              <td
                style={{
                  padding: "6px",
                  border: "1px solid #ccc",
                  color: a.status === "Present" ? "green" : "red"
                }}
              >
                {a.status || ""}
              </td>
              <td
                style={{
                  padding: "6px",
                  border: "1px solid #ccc",
                  color: a.leave === "Yes" ? "orange" : "black"
                }}
              >
                {a.leave || "No"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );


      default:
        return <h2>Welcome Admin</h2>;
    }
  };
  

  // ---------------- Return ----------------
  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h2>Admin-Dashboard</h2>
        <ul>
          <li onClick={() => setActiveTab("students")}>Students</li>
          <li onClick={() => setActiveTab("faculty")}>Faculty</li>
          <li onClick={() => setActiveTab("courses")}>Courses</li>
          <li onClick={() => setActiveTab("subjects")}>Subjects</li>
          <li onClick={() => setActiveTab("timetable")}>Timetable</li>
          <li onClick={() => setActiveTab("attendance")}>Attendance</li>
          <li onClick={() => setActiveTab("leaves")}>Leaves</li>
          <li onClick={() => setActiveTab("notifications")}>Notifications</li>
          <li onClick={() => setActiveTab("Reports")}>Reports</li>
        </ul>
        <button className="logout" onClick={handleLogout}>
          Logout
        </button>
      </aside>

      <main className="content">{renderForm()}</main>

      {/* Inline MCA CSS */}
      <style>{`
        .dashboard {
          display: flex;
          height: 100vh;
          font-family: 'Segoe UI', sans-serif;
        }
        .sidebar {
          width: 220px;
          background: #2c3e50;
          color: #fff;
          padding: 20px;
        }
        .sidebar h2 {
          font-size: 20px;
          margin-bottom: 20px;
          color: #f39c12;
        }
        .sidebar ul {
          list-style: none;
          padding: 0;
        }
        .sidebar li {
          margin: 12px 0;
          cursor: pointer;
        }
        .sidebar li:hover {
          color: #f39c12;
        }
        .logout {
          margin-top: 20px;
          padding: 8px 12px;
          background: #e74c3c;
          border: none;
          color: #fff;
          cursor: pointer;
          border-radius: 5px;
        }
        .content {
          flex: 1;
          padding: 20px;
          background: #ecf0f1;
          overflow-y: auto;
        }
        form {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          margin-bottom: 15px;
        }
        input, select {
          padding: 6px;
          border: 1px solid #ccc;
          border-radius: 4px;
        }
        button {
          padding: 6px 12px;
          background: #27ae60;
          color: white;
          border: none;
          border-radius: 4px;
          cursor: pointer;
        }
        button:hover {
          background: #219150;
        }
        ul {
          background: #fff;
          padding: 10px;
          border-radius: 6px;
          box-shadow: 0 2px 5px rgba(0,0,0,0.1);
        }
        ul li {
          margin: 6px 0;
        }
      `}</style>
    </div>
  );
}
