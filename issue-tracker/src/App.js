
import React, { useState } from 'react';
import './App.css';

function App() {
  const [issues, setIssues] = useState([
    { id: 1, issue: 'Login Error', status: 'Open' },
    { id: 2, issue: 'Page Error', status: 'Closed' }
  ]);

  const [issueName, setIssueName] = useState('');
  const [status, setStatus] = useState('Open');

  const addIssue = () => {
    if (issueName.trim() === '') {
      alert('Please enter an issue');
      return;
    }

    const newIssue = {
      id: issues.length + 1,
      issue: issueName,
      status: status
    };

    setIssues([...issues, newIssue]);
    setIssueName('');
    setStatus('Open');
  };

  return (
    <div className="container">

      <div className="student-details">
        <p>Name: Narisetty Puneetha</p>
        <p>USN: 1BI24CS137</p>
      </div>

      <h1>Issue Tracker</h1>

      <h3>Issue Details</h3>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Issue</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {issues.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.issue}</td>
              <td>{item.status}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Add Issue</h3>

      <div className="form">

        <label>Issue</label>
        <input
          type="text"
          value={issueName}
          onChange={(e) => setIssueName(e.target.value)}
          placeholder="Enter issue"
        />

        <br /><br />

        <label>Status</label>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="Open">Open</option>
          <option value="Closed">Closed</option>
        </select>

        <br /><br />

        <button onClick={addIssue}>Add Issue</button>

      </div>

    </div>
  );
}

export default App;
