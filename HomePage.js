import React from 'react';
import { motion } from 'framer-motion';
import { PlayCircle, Rocket, ShieldCheck, Zap } from 'lucide-react';

const HomePage = ({ setPage }) => {
  return (
    <div className="pt-20">
      {/* 1. HERO SECTION */}
      <section className="relative px-6 py-20 bg-gradient-to-b from-blue-50 to-white overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 space-y-8"
          >
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-1.5 rounded-full text-sm font-bold">
              <Rocket size={16} /> Let's Code Your Future
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-slate-900 leading-tight">
              Kuwa Gwiji wa <span className="text-blue-600">IT & Programing</span> Leo.
            </h1>
            <p className="text-lg text-slate-600 max-w-lg leading-relaxed">
              Jifunze Software Development, Cyber Security, na Data Science kupitia kozi zilizopangwa kitaalamu kwa lugha rahisi ya Kiswahili na Kiingereza.
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => setPage('courses')}
                className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-blue-700 transition shadow-xl shadow-blue-200 flex items-center gap-2"
              >
                Anza Sasa <PlayCircle size={22} />
              </button>
              <button className="bg-white text-slate-900 border-2 border-slate-100 px-8 py-4 rounded-2xl font-bold text-lg hover:border-blue-200 transition">
                Tazama Demo
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1 }}
            className="flex-1 relative"
          >
            <div className="w-full aspect-square bg-blue-600 rounded-[3rem] overflow-hidden shadow-2xl relative z-10">
              {/* Hapa unaweza kuweka picha yako au Image ya Tech */}
              <img 
                src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800" 
                alt="Programming" 
                className="w-full h-full object-cover opacity-80"
              />
            </div>
            {/* Hizi ni Floating Cards zinazoongeza mvuto */}
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="absolute -top-6 -right-6 bg-white p-4 rounded-2xl shadow-xl z-20 flex items-center gap-3"
            >
              <div className="bg-green-100 p-2 rounded-lg text-green-600"><ShieldCheck /></div>
              <div className="text-sm font-bold">100% Certified</div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 2. STATS SECTION (Vipengele Muhimu) */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div className="p-8 rounded-3xl bg-slate-50 hover:bg-white hover:shadow-xl transition group">
            <div className="w-14 h-14 bg-blue-600 text-white rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:rotate-12 transition">
              <Zap />
            </div>
            <h3 className="text-xl font-bold mb-2 text-slate-800">Kasi & Ubora</h3>
            <p className="text-slate-500">Mitaala yetu imechujwa kulingana na mahitaji ya soko la ajira 2026.</p>
          </div>
          {/* Rudia muundo huu kwa Stat nyingine (Optional) */}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
