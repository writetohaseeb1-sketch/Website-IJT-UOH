import React from 'react';
import { Facebook, Instagram, ExternalLink, Heart, ShieldAlert, ArrowUpRight, MapPin, Mail, Phone } from 'lucide-react';
import IJTLogo from './IJTLogo';
import UOHLogo from './UOHLogo';

export default function Footer({ setActiveTab }) {
  const fbLink1 = "https://www.facebook.com/share/1FLKWWBYf4/";
  const fbLink2 = "https://www.facebook.com/share/1D73w2ppzU/";
  const nationalSite = "https://jamiat.org.pk";

  return (
    <footer className="bg-slate-950 text-slate-200 border-t-4 border-brand-gold pt-12 pb-6 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        
        {/* Col 1: Org Info */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="relative">
              <IJTLogo className="w-12 h-12" />
              <div className="absolute -bottom-1 -right-1">
                <UOHLogo className="w-5 h-5" />
              </div>
            </div>
            <div>
              <h3 className="font-extrabold text-white text-base">Islami Jamiat-e-Talaba</h3>
              <p className="text-brand-gold text-xs font-semibold">University of Haripur Chapter</p>
            </div>
          </div>
          <p className="text-slate-400 text-xs leading-relaxed">
            Empowering students through Faith, Character, Leadership, and Advocacy for Student Rights at University of Haripur since establishment.
          </p>
          <div className="pt-1 flex items-center gap-3">
            <a 
              href={fbLink1} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-2 rounded-full bg-blue-600/30 hover:bg-blue-600 text-white transition-colors" 
              title="IJT UOH Facebook Page 1"
            >
              <Facebook size={16} />
            </a>
            <a 
              href={fbLink2} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-2 rounded-full bg-blue-700/30 hover:bg-blue-700 text-white transition-colors" 
              title="IJT UOH Facebook Page 2"
            >
              <Facebook size={16} />
            </a>
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-2 rounded-full bg-pink-600/30 hover:bg-pink-600 text-white transition-colors" 
              title="Instagram"
            >
              <Instagram size={16} />
            </a>
            <a 
              href={nationalSite} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-2 rounded-full bg-brand-gold/30 hover:bg-brand-gold text-brand-darkgreen transition-colors" 
              title="National IJT Website"
            >
              <ExternalLink size={16} />
            </a>
          </div>
        </div>

        {/* Col 2: Quick Links */}
        <div>
          <h4 className="font-bold text-brand-gold text-sm tracking-wider uppercase mb-4 border-b border-slate-800 pb-2">
            Quick Navigation
          </h4>
          <ul className="space-y-2 text-xs">
            {['home', 'about', 'activities', 'gallery', 'leadership'].map((tab) => (
              <li key={tab}>
                <button
                  onClick={() => { setActiveTab(tab); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="hover:text-brand-gold capitalize transition-colors flex items-center gap-1.5"
                >
                  <ArrowUpRight size={12} className="text-brand-gold" />
                  <span>{tab === 'about' ? 'About Us & Vision' : tab}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3: Student Support & Query */}
        <div>
          <h4 className="font-bold text-brand-gold text-sm tracking-wider uppercase mb-4 border-b border-slate-800 pb-2">
            Student Helpdesk
          </h4>
          <p className="text-slate-400 text-xs mb-3">
            Facing hostel, transport, fee, or academic issues? Submit your inquiry to our chapter resolution team.
          </p>
          <button
            onClick={() => { setActiveTab('issues'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold text-xs py-2.5 px-4 rounded-lg transition-all shadow"
          >
            <ShieldAlert size={15} className="text-brand-gold" />
            <span>Submit Student Query</span>
          </button>
        </div>

        {/* Col 4: Campus Contact */}
        <div>
          <h4 className="font-bold text-brand-gold text-sm tracking-wider uppercase mb-4 border-b border-slate-800 pb-2">
            Campus Office
          </h4>
          <ul className="space-y-2.5 text-xs text-slate-300">
            <li className="flex items-start gap-2">
              <MapPin size={15} className="text-brand-gold shrink-0 mt-0.5" />
              <span>University of Haripur, Main Campus, Hattar Road, Haripur, Khyber Pakhtunkhwa</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={14} className="text-brand-gold shrink-0" />
              <span>uoh.chapter@jamiat.org.pk</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={14} className="text-brand-gold shrink-0" />
              <span>+92 (0300) 0000000</span>
            </li>
            <li className="pt-2">
              <a 
                href={nationalSite} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-brand-gold hover:underline flex items-center gap-1 font-semibold"
              >
                <span>Visit National IJT Portal (jamiat.org.pk)</span>
                <ExternalLink size={12} />
              </a>
            </li>
          </ul>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-4 mt-8 pt-4 border-t border-slate-800 text-center text-xs text-slate-500 flex flex-col sm:flex-row justify-between items-center gap-2">
        <p>© {new Date().getFullYear()} Islami Jamiat-e-Talaba — University of Haripur Chapter. All rights reserved.</p>
        <p className="flex items-center gap-1 text-[11px]">
          <span>Built for UOH Students with</span>
          <Heart size={12} className="text-red-500 fill-current" />
        </p>
      </div>
    </footer>
  );
}
