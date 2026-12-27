import React, { useState, useEffect } from 'react';
import { ShieldAlert, Image, Users, HeartHandshake, Award, BookOpen, ChevronRight, Facebook, Instagram, ExternalLink, Calendar, Clock, MapPin, Sparkles, UserPlus } from 'lucide-react';
import StatCard from '../components/StatCard';
import ActivityCard from '../components/ActivityCard';
import activitiesData from '../data/activitiesData.json';

export default function HomePage({ setActiveTab, onSelectActivity }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [pakTime, setPakTime] = useState('');
  const [pakDate, setPakDate] = useState('');

  // Live Pakistani Clock & Date effect
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Format time in Pakistani Time (Asia/Karachi)
      const timeStr = now.toLocaleTimeString('en-US', {
        timeZone: 'Asia/Karachi',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      });
      const dateStr = now.toLocaleDateString('en-US', {
        timeZone: 'Asia/Karachi',
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      });
      setPakTime(timeStr);
      setPakDate(dateStr);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const heroSlides = [
    {
      id: 1,
      image: '/hero-gaza.jpg',
      mottoUrdu: '"اللہ اور اس کے رسول صلی اللہ علیہ وسلم کے بتائے ہوئے اصولوں کے مطابق',
      highlight1: 'انسانی زندگی',
      mottoUrdu2: 'کی تعمیر کے ذریعے',
      highlight2: 'رضائے الہیٰ کا حصول۔"',
      verticalTag: 'The LARGEST Student ORGANIZATION',
      subtitle: 'Justice for Gaza March — University of Haripur Main Academic Building Campus'
    },
    {
      id: 2,
      image: '/media/photos/item_photo_1.jpg',
      mottoUrdu: '"طلبہ کے حقوق، تعلیمی فلاح اور اخلاقی تربیت کا',
      highlight1: 'اہم ترین پلیٹ فارم',
      mottoUrdu2: 'یونیورسٹی آف ہری پور میں',
      highlight2: 'خدمت کا تسلسل۔"',
      verticalTag: 'FAITH • CHARACTER • LEADERSHIP',
      subtitle: 'Annual Grand Campus Ramadan Iftar & Student Support Drives at UOH'
    },
    {
      id: 3,
      image: '/media/photos/item_photo_2.jpg',
      mottoUrdu: '"تعلیمی اصلاحات، ہاسٹل مسائل اور طالب علم کے حقوق کے لیے',
      highlight1: 'استوار جدوجہد',
      mottoUrdu2: 'جامعہ ہری پور کے ہر',
      highlight2: 'طالب علم کی آواز۔"',
      verticalTag: 'STUDENT ADVOCACY & WELFARE',
      subtitle: 'Academic Dialogue & Charter Submissions with UOH Vice Chancellor Secretariat'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % heroSlides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const slide = heroSlides[currentSlide];
  const featuredActivities = activitiesData.slice(0, 3);
  const fbLink1 = "https://www.facebook.com/share/1FLKWWBYf4/";
  const fbLink2 = "https://www.facebook.com/share/1D73w2ppzU/";

  return (
    <div className="space-y-16 animate-fade-in pb-12 bg-slate-950 text-slate-100">
      
      {/* HERO SECTION WITH AUTHENTIC GAZA MARCH HERO IMAGE */}
      <section className="relative w-full min-h-[560px] sm:min-h-[640px] bg-slate-950 overflow-hidden flex items-center justify-center border-b-4 border-brand-gold">
        
        {/* Background Image Carousel with balanced opacity so march students & UOH building are visible */}
        <div className="absolute inset-0 z-0">
          <img 
            src={slide.image} 
            alt="Justice for Gaza March UOH" 
            className="w-full h-full object-cover object-center filter brightness-[0.55] transition-all duration-1000 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-black/75"></div>
          <div className="absolute inset-0 bg-islamic-pattern opacity-10 pointer-events-none"></div>
        </div>

        {/* Left Vertical Indicator Box */}
        <div className="absolute left-0 top-0 bottom-0 z-20 w-16 sm:w-20 bg-brand-green/90 backdrop-blur-md flex flex-col justify-between items-center py-6 border-r border-brand-gold/40">
          {/* Top emblem */}
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center p-1 border border-brand-gold">
            <img src="/logo-ijt.jpg" alt="IJT" className="w-full h-full object-contain rounded-full" />
          </div>

          {/* Vertical Rotated Text */}
          <div className="rotate-[-90deg] whitespace-nowrap tracking-wider font-extrabold text-white text-xs sm:text-sm uppercase flex items-center gap-2">
            <span className="text-brand-gold font-bold">The</span>
            <span>LARGEST</span>
            <span className="text-red-400">Student</span>
            <span>ORGANIZATION</span>
          </div>

          {/* Slide Numbers & Dot Selectors */}
          <div className="flex flex-col items-center gap-2 text-white text-[11px] font-mono font-bold">
            <div className="flex flex-col gap-1.5 my-2">
              {heroSlides.map((s, idx) => (
                <button
                  key={s.id}
                  onClick={() => setCurrentSlide(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    currentSlide === idx ? 'bg-brand-gold scale-125 ring-2 ring-white' : 'bg-white/40 hover:bg-white'
                  }`}
                  aria-label={`Slide ${idx + 1}`}
                />
              ))}
            </div>
            <span>0{currentSlide + 1}</span>
            <span className="text-slate-400 text-[9px]">0{heroSlides.length}</span>
          </div>
        </div>

        {/* Hero Center Urdu Motto Banner */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-12 ml-16 sm:ml-24 text-center space-y-6 py-12">
          
          {/* Urdu Quranic / Mission Calligraphy Banner */}
          <div className="space-y-4 animate-fade-in">
            <h2 className="font-urdu text-2xl sm:text-4xl md:text-5xl lg:text-6xl text-white leading-relaxed tracking-wide drop-shadow-2xl">
              {slide.mottoUrdu}{' '}
              <span className="inline-block bg-red-600 text-white px-3 sm:px-4 py-1 rounded-xl shadow-xl border border-red-400 transform -rotate-1 font-bold my-1">
                {slide.highlight1}
              </span>{' '}
              {slide.mottoUrdu2}{' '}
              <span className="inline-block bg-red-700 text-white px-3 sm:px-4 py-1 rounded-xl shadow-xl border border-red-400 transform rotate-1 font-bold my-1">
                {slide.highlight2}
              </span>
            </h2>

            <p className="text-xs sm:text-base text-slate-200 font-sans max-w-2xl mx-auto font-light leading-relaxed pt-2">
              {slide.subtitle}
            </p>
          </div>

          {/* Action CTAs */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => { setActiveTab('contact'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="px-6 py-3.5 rounded-xl font-bold text-sm bg-red-600 hover:bg-red-700 text-white shadow-lg transition-all transform hover:scale-105 flex items-center gap-2 border border-red-400"
            >
              <UserPlus size={18} />
              <span>Join IJT UOH Chapter</span>
            </button>

            <button
              onClick={() => { setActiveTab('issues'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="px-6 py-3.5 rounded-xl font-bold text-sm bg-slate-900/90 hover:bg-black text-brand-gold shadow-lg transition-all border border-brand-gold flex items-center gap-2"
            >
              <ShieldAlert size={18} />
              <span>Submit Student Query</span>
            </button>

            <button
              onClick={() => { setActiveTab('gallery'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="px-6 py-3.5 rounded-xl font-bold text-sm bg-brand-green hover:bg-brand-darkgreen text-white shadow-lg transition-all flex items-center gap-2"
            >
              <Image size={18} />
              <span>Explore Gallery</span>
            </button>
          </div>

        </div>

        {/* Bottom Right Live Pakistani Date & Time Badge */}
        <div className="absolute right-4 bottom-4 z-20 bg-slate-900/95 backdrop-blur-md px-4 py-2 rounded-xl border border-brand-gold/50 text-xs font-semibold text-slate-100 shadow-2xl flex flex-col sm:flex-row items-center gap-2 sm:gap-3">
          <div className="flex items-center gap-1.5 text-brand-gold font-mono font-bold">
            <Clock size={14} className="text-brand-gold animate-pulse" />
            <span>{pakTime || '11:41 PM PKT'}</span>
          </div>
          <span className="hidden sm:inline text-slate-600">|</span>
          <div className="flex items-center gap-1.5 text-slate-200">
            <Calendar size={14} className="text-brand-green" />
            <span>{pakDate || 'Tuesday, September 8, 2026'}</span>
          </div>
        </div>

      </section>

      {/* QUICK STATS BAR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Our Campus Impact at a Glance
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Serving students at University of Haripur through consistent welfare and advocacy
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            icon={Award}
            title="Years Active"
            value="77+ Nationwide"
            subtitle="12+ Years at UOH Chapter"
            highlight={true}
          />
          <StatCard
            icon={Users}
            title="Students Reached"
            value="15,000+"
            subtitle="Campus orientation & guidance"
          />
          <StatCard
            icon={HeartHandshake}
            title="Events & Campaigns"
            value="250+"
            subtitle="Seminars, Fairs & Rallies"
          />
          <StatCard
            icon={BookOpen}
            title="Welfare Projects"
            value="100+"
            subtitle="Iftar drives, book fairs & relief"
          />
        </div>
      </section>

      {/* FEATURED ACTIVITIES PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-brand-gold block mb-1">
              Campus Highlights
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Featured Activities & Campaigns
            </h2>
          </div>
          <button
            onClick={() => { setActiveTab('activities'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="flex items-center gap-1.5 text-sm font-bold text-brand-gold hover:underline"
          >
            <span>Explore All Activities</span>
            <ChevronRight size={16} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredActivities.map((act) => (
            <ActivityCard key={act.id} activity={act} onSelect={onSelectActivity} />
          ))}
        </div>
      </section>

      {/* VISION & 5-POINTS PROGRAM TEASER */}
      <section className="bg-slate-900 py-12 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-gold block mb-1">
              Guiding Philosophy
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              The Five Points Program of IJT
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm mt-2">
              Our vision nationwide and at the University of Haripur rests upon five core pillars of student development.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {[
              { num: '01', title: 'Empowering Youth', desc: 'Understanding Islam & heritage' },
              { num: '02', title: 'Building Leadership', desc: 'Character building & platform' },
              { num: '03', title: 'Developing Skills', desc: 'Modern & traditional mastery' },
              { num: '04', title: 'Student Rights', desc: 'Fair education & welfare advocacy' },
              { num: '05', title: 'Just Society', desc: 'Islamic welfare & social equality' },
            ].map((p, idx) => (
              <div 
                key={idx}
                className="bg-slate-800 p-5 rounded-2xl border border-slate-700 shadow hover:shadow-lg transition-all text-center space-y-2 group"
              >
                <div className="w-10 h-10 mx-auto rounded-full bg-brand-green/30 text-brand-gold font-extrabold font-mono text-sm flex items-center justify-center group-hover:bg-brand-green group-hover:text-white transition-colors">
                  {p.num}
                </div>
                <h3 className="font-bold text-sm text-white group-hover:text-brand-gold transition-colors">
                  {p.title}
                </h3>
                <p className="text-[11px] text-slate-400">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <button
              onClick={() => { setActiveTab('about'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="inline-flex items-center gap-2 text-xs font-bold text-brand-gold hover:underline"
            >
              <span>Read Full Vision & Mission Details</span>
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </section>

      {/* LIVE SOCIAL MEDIA FEED BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-brand-deep via-brand-darkgreen to-brand-green text-white p-8 rounded-3xl border-2 border-brand-gold/40 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-red-600/40 text-red-200 font-bold text-[11px] uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-red-400 animate-ping"></span>
              <span>Live Updates & Coverage</span>
            </div>
            <h3 className="text-2xl font-extrabold text-white">
              Stay Connected on Social Media
            </h3>
            <p className="text-xs text-slate-200 leading-relaxed">
              For real-time photos, event videos, press releases, and instant campus notifications, follow official Islami Jamiat-e-Talaba Facebook and Instagram channels.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={fbLink1}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow transition-all"
            >
              <Facebook size={16} />
              <span>Official Facebook (Page 1)</span>
              <ExternalLink size={12} />
            </a>

            <a
              href={fbLink2}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-800 hover:bg-blue-900 text-white font-bold text-xs shadow transition-all"
            >
              <Facebook size={16} />
              <span>Facebook (Page 2)</span>
              <ExternalLink size={12} />
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
