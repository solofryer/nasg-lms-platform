import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Import Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Import Pages
import HomePage from './pages/HomePage';
// (Kumbuka: Tutatengeneza CoursePage na ContactPage files punde!)

export default function App() {
  // State ya kujua tupo page gani
  const [currentPage, setCurrentPage] = useState('home');
  const [loading, setLoading] = useState(true);

  // Simulation ya Loading screen ya kisasa
  useEffect(() => {
    setTimeout(() => setLoading(false), 2000);
  }, []);

  if (loading) {
    return (
      <div className="h-screen bg-slate-900 flex items-center justify-center">
        <motion.div 
          animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. Navbar inakuwepo kila sehemu */}
      <Navbar setPage={setCurrentPage} activePage={currentPage} />

      {/* 2. Sehemu ya Maudhui (Content) yenye Transition Animation */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {currentPage === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <HomePage setPage={setCurrentPage} />
            </motion.div>
          )}

          {currentPage === 'courses' && (
            <motion.div
              key="courses"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="pt-32 px-6 max-w-7xl mx-auto text-center h-[60vh]"
            >
              <h2 className="text-4xl font-bold italic text-slate-300">
                [File la Kozi Linatengenezwa... Tunakuja!]
              </h2>
            </motion.div>
          )}

          {currentPage === 'contact' && (
            <motion.div
              key="contact"
              className="pt-32"
            >
              {/* Hapa tutaweka lile file la Contact tuliloongelea */}
              <div className="text-center text-2xl">Page ya Mawasiliano Inapakia...</div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* 3. Footer inatokea chini kila sehemu */}
      <Footer />
    </div>
  );
}
