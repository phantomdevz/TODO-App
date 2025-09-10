// components/FocusMode.js
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, RotateCcw, Timer, CheckCircle2 } from 'lucide-react';

const FocusMode = ({ task, isOpen, onClose, darkMode }) => {
  const [timeLeft, setTimeLeft] = useState(25 * 60); // default: 25 minutes
  const [isRunning, setIsRunning] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [customMinutes, setCustomMinutes] = useState(''); // custom timer input
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setIsRunning(false);
            setIsComplete(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [isRunning, timeLeft]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStart = () => setIsRunning(true);
  const handlePause = () => setIsRunning(false);
  const handleReset = () => {
    setIsRunning(false);
    setIsComplete(false);
    setTimeLeft(25 * 60);
  };

  const setQuickTime = (minutes) => {
    setTimeLeft(minutes * 60);
    setIsRunning(false);
    setIsComplete(false);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className={`w-full max-w-md p-8 rounded-3xl shadow-2xl backdrop-blur-xl ${
            darkMode
              ? 'bg-gray-900/90 border border-gray-700/50'
              : 'bg-white/90 border border-white/50'
          }`}
        >
          <div className="text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="mb-6"
            >
              <Timer
                size={48}
                className={`mx-auto ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`}
              />
            </motion.div>

            <h2 className={`text-2xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Focus Mode
            </h2>
            <p className={`mb-8 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              {task?.text}
            </p>

            {isComplete ? (
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="mb-8">
                <CheckCircle2 size={64} className="mx-auto text-green-500 mb-4" />
                <h3 className="text-3xl font-bold text-green-500 mb-2">Time's Up! ✅</h3>
                <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Great job focusing! Take a break.
                </p>
              </motion.div>
            ) : (
              <div className="mb-8">
                <motion.div
                  key={timeLeft}
                  initial={{ scale: 1.1 }}
                  animate={{ scale: 1 }}
                  className={`text-6xl font-mono font-bold mb-6 ${
                    timeLeft < 60 ? 'text-red-500' : darkMode ? 'text-white' : 'text-gray-900'
                  }`}
                >
                  {formatTime(timeLeft)}
                </motion.div>

                {/* Custom Timer Input */}
                <div className="flex flex-col items-center gap-3 mb-6">
                  <div className="flex gap-2">
                    <input
                      type="number"
                      min="1"
                      placeholder="Minutes"
                      value={customMinutes}
                      onChange={(e) => setCustomMinutes(e.target.value)}
                      className={`w-24 px-3 py-2 rounded-xl border outline-none text-center ${
                        darkMode
                          ? 'bg-gray-800 border-gray-600 text-white'
                          : 'bg-white border-gray-300 text-gray-900'
                      }`}
                    />
                    <button
                      onClick={() => {
                        if (customMinutes > 0) {
                          setQuickTime(customMinutes);
                          setCustomMinutes('');
                        }
                      }}
                      className={`px-4 py-2 rounded-xl transition-all ${
                        darkMode
                          ? 'bg-indigo-600 hover:bg-indigo-500 text-white'
                          : 'bg-indigo-500 hover:bg-indigo-400 text-white'
                      }`}
                    >
                      Set
                    </button>
                  </div>

                  {/* Quick Time Buttons */}
                  <div className="flex justify-center gap-3">
                    <button
                      onClick={() => setQuickTime(25)}
                      className={`px-4 py-2 rounded-xl transition-all ${
                        darkMode
                          ? 'bg-gray-700 hover:bg-gray-600 text-white'
                          : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
                      }`}
                    >
                      25m
                    </button>
                    <button
                      onClick={() => setQuickTime(50)}
                      className={`px-4 py-2 rounded-xl transition-all ${
                        darkMode
                          ? 'bg-gray-700 hover:bg-gray-600 text-white'
                          : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
                      }`}
                    >
                      50m
                    </button>
                    <button
                      onClick={() => setQuickTime(10)}
                      className={`px-4 py-2 rounded-xl transition-all ${
                        darkMode
                          ? 'bg-gray-700 hover:bg-gray-600 text-white'
                          : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
                      }`}
                    >
                      10m
                    </button>
                  </div>
                </div>

                {/* Controls */}
                <div className="flex justify-center gap-3">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={isRunning ? handlePause : handleStart}
                    className={`p-4 rounded-full shadow-lg transition-all ${
                      isRunning ? 'bg-red-500 hover:bg-red-600' : 'bg-green-500 hover:bg-green-600'
                    } text-white`}
                  >
                    {isRunning ? <Pause size={24} /> : <Play size={24} />}
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleReset}
                    className={`p-4 rounded-full shadow-lg transition-all ${
                      darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-300 hover:bg-gray-400'
                    } text-white`}
                  >
                    <RotateCcw size={24} />
                  </motion.button>
                </div>
              </div>
            )}

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onClose}
              className={`w-full py-3 rounded-xl transition-all ${
                darkMode
                  ? 'bg-gray-700 hover:bg-gray-600 text-white'
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
              }`}
            >
              Close
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default FocusMode;
