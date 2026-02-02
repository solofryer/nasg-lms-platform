import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Clock, Star, ArrowLeft, BookOpen, Video, FileText } from 'lucide-react';

const CoursesPage = () => {
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');

  const courses = [
    {
      id: 1,
      title: "Fullstack Web Development",
      instructor: "NasG",
      duration: "40 Hrs",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=600",
      description: "Jifunze kutengeneza website kuanzia mwanzo (Frontend) mpaka mwisho (Backend)."
    },
    {
      id: 2,
      title: "Python for Data Science",
      instructor: "NasG",
      duration: "35 Hrs",
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&q=80&w=600",
      description: "Chambua data na utengeneze mifumo ya AI kwa kutumia lugha pendwa ya Python."
    }
  ];

  if (selectedCourse) {
    // HII NDIO "PAGE NDANI YA PAGE" LOGIC
    return (
      <div className="pt-24 px-6 max-w-7xl mx-auto min-h-screen">
        <button 
          onClick={() => setSelectedCourse(null)}
          className="flex items-center gap-2 text-blue-600 font-bold mb-6 hover:gap-3 transition-all"
        >
          <ArrowLeft size={20} /> Rudi Kwenye Kozi
        </button>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Sidebar ya Masomo (Sub-navigation) */}
          <div className="lg:col-span-1 space-y-4">
            <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-100">
              <h3 className="font-bold text-xl mb-4 italic text-slate-800 tracking-tight">Mada za Kozi</h3>
              <div className="space-y-2">
                {['overview', 'curriculum', 'resources'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`w-full text-left p-4 rounded-2xl font-semibold capitalize transition-all ${
                      activeTab === tab ? 'bg-blue-600 text-white shadow-lg' : 'hover:bg-slate-50 text-slate-500'
                    }`}
                  >
                    {tab === 'overview' && <div className="flex items-center gap-3"><BookOpen size={18}/> Overview</div>}
                    {tab === 'curriculum' && <div className="flex items-center gap-3"><Video size={18}/> Curriculum</div>}
                    {tab === 'resources' && <div className="flex items-center gap-3"><FileText size={18}/> Materials</div>}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Sehemu ya Content inayobadilika (Sub-pages) */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-white p-8 rounded-3xl shadow-xl min-h-[400px]"
              >
                {activeTab === 'overview' && (
                  <div>
                    <h2 className="text-3xl font-black mb-4">{selectedCourse.title}</h2>
                    <p className="text-slate-600 text-lg leading-relaxed">{selectedCourse.description}</p>
                    <div className="mt-8 grid grid-cols-2 gap-4">
                      <div className="p-4 bg-blue-50 rounded-2xl text-blue-700 font-bold text-center">Certificate Included</div>
                      <div className="p-4 bg-green-50 rounded-2xl text-green-700 font-bold text-center">Lifetime Access</div>
                    </div>
                  </div>
                )}
                {activeTab === 'curriculum' && (
                  <div className="space-y-4">
                    <h2 className="text-2xl font-bold mb-6 italic">Masomo ya Video</h2>
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="flex items-center justify-between p-4 border rounded-2xl hover:bg-slate-50 transition cursor-pointer group">
                        <div className="flex items-center gap-4">
                          <div className="bg-slate-100 p-2 rounded-lg group-hover:bg-blue-100 group-hover:text-blue-600"><Play size={16}/></div>
                          <span className="font-medium text-slate-700">Somo la {i}: Utangulizi na Mazingira</span>
                        </div>
                        <span className="text-sm text-slate-400">12:45</span>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 px-6 max-w-7xl mx-auto pb-20">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">Maktaba ya Kozi</h1>
        <p className="text-slate-500 max-w-2xl mx-auto">Chagua utaalamu unaotaka na uanze safari yako leo na wakufunzi waliobobea.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {courses.map((course) => (
          <motion.div 
            key={course.id}
            whileHover={{ y: -10 }}
            className="bg-white rounded-[2rem] overflow-hidden shadow-xl border border-slate-100 group"
          >
            <div className="h-52 overflow-hidden relative">
              <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-blue-600">BEST SELLER</div>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-2 mb-3 text-yellow-500 font-bold text-sm">
                <Star size={16} fill="currentColor" /> {course.rating} (Review 100+)
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition">{course.title}</h3>
              <div className="flex items-center gap-4 text-slate-400 text-sm mb-6">
                <div className="flex items-center gap-1"><Clock size={14}/> {course.duration}</div>
                <div className="flex items-center gap-1"><BookOpen size={14}/> {course.instructor}</div>
              </div>
              <button 
                onClick={() => setSelectedCourse(course)}
                className="w-full bg-slate-100 text-slate-900 py-3 rounded-xl font-bold hover:bg-blue-600 hover:text-white transition"
              >
                Anza Somo
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default CoursesPage;
