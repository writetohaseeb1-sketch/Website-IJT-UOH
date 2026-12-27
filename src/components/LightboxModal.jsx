import React from 'react';
import { X, MapPin, Calendar, Tag, ExternalLink } from 'lucide-react';

export default function LightboxModal({ item, onClose }) {
  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-fade-in">
      <div className="relative max-w-4xl w-full bg-white dark:bg-brand-darkcard rounded-2xl overflow-hidden shadow-2xl border border-brand-gold/30 flex flex-col max-h-[90vh]">
        
        {/* Header bar */}
        <div className="flex items-center justify-between px-6 py-3 bg-brand-deep text-white border-b border-brand-gold/20">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-brand-gold text-brand-darkgreen">
              {item.category}
            </span>
            <span className="text-xs text-slate-300 font-mono">Year {item.year}</span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Media Container */}
        <div className="bg-slate-950 flex items-center justify-center overflow-hidden min-h-[300px] max-h-[60vh]">
          <img
            src={item.src}
            alt={item.title}
            className="max-h-[60vh] w-auto max-w-full object-contain"
          />
        </div>

        {/* Details Footer */}
        <div className="p-6 bg-white dark:bg-brand-darkcard overflow-y-auto">
          <h3 className="text-xl font-extrabold text-brand-darkgreen dark:text-emerald-400 mb-2">
            {item.title}
          </h3>
          <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed mb-4">
            {item.caption}
          </p>
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400 border-t border-slate-200 dark:border-slate-800 pt-3">
            <span className="flex items-center gap-1">
              <MapPin size={14} className="text-brand-gold" />
              {item.location || 'University of Haripur'}
            </span>
            <a 
              href="https://www.facebook.com/share/1FLKWWBYf4/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-brand-green dark:text-brand-gold hover:underline flex items-center gap-1 font-semibold"
            >
              <span>View full album on Facebook</span>
              <ExternalLink size={12} />
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
