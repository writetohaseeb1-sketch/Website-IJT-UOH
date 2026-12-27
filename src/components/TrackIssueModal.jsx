import React, { useState } from 'react';
import { X, Search, CheckCircle2, Clock, AlertCircle, ShieldCheck } from 'lucide-react';

export default function TrackIssueModal({ isOpen, onClose }) {
  const [refInput, setRefInput] = useState('');
  const [searchResult, setSearchResult] = useState(null);
  const [searched, setSearched] = useState(false);

  if (!isOpen) return null;

  const handleTrack = (e) => {
    e.preventDefault();
    setSearched(true);
    const cleanRef = refInput.trim().toUpperCase();
    const storedIssues = JSON.parse(localStorage.getItem('ijt_uoh_issues') || '[]');
    const found = storedIssues.find(i => i.ref === cleanRef);
    setSearchResult(found || null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in">
      <div className="relative max-w-lg w-full bg-white dark:bg-brand-darkcard rounded-2xl p-6 shadow-2xl border border-brand-gold/40">
        
        <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <ShieldCheck className="text-brand-green dark:text-emerald-400" size={22} />
            <h3 className="font-extrabold text-lg text-brand-darkgreen dark:text-emerald-400">
              Track Student Issue Status
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleTrack} className="mt-4 space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5">
              Enter Tracking Reference Number
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="e.g. UOH-IJT-2026-4821"
                value={refInput}
                onChange={(e) => setRefInput(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-brand-darkbg text-slate-900 dark:text-slate-100 uppercase font-mono text-sm focus:ring-2 focus:ring-brand-green outline-none"
                required
              />
              <button
                type="submit"
                className="absolute right-2 top-2 px-4 py-1.5 bg-brand-green hover:bg-brand-darkgreen text-white font-bold text-xs rounded-md flex items-center gap-1 transition-all"
              >
                <Search size={14} />
                <span>Track</span>
              </button>
            </div>
          </div>
        </form>

        {searched && (
          <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800">
            {searchResult ? (
              <div className="bg-slate-50 dark:bg-brand-darkbg p-4 rounded-xl space-y-3 border border-brand-green/30">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-brand-gold font-bold">
                    Ref: {searchResult.ref}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 flex items-center gap-1">
                    <Clock size={12} />
                    {searchResult.status || 'Under Review by Cabinet'}
                  </span>
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                    Category: {searchResult.category}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 line-clamp-2">
                    "{searchResult.description}"
                  </p>
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 flex justify-between pt-2 border-t border-slate-200 dark:border-slate-800">
                  <span>Submitted: {searchResult.date}</span>
                  <span>Faculty: {searchResult.department}</span>
                </div>
              </div>
            ) : (
              <div className="p-4 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800/40 rounded-xl text-center space-y-1">
                <AlertCircle className="mx-auto text-red-500" size={24} />
                <p className="font-bold text-xs text-red-800 dark:text-red-300">Reference Number Not Found</p>
                <p className="text-[11px] text-red-600 dark:text-red-400">
                  Please verify the code printed on your submission receipt.
                </p>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
