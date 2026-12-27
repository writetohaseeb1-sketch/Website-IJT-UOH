import React, { useState } from 'react';
import { ShieldAlert, CheckCircle2, Copy, Search, HelpCircle, FileText, ArrowRight } from 'lucide-react';
import TrackIssueModal from '../components/TrackIssueModal';

export default function StudentIssuesPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    department: 'Computer Science',
    semester: '1st Semester',
    contact: '',
    category: 'Academic',
    description: '',
    fileName: ''
  });

  const [submittedRef, setSubmittedRef] = useState(null);
  const [copied, setCopied] = useState(false);
  const [trackModalOpen, setTrackModalOpen] = useState(false);

  const departments = [
    'Computer Science & IT',
    'Software Engineering & Telecom',
    'Pharmacy (Pharm-D)',
    'Management Sciences & Business',
    'Basic & Applied Sciences',
    'Environmental Sciences',
    'Education & Humanities',
    'Medical & Health Sciences',
    'Other Department'
  ];

  const categories = [
    'Academic & Exam Affairs',
    'Hostel & Boarding Facilities',
    'Transport & Bus Routes',
    'Fee & Financial Concession Support',
    'Library & Campus Wi-Fi Facilities',
    'Campus Security & Student Rights',
    'Other General Suggestion / Complaint'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFormData(prev => ({ ...prev, fileName: e.target.files[0].name }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const newRef = `UOH-IJT-${new Date().getFullYear()}-${randomNum}`;
    
    const newIssue = {
      ref: newRef,
      fullName: formData.fullName,
      department: formData.department,
      semester: formData.semester,
      contact: formData.contact || 'N/A',
      category: formData.category,
      description: formData.description,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      status: 'Received — Under Review by Cabinet'
    };

    // Save to LocalStorage
    const existing = JSON.parse(localStorage.getItem('ijt_uoh_issues') || '[]');
    localStorage.setItem('ijt_uoh_issues', JSON.stringify([newIssue, ...existing]));

    setSubmittedRef(newRef);
  };

  const copyRef = () => {
    if (submittedRef) {
      navigator.clipboard.writeText(submittedRef);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const resetForm = () => {
    setSubmittedRef(null);
    setFormData({
      fullName: '',
      department: 'Computer Science & IT',
      semester: '1st Semester',
      contact: '',
      category: 'Academic & Exam Affairs',
      description: '',
      fileName: ''
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fade-in">
      
      {/* Header */}
      <div className="bg-brand-deep text-white p-8 sm:p-10 rounded-3xl border-b-4 border-brand-gold relative overflow-hidden shadow-xl text-center sm:text-left">
        <div className="absolute inset-0 bg-islamic-pattern opacity-20 pointer-events-none"></div>
        <div className="relative max-w-2xl space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-gold block">
            Campus Helpdesk & Resolution Portal
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Student Issues & Query Form
          </h1>
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-light">
            Experiencing academic, hostel, transport, or fee challenges at University of Haripur? Submit your problem here. Our chapter team reviews every query promptly.
          </p>
        </div>

        <div className="mt-4 pt-4 border-t border-brand-green/40 flex flex-wrap items-center justify-between gap-3 text-xs">
          <span className="text-slate-300">Have a tracking reference number already?</span>
          <button
            onClick={() => setTrackModalOpen(true)}
            className="px-4 py-2 rounded-xl bg-brand-gold text-brand-darkgreen font-bold flex items-center gap-1.5 hover:bg-yellow-400 shadow transition-all"
          >
            <Search size={14} />
            <span>Track Existing Query Status</span>
          </button>
        </div>
      </div>

      {/* CONFIRMATION CARD AFTER SUBMISSION */}
      {submittedRef ? (
        <div className="bg-white dark:bg-brand-darkcard p-8 sm:p-12 rounded-3xl border-2 border-brand-gold shadow-2xl text-center space-y-6 animate-fade-in">
          <div className="w-16 h-16 bg-green-100 text-green-600 dark:bg-green-950 dark:text-green-400 rounded-full flex items-center justify-center mx-auto shadow-inner">
            <CheckCircle2 size={36} />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-extrabold text-brand-darkgreen dark:text-emerald-400">
              Your Issue Has Been Received Successfully!
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-lg mx-auto">
              Our University of Haripur student welfare cabinet will review your query and take necessary administrative action soon.
            </p>
          </div>

          {/* Reference Box */}
          <div className="bg-slate-50 dark:bg-brand-darkbg p-6 rounded-2xl border border-brand-green/30 max-w-md mx-auto space-y-2">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest block">
              Your Unique Tracking Reference Number
            </span>
            <div className="flex items-center justify-center gap-3">
              <span className="font-mono text-xl sm:text-2xl font-extrabold text-brand-gold">
                {submittedRef}
              </span>
              <button
                onClick={copyRef}
                className="p-2 rounded-lg bg-brand-green text-white hover:bg-brand-darkgreen transition-colors text-xs font-bold flex items-center gap-1"
                title="Copy reference code"
              >
                <Copy size={14} />
                <span>{copied ? 'Copied!' : 'Copy'}</span>
              </button>
            </div>
            <p className="text-[11px] text-slate-400">
              Keep this code safe to check your issue resolution status anytime.
            </p>
          </div>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => setTrackModalOpen(true)}
              className="px-6 py-2.5 rounded-xl bg-brand-green text-white font-bold text-xs flex items-center gap-1.5 shadow hover:bg-brand-darkgreen"
            >
              <Search size={14} />
              <span>Track Issue Now</span>
            </button>
            <button
              onClick={resetForm}
              className="px-6 py-2.5 rounded-xl bg-slate-100 dark:bg-brand-darkbg text-slate-700 dark:text-slate-200 font-bold text-xs hover:bg-slate-200"
            >
              Submit Another Query
            </button>
          </div>
        </div>
      ) : (
        /* SUBMISSION FORM */
        <form onSubmit={handleSubmit} className="bg-white dark:bg-brand-darkcard p-6 sm:p-10 rounded-3xl border border-slate-200 dark:border-brand-green/30 shadow-xl space-y-6">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            {/* Full Name */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="fullName"
                required
                placeholder="e.g. Muhammad Haseeb"
                value={formData.fullName}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-brand-darkbg text-slate-900 dark:text-slate-100 text-sm focus:ring-2 focus:ring-brand-green outline-none"
              />
            </div>

            {/* Contact Phone / Email */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                Email or WhatsApp Phone <span className="text-slate-400 font-normal">(Optional)</span>
              </label>
              <input
                type="text"
                name="contact"
                placeholder="e.g. 03001234567 or email@uoh.edu.pk"
                value={formData.contact}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-brand-darkbg text-slate-900 dark:text-slate-100 text-sm focus:ring-2 focus:ring-brand-green outline-none"
              />
            </div>

            {/* Department */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                Department / Faculty <span className="text-red-500">*</span>
              </label>
              <select
                name="department"
                value={formData.department}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-brand-darkbg text-slate-900 dark:text-slate-100 text-sm focus:ring-2 focus:ring-brand-green outline-none font-medium cursor-pointer"
              >
                {departments.map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            {/* Semester */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                Current Semester / Year <span className="text-red-500">*</span>
              </label>
              <select
                name="semester"
                value={formData.semester}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-brand-darkbg text-slate-900 dark:text-slate-100 text-sm focus:ring-2 focus:ring-brand-green outline-none font-medium cursor-pointer"
              >
                {['1st Semester', '2nd Semester', '3rd Semester', '4th Semester', '5th Semester', '6th Semester', '7th Semester', '8th Semester', 'Postgraduate / MPhil'].map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

          </div>

          {/* Category of Issue */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
              Category of Issue <span className="text-red-500">*</span>
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-brand-darkbg text-slate-900 dark:text-slate-100 text-sm focus:ring-2 focus:ring-brand-green outline-none font-medium cursor-pointer"
            >
              {categories.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          {/* Detailed Description */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
              Detailed Description of Problem / Suggestion <span className="text-red-500">*</span>
            </label>
            <textarea
              name="description"
              required
              rows={5}
              placeholder="Please describe your campus problem, location, or issue details clearly so our team can assist effectively..."
              value={formData.description}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-brand-darkbg text-slate-900 dark:text-slate-100 text-sm focus:ring-2 focus:ring-brand-green outline-none leading-relaxed"
            />
          </div>

          {/* Optional Attachment */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
              Optional Image / Document Attachment
            </label>
            <div className="flex items-center gap-3">
              <label className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-brand-darkbg text-slate-700 dark:text-slate-300 text-xs font-bold cursor-pointer border border-slate-300 dark:border-slate-700 hover:bg-slate-200">
                <span>Choose File</span>
                <input type="file" onChange={handleFileChange} className="hidden" />
              </label>
              <span className="text-xs text-slate-500">
                {formData.fileName || 'No file selected'}
              </span>
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-4">
            <button
              type="submit"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-bold text-sm bg-brand-maroon hover:bg-brand-crimson text-white shadow-lg transition-all duration-300 flex items-center justify-center gap-2 border border-brand-gold/40"
            >
              <ShieldAlert size={18} className="text-brand-gold" />
              <span>Submit Issue to IJT Cabinet</span>
            </button>
          </div>

        </form>
      )}

      {/* TRACK MODAL */}
      <TrackIssueModal
        isOpen={trackModalOpen}
        onClose={() => setTrackModalOpen(false)}
      />

    </div>
  );
}
