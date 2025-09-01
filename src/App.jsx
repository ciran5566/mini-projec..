import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Register from "./pages/Register";
import Login from "./pages/Login";
import JobList from "./pages/JobList";
import ApplyJob from "./pages/ApplyJob";
import ApplicationManagement from "./pages/ApplicationManagement";

function App() {
  
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("loggedInUser")) || null);

  const [searchTerm, setSearchTerm] = useState("");
  const [filterLocation, setFilterLocation] = useState("All");
  const [filterExperience, setFilterExperience] = useState("All");

  useEffect(() => {
    if (user) localStorage.setItem("loggedInUser", JSON.stringify(user));
    else localStorage.removeItem("loggedInUser");
  }, [user]);

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("loggedInUser");
  };

  return (
    <Router>
      {}
      <Navbar
        user={user}
        onLogout={handleLogout}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        onSearch={() => {}}
      />

      <div className="container" style={{ marginTop: "64px" }}>
        <Routes>
          {}
          <Route
            path="/"
            element={
              <JobList
                searchTerm={searchTerm}
                filterLocation={filterLocation}
                setFilterLocation={setFilterLocation}
                filterExperience={filterExperience}
                setFilterExperience={setFilterExperience}
              />
            }
          />

          {}
          <Route path="/register" element={user ? <Navigate to="/" /> : <Register />} />

          {}
          <Route path="/login" element={user ? <Navigate to="/" /> : <Login onLogin={setUser} />} />

          {}
          <Route path="/apply/:jobId" element={user ? <ApplyJob /> : <Navigate to="/login" />} />

          {}
          <Route path="/applications" element={user ? <ApplicationManagement /> : <Navigate to="/login" />} />

          {}
          <Route path="*" element={<h2>404 - Page Not Found</h2>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

