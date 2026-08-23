import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { FileText, Bookmark, Search, BookOpen, Trash2 } from 'lucide-react';

export const NotesBookmarks = () => {
  const { notes, bookmarks, setSelectedTopicId, setActiveTab, toggleBookmark } = useApp();
  const [activeTabSub, setActiveTabSub] = useState('notes'); // notes or bookmarks
  const [searchQuery, setSearchQuery] = useState('');

  const notesList = Object.entries(notes).filter(([id, text]) => text && text.trim().length > 0);

  return (
    <div className="space-y-8 pb-16 animate-in fade-in duration-300">
      {/* Banner */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <FileText className="w-6 h-6 text-blue-600" /> My Notes & Bookmarked Topics
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Global search across personal topic notes, key formulas, shortcuts, and saved bookmarks.
          </p>
        </div>

        <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1.5 rounded-2xl shrink-0">
          <button
            onClick={() => setActiveTabSub('notes')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTabSub === 'notes'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            📝 Notes ({notesList.length})
          </button>
          <button
            onClick={() => setActiveTabSub('bookmarks')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTabSub === 'bookmarks'
                ? 'bg-amber-500 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            🔖 Bookmarks ({bookmarks.length})
          </button>
        </div>
      </div>

      {/* List Content */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        {activeTabSub === 'notes' ? (
          <div className="space-y-4">
            {notesList.length === 0 ? (
              <p className="text-slate-400 text-xs py-8 text-center">No topic notes created yet. Click any topic to add notes!</p>
            ) : (
              notesList.map(([topicId, noteText]) => (
                <div key={topicId} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/70 space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white capitalize">{topicId.replace('-', ' ')}</h4>
                    <button
                      onClick={() => {
                        setSelectedTopicId(topicId);
                        setActiveTab('topic-learning');
                      }}
                      className="px-3 py-1 bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-300 font-semibold text-xs rounded-lg flex items-center gap-1"
                    >
                      <BookOpen className="w-3.5 h-3.5" /> Open Topic
                    </button>
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-300 font-mono whitespace-pre-wrap">{noteText}</p>
                </div>
              ))
            )}
          </div>
        ) : (
          <div className="space-y-3">
            {bookmarks.length === 0 ? (
              <p className="text-slate-400 text-xs py-8 text-center">No topics bookmarked yet.</p>
            ) : (
              bookmarks.map((topicId) => (
                <div key={topicId} className="p-4 rounded-2xl bg-amber-50/40 dark:bg-amber-950/20 border border-amber-200/60 dark:border-amber-800/40 flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white capitalize">{topicId.replace('-', ' ')}</h4>
                    <p className="text-xs text-amber-700 dark:text-amber-300">Bookmarked for quick access</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        setSelectedTopicId(topicId);
                        setActiveTab('topic-learning');
                      }}
                      className="px-3 py-1.5 bg-blue-600 text-white font-bold text-xs rounded-xl"
                    >
                      Open Topic
                    </button>
                    <button
                      onClick={() => toggleBookmark(topicId)}
                      className="p-1.5 text-slate-400 hover:text-rose-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};
