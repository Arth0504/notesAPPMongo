import { useEffect, useState } from "react";
import api, { setAuthToken } from "../api.js";
import "./Dashboard.css";

export default function Dashboard() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [form, setForm] = useState({ title: "", content: "" });
  const [editingNote, setEditingNote] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const fetchNotes = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      if (token) setAuthToken(token);
      const res = await api.get("/notes");
      setNotes(res.data || []);
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to load notes");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchNotes(); }, []);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const token = localStorage.getItem("token");
      if (token) setAuthToken(token);

      if (editingNote) {
        const res = await api.put(`/notes/update/${editingNote._id}`, form, { headers: { "Content-Type": "application/json" } });
        setNotes(notes.map(n => (n._id === editingNote._id ? res.data.note : n)));
        setEditingNote(null);
      } else {
        const res = await api.post("/notes/create", form, { headers: { "Content-Type": "application/json" } });
        setNotes([res.data.note, ...notes]);
      }
      setForm({ title: "", content: "" });
    } catch (err) {
      alert(err?.response?.data?.message || "Action failed");
    } finally {
      setSubmitting(false);
    }
  };

  const startEdit = (note) => {
    setEditingNote(note);
    setForm({ title: note.title, content: note.content });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this note?")) return;
    try {
      const token = localStorage.getItem("token");
      if (token) setAuthToken(token);
      await api.delete(`/notes/delete/${id}`);
      setNotes(notes.filter(n => n._id !== id));
    } catch (err) {
      alert(err?.response?.data?.message || "Failed to delete note");
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "crimson" }}>{error}</p>;

  return (
    <div className="dashboard-container">
      <h2>Your Notes</h2>

      <form className="note-form" onSubmit={onSubmit}>
        <input name="title" placeholder="Title" value={form.title} onChange={onChange} required />
        <textarea name="content" placeholder="Content" value={form.content} onChange={onChange} required rows={4} />
        <button type="submit" disabled={submitting}>
          {submitting ? (editingNote ? "Updating..." : "Creating...") : editingNote ? "Update Note" : "Create Note"}
        </button>
      </form>

      {notes.length === 0 ? (
        <p className="no-notes">No notes yet.</p>
      ) : (
        <ul className="notes-list">
          {notes.map((n, i) => (
            <li key={n._id || i} className="note-card">
              <b>{n.title}</b>
              <p>{n.content}</p>
              <div>
                <button onClick={() => startEdit(n)} className="edit-btn">Edit</button>
                <button onClick={() => handleDelete(n._id)} className="delete-btn">Delete</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
