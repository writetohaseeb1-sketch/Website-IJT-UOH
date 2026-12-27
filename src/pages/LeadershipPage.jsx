import React, { useState } from 'react';
import { Users, Award, MapPin, Quote, Shield, Mail, Calendar, History, ChevronRight } from 'lucide-react';
import leadershipData from '../data/leadershipData.json';
import pastLeadership from '../data/pastLeadership.json';

export default function LeadershipPage() {
  const [activeTier, setActiveTier] = useState('chapter'); // 'chapter' | 'city' | 'provincial' | 'central'

  const tiers = [
    { id: 'chapter', label: 'University Chapter Cabinet (UOH)', subtitle: 'Current UOH Cabinet & Executive Team' },
    { id: 'city', label: 'Haripur District (Zila)', subtitle: 'District Leadership & Haripur Coordinators' },
    { id: 'provincial', label: 'KP Province (Suba)', subtitle: 'Khyber Pakhtunkhwa Provincial Secretariat' },
    { id: 'central', label: 'Central Leadership (Markaz)', subtitle: 'National Executive Cabinet (Markazi)' },
  ];

  const currentMembers = leadershipData[activeTier] || [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12 animate-fade-in">
      
      {/* Header */}
      <div className="bg-brand-deep text-white p-8 sm:p-12 rounded-3xl border-b-4 border-brand-gold relative overflow-hidden shadow-xl">
        <div className="absolute inset-0 bg-islamic-pattern opacity-20 pointer-events-none"></div>
        <div className="relative max-w-3xl space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-gold block">
            Organizational Hierarchy & Alumni Legacy
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Meet Our Leadership
          </h1>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-light">
            Current cabinet leadership and past Nazmeen (Presidents) who have served the student community at University of Haripur.
          </p>
        </div>
      </div>

      {/* TIERED TABS NAVIGATION FOR CURRENT LEADERSHIP */}
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {tiers.map((tier) => {
            const isActive = activeTier === tier.id;
            return (
              <button
                key={tier.id}
                onClick={() => setActiveTier(tier.id)}
                className={`p-4 rounded-2xl border text-left transition-all duration-300 ${
                  isActive
                    ? 'bg-brand-green text-white border-brand-gold shadow-glow-green font-bold'
                    : 'bg-slate-900 text-slate-200 border-slate-800 hover:bg-slate-800'
                }`}
              >
                <span className={`text-[11px] font-mono uppercase tracking-wider block mb-1 ${
                  isActive ? 'text-brand-gold' : 'text-slate-400'
                }`}>
                  Tier Level
                </span>
                <h3 className="font-extrabold text-sm leading-tight mb-1">
                  {tier.label}
                </h3>
                <p className={`text-[11px] line-clamp-1 ${
                  isActive ? 'text-slate-200' : 'text-slate-400'
                }`}>
                  {tier.subtitle}
                </p>
              </button>
            );
          })}
        </div>

        {/* CURRENT LEADERS GRID */}
        <div className="space-y-4 pt-2">
          <div className="flex justify-between items-center px-1">
            <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
              <Shield className="text-brand-gold" size={20} />
              <span>Current Leadership (2026) — {tiers.find(t => t.id === activeTier)?.label}</span>
            </h2>
            <span className="text-xs font-mono font-bold text-brand-gold bg-brand-green/20 border border-brand-gold/30 px-3 py-1 rounded-full">
              {currentMembers.length} Leaders Listed
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentMembers.map((member) => {
              const displayPhoto = member.photo || '/media/photos/item_photo_1.jpg';

              return (
                <div
                  key={member.id}
                  className="bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col group hover:border-brand-gold/50"
                >
                  
                  {/* Image & Header */}
                  <div className="relative h-72 overflow-hidden bg-slate-950">
                    <img
                      src={displayPhoto}
                      alt={member.name}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
                    
                    <div className="absolute top-3 left-3">
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand-gold text-brand-darkgreen shadow">
                        {member.tenure}
                      </span>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <h3 className="text-xl font-extrabold leading-tight text-white group-hover:text-brand-gold transition-colors">
                        {member.name}
                      </h3>
                      <p className="text-xs font-semibold text-emerald-400 mt-0.5">
                        {member.designation}
                      </p>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <p className="text-slate-300 text-xs leading-relaxed">
                      {member.bio}
                    </p>

                    {member.quote && (
                      <div className="p-3 rounded-xl bg-slate-950 border-l-4 border-brand-gold text-xs italic text-slate-300 flex items-start gap-2">
                        <Quote size={16} className="text-brand-gold shrink-0 mt-0.5" />
                        <span>"{member.quote}"</span>
                      </div>
                    )}

                    <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                      <span className="flex items-center gap-1 text-emerald-400 font-semibold">
                        <Shield size={13} />
                        <span>Verified Representative</span>
                      </span>
                      <button 
                        onClick={() => alert(`Contacting ${member.name} via Chapter Office`)}
                        className="font-bold text-brand-gold hover:underline flex items-center gap-1"
                      >
                        <Mail size={12} />
                        <span>Contact Office</span>
                      </button>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* PAST NAZMEEN (PAST PRESIDENTS) VERTICAL TIMELINE SECTION */}
      <div className="bg-slate-900 p-8 sm:p-12 rounded-3xl border border-slate-800 space-y-8 shadow-2xl">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-brand-gold text-xs font-bold uppercase tracking-widest">
              <History size={16} />
              <span>Chapter Honor Roll</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Past Nazmeen — University of Haripur Chapter
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Honoring former Nazmeen (Presidents) who led student welfare and advocacy at UOH
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-green/20 border border-brand-gold/40 text-brand-gold font-mono text-xs font-bold">
            <Award size={14} />
            <span>Legacy of Leadership</span>
          </div>
        </div>

        {/* Vertical Timeline with IJT Green Accent Line */}
        <div className="relative border-l-2 border-brand-green ml-4 sm:ml-8 space-y-8 pl-6 sm:pl-10">
          {pastLeadership.map((item, idx) => (
            <div key={idx} className="relative group">
              
              {/* Green Dot Indicator with Gold Ring */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-6 h-6 rounded-full bg-brand-green border-4 border-slate-900 ring-2 ring-brand-gold flex items-center justify-center text-white shadow-lg group-hover:scale-125 transition-transform">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-gold"></span>
              </div>

              {/* Entry Card */}
              <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 hover:border-brand-green/60 shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-brand-green text-white shadow-sm border border-brand-gold/30">
                      Session {item.session}
                    </span>
                    <span className="text-[11px] font-semibold text-brand-gold bg-slate-900 px-2.5 py-0.5 rounded-full border border-slate-800">
                      {item.role || 'Nazim (Chapter President)'}
                    </span>
                  </div>

                  <h3 className="text-lg font-extrabold text-white group-hover:text-brand-gold transition-colors pt-1">
                    {item.name}
                  </h3>

                  <p className="text-xs text-slate-400 leading-relaxed max-w-xl">
                    {item.notes || 'Led University of Haripur chapter student welfare campaigns, orientation helpdesks, and academic rights advocacy.'}
                  </p>
                </div>

                <div className="shrink-0 text-right">
                  <span className="text-[11px] font-mono text-slate-500 block">University of Haripur</span>
                  <span className="text-xs font-bold text-brand-green flex items-center gap-1 justify-end mt-1">
                    <span>Honor Roll</span>
                    <ChevronRight size={14} />
                  </span>
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>

    </div>
  );
}
