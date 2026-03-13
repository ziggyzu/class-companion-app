import React, { useState } from 'react';
import { Plus, Minus, AlertTriangle, AlertOctagon } from 'lucide-react';
import { MOCK_ATTENDANCE } from '../data/mockData';

export default function AttendanceView() {
  const [attendanceData, setAttendanceData] = useState(MOCK_ATTENDANCE);

  const calculatePercentage = (attended, total) => {
    return total === 0 ? 0 : Math.round((attended / total) * 100 * 10) / 10;
  };

  const updateAttendance = (id, change) => {
    setAttendanceData(prev => prev.map(item => {
      if (item.id === id) {
        // change is 1 for present, 0 for absent. Both increase total by 1
        const newAttended = item.attended + change;
        const newTotal = item.total + 1;
        return {
          ...item,
          attended: newAttended,
          total: newTotal,
          percentage: calculatePercentage(newAttended, newTotal)
        };
      }
      return item;
    }));
  };

  const getStatusColor = (percentage) => {
    if (percentage >= 80) return { bar: 'bg-emerald-500', bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' };
    if (percentage >= 60) return { bar: 'bg-orange-400', bg: 'bg-orange-50', text: 'text-orange-700', border: 'border-orange-200' };
    return { bar: 'bg-red-500', bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200' };
  };

  return (
    <div className="space-y-6 pb-6">
      
      <div>
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Attendance Tracker</h1>
        <p className="text-gray-500 text-sm mt-1">Keep your attendance above 80% to avoid penalties.</p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {attendanceData.map((course) => {
          const status = getStatusColor(course.percentage);
          const isWarning = course.percentage < 80 && course.percentage >= 60;
          const isCritical = course.percentage < 60;

          return (
            <div key={course.id} className={`bg-white border rounded-3xl p-5 ${course.percentage < 80 ? status.border : 'border-gray-200'} shadow-sm transition-all`}>
              
              <div className="flex justify-between items-start mb-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-gray-100 text-gray-600">{course.code}</span>
                    <span className="text-xs text-gray-500">{course.type}</span>
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg">{course.subject}</h3>
                </div>
                <div className={`text-2xl font-black ${status.text}`}>
                  {course.percentage}%
                </div>
              </div>

              {/* Progress Bar Area */}
              <div className="mb-4">
                <div className="h-2.5 w-full bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${status.bar} rounded-full transition-all duration-500 ease-out`}
                    style={{ width: `${Math.min(100, Math.max(0, course.percentage))}%` }}
                  ></div>
                </div>
                <div className="flex justify-between mt-1.5 text-xs text-gray-500">
                  <span>{course.attended} Attended</span>
                  <span>{course.total} Total Classes</span>
                </div>
              </div>

              {/* Warnings */}
              {isWarning && (
                <div className="mb-4 flex items-center gap-2 text-xs font-semibold text-orange-700 bg-orange-50 p-2 rounded-lg">
                  <AlertTriangle size={14} /> Approaching Limit (Target 80%)
                </div>
              )}
              {isCritical && (
                <div className="mb-4 flex items-center gap-2 text-xs font-semibold text-red-700 bg-red-50 p-2 rounded-lg">
                  <AlertOctagon size={14} /> Cannot Attend Exams
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button 
                  onClick={() => updateAttendance(course.id, 1)}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2.5 bg-gray-50 hover:bg-emerald-50 text-gray-700 hover:text-emerald-700 font-medium text-sm rounded-xl border border-gray-200 hover:border-emerald-300 transition-colors"
                >
                  <Plus size={16} /> Present
                </button>
                <button 
                  onClick={() => updateAttendance(course.id, 0)}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2.5 bg-gray-50 hover:bg-red-50 text-gray-700 hover:text-red-700 font-medium text-sm rounded-xl border border-gray-200 hover:border-red-300 transition-colors"
                >
                  <Minus size={16} /> Absent
                </button>
              </div>

            </div>
          )
        })}
      </div>

    </div>
  );
}
