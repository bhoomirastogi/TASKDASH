import React, { useRef } from 'react';
import { useSelector } from 'react-redux';
import '../Styles/recenttasks.css';
import TaskCard from './TaskCard';
import { ChevronLeft, ChevronRight } from 'lucide-react';

function RecentTasks() {
  const scrollRef = useRef();
  const recentTasks = useSelector((state) => state.tasks.recentTasks);

  const scroll = (direction) => {
    if (scrollRef.current) {
      if (direction === 'left') {
        scrollRef.current.scrollLeft -= 250;
      } else {
        scrollRef.current.scrollLeft += 250;
      }
    }
  };

  return (
    <div className="recent-tasks">
      <div className="header">
        <h4>Recent tasks <span className="task-count">{recentTasks.length}</span></h4>
        <div className="scroll-buttons">
          <ChevronLeft onClick={() => scroll('left')} />
          <ChevronRight onClick={() => scroll('right')} />
        </div>
      </div>
      <div className="task-cards scrollbar-hide" ref={scrollRef}>
        {recentTasks.map((task, idx) => (
          <TaskCard key={idx} task={task} />
        ))}
      </div>
    </div>
  );
}

export default RecentTasks;