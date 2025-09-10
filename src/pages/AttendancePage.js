import React, { useEffect, useState } from "react";
import { db } from "../firebaseConfi";
import { ref, get } from "firebase/database";
import Sidebar from "../components/Sidebar";

export default function AttendancePage() {
  const [attendanceData, setAttendanceData] = useState([]);

  useEffect(() => {
    const fetchAttendance = async () => {
      const snapshot = await get(ref(db, "attendance"));
      if (snapshot.exists()) {
        const data = snapshot.val();
        const formatted = Object.keys(data).map((key) => ({
          id: key,
          ...data[key],
        }));
        setAttendanceData(formatted);
      }
    };

    fetchAttendance();
  }, []);

  return (
    <div className="p-6 bg-white rounded shadow">
      <Sidebar/>
      <h2 className="text-2xl font-bold mb-4">Student Attendance List (Subject-wise)</h2>

      <table className="w-full border text-left">
        <thead className="bg-gray-200">
          <tr>
            <th className="border px-3 py-2">Student Name</th>
            <th className="border px-3 py-2">Date</th>
            <th className="border px-3 py-2">Subject</th>
            <th className="border px-3 py-2">Status</th>
            <th className="border px-3 py-2">Class</th>
          </tr>
        </thead>
        <tbody>
          {attendanceData.length > 0 ? (
            attendanceData.map((item) => (
              <tr key={item.id}>
                <td className="border px-3 py-2">{item.studentName}</td>
                <td className="border px-3 py-2">{item.date}</td>
                <td className="border px-3 py-2">{item.subject || "N/A"}</td>
                <td className="border px-3 py-2">
                  {item.status === "present" ? "Present" : "Absent"}
                </td>
                <td className="border px-3 py-2">{item.className}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center py-4">
                No attendance data available.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
