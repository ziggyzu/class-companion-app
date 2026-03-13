import React from 'react';
import { MapPin, Clock, CalendarDays } from 'lucide-react';
import { MOCK_ROUTINE } from '../data/mockData';

export default function RoutineView() {
  const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  
  // Mock 'current' time for prototype highlighting
  const currentDay = 'Monday';
  const currentClassId = 2; // Highlighting the 11:00 AM class as 'Current'

  return (
    <div className="space-y-6 pb-6 h-full flex flex-col">
      
      <div>
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Class Routine</h1>
        <p className="text-gray-500 text-sm mt-1">Your weekly academic schedule.</p>
      </div>

      <div className="flex-1 overflow-y-auto pr-2 -mr-2 space-y-8">
        {DAYS.map((day) => {
          const dayClasses = MOCK_ROUTINE.filter(c => c.day === day);
          if (dayClasses.length === 0) return null;

          const isToday = day === currentDay;

          return (
            <div key={day} className="relative">
              
              {/* Day Header */}
              <div className="flex items-center gap-3 mb-4 sticky top-0 bg-gray-50/95 py-2 backdrop-blur-sm z-10 w-full pl-6">
                <div className={`absolute left-0 w-1.5 h-6 rounded-r-full ${isToday ? 'bg-indigo-600' : 'bg-gray-300'}`}></div>
                <h2 className={`text-lg font-bold tracking-tight flex items-center gap-2 ${isToday ? 'text-indigo-900' : 'text-gray-700'}`}>
                  <CalendarDays size={20} className={isToday ? 'text-indigo-600' : 'text-gray-400'} /> 
                  {day} {isToday && <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full ml-1">Today</span>}
                </h2>
              </div>

              {/* Classes Timeline */}
              <div className="space-y-3 pl-6 border-l-2 border-gray-100 ml-2">
                {dayClasses.map((cls) => {
                  const isCurrent = cls.id === currentClassId;

                  return (
                    <div 
                      key={cls.id} 
                      className={`relative bg-white border rounded-2xl p-4 transition-all ${
                        isCurrent 
                          ? 'border-indigo-400 shadow-[0_0_15px_-3px_rgba(99,102,241,0.3)] ring-1 ring-indigo-400' 
                          : 'border-gray-200 hover:border-gray-300 shadow-sm'
                      }`}
                    >
                      {/* Timeline Dot */}
                      <div className={`absolute -left-[31px] top-6 w-4 h-4 rounded-full border-4 border-gray-50 ${isCurrent ? 'bg-indigo-600 shadow-[0_0_0_4px_rgba(99,102,241,0.2)]' : 'bg-gray-300'}`}></div>

                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${isCurrent ? 'bg-indigo-100 text-indigo-700' : 'bg-gray-100 text-gray-600'}`}>
                              {cls.type}
                            </span>
                            {isCurrent && (
                              <span className="flex items-center gap-1 text-[10px] font-bold uppercase text-red-600 bg-red-50 px-2 py-0.5 rounded animate-pulse">
                                <span className="w-1.5 h-1.5 rounded-full bg-red-600"></span> Live Now
                              </span>
                            )}
                          </div>
                          
                          <h3 className={`font-bold text-lg mb-1 leading-tight ${isCurrent ? 'text-indigo-900' : 'text-gray-900'}`}>
                            {cls.subject}
                          </h3>
                        </div>

                        <div className="flex flex-row sm:flex-col gap-3 sm:gap-1 text-sm sm:text-right text-gray-500">
                          <div className="flex items-center sm:justify-end gap-1.5 font-medium text-gray-700">
                            <Clock size={14} className={isCurrent ? 'text-indigo-500' : 'text-gray-400'} /> {cls.time}
                          </div>
                          <div className="flex items-center sm:justify-end gap-1.5 font-medium">
                            <MapPin size={14} className={isCurrent ? 'text-indigo-500' : 'text-gray-400'} /> {cls.room}
                          </div>
                        </div>

                      </div>
                    </div>
                  )
                })}
              </div>

            </div>
          )
        })}
      </div>

    </div>
  );
}
