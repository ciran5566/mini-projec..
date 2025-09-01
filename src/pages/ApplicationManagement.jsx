import React, { useState, useEffect } from 'react';

const ApplicationManagement = () => {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    const apps = JSON.parse(localStorage.getItem('applications')) || [];
    setApplications(apps);
  }, []);

  return (
    <div>
      <h2>Your Applications</h2>
      {applications.length === 0 ? (
        <p>No applications yet.</p>
      ) : (
        <table className="application-table">
          <thead>
            <tr>
              <th>Job ID</th>
              <th>Applicant Name</th>
              <th>Applied On</th>
            </tr>
          </thead>
          <tbody>
            {applications.map((app, idx) => (
              <tr key={idx}>
                <td>{app.jobId}</td>
                <td>{app.applicantName}</td>
                <td>{new Date(app.appliedAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ApplicationManagement;
