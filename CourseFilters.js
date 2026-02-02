import React from 'react';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';

const CourseFilters = ({ setSearchTerm, setFilterLevel }) => {
  return (
    <div className="flex flex-col md:flex-row gap-4 mb-10 items-center justify-between bg-white p-4 rounded-[2rem] shadow-sm border border-slate-100">
      
      {/* Search Bar */}
      <div className="relative w-full md:w-96">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
        <input 
          type="text" 
          placeholder="Tafuta kozi (mf: Python, Web...)"
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all font-medium"
        />
      </div>

      {/* Filter Chips */}
      <div className="flex items-center gap-3 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
        <div className="flex items-center gap-2 text-slate-500 mr-2 border-r pr-4 hidden lg:flex">
          <Filter size={18} />
          <span className="text-sm font-bold uppercase tracking-wider">Level:</span>
        </div>
        
        {['All', 'Beginner', 'Intermediate', 'Expert'].map((level) => (
          <button
            key={level}
            onClick={() => setFilterLevel(level)}
            className="px-6 py-2.5 rounded-xl text-sm font-bold transition-all bg-slate-50 text-slate-600 hover:bg-blue-600 hover:text-white whitespace-nowrap"
          >
            {level}
          </button>
        ))}
        
        <button className="p-3 bg-slate-900 text-white rounded-xl hover:rotate-12 transition-transform">
          <SlidersHorizontal size={20} />
        </button>
      </div>
    </div>
  );
};

export default CourseFilters;
