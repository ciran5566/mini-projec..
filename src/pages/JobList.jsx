import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const JobList = ({ searchTerm, filterLocation, setFilterLocation, filterExperience, setFilterExperience }) => {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    let storedJobs = JSON.parse(localStorage.getItem("jobs"));
    if (!storedJobs) {
      storedJobs = [
        { id: 1, title: "Frontend Developer", company: "ABC Corp", location: "Mumbai", experience: "2-4 years", salary: "5-7 LPA" },
        { id: 2, title: "Backend Engineer", company: "XYZ Ltd", location: "Bangalore", experience: "3-5 years", salary: "8-10 LPA" },
        { id: 3, title: "Fullstack Developer", company: "TechSoft", location: "Pune", experience: "1-3 years", salary: "4-6 LPA" },
        { id: 4, title: "Data Scientist", company: "DataWorks", location: "Mumbai", experience: "4-6 years", salary: "10-12 LPA" },
      ];
      localStorage.setItem("jobs", JSON.stringify(storedJobs));
    }
    setJobs(storedJobs);
  }, []);

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      searchTerm === "" ||
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesLocation = filterLocation === "" || filterLocation === "All" || job.location === filterLocation;

    const matchesExperience = filterExperience === "" || filterExperience === "All" || job.experience === filterExperience;

    return matchesSearch && matchesLocation && matchesExperience;
  });

  const locations = [...new Set(jobs.map((job) => job.location))];
  const experiences = [...new Set(jobs.map((job) => job.experience))];

  return (
    <div className="filters" style={{ display: "flex", gap: "1rem" }}>
      <aside style={{ minWidth: "220px", padding: "2rem", backgroundColor: "#b5b0b0ff", borderRadius: "8px" }}>
        <h3>Filters</h3>
        <label>
          Location:
          <select value={filterLocation} onChange={(e) => setFilterLocation(e.target.value)} style={{ width: "100%", margin: "0.5rem 0" }}>
            <option value="All">All</option>
            {locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </label>

        <label>
          Experience:
          <select value={filterExperience} onChange={(e) => setFilterExperience(e.target.value)} style={{ width: "100%", margin: "0.5rem 0" }}>
            <option value="All">All</option>
            {experiences.map((exp) => (
              <option key={exp} value={exp}>
                {exp}
              </option>
            ))}
          </select>
        </label>
      </aside>

      <section style={{ flexGrow: 1 }}>
        {filteredJobs.length === 0 ? (
          <p>No jobs found matching your criteria.</p>
        ) : (
          filteredJobs.map((job) => (
            <div
              key={job.id}
              style={{ background: "#fff", border: "1px solid #ddd", padding: "1rem", borderRadius: "6px", marginBottom: "1rem" }}
            >
              <h3>
                <Link to={`/apply/${job.id}`} style={{ textDecoration: "none", color: "#e90909ff" }}>
                  {job.title}
                </Link>
              </h3>
              <p>
                <strong>{job.company}</strong>
              </p>
              <p></p>
              <p>Experience:0 to 5yrs {job.experience}</p>
              <p>Salary:2.5 to 5 LPA {job.salary}</p>
              <Link
                to={`/apply/${job.id}`}
                style={{
                  display: "inline-block",
                  marginTop: "0.5rem",
                  padding: "0.4rem 1rem",
                  backgroundColor: "#2fd00fff",
                  color: "#0a0909ff",
                  borderRadius: "4px",
                  textDecoration: "none",
                  fontWeight: "bold",
                }}
              >
                Apply
              </Link>
            </div>
          ))
        )}
      </section>
    </div>
  );
};

export default JobList;
