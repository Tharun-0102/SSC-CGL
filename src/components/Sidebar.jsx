import React from 'react';
import { useApp } from '../context/AppContext';
import {
  LayoutDashboard,
  GitBranch,
  BookOpen,
  CalendarCheck,
  CheckCircle2,
  LineChart,
  Award,
  AlertTriangle,
  RotateCcw,
  FileText,
  Bookmark,
  Calendar,
  Settings,
  Target
} from 'lucide-react';

export const Sidebar = () => {
  const { activeTab, setActiveTab, stats } = useApp();

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'syllabus', label: 'SSC CGL Syllabus', icon: GitBranch, badge: `${stats.overallPct}%` },
    { id: 'study-plan', label: "Today's Study Plan", icon: CalendarCheck },
    { id: 'topic-learning', label: 'Topic Learning', icon: BookOpen },
    { id: 'completed-topics', label: 'Completed Topics', icon: CheckCircle2, badge: `${stats.completedSubtopics}` },
    { id: 'test-tracker', label: 'Test Performance', icon: LineChart },
    { id: 'strong-areas', label: 'Strong Areas', icon: Award },
    { id: 'weak-areas', label: 'Weak Areas', icon: AlertTriangle },
    { id: 'personalized-plan', label: 'Personalized Plan', icon: Target },
    { id: 'revision', label: 'Revision System', icon: RotateCcw },
    { id: 'notes-bookmarks', label: 'Notes & Bookmarks', icon: FileText },
    { id: 'calendar', label: 'Study Calendar', icon: Calendar },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col h-screen sticky top-0 shrink-0 hidden lg:flex border-r border-slate-800 shadow-xl">
      {/* Brand Header */}
      <div className="p-6 border-b border-slate-800/80 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-black text-lg shadow-md shadow-blue-500/20">
          SSC
        </div>
        <div>
          <h1 className="font-bold text-white text-base leading-tight tracking-tight">SSC CGL Prep</h1>
          <p className="text-[11px] text-slate-400 font-medium">Personal Study Manager</p>
        </div>
      </div>

      {/* Progress Pill */}
      <div className="mx-4 my-4 p-3 rounded-xl bg-slate-800/60 border border-slate-700/50">
        <div className="flex justify-between items-center text-xs font-semibold mb-1.5">
          <span className="text-slate-300">Overall Progress</span>
          <span className="text-blue-400 font-mono">{stats.overallPct}%</span>
        </div>
        <div className="w-full bg-slate-700/80 h-2 rounded-full overflow-hidden">
          <div
            className="bg-gradient-to-r from-blue-500 to-indigo-500 h-full rounded-full transition-all duration-500"
            style={{ width: `${stats.overallPct}%` }}
          />
        </div>
      </div>

      {/* Navigation List */}
      <nav className="flex-1 overflow-y-auto px-3 py-2 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                isActive
                  ? 'bg-blue-600 text-white font-semibold shadow-md shadow-blue-600/25'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/50'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </div>
              {item.badge && (
                <span className={`text-[11px] px-2 py-0.5 rounded-full font-mono font-medium ${
                  isActive ? 'bg-blue-700 text-blue-100' : 'bg-slate-800 text-slate-400 border border-slate-700/50'
                }`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* User Footer */}
      <div className="p-4 border-t border-slate-800 bg-slate-950/40 flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-indigo-600/30 border border-indigo-500/40 flex items-center justify-center text-indigo-300 font-bold text-sm">
          SP
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold text-white truncate">Target CGL 2026</p>
          <p className="text-[11px] text-slate-400 truncate">Tier 1 & 2 Aspirant</p>
        </div>
      </div>
    </aside>
  );
};
