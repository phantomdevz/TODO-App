// components/TaskList.js
import React from 'react';
import { AnimatePresence } from 'framer-motion';
import TaskItem from './TaskItem';

const TaskList = ({ tasks, onToggle, onDelete, onFocusMode, darkMode }) => {
  return (
    <div className="space-y-4">
      <AnimatePresence>
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggle={onToggle}
            onDelete={onDelete}
            onFocusMode={onFocusMode}
            darkMode={darkMode}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};

export default TaskList;