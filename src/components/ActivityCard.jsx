import React from 'react';
import { Calendar, Tag, ArrowRight } from 'lucide-react';

export default function ActivityCard({ activity, onSelect }) {
  return (
    <div className="bg-white dark:bg-brand-darkcard rounded-2xl overflow-hidden border border-slate-200 dark:border-brand-green/30 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col group">
      
      {/* Image container */}
      <div className="relative h-48 sm:h-52 overflow-hidden bg-slate-900">
        <img 
          src={activity.image} 
          alt={activity.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
        <div className="absolute top-3 left-3">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand-green text-white shadow-sm border border-brand-gold/30">
            {activity.category}
          </span>
        </div>
        <div className="absolute bottom-3 left-3 right-3 flex justify-between items-center text-xs text-slate-200 font-medium">
          <span className="flex items-center gap-1">
            <Calendar size={13} className="text-brand-gold" />
            {activity.date}
          </span>
          <span className="bg-black/50 backdrop-blur px-2 py-0.5 rounded text-[11px] text-brand-gold font-mono">
            {activity.year}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-base leading-snug group-hover:text-brand-green dark:group-hover:text-emerald-400 transition-colors mb-2">
            {activity.title}
          </h3>
          <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed line-clamp-3 mb-4">
            {activity.summary}
          </p>
        </div>

        <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
          <span className="text-[11px] font-semibold text-brand-gold">
            {activity.stats}
          </span>
          <button
            onClick={() => onSelect(activity)}
            className="flex items-center gap-1 text-xs font-bold text-brand-green dark:text-emerald-400 group-hover:translate-x-1 transition-transform"
          >
            <span>Read Details</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </div>

    </div>
  );
}
