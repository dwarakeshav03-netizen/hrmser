import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import 'bootstrap-icons/font/bootstrap-icons.css';
import '../../../assets/styles/sidebar/sidebar.css';

// 👉 Get role from storage / redux
const userRole = localStorage.getItem('role'); 
// ADMIN | HR | EMPLOYEE

const sidebarItems = [
  {
    to: '/dashboard',
    label: 'Dashboard',
    icon: 'bi-speedometer2',
    roles: ['ADMIN', 'HR', 'EMPLOYEE'],
  },
  {
    to: '/employees',
    label: 'Employees',
    icon: 'bi-people',
    roles: ['ADMIN', 'HR'],
  },
  {
    to: '/departments',
    label: 'Departments',
    icon: 'bi-diagram-3',
    roles: ['ADMIN', 'HR'],
  },
  {
    to: '/designations',
    label: 'Designations',
    icon: 'bi-award',
    roles: ['ADMIN', 'HR'],
  },
  {
    to: '/attendance',
    label: 'Attendance',
    icon: 'bi-calendar-check',
    roles: ['ADMIN', 'HR', 'EMPLOYEE'],
  },
  {
    to: '/leaves',
    label: 'Leave Management',
    icon: 'bi-calendar-x',
    roles: ['ADMIN', 'HR', 'EMPLOYEE'],
  },
  {
    to: '/shifts',
    label: 'Shifts & Roster',
    icon: 'bi-clock',
    roles: ['ADMIN', 'HR'],
  },
  {
    to: '/performance',
    label: 'Performance',
    icon: 'bi-bar-chart',
    roles: ['ADMIN', 'HR'],
  },
  {
    to: '/skills',
    label: 'Skills',
    icon: 'bi-lightning',
    roles: ['ADMIN', 'HR', 'EMPLOYEE'],
  },
  {
    to: '/trainings',
    label: 'Trainings',
    icon: 'bi-mortarboard',
    roles: ['ADMIN', 'HR', 'EMPLOYEE'],
  },
  {
    to: '/profile',
    label: 'My Profile',
    icon: 'bi-person-circle',
    roles: ['EMPLOYEE'],
  },
];

const Sidebar = () => {
  const location = useLocation();
 
  const handleLogout = () => {
    localStorage.clear();
    window.location.href = '/login';
  };  

  return (
    <div className="main-sidebar">
      <div className="sidebar-menu">

        {sidebarItems
          .filter(item => item.roles.includes(userRole))
          .map(item => (
            <Link
              key={item.to}
              to={item.to}
              className={`sidebar-item ${
                location.pathname.startsWith(item.to) ? 'active' : ''
              }`}
            >
              <i className={`bi ${item.icon} sidebar-icon`} />
              <span className="sidebar-label">{item.label}</span>
            </Link>
          ))}

      </div>

      <div className="sidebar-footer">
        <button className="sidebar-item logout-btn" onClick={handleLogout}>
          <i className="bi bi-box-arrow-right sidebar-icon" />
          <span className="sidebar-label">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
