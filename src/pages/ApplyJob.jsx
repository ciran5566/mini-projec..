import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const ApplyJob = () => {
  const { jobId } = useParams();
  const [job, setJob] = useState(null);
  const [applicantName, setApplicantName] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const jobs = JSON.parse(localStorage.getItem('jobs')) || [];
    const found = jobs.find(j => j.id === parseInt(jobId));
    setJob(found || null);
  }, [jobId]);

  const handleApply = () => {
    if (!applicantName) {
      setMessage('Please enter your full name.');
      return;
    }
    const applications = JSON.parse(localStorage.getItem('applications')) || [];
    applications.push({ jobId: job.id, applicantName, appliedAt: new Date().toISOString() });
    localStorage.setItem('applications', JSON.stringify(applications));
    setMessage('Application submitted successfully!');
    setApplicantName('');
  };

  if (!job) return <p>Job not found. <Link to="/">Go back to jobs</Link></p>;

  return (
    <div className="apply-job">
      <h2>Apply for {job.title}</h2>
      <p><strong>Company:T C S</strong> {job.company}</p>
      <p><strong>Location:</strong> {job.location}</p>
      <p><strong>Experience:0 to 5</strong> {job.experience}</p>
      <p><strong>Salary:3 to 4.5 Lpa</strong> {job.salary}</p>

      <input
        type="text"
        placeholder="Enter your full name"
        value={applicantName}
        onChange={e => setApplicantName(e.target.value)}
      />
      <button onClick={handleApply}>Submit Application</button>
      {message && <p>{message}</p>}

      <Link to="/">Back to Job Listings</Link>
    </div>
  );
};

export default ApplyJob;
