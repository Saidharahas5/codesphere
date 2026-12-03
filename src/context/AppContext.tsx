import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import {
  StudentProfile,
  QuizResult,
  LearningRoadmap,
  InterviewRecord,
  CodingProblem,
  ChecklistTask,
  ProjectItem,
} from '../types';
import {
  defaultStudentProfile,
  codingProblems as initialCodingProblems,
  default15DayChecklist,
} from '../data/mockData';
import { generateComprehensiveRoadmap } from '../data/roadmapGenerator';
import { INITIAL_PROJECTS, getProjectsForRole } from '../data/projectsData';
import { CODING_SOLVED_UPDATED_EVENT, getRoleCodingStats } from '../utils/codingStats';

interface RoleCodingStats {
  solved: number;
  total: number;
  percentage: number;
}

interface RoleSyllabusStats {
  completedDays: number;
  totalDays: number;
  completedTopics: number;
  totalTopics: number;
  percentage: number;
}

interface RoleAssessmentStats {
  latestScore: number | null;
  averageScore: number;
  testsTaken: number;
}

interface RoleProjectsStats {
  completed: number;
  total: number;
  percentage: number;
}

interface AppContextType {
  profile: StudentProfile;
  updateProfile: (updates: Partial<StudentProfile>) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  quizResults: QuizResult[];
  addQuizResult: (res: QuizResult) => void;
  roadmap: LearningRoadmap;
  setRoadmap: (r: LearningRoadmap) => void;
  toggleRoadmapTask: (taskId: string) => void;
  toggleDaily30Task: (taskId: string) => void;
  interviews: InterviewRecord[];
  addInterviewRecord: (rec: InterviewRecord) => void;
  codingProblems: CodingProblem[];
  markProblemSolved: (id: string, solved: boolean) => void;
  checklist: ChecklistTask[];
  toggleChecklistTask: (id: string) => void;
  resetChecklist: () => void;
  projects: ProjectItem[];
  toggleProject: (id: string) => void;
  projectDaysChecklist: Record<string, boolean>;
  toggleProjectDay: (projId: string, day: number) => void;
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  // Computed analytics
  overallReadiness: number;
  topicProficiencies: Record<string, number>;
  strongTopics: string[];
  weakTopics: string[];
  checklistProgress: { completed: number; total: number; percentage: number };
  // Specific Role Analytics for Dashboard
  roleCodingStats: RoleCodingStats;
  roleSyllabusStats: RoleSyllabusStats;
  roleAssessmentStats: RoleAssessmentStats;
  roleProjectsStats: RoleProjectsStats;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEYS = {
  profile: 'codesphere_profile_v1',
  quizResults: 'codesphere_quiz_results_v1',
  interviews: 'codesphere_interviews_v1',
  completedProjectIds: 'codesphere_completed_projects_v1',
  completedProjectDayKeys: 'codesphere_project_days_v1',
  completedRoadmapDayIds: 'codesphere_roadmap_days_v1',
  completedWeeklyTaskIds: 'codesphere_weekly_tasks_v1',
  completedChecklistIds: 'codesphere_checklist_v1',
  solvedProblemIds: 'codesphere_solved_problems_v1',
};

function readJsonStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJsonStorage(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  useEffect(() => {
    try {
      localStorage.removeItem('prepmate_gemini_chat');
      localStorage.setItem('prepmate_theme', theme);
    } catch {}
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  // All user progress starts at zero and persists locally on this device
  const [profile, setProfile] = useState<StudentProfile>(() =>
    readJsonStorage<StudentProfile>(STORAGE_KEYS.profile, defaultStudentProfile)
  );
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [quizResults, setQuizResults] = useState<QuizResult[]>(() =>
    readJsonStorage<QuizResult[]>(STORAGE_KEYS.quizResults, [])
  );
  const [interviews, setInterviews] = useState<InterviewRecord[]>(() =>
    readJsonStorage<InterviewRecord[]>(STORAGE_KEYS.interviews, [])
  );
  const [customRoadmap, setCustomRoadmap] = useState<LearningRoadmap | null>(null);

  const [completedProjectIds, setCompletedProjectIds] = useState<string[]>(() =>
    readJsonStorage<string[]>(STORAGE_KEYS.completedProjectIds, [])
  );
  const [completedProjectDayKeys, setCompletedProjectDayKeys] = useState<string[]>(() =>
    readJsonStorage<string[]>(STORAGE_KEYS.completedProjectDayKeys, [])
  );
  const [completedRoadmapDayIds, setCompletedRoadmapDayIds] = useState<string[]>(() =>
    readJsonStorage<string[]>(STORAGE_KEYS.completedRoadmapDayIds, [])
  );
  const [completedWeeklyTaskIds, setCompletedWeeklyTaskIds] = useState<string[]>(() =>
    readJsonStorage<string[]>(STORAGE_KEYS.completedWeeklyTaskIds, [])
  );
  const [completedChecklistIds, setCompletedChecklistIds] = useState<string[]>(() =>
    readJsonStorage<string[]>(STORAGE_KEYS.completedChecklistIds, [])
  );
  const [solvedProblemIds, setSolvedProblemIds] = useState<string[]>(() =>
    readJsonStorage<string[]>(STORAGE_KEYS.solvedProblemIds, [])
  );

  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [solvedRevision, setSolvedRevision] = useState<number>(0);

  // Sync coding practice solved progress changes
  useEffect(() => {
    const handleSolvedUpdated = () => {
      setSolvedRevision((prev) => prev + 1);
    };
    const handleStorage = (e: StorageEvent) => {
      if (!e.key || e.key.startsWith('prepmate_solved_') || e.key === 'prepmate_problems') {
        setSolvedRevision((prev) => prev + 1);
      }
    };

    window.addEventListener(CODING_SOLVED_UPDATED_EVENT, handleSolvedUpdated);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener(CODING_SOLVED_UPDATED_EVENT, handleSolvedUpdated);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  // Derived data objects
  const projects = useMemo<ProjectItem[]>(() => {
    const completedSet = new Set(completedProjectIds);
    return INITIAL_PROJECTS.map((proj) => ({
      ...proj,
      completed: completedSet.has(proj.id),
    }));
  }, [completedProjectIds]);

  const projectDaysChecklist = useMemo<Record<string, boolean>>(() => {
    const record: Record<string, boolean> = {};
    completedProjectDayKeys.forEach((key) => {
      record[key] = true;
    });
    return record;
  }, [completedProjectDayKeys]);

  const roadmap = useMemo<LearningRoadmap>(() => {
    const base = customRoadmap || generateComprehensiveRoadmap(profile.targetRole);
    const daySet = new Set(completedRoadmapDayIds);
    const weeklySet = new Set(completedWeeklyTaskIds);

    return {
      ...base,
      daily30Plan: base.daily30Plan?.map((task) => ({
        ...task,
        completed: daySet.has(task.id),
      })),
      weeklyPhases: base.weeklyPhases.map((phase) => ({
        ...phase,
        dailyPlan: phase.dailyPlan.map((task) => ({
          ...task,
          completed: weeklySet.has(task.id),
        })),
      })),
    };
  }, [customRoadmap, profile.targetRole, completedRoadmapDayIds, completedWeeklyTaskIds]);

  const checklist = useMemo<ChecklistTask[]>(() => {
    const set = new Set(completedChecklistIds);
    return default15DayChecklist.map((item) => ({
      ...item,
      completed: set.has(item.id),
    }));
  }, [completedChecklistIds]);

  const codingProblems = useMemo<CodingProblem[]>(() => {
    const set = new Set(solvedProblemIds);
    return initialCodingProblems.map((prob) => ({
      ...prob,
      solved: set.has(prob.id),
    }));
  }, [solvedProblemIds]);

  const updateProfile = (updates: Partial<StudentProfile>) => {
    setProfile((prev) => {
      const next = { ...prev, ...updates };
      writeJsonStorage(STORAGE_KEYS.profile, next);
      return next;
    });
    if (updates.targetRole) {
      setCustomRoadmap(null);
    }
  };

  const addQuizResult = (res: QuizResult) => {
    setQuizResults((prev) => {
      const next = [res, ...prev];
      writeJsonStorage(STORAGE_KEYS.quizResults, next);
      return next;
    });
  };

  const setRoadmap = (newRoadmap: LearningRoadmap) => {
    setCustomRoadmap(newRoadmap);
  };

  const toggleRoadmapTask = (taskId: string) => {
    setCompletedWeeklyTaskIds((prev) => {
      const next = prev.includes(taskId)
        ? prev.filter((id) => id !== taskId)
        : [...prev, taskId];
      writeJsonStorage(STORAGE_KEYS.completedWeeklyTaskIds, next);
      return next;
    });
  };

  const toggleDaily30Task = (taskId: string) => {
    setCompletedRoadmapDayIds((prev) => {
      const next = prev.includes(taskId)
        ? prev.filter((id) => id !== taskId)
        : [...prev, taskId];
      writeJsonStorage(STORAGE_KEYS.completedRoadmapDayIds, next);
      return next;
    });
  };

  const addInterviewRecord = (rec: InterviewRecord) => {
    setInterviews((prev) => {
      const next = [rec, ...prev];
      writeJsonStorage(STORAGE_KEYS.interviews, next);
      return next;
    });
  };

  const markProblemSolved = (id: string, solved: boolean) => {
    setSolvedProblemIds((prev) => {
      const next = solved
        ? Array.from(new Set([...prev, id]))
        : prev.filter((item) => item !== id);
      writeJsonStorage(STORAGE_KEYS.solvedProblemIds, next);
      return next;
    });
  };

  const toggleChecklistTask = (id: string) => {
    setCompletedChecklistIds((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      writeJsonStorage(STORAGE_KEYS.completedChecklistIds, next);
      return next;
    });
  };

  const resetChecklist = () => {
    setCompletedChecklistIds([]);
    writeJsonStorage(STORAGE_KEYS.completedChecklistIds, []);
  };

  const toggleProject = (id: string) => {
    setCompletedProjectIds((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      writeJsonStorage(STORAGE_KEYS.completedProjectIds, next);
      return next;
    });
  };

  const toggleProjectDay = (projId: string, day: number) => {
    const key = `${projId}_day_${day}`;
    setCompletedProjectDayKeys((prev) => {
      const next = prev.includes(key)
        ? prev.filter((item) => item !== key)
        : [...prev, key];
      writeJsonStorage(STORAGE_KEYS.completedProjectDayKeys, next);
      return next;
    });
  };

  // Analytics Computation (all start at 0 until quizzes/tasks are completed)
  const topicProficiencies: Record<string, number> = {
    Python: 0,
    'Data Structures & Algorithms': 0,
    'SQL & Databases': 0,
    Java: 0,
    'Frontend & Web': 0,
    'Quantitative Aptitude': 0,
    'Computer Science Core (OS/DBMS/CN)': 0,
  };

  const topicTotals: Record<string, { sum: number; count: number }> = {};
  quizResults.forEach((q) => {
    if (q.topic) {
      if (!topicTotals[q.topic]) {
        topicTotals[q.topic] = { sum: 0, count: 0 };
      }
      topicTotals[q.topic].sum += q.scorePercentage;
      topicTotals[q.topic].count += 1;
      topicProficiencies[q.topic] = Math.round(
        topicTotals[q.topic].sum / topicTotals[q.topic].count
      );
    }
  });

  const strongTopics: string[] = [];
  const weakTopics: string[] = [];

  Object.entries(topicProficiencies).forEach(([topic, score]) => {
    if (score >= 70) {
      strongTopics.push(topic);
    } else {
      weakTopics.push(topic);
    }
  });

  const targetRoleLower = profile.targetRole.toLowerCase();

  const roleCodingStats: RoleCodingStats = useMemo(() => {
    return getRoleCodingStats(profile.targetRole, codingProblems);
  }, [profile.targetRole, codingProblems, activeTab, solvedRevision]);

  const avgQuiz =
    quizResults.length > 0
      ? quizResults.reduce((acc, q) => acc + q.scorePercentage, 0) / quizResults.length
      : 0;
  const codingScore = roleCodingStats.percentage;
  const interviewAvg =
    interviews.length > 0
      ? interviews.reduce((acc, i) => acc + i.evaluation.score, 0) / interviews.length
      : 0;
  const checklistCompleted = checklist.filter((c) => c.completed).length;
  const checklistScore = (checklistCompleted / checklist.length) * 100;

  const overallReadiness = Math.round(
    avgQuiz * 0.35 + codingScore * 0.25 + interviewAvg * 0.25 + checklistScore * 0.15
  );

  const checklistProgress = {
    completed: checklistCompleted,
    total: checklist.length,
    percentage: Math.round((checklistCompleted / checklist.length) * 100),
  };

  const roleSyllabusStats: RoleSyllabusStats = useMemo(() => {
    const plan = roadmap.daily30Plan || [];
    const completedDays = plan.filter((d) => d.completed).length;
    const totalDays = plan.length || 30;
    const completedTopics = completedDays * 3;
    const totalTopics = totalDays * 3;
    return {
      completedDays,
      totalDays,
      completedTopics,
      totalTopics,
      percentage: totalDays > 0 ? Math.round((completedDays / totalDays) * 100) : 0,
    };
  }, [roadmap.daily30Plan]);

  const roleAssessmentStats: RoleAssessmentStats = useMemo(() => {
    const matched = quizResults.filter((q) => {
      const qTopic = q.topic.toLowerCase();
      return (
        qTopic.includes(targetRoleLower) ||
        targetRoleLower.includes(qTopic) ||
        (targetRoleLower.includes('python') && qTopic.includes('python'))
      );
    });

    const relevant = matched.length > 0 ? matched : quizResults;
    const latestScore = relevant.length > 0 ? relevant[0].scorePercentage : null;
    const averageScore =
      relevant.length > 0
        ? Math.round(relevant.reduce((acc, q) => acc + q.scorePercentage, 0) / relevant.length)
        : 0;

    return {
      latestScore,
      averageScore,
      testsTaken: relevant.length,
    };
  }, [quizResults, targetRoleLower]);

  const roleProjectsStats: RoleProjectsStats = useMemo(() => {
    const roleProjects = getProjectsForRole(profile.targetRole);
    const currentCompleted = roleProjects.filter((rp) => {
      const live = projects.find((p) => p.id === rp.id);
      return live ? live.completed : rp.completed;
    }).length;
    const total = roleProjects.length;

    return {
      completed: currentCompleted,
      total,
      percentage: total > 0 ? Math.round((currentCompleted / total) * 100) : 0,
    };
  }, [projects, profile.targetRole]);

  return (
    <AppContext.Provider
      value={{
        profile,
        updateProfile,
        activeTab,
        setActiveTab,
        quizResults,
        addQuizResult,
        roadmap,
        setRoadmap,
        toggleRoadmapTask,
        toggleDaily30Task,
        interviews,
        addInterviewRecord,
        codingProblems,
        markProblemSolved,
        checklist,
        toggleChecklistTask,
        resetChecklist,
        projects,
        toggleProject,
        projectDaysChecklist,
        toggleProjectDay,
        isAuthModalOpen,
        setIsAuthModalOpen,
        theme,
        toggleTheme,
        overallReadiness,
        topicProficiencies,
        strongTopics,
        weakTopics,
        checklistProgress,
        roleCodingStats,
        roleSyllabusStats,
        roleAssessmentStats,
        roleProjectsStats,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
};
