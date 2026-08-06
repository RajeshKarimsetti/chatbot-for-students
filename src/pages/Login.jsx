import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import { Bot, User, ShieldAlert, KeyRound, LogIn } from 'lucide-react';

export default function Login() {
  const [roleMode, setRoleMode] = useState('student'); // 'student' or 'admin'
  const [identifier, setIdentifier] = useState('student@institution.edu');
  const [password, setPassword] = useState('student123');
  const [errorMsg, setErrorMsg] = useState('');
  const { loginStudent, loginAdmin, loading } = useAuth();
  const navigate = useNavigate();

  const handleRoleToggle = (mode) => {
    setRoleMode(mode);
    setErrorMsg('');
    if (mode === 'student') {
      setIdentifier('student@institution.edu');
      setPassword('student123');
    } else {
      setIdentifier('admin');
      setPassword('admin123');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    let res;
    if (roleMode === 'student') {
      res = await loginStudent(identifier, password);
    } else {
      res = await loginAdmin(identifier, password);
    }

    if (res.success) {
      if (roleMode === 'admin') {
        navigate('/admin/dashboard');
      } else {
        navigate('/chatbot');
      }
    } else {
      setErrorMsg(res.error || 'Authentication failed. Please check credentials.');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white">
      <Navbar />

      <main className="flex-1 flex items-center justify-center p-4 sm:p-6">
        <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 p-8">
          
          <div className="text-center space-y-2 mb-6">
            <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center mx-auto shadow-md">
              <Bot className="w-7 h-7" />
            </div>
            <h2 className="text-2xl font-bold tracking-tight">Institution Portal Login</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">Access student chatbot & academic records</p>
          </div>

          {/* Role Toggle Selector */}
          <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl mb-6">
            <button
              type="button"
              onClick={() => handleRoleToggle('student')}
              className={`py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center space-x-1.5 ${
                roleMode === 'student'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <User className="w-4 h-4" />
              <span>Student Login</span>
            </button>
            <button
              type="button"
              onClick={() => handleRoleToggle('admin')}
              className={`py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center space-x-1.5 ${
                roleMode === 'admin'
                  ? 'bg-indigo-700 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <ShieldAlert className="w-4 h-4" />
              <span>Admin Portal</span>
            </button>
          </div>

          {errorMsg && (
            <div className="p-3 mb-4 rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs font-medium">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
                {roleMode === 'student' ? 'Email Address or Roll Number' : 'Admin Username or Email'}
              </label>
              <input
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                  Password
                </label>
                {roleMode === 'student' && (
                  <Link to="/forgot-password" className="text-xs text-blue-600 dark:text-blue-400 hover:underline">
                    Forgot Password?
                  </Link>
                )}
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md transition-all flex items-center justify-center space-x-2"
            >
              <LogIn className="w-5 h-5" />
              <span>{loading ? 'Authenticating...' : `Login as ${roleMode === 'student' ? 'Student' : 'Administrator'}`}</span>
            </button>
          </form>

          {roleMode === 'student' && (
            <div className="mt-6 text-center text-xs text-slate-500">
              Don't have a student account?{' '}
              <Link to="/register" className="font-bold text-blue-600 dark:text-blue-400 hover:underline">
                Register Here
              </Link>
            </div>
          )}

          <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-400 text-center">
            Demo Credentials — Student: <code className="text-blue-600 font-mono">student@institution.edu / student123</code> | Admin: <code className="text-indigo-600 font-mono">admin / admin123</code>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
