import React, { useState, useEffect } from "react";
import { db } from "../firebaseConfi";
import { ref, push, get } from "firebase/database";
import Sidebar from "../components/Sidebar";

export default function SubjectsPage() {
  const [subjectName, setSubjectName] = useState("");
  const [className, setClassName] = useState("");
  const [subjects, setSubjects] = useState([]);

  // Fetch subjects from Firebase
  useEffect(() => {
    const fetchSubjects = async () => {
      const snapshot = await get(ref(db, "subjects"));
      if (snapshot.exists()) {
        const data = snapshot.val();
        const subjectList = Object.keys(data).map((key) => ({
          id: key,
          ...data[key],
        }));
        setSubjects(subjectList);
      }
    };

    fetchSubjects();
  }, []);

  // Save subject to Firebase
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (subjectName && className) {
      await push(ref(db, "subjects"), {
        subjectName,
        className,
      });
      setSubjectName("");
      setClassName("");
      window.location.reload(); // quick refresh
    }
  };

  return (
    <div className="p-6 bg-white rounded shadow max-w-3xl mx-auto">
      <Sidebar/>
      <h2 className="text-2xl font-bold mb-4">Add Subject</h2>
      <form onSubmit={handleSubmit} className="mb-6">
        <div className="mb-4">
          <label className="block font-semibold mb-1">Subject Name</label>
          <input
            type="text"
            className="w-full border px-3 py-2"
            value={subjectName}
            onChange={(e) => setSubjectName(e.target.value)}
            placeholder="Enter subject"
          />
        </div>
        <div className="mb-4">
          <label className="block font-semibold mb-1">Class Name</label>
          <input
            type="text"
            className="w-full border px-3 py-2"
            value={className}
            onChange={(e) => setClassName(e.target.value)}
            placeholder="Enter class"
          />
        </div>
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Save Subject
        </button>
      </form>

      <h3 className="text-xl font-semibold mb-3">All Subjects</h3>
      <table className="w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-2 py-1">Subject</th>
            <th className="border px-2 py-1">Class</th>
          </tr>
        </thead>
        <tbody>
          {subjects.map((subj) => (
            <tr key={subj.id}>
              <td className="border px-2 py-1">{subj.subjectName}</td>
              <td className="border px-2 py-1">{subj.className}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
