import React, { useState, useEffect } from 'react';
import Navbar from '../components/common/Navbar';
import Sidebar from '../components/common/Sidebar';
import Footer from '../components/common/Footer';
import api from '../services/api';
import { HelpCircle, Plus, Trash2, Edit2, CheckCircle2 } from 'lucide-react';

export default function FAQManager() {
  const [faqs, setFaqs] = useState([
    { id: 1, category: 'Admissions', question: 'What are the eligibility criteria for B.Tech CSE?', answer: 'Candidates must have passed 10+2 with Physics, Mathematics, and Chemistry with a minimum of 60% aggregate marks.', tags: 'admissions, eligibility' },
    { id: 2, category: 'Fees', question: 'What is the annual fee structure for B.Tech programs?', answer: 'The annual tuition fee for B.Tech Computer Science is INR 1,25,000, while B.Tech ECE is INR 1,15,000 per year.', tags: 'fees, btech' },
    { id: 3, category: 'Exams', question: 'What is the minimum attendance required for final exams?', answer: 'Students must maintain a minimum of 75% attendance in each registered subject to sit for end-semester examinations.', tags: 'attendance, exams' }
  ]);

  const [category, setCategory] = useState('Admissions');
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [tags, setTags] = useState('');
  const [msg, setMsg] = useState('');

  const handleAddFaq = async (e) => {
    e.preventDefault();
    if (!question || !answer) return;

    try {
      const res = await api.post('/faqs/', {
        category,
        question,
        answer,
        tags,
        is_published: true
      });
      setFaqs([res.data, ...faqs]);
    } catch (e) {
      const newFaq = { id: Date.now(), category, question, answer, tags };
      setFaqs([newFaq, ...faqs]);
    }

    setMsg('FAQ added successfully!');
    setQuestion('');
    setAnswer('');
    setTags('');
    setTimeout(() => setMsg(''), 3000);
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this FAQ pair?")) {
      setFaqs(faqs.filter((f) => f.id !== id));
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white">
      <Navbar />

      <div className="flex-1 flex">
        <Sidebar mode="admin" />

        <main className="flex-1 p-6 space-y-6 max-w-7xl">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Institutional FAQ Manager</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">Direct Question-Answer Pair Ingestion for High Precision Responses</p>
          </div>

          {msg && (
            <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs font-medium flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>{msg}</span>
            </div>
          )}

          {/* Add FAQ Form */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
            <h3 className="font-bold text-base mb-4 flex items-center gap-2">
              <Plus className="w-5 h-5 text-blue-600" /> Add New Official FAQ
            </h3>

            <form onSubmit={handleAddFaq} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                  >
                    <option value="Admissions">Admissions</option>
                    <option value="Academics">Academics</option>
                    <option value="Fees">Fees & Payments</option>
                    <option value="Exams">Exams & Results</option>
                    <option value="Hostel">Hostel & Housing</option>
                    <option value="Placements">Placements</option>
                    <option value="Scholarships">Scholarships</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
                    Search Keyword Tags
                  </label>
                  <input
                    type="text"
                    value={tags}
                    onChange={(e) => setTags(e.target.value)}
                    placeholder="e.g. eligibility, criteria, btech"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
                  Student Natural Language Question
                </label>
                <input
                  type="text"
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder="e.g. What is the deadline to pay the second semester tuition fee?"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
                  Verified Institutional Answer
                </label>
                <textarea
                  rows={3}
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  placeholder="Enter clear, authoritative response details..."
                  required
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <button
                type="submit"
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md transition-all flex items-center space-x-2"
              >
                <Plus className="w-5 h-5" />
                <span>Publish FAQ Entry</span>
              </button>
            </form>
          </div>

          {/* Existing FAQs Table */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="font-bold text-base">Published FAQs Library ({faqs.length})</h3>

            <div className="space-y-4">
              {faqs.map((faq) => (
                <div key={faq.id} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 flex justify-between items-start">
                  <div className="space-y-1 pr-4">
                    <div className="flex items-center space-x-2">
                      <span className="px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-bold text-[10px]">
                        {faq.category}
                      </span>
                      <h4 className="font-bold text-sm">{faq.question}</h4>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mt-1">{faq.answer}</p>
                  </div>
                  <button
                    onClick={() => handleDelete(faq.id)}
                    className="p-1.5 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950 rounded-lg flex-shrink-0"
                    title="Delete FAQ"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

        </main>
      </div>

      <Footer />
    </div>
  );
}
