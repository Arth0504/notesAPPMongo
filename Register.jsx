import { useState } from "react";
import api, { setAuthToken } from "../api.js";
import { useNavigate } from "react-router-dom";
import "./Register.css";

export default function Register({ onAuth }) {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post("/user/register", form, { headers: { "Content-Type": "application/json" } });
      const token = res.data?.token;
      if (token) {
        setAuthToken(token);
        onAuth?.();
        navigate("/");
      } else {
        navigate("/login");
      }
    } catch (err) {
      const msg = err?.response?.data?.message || err.message || "Registration failed";
      alert(msg);
      console.error("Register error:", err?.response?.data || err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-container">
      <h2>Create account</h2>
      <form className="register-form" onSubmit={onSubmit}>
        <input name="name" placeholder="Full name" value={form.name} onChange={onChange} required />
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={onChange} required />
        <input name="password" type="password" placeholder="Password" value={form.password} onChange={onChange} required />
        <button disabled={loading}>
          {loading ? "Creating..." : "Register"}
        </button>
      </form>
      <p className="register-footer">
        Already have an account? <a href="/login">Login</a>
      </p>
    </div>
  );
}
