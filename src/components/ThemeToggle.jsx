// components/ThemeToggle.js
import React from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';

const ThemeToggle = ({ darkMode, setDarkMode }) => {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => setDarkMode(!darkMode)}
      className={`p-3 rounded-full transition-all duration-300 ${
        darkMode 
          ? 'bg-yellow-400 text-gray-900 shadow-yellow-400/25' 
          : 'bg-indigo-600 text-white shadow-indigo-600/25'
      } shadow-lg`}
    >
      {darkMode ? <Sun size={20} /> : <Moon size={20} />}
    </motion.button>
  );
};

export default ThemeToggle;