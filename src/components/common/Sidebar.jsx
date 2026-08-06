import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  UploadCloud, 
  HelpCircle, 
  Users, 
  BarChart3, 
  FileText, 
  Settings, 
  Bot, 
  BookOpen, 
  Bell
} from 'lucide-react';

export default function Sidebar({ mode = 'admin' }) {
  const adminLinks = [
    { to: '/admin/dashboard', label: 'Dashboard Overview', icon: LayoutDashboard },
    { to: '/admin/upload', label: 'Upload Documents', icon: UploadCloud },
    { to: '/admin/faqs', label: 'FAQ Manager', icon: HelpCircle },
    { to: '/admin/students', label: 'Student Management', icon: Users },
    { to: '/admin/analytics', label: 'Query Analytics', icon: BarChart3 },
    { to: '/admin/settings', label: 'System Settings', icon: Settings },
  ];

  const studentLinks = [
    { to: '/chatbot', label: 'Ask AI Chatbot', icon: Bot },
    { to: '/profile', label: 'My Academic Profile', icon: Users },
  ];

  const links = mode === 'admin' ? adminLinks : studentLinks;

  return (
    <aside className="w-64 flex-shrink-0 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 hidden md:flex flex-col min-h-[calc(100vh-4rem)]">
      <div className="p-4 border-b border-slate-100 dark:border-slate-800">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
          {mode === 'admin' ? 'Administrator Suite' : 'Student Portal'}
        </h2>
      </div>
      
      <nav className="p-3 space-y-1 flex-1">
        {links.map((link) => {
          const Icon = link.icon;
          return (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `flex items-center space-x-3 px-3 py-2.5 rounded-lg font-medium text-sm transition-colors ${
                  isActive
                    ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/80 dark:text-blue-300 font-semibold'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-slate-200'
                }`
              }
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              <span>{link.label}</span>
            </NavLink>
          );
        })}
      </nav>

      {mode === 'admin' && (
        <div className="p-4 m-3 bg-gradient-to-br from-blue-900 to-indigo-900 rounded-xl text-white">
          <p className="text-xs font-semibold text-blue-200 uppercase tracking-wide">RAG Engine</p>
          <p className="text-sm font-bold mt-1">FAISS + MiniLM Vector Store</p>
          <p className="text-[11px] text-blue-300 mt-0.5">Status: Active & Synchronized</p>
        </div>
      )}
    </aside>
  );
}
