import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

export default function Navbar({ isLoggedIn, onLogout }) {
  const { pathname } = useLocation();

  return (
    <nav className="navbar">
      <Link to="/" className="logo">📒 My Notes</Link>

      <div className="links">
        <Link to="/" className={pathname === "/" ? "active" : ""}>Home</Link>
        {!isLoggedIn && <Link to="/login" className={pathname === "/login" ? "active" : ""}>Login</Link>}
        {!isLoggedIn && <Link to="/register" className={pathname === "/register" ? "active" : ""}>Register</Link>}
        {isLoggedIn && (
          <button className="logout-btn" onClick={onLogout}>
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}
