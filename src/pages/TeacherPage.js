import React, { useEffect, useState } from "react";
import { db } from "../firebaseConfi";
import { ref, get, set, update, remove } from "firebase/database";
import Sidebar from "../components/Sidebar";

export default function FacultyManagement() {
  const [faculties, setFaculties] = useState({});
  const [form, setForm] = useState({
    id: "",
    name: "",
    department: "",
    email: "",
    subject: ""
  });
  const [editingId, setEditingId] = useState(null);

  // Fetch faculties
  const fetchFaculties = async () => {
    try {
      const snapshot = await get(ref(db, "faculties"));
      if (snapshot.exists()) setFaculties(snapshot.val());
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchFaculties();
  }, []);

  // Handle form input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add or Update Faculty
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      try {
        await update(ref(db, `faculties/${editingId}`), form);
        setEditingId(null);
        setForm({ id: "", name: "", department: "", email: "", subject: "" });
        fetchFaculties();
      } catch (err) {
        console.error(err);
      }
    } else {
      const newId = Date.now().toString();
      try {
        await set(ref(db, `faculties/${newId}`), { ...form, id: newId });
        setForm({ id: "", name: "", department: "", email: "", subject: "" });
        fetchFaculties();
      } catch (err) {
        console.error(err);
      }
    }
  };

  // Edit faculty
  const handleEdit = (id) => {
    setEditingId(id);
    setForm(faculties[id]);
  };

  // Delete faculty
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this faculty?")) {
      try {
        await remove(ref(db, `faculties/${id}`));
        fetchFaculties();
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
     <Sidebar/>

      {/* Main Content */}
      <div className="flex-1 p-6 bg-gray-100">
        <div className="bg-white shadow-lg rounded-lg p-6">
          <h2 className="text-2xl font-bold mb-4">Faculty Management</h2>

          {/* Form */}
          <form onSubmit={handleSubmit} className="mb-6 space-y-2">
            <input
              type="text"
              name="name"
              placeholder="Faculty Name"
              value={form.name}
              onChange={handleChange}
              className="border p-2 rounded w-full" 
              required
            />
            <input
              type="text"
              name="department"
              placeholder="Department"
              value={form.department}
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
            <input
              type="text"
              name="subject"
              placeholder="Subject Assigned"
              value={form.subject}
              onChange={handleChange}
              className="border p-2 rounded w-full"
              required
            />
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              {editingId ? "Update Faculty" : "Add Faculty"}
            </button>
          </form>

          {/* Faculty Table */}
          <table className="w-full border">
            <thead className="bg-gray-200">
              <tr>
                <th className="p-2 border">ID</th>
                <th className="p-2 border">Name</th>
                <th className="p-2 border">Department</th>
                <th className="p-2 border">Email</th>
                <th className="p-2 border">Subject</th>
                <th className="p-2 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {Object.values(faculties).map((faculty) => (
                <tr key={faculty.id}>
                  <td className="p-2 border">{faculty.id}</td>
                  <td className="p-2 border">{faculty.name}</td>
                  <td className="p-2 border">{faculty.department}</td>
                  <td className="p-2 border">{faculty.email}</td>
                  <td className="p-2 border">{faculty.subject}</td>
                  <td className="p-2 border space-x-2">
                    <button
                      onClick={() => handleEdit(faculty.id)}
                      className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(faculty.id)}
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
      </div>
    </div>
  );
}
