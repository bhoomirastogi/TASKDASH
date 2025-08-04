import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  totalTasks: 34,
  taskStats: [
    { count: 3, label: 'Closed', color: 'red' },
    { count: 3, label: 'Closed', color: 'orange' },
    { count: 3, label: 'Closed', color: 'blue' },
    { count: 6, label: 'Closed', color: 'gray' },
    { count: 20, label: 'Closed', color: 'teal' }
  ],
  recentTasks: [
    { id: '#2155346', title: 'Create UI design', project: 'Ux research', dueDate: '11-30-2024', priority: 'High', progress: 90, color: 'pink', comments: 12, files: 0 },
    { id: '#2155346', title: 'Create UI design', project: 'Ux research', dueDate: '11-30-2024', priority: 'Medium', progress: 90, color: 'yellow', comments: 12, files: 0 },
    { id: '#2155346', title: 'Create UI design', project: 'Ux research', dueDate: '11-30-2024', priority: 'Low', progress: 90, color: 'blue', comments: 12, files: 0 },
    { id: '#2155346', title: 'Create UI design', project: 'Ux research', dueDate: '11-30-2024', priority: 'High', progress: 90, color: 'black', comments: 12, files: 0 },
    { id: '#2155346', title: 'Create UI design', project: 'Ux research', dueDate: '11-30-2024', priority: 'Medium', progress: 90, color: 'purple', comments: 12, files: 0 },
    { id: '#2155346', title: 'Create UI design', project: 'Ux research', dueDate: '11-30-2024', priority: 'Low', progress: 90, color: 'blue', comments: 12, files: 0 },
  ]
};

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
   
  }
});

export default tasksSlice.reducer;