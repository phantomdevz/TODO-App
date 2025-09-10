// components/Confetti.js
import React from 'react';
import { motion } from 'framer-motion';

const Confetti = ({ show }) => {
  if (!show) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-40">
      {[...Array(50)].map((_, i) => (
        <motion.div
          key={i}
          initial={{
            opacity: 1,
            y: -100,
            x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1200),
            rotate: 0,
          }}
          animate={{
            opacity: 0,
            y: (typeof window !== 'undefined' ? window.innerHeight : 800) + 100,
            rotate: 360,
          }}
          transition={{
            duration: 3,
            delay: Math.random() * 2,
            ease: "easeOut",
          }}
          className={`absolute w-3 h-3 ${
            ['bg-red-500', 'bg-blue-500', 'bg-green-500', 'bg-yellow-500', 'bg-purple-500', 'bg-pink-500'][i % 6]
          } rounded-full`}
          style={{
            left: Math.random() * 100 + '%',
          }}
        />
      ))}
    </div>
  );
};

export default Confetti;