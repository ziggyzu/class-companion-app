import React from 'react';
import { 
  Home, 
  CalendarCheck, 
  FolderSync, 
  KanbanSquare, 
  Users, 
  BookOpen, 
  Calculator, 
  CalendarClock
} from 'lucide-react';
import { MOCK_USER } from '../data/mockData';

const NAV_ITEMS = [
  { id: 'home', label: 'Dashboard', icon: Home },
  { id: 'attendance', label: 'Attendance', icon: CalendarCheck },
  { id: 'resources', label: 'Resources', icon: FolderSync },
  { id: 'deadlines', label: 'Deadlines', icon: KanbanSquare },
  { id: 'teammates', label: 'Teammates', icon: Users },
  { id: 'notes', label: 'Notes', icon: BookOpen },
  { id: 'calculator', label: 'Grade Calc', icon: Calculator },
  { id: 'routine', label: 'Routine', icon: CalendarClock },
];

export default function Layout({ children, currentView, onNavigate }) {
  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden text-gray-900 font-sans">
      
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-r border-gray-200">
        <div className="p-6 border-b border-gray-200 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold shadow-sm">
            C
          </div>
          <span className="text-xl font-bold tracking-tight text-gray-900">Class<span className="text-indigo-600">Companion</span></span>
        </div>
        
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 ${
                  isActive 
                    ? 'bg-indigo-50 text-indigo-700 font-medium' 
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                }`}
              >
                <Icon size={20} className={isActive ? 'text-indigo-600' : 'text-gray-500'} />
                {item.label}
              </button>
            )
          })}
        </nav>

        {/* User Profile Snippet */}
        <div className="p-4 border-t border-gray-200 flex items-center gap-3">
          <img src={MOCK_USER.profilePic} alt="Profile" className="w-10 h-10 rounded-full bg-gray-200" />
          <div className="flex flex-col text-left">
            <span className="text-sm font-semibold text-gray-900">{MOCK_USER.name}</span>
            <span className="text-xs text-gray-500">{MOCK_USER.major}</span>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative pb-16 md:pb-0">
        
        {/* Mobile Header */}
        <header className="md:hidden bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between sticky top-0 z-10 shadow-sm">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-indigo-600 flex items-center justify-center text-white font-bold text-sm">
              C
            </div>
            <span className="text-lg font-bold tracking-tight text-gray-900">ClassCompanion</span>
          </div>
          <img src={MOCK_USER.profilePic} alt="Profile" className="w-8 h-8 rounded-full bg-gray-200" />
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 bg-gray-50/50">
          <div className="max-w-5xl mx-auto h-full">
            {children}
          </div>
        </div>

      </main>

      {/* Mobile Bottom Tab Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 flex justify-around items-center px-2 pb-safe pt-1 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        {/* We show top 5 on mobile bottom tab to fit nicely, "More" for the rest or swipeable. 
            For this prototype, let's show a select 4-5 and maybe a more menu, 
            or just let them scroll horizontally */}
        <div className="flex overflow-x-auto w-full justify-between items-center hide-scrollbar px-2 py-2 gap-4">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex flex-col items-center justify-center min-w-[64px] transition-colors p-1 rounded-lg ${
                  isActive ? 'text-indigo-600' : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                <div className={`p-1.5 rounded-full mb-1 ${isActive ? 'bg-indigo-50' : ''}`}>
                  <Icon size={22} className={isActive ? 'text-indigo-600' : 'text-gray-500'} strokeWidth={isActive ? 2.5 : 2} />
                </div>
                <span className={`text-[10px] leading-tight ${isActive ? 'font-semibold' : 'font-medium'}`}>
                  {item.label}
                </span>
              </button>
            )
          })}
        </div>
      </nav>

    </div>
  );
}
