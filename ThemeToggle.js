import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';

const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(false);

  // Logic ya kubadilisha rangi kwenye "Document" nzima
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <motion.button
      whileTap={{ scale: 0.9, rotate: 15 }}
      onClick={() => setIsDark(!isDark)}
      className="fixed bottom-8 right-8 z-50 p-4 rounded-full shadow-2xl transition-all duration-500 bg-slate-900 dark:bg-yellow-400 text-white dark:text-slate-900 border-4 border-white dark:border-slate-800"
    >
      {isDark ? <Sun size={24} strokeWidth={3} /> : <Moon size={24} strokeWidth={3} />}
    </motion.button>
  );
};

export default ThemeToggle;
