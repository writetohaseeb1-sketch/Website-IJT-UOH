import React, { useState } from 'react';
import { Mail, Phone, ExternalLink, Sun, Moon, MapPin, X, Sparkles } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function TopHeader({ onOpenHelpdesk }) {
  const { darkMode, toggleDarkMode } = useTheme();
  const [bannerVisible, setBannerVisible] = useState(true);

  return (
    <div className="flex flex-col">
      
      {/* Sky Blue Announcement Banner matching reference image */}
      {bannerVisible && (
        <div className="bg-[#0092DF] text-white text-xs font-semibold py-1.5 px-4 flex items-center justify-between shadow-sm relative z-50">
          <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-center w-full">
            <Sparkles size={14} className="text-yellow-300 animate-pulse shrink-0" />
            <span>
              Got questions about IJT UOH Chapter? Ask <strong>JamiatGPT</strong> — reliable and instant answers in English & Urdu
            </span>
            <button 
              onClick={onOpenHelpdesk}
              className="underline font-bold text-yellow-200 hover:text-white ml-1 transition-colors"
            >
              Ask Now →
            </button>
          </div>
          <button 
            onClick={() => setBannerVisible(false)} 
            className="text-white/80 hover:text-white p-0.5 rounded-full"
            aria-label="Dismiss banner"
          >
            <X size={14} />
          </button>
        </div>
      )}

      {/* Secondary Bar with Bismillah & Contact */}
      <div className="bg-[#0f172a] text-slate-300 border-b border-slate-800 text-[11px] py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
          
          <div className="flex items-center gap-3">
            <span className="font-arabic text-xs text-brand-gold font-bold">
              بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ
            </span>
            <span className="hidden sm:inline text-slate-600">|</span>
            <span className="hidden sm:flex items-center gap-1 text-slate-300">
              <MapPin size={11} className="text-brand-gold" />
              University of Haripur Main Campus, Hattar Road
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a 
              href="mailto:uoh.chapter@jamiat.org.pk" 
              className="flex items-center gap-1 hover:text-brand-gold transition-colors"
            >
              <Mail size={12} className="text-brand-gold" />
              <span className="hidden lg:inline">uoh.chapter@jamiat.org.pk</span>
            </a>
            
            <a 
              href="https://wa.me/923000000000" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-1 hover:text-green-400 transition-colors"
            >
              <Phone size={12} className="text-green-400" />
              <span>WhatsApp Helpline</span>
            </a>

            <a 
              href="https://jamiat.org.pk" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-1 text-brand-gold font-bold hover:underline bg-brand-green/30 px-2 py-0.5 rounded text-[10px]"
            >
              <span>National Site</span>
              <ExternalLink size={10} />
            </a>

            <button
              onClick={toggleDarkMode}
              className="p-1 rounded-full bg-slate-800 hover:bg-slate-700 text-brand-gold transition-colors"
              title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {darkMode ? <Sun size={12} /> : <Moon size={12} />}
            </button>
          </div>

        </div>
      </div>

    </div>
  );
}
