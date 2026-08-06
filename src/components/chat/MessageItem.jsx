import React from 'react';
import { Bot, User, ThumbsUp, ThumbsDown, BookOpen, ExternalLink, ShieldCheck } from 'lucide-react';

export default function MessageItem({ message, onFeedback }) {
  const isUser = message.sender === 'user';

  return (
    <div className={`flex w-full ${isUser ? 'justify-end' : 'justify-start'} my-3`}>
      <div className={`flex items-start max-w-3xl space-x-3 ${isUser ? 'flex-row-reverse space-x-reverse' : 'flex-row'}`}>
        
        {/* Avatar */}
        <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-white shadow-sm flex-shrink-0 ${
          isUser 
            ? 'bg-blue-600' 
            : 'bg-gradient-to-tr from-indigo-700 to-blue-600'
        }`}>
          {isUser ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
        </div>

        {/* Message Bubble Box */}
        <div className="flex flex-col">
          <div className={`px-4 py-3.5 rounded-2xl text-sm leading-relaxed shadow-sm ${
            isUser
              ? 'bg-blue-600 text-white rounded-tr-none'
              : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 rounded-tl-none'
          }`}>
            {/* Main Content Text */}
            <div className="whitespace-pre-wrap">{message.text}</div>

            {/* RAG Document Sources Snippet if available */}
            {!isUser && message.sources && message.sources.length > 0 && (
              <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-700/80">
                <p className="text-[11px] font-bold text-blue-600 dark:text-blue-400 flex items-center gap-1 uppercase tracking-wider">
                  <BookOpen className="w-3.5 h-3.5" /> Referenced Knowledge Sources
                </p>
                <div className="mt-1.5 space-y-1">
                  {message.sources.map((src, idx) => (
                    <div key={idx} className="bg-slate-50 dark:bg-slate-900/60 p-2 rounded-lg text-xs border border-slate-200/60 dark:border-slate-800">
                      <span className="font-semibold text-slate-700 dark:text-slate-300">{src.document_title}</span>
                      <span className="ml-2 text-[10px] px-1.5 py-0.5 rounded bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 font-medium">
                        {src.category}
                      </span>
                      <p className="text-slate-500 dark:text-slate-400 mt-1 italic text-[11px] line-clamp-2">
                        "{src.snippet}"
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Footer Metadata & Feedback Bar for Bot Messages */}
          {!isUser && (
            <div className="flex items-center justify-between mt-1 px-1 text-[11px] text-slate-400 dark:text-slate-500">
              <div className="flex items-center space-x-2">
                <span>{message.time || new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                {message.retrieval_source && (
                  <span className="flex items-center gap-1 text-[10px] bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded text-slate-600 dark:text-slate-400">
                    <ShieldCheck className="w-3 h-3 text-emerald-500" /> {message.retrieval_source}
                  </span>
                )}
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => onFeedback && onFeedback(message.id, 5)}
                  className="hover:text-blue-600 dark:hover:text-blue-400 p-1 transition-colors"
                  title="Helpful Answer"
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => onFeedback && onFeedback(message.id, 1)}
                  className="hover:text-rose-600 p-1 transition-colors"
                  title="Not Helpful"
                >
                  <ThumbsDown className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
