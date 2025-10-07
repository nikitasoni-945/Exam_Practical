import React, { useEffect, useState } from "react";
import axios from "axios";
import './App.css';


export default function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", age: "" });
  const [editId, setEditId] = useState(null);

  const API = "http://localhost:5000/students";

  useEffect(() => { loadStudents(); }, []);

  const loadStudents = async () => {
    const res = await axios.get(API);
    setStudents(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editId) {
      await axios.put(`${API}/${editId}`, form);
      setEditId(null);
    } else {
      await axios.post(API, form);
    }
    setForm({ name: "", email: "", age: "" });
    loadStudents();
  };

  const handleEdit = (s) => {
    setForm({ name: s.name, email: s.email, age: s.age });
    setEditId(s._id);
  };

  const handleDelete = async (id) => {
    await axios.delete(`${API}/${id}`);
    loadStudents();
  };

  return (
    <div style={{ textAlign: "center", padding: 20 }}>
      <h2>🎓 Student Registration</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Name" value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })} /> <br />
        <input placeholder="Email" value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })} /> <br />
        <input placeholder="Age" value={form.age}
          onChange={e => setForm({ ...form, age: e.target.value })} /> <br />
        <button type="submit">{editId ? "Update" : "Add"} Student</button>
      </form>

      <h3>📋 Student List</h3>
      <table border="1" style={{ margin: "auto" }}>
        <thead>
          <tr><th>Name</th><th>Email</th><th>Age</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {students.map(s => (
            <tr key={s._id}>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.age}</td>
              <td>
                <button onClick={() => handleEdit(s)}>Edit</button>
                <button onClick={() => handleDelete(s._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
