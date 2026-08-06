import React from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import { useAuth } from '../context/AuthContext';
import { User, BookOpen, Award, CheckCircle2, Clock, Mail, Phone, Calendar } from 'lucide-react';

export default function Profile() {
  const { user } = useAuth();

  const studentInfo = {
    rollNumber: '2023CSE001',
    fullName: user?.full_name || 'Rahul Verma',
    email: user?.email || 'student@institution.edu',
    department: 'Computer Science & Engineering',
    course: 'B.Tech in Computer Science',
    semester: 6,
    academicYear: '2025-2026',
    attendancePercentage: 88.5,
    cgpa: 8.75
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        
        {/* Profile Banner Header */}
        <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 rounded-2xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-5">
            <div className="w-20 h-20 rounded-2xl bg-blue-600 border-2 border-white/30 flex items-center justify-center font-bold text-3xl shadow-lg">
              {studentInfo.fullName.charAt(0)}
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">{studentInfo.fullName}</h1>
              <p className="text-blue-200 text-sm font-medium mt-1">Roll No: {studentInfo.rollNumber} • {studentInfo.course}</p>
              <div className="flex items-center gap-2 mt-2">
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold">
                  Active Student Status
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40 text-xs font-semibold">
                  Semester {studentInfo.semester}
                </span>
              </div>
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="flex items-center space-x-4 bg-white/10 backdrop-blur-md px-6 py-4 rounded-xl border border-white/10">
            <div className="text-center px-3 border-r border-white/20">
              <p className="text-xs text-blue-200 uppercase font-semibold">Attendance</p>
              <p className="text-2xl font-black text-emerald-400 mt-0.5">{studentInfo.attendancePercentage}%</p>
            </div>
            <div className="text-center px-3">
              <p className="text-xs text-blue-200 uppercase font-semibold">Current CGPA</p>
              <p className="text-2xl font-black text-amber-300 mt-0.5">{studentInfo.cgpa}</p>
            </div>
          </div>
        </div>

        {/* Detailed Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: Academic Enrollment */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="font-bold text-base flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <BookOpen className="w-5 h-5 text-blue-600" /> Academic Enrollment
            </h3>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-xs text-slate-400 font-semibold uppercase">Department</p>
                <p className="font-semibold text-slate-800 dark:text-slate-200">{studentInfo.department}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400 font-semibold uppercase">Degree Program</p>
                <p className="font-semibold text-slate-800 dark:text-slate-200">{studentInfo.course}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400 font-semibold uppercase">Academic Session</p>
                <p className="font-semibold text-slate-800 dark:text-slate-200">{studentInfo.academicYear}</p>
              </div>
            </div>
          </div>

          {/* Card 2: Contact Information */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="font-bold text-base flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <Mail className="w-5 h-5 text-indigo-600" /> Contact Details
            </h3>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-xs text-slate-400 font-semibold uppercase">Registered Email</p>
                <p className="font-semibold text-slate-800 dark:text-slate-200">{studentInfo.email}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400 font-semibold uppercase">Phone Number</p>
                <p className="font-semibold text-slate-800 dark:text-slate-200">+91-9876543210</p>
              </div>
              <div>
                <p className="text-xs text-slate-400 font-semibold uppercase">Hostel Room</p>
                <p className="font-semibold text-slate-800 dark:text-slate-200">Hostel Block A, Room 304</p>
              </div>
            </div>
          </div>

          {/* Card 3: Exam Eligibility Clearance */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="font-bold text-base flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <Award className="w-5 h-5 text-emerald-600" /> Examination Clearance
            </h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-emerald-600 dark:text-emerald-400 font-semibold text-sm">
                <CheckCircle2 className="w-5 h-5" />
                <span>Eligible for Spring 2026 Exams</span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Attendance threshold of 75% met across all registered subjects. No pending fee dues.
              </p>
            </div>
          </div>

        </div>

      </main>

      <Footer />
    </div>
  );
}
