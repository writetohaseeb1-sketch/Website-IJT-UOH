import React from 'react';
import { X, Play, MapPin, ExternalLink } from 'lucide-react';

export default function VideoPlayerModal({ item, onClose }) {
  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 animate-fade-in">
      <div className="relative max-w-4xl w-full bg-white dark:bg-brand-darkcard rounded-2xl overflow-hidden shadow-2xl border border-brand-gold/40 flex flex-col">
        
        {/* Header bar */}
        <div className="flex items-center justify-between px-6 py-3 bg-brand-deep text-white border-b border-brand-gold/20">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-red-600 text-white flex items-center gap-1">
              <Play size={10} fill="currentColor" />
              Video Highlight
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

        {/* Video Player */}
        <div className="bg-slate-950 flex items-center justify-center overflow-hidden">
          <video
            src={item.src}
            controls
            autoPlay
            className="w-full max-h-[65vh] object-contain"
          >
            Your browser does not support HTML5 video playback.
          </video>
        </div>

        {/* Details Footer */}
        <div className="p-6 bg-white dark:bg-brand-darkcard">
          <h3 className="text-lg font-extrabold text-brand-darkgreen dark:text-emerald-400 mb-2">
            {item.title}
          </h3>
          <p className="text-slate-700 dark:text-slate-300 text-xs sm:text-sm leading-relaxed mb-3">
            {item.caption}
          </p>
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-200 dark:border-slate-800">
            <span className="flex items-center gap-1">
              <MapPin size={13} className="text-brand-gold" />
              {item.location || 'University of Haripur Grounds'}
            </span>
            <a
              href="https://www.facebook.com/share/1FLKWWBYf4/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-green dark:text-brand-gold hover:underline flex items-center gap-1 font-semibold"
            >
              <span>More videos on Facebook</span>
              <ExternalLink size={11} />
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
