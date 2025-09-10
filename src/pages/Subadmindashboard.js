// src/SubAdminDashboard.jsx
import React, { useEffect, useState } from "react";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../firebaseConfi";
import { ref, push, onValue, update, remove } from "firebase/database";

const todayISO = () => new Date().toISOString().slice(0, 10);

export default function SubAdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("students");

  // ---------- Lists (Realtime) ----------
  const [students, setStudents] = useState([]);
  const [faculty, setFaculty] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [studentLeaves, setStudentLeaves] = useState([]);
  const [facultyLeaves, setFacultyLeaves] = useState([]);
  const [notifications, setNotifications] = useState([]);

  // ---------- Forms (local state) ----------
  const [studentForm, setStudentForm] = useState({
    name: "",
    rollNo: "",
    className: "MCA",
    division: "",
    email: "",
    phone: "",
  });
  const [facultyForm, setFacultyForm] = useState({
    name: "",
    subject: "",
    email: "",
    phone: "",
  });
  const [attendanceForm, setAttendanceForm] = useState({
    rollNo: "",
    studentName: "",
    subject: "",
    date: todayISO(),
    status: "Present",
    className: "MCA",
    division: "",
  });
  const [studentLeaveForm, setStudentLeaveForm] = useState({
    studentName: "",
    rollNo: "",
    reason: "",
    fromDate: todayISO(),
    toDate: todayISO(),
    className: "MCA",
    division: "",
    status: "Pending",
  });
  const [facultyLeaveForm, setFacultyLeaveForm] = useState({
    facultyName: "",
    subject: "",
    reason: "",
    fromDate: todayISO(),
    toDate: todayISO(),
    status: "Pending",
  });
  const [notifForm, setNotifForm] = useState({
    title: "",
    message: "",
    date: todayISO(),
  });

  // ---------- Edit Ids ----------
  const [editing, setEditing] = useState({
    students: null,
    faculty: null,
    attendance: null,
    studentLeaves: null,
    facultyLeaves: null,
    notifications: null,
  });

  // ---------- Realtime fetchers ----------
  useEffect(() => {
    const bind = (path, setter) => {
      const r = ref(db, path);
      onValue(r, (snap) => {
        const data = snap.val();
        if (!data) return setter([]);
        const list = Object.entries(data).map(([id, v]) => ({ id, ...v }));
        list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
        setter(list);
      });
    };
    bind("students", setStudents);
    bind("faculty", setFaculty);
    bind("attendance", setAttendance);
    bind("studentLeaves", setStudentLeaves);
    bind("facultyLeaves", setFacultyLeaves);
    bind("notifications", setNotifications);
  }, []);

  // ---------- Helpers ----------
  const onLogout = async () => {
    try {
      await signOut(auth);
      navigate("/login");
    } catch (e) {
      console.error("Logout error:", e);
    }
  };

  const addOrUpdate = async (path, formObj, editKey) => {
    // editKey is a string like "students" and editing[editKey] has firebase id
    const payload = {
      ...formObj,
      updatedAt: Date.now(),
      ...(editing[editKey] ? {} : { createdAt: Date.now() }),
    };
    if (editing[editKey]) {
      await update(ref(db, `${path}/${editing[editKey]}`), payload);
    } else {
      await push(ref(db, path), payload);
    }
  };

  const handleDelete = async (path, id) => {
    if (!window.confirm("Are you sure you want to delete this record?")) return;
    await remove(ref(db, `${path}/${id}`));
  };

  const startEdit = (editKey, item, setForm) => {
    setEditing((prev) => ({ ...prev, [editKey]: item.id }));
    const { id, ...rest } = item;
    setForm(rest);
    setActiveTab(editKey);
  };

  const cancelEdit = (editKey, resetForm) => {
    setEditing((p) => ({ ...p, [editKey]: null }));
    resetForm();
  };

  // ---------- Resetters ----------
  const resetStudent = () =>
    setStudentForm({
      name: "",
      rollNo: "",
      className: "MCA",
      division: "",
      email: "",
      phone: "",
    });
  const resetFaculty = () =>
    setFacultyForm({ name: "", subject: "", email: "", phone: "" });
  const resetAttendance = () =>
    setAttendanceForm({
      rollNo: "",
      studentName: "",
      subject: "",
      date: todayISO(),
      status: "Present",
      className: "MCA",
      division: "",
    });
  const resetStudentLeave = () =>
    setStudentLeaveForm({
      studentName: "",
      rollNo: "",
      reason: "",
      fromDate: todayISO(),
      toDate: todayISO(),
      className: "MCA",
      division: "",
      status: "Pending",
    });
  const resetFacultyLeave = () =>
    setFacultyLeaveForm({
      facultyName: "",
      subject: "",
      reason: "",
      fromDate: todayISO(),
      toDate: todayISO(),
      status: "Pending",
    });
  const resetNotif = () => setNotifForm({ title: "", message: "", date: todayISO() });

  // ---------- Render ----------
  const embeddedCSS = `
:root{--bg:#0f172a;--panel:#111827;--muted:#1f2937;--text:#e5e7eb;--soft:#9ca3af;--brand:#22d3ee;--accent:#60a5fa;--danger:#ef4444;--ok:#22c55e;--radius:16px;--shadow:0 10px 30px rgba(0,0,0,.35)}
*{box-sizing:border-box}html,body,#root{height:100%}body{margin:0;background:linear-gradient(180deg,#0f172a 0%,#0b1220 100%);color:var(--text);font-family:ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,Helvetica,Arial}
.dash{display:grid;grid-template-columns:260px 1fr;min-height:100vh}
.dash__sidebar{background:linear-gradient(180deg,#0b1220,#0f172a);border-right:1px solid #1f2937;padding:24px;position:sticky;top:0;height:100vh;box-shadow:var(--shadow)}
.brand{font-weight:800;font-size:24px;letter-spacing:.5px;background:linear-gradient(90deg,var(--brand),var(--accent));-webkit-background-clip:text;background-clip:text;color:transparent;margin-bottom:18px}
.dash__sidebar nav{display:grid;gap:8px;margin-top:12px}
.dash__sidebar nav button{text-align:left;background:transparent;border:1px solid #1f2937;padding:10px 12px;border-radius:12px;transition:.2s}
.dash__sidebar nav button:hover{border-color:var(--brand);transform:translateX(2px)}
.dash__sidebar nav button.active{border-color:var(--brand);outline:2px solid rgba(34,211,238,.25)}
.logout{margin-top:24px;width:100%;background:#172554;border:1px solid #1f2937;padding:10px 12px;border-radius:12px}
.dash__main{padding:28px}
.dash__header{display:flex;align-items:center;justify-content:space-between;margin-bottom:18px}
.card{background:rgba(17,24,39,.6);border:1px solid #1f2937;border-radius:var(--radius);box-shadow:var(--shadow);padding:20px}
.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.grid.grid-2{grid-template-columns:repeat(2,minmax(0,1fr))}
input,select,textarea{background:#0b1220;border:1px solid #1f2937;border-radius:12px;padding:10px 12px;outline:none;color:var(--text)}
textarea{min-height:80px;resize:vertical}
input:focus,select:focus,textarea:focus{border-color:var(--brand);outline:2px solid rgba(34,211,238,.15)}
.actions{display:flex;gap:10px;margin:16px 0 8px}
.actions button{background:linear-gradient(90deg,var(--brand),var(--accent));border:none;color:#0b1220;font-weight:700;padding:10px 14px;border-radius:12px}
.actions .ghost{background:transparent;color:var(--text);border:1px solid #1f2937}
.table-wrap{overflow:auto;margin-top:8px;border-radius:12px;border:1px solid #1f2937}
table{width:100%;border-collapse:collapse;min-width:800px}
thead th{background:#0b1220;font-weight:700;text-align:left;padding:12px;border-bottom:1px solid #1f2937}
tbody td{padding:10px 12px;border-bottom:1px solid #1f2937;color:var(--text)}
tbody tr:hover{background:rgba(2,6,23,.45)}
.row-actions{display:flex;gap:8px;justify-content:flex-end}
.row-actions button{background:#0b1220;border:1px solid #1f2937;color:var(--text);padding:8px 10px;border-radius:10px}
.row-actions button:hover{border-color:var(--brand)}
.row-actions .danger{border-color:rgba(239,68,68,.5);color:#fecaca}
.empty{text-align:center;color:var(--soft);padding:18px}
.badge{padding:4px 8px;border-radius:999px;font-weight:700;font-size:12px;border:1px solid #1f2937}
.badge.present{color:#bbf7d0;border-color:rgba(34,197,94,.4)}
.badge.absent{color:#fecaca;border-color:rgba(239,68,68,.4)}
.badge.leave{color:#fde68a;border-color:rgba(245,158,11,.4)}
.badge.pending{color:#fde68a;border-color:rgba(245,158,11,.4)}
.badge.approved{color:#bbf7d0;border-color:rgba(34,197,94,.4)}
.badge.rejected{color:#fecaca;border-color:rgba(239,68,68,.4)}
@media (max-width:1100px){.grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:720px){.dash{grid-template-columns:1fr}.dash__sidebar{position:relative;height:auto}.grid{grid-template-columns:1fr}}
`;

  return (
    <div className="dash">
      <style>{embeddedCSS}</style>

      {/* Sidebar */}
      <aside className="dash__sidebar">
        <div className="brand">Sub-Admin</div>
        <nav>
          <button
            className={activeTab === "students" ? "active" : ""}
            onClick={() => setActiveTab("students")}
          >
            Students
          </button>
          <button
            className={activeTab === "faculty" ? "active" : ""}
            onClick={() => setActiveTab("faculty")}
          >
            Faculty
          </button>
          <button
            className={activeTab === "attendance" ? "active" : ""}
            onClick={() => setActiveTab("attendance")}
          >
            Attendance
          </button>
          <button
            className={activeTab === "studentLeaves" ? "active" : ""}
            onClick={() => setActiveTab("studentLeaves")}
          >
            Student Leaves
          </button>
          <button
            className={activeTab === "facultyLeaves" ? "active" : ""}
            onClick={() => setActiveTab("facultyLeaves")}
          >
            Faculty Leaves
          </button>
          <button
            className={activeTab === "notifications" ? "active" : ""}
            onClick={() => setActiveTab("notifications")}
          >
            Notifications
          </button>
        </nav>

        <button className="logout" onClick={onLogout}>
          🚪 Logout
        </button>
      </aside>

      {/* Main */}
      <main className="dash__main">
        <header className="dash__header">
          <h1>
            {activeTab === "students" && "Students"}
            {activeTab === "faculty" && "Faculty"}
            {activeTab === "attendance" && "Attendance"}
            {activeTab === "studentLeaves" && "Student Leaves"}
            {activeTab === "facultyLeaves" && "Faculty Leaves"}
            {activeTab === "notifications" && "Notifications"}
          </h1>
        </header>

        <section className="card">
          {/* STUDENTS */}
          {activeTab === "students" && (
            <>
              <div className="grid">
                <input
                  placeholder="Full Name"
                  value={studentForm.name}
                  onChange={(e) =>
                    setStudentForm({ ...studentForm, name: e.target.value })
                  }
                />
                <input
                  placeholder="Roll No"
                  value={studentForm.rollNo}
                  onChange={(e) =>
                    setStudentForm({ ...studentForm, rollNo: e.target.value })
                  }
                />
                <select
                  value={studentForm.className}
                  onChange={(e) =>
                    setStudentForm({
                      ...studentForm,
                      className: e.target.value,
                    })
                  }
                >
                  <option value="MCA">MCA</option>
                  <option value="MBA">MBA</option>
                  <option value="BCA">BCA</option>
                  <option value="BBA">BBA</option>
                  <option value="MCOM">MCOM</option>
                  <option value="DIT">DIT</option>
                  <option value="BAC">BAC</option>
                </select>
                <input
                  placeholder="Division"
                  value={studentForm.division}
                  onChange={(e) =>
                    setStudentForm({ ...studentForm, division: e.target.value })
                  }
                />
                <input
                  placeholder="Email"
                  type="email"
                  value={studentForm.email}
                  onChange={(e) =>
                    setStudentForm({ ...studentForm, email: e.target.value })
                  }
                />
                <input
                  placeholder="Phone"
                  value={studentForm.phone}
                  onChange={(e) =>
                    setStudentForm({ ...studentForm, phone: e.target.value })
                  }
                />
              </div>

              <div className="actions">
                <button
                  onClick={async () => {
                    await addOrUpdate("students", studentForm, "students");
                    if (editing.students) cancelEdit("students", resetStudent);
                    else resetStudent();
                  }}
                >
                  {editing.students ? "Update Student" : "Add Student"}
                </button>
                {editing.students && (
                  <button className="ghost" onClick={() => cancelEdit("students", resetStudent)}>
                    Cancel
                  </button>
                )}
              </div>

              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Roll</th>
                      <th>Class</th>
                      <th>Div</th>
                      <th>Email</th>
                      <th>Phone</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {students.map((s) => (
                      <tr key={s.id}>
                        <td>{s.name}</td>
                        <td>{s.rollNo}</td>
                        <td>{s.className}</td>
                        <td>{s.division}</td>
                        <td>{s.email}</td>
                        <td>{s.phone}</td>
                        <td className="row-actions">
                          <button onClick={() => startEdit("students", s, setStudentForm)}>Edit</button>
                          <button className="danger" onClick={() => handleDelete("students", s.id)}>Delete</button>
                        </td>
                      </tr>
                    ))}
                    {students.length === 0 && (
                      <tr>
                        <td colSpan="7" className="empty">No students yet.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {/* FACULTY */}
          {activeTab === "faculty" && (
            <>
              <div className="grid">
                <input placeholder="Faculty Name" value={facultyForm.name} onChange={(e) => setFacultyForm({ ...facultyForm, name: e.target.value })} />
                <input placeholder="Subject" value={facultyForm.subject} onChange={(e) => setFacultyForm({ ...facultyForm, subject: e.target.value })} />
                <input placeholder="Email" type="email" value={facultyForm.email} onChange={(e) => setFacultyForm({ ...facultyForm, email: e.target.value })} />
                <input placeholder="Phone" value={facultyForm.phone} onChange={(e) => setFacultyForm({ ...facultyForm, phone: e.target.value })} />
              </div>

              <div className="actions">
                <button onClick={async () => { await addOrUpdate("faculty", facultyForm, "faculty"); if (editing.faculty) cancelEdit("faculty", resetFaculty); else resetFaculty(); }}>
                  {editing.faculty ? "Update Faculty" : "Add Faculty"}
                </button>
                {editing.faculty && <button className="ghost" onClick={() => cancelEdit("faculty", resetFaculty)}>Cancel</button>}
              </div>

              <div className="table-wrap">
                <table>
                  <thead>
                    <tr><th>Name</th><th>Subject</th><th>Email</th><th>Phone</th><th></th></tr>
                  </thead>
                  <tbody>
                    {faculty.map((f) => (
                      <tr key={f.id}>
                        <td>{f.name}</td>
                        <td>{f.subject}</td>
                        <td>{f.email}</td>
                        <td>{f.phone}</td>
                        <td className="row-actions">
                          <button onClick={() => startEdit("faculty", f, setFacultyForm)}>Edit</button>
                          <button className="danger" onClick={() => handleDelete("faculty", f.id)}>Delete</button>
                        </td>
                      </tr>
                    ))}
                    {faculty.length === 0 && (<tr><td colSpan="5" className="empty">No faculty yet.</td></tr>)}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {/* ATTENDANCE */}
          {activeTab === "attendance" && (
  <>
    <div className="grid">
      <input
        placeholder="Roll No"
        value={attendanceForm.rollNo}
        onChange={(e) =>
          setAttendanceForm({ ...attendanceForm, rollNo: e.target.value })
        }
      />
      <input
        placeholder="Student Name"
        value={attendanceForm.studentName}
        onChange={(e) =>
          setAttendanceForm({ ...attendanceForm, studentName: e.target.value })
        }
      />
      <input
        placeholder="Subject"
        value={attendanceForm.subject}
        onChange={(e) =>
          setAttendanceForm({ ...attendanceForm, subject: e.target.value })
        }
      />
      <select
        value={attendanceForm.status}
        onChange={(e) =>
          setAttendanceForm({ ...attendanceForm, status: e.target.value })
        }
      >
        <option value="Present">Present</option>
        <option value="Absent">Absent</option>
        <option value="Leave">Leave</option>
      </select>
      <input
        type="date"
        value={attendanceForm.date}
        onChange={(e) =>
          setAttendanceForm({ ...attendanceForm, date: e.target.value })
        }
      />
      <select
        value={attendanceForm.className}
        onChange={(e) =>
          setAttendanceForm({ ...attendanceForm, className: e.target.value })
        }
      >
        <option value="MCA">MCA</option>
        <option value="MBA">MBA</option>
        <option value="BCA">BCA</option>
        <option value="BBA">BBA</option>
        <option value="MCOM">MCOM</option>
        <option value="DIT">DIT</option>
        <option value="BAC">BAC</option>
      </select>
      <input
        placeholder="Division"
        value={attendanceForm.division}
        onChange={(e) =>
          setAttendanceForm({ ...attendanceForm, division: e.target.value })
        }
      />
    </div>

    <div className="actions">
      <button
        onClick={async () => {
          // 🔹 Map fields for AdminDashboard compatibility
          const attendanceData = {
            ...attendanceForm,
            name: attendanceForm.studentName,   // for Admin
            course: attendanceForm.className,   // for Admin
          };

          await addOrUpdate("attendance", attendanceData, "attendance");

          if (editing.attendance) {
            cancelEdit("attendance", resetAttendance);
          } else {
            resetAttendance();
          }
        }}
      >
        {editing.attendance ? "Update Attendance" : "Mark Attendance"}
      </button>

      {editing.attendance && (
        <button
          className="ghost"
          onClick={() => cancelEdit("attendance", resetAttendance)}
        >
          Cancel
        </button>
      )}
    </div>

    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Roll</th>
            <th>Name</th>
            <th>Subject</th>
            <th>Status</th>
            <th>Class</th>
            <th>Div</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {attendance.map((a) => (
            <tr key={a.id}>
              <td>{a.date}</td>
              <td>{a.rollNo}</td>
              <td>{a.studentName}</td>
              <td>{a.subject}</td>
              <td>
                <span className={`badge ${a.status?.toLowerCase()}`}>
                  {a.status}
                </span>
              </td>
              <td>{a.className}</td>
              <td>{a.division}</td>
              <td className="row-actions">
                <button
                  onClick={() => startEdit("attendance", a, setAttendanceForm)}
                >
                  Edit
                </button>
                <button
                  className="danger"
                  onClick={() => handleDelete("attendance", a.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
          {attendance.length === 0 && (
            <tr>
              <td colSpan="8" className="empty">
                No attendance yet.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  </>
)}


          {/* STUDENT LEAVES */}
          {activeTab === "studentLeaves" && (
  <>
    <div className="grid">
      <input
        placeholder="Student Name"
        value={studentLeaveForm.studentName}
        onChange={(e) =>
          setStudentLeaveForm({ ...studentLeaveForm, studentName: e.target.value })
        }
      />
      <input
        placeholder="Roll No"
        value={studentLeaveForm.rollNo}
        onChange={(e) =>
          setStudentLeaveForm({ ...studentLeaveForm, rollNo: e.target.value })
        }
      />
      <input
        placeholder="Reason"
        value={studentLeaveForm.reason}
        onChange={(e) =>
          setStudentLeaveForm({ ...studentLeaveForm, reason: e.target.value })
        }
      />
      <input
        type="date"
        value={studentLeaveForm.fromDate}
        onChange={(e) =>
          setStudentLeaveForm({ ...studentLeaveForm, fromDate: e.target.value })
        }
      />
      <input
        type="date"
        value={studentLeaveForm.toDate}
        onChange={(e) =>
          setStudentLeaveForm({ ...studentLeaveForm, toDate: e.target.value })
        }
      />
      <select
        value={studentLeaveForm.className}
        onChange={(e) =>
          setStudentLeaveForm({ ...studentLeaveForm, className: e.target.value })
        }
      >
        <option value="MCA">MCA</option>
        <option value="MBA">MBA</option>
        <option value="BCA">BCA</option>
        <option value="BBA">BBA</option>
        <option value="MCOM">MCOM</option>
        <option value="DIT">DIT</option>
        <option value="BAC">BAC</option>
      </select>
      <input
        placeholder="Division"
        value={studentLeaveForm.division}
        onChange={(e) =>
          setStudentLeaveForm({ ...studentLeaveForm, division: e.target.value })
        }
      />
    </div>

    <div className="actions">
      <button
        onClick={async () => {
          // नेहमी "Pending" status ने save करणार
          const leaveData = {
            ...studentLeaveForm,
            status: "Pending",
          };

          await addOrUpdate("studentLeaves", leaveData, "studentLeaves");

          if (editing.studentLeaves) {
            cancelEdit("studentLeaves", resetStudentLeave);
          } else {
            resetStudentLeave();
          }
        }}
      >
        {editing.studentLeaves ? "Update Leave" : "Submit Leave"}
      </button>

      {editing.studentLeaves && (
        <button
          className="ghost"
          onClick={() => cancelEdit("studentLeaves", resetStudentLeave)}
        >
          Cancel
        </button>
      )}
    </div>

    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Roll</th>
            <th>From</th>
            <th>To</th>
            <th>Reason</th>
            <th>Class</th>
            <th>Div</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {studentLeaves.map((l) => (
            <tr key={l.id}>
              <td>{l.studentName}</td>
              <td>{l.rollNo}</td>
              <td>{l.fromDate}</td>
              <td>{l.toDate}</td>
              <td>{l.reason}</td>
              <td>{l.className}</td>
              <td>{l.division}</td>
              <td>
                <span className={`badge ${l.status?.toLowerCase()}`}>
                  {l.status}
                </span>
              </td>
            </tr>
          ))}
          {studentLeaves.length === 0 && (
            <tr>
              <td colSpan="8" className="empty">
                No student leaves yet.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  </>
)}

          {/* FACULTY LEAVES */}
          {activeTab === "facultyLeaves" && (
            <>
              <div className="grid">
                <input placeholder="Faculty Name" value={facultyLeaveForm.facultyName} onChange={(e) => setFacultyLeaveForm({ ...facultyLeaveForm, facultyName: e.target.value })} />
                <input placeholder="Subject" value={facultyLeaveForm.subject} onChange={(e) => setFacultyLeaveForm({ ...facultyLeaveForm, subject: e.target.value })} />
                <input placeholder="Reason" value={facultyLeaveForm.reason} onChange={(e) => setFacultyLeaveForm({ ...facultyLeaveForm, reason: e.target.value })} />
                <input type="date" value={facultyLeaveForm.fromDate} onChange={(e) => setFacultyLeaveForm({ ...facultyLeaveForm, fromDate: e.target.value })} />
                <input type="date" value={facultyLeaveForm.toDate} onChange={(e) => setFacultyLeaveForm({ ...facultyLeaveForm, toDate: e.target.value })} />
                <select value={facultyLeaveForm.status} onChange={(e) => setFacultyLeaveForm({ ...facultyLeaveForm, status: e.target.value })}><option value="Pending">Pending</option><option value="Approved">Approved</option><option value="Rejected">Rejected</option></select>
              </div>

              <div className="actions">
                <button onClick={async () => { await addOrUpdate("facultyLeaves", facultyLeaveForm, "facultyLeaves"); if (editing.facultyLeaves) cancelEdit("facultyLeaves", resetFacultyLeave); else resetFacultyLeave(); }}>{editing.facultyLeaves ? "Update Leave" : "Submit Leave"}</button>
                {editing.facultyLeaves && <button className="ghost" onClick={() => cancelEdit("facultyLeaves", resetFacultyLeave)}>Cancel</button>}
              </div>

              <div className="table-wrap">
                <table>
                  <thead><tr><th>Faculty</th><th>Subject</th><th>From</th><th>To</th><th>Reason</th><th>Status</th><th></th></tr></thead>
                  <tbody>
                    {facultyLeaves.map((l) => (
                      <tr key={l.id}>
                        <td>{l.facultyName}</td><td>{l.subject}</td><td>{l.fromDate}</td><td>{l.toDate}</td><td>{l.reason}</td><td><span className={`badge ${l.status?.toLowerCase()}`}>{l.status}</span></td>
                        <td className="row-actions"><button onClick={() => startEdit("facultyLeaves", l, setFacultyLeaveForm)}>Edit</button><button className="danger" onClick={() => handleDelete("facultyLeaves", l.id)}>Delete</button></td>
                      </tr>
                    ))}
                    {facultyLeaves.length === 0 && (<tr><td colSpan="7" className="empty">No faculty leaves yet.</td></tr>)}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {/* NOTIFICATIONS */}
          {activeTab === "notifications" && (
            <>
              <div className="grid grid-2">
                <input placeholder="Title" value={notifForm.title} onChange={(e) => setNotifForm({ ...notifForm, title: e.target.value })} />
                <textarea placeholder="Message" value={notifForm.message} onChange={(e) => setNotifForm({ ...notifForm, message: e.target.value })} />
              </div>

              <div className="actions">
                <button onClick={async () => { await addOrUpdate("notifications", { ...notifForm, date: todayISO() }, "notifications"); if (editing.notifications) cancelEdit("notifications", resetNotif); else resetNotif(); }}>{editing.notifications ? "Update Notice" : "Send Notice"}</button>
                {editing.notifications && <button className="ghost" onClick={() => cancelEdit("notifications", resetNotif)}>Cancel</button>}
              </div>

              <div className="table-wrap">
                <table>
                  <thead><tr><th>Date</th><th>Title</th><th>Message</th><th></th></tr></thead>
                  <tbody>
                    {notifications.map((n) => (
                      <tr key={n.id}>
                        <td>{n.date}</td><td>{n.title}</td><td>{n.message}</td>
                        <td className="row-actions"><button onClick={() => startEdit("notifications", n, setNotifForm)}>Edit</button><button className="danger" onClick={() => handleDelete("notifications", n.id)}>Delete</button></td>
                      </tr>
                    ))}
                    {notifications.length === 0 && (<tr><td colSpan="4" className="empty">No notifications yet.</td></tr>)}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </section>
      </main>
    </div>
  );
}
