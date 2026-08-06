import React from 'react';
import Navbar from '../components/common/Navbar';
import ChatWindow from '../components/chat/ChatWindow';

export default function Chatbot() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-white transition-colors">
      <Navbar />
      <main className="flex-1 p-3 sm:p-6 flex flex-col justify-center">
        <ChatWindow />
      </main>
    </div>
  );
}
