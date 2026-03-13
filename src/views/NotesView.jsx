import React, { useState } from 'react';
import { ArrowUp, ArrowDown, Share2, Award, FileType2 } from 'lucide-react';
import { MOCK_NOTES } from '../data/mockData';

export default function NotesView() {
  const [notes, setNotes] = useState(MOCK_NOTES.map(note => ({ ...note, userVote: 0 })));

  const handleVote = (id, voteType) => {
    setNotes(prev => prev.map(note => {
      if (note.id === id) {
        let newUpvotes = note.upvotes;
        let newDownvotes = note.downvotes;
        let newUserVote = note.userVote;

        if (voteType === 'up') {
          if (newUserVote === 1) { // Undo upvote
            newUpvotes--;
            newUserVote = 0;
          } else { // Apply upvote
            newUpvotes++;
            if (newUserVote === -1) newDownvotes--; // Remove downvote if it was there
            newUserVote = 1;
          }
        } else {
          if (newUserVote === -1) { // Undo downvote
            newDownvotes--;
            newUserVote = 0;
          } else { // Apply downvote
            newDownvotes++;
            if (newUserVote === 1) newUpvotes--; // Remove upvote if it was there
            newUserVote = -1;
          }
        }

        return { ...note, upvotes: newUpvotes, downvotes: newDownvotes, userVote: newUserVote };
      }
      return note;
    }));
  };

  const TopContributors = [
    { name: "Priya P.", points: 1450, badge: '🥇' },
    { name: "Samir A.", points: 1220, badge: '🥈' },
    { name: "John K.", points: 890, badge: '🥉' }
  ];

  return (
    <div className="space-y-6 pb-6 h-full flex flex-col xl:flex-row gap-6">
      
      {/* Main Feed Area */}
      <div className="flex-1 space-y-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Note Repository</h1>
          <p className="text-gray-500 text-sm mt-1">Community-shared study materials and summaries.</p>
        </div>

        {/* Upload Button visible mostly on mobile below leaderboard */}
        <button className="xl:hidden w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl text-sm font-bold shadow-sm transition-colors flex items-center justify-center gap-2">
           <Share2 size={18} /> Upload Notes
        </button>

        <div className="space-y-4 pb-4">
          {notes.map((note) => (
            <div key={note.id} className="bg-white border border-gray-200 rounded-2xl p-4 flex gap-4 hover:shadow-md transition-shadow">
              
              {/* Voting Column */}
              <div className="flex flex-col items-center gap-1 shrink-0 bg-gray-50 p-2 rounded-xl h-fit border border-gray-100">
                <button 
                  onClick={() => handleVote(note.id, 'up')}
                  className={`p-1 rounded transition-colors ${note.userVote === 1 ? 'text-orange-500 bg-orange-50' : 'text-gray-400 hover:text-orange-500 hover:bg-gray-100'}`}
                >
                  <ArrowUp size={20} strokeWidth={note.userVote === 1 ? 3 : 2} />
                </button>
                <span className={`font-bold text-sm ${note.userVote === 1 ? 'text-orange-600' : note.userVote === -1 ? 'text-indigo-600' : 'text-gray-700'}`}>
                  {note.upvotes - note.downvotes}
                </span>
                <button 
                  onClick={() => handleVote(note.id, 'down')}
                  className={`p-1 rounded transition-colors ${note.userVote === -1 ? 'text-indigo-500 bg-indigo-50' : 'text-gray-400 hover:text-indigo-500 hover:bg-gray-100'}`}
                >
                  <ArrowDown size={20} strokeWidth={note.userVote === -1 ? 3 : 2} />
                </button>
              </div>

              {/* Content Column */}
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                      {note.subject}
                    </span>
                    <span className="text-[10px] text-gray-400 flex items-center gap-1">
                      <FileType2 size={10} /> {note.type}
                    </span>
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg leading-tight mb-1">{note.title}</h3>
                  <p className="text-xs text-gray-500">Shared by <span className="font-medium text-indigo-600">{note.author}</span></p>
                </div>

                <div className="mt-4 flex bg-gray-50 rounded-lg p-2 items-center justify-between border border-gray-100 border-dashed">
                   <div className="text-xs text-gray-500 font-medium">Click to preview document</div>
                   <button className="text-xs bg-white border border-gray-200 px-3 py-1.5 rounded-md font-semibold text-gray-700 shadow-sm hover:bg-gray-50 transition-colors">
                     View
                   </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>

      {/* Sidebar for Desktop (Leaderboard) */}
      <div className="w-full xl:w-72 shrink-0 space-y-4">
        
        <button className="hidden xl:flex w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3.5 rounded-2xl text-sm font-bold shadow-sm transition-colors items-center justify-center gap-2">
           <Share2 size={18} /> Upload Notes
        </button>

        <div className="bg-white border border-gray-200 rounded-3xl p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center">
              <Award size={18} />
            </div>
            <h3 className="font-bold text-gray-900">Top Contributors</h3>
          </div>
          
          <div className="space-y-3">
            {TopContributors.map((user, idx) => (
              <div key={idx} className="flex items-center justify-between p-2 rounded-xl hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <span className="text-lg">{user.badge}</span>
                  <span className="text-gray-900">{user.name}</span>
                </div>
                <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded-md">{user.points} pt</span>
              </div>
            ))}
          </div>

        </div>
      </div>

    </div>
  );
}
