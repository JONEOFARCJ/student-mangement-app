export default function StudentTable({ students, onEdit, onDelete }) {
  if (students.length === 0) {
    return <p className="empty">No students found. Add one using the form.</p>;
  }

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Course</th>
            <th aria-label="Actions"></th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td data-label="Name">{s.name}</td>
              <td data-label="Email">{s.email}</td>
              <td data-label="Course">
                <span className="tag">{s.course}</span>
              </td>
              <td className="actions">
                <button className="btn small" onClick={() => onEdit(s)}>
                  Edit
                </button>
                <button
                  className="btn small danger"
                  onClick={() => onDelete(s.id)}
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
