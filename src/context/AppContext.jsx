import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { SYLLABUS_DATA, DEFAULT_DAILY_GOALS, SEED_TEST_RESULTS } from '../data/syllabusData';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // 1. Initial State Loading from LocalStorage or defaults
  const [syllabus, setSyllabus] = useState(() => {
    const saved = localStorage.getItem('ssc_cgl_syllabus_v2026');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return SYLLABUS_DATA;
  });

  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedTopicId, setSelectedTopicId] = useState('quant-percentage-main');

  const [dailyGoals, setDailyGoals] = useState(() => {
    const saved = localStorage.getItem('ssc_cgl_daily_goals');
    return saved ? JSON.parse(saved) : DEFAULT_DAILY_GOALS;
  });

  const [testResults, setTestResults] = useState(() => {
    const saved = localStorage.getItem('ssc_cgl_test_results');
    return saved ? JSON.parse(saved) : SEED_TEST_RESULTS;
  });

  const [strongAreas, setStrongAreas] = useState(() => {
    const saved = localStorage.getItem('ssc_cgl_strong_areas');
    return saved ? JSON.parse(saved) : ['quant-percentage-main', 'reas-analogy-semantic', 'ga-polity-constitution'];
  });

  const [weakAreas, setWeakAreas] = useState(() => {
    const saved = localStorage.getItem('ssc_cgl_weak_areas');
    return saved ? JSON.parse(saved) : ['quant-trig-ratios', 'quant-geometry-triangles', 'ga-history-modern'];
  });

  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem('ssc_cgl_notes');
    return saved ? JSON.parse(saved) : {
      'quant-percentage-main': 'Remember: 37.5% = 3/8, 62.5% = 5/8, 87.5% = 7/8. Fraction method is 3x faster!',
      'ga-polity-constitution': 'Art 32 is Heart & Soul of Constitution. Art 17 abolishes Untouchability.'
    };
  });

  const [bookmarks, setBookmarks] = useState(() => {
    const saved = localStorage.getItem('ssc_cgl_bookmarks');
    return saved ? JSON.parse(saved) : ['quant-percentage-main', 'quant-trig-ratios'];
  });

  const [userProfile, setUserProfile] = useState(() => {
    const saved = localStorage.getItem('ssc_cgl_user_profile');
    return saved ? JSON.parse(saved) : {
      name: 'Aspirant',
      targetYear: '2026',
      targetTier: 'Tier 1 & Tier 2 Paper I',
      dailyTargetHours: 5,
      preferredStudyTime: 'Morning',
      tier1Marking: { correct: 2, wrong: 0.5 },
      tier2Marking: { correct: 3, wrong: 1.0 },
      streak: 12,
      lastStudyDate: new Date().toISOString().split('T')[0]
    };
  });

  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('ssc_cgl_dark_mode');
    return saved ? JSON.parse(saved) : false;
  });

  const [searchQuery, setSearchQuery] = useState('');

  // Study Timer state
  const [timerRunning, setTimerRunning] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [timerSubject, setTimerSubject] = useState('Quantitative Aptitude');

  const [studyHistory, setStudyHistory] = useState(() => {
    const saved = localStorage.getItem('ssc_cgl_study_history');
    return saved ? JSON.parse(saved) : [
      { date: '2026-08-21', minutes: 270, topicsCompleted: 2, testsTaken: 0 },
      { date: '2026-08-22', minutes: 300, topicsCompleted: 3, testsTaken: 1 },
      { date: '2026-08-23', minutes: 180, topicsCompleted: 1, testsTaken: 0 }
    ];
  });

  // Sync to LocalStorage
  useEffect(() => { localStorage.setItem('ssc_cgl_syllabus_v2026', JSON.stringify(syllabus)); }, [syllabus]);
  useEffect(() => { localStorage.setItem('ssc_cgl_daily_goals', JSON.stringify(dailyGoals)); }, [dailyGoals]);
  useEffect(() => { localStorage.setItem('ssc_cgl_test_results', JSON.stringify(testResults)); }, [testResults]);
  useEffect(() => { localStorage.setItem('ssc_cgl_strong_areas', JSON.stringify(strongAreas)); }, [strongAreas]);
  useEffect(() => { localStorage.setItem('ssc_cgl_weak_areas', JSON.stringify(weakAreas)); }, [weakAreas]);
  useEffect(() => { localStorage.setItem('ssc_cgl_notes', JSON.stringify(notes)); }, [notes]);
  useEffect(() => { localStorage.setItem('ssc_cgl_bookmarks', JSON.stringify(bookmarks)); }, [bookmarks]);
  useEffect(() => { localStorage.setItem('ssc_cgl_user_profile', JSON.stringify(userProfile)); }, [userProfile]);
  useEffect(() => { localStorage.setItem('ssc_cgl_dark_mode', JSON.stringify(darkMode)); }, [darkMode]);
  useEffect(() => { localStorage.setItem('ssc_cgl_study_history', JSON.stringify(studyHistory)); }, [studyHistory]);

  // Dark Mode class toggle
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Timer Tick effect
  useEffect(() => {
    let interval = null;
    if (timerRunning) {
      interval = setInterval(() => {
        setTimerSeconds(sec => sec + 1);
      }, 1000);
    } else if (!timerRunning && timerSeconds !== 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [timerRunning, timerSeconds]);

  // 2. Computed Cascading Metrics
  const stats = useMemo(() => {
    let totalSubtopics = 0;
    let completedSubtopics = 0;

    let tier1Total = 0;
    let tier1Completed = 0;

    let tier2Total = 0;
    let tier2Completed = 0;

    const subjectStats = {};
    const completedList = [];

    syllabus.forEach(tier => {
      tier.subjects.forEach(subject => {
        if (!subjectStats[subject.id]) {
          subjectStats[subject.id] = { title: subject.title, total: 0, completed: 0, icon: subject.icon, color: subject.color };
        }

        subject.topics.forEach(topic => {
          topic.subtopics.forEach(sub => {
            totalSubtopics++;
            subjectStats[subject.id].total++;

            if (tier.id === 'tier-1') {
              tier1Total++;
              if (sub.completed) tier1Completed++;
            } else {
              tier2Total++;
              if (sub.completed) tier2Completed++;
            }

            if (sub.completed) {
              completedSubtopics++;
              subjectStats[subject.id].completed++;

              completedList.push({
                subtopicId: sub.id,
                tierId: tier.id,
                tierTitle: tier.title,
                subjectId: subject.id,
                subjectTitle: subject.title,
                topicId: topic.id,
                topicTitle: topic.title,
                subtopicTitle: sub.title,
                completedDate: sub.lastStudied || '2026-08-20',
                revisionDue: sub.revisionDue || 'Due Soon',
                confidence: sub.confidence || 3
              });
            }
          });
        });
      });
    });

    const overallPct = totalSubtopics > 0 ? Math.round((completedSubtopics / totalSubtopics) * 100) : 0;
    const tier1Pct = tier1Total > 0 ? Math.round((tier1Completed / tier1Total) * 100) : 0;
    const tier2Pct = tier2Total > 0 ? Math.round((tier2Completed / tier2Total) * 100) : 0;

    const avgTestScorePct = testResults.length > 0
      ? Math.round(testResults.reduce((acc, curr) => acc + curr.accuracy, 0) / testResults.length)
      : 70;
    const prepHealth = Math.round((overallPct * 0.5) + (avgTestScorePct * 0.3) + (userProfile.streak * 1.5));

    return {
      totalSubtopics,
      completedSubtopics,
      remainingSubtopics: totalSubtopics - completedSubtopics,
      overallPct,
      tier1Pct,
      tier2Pct,
      subjectStats,
      completedList,
      prepHealth: Math.min(100, Math.max(0, prepHealth))
    };
  }, [syllabus, testResults, userProfile.streak]);

  // 3. Hierarchical Toggle Subtopic Completion
  const toggleSubtopicCompletion = (subtopicId) => {
    const nowStr = new Date().toISOString().split('T')[0];

    setSyllabus(prev => {
      return prev.map(tier => ({
        ...tier,
        subjects: tier.subjects.map(subject => ({
          ...subject,
          topics: subject.topics.map(topic => ({
            ...topic,
            subtopics: topic.subtopics.map(sub => {
              if (sub.id === subtopicId) {
                const nextStatus = !sub.completed;
                const revisionDate = new Date();
                revisionDate.setDate(revisionDate.getDate() + 7);
                const revStr = revisionDate.toISOString().split('T')[0];

                return {
                  ...sub,
                  completed: nextStatus,
                  lastStudied: nextStatus ? nowStr : sub.lastStudied,
                  revisionDue: nextStatus ? revStr : null
                };
              }
              return sub;
            })
          }))
        }))
      }));
    });

    setDailyGoals(prev => prev.map(g => g.subtopicId === subtopicId ? { ...g, completed: true } : g));
  };

  const setSubtopicConfidence = (subtopicId, confidenceLevel) => {
    setSyllabus(prev => prev.map(tier => ({
      ...tier,
      subjects: tier.subjects.map(subject => ({
        ...subject,
        topics: subject.topics.map(topic => ({
          ...topic,
          subtopics: topic.subtopics.map(sub => sub.id === subtopicId ? { ...sub, confidence: confidenceLevel } : sub)
        }))
      }))
    })));
  };

  const toggleBookmark = (subtopicId) => {
    setBookmarks(prev => prev.includes(subtopicId) ? prev.filter(id => id !== subtopicId) : [...prev, subtopicId]);
  };

  const updateNote = (subtopicId, text) => {
    setNotes(prev => ({ ...prev, [subtopicId]: text }));
  };

  const toggleStrongArea = (topicId) => {
    setStrongAreas(prev => {
      const isStrong = prev.includes(topicId);
      if (isStrong) return prev.filter(id => id !== topicId);
      setWeakAreas(w => w.filter(id => id !== topicId));
      return [...prev, topicId];
    });
  };

  const toggleWeakArea = (topicId) => {
    setWeakAreas(prev => {
      const isWeak = prev.includes(topicId);
      if (isWeak) return prev.filter(id => id !== topicId);
      setStrongAreas(s => s.filter(id => id !== topicId));
      return [...prev, topicId];
    });
  };

  const addTestResult = (newTest) => {
    setTestResults(prev => [newTest, ...prev]);
  };

  const logStudySession = () => {
    if (timerSeconds < 60) return;
    const minutesLogged = Math.round(timerSeconds / 60);
    const todayStr = new Date().toISOString().split('T')[0];

    setStudyHistory(prev => {
      const existing = prev.find(item => item.date === todayStr);
      if (existing) {
        return prev.map(item => item.date === todayStr ? { ...item, minutes: item.minutes + minutesLogged } : item);
      } else {
        return [...prev, { date: todayStr, minutes: minutesLogged, topicsCompleted: 1, testsTaken: 0 }];
      }
    });

    setTimerSeconds(0);
    setTimerRunning(false);
  };

  const getSubtopicDetails = (subId) => {
    for (const tier of syllabus) {
      for (const subject of tier.subjects) {
        for (const topic of subject.topics) {
          for (const sub of topic.subtopics) {
            if (sub.id === subId) {
              return { tier, subject, topic, subtopic: sub };
            }
          }
        }
      }
    }
    return null;
  };

  const autoSuggestions = useMemo(() => {
    const suggestions = [];
    if (testResults.length > 0) {
      const recent = testResults[0];
      if (recent.accuracy >= 85) {
        suggestions.push({
          topicId: 'quant-percentage-main',
          title: 'Percentage (Quant)',
          type: 'strong',
          reason: `High test accuracy of ${recent.accuracy}% in recent mock tests.`
        });
      }
    }
    return suggestions;
  }, [testResults]);

  const resetAllProgress = () => {
    localStorage.clear();
    setSyllabus(SYLLABUS_DATA);
    setDailyGoals(DEFAULT_DAILY_GOALS);
    setTestResults(SEED_TEST_RESULTS);
    setStrongAreas(['quant-percentage-main', 'reas-analogy-semantic']);
    setWeakAreas(['quant-trig-ratios']);
    setNotes({});
    setBookmarks([]);
  };

  return (
    <AppContext.Provider value={{
      syllabus,
      activeTab,
      setActiveTab,
      selectedTopicId,
      setSelectedTopicId,
      dailyGoals,
      setDailyGoals,
      testResults,
      addTestResult,
      strongAreas,
      toggleStrongArea,
      weakAreas,
      toggleWeakArea,
      notes,
      updateNote,
      bookmarks,
      toggleBookmark,
      userProfile,
      setUserProfile,
      darkMode,
      setDarkMode,
      searchQuery,
      setSearchQuery,
      timerRunning,
      setTimerRunning,
      timerSeconds,
      setTimerSeconds,
      timerSubject,
      setTimerSubject,
      logStudySession,
      studyHistory,
      stats,
      toggleSubtopicCompletion,
      setSubtopicConfidence,
      getSubtopicDetails,
      autoSuggestions,
      resetAllProgress
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
