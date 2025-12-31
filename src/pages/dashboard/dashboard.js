import React from 'react';
import '../../assets/styles/dashboard/dashboard.css';

const Dashboard = () => {
  return (
    <>
      <h4>Dashboard</h4>

      <div className="dashboard-cards">
        <div className="card">Employees</div>
        <div className="card">Attendance</div>
        <div className="card">Leave</div>
        <div className="card">Training</div>
      </div>
    </>
  );
};

export default Dashboard;
