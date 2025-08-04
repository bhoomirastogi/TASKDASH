import React from 'react';
import Sidebar from './Components/Sidebar';
import Navbar from './Components/Navbar';
import TotalTasks from './Components/TotalTasks';
import RecentTasks from './Components/RecentTasks';
import HelpCenter from './Components/HelpCenter';


function App() {
  return (
    <div className="dashboard-layout">
      <div className="sidebar-wrapper">
        <Sidebar />
        <div className="help-center-container"> 
          <HelpCenter />
        </div>
      </div>
      <div className="main-content">
        <Navbar />
        <TotalTasks />
     
        <RecentTasks />
      </div>
    </div>
  );
}

export default App;