import React from 'react';
import { Bot, ShieldCheck, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 transition-colors mt-auto py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          
          <div className="flex items-center space-x-2 text-slate-700 dark:text-slate-300">
            <Bot className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <span className="font-bold text-sm">AI-Powered Student Query Chatbot</span>
            <span className="text-xs text-slate-400">| Educational Institution Edition</span>
          </div>

          <div className="flex items-center space-x-6 text-xs text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-emerald-500" /> JWT Secured REST API
            </span>
            <span>SQL Database</span>
            <span>FAISS RAG Powered</span>
          </div>

          <div className="text-xs text-slate-400 dark:text-slate-500 flex items-center gap-1">
            Built for Academic Excellence &copy; {new Date().getFullYear()}
          </div>
        </div>
      </div>
    </footer>
  );
}
