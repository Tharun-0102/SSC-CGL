import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Award, AlertTriangle, Sparkles, Check, Plus, Trash2 } from 'lucide-react';

export const StrongWeakAreas = () => {
  const {
    strongAreas,
    toggleStrongArea,
    weakAreas,
    toggleWeakArea,
    autoSuggestions,
    setSelectedTopicId,
    setActiveTab
  } = useApp();

  const [activeTabSub, setActiveTabSub] = useState('strong'); // strong or weak
  const [customTopicName, setCustomTopicName] = useState('');

  const handleAddCustom = (e) => {
    e.preventDefault();
    if (!customTopicName.trim()) return;
    const cleanId = 'custom-' + customTopicName.toLowerCase().replace(/\s+/g, '-');
    if (activeTabSub === 'strong') {
      toggleStrongArea(cleanId);
    } else {
      toggleWeakArea(cleanId);
    }
    setCustomTopicName('');
  };

  return (
    <div className="space-y-8 pb-16 animate-in fade-in duration-300">
      {/* Banner */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Award className="w-6 h-6 text-amber-500" /> Strong & Weak Subject/Topic Analysis
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Maintain separate lists of your strengths and weaknesses. The system analyzes test performance to provide automated suggestions with user confirmation.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1.5 rounded-2xl shrink-0">
          <button
            onClick={() => setActiveTabSub('strong')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTabSub === 'strong'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            💪 Strong Areas ({strongAreas.length})
          </button>
          <button
            onClick={() => setActiveTabSub('weak')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTabSub === 'weak'
                ? 'bg-rose-600 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            ⚠ Weak Areas ({weakAreas.length})
          </button>
        </div>
      </div>

      {/* Automated Suggestion Cards */}
      {autoSuggestions.length > 0 && (
        <div className="bg-gradient-to-br from-indigo-900 to-slate-900 rounded-3xl p-6 text-white shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" /> Automated System Recommendations
            </h3>
            <span className="text-xs text-indigo-300">Based on recent mock accuracy</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {autoSuggestions.map((sugg, i) => (
              <div key={i} className="p-4 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-md space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-amber-300">{sugg.title}</span>
                  <span className={`px-2 py-0.5 rounded-md font-bold text-[10px] ${
                    sugg.type === 'strong' ? 'bg-emerald-500/30 text-emerald-300' : 'bg-rose-500/30 text-rose-300'
                  }`}>
                    Suggested {sugg.type.toUpperCase()}
                  </span>
                </div>
                <p className="text-xs text-indigo-100">{sugg.reason}</p>
                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => {
                      if (sugg.type === 'strong') toggleStrongArea(sugg.topicId);
                      else toggleWeakArea(sugg.topicId);
                    }}
                    className="px-3 py-1.5 rounded-xl bg-white text-slate-900 font-bold text-xs hover:bg-slate-100"
                  >
                    Accept Suggestion
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main List Display */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            {activeTabSub === 'strong' ? '💪 My Strong Topics' : '⚠ My Weak Topics'}
          </h3>

          <form onSubmit={handleAddCustom} className="flex items-center gap-2">
            <input
              type="text"
              value={customTopicName}
              onChange={(e) => setCustomTopicName(e.target.value)}
              placeholder={`Add topic to ${activeTabSub}...`}
              className="px-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-800 dark:text-slate-200"
            />
            <button type="submit" className="px-3 py-1.5 bg-blue-600 text-white rounded-xl text-xs font-bold">
              Add
            </button>
          </form>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {(activeTabSub === 'strong' ? strongAreas : weakAreas).map((topicId) => (
            <div
              key={topicId}
              className={`p-4 rounded-2xl border flex items-center justify-between gap-3 ${
                activeTabSub === 'strong'
                  ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800/50 text-emerald-900 dark:text-emerald-200'
                  : 'bg-rose-50/50 dark:bg-rose-950/20 border-rose-200 dark:border-rose-800/50 text-rose-900 dark:text-rose-200'
              }`}
            >
              <div className="min-w-0">
                <h4 className="font-bold text-sm capitalize truncate">{topicId.replace('quant-', '').replace('reas-', '').replace('hist-', '').replace('-', ' ')}</h4>
                <p className="text-[11px] opacity-75">{activeTabSub === 'strong' ? 'High accuracy topic' : 'Requires extra revision time'}</p>
              </div>

              <button
                onClick={() => activeTabSub === 'strong' ? toggleStrongArea(topicId) : toggleWeakArea(topicId)}
                className="p-1 text-slate-400 hover:text-rose-600 transition-colors"
                title="Remove topic"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
