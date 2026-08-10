// src/components/Navbar.jsx
import { Link, useNavigate } from "react-router-dom";
import { Clapperboard, User, LogOut, Plus } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        <Clapperboard size={26} strokeWidth={2.2} />
        STREAM<span>FLIX</span>
      </Link>

      <div className="navbar-links">
        <Link to="/">Home</Link>

        {user ? (
          <>
            <Link to="/my-collection">My Collection</Link>
            <Link to="/add-movie">
              <Plus size={14} style={{ verticalAlign: -2 }} /> Add Movie
            </Link>
            <span className="navbar-username">
              <User size={14} /> {user.name}
            </span>
            <button className="btn-nav-logout" onClick={handleLogout}>
              <LogOut size={14} /> Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup" className="btn-nav-signup">
              Sign Up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
