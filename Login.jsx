import { useState } from "react";
import api, { setAuthToken } from "../api.js";
import { useNavigate } from "react-router-dom";
import "./Login.css";

export default function Login({ onAuth }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await api.post("/user/signIn", form, {
        headers: { "Content-Type": "application/json" },
      });

      const token = res.data?.token;
      if (token) {
        setAuthToken(token);
        onAuth?.();
        navigate("/");
      } else {
        alert("Login successful but token not returned from backend.");
      }
    } catch (err) {
      const msg = err?.response?.data?.message || err.message || "Login failed";
      alert(msg);
      console.error("Login error:", err?.response?.data || err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <h2>Welcome back</h2>
      <form className="login-form" onSubmit={onSubmit}>
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={onChange} required />
        <input name="password" type="password" placeholder="Password" value={form.password} onChange={onChange} required />
        <button disabled={loading}>
          {loading ? "Signing in..." : "Login"}
        </button>
      </form>
      <p className="login-footer">
        New here? <a href="/register">Create an account</a>
      </p>
    </div>
  );
}
