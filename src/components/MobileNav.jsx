import React from 'react';
import { useApp } from '../context/AppContext';
import { LayoutDashboard, GitBranch, CalendarCheck, LineChart, Settings } from 'lucide-react';

export const MobileNav = () => {
  const { activeTab, setActiveTab } = useApp();

  const mobileItems = [
    { id: 'dashboard', label: 'Home', icon: LayoutDashboard },
    { id: 'syllabus', label: 'Syllabus', icon: GitBranch },
    { id: 'study-plan', label: 'Study', icon: CalendarCheck },
    { id: 'test-tracker', label: 'Tests', icon: LineChart },
    { id: 'settings', label: 'Profile', icon: Settings },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 lg:hidden px-2 py-2 flex items-center justify-around shadow-lg">
      {mobileItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;
        return (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl transition-all ${
              isActive
                ? 'text-blue-600 dark:text-blue-400 font-semibold'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <Icon className={`w-5 h-5 ${isActive ? 'scale-110' : ''} transition-transform`} />
            <span className="text-[10px]">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};
