import React, { useEffect, useState } from "react";
import { db } from "../firebaseConfi";
import { ref, get, push } from "firebase/database";
import Sidebar from "../components/Sidebar";

export default function StudentTimeTable() {
  const [timetable, setTimetable] = useState([]);
  const [formData, setFormData] = useState({
    className: "",
    subject: "",
    day: "",
    time: "",
    faculty: "",
  });

  // Fetch timetable on mount
  useEffect(() => {
    fetchTimetable();
  }, []);

  const fetchTimetable = async () => {
    const snapshot = await get(ref(db, "timetable"));
    if (snapshot.exists()) {
      const data = snapshot.val();
      const formattedData = Object.keys(data).map((key) => ({
        id: key,
        ...data[key],
      }));
      setTimetable(formattedData);
    }
  };

  // Handle form input changes
  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (
      formData.className &&
      formData.subject &&
      formData.day &&
      formData.time &&
      formData.faculty
    ) {
      await push(ref(db, "timetable"), formData);
      setFormData({
        className: "",
        subject: "",
        day: "",
        time: "",
        faculty: "",
      });
      fetchTimetable(); // Refresh the table
    } else {
      alert("Please fill all fields.");
    }
  };

  return (
    <div className="p-6 bg-white rounded shadow">
      <Sidebar/>
      <h2 className="text-2xl font-bold mb-4">Class Timetable</h2>

      {/* Add Timetable Form */}
      <form onSubmit={handleSubmit} className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          type="text"
          name="className"
          placeholder="Class"
          value={formData.className}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <input
          type="text"
          name="subject"
          placeholder="Subject"
          value={formData.subject}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <input
          type="text"
          name="day"
          placeholder="Day"
          value={formData.day}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <input
          type="text"
          name="time"
          placeholder="Time"
          value={formData.time}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <input
          type="text"
          name="faculty"
          placeholder="Faculty"
          value={formData.faculty}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <button type="submit" className="bg-blue-600 text-white rounded p-2 hover:bg-blue-700">
          Add Timetable Entry
        </button>
      </form>

      {/* Timetable Table */}
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200 text-left">
            <th className="border px-2 py-1">Class</th>
            <th className="border px-2 py-1">Subject</th>
            <th className="border px-2 py-1">Day</th>
            <th className="border px-2 py-1">Time</th>
            <th className="border px-2 py-1">Faculty</th>
          </tr>
        </thead>
        <tbody>
          {timetable.map((t) => (
            <tr key={t.id}>
              <td className="border px-2 py-1">{t.className}</td>
              <td className="border px-2 py-1">{t.subject}</td>
              <td className="border px-2 py-1">{t.day}</td>
              <td className="border px-2 py-1">{t.time}</td>
              <td className="border px-2 py-1">{t.faculty}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
