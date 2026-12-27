import React, { useState, useMemo } from 'react';
import { Filter, Calendar, Grid, ListFilter, Search, X, MapPin } from 'lucide-react';
import ActivityCard from '../components/ActivityCard';
import activitiesData from '../data/activitiesData.json';

export default function ActivitiesPage({ onSelectActivity }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedYear, setSelectedYear] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'timeline'

  const categories = ['All', 'Welfare & Iftar', 'Gaza March & Rallies', 'Seminars & Conferences', 'Student Support & Camps', 'Sports & Competitions'];
  const years = ['All', '2025', '2024', '2023'];

  const filteredActivities = useMemo(() => {
    return activitiesData.filter(act => {
      const matchCat = selectedCategory === 'All' || act.category === selectedCategory;
      const matchYr = selectedYear === 'All' || act.year === selectedYear;
      const matchQuery = searchQuery.trim() === '' || 
        act.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        act.summary.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchYr && matchQuery;
    });
  }, [selectedCategory, selectedYear, searchQuery]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fade-in">
      
      {/* Header */}
      <div className="bg-brand-deep text-white p-8 sm:p-12 rounded-3xl border-b-4 border-brand-gold relative overflow-hidden shadow-xl">
        <div className="absolute inset-0 bg-islamic-pattern opacity-20 pointer-events-none"></div>
        <div className="relative max-w-3xl space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-gold block">
            Chapter Events & Advocacy
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Chapter Activities
          </h1>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-light">
            Timeline of student support camps, book fairs, grand Iftar drives, Gaza solidarity marches, sports tournaments, and educational seminars at University of Haripur.
          </p>
        </div>
      </div>

      {/* FILTERS & SEARCH CONTROLS */}
      <div className="bg-white dark:bg-brand-darkcard p-6 rounded-2xl border border-slate-200 dark:border-brand-green/30 shadow-md space-y-4">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Search bar */}
          <div className="relative w-full md:w-80">
            <input
              type="text"
              placeholder="Search activities..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-brand-darkbg text-slate-900 dark:text-slate-100 text-xs focus:ring-2 focus:ring-brand-green outline-none"
            />
            <Search size={16} className="absolute left-3 top-3 text-slate-400" />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="absolute right-3 top-3 text-slate-400 hover:text-slate-600">
                <X size={14} />
              </button>
            )}
          </div>

          {/* Year Filter Dropdown & View Mode Switch */}
          <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
            <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300 font-semibold">
              <Calendar size={15} className="text-brand-gold" />
              <span>Year:</span>
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-brand-darkbg text-slate-900 dark:text-slate-100 text-xs font-bold outline-none cursor-pointer"
              >
                {years.map(yr => (
                  <option key={yr} value={yr}>Year {yr}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center bg-slate-100 dark:bg-brand-darkbg p-1 rounded-lg border border-slate-200 dark:border-slate-800">
              <button
                onClick={() => setViewMode('grid')}
                className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all flex items-center gap-1 ${
                  viewMode === 'grid' ? 'bg-brand-green text-white shadow' : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                <Grid size={14} />
                <span>Grid</span>
              </button>
              <button
                onClick={() => setViewMode('timeline')}
                className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all flex items-center gap-1 ${
                  viewMode === 'timeline' ? 'bg-brand-green text-white shadow' : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                <ListFilter size={14} />
                <span>Timeline</span>
              </button>
            </div>
          </div>

        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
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

      {/* ACTIVITIES DISPLAY AREA */}
      {filteredActivities.length === 0 ? (
        <div className="bg-white dark:bg-brand-darkcard p-12 rounded-3xl text-center border border-slate-200 dark:border-brand-green/30 space-y-2">
          <p className="text-slate-500 dark:text-slate-400 font-bold text-sm">No activities matched your search criteria.</p>
          <button 
            onClick={() => { setSelectedCategory('All'); setSelectedYear('All'); setSearchQuery(''); }}
            className="text-xs text-brand-green dark:text-brand-gold font-bold underline"
          >
            Reset Filters
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredActivities.map((act) => (
            <ActivityCard key={act.id} activity={act} onSelect={onSelectActivity} />
          ))}
        </div>
      ) : (
        /* TIMELINE VIEW */
        <div className="relative border-l-2 border-brand-green/40 ml-4 sm:ml-8 space-y-8 pl-6 sm:pl-10">
          {filteredActivities.map((act) => (
            <div key={act.id} className="relative group">
              <div className="absolute -left-[31px] sm:-left-[47px] top-1 w-6 h-6 rounded-full bg-brand-green text-brand-gold border-4 border-white dark:border-brand-darkbg shadow flex items-center justify-center font-bold text-[10px]">
                •
              </div>

              <div className="bg-white dark:bg-brand-darkcard p-6 rounded-2xl border border-slate-200 dark:border-brand-green/30 shadow hover:shadow-xl transition-all space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="px-3 py-0.5 rounded-full text-xs font-bold bg-brand-green text-white">
                    {act.category}
                  </span>
                  <span className="text-xs font-mono font-bold text-brand-gold flex items-center gap-1">
                    <Calendar size={13} />
                    {act.date}
                  </span>
                </div>

                <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100 group-hover:text-brand-green dark:group-hover:text-emerald-400 transition-colors">
                  {act.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {act.summary}
                </p>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                  <span className="text-brand-gold font-semibold">{act.stats}</span>
                  <button
                    onClick={() => onSelectActivity(act)}
                    className="font-bold text-brand-green dark:text-emerald-400 hover:underline"
                  >
                    View Details →
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
}
