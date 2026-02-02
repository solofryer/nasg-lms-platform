import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';

const ContactPage = () => {
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSent(true);
    setTimeout(() => setIsSent(false), 5000);
  };

  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-black text-slate-900 mb-4"
        >
          Tuzungumze <span className="text-blue-600">Teknolojia</span>
        </motion.h1>
        <p className="text-slate-500 max-w-xl mx-auto text-lg">
          Una swali, maoni, au unahitaji msaada wa kiufundi? Timu ya NasG ipo hapa kwa ajili yako.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-12">
        {/* 1. Contact Info Cards */}
        <div className="space-y-6">
          <div className="bg-white p-8 rounded-[2rem] shadow-xl border border-slate-50 flex items-start gap-5">
            <div className="bg-blue-100 p-4 rounded-2xl text-blue-600"><Mail size={24}/></div>
            <div>
              <h4 className="font-bold text-slate-800">Tuandikie Barua Pepe</h4>
              <p className="text-slate-500 text-sm">nasg@it-tz.com</p>
            </div>
          </div>

          <div className="bg-white p-8 rounded-[2rem] shadow-xl border border-slate-50 flex items-start gap-5">
            <div className="bg-green-100 p-4 rounded-2xl text-green-600"><Phone size={24}/></div>
            <div>
              <h4 className="font-bold text-slate-800">Tupigie Simu</h4>
              <p className="text-slate-500 text-sm">+255 7XX XXX XXX</p>
            </div>
          </div>

          <div className="bg-white p-8 rounded-[2rem] shadow-xl border border-slate-50 flex items-start gap-5">
            <div className="bg-orange-100 p-4 rounded-2xl text-orange-600"><MapPin size={24}/></div>
            <div>
              <h4 className="font-bold text-slate-800">Ofisi Zetu</h4>
              <p className="text-slate-500 text-sm">Dar es Salaam, Tanzania</p>
            </div>
          </div>
        </div>

        {/* 2. Contact Form */}
        <div className="lg:col-span-2">
          <motion.div 
            layout
            className="bg-white p-10 rounded-[2.5rem] shadow-2xl border border-slate-100 relative overflow-hidden"
          >
            {isSent ? (
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex flex-col items-center justify-center py-20 text-center"
              >
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 size={48} />
                </div>
                <h3 className="text-3xl font-black text-slate-800 mb-2">Ujumbe Umewasilishwa!</h3>
                <p className="text-slate-500">Asante NasG, timu yetu itakujibu ndani ya saa 24.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold ml-1">Jina Lako</label>
                    <input type="text" required className="w-full p-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" placeholder="Mf: NasG IT" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold ml-1">Barua Pepe</label>
                    <input type="email" required className="w-full p-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" placeholder="nasg@example.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold ml-1">Ujumbe</label>
                  <textarea rows="5" required className="w-full p-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" placeholder="Andika ujumbe wako hapa..."></textarea>
                </div>
                <button 
                  type="submit"
                  className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black text-lg hover:bg-blue-600 transition-all flex items-center justify-center gap-3 shadow-xl"
                >
                  Tuma Sasa <Send size={20} />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
