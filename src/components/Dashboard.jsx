import React from 'react';
import { useApp } from '../context/AppContext';
import {
  TrendingUp,
  CheckCircle2,
  Clock,
  RotateCcw,
  BookOpen,
  Award,
  AlertTriangle,
  Flame,
  ArrowRight,
  Sparkles,
  Calculator,
  Brain,
  Globe,
  Plus
} from 'lucide-react';

export const Dashboard = () => {
  const {
    stats,
    setActiveTab,
    setSelectedTopicId,
    dailyGoals,
    setDailyGoals,
    testResults,
    strongAreas,
    weakAreas,
    userProfile,
    toggleSubtopicCompletion
  } = useApp();

  // Recommended Next to Study topics
  const nextToStudyList = [
    {
      id: 'percentage-basics',
      subject: 'Quantitative Aptitude',
      topic: 'Percentage',
      subtopic: 'Basic Concepts & Fraction Conversions',
      duration: '45 mins',
      priority: 'High'
    },
    {
      id: 'syllogism-venn',
      subject: 'General Intelligence & Reasoning',
      topic: 'Syllogism',
      subtopic: 'Venn Diagram & 100-50 Rules',
      duration: '30 mins',
      priority: 'High'
    },
    {
      id: 'trig-identities',
      subject: 'Quantitative Aptitude',
      topic: 'Trigonometry',
      subtopic: 'Trigonometric Ratios & Value Putting',
      duration: '50 mins',
      priority: 'Weak Area'
    },
    {
      id: 'hist-modern-national-movement',
      subject: 'General Awareness',
      topic: 'Modern History',
      subtopic: 'Modern History & Indian National Movement (1857-1947)',
      duration: '60 mins',
      priority: 'Weak Area'
    }
  ];

  // Latest test score trend
  const scoreTrend = testResults.map(t => t.score);
  const latestScore = scoreTrend.length > 0 ? scoreTrend[0] : 138;
  const previousScore = scoreTrend.length > 1 ? scoreTrend[1] : 127;
  const scoreDiff = latestScore - previousScore;

  return (
    <div className="space-y-8 pb-12 animate-in fade-in duration-300">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 -mt-10 -mr-10 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-blue-200 text-xs font-semibold uppercase tracking-wider mb-2">
              <Sparkles className="w-4 h-4 text-amber-300" /> SSC CGL Preparation Dashboard
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              WELCOME BACK, <span className="text-amber-300">{userProfile.name.toUpperCase()}</span> 👋
            </h2>
            <p className="text-blue-100 text-sm mt-1 max-w-xl">
              Target Year {userProfile.targetYear} • Tier 1 & Tier 2 Preparation Manager. Here is what you should study next to stay on track.
            </p>
          </div>

          <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 shrink-0">
            <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-400/30 flex items-center justify-center text-amber-300">
              <Flame className="w-7 h-7 fill-amber-400" />
            </div>
            <div>
              <div className="text-xs text-blue-200 font-medium">Study Streak</div>
              <div className="text-2xl font-black text-white font-mono">{userProfile.streak} Days 🔥</div>
            </div>
          </div>
        </div>
      </div>

      {/* Top Key Metrics Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
            <span className="text-xs font-semibold">Total Topics</span>
            <BookOpen className="w-4 h-4 text-blue-500" />
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white font-mono">{stats.totalSubtopics}</div>
          <div className="text-xs text-slate-500 mt-1">Tier 1 & Tier 2 Modules</div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
            <span className="text-xs font-semibold">Completed Topics</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 font-mono">{stats.completedSubtopics}</div>
          <div className="text-xs text-slate-500 mt-1">{stats.remainingSubtopics} topics remaining</div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
            <span className="text-xs font-semibold">Mock Test Score</span>
            <TrendingUp className="w-4 h-4 text-indigo-500" />
          </div>
          <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400 font-mono">{latestScore} / 200</div>
          <div className="text-xs text-emerald-600 font-semibold mt-1">
            {scoreDiff >= 0 ? `+${scoreDiff} pts from last test` : `${scoreDiff} pts`}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
            <span className="text-xs font-semibold">Preparation Health</span>
            <Award className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-bold text-amber-600 dark:text-amber-400 font-mono">{stats.prepHealth}%</div>
          <div className="text-xs text-slate-500 mt-1">Syllabus + Accuracy score</div>
        </div>
      </div>

      {/* Main Grid Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Next To Study + Syllabus Progress */}
        <div className="lg:col-span-2 space-y-8">
          {/* PROMINENT NEXT TO STUDY CARD */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-ping" />
                  NEXT TO STUDY
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Personalized smart recommendations based on remaining syllabus & weak areas</p>
              </div>
              <button
                onClick={() => setActiveTab('syllabus')}
                className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
              >
                View Syllabus <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-3">
              {nextToStudyList.map((item, index) => (
                <div
                  key={item.id}
                  className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 flex items-center justify-between gap-4 hover:border-blue-300 dark:hover:border-blue-700 transition-all group"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="w-8 h-8 rounded-xl bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 font-bold text-sm flex items-center justify-center shrink-0">
                      {index + 1}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">{item.subject}</span>
                        {item.priority === 'Weak Area' && (
                          <span className="text-[10px] bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 px-2 py-0.5 rounded-full font-medium">Weak Area</span>
                        )}
                      </div>
                      <h4 className="font-semibold text-slate-900 dark:text-white text-sm truncate">{item.topic} – {item.subtopic}</h4>
                      <div className="flex items-center gap-3 text-xs text-slate-500 mt-1">
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3 text-slate-400" /> {item.duration}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedTopicId(item.id);
                      setActiveTab('topic-learning');
                    }}
                    className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium text-xs shadow-xs transition-colors shrink-0 flex items-center gap-1.5"
                  >
                    Start Learning
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Syllabus Progress Bars */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Syllabus Completion Overview</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Hierarchical breakdown across Tier 1 and Tier 2 subjects</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300">
                  Overall {stats.overallPct}%
                </span>
              </div>
            </div>

            {/* Tier Bars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
                <div className="flex justify-between text-xs font-bold mb-2">
                  <span className="text-slate-800 dark:text-slate-200">Tier 1 Syllabus</span>
                  <span className="text-blue-600 font-mono">{stats.tier1Pct}%</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 h-2.5 rounded-full overflow-hidden">
                  <div className="bg-blue-600 h-full rounded-full transition-all duration-500" style={{ width: `${stats.tier1Pct}%` }} />
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
                <div className="flex justify-between text-xs font-bold mb-2">
                  <span className="text-slate-800 dark:text-slate-200">Tier 2 Mains Syllabus</span>
                  <span className="text-indigo-600 font-mono">{stats.tier2Pct}%</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 h-2.5 rounded-full overflow-hidden">
                  <div className="bg-indigo-600 h-full rounded-full transition-all duration-500" style={{ width: `${stats.tier2Pct}%` }} />
                </div>
              </div>
            </div>

            {/* Subject Bars */}
            <div className="space-y-4 pt-2">
              {Object.entries(stats.subjectStats).map(([subjId, data]) => {
                const pct = data.total > 0 ? Math.round((data.completed / data.total) * 100) : 0;
                return (
                  <div key={subjId} className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-semibold text-slate-800 dark:text-slate-200">{data.title}</span>
                      <span className="font-mono text-slate-500 dark:text-slate-400">{data.completed}/{data.total} topics ({pct}%)</span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          pct >= 75 ? 'bg-emerald-500' : pct >= 50 ? 'bg-blue-500' : 'bg-amber-500'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Today's Goals + Revision + Strong/Weak summary */}
        <div className="space-y-8">
          {/* Today's Goals Card */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Clock className="w-4 h-4 text-blue-600" /> Today's Study Plan
              </h3>
              <button
                onClick={() => setActiveTab('study-plan')}
                className="text-xs text-blue-600 dark:text-blue-400 hover:underline font-semibold"
              >
                Manage
              </button>
            </div>

            <div className="space-y-2.5">
              {dailyGoals.map(goal => (
                <div
                  key={goal.id}
                  className={`p-3 rounded-xl border text-xs flex items-center justify-between transition-all ${
                    goal.completed
                      ? 'bg-emerald-50/60 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/50 text-slate-500 line-through'
                      : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <button
                      onClick={() => toggleSubtopicCompletion(goal.subtopicId)}
                      className={`w-5 h-5 rounded-md flex items-center justify-center border transition-colors ${
                        goal.completed
                          ? 'bg-emerald-600 border-emerald-600 text-white'
                          : 'border-slate-300 dark:border-slate-600 hover:border-blue-500'
                      }`}
                    >
                      {goal.completed && <CheckCircle2 className="w-3.5 h-3.5" />}
                    </button>
                    <div className="truncate">
                      <p className="font-semibold truncate">{goal.topic}</p>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400">{goal.targetMinutes} mins • {goal.subject}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Revision Due Alert Card */}
          <div className="bg-gradient-to-br from-amber-500/10 via-amber-500/5 to-transparent rounded-3xl p-6 border border-amber-200 dark:border-amber-900/50 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-amber-900 dark:text-amber-200 flex items-center gap-2">
                <RotateCcw className="w-4 h-4 text-amber-600" /> Revision Due Today
              </h3>
              <button
                onClick={() => setActiveTab('revision')}
                className="text-xs text-amber-700 dark:text-amber-300 hover:underline font-semibold"
              >
                View All
              </button>
            </div>

            <div className="space-y-2">
              <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-amber-200/80 dark:border-amber-800/50 flex items-center justify-between text-xs">
                <div>
                  <p className="font-semibold text-slate-800 dark:text-slate-200">Percentage (Quant)</p>
                  <p className="text-[10px] text-slate-500">7 days interval revision</p>
                </div>
                <button
                  onClick={() => setActiveTab('revision')}
                  className="px-2.5 py-1 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-medium text-[11px]"
                >
                  Revise
                </button>
              </div>

              <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-amber-200/80 dark:border-amber-800/50 flex items-center justify-between text-xs">
                <div>
                  <p className="font-semibold text-slate-800 dark:text-slate-200">Indian Polity (GA)</p>
                  <p className="text-[10px] text-slate-500">Fundamental Rights articles</p>
                </div>
                <button
                  onClick={() => setActiveTab('revision')}
                  className="px-2.5 py-1 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-medium text-[11px]"
                >
                  Revise
                </button>
              </div>
            </div>
          </div>

          {/* Strong & Weak Areas Summary */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Strength & Weakness</h3>
              <button
                onClick={() => setActiveTab('strong-areas')}
                className="text-xs text-blue-600 dark:text-blue-400 hover:underline font-semibold"
              >
                Analyze
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <div className="flex items-center gap-1.5 text-emerald-600 font-semibold mb-1.5">
                  <Award className="w-4 h-4" /> Strong Topics ({strongAreas.length})
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {strongAreas.map(id => (
                    <span key={id} className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/50 font-medium">
                      ✓ {id.replace('quant-', '').replace('reas-', '').replace('polity-', '')}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-1.5 text-rose-600 font-semibold mb-1.5">
                  <AlertTriangle className="w-4 h-4" /> Weak Topics ({weakAreas.length})
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {weakAreas.map(id => (
                    <span key={id} className="px-2.5 py-1 rounded-lg bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800/50 font-medium">
                      ⚠ {id.replace('quant-', '').replace('hist-', '')}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
