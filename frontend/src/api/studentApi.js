const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function request(path, options = {}) {
  let res;
  try {
    res = await fetch(`${API_URL}${path}`, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });
  } catch {
    throw new Error("Cannot reach the server. Is the backend running?");
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || "Request failed");
  }
  return data;
}

export const getStudents = () => request("/students");

export const createStudent = (student) =>
  request("/students", { method: "POST", body: JSON.stringify(student) });

export const updateStudent = (id, student) =>
  request(`/students/${id}`, { method: "PUT", body: JSON.stringify(student) });

export const deleteStudent = (id) =>
  request(`/students/${id}`, { method: "DELETE" });
