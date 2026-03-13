import React from 'react';
import { UserPlus, Code, Database, Search, MessageSquarePlus } from 'lucide-react';
import { MOCK_TEAMMATES } from '../data/mockData';

export default function TeammatesView() {
  return (
    <div className="space-y-6 pb-6">
      
      {/* Header */}
      <div className="flex justify-between items-start flex-col sm:flex-row sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Project Teammates</h1>
          <p className="text-gray-500 text-sm mt-1">Find partners for your lab assignments and final projects.</p>
        </div>
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 transition-colors shadow-sm whitespace-nowrap">
          <MessageSquarePlus size={18} /> Post Request
        </button>
      </div>

      {/* Search & Filter */}
      <div className="bg-white p-3 rounded-2xl border border-gray-200 flex items-center gap-3 shadow-sm">
        <Search className="text-gray-400 ml-2" size={20} />
        <input 
          type="text" 
          placeholder="Search by subject (e.g., Database) or skill (e.g., React)..." 
          className="flex-1 bg-transparent border-none outline-none text-sm text-gray-900 placeholder-gray-400"
        />
      </div>

      {/* Bulletin Board Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {MOCK_TEAMMATES.map((post) => (
          <div key={post.id} className="bg-white border w-full border-gray-200 rounded-2xl p-5 hover:border-indigo-300 hover:shadow-md transition-all flex flex-col justify-between">
            
            <div>
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm shadow-sm">
                    {post.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 leading-tight">{post.name}</h3>
                    <span className="text-xs text-indigo-600 font-medium bg-indigo-50 px-2 py-0.5 rounded mt-0.5 inline-block">{post.subject}</span>
                  </div>
                </div>
                <span className="text-xs bg-gray-100 text-gray-600 font-medium px-2 py-1 rounded border border-gray-200">
                  {post.capacity}
                </span>
              </div>

              <div className="bg-gray-50 p-3 rounded-xl border border-gray-100 mb-4">
                <p className="text-gray-700 text-sm">"{post.task}"</p>
              </div>

              <div className="mb-4 flex flex-wrap gap-1.5">
                {post.skills.map(skill => (
                  <span key={skill} className="flex items-center gap-1 text-[11px] font-semibold bg-white border border-gray-200 text-gray-600 px-2py-1 rounded-md px-2 py-1">
                    <Code size={10} /> {skill}
                  </span>
                ))}
              </div>
            </div>

            <button className="w-full flex items-center justify-center gap-2 bg-white border border-indigo-200 hover:bg-indigo-50 text-indigo-700 py-2.5 rounded-xl text-sm font-semibold transition-colors mt-auto">
              <UserPlus size={16} /> Request to Join
            </button>

          </div>
        ))}
      </div>

    </div>
  );
}
