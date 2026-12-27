import React from 'react';
import { BookOpen, ShieldCheck, Award, Heart, Scale, ExternalLink, Calendar, Users, Target } from 'lucide-react';

export default function AboutPage() {
  const fivePoints = [
    {
      id: 1,
      num: '01',
      title: 'Empowering Youth',
      icon: Users,
      subtitle: 'Understanding Islam & Islamic Heritage',
      desc: 'Helping students understand the true essence of Islam, developing strong moral character, and deepening their appreciation of Islamic heritage and spiritual identity.'
    },
    {
      id: 2,
      num: '02',
      title: 'Building Leadership',
      icon: Target,
      subtitle: 'Preparing Youth for National & Global Leadership',
      desc: 'Providing a constructive platform where students gain organizational, administrative, public speaking, and ethical decision-making skills to lead society with integrity.'
    },
    {
      id: 3,
      num: '03',
      title: 'Developing Skills',
      icon: Award,
      subtitle: 'Combining Modern & Traditional Knowledge',
      desc: 'Promoting holistic growth — intellectual, physical, mental, and spiritual — by combining cutting-edge modern science, technology, and academic research with timeless divine wisdom.'
    },
    {
      id: 4,
      num: '04',
      title: 'Fighting for Student Rights',
      icon: ShieldCheck,
      subtitle: 'Advocating for Fair Education & Campus Welfare',
      desc: 'Standing at the forefront of student advocacy — fighting for accessible tuition fees, hostel improvements, transport facilities, library resources, and fair examination policies.'
    },
    {
      id: 5,
      num: '05',
      title: 'Creating a Just Society',
      icon: Scale,
      subtitle: 'Building an Islamic Welfare State',
      desc: 'Working towards an Islamic welfare society based on justice, equity, and human dignity — completely free of corruption, political exploitation, and economic injustice.'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12 animate-fade-in">
      
      {/* PAGE TITLE HEADER */}
      <div className="bg-brand-deep text-white p-8 sm:p-12 rounded-3xl border-b-4 border-brand-gold relative overflow-hidden shadow-xl">
        <div className="absolute inset-0 bg-islamic-pattern opacity-20 pointer-events-none"></div>
        <div className="relative max-w-3xl space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-gold block">
            Vision & Mission Statement
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            About Islami Jamiat-e-Talaba
          </h1>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-light">
            Pakistan’s premier, largest, and most influential student organization — dedicated to nurturing faith, character, leadership, and student rights.
          </p>
        </div>
      </div>

      {/* FOUNDING HISTORY & CORE MISSION */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
        
        {/* Founding History Card */}
        <div className="bg-white dark:bg-brand-darkcard p-8 rounded-3xl border border-slate-200 dark:border-brand-green/30 shadow-lg flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-2xl bg-brand-green/10 text-brand-green dark:bg-brand-green/30 dark:text-brand-gold">
                <Calendar size={24} />
              </div>
              <div>
                <span className="text-xs font-mono font-bold text-brand-gold uppercase">History & Origin</span>
                <h3 className="text-xl font-extrabold text-brand-darkgreen dark:text-emerald-400">
                  Founded 23 December 1947
                </h3>
              </div>
            </div>
            <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed mb-4">
              Islami Jamiat-e-Talaba was established on <strong>23 December 1947 in Lahore</strong> by a pioneering group of 25 dedicated students shortly after the independence of Pakistan.
            </p>
            <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed">
              Over the past seven decades, IJT has grown to become the largest and most influential student movement in Pakistan, with active chapters across thousands of colleges, universities, and technical institutes nationwide.
            </p>
          </div>
          
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 text-xs font-semibold text-brand-gold flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-brand-gold"></span>
            <span>77+ Years of Unbroken Educational & Student Service</span>
          </div>
        </div>

        {/* Core Mission Statement Card */}
        <div className="bg-gradient-to-br from-brand-green to-brand-darkgreen text-white p-8 rounded-3xl border border-brand-gold/40 shadow-xl flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-2xl bg-white/10 text-brand-gold">
                <Heart size={24} />
              </div>
              <div>
                <span className="text-xs font-mono font-bold text-brand-gold uppercase">Core Objective</span>
                <h3 className="text-xl font-extrabold text-white">
                  Mission & Faith Purpose
                </h3>
              </div>
            </div>
            <p className="text-slate-100 text-sm leading-relaxed mb-4 font-light">
              To seek the supreme pleasure of <strong>Allah (SWT)</strong> through holistic human capital development — guiding the youth in accordance with the Holy Quran and Sunnah as taught by Prophet Muhammad (PBUH).
            </p>
            <p className="text-slate-100 text-sm leading-relaxed font-light">
              We believe education must serve both worldly excellence and eternal spiritual salvation, producing graduates who excel in their professional careers while maintaining pristine moral character.
            </p>
          </div>

          <div className="pt-4 border-t border-white/20 text-xs font-semibold text-brand-gold">
            <span>Quran & Sunnah as the Ultimate Source of Guidance</span>
          </div>
        </div>

      </div>

      {/* THE FIVE POINTS PROGRAM SECTION */}
      <div className="space-y-6">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-gold block">
            Organizational Pillars
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-darkgreen dark:text-emerald-400">
            The "Five Points" Program
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm">
            Every initiative led by IJT — nationwide and at the University of Haripur — aligns with these five guiding principles.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {fivePoints.map((point) => {
            const Icon = point.icon;
            return (
              <div
                key={point.id}
                className="bg-white dark:bg-brand-darkcard p-6 rounded-2xl border border-slate-200 dark:border-brand-green/30 shadow-md hover:shadow-xl transition-all space-y-3 group"
              >
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-xl bg-brand-green/10 text-brand-green dark:bg-brand-green/30 dark:text-brand-gold group-hover:bg-brand-green group-hover:text-white transition-colors">
                    <Icon size={22} />
                  </div>
                  <span className="text-xs font-mono font-extrabold text-brand-gold bg-brand-green/10 dark:bg-brand-green/20 px-2.5 py-1 rounded-full">
                    Pillar {point.num}
                  </span>
                </div>

                <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-lg group-hover:text-brand-green dark:group-hover:text-emerald-400 transition-colors">
                  {point.title}
                </h3>
                <p className="text-xs font-bold text-brand-gold uppercase tracking-wider">
                  {point.subtitle}
                </p>
                <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed">
                  {point.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* NATIONWIDE VISION VS CHAPTER SCOPE NOTE */}
      <div className="bg-amber-50 dark:bg-amber-950/40 border-2 border-brand-gold/50 rounded-3xl p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-3">
          <BookOpen className="text-brand-gold shrink-0" size={28} />
          <div>
            <h3 className="font-extrabold text-slate-900 dark:text-amber-300 text-lg">
              Nationwide Vision & Local Chapter Focus
            </h3>
            <p className="text-xs text-slate-600 dark:text-amber-200/80">
              Clarification regarding organizational structure and portal links
            </p>
          </div>
        </div>

        <p className="text-slate-700 dark:text-amber-100 text-xs sm:text-sm leading-relaxed">
          Please note that the overall Vision, Mission, and Five-Point Program of Islami Jamiat-e-Talaba are uniform nationwide. For comprehensive national policies, central publications, and historical archives, visit the national portal at{' '}
          <a
            href="https://jamiat.org.pk"
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand-green dark:text-brand-gold font-bold underline inline-flex items-center gap-1"
          >
            <span>jamiat.org.pk</span>
            <ExternalLink size={12} />
          </a>.
        </p>

        <p className="text-slate-700 dark:text-amber-100 text-xs sm:text-sm leading-relaxed font-semibold">
          This website serves specifically as the official digital portal for the <strong>University of Haripur Chapter</strong> — highlighting UOH campus activities, student welfare drives, hostel/transport assistance, local leadership, and student issue submissions.
        </p>
      </div>

    </div>
  );
}
