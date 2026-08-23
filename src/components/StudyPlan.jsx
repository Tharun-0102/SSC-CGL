import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CalendarCheck, Plus, CheckCircle2, Clock, Trash2, ArrowRight, Play } from 'lucide-react';

export const StudyPlan = () => {
  const {
    dailyGoals,
    setDailyGoals,
    toggleSubtopicCompletion,
    setSelectedTopicId,
    setActiveTab,
    setTimerSubject,
    setTimerRunning,
    userProfile
  } = useApp();

  const [newSubject, setNewSubject] = useState('Quantitative Aptitude');
  const [newTopic, setNewTopic] = useState('');
  const [newDuration, setNewDuration] = useState(45);

  const addCustomGoal = (e) => {
    e.preventDefault();
    if (!newTopic.trim()) return;
    const newGoal = {
      id: 'goal-' + Date.now(),
      subject: newSubject,
      topic: newTopic,
      subtopic: newTopic,
      targetMinutes: Number(newDuration),
      completed: false,
      subtopicId: 'percentage-basics'
    };
    setDailyGoals(prev => [...prev, newGoal]);
    setNewTopic('');
  };

  const removeGoal = (id) => {
    setDailyGoals(prev => prev.filter(g => g.id !== id));
  };

  const totalPlannedMins = dailyGoals.reduce((acc, curr) => acc + curr.targetMinutes, 0);
  const completedMins = dailyGoals.filter(g => g.completed).reduce((acc, curr) => acc + curr.targetMinutes, 0);
  const totalHours = (totalPlannedMins / 60).toFixed(1);
  const completedHours = (completedMins / 60).toFixed(1);

  return (
    <div className="space-y-8 pb-16 animate-in fade-in duration-300">
      {/* Banner */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <CalendarCheck className="w-6 h-6 text-blue-600" /> Today's Preparation Plan
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Target daily study budget: <span className="font-semibold text-slate-800 dark:text-slate-200">{userProfile.dailyTargetHours} hours</span>. Auto-generated based on remaining syllabus & weak areas.
          </p>
        </div>

        <div className="flex items-center gap-4 bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-700/60 shrink-0">
          <div>
            <div className="text-xs text-slate-500 font-medium">Daily Progress</div>
            <div className="text-xl font-bold text-blue-600 font-mono">{completedHours} / {totalHours} hrs</div>
          </div>
          <div className="w-12 h-12 rounded-full border-4 border-blue-600/20 border-t-blue-600 flex items-center justify-center font-bold text-xs text-blue-600">
            {totalPlannedMins > 0 ? Math.round((completedMins / totalPlannedMins) * 100) : 0}%
          </div>
        </div>
      </div>

      {/* Goals Checklist */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <h3 className="text-base font-bold text-slate-900 dark:text-white">Scheduled Tasks for Today</h3>

        <div className="space-y-3">
          {dailyGoals.map((goal) => (
            <div
              key={goal.id}
              className={`p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all ${
                goal.completed
                  ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200/70 dark:border-emerald-800/40 text-slate-500'
                  : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200'
              }`}
            >
              <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                <button
                  onClick={() => toggleSubtopicCompletion(goal.subtopicId)}
                  className={`w-6 h-6 rounded-lg flex items-center justify-center border transition-colors shrink-0 mt-0.5 sm:mt-0 ${
                    goal.completed
                      ? 'bg-emerald-600 border-emerald-600 text-white'
                      : 'border-slate-300 dark:border-slate-600 hover:border-blue-500'
                  }`}
                >
                  {goal.completed && <CheckCircle2 className="w-4 h-4" />}
                </button>

                <div className="min-w-0">
                  <span className="text-[11px] font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">{goal.subject}</span>
                  <h4 className={`text-sm font-bold truncate ${goal.completed ? 'line-through text-emerald-900 dark:text-emerald-300' : ''}`}>
                    {goal.topic} – {goal.subtopic}
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1">
                    <Clock className="w-3 h-3" /> Allocated Time: {goal.targetMinutes} minutes
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                <button
                  onClick={() => {
                    setTimerSubject(goal.subject);
                    setTimerRunning(true);
                  }}
                  className="px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-semibold text-xs flex items-center gap-1.5 hover:bg-indigo-100 transition-colors"
                >
                  <Play className="w-3.5 h-3.5 fill-current" /> Start Timer
                </button>

                <button
                  onClick={() => {
                    setSelectedTopicId(goal.subtopicId);
                    setActiveTab('topic-learning');
                  }}
                  className="px-3 py-1.5 rounded-xl bg-blue-600 text-white font-medium text-xs flex items-center gap-1 hover:bg-blue-700 transition-colors"
                >
                  Learn <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => removeGoal(goal.id)}
                  className="p-1.5 text-slate-400 hover:text-rose-600 transition-colors"
                  title="Remove goal"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Custom Goal Form */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Plus className="w-4 h-4 text-blue-600" /> Add Custom Goal to Today's Plan
        </h3>

        <form onSubmit={addCustomGoal} className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">Subject</label>
            <select
              value={newSubject}
              onChange={(e) => setNewSubject(e.target.value)}
              className="w-full p-2.5 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-800 dark:text-slate-200"
            >
              <option value="Quantitative Aptitude">Quantitative Aptitude</option>
              <option value="General Intelligence & Reasoning">Reasoning</option>
              <option value="English Comprehension">English Comprehension</option>
              <option value="General Awareness">General Awareness</option>
              <option value="Computer Knowledge">Computer Knowledge</option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">Topic Name</label>
            <input
              type="text"
              value={newTopic}
              onChange={(e) => setNewTopic(e.target.value)}
              placeholder="e.g. Algebra Formulas Practice"
              className="w-full p-2.5 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-800 dark:text-slate-200"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">Minutes</label>
            <div className="flex gap-2">
              <input
                type="number"
                value={newDuration}
                onChange={(e) => setNewDuration(e.target.value)}
                className="w-full p-2.5 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-800 dark:text-slate-200"
              />
              <button
                type="submit"
                className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs shrink-0"
              >
                Add Goal
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
