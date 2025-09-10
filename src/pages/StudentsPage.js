import React, { useEffect, useState } from "react";
import { db } from "../firebaseConfi";
import { ref, get, set, remove, update, push } from "firebase/database";
import Sidebar from "../components/Sidebar";

export default function StudentManagement() {
  const [students, setStudents] = useState({});
  const [form, setForm] = useState({ id: "", name: "", class: "", email: "" });
  const [editingId, setEditingId] = useState(null);

  // Fetch students
  const fetchStudents = async () => {
    try {
      const snapshot = await get(ref(db, "students"));
      if (snapshot.exists()) setStudents(snapshot.val());
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Handle form input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add or Update Student
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      // Update
      try {
        await update(ref(db, `students/${editingId}`), form);
        setEditingId(null);
        setForm({ id: "", name: "", class: "", email: "" });
        fetchStudents();
      } catch (err) {
        console.error(err);
      }
    } else {
      // Add
      const newId = Date.now().toString(); // unique id
      try {
        await set(ref(db, `students/${newId}`), { ...form, id: newId });
        setForm({ id: "", name: "", class: "", email: "" });
        fetchStudents();
      } catch (err) {
        console.error(err);
      }
    }
  };

  // Edit student
  const handleEdit = (id) => {
    setEditingId(id);
    setForm(students[id]);
  };

  // Delete student
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      try {
        await remove(ref(db, `students/${id}`));
        fetchStudents();
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    
    <div className="p-6 bg-white shadow-lg rounded-lg">
      <Sidebar/>
      
      <h2 className="text-2xl font-bold mb-4">Student Management</h2>

      {/* Form */}
      <form onSubmit={handleSubmit} className="mb-6 space-y-2">
        <input
          type="text"
          name="name"
          placeholder="Student Name"
          value={form.name}
          onChange={handleChange}
          className="border p-2 rounded w-full"
          required
        />
        <input
          type="text"
          name="class"
          placeholder="Class"
          value={form.class}
          onChange={handleChange}
          className="border p-2 rounded w-full"
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="border p-2 rounded w-full"
          required
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          {editingId ? "Update Student" : "Add Student"}
        </button>
      </form>

      {/* Student Table */}
      <table className="w-full border">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-2 border">ID</th>
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Class</th>
            <th className="p-2 border">Email</th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {Object.values(students).map((student) => (
            <tr key={student.id}>
              <td className="p-2 border">{student.id}</td>
              <td className="p-2 border">{student.name}</td>
              <td className="p-2 border">{student.class}</td>
              <td className="p-2 border">{student.email}</td>
              <td className="p-2 border space-x-2">
                <button
                  onClick={() => handleEdit(student.id)}
                  className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(student.id)}
                  className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}