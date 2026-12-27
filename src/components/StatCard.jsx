import React from 'react';

export default function StatCard({ icon: Icon, title, value, subtitle, highlight }) {
  return (
    <div className={`p-6 rounded-2xl border transition-all duration-300 transform hover:-translate-y-1 ${
      highlight 
        ? 'bg-gradient-to-br from-brand-green to-brand-darkgreen text-white border-brand-gold shadow-glow-gold' 
        : 'bg-white dark:bg-brand-darkcard text-slate-800 dark:text-slate-100 border-brand-green/15 dark:border-brand-green/30 shadow-md hover:shadow-xl'
    }`}>
      <div className="flex items-center justify-between mb-3">
        <div className={`p-3 rounded-xl ${
          highlight ? 'bg-white/10 text-brand-gold' : 'bg-brand-green/10 text-brand-green dark:bg-brand-green/20 dark:text-brand-gold'
        }`}>
          <Icon size={24} />
        </div>
        <span className={`text-xs font-mono font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full ${
          highlight ? 'bg-brand-gold text-brand-darkgreen' : 'bg-slate-100 dark:bg-brand-darkbg text-slate-600 dark:text-slate-400'
        }`}>
          Verified
        </span>
      </div>
      <h4 className="text-3xl font-extrabold font-sans tracking-tight mb-1 text-brand-gold">
        {value}
      </h4>
      <p className={`font-bold text-sm ${highlight ? 'text-white' : 'text-slate-900 dark:text-slate-100'}`}>
        {title}
      </p>
      <p className={`text-xs mt-1 ${highlight ? 'text-slate-200' : 'text-slate-500 dark:text-slate-400'}`}>
        {subtitle}
      </p>
    </div>
  );
}
