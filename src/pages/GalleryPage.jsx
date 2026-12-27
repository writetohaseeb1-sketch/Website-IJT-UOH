import React, { useState, useMemo } from 'react';
import { Image, Play, Filter, Calendar, ExternalLink, Facebook, Maximize2 } from 'lucide-react';
import LightboxModal from '../components/LightboxModal';
import VideoPlayerModal from '../components/VideoPlayerModal';
import galleryData from '../data/galleryData.json';

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedYear, setSelectedYear] = useState('All');
  const [mediaType, setMediaType] = useState('all'); // 'all' | 'image' | 'video'
  
  const [activeLightboxItem, setActiveLightboxItem] = useState(null);
  const [activeVideoItem, setActiveVideoItem] = useState(null);

  const fbLink1 = "https://www.facebook.com/share/1FLKWWBYf4/";
  const fbLink2 = "https://www.facebook.com/share/1D73w2ppzU/";

  const categories = ['All', 'University Events', 'Student Welfare', 'Seminars & Conferences', 'Sports & Orientation', 'Social Service & Rallies'];
  const years = ['All', '2026', '2025', '2024', '2023', '2022', '2021', '2020', '2019'];

  const filteredItems = useMemo(() => {
    return galleryData.filter(item => {
      const matchCat = selectedCategory === 'All' || item.category === selectedCategory;
      const matchYr = selectedYear === 'All' || item.year === selectedYear;
      const matchType = mediaType === 'all' || item.type === mediaType;
      return matchCat && matchYr && matchType;
    });
  }, [selectedCategory, selectedYear, mediaType]);

  const handleCardClick = (item) => {
    if (item.type === 'video') {
      setActiveVideoItem(item);
    } else {
      setActiveLightboxItem(item);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fade-in">
      
      {/* Header */}
      <div className="bg-brand-deep text-white p-8 sm:p-12 rounded-3xl border-b-4 border-brand-gold relative overflow-hidden shadow-xl">
        <div className="absolute inset-0 bg-islamic-pattern opacity-20 pointer-events-none"></div>
        <div className="relative max-w-3xl space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-gold block">
            Media Archives & Visual History (2019 - 2026)
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Photo & Video Gallery
          </h1>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-light">
            Capturing authentic moments of student unity, welfare drives, Gaza solidarity rallies, grand campus Iftars, and academic seminars at University of Haripur.
          </p>
        </div>
      </div>

      {/* FILTERS BAR */}
      <div className="bg-white dark:bg-brand-darkcard p-6 rounded-2xl border border-slate-200 dark:border-brand-green/30 shadow-md space-y-4">
        
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Media Type Buttons */}
          <div className="flex items-center bg-slate-100 dark:bg-brand-darkbg p-1 rounded-xl border border-slate-200 dark:border-slate-800">
            <button
              onClick={() => setMediaType('all')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                mediaType === 'all' ? 'bg-brand-green text-white shadow' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              All Media ({galleryData.length})
            </button>
            <button
              onClick={() => setMediaType('image')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                mediaType === 'image' ? 'bg-brand-green text-white shadow' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              <Image size={14} />
              <span>Photos</span>
            </button>
            <button
              onClick={() => setMediaType('video')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                mediaType === 'video' ? 'bg-brand-green text-white shadow' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              <Play size={14} />
              <span>Video Clips</span>
            </button>
          </div>

          {/* Year Filter Dropdown */}
          <div className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-200">
            <Calendar size={15} className="text-brand-gold" />
            <span>Filter by Year:</span>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-brand-darkbg text-slate-900 dark:text-slate-100 text-xs font-bold outline-none cursor-pointer"
            >
              {years.map(yr => (
                <option key={yr} value={yr}>Year {yr}</option>
              ))}
            </select>
          </div>

        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-1">Categories:</span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                selectedCategory === cat
                  ? 'bg-brand-gold text-brand-darkgreen font-bold shadow'
                  : 'bg-slate-100 dark:bg-brand-darkbg text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-brand-darkgreen/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

      </div>

      {/* GALLERY GRID */}
      {filteredItems.length === 0 ? (
        <div className="bg-white dark:bg-brand-darkcard p-12 rounded-3xl text-center border border-slate-200 dark:border-brand-green/30 space-y-2">
          <p className="text-slate-500 dark:text-slate-400 font-bold text-sm">No gallery media matched your filters.</p>
          <button 
            onClick={() => { setSelectedCategory('All'); setSelectedYear('All'); setMediaType('all'); }}
            className="text-xs text-brand-green dark:text-brand-gold font-bold underline"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => handleCardClick(item)}
              className="relative group rounded-2xl overflow-hidden bg-slate-900 border border-slate-200 dark:border-brand-green/30 shadow hover:shadow-2xl transition-all duration-300 cursor-pointer aspect-square"
            >
              {item.type === 'video' ? (
                <div className="relative w-full h-full flex items-center justify-center bg-slate-950">
                  <video src={item.src} className="w-full h-full object-cover opacity-80" muted />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-red-600 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Play size={20} fill="currentColor" className="ml-1" />
                    </div>
                  </div>
                </div>
              ) : (
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
              )}

              {/* Overlay info */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-brand-gold text-brand-darkgreen">
                    {item.category}
                  </span>
                  <span className="p-1.5 rounded-full bg-white/20 text-white backdrop-blur">
                    <Maximize2 size={14} />
                  </span>
                </div>

                <div>
                  <h4 className="font-extrabold text-white text-xs leading-snug line-clamp-2">
                    {item.title}
                  </h4>
                  <p className="text-[11px] text-slate-300 font-mono mt-1">
                    Year {item.year} • Click to enlarge
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* FACEBOOK ALBUMS NOTICE */}
      <div className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white p-8 rounded-3xl border border-blue-400/40 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2 text-blue-300 text-xs font-bold uppercase tracking-wider">
            <Facebook size={16} />
            <span>Official Social Albums</span>
          </div>
          <h3 className="text-xl font-extrabold text-white">
            Looking for Real-Time & Latest Event Photos?
          </h3>
          <p className="text-xs text-blue-100 max-w-xl">
            Our Facebook pages are updated continuously after every major event at University of Haripur. Explore high-resolution full albums and live broadcasts directly on Facebook.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href={fbLink1}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow flex items-center gap-1.5 transition-all"
          >
            <span>Facebook Gallery 1</span>
            <ExternalLink size={13} />
          </a>
          <a
            href={fbLink2}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-600 text-white font-bold text-xs shadow flex items-center gap-1.5 transition-all"
          >
            <span>Facebook Gallery 2</span>
            <ExternalLink size={13} />
          </a>
        </div>
      </div>

      {/* MODALS */}
      <LightboxModal
        item={activeLightboxItem}
        onClose={() => setActiveLightboxItem(null)}
      />

      <VideoPlayerModal
        item={activeVideoItem}
        onClose={() => setActiveVideoItem(null)}
      />

    </div>
  );
}
