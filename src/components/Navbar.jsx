import React, { useState } from 'react';
import { Menu, X, ChevronDown, ShieldAlert, UserPlus } from 'lucide-react';
import IJTLogo from './IJTLogo';
import UOHLogo from './UOHLogo';

export default function Navbar({ activeTab, setActiveTab }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [aboutDropdownOpen, setAboutDropdownOpen] = useState(false);

  const handleNavClick = (id) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    setAboutDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-[#1e293b] text-white shadow-xl border-b border-slate-700/60 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo & Title */}
          <div 
            onClick={() => handleNavClick('home')} 
            className="flex items-center gap-3 cursor-pointer group select-none"
          >
            <div className="relative">
              <IJTLogo className="w-12 h-12 group-hover:scale-105 transition-transform" />
              <div className="absolute -bottom-1 -right-1">
                <UOHLogo className="w-6 h-6" />
              </div>
            </div>
            
            <div>
              <h1 className="text-lg font-extrabold text-white leading-tight group-hover:text-brand-gold transition-colors flex items-center gap-1.5">
                <span>Islami Jamiat-e-Talaba</span>
                <span className="text-brand-gold font-light text-sm">Haripur</span>
              </h1>
              <span className="text-[11px] font-semibold text-slate-300 tracking-wider block">
                University of Haripur Chapter
              </span>
            </div>
          </div>

          {/* Center Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 text-sm font-medium">
            
            <button
              onClick={() => handleNavClick('home')}
              className={`px-3 py-2 rounded-md transition-colors ${
                activeTab === 'home' ? 'text-brand-gold font-bold bg-slate-800' : 'text-slate-200 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              Home
            </button>

            {/* About Dropdown */}
            <div className="relative">
              <button
                onClick={() => setAboutDropdownOpen(!aboutDropdownOpen)}
                onMouseEnter={() => setAboutDropdownOpen(true)}
                className={`px-3 py-2 rounded-md transition-colors flex items-center gap-1 ${
                  activeTab === 'about' ? 'text-brand-gold font-bold bg-slate-800' : 'text-slate-200 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <span>About Us</span>
                <ChevronDown size={14} className={`transition-transform ${aboutDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {aboutDropdownOpen && (
                <div 
                  onMouseLeave={() => setAboutDropdownOpen(false)}
                  className="absolute left-0 mt-1 w-56 bg-[#1e293b] border border-slate-700 rounded-xl shadow-2xl py-2 z-50 animate-fade-in"
                >
                  <button
                    onClick={() => handleNavClick('about')}
                    className="w-full text-left px-4 py-2.5 text-xs text-slate-200 hover:bg-brand-green hover:text-white transition-colors"
                  >
                    Vision & 5-Points Program
                  </button>
                  <button
                    onClick={() => handleNavClick('about')}
                    className="w-full text-left px-4 py-2.5 text-xs text-slate-200 hover:bg-brand-green hover:text-white transition-colors"
                  >
                    History & December 1947
                  </button>
                  <a
                    href="https://jamiat.org.pk"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full text-left px-4 py-2.5 text-xs text-brand-gold hover:bg-slate-800 transition-colors flex items-center justify-between"
                  >
                    <span>National Portal</span>
                    <span>→</span>
                  </a>
                </div>
              )}
            </div>

            <button
              onClick={() => handleNavClick('activities')}
              className={`px-3 py-2 rounded-md transition-colors ${
                activeTab === 'activities' ? 'text-brand-gold font-bold bg-slate-800' : 'text-slate-200 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              Activities & News
            </button>

            <button
              onClick={() => handleNavClick('gallery')}
              className={`px-3 py-2 rounded-md transition-colors ${
                activeTab === 'gallery' ? 'text-brand-gold font-bold bg-slate-800' : 'text-slate-200 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              Gallery
            </button>

            <button
              onClick={() => handleNavClick('leadership')}
              className={`px-3 py-2 rounded-md transition-colors ${
                activeTab === 'leadership' ? 'text-brand-gold font-bold bg-slate-800' : 'text-slate-200 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              Leadership
            </button>

            <button
              onClick={() => handleNavClick('issues')}
              className={`px-3 py-2 rounded-md transition-colors ${
                activeTab === 'issues' ? 'text-brand-gold font-bold bg-slate-800' : 'text-slate-200 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              Student Issues
            </button>

          </nav>

          {/* Right Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={() => handleNavClick('contact')}
              className="px-5 py-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-md transition-all transform hover:scale-105 flex items-center gap-1.5"
            >
              <UserPlus size={15} />
              <span>Join Us</span>
            </button>

            <button
              onClick={() => handleNavClick('issues')}
              className="px-4 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-brand-gold font-bold text-xs transition-all flex items-center gap-1.5"
            >
              <ShieldAlert size={14} />
              <span>Submit Query</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-slate-200 hover:bg-slate-800"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#1e293b] border-t border-slate-700 px-4 pt-2 pb-6 space-y-2 shadow-xl animate-fade-in">
          {[
            { id: 'home', label: 'Home' },
            { id: 'about', label: 'About Us & Vision' },
            { id: 'activities', label: 'Activities & News' },
            { id: 'gallery', label: 'Gallery' },
            { id: 'leadership', label: 'Leadership' },
            { id: 'issues', label: 'Submit Student Query' },
            { id: 'contact', label: 'Contact & Join Us' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`w-full text-left px-4 py-3 rounded-lg font-medium text-sm transition-all ${
                activeTab === item.id ? 'bg-brand-green text-white font-bold' : 'text-slate-200 hover:bg-slate-800'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => handleNavClick('contact')}
              className="w-full py-3 rounded-lg bg-red-600 text-white font-bold text-xs text-center"
            >
              Join Us
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
