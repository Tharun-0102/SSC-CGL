import React from 'react';
import { useApp } from '../context/AppContext';
import { Target, AlertTriangle, RotateCcw, Award, ArrowRight } from 'lucide-react';

export const PersonalizedPlan = () => {
  const { weakAreas, strongAreas, setSelectedTopicId, setActiveTab } = useApp();

  return (
    <div className="space-y-8 pb-16 animate-in fade-in duration-300">
      {/* Banner */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm">
        <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <Target className="w-6 h-6 text-blue-600" /> Personalized Preparation Plan
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Dynamic study time allocation based on Priority 1 (Weak Areas), Priority 2 (Revision Queue), and Priority 3 (Strong Area maintenance).
        </p>
      </div>

      {/* Priority 1: Weak Areas */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
          <h3 className="text-base font-bold text-rose-600 dark:text-rose-400 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5" /> Priority 1 – Weak Areas (50% Study Allocation)
          </h3>
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-rose-50 dark:bg-rose-950 text-rose-700">Highest Focus</span>
        </div>

        <div className="space-y-3">
          {weakAreas.map((topicId, i) => (
            <div key={topicId} className="p-4 rounded-2xl bg-rose-50/40 dark:bg-rose-950/20 border border-rose-200/60 dark:border-rose-800/40 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-lg bg-rose-600 text-white font-bold text-xs flex items-center justify-center">P{i+1}</span>
                <div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white capitalize">{topicId.replace('-', ' ')}</h4>
                  <p className="text-xs text-slate-500">Recommended daily time: 60 - 90 minutes</p>
                </div>
              </div>

              <button
                onClick={() => {
                  setSelectedTopicId('trig-identities');
                  setActiveTab('topic-learning');
                }}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl flex items-center gap-1"
              >
                Study Now <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Priority 2: Revision Queue */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
          <h3 className="text-base font-bold text-amber-600 dark:text-amber-400 flex items-center gap-2">
            <RotateCcw className="w-5 h-5" /> Priority 2 – Revision Requirements (30% Allocation)
          </h3>
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-950 text-amber-700">Spaced Repetition</span>
        </div>

        <div className="space-y-3 text-xs">
          <div className="p-4 rounded-2xl bg-amber-50/40 dark:bg-amber-950/20 border border-amber-200/60 dark:border-amber-800/40 flex items-center justify-between">
            <div>
              <h4 className="font-bold text-sm text-slate-900 dark:text-white">Percentage & Profit & Loss</h4>
              <p className="text-slate-500">Scheduled 7-day formula revision due today</p>
            </div>
            <button
              onClick={() => setActiveTab('revision')}
              className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-xl"
            >
              Start Revision
            </button>
          </div>
        </div>
      </div>

      {/* Priority 3: Strong Areas Maintenance */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
          <h3 className="text-base font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-2">
            <Award className="w-5 h-5" /> Priority 3 – Strong Area Maintenance (20% Allocation)
          </h3>
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-700">Speed Drills</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {strongAreas.map(topicId => (
            <div key={topicId} className="p-3.5 rounded-xl bg-emerald-50/30 dark:bg-emerald-950/20 border border-emerald-200/50 dark:border-emerald-800/40 text-xs font-semibold text-emerald-900 dark:text-emerald-300 capitalize">
              ✓ {topicId.replace('-', ' ')}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
