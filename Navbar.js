import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Home, Mail, User } from 'lucide-react';

const Navbar = ({ setPage, activePage }) => {
  const menus = [
    { id: 'home', label: 'Nyumbani', icon: <Home size={18} /> },
    { id: 'courses', label: 'Kozi Zote', icon: <BookOpen size={18} /> },
    { id: 'contact', label: 'Wasiliana', icon: <Mail size={18} /> },
  ];

  return (
    <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-slate-100 z-50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <motion.div 
          initial={{ x: -20, opacity: 0 }} 
          animate={{ x: 0, opacity: 1 }}
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => setPage('home')}
        >
          <div className="bg-blue-600 p-2 rounded-lg text-white font-bold text-xl">N</div>
          <span className="text-2xl font-black text-slate-800 tracking-tighter">NASG<span className="text-blue-600">.IT</span></span>
        </motion.div>

        <div className="hidden md:flex items-center gap-8">
          {menus.map((menu) => (
            <button
              key={menu.id}
              onClick={() => setPage(menu.id)}
              className={`flex items-center gap-2 font-semibold transition-colors ${
                activePage === menu.id ? 'text-blue-600' : 'text-slate-500 hover:text-blue-500'
              }`}
            >
              {menu.icon}
              {menu.label}
            </button>
          ))}
          <button className="bg-slate-900 text-white px-6 py-2.5 rounded-full font-bold hover:bg-blue-600 transition-all flex items-center gap-2 shadow-lg shadow-blue-100">
            <User size={18} /> Login
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
