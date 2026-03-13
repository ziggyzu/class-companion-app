import React from 'react';
import { ChevronRight, Clock, CalendarDays, AlertCircle } from 'lucide-react';
import { MOCK_ROUTINE, MOCK_DEADLINES, MOCK_ATTENDANCE } from '../data/mockData';

export default function HomeView({ onNavigate }) {
  // Get upcoming class (mocking for prototype)
  const nextClass = MOCK_ROUTINE[1]; // Database Systems on Monday 11:00 AM
  
  // Get nearest deadline
  const nearestDeadline = MOCK_DEADLINES.slice().sort((a,b) => new Date(a.dueDate) - new Date(b.dueDate))[0];
  const daysUntilDeadline = Math.ceil((new Date(nearestDeadline.dueDate).getTime() - new Date().getTime()) / (1000 * 3600 * 24));

  // Find critical attendance
  const criticalAttendance = MOCK_ATTENDANCE.find(a => a.percentage < 60);

  return (
    <div className="space-y-6 pb-6">
      
      {/* Header Area */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Welcome back, Alex 👋</h1>
        <p className="text-gray-500 text-sm mt-1">Here's your campus overview for today.</p>
      </div>

      {criticalAttendance && (
         <div onClick={() => onNavigate('attendance')} className="bg-red-50 border border-red-200 rounded-2xl p-4 flex gap-3 cursor-pointer hover:bg-red-100 transition-colors">
            <AlertCircle className="text-red-600 flex-shrink-0" size={24} />
            <div>
              <h3 className="font-semibold text-red-800 text-sm">Critical Attendance Alert</h3>
              <p className="text-red-700 text-xs mt-0.5">Your attendance in {criticalAttendance.subject} is at {criticalAttendance.percentage}%. You cannot attend exams.</p>
            </div>
         </div>
      )}

      {/* Hero Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Next Class Card */}
        <div 
          onClick={() => onNavigate('routine')}
          className="bg-indigo-600 rounded-3xl p-5 text-white shadow-lg cursor-pointer hover:bg-indigo-700 transition-colors relative overflow-hidden group"
        >
          <div className="absolute -right-6 -top-6 w-32 h-32 bg-indigo-500 rounded-full opacity-50 group-hover:scale-110 transition-transform duration-500"></div>
          
          <div className="flex items-center gap-2 text-indigo-100 mb-3 relative z-10">
            <Clock size={16} />
            <span className="text-sm font-medium uppercase tracking-wider">Next Class</span>
          </div>
          
          <h2 className="text-2xl font-bold mb-1 relative z-10">{nextClass.subject}</h2>
          <p className="text-indigo-100 text-sm relative z-10">{nextClass.time} • {nextClass.room}</p>
          
          <div className="mt-4 flex items-center justify-between relative z-10">
            <span className="text-xs bg-indigo-500/50 px-3 py-1.5 rounded-full backdrop-blur-sm">Starts in 45 mins</span>
            <ChevronRight size={20} className="text-indigo-200" />
          </div>
        </div>

        {/* Nearest Deadline Card */}
        <div 
          onClick={() => onNavigate('deadlines')}
          className="bg-white border border-gray-200 rounded-3xl p-5 shadow-sm cursor-pointer hover:border-indigo-300 hover:shadow-md transition-all group"
        >
          <div className="flex items-center gap-2 text-orange-500 mb-3">
            <CalendarDays size={16} />
            <span className="text-sm font-semibold uppercase tracking-wider text-gray-500 group-hover:text-orange-600 transition-colors">Due Soon</span>
          </div>
          
          <h2 className="text-xl font-bold text-gray-900 mb-1 line-clamp-1">{nearestDeadline.title}</h2>
          <p className="text-gray-500 text-sm">{nearestDeadline.subject}</p>
          
          <div className="mt-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className={`text-sm font-bold ${daysUntilDeadline <= 2 ? 'text-red-600' : 'text-orange-600'}`}>
                {daysUntilDeadline} days left
              </span>
            </div>
            <button className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-orange-50 group-hover:text-orange-600 transition-colors">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Quick Access Menu Options */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-gray-900">Quick Access</h3>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          
          {[
            { id: 'attendance', title: 'Attendance', desc: 'Track minimum 80%', color: 'blue' },
            { id: 'resources', title: 'Resources', desc: 'Notes via Telegram', color: 'indigo' },
            { id: 'teammates', title: 'Find Team', desc: 'Join project groups', color: 'emerald' },
            { id: 'calculator', title: 'Grade Calc', desc: 'Target final scores', color: 'purple' },
          ].map((item) => (
             <button 
              key={item.id} 
              onClick={() => onNavigate(item.id)}
              className="bg-white border border-gray-200 rounded-2xl p-4 text-left hover:border-indigo-300 hover:shadow-sm transition-all flex flex-col justify-between min-h-[100px]"
            >
              <h4 className="font-bold text-gray-900">{item.title}</h4>
              <p className="text-xs text-gray-500 mt-1">{item.desc}</p>
            </button>
          ))}
          
        </div>
      </div>

    </div>
  );
}
