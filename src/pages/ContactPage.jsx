import React, { useState } from 'react';
import { Mail, Phone, MapPin, Facebook, Instagram, ExternalLink, UserPlus, CheckCircle2, Send } from 'lucide-react';

export default function ContactPage() {
  const [joinData, setJoinData] = useState({
    name: '',
    dept: '',
    rollNo: '',
    phone: '',
    interest: 'Event Management & Logistics'
  });

  const [registered, setRegistered] = useState(false);

  const fbLink1 = "https://www.facebook.com/share/1FLKWWBYf4/";
  const fbLink2 = "https://www.facebook.com/share/1D73w2ppzU/";
  const nationalSite = "https://jamiat.org.pk";

  const handleJoinSubmit = (e) => {
    e.preventDefault();
    setRegistered(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12 animate-fade-in">
      
      {/* Header */}
      <div className="bg-brand-deep text-white p-8 sm:p-12 rounded-3xl border-b-4 border-brand-gold relative overflow-hidden shadow-xl">
        <div className="absolute inset-0 bg-islamic-pattern opacity-20 pointer-events-none"></div>
        <div className="relative max-w-3xl space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-gold block">
            Get in Touch & Join the Movement
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Contact & Join Us
          </h1>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-light">
            Have questions or want to join the University of Haripur Chapter of Islami Jamiat-e-Talaba? Reach out to our campus cabinet or register as a new member below.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        
        {/* LEFT COLUMN: CONTACT DETAILS & JOIN FORM */}
        <div className="space-y-8">
          
          {/* Chapter Contact Info */}
          <div className="bg-white dark:bg-brand-darkcard p-8 rounded-3xl border border-slate-200 dark:border-brand-green/30 shadow-lg space-y-6">
            <h2 className="text-xl font-extrabold text-brand-darkgreen dark:text-emerald-400">
              Chapter Helpdesk & Info
            </h2>
            
            <ul className="space-y-4 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              <li className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-brand-green/10 text-brand-green dark:bg-brand-green/30 dark:text-brand-gold shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <span className="font-bold text-slate-900 dark:text-slate-100 block">Main Campus Desk</span>
                  <span>University of Haripur, Main Campus, Hattar Road, Haripur, Khyber Pakhtunkhwa</span>
                </div>
              </li>

              <li className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-brand-green/10 text-brand-green dark:bg-brand-green/30 dark:text-brand-gold shrink-0">
                  <Mail size={18} />
                </div>
                <div>
                  <span className="font-bold text-slate-900 dark:text-slate-100 block">Chapter Email</span>
                  <a href="mailto:uoh.chapter@jamiat.org.pk" className="text-brand-green dark:text-brand-gold hover:underline">
                    uoh.chapter@jamiat.org.pk
                  </a>
                </div>
              </li>

              <li className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-brand-green/10 text-brand-green dark:bg-brand-green/30 dark:text-brand-gold shrink-0">
                  <Phone size={18} />
                </div>
                <div>
                  <span className="font-bold text-slate-900 dark:text-slate-100 block">Student Helpline / WhatsApp</span>
                  <a href="https://wa.me/923000000000" target="_blank" rel="noopener noreferrer" className="text-green-600 dark:text-green-400 hover:underline">
                    +92 (0300) 0000000 (WhatsApp)
                  </a>
                </div>
              </li>
            </ul>
          </div>

          {/* JOIN IJT UOH REGISTRATION FORM */}
          <div className="bg-gradient-to-br from-brand-green to-brand-darkgreen text-white p-8 rounded-3xl border border-brand-gold/40 shadow-xl space-y-6">
            <div className="flex items-center gap-3">
              <UserPlus size={24} className="text-brand-gold" />
              <div>
                <h2 className="text-xl font-extrabold text-white">Join IJT UOH Chapter</h2>
                <p className="text-xs text-slate-200">Become a member and contribute to campus welfare</p>
              </div>
            </div>

            {registered ? (
              <div className="bg-white/10 p-6 rounded-2xl border border-brand-gold/40 text-center space-y-3">
                <CheckCircle2 size={36} className="text-brand-gold mx-auto" />
                <h3 className="font-extrabold text-white text-lg">Registration Submitted!</h3>
                <p className="text-xs text-slate-200">
                  JazakAllah Khair for registering! Our membership coordinator will get in touch with you shortly.
                </p>
                <button
                  onClick={() => setRegistered(false)}
                  className="text-xs text-brand-gold underline font-bold"
                >
                  Register Another Student
                </button>
              </div>
            ) : (
              <form onSubmit={handleJoinSubmit} className="space-y-4 text-slate-900">
                <div>
                  <input
                    type="text"
                    required
                    placeholder="Full Name *"
                    value={joinData.name}
                    onChange={(e) => setJoinData({ ...joinData, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl text-xs bg-white border outline-none focus:ring-2 focus:ring-brand-gold"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Department *"
                    value={joinData.dept}
                    onChange={(e) => setJoinData({ ...joinData, dept: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl text-xs bg-white border outline-none focus:ring-2 focus:ring-brand-gold"
                  />
                  <input
                    type="text"
                    placeholder="Roll No / Semester"
                    value={joinData.rollNo}
                    onChange={(e) => setJoinData({ ...joinData, rollNo: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl text-xs bg-white border outline-none focus:ring-2 focus:ring-brand-gold"
                  />
                </div>

                <div>
                  <input
                    type="text"
                    required
                    placeholder="WhatsApp Phone Number *"
                    value={joinData.phone}
                    onChange={(e) => setJoinData({ ...joinData, phone: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl text-xs bg-white border outline-none focus:ring-2 focus:ring-brand-gold"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-brand-gold uppercase tracking-wider mb-1">
                    Primary Area of Interest:
                  </label>
                  <select
                    value={joinData.interest}
                    onChange={(e) => setJoinData({ ...joinData, interest: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl text-xs bg-white border outline-none focus:ring-2 focus:ring-brand-gold font-medium cursor-pointer"
                  >
                    <option value="Event Management & Logistics">Event Management & Logistics</option>
                    <option value="Social Service & Student Welfare">Social Service & Student Welfare</option>
                    <option value="IT, Media & Graphic Design">IT, Media & Graphic Design</option>
                    <option value="Islamic Study Circles & Dawah">Islamic Study Circles & Dawah</option>
                    <option value="Sports & Athletic Events">Sports & Athletic Events</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-brand-gold hover:bg-yellow-400 text-brand-darkgreen font-bold text-xs shadow-glow-gold transition-all flex items-center justify-center gap-2"
                >
                  <Send size={14} />
                  <span>Submit Membership Request</span>
                </button>
              </form>
            )}

          </div>

        </div>

        {/* RIGHT COLUMN: EMBEDDED MAP & SOCIAL CARDS */}
        <div className="space-y-8">
          
          {/* UOH Campus Map Card */}
          <div className="bg-white dark:bg-brand-darkcard p-6 rounded-3xl border border-slate-200 dark:border-brand-green/30 shadow-lg space-y-4">
            <h2 className="text-lg font-extrabold text-brand-darkgreen dark:text-emerald-400 flex items-center gap-2">
              <MapPin size={20} className="text-brand-gold" />
              <span>University of Haripur Location</span>
            </h2>

            <div className="w-full h-80 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 bg-slate-100">
              <iframe
                title="University of Haripur Map"
                src="https://maps.google.com/maps?q=University+of+Haripur+Hattar+Road+Haripur+Khyber+Pakhtunkhwa&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
            
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Main Campus located on Hattar Road, Haripur, Khyber Pakhtunkhwa, Pakistan.
            </p>
          </div>

          {/* Social Badges */}
          <div className="bg-slate-900 text-white p-8 rounded-3xl border border-brand-gold/40 shadow-xl space-y-4">
            <h3 className="text-lg font-extrabold text-white">
              Official Social Channels & National Portal
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <a
                href={fbLink1}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-2xl bg-blue-600/30 border border-blue-500/40 hover:bg-blue-600 transition-colors flex items-center gap-3"
              >
                <Facebook className="text-blue-400" size={20} />
                <div className="text-xs">
                  <span className="font-bold block">Facebook Page 1</span>
                  <span className="text-[11px] text-slate-300">Live event feeds</span>
                </div>
              </a>

              <a
                href={fbLink2}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-2xl bg-blue-700/30 border border-blue-600/40 hover:bg-blue-700 transition-colors flex items-center gap-3"
              >
                <Facebook className="text-blue-400" size={20} />
                <div className="text-xs">
                  <span className="font-bold block">Facebook Page 2</span>
                  <span className="text-[11px] text-slate-300">Media & highlights</span>
                </div>
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-2xl bg-pink-600/30 border border-pink-500/40 hover:bg-pink-600 transition-colors flex items-center gap-3"
              >
                <Instagram className="text-pink-400" size={20} />
                <div className="text-xs">
                  <span className="font-bold block">Instagram</span>
                  <span className="text-[11px] text-slate-300">Photo gallery</span>
                </div>
              </a>

              <a
                href={nationalSite}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-2xl bg-brand-gold/20 border border-brand-gold/40 hover:bg-brand-gold hover:text-brand-darkgreen transition-all flex items-center gap-3 text-brand-gold"
              >
                <ExternalLink size={20} />
                <div className="text-xs">
                  <span className="font-bold block">jamiat.org.pk</span>
                  <span className="text-[11px] text-slate-300">National portal</span>
                </div>
              </a>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
