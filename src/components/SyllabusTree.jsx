import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  ChevronRight,
  ChevronDown,
  CheckSquare,
  Square,
  BookOpen,
  Bookmark,
  Search,
  Filter,
  Award,
  AlertTriangle
} from 'lucide-react';

export const SyllabusTree = () => {
  const {
    syllabus,
    toggleSubtopicCompletion,
    setSelectedTopicId,
    setActiveTab,
    bookmarks,
    toggleBookmark,
    strongAreas,
    weakAreas,
    searchQuery,
    setSearchQuery
  } = useApp();

  const [expandedTiers, setExpandedTiers] = useState({
    'tier-1': true,
    'tier-2-paper-1': true,
    'tier-2-paper-2': false,
    'tier-2-paper-3': false
  });

  const [expandedSubjects, setExpandedSubjects] = useState({
    't1-reasoning': true,
    't1-quant': true,
    't1-english': true,
    't1-ga': true,
    't2-sec1-math': true,
    't2-sec1-reasoning': true,
    't2-sec2-english': true,
    't2-sec3-computer': true,
    'paper2-stat-full': true,
    'paper3-fin-acc': true,
    'paper3-econ-gov': true
  });

  const [expandedTopics, setExpandedTopics] = useState({
    't1-reasoning-verbal': true,
    't1-quant-arithmetic': true
  });

  const [statusFilter, setStatusFilter] = useState('all');

  const toggleTier = (id) => setExpandedTiers(prev => ({ ...prev, [id]: !prev[id] }));
  const toggleSubject = (id) => setExpandedSubjects(prev => ({ ...prev, [id]: !prev[id] }));
  const toggleTopic = (id) => setExpandedTopics(prev => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-300">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            Official SSC CGL 2026 Syllabus Tree
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Hierarchical syllabus structure for Tier 1 (Prelims), Tier 2 Paper I (Compulsory), Paper II (Statistics), & Paper III (Finance & Economics).
          </p>
        </div>

        {/* Search & Filter pills */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search topics..."
              className="pl-9 pr-3 py-1.5 text-xs bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-slate-200"
            />
          </div>

          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
            {['all', 'completed', 'pending', 'weak', 'strong'].map((f) => (
              <button
                key={f}
                onClick={() => setStatusFilter(f)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold capitalize transition-all ${
                  statusFilter === f
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Syllabus Tree Root */}
      <div className="space-y-4">
        {syllabus.map((tier) => {
          const isTierExpanded = expandedTiers[tier.id];
          return (
            <div key={tier.id} className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
              {/* Tier Node Header */}
              <button
                onClick={() => toggleTier(tier.id)}
                className="w-full px-6 py-4 bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-left"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-xl font-black text-xs flex items-center justify-center text-white ${
                    tier.id === 'tier-1' ? 'bg-blue-600' :
                    tier.id === 'tier-2-paper-1' ? 'bg-indigo-600' :
                    tier.id === 'tier-2-paper-2' ? 'bg-purple-600' : 'bg-emerald-600'
                  }`}>
                    {tier.title.split(' ')[0]}
                  </div>
                  <div>
                    <h3 className="font-extrabold text-base text-slate-900 dark:text-white">{tier.title}</h3>
                    <p className="text-xs text-slate-500">{tier.description}</p>
                  </div>
                </div>
                {isTierExpanded ? <ChevronDown className="w-5 h-5 text-slate-400" /> : <ChevronRight className="w-5 h-5 text-slate-400" />}
              </button>

              {/* Tier Subjects */}
              {isTierExpanded && (
                <div className="p-4 sm:p-6 space-y-4">
                  {tier.subjects.map((subject) => {
                    const isSubjExpanded = expandedSubjects[subject.id];
                    return (
                      <div key={subject.id} className="border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden bg-slate-50/40 dark:bg-slate-900/40">
                        {/* Subject Node Header */}
                        <button
                          onClick={() => toggleSubject(subject.id)}
                          className="w-full px-5 py-3.5 bg-slate-100/80 dark:bg-slate-800/50 flex items-center justify-between hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                            <span className="font-bold text-sm text-slate-800 dark:text-slate-200">{subject.title}</span>
                            <span className="text-xs text-slate-400 font-medium">({subject.topics.length} topics)</span>
                          </div>
                          {isSubjExpanded ? <ChevronDown className="w-4 h-4 text-slate-400" /> : <ChevronRight className="w-4 h-4 text-slate-400" />}
                        </button>

                        {/* Subject Topics List */}
                        {isSubjExpanded && (
                          <div className="p-4 space-y-3">
                            {subject.topics.map((topic) => {
                              const isTopicExpanded = expandedTopics[topic.id];
                              const isStrong = strongAreas.includes(topic.id);
                              const isWeak = weakAreas.includes(topic.id);

                              return (
                                <div key={topic.id} className="border border-slate-200/80 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900 overflow-hidden">
                                  {/* Topic Header */}
                                  <button
                                    onClick={() => toggleTopic(topic.id)}
                                    className="w-full px-4 py-3 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors text-left"
                                  >
                                    <div className="flex items-center gap-3">
                                      <span className="font-semibold text-xs text-slate-900 dark:text-white">{topic.title}</span>
                                      <span className={`text-[10px] px-2 py-0.5 rounded-md font-medium ${
                                        topic.difficulty === 'Hard' ? 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300' :
                                        topic.difficulty === 'Medium' ? 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300' :
                                        'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                                      }`}>
                                        {topic.difficulty}
                                      </span>
                                      {isStrong && <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-md font-bold">💪 Strong</span>}
                                      {isWeak && <span className="text-[10px] bg-rose-100 text-rose-800 px-2 py-0.5 rounded-md font-bold">⚠ Weak</span>}
                                    </div>
                                    {isTopicExpanded ? <ChevronDown className="w-4 h-4 text-slate-400" /> : <ChevronRight className="w-4 h-4 text-slate-400" />}
                                  </button>

                                  {/* Subtopics List */}
                                  {isTopicExpanded && (
                                    <div className="p-3 bg-slate-50/60 dark:bg-slate-950/40 border-t border-slate-100 dark:border-slate-800 space-y-2">
                                      {topic.subtopics.map((sub) => {
                                        const isBookmarked = bookmarks.includes(sub.id);
                                        const matchesSearch = !searchQuery || sub.title.toLowerCase().includes(searchQuery.toLowerCase()) || topic.title.toLowerCase().includes(searchQuery.toLowerCase());
                                        const matchesFilter = statusFilter === 'all'
                                          || (statusFilter === 'completed' && sub.completed)
                                          || (statusFilter === 'pending' && !sub.completed)
                                          || (statusFilter === 'weak' && isWeak)
                                          || (statusFilter === 'strong' && isStrong);

                                        if (!matchesSearch || !matchesFilter) return null;

                                        return (
                                          <div
                                            key={sub.id}
                                            className={`p-3 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all ${
                                              sub.completed
                                                ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200/70 dark:border-emerald-800/40'
                                                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                                            }`}
                                          >
                                            <div className="flex items-start sm:items-center gap-3 min-w-0">
                                              <button
                                                onClick={() => toggleSubtopicCompletion(sub.id)}
                                                className="mt-0.5 sm:mt-0 text-slate-400 hover:text-blue-600 transition-colors"
                                              >
                                                {sub.completed ? (
                                                  <CheckSquare className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                                                ) : (
                                                  <Square className="w-5 h-5" />
                                                )}
                                              </button>

                                              <div className="min-w-0">
                                                <h5 className={`text-xs font-semibold ${sub.completed ? 'text-emerald-900 dark:text-emerald-200 line-through' : 'text-slate-900 dark:text-white'}`}>
                                                  {sub.title}
                                                </h5>
                                                <div className="flex flex-wrap items-center gap-2 text-[10px] text-slate-500 dark:text-slate-400 mt-1">
                                                  <span>Status: {sub.completed ? '✓ Completed' : 'Pending'}</span>
                                                  {sub.lastStudied && <span>• Last studied: {sub.lastStudied}</span>}
                                                  {sub.revisionDue && <span className="text-amber-600 font-semibold">• Revision due: {sub.revisionDue}</span>}
                                                </div>
                                              </div>
                                            </div>

                                            <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                                              <button
                                                onClick={() => toggleBookmark(sub.id)}
                                                className={`p-1.5 rounded-lg border text-xs transition-colors ${
                                                  isBookmarked
                                                    ? 'bg-amber-100 dark:bg-amber-950 border-amber-300 text-amber-600'
                                                    : 'border-slate-200 dark:border-slate-700 text-slate-400 hover:text-amber-500'
                                                }`}
                                                title="Bookmark topic"
                                              >
                                                <Bookmark className="w-3.5 h-3.5 fill-current" />
                                              </button>

                                              <button
                                                onClick={() => {
                                                  setSelectedTopicId(sub.id);
                                                  setActiveTab('topic-learning');
                                                }}
                                                className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium text-xs flex items-center gap-1 shadow-xs transition-colors"
                                              >
                                                <BookOpen className="w-3.5 h-3.5" />
                                                Learn Topic
                                              </button>
                                            </div>
                                          </div>
                                        );
                                      })}
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
