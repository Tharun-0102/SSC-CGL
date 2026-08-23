import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { MobileNav } from './components/MobileNav';

// Views
import { Dashboard } from './components/Dashboard';
import { SyllabusTree } from './components/SyllabusTree';
import { TopicLearning } from './components/TopicLearning';
import { StudyPlan } from './components/StudyPlan';
import { CompletedTopicsTable } from './components/CompletedTopicsTable';
import { TestTracker } from './components/TestTracker';
import { StrongWeakAreas } from './components/StrongWeakAreas';
import { PersonalizedPlan } from './components/PersonalizedPlan';
import { RevisionSystem } from './components/RevisionSystem';
import { NotesBookmarks } from './components/NotesBookmarks';
import { StudyCalendar } from './components/StudyCalendar';
import { Settings } from './components/Settings';

const MainContent = () => {
  const { activeTab } = useApp();

  return (
    <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full pb-24 lg:pb-12">
      {activeTab === 'dashboard' && <Dashboard />}
      {activeTab === 'syllabus' && <SyllabusTree />}
      {activeTab === 'topic-learning' && <TopicLearning />}
      {activeTab === 'study-plan' && <StudyPlan />}
      {activeTab === 'completed-topics' && <CompletedTopicsTable />}
      {activeTab === 'test-tracker' && <TestTracker />}
      {activeTab === 'strong-areas' && <StrongWeakAreas />}
      {activeTab === 'weak-areas' && <StrongWeakAreas />}
      {activeTab === 'personalized-plan' && <PersonalizedPlan />}
      {activeTab === 'revision' && <RevisionSystem />}
      {activeTab === 'notes-bookmarks' && <NotesBookmarks />}
      {activeTab === 'calendar' && <StudyCalendar />}
      {activeTab === 'settings' && <Settings />}
    </main>
  );
};

export function App() {
  return (
    <AppProvider>
      <div className="min-h-screen flex bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-200">
        {/* Desktop Sidebar */}
        <Sidebar />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0">
          <Header />
          <MainContent />
        </div>

        {/* Mobile Navigation Bar */}
        <MobileNav />
      </div>
    </AppProvider>
  );
}

export default App;
