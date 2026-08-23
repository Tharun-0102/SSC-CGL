import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CheckCircle2, Search, Filter, RotateCcw, BookOpen } from 'lucide-react';

export const CompletedTopicsTable = () => {
  const { stats, setSelectedTopicId, setActiveTab, toggleSubtopicCompletion } = useApp();
  const [selectedTierFilter, setSelectedTierFilter] = useState('all');
  const [selectedSubjectFilter, setSelectedSubjectFilter] = useState('all');
  const [searchFilter, setSearchFilter] = useState('');

  const completedList = stats.completedList.filter(item => {
    const matchesTier = selectedTierFilter === 'all' || item.tierId === selectedTierFilter;
    const matchesSubject = selectedSubjectFilter === 'all' || item.subjectId === selectedSubjectFilter;
    const matchesSearch = !searchFilter || item.subtopicTitle.toLowerCase().includes(searchFilter.toLowerCase()) || item.topicTitle.toLowerCase().includes(searchFilter.toLowerCase());
    return matchesTier && matchesSubject && matchesSearch;
  });

  return (
    <div className="space-y-6 pb-16 animate-in fade-in duration-300">
      {/* Header & Controls */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <CheckCircle2 className="w-6 h-6 text-emerald-600" /> Completed Topics Log
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Automatically updated when you check off topics. Total completed: <span className="font-bold text-emerald-600">{stats.completedSubtopics} topics</span>.
            </p>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              placeholder="Filter completed topics..."
              className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-slate-200"
            />
          </div>
        </div>

        {/* Filter Dropdowns */}
        <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-500">Tier:</span>
            <select
              value={selectedTierFilter}
              onChange={(e) => setSelectedTierFilter(e.target.value)}
              className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200"
            >
              <option value="all">All Tiers</option>
              <option value="tier-1">Tier 1</option>
              <option value="tier-2">Tier 2</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-500">Subject:</span>
            <select
              value={selectedSubjectFilter}
              onChange={(e) => setSelectedSubjectFilter(e.target.value)}
              className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200"
            >
              <option value="all">All Subjects</option>
              <option value="quant">Quantitative Aptitude</option>
              <option value="reasoning">Reasoning</option>
              <option value="english">English</option>
              <option value="ga">General Awareness</option>
              <option value="tier2-math">Tier 2 Math</option>
              <option value="tier2-computer">Computer Module</option>
            </select>
          </div>
        </div>
      </div>

      {/* Completed Topics Table View */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        {completedList.length === 0 ? (
          <div className="p-12 text-center text-slate-400 text-sm">
            No completed topics match your selected filter criteria.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  <th className="py-3.5 px-4">Tier</th>
                  <th className="py-3.5 px-4">Subject</th>
                  <th className="py-3.5 px-4">Topic</th>
                  <th className="py-3.5 px-4">Subtopic</th>
                  <th className="py-3.5 px-4">Completed Date</th>
                  <th className="py-3.5 px-4">Revision Due</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                {completedList.map((item) => (
                  <tr key={item.subtopicId} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition-colors">
                    <td className="py-3 px-4 font-semibold text-blue-600 dark:text-blue-400">{item.tierTitle}</td>
                    <td className="py-3 px-4 text-slate-700 dark:text-slate-300 font-medium">{item.subjectTitle}</td>
                    <td className="py-3 px-4 text-slate-900 dark:text-white font-bold">{item.topicTitle}</td>
                    <td className="py-3 px-4 text-slate-800 dark:text-slate-200">{item.subtopicTitle}</td>
                    <td className="py-3 px-4 text-slate-500 font-mono">{item.completedDate}</td>
                    <td className="py-3 px-4">
                      <span className="px-2.5 py-1 rounded-full bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 font-medium text-[11px]">
                        {item.revisionDue}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => {
                            setSelectedTopicId(item.subtopicId);
                            setActiveTab('topic-learning');
                          }}
                          className="px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-300 font-semibold text-[11px] hover:bg-blue-100"
                        >
                          Review
                        </button>
                        <button
                          onClick={() => toggleSubtopicCompletion(item.subtopicId)}
                          className="px-2.5 py-1 rounded-lg bg-rose-50 dark:bg-rose-950 text-rose-600 dark:text-rose-300 font-semibold text-[11px] hover:bg-rose-100"
                          title="Uncheck topic"
                        >
                          Uncheck
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
