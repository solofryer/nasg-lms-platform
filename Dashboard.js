import React from 'react';
import { motion } from 'framer-motion';
import { LayoutDashboard, BookOpen, Trophy, Clock, Zap } from 'lucide-react';

const Dashboard = () => {
  const stats = [
    { label: 'Kozi Unazosoma', value: '3', icon: <BookOpen className="text-blue-600" />, bg: 'bg-blue-50' },
    { label: 'Saa Ulizotumia', value: '12h', icon: <Clock className="text-orange-600" />, bg: 'bg-orange-50' },
    { label: 'Vyeti Ulivyopata', value: '1', icon: <Trophy className="text-yellow-600" />, bg: 'bg-yellow-50' },
    { label: 'Points (XP)', value: '1,250', icon: <Zap className="text-purple-600" />, bg: 'bg-purple-50' },
  ];

  const myCourses = [
    { title: 'Fullstack Web Dev', progress: 75, lastSeen: 'Leo' },
    { title: 'Python for Data Science', progress: 30, lastSeen: 'Jana' },
  ];

  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 italic">Habari, NasG! 👋</h1>
          <p className="text-slate-500 font-medium">Karibu tena. Endelea ulipoishia ili utimize malengo yako.</p>
        </div>
        <div className="bg-slate-900 text-white px-6 py-3 rounded-2xl flex items-center gap-3 shadow-xl">
          <LayoutDashboard size={20} />
          <span className="font-bold text-sm">Student Mode</span>
        </div>
      </div>

      {/* 1. STATS GRID */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {stats.map((stat, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 hover:shadow-md transition"
          >
            <div className={`w-12 h-12 ${stat.bg} rounded-2xl flex items-center justify-center mb-4`}>
              {stat.icon}
            </div>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">{stat.label}</p>
            <h3 className="text-2xl font-black text-slate-800">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      {/* 2. PROGRESS SECTION */}
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-xl font-black text-slate-800 flex items-center gap-2">
            <BookOpen size={24} className="text-blue-600"/> Kozi Zinazoendelea
          </h2>
          {myCourses.map((course, index) => (
            <div key={index} className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-slate-100 space-y-4">
              <div className="flex justify-between items-center">
                <h4 className="font-bold text-slate-800">{course.title}</h4>
                <span className="text-xs font-bold text-slate-400">Mara ya mwisho: {course.lastSeen}</span>
              </div>
              <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${course.progress}%` }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className="h-full bg-blue-600 rounded-full"
                />
              </div>
              <div className="flex justify-between text-xs font-black italic">
                <span className="text-blue-600">{course.progress}% Imekamilika</span>
                <button className="text-slate-900 underline hover:text-blue-600">Endelea Kusoma</button>
              </div>
            </div>
          ))}
        </div>

        {/* 3. SIDE NOTIFICATION / NEWS */}
        <div className="bg-slate-900 rounded-[3rem] p-8 text-white relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-2xl font-black mb-4 tracking-tighter italic">News & Updates</h3>
            <div className="space-y-6">
              <div className="border-l-2 border-blue-500 pl-4 py-1">
                <p className="text-xs text-blue-400 font-bold uppercase">Februari 2026</p>
                <p className="text-sm font-medium">Kozi mpya ya AI Engineering imeongezwa!</p>
              </div>
              <div className="border-l-2 border-slate-700 pl-4 py-1">
                <p className="text-xs text-slate-500 font-bold uppercase">Maboresho</p>
                <p className="text-sm font-medium">System sasa ni 2x faster kwenye simu.</p>
              </div>
            </div>
            <button className="mt-10 w-full bg-blue-600 py-4 rounded-2xl font-black hover:bg-white hover:text-blue-600 transition duration-300">
              Tazama Zote
            </button>
          </div>
          {/* Background Decorative Element */}
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-blue-600/20 rounded-full blur-3xl"></div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
