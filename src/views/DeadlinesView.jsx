import React, { useState } from 'react';
import { Calendar, Clock, CheckCircle2, Circle } from 'lucide-react';
import { MOCK_DEADLINES } from '../data/mockData';

export default function DeadlinesView() {
  const [activeTab, setActiveTab] = useState('upcoming');

  // Filter and sort deadlines
  const upcoming = MOCK_DEADLINES
    .filter(d => d.status !== 'done')
    .sort((a,b) => new Date(a.dueDate) - new Date(b.dueDate));
    
  const completed = MOCK_DEADLINES
    .filter(d => d.status === 'done')
    .sort((a,b) => new Date(b.dueDate) - new Date(a.dueDate)); // Recently completed first

  const displayData = activeTab === 'upcoming' ? upcoming : completed;

  const getDaysDiff = (dateString) => {
    const diffTime = Math.abs(new Date(dateString) - new Date());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
  };

  const isOverdue = (dateString) => new Date(dateString) < new Date();

  return (
    <div className="space-y-6 pb-6 h-full flex flex-col">
      
      <div>
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Assignment Deadlines</h1>
        <p className="text-gray-500 text-sm mt-1">Track upcoming submissions and quizzes.</p>
      </div>

      {/* Custom Tabs */}
      <div className="flex p-1 bg-gray-200/50 rounded-xl max-w-xs">
        <button 
          onClick={() => setActiveTab('upcoming')}
          className={`flex-1 text-sm font-semibold py-2 rounded-lg transition-all ${activeTab === 'upcoming' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
        >
          Upcoming ({upcoming.length})
        </button>
        <button 
          onClick={() => setActiveTab('completed')}
          className={`flex-1 text-sm font-semibold py-2 rounded-lg transition-all ${activeTab === 'completed' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
        >
          Done ({completed.length})
        </button>
      </div>

      {/* List Container */}
      <div className="flex-1 space-y-3">
        {displayData.length === 0 ? (
           <div className="text-center py-12 bg-white rounded-3xl border border-gray-200 border-dashed">
             <Calendar className="mx-auto text-gray-300 mb-2" size={32} />
             <h3 className="text-gray-900 font-medium">No deadlines found</h3>
             <p className="text-sm text-gray-500">You're all caught up!</p>
           </div>
        ) : (
          displayData.map((task) => {
            const daysCount = getDaysDiff(task.dueDate);
            const overdue = isOverdue(task.dueDate) && task.status !== 'done';
            const isDone = task.status === 'done';
            
            // Urgency styling
            let urgencyColor = "text-gray-500 bg-gray-100";
            if (!isDone) {
              if (overdue) urgencyColor = "text-red-700 bg-red-100 font-bold";
              else if (daysCount <= 2) urgencyColor = "text-orange-700 bg-orange-100 font-bold";
              else if (daysCount <= 7) urgencyColor = "text-indigo-700 bg-indigo-100";
            }

            return (
              <div 
                key={task.id} 
                className={`bg-white border rounded-2xl p-4 flex gap-4 transition-all hover:shadow-sm ${isDone ? 'border-gray-200 opacity-60' : 'border-gray-200'}`}
              >
                
                {/* Status Toggle (Mock visual only) */}
                <button className={`mt-1 shrink-0 ${isDone ? 'text-emerald-500' : 'text-gray-300 hover:text-indigo-400'}`}>
                  {isDone ? <CheckCircle2 size={24} /> : <Circle size={24} />}
                </button>

                <div className="flex-1 min-w-0 flex flex-col sm:flex-row gap-4 justify-between sm:items-center">
                  <div>
                    <h3 className={`font-semibold text-base mb-0.5 line-clamp-1 ${isDone ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                      {task.title}
                    </h3>
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-bold text-gray-700">{task.subject}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 sm:flex-col sm:items-end sm:gap-1 mt-2 sm:mt-0">
                    <div className={`px-2.5 py-1 rounded-md text-xs whitespace-nowrap flex items-center gap-1.5 ${urgencyColor}`}>
                      <Clock size={12} />
                      {isDone ? 'Completed' : (
                        overdue ? `Overdue by ${daysCount} days` : `Due in ${daysCount} days`
                      )}
                    </div>
                    
                    {!isDone && task.status === 'in-progress' && (
                      <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-500 border border-indigo-200 px-2 py-0.5 rounded bg-indigo-50">
                        In Progress
                      </span>
                    )}
                  </div>

                </div>
              </div>
            )
          })
        )}
      </div>

    </div>
  );
}
