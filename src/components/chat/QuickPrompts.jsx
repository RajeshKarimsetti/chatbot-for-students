import React from 'react';
import { Sparkles, DollarSign, Calendar, BookOpen, Building } from 'lucide-react';

export default function QuickPrompts({ onSelectPrompt }) {
  const prompts = [
    { label: "B.Tech CSE Fee Structure", icon: DollarSign, text: "What is the annual fee structure for B.Tech Computer Science?" },
    { label: "End Semester Exam Schedule", icon: Calendar, text: "When do end-semester examinations begin?" },
    { label: "Min Attendance Required", icon: BookOpen, text: "What is the minimum attendance percentage to write exams?" },
    { label: "Hostel Rules & Curfew", icon: Building, text: "What are the hostel fee details and evening curfew timing?" },
    { label: "Campus Placement Statistics", icon: Sparkles, text: "What is the average placement package and top recruiting companies?" },
  ];

  return (
    <div className="flex items-center space-x-2 overflow-x-auto py-2 scrollbar-none">
      {prompts.map((p, idx) => {
        const Icon = p.icon;
        return (
          <button
            key={idx}
            onClick={() => onSelectPrompt(p.text)}
            className="flex-shrink-0 flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 hover:bg-blue-100 dark:hover:bg-blue-900 transition-all hover:scale-105"
          >
            <Icon className="w-3.5 h-3.5" />
            <span>{p.label}</span>
          </button>
        );
      })}
    </div>
  );
}
