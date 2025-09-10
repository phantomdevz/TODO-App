// App.js - Main Application Component
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Timer } from 'lucide-react';
import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';
import FocusMode from './components/FocusMode';
import ThemeToggle from './components/ThemeToggle';
import Confetti from './components/Confetti';

const App = () => {
  const [tasks, setTasks] = useState(() => {
    try {
      const savedTasks = localStorage.getItem('tasks');
      console.log('Initial load:', savedTasks);
      if (savedTasks) {
        return JSON.parse(savedTasks);
      }
      return [];
    } catch (error) {
      console.error('Error loading from localStorage:', error);
      return [];
    }
  });
  const [darkMode, setDarkMode] = useState(() => {
    const saved = JSON.parse(localStorage.getItem('darkMode'));
    return saved !== null ? saved : false;
  });
  const [focusTask, setFocusTask] = useState(null);
  const [showFocusMode, setShowFocusMode] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  // Save tasks to localStorage whenever tasks change
  useEffect(() => {
    try {
      console.log('Saving tasks:', tasks);
      localStorage.setItem('tasks', JSON.stringify(tasks));
      // Verify it was saved
      const saved = localStorage.getItem('tasks');
      console.log('Verified save:', saved);
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  }, [tasks]);

  // Save dark mode preference
  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  // Check for all tasks completed
  useEffect(() => {
    if (tasks.length > 0 && tasks.every(task => task.completed)) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    }
  }, [tasks]);

  const addTask = (text) => {
    const newTask = {
      id: Date.now(),
      text,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTasks(prev => [newTask, ...prev]);
  };

  const toggleTask = (id) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  const openFocusMode = (task) => {
    setFocusTask(task);
    setShowFocusMode(true);
  };

  const closeFocusMode = () => {
    setShowFocusMode(false);
    setFocusTask(null);
  };

  const completedTasks = tasks.filter(task => task.completed).length;

  return (
    <div className={`min-h-screen transition-all duration-500 ${
      darkMode
        ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-indigo-900'
        : 'bg-gradient-to-br from-blue-50 via-white to-indigo-50'
    }`}>
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-between items-center mb-12"
        >
          <div>
            <h1 className={`text-4xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} mb-2`}>
              Focus & Flow
            </h1>
            <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Stay productive with focused work sessions
            </p>
            {tasks.length > 0 && (
              <div className={`mt-2 text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                {completedTasks} of {tasks.length} tasks completed
              </div>
            )}
          </div>
          <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
        </motion.div>

        {/* Task Input */}
        <TaskInput onAddTask={addTask} darkMode={darkMode} />

        {/* Task List */}
        {tasks.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={`text-center py-16 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}
          >
            <Timer size={64} className="mx-auto mb-4 opacity-50" />
            <h3 className="text-xl font-medium mb-2">No tasks yet</h3>
            <p>Add your first task to get started with focused work!</p>
          </motion.div>
        ) : (
          <TaskList
            tasks={tasks}
            onToggle={toggleTask}
            onDelete={deleteTask}
            onFocusMode={openFocusMode}
            darkMode={darkMode}
          />
        )}

        {/* Focus Mode Modal */}
        <FocusMode
          task={focusTask}
          isOpen={showFocusMode}
          onClose={closeFocusMode}
          darkMode={darkMode}
        />

        {/* Confetti */}
        <Confetti show={showConfetti} />
      </div>
    </div>
  );
};

export default App;