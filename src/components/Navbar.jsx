import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.jsx";

const Navbar = ({ user, onLogout, searchTerm, setSearchTerm, onSearch }) => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(searchTerm);
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <Link to="/" className="navbar-logo">
          JOB BOARD
        </Link>

        <form className="navbar-search" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Search........"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            aria-label="Search jobs"
          />
          <button type="submit">Search</button>
        </form>

        <div className="navbar-links">
          {user ? (
            <>
              <Link to="/applications" className="navbar-link">
                My Applications
              </Link>
              <button className="logout-btn" onClick={onLogout}>
                Logout ({user.username})
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="navbar-link">
                Login
              </Link>
              <Link to="/register" className="navbar-link">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

