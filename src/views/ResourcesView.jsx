import React from 'react';
import { Send, FolderOpen, FileText, DownloadCloud } from 'lucide-react';
import { MOCK_RESOURCES } from '../data/mockData';

export default function ResourcesView() {
  return (
    <div className="space-y-6 pb-6">
      
      <div>
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Class Resources</h1>
        <p className="text-gray-500 text-sm mt-1">Access notes and files synced from your class groups.</p>
      </div>

      {/* Telegram Bridge Banner */}
      <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-3xl p-5 text-white shadow-md relative overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Abstract shapes for design */}
        <div className="absolute -right-10 -top-10 w-40 h-40 bg-blue-400 rounded-full opacity-20 blur-2xl pointer-events-none"></div>
        <div className="absolute -left-10 -bottom-10 w-32 h-32 bg-sky-300 rounded-full opacity-20 blur-xl pointer-events-none"></div>

        <div className="relative z-10 flex text-center sm:text-left flex-col sm:flex-row items-center gap-4">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md shrink-0">
             <Send size={32} className="text-white drop-shadow-md" fill="currentColor" />
          </div>
          <div>
            <h2 className="text-xl font-bold mb-1">Telegram Bridge Active</h2>
            <p className="text-blue-100 text-sm w-full max-w-sm">Files shared in the official Section C Telegram group automatically sync here.</p>
          </div>
        </div>

        <a 
          href="https://telegram.org" 
          target="_blank" 
          rel="noreferrer"
          className="relative z-10 w-full sm:w-auto px-6 py-3 bg-white text-blue-600 font-bold rounded-xl text-sm shadow-sm hover:bg-blue-50 transition-colors text-center shrink-0"
        >
          Open Telegram
        </a>
      </div>

      {/* Folders Grid */}
      <h3 className="font-bold text-gray-900 mt-8 mb-4">Synced Folders</h3>
      
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {MOCK_RESOURCES.map((folder) => (
          <div key={folder.id} className="bg-white border border-gray-200 rounded-2xl p-4 hover:border-blue-300 hover:shadow-md cursor-pointer transition-all group">
            <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <FolderOpen size={24} className="text-blue-500" />
            </div>
            
            <h4 className="font-bold text-gray-900 text-sm mb-1">{folder.folderName}</h4>
            
            <div className="flex items-center justify-between text-xs text-gray-500">
              <span className="flex items-center gap-1"><FileText size={12}/> {folder.count} files</span>
              <span>{folder.size}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Files List */}
      <h3 className="font-bold text-gray-900 mt-8 mb-4">Recent Uploads</h3>
      <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
        {[
          { name: "Lec_04_Entity_Relationship.pdf", subject: "Database Systems", date: "Today", size: "3.2 MB" },
          { name: "Mechanics_Formula_Sheet.png", subject: "Physics 102", date: "Yesterday", size: "1.1 MB" },
          { name: "Midterm_Syllabus.docx", subject: "Official Notices", date: "2 days ago", size: "45 KB" }
        ].map((file, idx) => (
          <div key={idx} className={`flex items-center justify-between p-4 hover:bg-gray-50 cursor-pointer transition-colors ${idx !== 2 ? 'border-b border-gray-100' : ''}`}>
             <div className="flex items-center gap-3">
               <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500">
                  <FileText size={20} />
               </div>
               <div>
                  <h5 className="font-medium text-gray-900 text-sm line-clamp-1 break-all">{file.name}</h5>
                  <p className="text-xs text-gray-500">{file.subject} • {file.date}</p>
               </div>
             </div>
             <button className="text-gray-400 hover:text-blue-600 p-2">
               <DownloadCloud size={20} />
             </button>
          </div>
        ))}
      </div>

    </div>
  );
}
