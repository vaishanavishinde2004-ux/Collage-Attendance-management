import React, { useEffect, useState } from "react";
import { db } from "../firebaseConfi";
import { ref, push, get, child } from "firebase/database";
import Sidebar from "../components/Sidebar";

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [courseName, setCourseName] = useState("");
  const [courseDescription, setCourseDescription] = useState("");
  const [loading, setLoading] = useState(false);

  // Load courses from Firebase
  useEffect(() => {
    const fetchCourses = async () => {
      setLoading(true);
      const dbRef = ref(db);
      try {
        const snapshot = await get(child(dbRef, "courses"));
        if (snapshot.exists()) {
          const data = snapshot.val();
          const formatted = Object.keys(data).map((key) => ({
            id: key,
            ...data[key],
          }));
          setCourses(formatted);
        }
      } catch (error) {
        console.error("Failed to fetch courses:", error);
      }
      setLoading(false);
    };
    fetchCourses();
  }, []);

  // Add new course to Firebase
  const addCourse = async (e) => {
    e.preventDefault();
    if (!courseName.trim() || !courseDescription.trim()) {
      alert("Please fill in all fields");
      return;
    }
    const newCourseRef = ref(db, "courses");
    try {
      await push(newCourseRef, {
        courseName,
        courseDescription,
      });
      setCourseName("");
      setCourseDescription("");
      // Reload courses after adding new
      const snapshot = await get(ref(db, "courses"));
      if (snapshot.exists()) {
        const data = snapshot.val();
        const formatted = Object.keys(data).map((key) => ({
          id: key,
          ...data[key],
        }));
        setCourses(formatted);
      }
    } catch (error) {
      console.error("Error adding course:", error);
    }
  };

  return (
    <div className="p-6 bg-white rounded shadow max-w-3xl mx-auto">
      <Sidebar/>
      <h2 className="text-2xl font-bold mb-4">Courses</h2>

      <form onSubmit={addCourse} className="mb-6">
        <input
          type="text"
          placeholder="Course Name"
          value={courseName}
          onChange={(e) => setCourseName(e.target.value)}
          className="border p-2 mr-2 rounded w-1/3"
        />
        <input
          type="text"
          placeholder="Course Description"
          value={courseDescription}
          onChange={(e) => setCourseDescription(e.target.value)}
          className="border p-2 mr-2 rounded w-1/3"
        />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
          Add Course
        </button>
      </form>

      {loading ? (
        <p>Loading courses...</p>
      ) : courses.length === 0 ? (
        <p>No courses available.</p>
      ) : (
        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr>
              <th className="border border-gray-300 p-2 text-left">Course Name</th>
              <th className="border border-gray-300 p-2 text-left">Description</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((course) => (
              <tr key={course.id}>
                <td className="border border-gray-300 p-2">{course.courseName}</td>
                <td className="border border-gray-300 p-2">{course.courseDescription}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Courses;
