import React, { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import TopHeader from './components/TopHeader';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ActivitiesPage from './pages/ActivitiesPage';
import GalleryPage from './pages/GalleryPage';
import LeadershipPage from './pages/LeadershipPage';
import StudentIssuesPage from './pages/StudentIssuesPage';
import ContactPage from './pages/ContactPage';

import { X, Calendar, MapPin, Tag } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedActivityModal, setSelectedActivityModal] = useState(null);

  return (
    <ThemeProvider>
      <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-brand-darkbg text-slate-900 dark:text-slate-100 font-sans antialiased selection:bg-brand-gold selection:text-brand-darkgreen transition-colors duration-300">
        
        {/* Top Header */}
        <TopHeader />

        {/* Sticky Navbar */}
        <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* Main Content Router */}
        <main className="flex-1">
          {activeTab === 'home' && (
            <HomePage setActiveTab={setActiveTab} onSelectActivity={(act) => setSelectedActivityModal(act)} />
          )}
          {activeTab === 'about' && <AboutPage />}
          {activeTab === 'activities' && (
            <ActivitiesPage onSelectActivity={(act) => setSelectedActivityModal(act)} />
          )}
          {activeTab === 'gallery' && <GalleryPage />}
          {activeTab === 'leadership' && <LeadershipPage />}
          {activeTab === 'issues' && <StudentIssuesPage />}
          {activeTab === 'contact' && <ContactPage />}
        </main>

        {/* Global Footer */}
        <Footer setActiveTab={setActiveTab} />

        {/* Activity Details Modal Overlay */}
        {selectedActivityModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-fade-in">
            <div className="relative max-w-2xl w-full bg-white dark:bg-brand-darkcard rounded-3xl overflow-hidden shadow-2xl border border-brand-gold/40 max-h-[90vh] flex flex-col">
              
              <div className="relative h-64 bg-slate-950">
                <img
                  src={selectedActivityModal.image}
                  alt={selectedActivityModal.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <button
                  onClick={() => setSelectedActivityModal(null)}
                  className="absolute top-3 right-3 p-1.5 rounded-full bg-black/60 text-white hover:bg-black/90 transition-colors"
                >
                  <X size={20} />
                </button>
                <div className="absolute bottom-4 left-6 right-6 text-white">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand-green text-white mb-2 inline-block shadow">
                    {selectedActivityModal.category}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold leading-snug">
                    {selectedActivityModal.title}
                  </h3>
                </div>
              </div>

              <div className="p-6 overflow-y-auto space-y-4">
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 border-b border-slate-100 dark:border-slate-800 pb-3">
                  <span className="flex items-center gap-1 font-bold text-brand-gold">
                    <Calendar size={14} />
                    {selectedActivityModal.date} ({selectedActivityModal.year})
                  </span>
                  <span className="flex items-center gap-1 font-semibold">
                    <MapPin size={14} className="text-brand-green" />
                    University of Haripur
                  </span>
                </div>

                <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed">
                  {selectedActivityModal.details || selectedActivityModal.summary}
                </p>

                <div className="p-3 rounded-xl bg-slate-50 dark:bg-brand-darkbg border border-brand-green/20 text-xs font-bold text-brand-gold">
                  {selectedActivityModal.stats}
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </ThemeProvider>
  );
}
