import React from 'react';
import '../Styles/taskcard.css';
import { Flag, MessageSquare, FileText } from 'lucide-react';

function TaskCard({ task }) {
  return (
    <div className={`task-card ${task.color}`}>
      <div className="task-header">
        <span>ID - {task.id}</span>
        <span className="menu-icon">⋮</span>
      </div>
      <h5>{task.title}</h5>
      <p>Project name - {task.project}</p>

      <div className="priority-due-date-row">
        <div className="priority">
          <Flag /> Priority
        </div>
        <span className="task-due-date">{task.dueDate}</span>
      </div>

      <div className="progress-section">
        <span>Progress</span>
        <div className="progress-bar-wrapper">
          <div className="progress-bar">
            <div className={`progress-fill ${task.color}`} style={{ width: `${task.progress}%` }}></div>
          </div>
          <span className="progress-percentage">{task.progress}%</span> 
        </div>
      </div>

      <div className="task-footer">
        <div className="avatars">
          <img src="https://i.pravatar.cc/20?img=1" alt="user" />
          <img src="https://i.pravatar.cc/20?img=2" alt="user" />
        </div>
        <div className="footer-info">
          <MessageSquare /> {task.comments} comments
        </div>
        <div className="footer-info">
          <FileText /> {task.files} files
        </div>
      </div>
    </div>
  );
}

export default TaskCard;