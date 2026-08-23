import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  BookOpen,
  CheckSquare,
  Square,
  Bookmark,
  Star,
  Clock,
  HelpCircle,
  Zap,
  AlertTriangle,
  Lightbulb,
  FileText,
  CheckCircle2,
  ArrowLeft
} from 'lucide-react';

export const TopicLearning = () => {
  const {
    selectedTopicId,
    getSubtopicDetails,
    toggleSubtopicCompletion,
    setSubtopicConfidence,
    notes,
    updateNote,
    bookmarks,
    toggleBookmark,
    setActiveTab,
    timerRunning,
    setTimerRunning,
    setTimerSubject
  } = useApp();

  const topicData = getSubtopicDetails(selectedTopicId || 'percentage-basics');
  const [localNote, setLocalNote] = useState(notes[selectedTopicId] || '');

  if (!topicData) {
    return (
      <div className="p-12 text-center space-y-4">
        <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200">No topic selected</h3>
        <p className="text-sm text-slate-500">Please select a topic from the syllabus tree to start studying.</p>
        <button
          onClick={() => setActiveTab('syllabus')}
          className="px-4 py-2 bg-blue-600 text-white font-medium text-sm rounded-xl"
        >
          Go to Syllabus Tree
        </button>
      </div>
    );
  }

  const { tier, subject, topic, subtopic } = topicData;
  const content = subtopic.content || {
    overview: {
      definition: 'Standard SSC CGL concept module.',
      importance: 'Essential topic for scoring in Tier 1 and Tier 2.',
      examWeightage: 'Medium',
      questionTypes: ['Concept questions', 'Direct numericals', 'Application word problems']
    },
    concepts: ['Read through standard formulas and practice solved examples.'],
    formulas: ['Formula 1: Standard conversion = Value / Base × 100'],
    shortcuts: ['Use direct option elimination and unit digit inspection.'],
    examples: [
      {
        question: 'Sample SSC CGL exam question for this subtopic.',
        solution: 'Step 1: Identify given parameters.\nStep 2: Apply direct formula.\nStep 3: Arrive at final answer.',
        tip: 'Verify calculations before marking final answer.'
      }
    ],
    commonMistakes: ['Skipping base value validation.', 'Rushing through unit conversions.'],
    examStrategy: 'Solve known standard patterns first in the first round of the mock exam.',
    revisionSummary: ['Key formula review', 'Memorize shortcut tricks']
  };

  const isBookmarked = bookmarks.includes(subtopic.id);

  return (
    <div className="space-y-8 pb-16 animate-in fade-in duration-300">
      {/* Top Breadcrumb Header */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <button
            onClick={() => setActiveTab('syllabus')}
            className="text-xs font-semibold text-slate-500 hover:text-blue-600 flex items-center gap-1.5 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Syllabus Tree
          </button>

          <div className="flex items-center gap-2">
            <span className="text-xs px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 font-semibold border border-blue-200 dark:border-blue-800">
              {tier.title} • {subject.title}
            </span>
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {topic.title}: {subtopic.title}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              SSC CGL Comprehensive Study Module • Comprehensive Theory, Formulas, Shortcuts & Examples
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => toggleBookmark(subtopic.id)}
              className={`p-3 rounded-2xl border transition-all ${
                isBookmarked
                  ? 'bg-amber-50 dark:bg-amber-950 border-amber-300 text-amber-600'
                  : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400 hover:text-amber-500'
              }`}
              title="Bookmark Topic"
            >
              <Bookmark className="w-5 h-5 fill-current" />
            </button>

            <button
              onClick={() => {
                setTimerSubject(subject.title);
                setTimerRunning(!timerRunning);
              }}
              className="px-4 py-2.5 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 font-semibold text-xs flex items-center gap-2 hover:bg-indigo-100 transition-colors"
            >
              <Clock className="w-4 h-4 text-indigo-600" />
              {timerRunning ? 'Pause Study Timer' : 'Start Study Timer'}
            </button>

            <button
              onClick={() => toggleSubtopicCompletion(subtopic.id)}
              className={`px-5 py-2.5 rounded-2xl font-bold text-xs flex items-center gap-2 transition-all shadow-md ${
                subtopic.completed
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-600/20'
                  : 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-600/20'
              }`}
            >
              {subtopic.completed ? (
                <>
                  <CheckCircle2 className="w-4 h-4" /> Marked as Completed
                </>
              ) : (
                <>
                  <CheckSquare className="w-4 h-4" /> Mark Topic Completed
                </>
              )}
            </button>
          </div>
        </div>

        {/* Confidence Rating Bar */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center gap-4 text-xs">
          <span className="font-medium text-slate-600 dark:text-slate-400">Personal Confidence:</span>
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((lvl) => (
              <button
                key={lvl}
                onClick={() => setSubtopicConfidence(subtopic.id, lvl)}
                className="p-1 hover:scale-125 transition-transform"
              >
                <Star
                  className={`w-4 h-4 ${
                    lvl <= (subtopic.confidence || 3)
                      ? 'text-amber-400 fill-amber-400'
                      : 'text-slate-300 dark:text-slate-700'
                  }`}
                />
              </button>
            ))}
          </div>
          <span className="text-slate-400 font-mono text-[11px]">
            ({subtopic.confidence || 3}/5 Confidence)
          </span>
        </div>
      </div>

      {/* 1. TOPIC OVERVIEW */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2.5">
          <BookOpen className="w-5 h-5 text-blue-600" />
          1. Topic Overview & SSC Weightage
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-blue-50/60 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/50 space-y-2">
            <h4 className="font-semibold text-xs text-blue-900 dark:text-blue-200 uppercase tracking-wider">What is this topic?</h4>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{content.overview.definition}</p>
          </div>

          <div className="p-4 rounded-2xl bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-100 dark:border-emerald-900/50 space-y-2">
            <h4 className="font-semibold text-xs text-emerald-900 dark:text-emerald-200 uppercase tracking-wider">Why is it important for SSC CGL?</h4>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{content.overview.importance}</p>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60 space-y-2">
          <h4 className="font-semibold text-xs text-slate-800 dark:text-slate-200">Question Types in Exam:</h4>
          <div className="flex flex-wrap gap-2">
            {content.overview.questionTypes?.map((q, idx) => (
              <span key={idx} className="px-3 py-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-300">
                • {q}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 2. CONCEPT EXPLANATION */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2.5">
          <Lightbulb className="w-5 h-5 text-amber-500" />
          2. Beginner-Friendly Concept Explanation
        </h2>

        <div className="space-y-3">
          {content.concepts?.map((c, i) => (
            <div key={i} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800 text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/60 text-blue-600 dark:text-blue-300 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                {i + 1}
              </span>
              <span>{c}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 3. FORMULAS & SHORTCUTS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Formulas */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Zap className="w-4 h-4 text-blue-600" />
            3. Important Formulas
          </h2>
          <div className="space-y-2.5">
            {content.formulas?.map((f, i) => (
              <div key={i} className="p-3.5 rounded-xl bg-blue-50/50 dark:bg-blue-950/40 border border-blue-200/60 dark:border-blue-800/50 font-mono text-xs font-semibold text-blue-900 dark:text-blue-200">
                {f}
              </div>
            ))}
          </div>
        </div>

        {/* Shortcuts */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-500" />
            4. SSC-Specific Shortcuts & Tricks
          </h2>
          <div className="space-y-2.5">
            {content.shortcuts?.map((s, i) => (
              <div key={i} className="p-3.5 rounded-xl bg-amber-50/50 dark:bg-amber-950/40 border border-amber-200/60 dark:border-amber-800/50 text-xs text-amber-900 dark:text-amber-200 font-medium">
                ⚡ {s}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 5. SOLVED EXAMPLES */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2.5">
          <HelpCircle className="w-5 h-5 text-indigo-600" />
          5. Step-by-Step Solved SSC CGL Examples
        </h2>

        <div className="space-y-6">
          {content.examples?.map((ex, idx) => (
            <div key={idx} className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/70 space-y-3">
              <div className="flex items-start gap-2 font-semibold text-xs sm:text-sm text-slate-900 dark:text-white">
                <span className="px-2 py-0.5 rounded-md bg-indigo-600 text-white font-bold text-xs shrink-0">
                  Ex {idx + 1}
                </span>
                <span>{ex.question}</span>
              </div>

              <div className="pl-4 border-l-2 border-indigo-500 space-y-1.5 text-xs text-slate-700 dark:text-slate-300 font-mono whitespace-pre-line">
                <span className="font-sans font-bold text-indigo-600 dark:text-indigo-400 block text-[11px] uppercase tracking-wider">Solution:</span>
                {ex.solution}
              </div>

              {ex.tip && (
                <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/60 dark:border-emerald-800/50 text-xs text-emerald-800 dark:text-emerald-300 font-medium flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Exam Speed Tip: {ex.tip}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 6. COMMON MISTAKES & EXAM STRATEGY */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-rose-600 dark:text-rose-400 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" />
            6. Common Student Mistakes & Traps
          </h2>
          <div className="space-y-2">
            {content.commonMistakes?.map((m, i) => (
              <div key={i} className="p-3 rounded-xl bg-rose-50/60 dark:bg-rose-950/40 border border-rose-200/60 dark:border-rose-800/50 text-xs text-rose-800 dark:text-rose-300">
                ❌ {m}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Zap className="w-4 h-4 text-emerald-500" />
            7. SSC Exam Strategy & Approach
          </h2>
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-xs text-slate-800 dark:text-slate-200 leading-relaxed">
            {content.examStrategy}
          </div>
        </div>
      </div>

      {/* 8. REVISION SUMMARY CHEATSHEET */}
      <div className="bg-gradient-to-br from-blue-900 to-indigo-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl space-y-4">
        <h2 className="text-lg font-bold text-white flex items-center gap-2.5">
          <Sparkles className="w-5 h-5 text-amber-400" />
          8. 60-Second Revision Summary
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {content.revisionSummary?.map((s, i) => (
            <div key={i} className="p-3.5 rounded-xl bg-white/10 border border-white/20 backdrop-blur-md text-xs font-semibold text-blue-100">
              ✓ {s}
            </div>
          ))}
        </div>
      </div>

      {/* MY NOTES EDITOR FOR THIS TOPIC */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <FileText className="w-4 h-4 text-blue-600" />
          My Personal Notes for {subtopic.title}
        </h2>
        <textarea
          rows={4}
          value={localNote}
          onChange={(e) => {
            setLocalNote(e.target.value);
            updateNote(subtopic.id, e.target.value);
          }}
          placeholder="Write your personal shortcuts, mistakes, formulas, or reminders for this topic..."
          className="w-full p-4 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-slate-200 placeholder-slate-400"
        />
        <div className="flex justify-end">
          <span className="text-[11px] text-slate-400">Notes auto-saved locally</span>
        </div>
      </div>
    </div>
  );
};
