import React, { useRef } from 'react';
import { Paperclip, FileText, CheckCircle } from 'lucide-react';

export default function FileUploader({ attachedFile, onFileSelect, onRemoveFile }) {
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      onFileSelect(e.target.files[0]);
    }
  };

  return (
    <div className="relative">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept=".pdf,.docx,.csv,.txt"
        className="hidden"
      />
      
      {attachedFile ? (
        <div className="flex items-center space-x-1.5 px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs">
          <FileText className="w-4 h-4" />
          <span className="max-w-[100px] truncate font-medium">{attachedFile.name}</span>
          <button
            type="button"
            onClick={onRemoveFile}
            className="ml-1 text-emerald-800 dark:text-emerald-200 hover:text-rose-600 font-bold"
          >
            ×
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => fileInputRef.current && fileInputRef.current.click()}
          className="p-2.5 rounded-xl text-slate-500 hover:text-blue-600 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 transition-colors"
          title="Attach PDF or document to query"
        >
          <Paperclip className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
