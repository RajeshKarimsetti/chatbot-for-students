import React from 'react';
import Navbar from '../components/common/Navbar';
import Sidebar from '../components/common/Sidebar';
import Footer from '../components/common/Footer';
import { BarChart3, TrendingUp, Cpu, Activity, MessageSquare } from 'lucide-react';

export default function Analytics() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white">
      <Navbar />

      <div className="flex-1 flex">
        <Sidebar mode="admin" />

        <main className="flex-1 p-6 space-y-6 max-w-7xl">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">AI Telemetry & Query Analytics</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">Deep insights into student intent patterns and vector retrieval confidence</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Avg Confidence Score</h3>
              <p className="text-3xl font-black text-blue-600 dark:text-blue-400">92.8%</p>
              <p className="text-xs text-slate-500">Based on 420 natural language query resolutions</p>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Avg Latency</h3>
              <p className="text-3xl font-black text-emerald-600 dark:text-emerald-400">180 ms</p>
              <p className="text-xs text-slate-500">Sentence Transformer + FAISS vector lookup speed</p>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Fallback Rate</h3>
              <p className="text-3xl font-black text-indigo-600 dark:text-indigo-400">4.2%</p>
              <p className="text-xs text-slate-500">Queries directed to polite department contact fallback</p>
            </div>

          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="font-bold text-base flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-indigo-600" /> Historical Query Log Telemetry
            </h3>
            
            <div className="space-y-3">
              {[
                { query: "What is the fee structure for B.Tech Computer Science?", category: "Fees", confidence: 0.96, source: "Verified FAQ" },
                { query: "When do end semester examinations begin?", category: "Exams", confidence: 0.94, source: "Vector Handbook Index" },
                { query: "How do I apply for merit scholarship fee waivers?", category: "Scholarships", confidence: 0.92, source: "Verified FAQ" },
                { query: "What are the hostel entry curfew timings?", category: "Hostel", confidence: 0.95, source: "Hostel Rules PDF" },
              ].map((item, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/80 flex items-center justify-between text-xs">
                  <div>
                    <span className="px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-bold mr-2 text-[10px]">
                      {item.category}
                    </span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">"{item.query}"</span>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-emerald-600 dark:text-emerald-400 mr-3">Score: {item.confidence}</span>
                    <span className="text-slate-400">{item.source}</span>
                  </div>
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
