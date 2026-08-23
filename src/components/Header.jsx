import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Search, Flame, Moon, Sun, Clock, Bell, BookOpen, CheckCircle2 } from 'lucide-react';

export const Header = () => {
  const {
    activeTab,
    setActiveTab,
    searchQuery,
    setSearchQuery,
    userProfile,
    darkMode,
    setDarkMode,
    timerRunning,
    setTimerRunning,
    timerSeconds,
    logStudySession,
    setSelectedTopicId
  } = useApp();

  const [showNotifications, setShowNotifications] = useState(false);

  const formatTimer = (totalSec) => {
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    return `${hrs > 0 ? hrs + ':' : ''}${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <header className="sticky top-0 z-30 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-4 lg:px-8 py-3.5 flex items-center justify-between shadow-xs transition-colors">
      {/* Global Search Bar */}
      <div className="relative w-full max-w-md hidden sm:block">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            if (activeTab !== 'syllabus' && e.target.value.trim() !== '') {
              setActiveTab('syllabus');
            }
          }}
          placeholder="Search topics, formulas, concepts, notes... (Ctrl+K)"
          className="w-full pl-10 pr-4 py-2 text-sm bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-slate-800 dark:text-slate-200 placeholder-slate-400 transition-all"
        />
      </div>

      {/* Title for mobile */}
      <div className="sm:hidden flex items-center gap-2 font-bold text-lg text-slate-900 dark:text-white">
        <span className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white text-sm">CGL</span>
        SSC Prep Manager
      </div>

      {/* Right Action Icons */}
      <div className="flex items-center gap-3">
        {/* Study Timer Stopwatch Pill */}
        <div className="flex items-center gap-2 bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 rounded-full px-3 py-1.5 text-xs font-medium text-blue-700 dark:text-blue-300">
          <Clock className={`w-3.5 h-3.5 ${timerRunning ? 'animate-spin text-blue-600' : ''}`} />
          <span className="font-mono font-semibold">{formatTimer(timerSeconds)}</span>
          <button
            onClick={() => setTimerRunning(!timerRunning)}
            className="hover:text-blue-900 dark:hover:text-blue-100 font-bold px-1"
          >
            {timerRunning ? 'Pause' : 'Start'}
          </button>
          {timerSeconds > 60 && (
            <button
              onClick={logStudySession}
              className="bg-blue-600 text-white rounded-full px-2 py-0.5 text-[10px] hover:bg-blue-700"
            >
              Save
            </button>
          )}
        </div>

        {/* Study Streak */}
        <div className="flex items-center gap-1.5 bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800/80 rounded-full px-3 py-1.5 text-xs font-semibold text-amber-700 dark:text-amber-300">
          <Flame className="w-4 h-4 text-amber-500 fill-amber-500 animate-bounce-subtle" />
          <span>{userProfile.streak} Days</span>
        </div>

        {/* Notifications Bell */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-xl text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors relative"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500"></span>
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <h4 className="font-bold text-sm text-slate-800 dark:text-slate-200 mb-3 flex items-center justify-between">
                Notifications
                <span className="text-xs bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300 px-2 py-0.5 rounded-full font-normal">2 New</span>
              </h4>
              <div className="space-y-3">
                <div className="flex items-start gap-2.5 p-2 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200/60 dark:border-amber-800/40 text-xs">
                  <Clock className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-slate-800 dark:text-slate-200">Revision Due Today</p>
                    <p className="text-slate-500 dark:text-slate-400 mt-0.5">Percentage & Indian Polity are due for revision.</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/60 dark:border-emerald-800/40 text-xs">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-slate-800 dark:text-slate-200">Test Improvement</p>
                    <p className="text-slate-500 dark:text-slate-400 mt-0.5">Mock score increased from 116 to 138!</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Dark Mode Toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 rounded-xl text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          title="Toggle Theme"
        >
          {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-600" />}
        </button>
      </div>
    </header>
  );
};
