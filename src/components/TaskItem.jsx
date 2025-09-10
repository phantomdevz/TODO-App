// components/TaskItem.js
import React from 'react';
import { motion } from 'framer-motion';
import { Trash2, GripVertical, Timer, CheckCircle2 } from 'lucide-react';

const TaskItem = ({ task, onToggle, onDelete, onFocusMode, darkMode }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      whileHover={{ y: -2 }}
      className={`p-6 rounded-2xl shadow-lg transition-all duration-300 ${
        darkMode
          ? 'bg-gray-800 border border-gray-700'
          : 'bg-white border border-gray-100'
      } hover:shadow-xl`}
    >
      <div className="flex items-center gap-4">
        <GripVertical className={`${darkMode ? 'text-gray-500' : 'text-gray-400'} cursor-grab`} size={20} />
        
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => onToggle(task.id)}
          className={`w-6 h-6 rounded-full border-2 transition-all ${
            task.completed
              ? 'bg-green-500 border-green-500'
              : darkMode
              ? 'border-gray-600 hover:border-green-500'
              : 'border-gray-300 hover:border-green-500'
          }`}
        >
          {task.completed && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="w-full h-full flex items-center justify-center"
            >
              <CheckCircle2 size={16} className="text-white" />
            </motion.div>
          )}
        </motion.button>

        <span
          className={`flex-1 transition-all ${
            task.completed
              ? `line-through ${darkMode ? 'text-gray-500' : 'text-gray-400'}`
              : darkMode
              ? 'text-white'
              : 'text-gray-900'
          } font-medium`}
        >
          {task.text}
        </span>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onFocusMode(task)}
          className="px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-xl shadow-md hover:shadow-lg transition-all flex items-center gap-2"
        >
          <Timer size={16} />
          Focus
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onDelete(task.id)}
          className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all"
        >
          <Trash2 size={18} />
        </motion.button>
      </div>
    </motion.div>
  );
};

export default TaskItem;