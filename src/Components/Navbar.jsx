import React from 'react';
import '../Styles/Navbar.css';
import { Bell } from 'lucide-react';

function Navbar() {
  return (
    <div className="navbar">
      <div className="breadcrumb">
        <h2>Dashboard</h2>
        <span>Dashboard &gt;</span>
      </div>
      <div className="nav-icons">
        <Bell className="icon" />
        <div className="profile-pic">
          <img src="https://i.pravatar.cc/40" alt="Profile" />
        </div>
      </div>
    </div>
  );
}

export default Navbar;