import React from 'react';
import { useSelector } from 'react-redux';
import '../Styles/totaltasks.css';

function TotalTasks() {
  const { totalTasks, taskStats } = useSelector((state) => state.tasks);

  return (
    <div className="total-tasks">
      <div className="header">
        <h4>Total Task <span className="task-count-header">{totalTasks}</span></h4> 
        <span className="ellipsis-icon">...</span>
      </div>
      <div className="stats">
        {taskStats.map((stat, index) => (
          <div key={index} className={`task-stat ${stat.color}`}>
            <span>{stat.count}</span> {stat.label}
          </div>
        ))}
      </div>
    </div>
  );
}

export default TotalTasks;