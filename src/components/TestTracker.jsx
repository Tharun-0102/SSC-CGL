import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { LineChart, Plus, TrendingUp, AlertTriangle, CheckCircle2, Award, X } from 'lucide-react';

export const TestTracker = () => {
  const { testResults, addTestResult } = useApp();
  const [showModal, setShowModal] = useState(false);

  // Form State
  const [testName, setTestName] = useState('');
  const [testType, setTestType] = useState('Full Mock');
  const [tier, setTier] = useState('Tier 1');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [totalQuestions, setTotalQuestions] = useState(100);
  const [correct, setCorrect] = useState(70);
  const [wrong, setWrong] = useState(15);
  const [marksPerCorrect, setMarksPerCorrect] = useState(2);
  const [negativePerWrong, setNegativePerWrong] = useState(0.5);

  const unattempted = Math.max(0, totalQuestions - (Number(correct) + Number(wrong)));
  const calculatedScore = (Number(correct) * Number(marksPerCorrect)) - (Number(wrong) * Number(negativePerWrong));
  const attemptedCount = Number(correct) + Number(wrong);
  const accuracy = attemptedCount > 0 ? ((Number(correct) / attemptedCount) * 100).toFixed(1) : 0;
  const attemptPct = totalQuestions > 0 ? ((attemptedCount / totalQuestions) * 100).toFixed(1) : 0;
  const negativeLost = (Number(wrong) * Number(negativePerWrong)).toFixed(1);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!testName.trim()) return;

    const newTest = {
      id: 'test-' + Date.now(),
      name: testName,
      date,
      tier,
      type: testType,
      totalQuestions: Number(totalQuestions),
      correct: Number(correct),
      wrong: Number(wrong),
      unattempted,
      marksPerCorrect: Number(marksPerCorrect),
      negativePerWrong: Number(negativePerWrong),
      totalMarks: Number(totalQuestions) * Number(marksPerCorrect),
      score: Number(calculatedScore.toFixed(1)),
      accuracy: Number(accuracy),
      attemptPct: Number(attemptPct),
      negativeLost: Number(negativeLost)
    };

    addTestResult(newTest);
    setShowModal(false);
    setTestName('');
  };

  // Metrics
  const totalTests = testResults.length;
  const avgScore = totalTests > 0 ? (testResults.reduce((a, b) => a + b.score, 0) / totalTests).toFixed(1) : 0;
  const highestScore = totalTests > 0 ? Math.max(...testResults.map(t => t.score)) : 0;
  const lowestScore = totalTests > 0 ? Math.min(...testResults.map(t => t.score)) : 0;
  const avgAccuracy = totalTests > 0 ? (testResults.reduce((a, b) => a + b.accuracy, 0) / totalTests).toFixed(1) : 0;

  // Trend detection
  const scoreArray = testResults.map(t => t.score);
  const isImproving = scoreArray.length >= 2 && scoreArray[0] >= scoreArray[1];

  return (
    <div className="space-y-8 pb-16 animate-in fade-in duration-300">
      {/* Banner */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <LineChart className="w-6 h-6 text-indigo-600" /> Test Performance Tracker
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Manually log test scores. Automatic negative marking calculation for Tier 1 (+2/-0.50) & Tier 2 custom schemes.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="px-5 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center gap-2 shadow-md shadow-indigo-600/20 shrink-0"
        >
          <Plus className="w-4 h-4" /> Add Test Result
        </button>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
          <span className="text-xs font-semibold text-slate-500">Tests Attempted</span>
          <div className="text-2xl font-bold text-slate-900 dark:text-white font-mono mt-1">{totalTests}</div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
          <span className="text-xs font-semibold text-slate-500">Average Score</span>
          <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400 font-mono mt-1">{avgScore}</div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
          <span className="text-xs font-semibold text-slate-500">Highest Score</span>
          <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 font-mono mt-1">{highestScore}</div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
          <span className="text-xs font-semibold text-slate-500">Average Accuracy</span>
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 font-mono mt-1">{avgAccuracy}%</div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 col-span-2 md:col-span-1">
          <span className="text-xs font-semibold text-slate-500">Lowest Score</span>
          <div className="text-2xl font-bold text-amber-600 dark:text-amber-400 font-mono mt-1">{lowestScore}</div>
        </div>
      </div>

      {/* Score Trend & Improvement Alert */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-emerald-500" /> Performance Trend Analysis
          </h3>
          <span className={`text-xs px-3 py-1 rounded-full font-bold ${
            isImproving ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700' : 'bg-rose-100 dark:bg-rose-950 text-rose-700'
          }`}>
            {isImproving ? '🚀 Your score is improving!' : '⚠ Performance declined recently'}
          </span>
        </div>

        {/* Visual Score Bars */}
        <div className="pt-4 flex items-end gap-3 h-40 border-b border-slate-200 dark:border-slate-800 pb-2 overflow-x-auto">
          {testResults.slice().reverse().map((t, idx) => {
            const heightPct = Math.round((t.score / 200) * 100);
            return (
              <div key={t.id} className="flex-1 flex flex-col items-center gap-2 min-w-[50px]">
                <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300 font-mono">{t.score}</span>
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-28 rounded-t-xl flex items-end overflow-hidden">
                  <div
                    className="w-full bg-gradient-to-t from-indigo-600 to-blue-500 rounded-t-xl transition-all duration-500"
                    style={{ height: `${heightPct}%` }}
                  />
                </div>
                <span className="text-[10px] text-slate-400 truncate w-full text-center">{t.name.replace('SSC CGL Mock Test ', 'M')}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Test Log Table */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden space-y-4 p-6">
        <h3 className="text-base font-bold text-slate-900 dark:text-white">Logged Test Results</h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                <th className="py-3 px-4">Test Name</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Tier / Type</th>
                <th className="py-3 px-4">Correct / Wrong</th>
                <th className="py-3 px-4">Accuracy</th>
                <th className="py-3 px-4">Negative Lost</th>
                <th className="py-3 px-4 text-right">Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
              {testResults.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40">
                  <td className="py-3 px-4 font-bold text-slate-900 dark:text-white">{t.name}</td>
                  <td className="py-3 px-4 text-slate-500 font-mono">{t.date}</td>
                  <td className="py-3 px-4 text-slate-700 dark:text-slate-300 font-medium">{t.tier} ({t.type})</td>
                  <td className="py-3 px-4 text-slate-800 dark:text-slate-200">
                    <span className="text-emerald-600 font-bold">+{t.correct}</span> / <span className="text-rose-500 font-bold">-{t.wrong}</span>
                  </td>
                  <td className="py-3 px-4 font-semibold text-blue-600 font-mono">{t.accuracy}%</td>
                  <td className="py-3 px-4 font-semibold text-rose-500 font-mono">-{t.negativeLost}</td>
                  <td className="py-3 px-4 text-right font-extrabold text-indigo-600 dark:text-indigo-400 font-mono text-sm">
                    {t.score} / {t.totalMarks || 200}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Test Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 max-w-lg w-full shadow-2xl space-y-6 animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">Add Test Result</h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Test Name</label>
                <input
                  type="text"
                  value={testName}
                  onChange={(e) => setTestName(e.target.value)}
                  placeholder="e.g. SSC CGL Full Mock 04"
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-800 dark:text-slate-200"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Tier</label>
                  <select
                    value={tier}
                    onChange={(e) => {
                      setTier(e.target.value);
                      if (e.target.value === 'Tier 1') { setMarksPerCorrect(2); setNegativePerWrong(0.5); }
                      else { setMarksPerCorrect(3); setNegativePerWrong(1); }
                    }}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-800 dark:text-slate-200"
                  >
                    <option value="Tier 1">Tier 1 (+2, -0.50)</option>
                    <option value="Tier 2">Tier 2 Mains (+3, -1.00)</option>
                    <option value="Custom">Custom Scheme</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Date</label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-800 dark:text-slate-200"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Total Qs</label>
                  <input
                    type="number"
                    value={totalQuestions}
                    onChange={(e) => setTotalQuestions(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-mono text-slate-800 dark:text-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-emerald-600 mb-1">Correct (+)</label>
                  <input
                    type="number"
                    value={correct}
                    onChange={(e) => setCorrect(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-emerald-300 rounded-xl font-mono text-slate-800 dark:text-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-rose-600 mb-1">Wrong (-)</label>
                  <input
                    type="number"
                    value={wrong}
                    onChange={(e) => setWrong(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-rose-300 rounded-xl font-mono text-slate-800 dark:text-slate-200"
                  />
                </div>
              </div>

              {/* Automatic Calculation Preview */}
              <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 space-y-1">
                <div className="flex justify-between font-bold text-indigo-900 dark:text-indigo-200">
                  <span>Calculated Net Score:</span>
                  <span className="font-mono text-sm">{calculatedScore.toFixed(1)}</span>
                </div>
                <div className="flex justify-between text-[11px] text-slate-600 dark:text-slate-400">
                  <span>Accuracy: {accuracy}% • Attempt: {attemptPct}%</span>
                  <span className="text-rose-600">Negative Lost: -{negativeLost} pts</span>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 text-slate-500 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-md"
                >
                  Save Test Score
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
