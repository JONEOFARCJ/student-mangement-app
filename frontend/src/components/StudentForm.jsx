import { useState } from "react";

const courses = [
  "CSE (AI & ML)",
  "CSE",
  "IT",
  "ECE",
  "EEE",
  "Mechanical",
  "Civil",
];

export default function StudentForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState({
    name: initial?.name ?? "",
    email: initial?.email ?? "",
    course: initial?.course ?? "",
  });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const change = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Enter the student's name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Enter a valid email address.";
    if (!form.course) e.course = "Choose a course.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSaving(true);
    const ok = await onSave({
      name: form.name.trim(),
      email: form.email.trim(),
      course: form.course,
    });
    setSaving(false);
    if (ok && !initial) setForm({ name: "", email: "", course: "" });
  };

  return (
    <form className="form" onSubmit={submit} noValidate>
      <label>
        Name
        <input name="name" value={form.name} onChange={change} />
        {errors.name && <span className="error">{errors.name}</span>}
      </label>

      <label>
        Email
        <input name="email" type="email" value={form.email} onChange={change} />
        {errors.email && <span className="error">{errors.email}</span>}
      </label>

      <label>
        Course
        <select name="course" value={form.course} onChange={change}>
          <option value="">Select a course</option>
          {courses.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        {errors.course && <span className="error">{errors.course}</span>}
      </label>

      <div className="form-actions">
        <button type="submit" className="btn primary" disabled={saving}>
          {saving ? "Saving..." : initial ? "Save changes" : "Add student"}
        </button>
        {initial && (
          <button type="button" className="btn" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
