import { useEffect, useState } from "react";
import StudentForm from "./components/StudentForm.jsx";
import StudentTable from "./components/StudentTable.jsx";
import {
  getStudents,
  createStudent,
  updateStudent,
  deleteStudent as deleteStudentApi,
} from "./api/studentApi.js";
import "./App.css";

export default function App() {
  const [students, setStudents] = useState([]);
  const [editing, setEditing] = useState(null);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getStudents()
      .then(setStudents)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  // Returns true when saved, so the form knows whether to clear itself.
  const saveStudent = async (data) => {
    setError("");
    try {
      if (editing) {
        const updated = await updateStudent(editing.id, data);
        setStudents((list) => list.map((s) => (s.id === updated.id ? updated : s)));
        setEditing(null);
      } else {
        const created = await createStudent(data);
        setStudents((list) => [...list, created]);
      }
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  };

  const deleteStudent = async (id) => {
    setError("");
    try {
      await deleteStudentApi(id);
      setStudents((list) => list.filter((s) => s.id !== id));
      if (editing?.id === id) setEditing(null);
    } catch (err) {
      setError(err.message);
    }
  };

  const visible = students.filter((s) =>
    `${s.name} ${s.email} ${s.course}`.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="app">
      <header className="app-header">
        <h1>Student Register</h1>
        <p>{students.length} students enrolled</p>
      </header>

      {error && (
        <div className="alert" role="alert">
          {error}
        </div>
      )}

      <main className="app-main">
        <section className="panel form-panel">
          <h2>{editing ? "Edit student" : "Add student"}</h2>
          <StudentForm
            key={editing ? editing.id : "new"}
            initial={editing}
            onSave={saveStudent}
            onCancel={() => setEditing(null)}
          />
        </section>

        <section className="panel list-panel">
          <div className="list-head">
            <h2>All students</h2>
            <input
              className="search"
              type="search"
              placeholder="Search by name, email or course"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search students"
            />
          </div>
          {loading ? (
            <p className="empty">Loading students...</p>
          ) : (
            <StudentTable
              students={visible}
              onEdit={setEditing}
              onDelete={deleteStudent}
            />
          )}
        </section>
      </main>
    </div>
  );
}
