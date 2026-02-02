import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
        <div>
          <h3 className="text-white font-bold text-xl mb-4">NasG IT Learning</h3>
          <p className="text-sm leading-relaxed">Tunatoa elimu bora ya teknolojia kwa lugha rahisi ili kukuza vipaji vya ndani ya Tanzania.</p>
        </div>
        <div>
          <h4 className="text-white font-bold mb-4">Kurasa</h4>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-blue-400 cursor-pointer transition">Mwanzo</li>
            <li className="hover:text-blue-400 cursor-pointer transition">Kozi Mpya</li>
            <li className="hover:text-blue-400 cursor-pointer transition">Masharti & Vigezo</li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold mb-4">Jiunge na Newsletter</h4>
          <div className="flex gap-2">
            <input type="email" placeholder="Email yako" className="bg-slate-800 border-none rounded-lg p-2 w-full text-sm outline-none" />
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold">Join</button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto border-t border-slate-800 mt-10 pt-6 text-center text-xs">
        © 2026 NasG Academy. All Rights Reserved. Built with ❤️ by NasG IT.
      </div>
    </footer>
  );
};

export default Footer;
