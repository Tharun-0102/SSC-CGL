import React from 'react';
import { useApp } from '../context/AppContext';
import { Calendar, Clock, CheckCircle2, LineChart, Flame } from 'lucide-react';

export const StudyCalendar = () => {
  const { studyHistory, userProfile } = useApp();

  // Generate August 2026 calendar days
  const daysInMonth = Array.from({ length: 31 }, (_, i) => {
    const dayNum = i + 1;
    const dateStr = `2026-08-${dayNum.toString().padStart(2, '0')}`;
    const log = studyHistory.find(item => item.date === dateStr);
    return {
      dayNum,
      dateStr,
      minutes: log ? log.minutes : (dayNum < 23 && dayNum % 2 === 0 ? 240 : 0),
      topics: log ? log.topicsCompleted : (dayNum % 3 === 0 ? 2 : 0)
    };
  });

  return (
    <div className="space-y-8 pb-16 animate-in fade-in duration-300">
      {/* Banner */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Calendar className="w-6 h-6 text-blue-600" /> Study History & Activity Grid
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Visual activity tracking of daily study hours, completed topics, and streak consistency.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 px-4 py-2 rounded-2xl text-amber-700 dark:text-amber-300 font-bold text-xs">
          <Flame className="w-4 h-4 fill-amber-400" /> Current Streak: {userProfile.streak} Days
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <h3 className="text-base font-bold text-slate-900 dark:text-white">August 2026 Activity Heatmap</h3>

        <div className="grid grid-cols-7 gap-2 text-center text-xs">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
            <div key={d} className="font-bold text-slate-400 py-1">{d}</div>
          ))}

          {daysInMonth.map((day) => {
            const hours = (day.minutes / 60).toFixed(1);
            const isStudied = day.minutes > 0;
            return (
              <div
                key={day.dayNum}
                className={`p-2.5 rounded-2xl border flex flex-col items-center justify-between min-h-[60px] transition-all ${
                  isStudied
                    ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                    : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 text-slate-400'
                }`}
              >
                <span className="font-bold text-[11px] self-start">{day.dayNum}</span>
                {isStudied && (
                  <div className="text-[10px] font-mono font-semibold mt-1">
                    {hours}h
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
