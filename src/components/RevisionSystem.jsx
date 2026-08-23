import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { RotateCcw, CheckCircle2, Calendar, Clock, BookOpen } from 'lucide-react';

export const RevisionSystem = () => {
  const { stats, setSelectedTopicId, setActiveTab } = useApp();
  const [revisionInterval, setRevisionInterval] = useState('7d');

  const revisionDueList = [
    {
      id: 'percentage-basics',
      title: 'Percentage: Basic Concepts & Fraction Conversions',
      subject: 'Quantitative Aptitude',
      interval: '7 Days',
      dueDate: 'Today',
      status: 'Due'
    },
    {
      id: 'polity-fundamental-rights',
      title: 'Indian Polity: Fundamental Rights Articles',
      subject: 'General Awareness',
      interval: '3 Days',
      dueDate: 'Today',
      status: 'Due'
    },
    {
      id: 'coding-letter-number',
      title: 'Coding-Decoding: Letter & Number Matrix',
      subject: 'Reasoning',
      interval: '15 Days',
      dueDate: 'Tomorrow',
      status: 'Upcoming'
    }
  ];

  const [revisedList, setRevisedList] = useState([]);

  const markRevised = (id) => {
    setRevisedList(prev => [...prev, id]);
  };

  return (
    <div className="space-y-8 pb-16 animate-in fade-in duration-300">
      {/* Banner */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <RotateCcw className="w-6 h-6 text-amber-500" /> Spaced Repetition Revision System
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Every completed topic enters spaced revision intervals: 1 Day, 3 Days, 7 Days, 15 Days, 30 Days to maximize memory retention.
          </p>
        </div>

        {/* Interval Selector */}
        <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1.5 rounded-2xl shrink-0 text-xs">
          {['1d', '3d', '7d', '15d', '30d'].map((interval) => (
            <button
              key={interval}
              onClick={() => setRevisionInterval(interval)}
              className={`px-3 py-1.5 rounded-xl font-bold uppercase transition-all ${
                revisionInterval === interval
                  ? 'bg-amber-500 text-white shadow-md'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              {interval}
            </button>
          ))}
        </div>
      </div>

      {/* Revision Queue List */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <h3 className="text-base font-bold text-slate-900 dark:text-white">Topics Due for Revision</h3>

        <div className="space-y-3">
          {revisionDueList.map((item) => {
            const isDone = revisedList.includes(item.id);
            return (
              <div
                key={item.id}
                className={`p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all ${
                  isDone
                    ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800 text-slate-500'
                    : 'bg-amber-50/30 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800/40 text-slate-900 dark:text-white'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-semibold text-amber-600 dark:text-amber-400 uppercase tracking-wider">{item.subject}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-md bg-amber-100 dark:bg-amber-900 text-amber-800 font-bold">{item.interval} Cycle</span>
                  </div>
                  <h4 className={`font-bold text-sm ${isDone ? 'line-through text-emerald-800' : ''}`}>{item.title}</h4>
                  <p className="text-xs text-slate-500">Scheduled Due: {item.dueDate}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => {
                      setSelectedTopicId(item.id);
                      setActiveTab('topic-learning');
                    }}
                    className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-800 dark:text-slate-200 text-xs font-semibold rounded-xl flex items-center gap-1"
                  >
                    <BookOpen className="w-3.5 h-3.5" /> Review Notes
                  </button>

                  <button
                    onClick={() => markRevised(item.id)}
                    disabled={isDone}
                    className={`px-4 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 shadow-sm transition-all ${
                      isDone
                        ? 'bg-emerald-600 text-white cursor-default'
                        : 'bg-amber-500 hover:bg-amber-600 text-white'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" /> {isDone ? 'Revised Today ✓' : 'Mark Revised'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
