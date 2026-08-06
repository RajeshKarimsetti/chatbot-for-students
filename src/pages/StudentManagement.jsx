import React, { useState } from 'react';
import Navbar from '../components/common/Navbar';
import Sidebar from '../components/common/Sidebar';
import Footer from '../components/common/Footer';
import { Users, Search, CheckCircle, ShieldAlert, BookOpen } from 'lucide-react';

export default function StudentManagement() {
  const [students, setStudents] = useState([
    { id: 1, roll_number: '2023CSE001', full_name: 'Rahul Verma', email: 'student@institution.edu', department: 'Computer Science', course: 'B.Tech CSE', semester: 6, attendance: 88.5, is_active: true },
    { id: 2, roll_number: '2023CSE002', full_name: 'Priya Sharma', email: 'priya.sharma@institution.edu', department: 'Computer Science', course: 'B.Tech CSE', semester: 6, attendance: 92.0, is_active: true },
    { id: 3, roll_number: '2023ECE015', full_name: 'Amit Kumar', email: 'amit.kumar@institution.edu', department: 'Electronics & Comm', course: 'B.Tech ECE', semester: 4, attendance: 76.2, is_active: true },
    { id: 4, roll_number: '2023MECH009', full_name: 'Rohan Gupta', email: 'rohan.g@institution.edu', department: 'Mechanical Engg', course: 'B.Tech MECH', semester: 4, attendance: 68.0, is_active: false }
  ]);

  const [searchTerm, setSearchTerm] = useState('');

  const filteredStudents = students.filter(
    (s) => s.full_name.toLowerCase().includes(searchTerm.toLowerCase()) || s.roll_number.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white">
      <Navbar />

      <div className="flex-1 flex">
        <Sidebar mode="admin" />

        <main className="flex-1 p-6 space-y-6 max-w-7xl">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Student Account Management</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">View enrolled student records, attendance progress, and chatbot permissions</p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-base flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-600" /> Enrolled Students List ({students.length})
              </h3>

              <div className="relative w-64">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  placeholder="Search by name or roll..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 dark:bg-slate-800 text-slate-500 uppercase tracking-wider">
                  <tr>
                    <th className="p-3">Roll Number</th>
                    <th className="p-3">Full Name</th>
                    <th className="p-3">Email Address</th>
                    <th className="p-3">Course & Dept</th>
                    <th className="p-3">Semester</th>
                    <th className="p-3">Attendance</th>
                    <th className="p-3">Account Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {filteredStudents.map((s) => (
                    <tr key={s.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                      <td className="p-3 font-mono font-bold text-blue-600 dark:text-blue-400">{s.roll_number}</td>
                      <td className="p-3 font-semibold">{s.full_name}</td>
                      <td className="p-3 text-slate-500">{s.email}</td>
                      <td className="p-3">{s.course} ({s.department})</td>
                      <td className="p-3">Sem {s.semester}</td>
                      <td className="p-3">
                        <span className={`font-bold ${s.attendance >= 75 ? 'text-emerald-600' : 'text-rose-600'}`}>
                          {s.attendance}%
                        </span>
                      </td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          s.is_active ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300' : 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300'
                        }`}>
                          {s.is_active ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>

        </main>
      </div>

      <Footer />
    </div>
  );
}
