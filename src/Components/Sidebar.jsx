import React from 'react';
import '../Styles/sidebar.css';
import { LayoutDashboard, ListTodo, Briefcase, Settings } from 'lucide-react';

function Sidebar() {
  return (
    <div className="sidebar">
      <div>
        <h2 style={{ paddingLeft: '20px' }}>Task Dashboard</h2>
        <ul className="sidebar-content">
          <li className="sidebar-item"><LayoutDashboard /> Dashboard</li>
          <li className="sidebar-item"><ListTodo /> Tasks</li>
          <li className="sidebar-item"><Briefcase /> Projects</li>
          <li className="sidebar-item"><Settings /> Settings</li>
        </ul>
      </div>
    </div>
  );
}

export default Sidebar;