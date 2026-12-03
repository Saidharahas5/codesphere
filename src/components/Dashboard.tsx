import React from 'react';
import {
  ArrowRight,
  Code2,
  Mic,
  FolderGit2,
  BookOpen,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Dashboard: React.FC = () => {
  const {
    profile,
    setActiveTab,
    roleCodingStats,
    roleSyllabusStats,
    roleAssessmentStats,
    roleProjectsStats,
  } = useApp();

  return (
    <div className="space-y-8 transition-colors duration-200 max-w-6xl mx-auto">
      {/* 4 Core Track Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1: Skill Assessment */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 shadow-xs flex flex-col justify-between space-y-3 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Assessment Score
            </span>
            <span className="text-xs text-slate-400 font-medium">
              {roleAssessmentStats.testsTaken} taken
            </span>
          </div>

          <div>
            <div className="text-2xl font-black text-slate-900 dark:text-white font-mono">
              {roleAssessmentStats.latestScore !== null ? `${roleAssessmentStats.latestScore}%` : 'Not Taken'}
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
              Average score: <strong className="text-slate-800 dark:text-slate-200">{roleAssessmentStats.averageScore}%</strong>
            </p>
          </div>

          <button
            onClick={() => setActiveTab('assessment')}
            className="text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 flex items-center gap-1 cursor-pointer pt-1"
          >
            <span>Take 30-min test</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        {/* Metric 2: Syllabus Covered */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 shadow-xs flex flex-col justify-between space-y-3 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              30-Day Syllabus
            </span>
            <span className="font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400">
              {roleSyllabusStats.percentage}%
            </span>
          </div>

          <div>
            <div className="text-2xl font-black text-slate-900 dark:text-white font-mono">
              {roleSyllabusStats.completedDays}{' '}
              <span className="text-sm font-normal text-slate-400 font-sans">/ {roleSyllabusStats.totalDays} Days</span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden mt-2.5">
              <div
                className="bg-indigo-600 h-full rounded-full transition-all duration-300"
                style={{ width: `${roleSyllabusStats.percentage}%` }}
              />
            </div>
          </div>

          <button
            onClick={() => setActiveTab('roadmap')}
            className="text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 flex items-center gap-1 cursor-pointer pt-1"
          >
            <span>View daily roadmap</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        {/* Metric 3: Coding Problems */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 shadow-xs flex flex-col justify-between space-y-3 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Coding Challenges
            </span>
            <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
              {roleCodingStats.percentage}%
            </span>
          </div>

          <div>
            <div className="text-2xl font-black text-slate-900 dark:text-white font-mono">
              {roleCodingStats.solved}{' '}
              <span className="text-sm font-normal text-slate-400 font-sans">/ {roleCodingStats.total}</span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden mt-2.5">
              <div
                className="bg-emerald-500 h-full rounded-full transition-all duration-300"
                style={{ width: `${roleCodingStats.percentage}%` }}
              />
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1.5">
              {profile.targetRole} track
            </p>
          </div>

          <button
            onClick={() => setActiveTab('coding')}
            className="text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 flex items-center gap-1 cursor-pointer pt-1"
          >
            <span>Solve questions</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        {/* Metric 4: Portfolio Projects */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 shadow-xs flex flex-col justify-between space-y-3 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Projects Built
            </span>
            <span className="font-mono text-xs font-bold text-purple-600 dark:text-purple-400">
              {roleProjectsStats.percentage}%
            </span>
          </div>

          <div>
            <div className="text-2xl font-black text-slate-900 dark:text-white font-mono">
              {roleProjectsStats.completed}{' '}
              <span className="text-sm font-normal text-slate-400 font-sans">/ {roleProjectsStats.total}</span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
              Resume-ready capstones completed
            </p>
          </div>

          <button
            onClick={() => setActiveTab('projects')}
            className="text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 flex items-center gap-1 cursor-pointer pt-1"
          >
            <span>Explore capstones</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Primary Practice Engines Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            Placement Prep Engines
          </h2>
          <span className="text-xs text-slate-400">
            Configured for {profile.targetRole}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card 1: 30-Day Syllabus */}
          <div
            onClick={() => setActiveTab('roadmap')}
            className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700 transition-all cursor-pointer group shadow-xs space-y-3"
          >
            <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
              <BookOpen className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                30-Day Syllabus
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                Structured day-by-day technical curriculum with 3 topics scheduled daily.
              </p>
            </div>
            <div className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 flex items-center gap-1 pt-1">
              <span>View schedule</span>
              <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 2: Coding Sandbox */}
          <div
            onClick={() => setActiveTab('coding')}
            className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700 transition-all cursor-pointer group shadow-xs space-y-3"
          >
            <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <Code2 className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                Coding Sandbox
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                Side-by-side problem solving with description, editor, test cases, and console.
              </p>
            </div>
            <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1 pt-1">
              <span>Launch sandbox</span>
              <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 3: 1-on-1 Mock Interview */}
          <div
            onClick={() => setActiveTab('interview')}
            className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700 transition-all cursor-pointer group shadow-xs space-y-3"
          >
            <div className="w-9 h-9 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center">
              <Mic className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                Mock Interview
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                AI voice interviewer assessing response quality, clarity, and technical depth.
              </p>
            </div>
            <div className="text-xs font-semibold text-amber-600 dark:text-amber-400 flex items-center gap-1 pt-1">
              <span>Start session</span>
              <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 4: 30-Day Projects */}
          <div
            onClick={() => setActiveTab('projects')}
            className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700 transition-all cursor-pointer group shadow-xs space-y-3"
          >
            <div className="w-9 h-9 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center">
              <FolderGit2 className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                30-Day Capstones
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                Step-by-step 15-day project plans with starter blueprints and daily checklists.
              </p>
            </div>
            <div className="text-xs font-semibold text-purple-600 dark:text-purple-400 flex items-center gap-1 pt-1">
              <span>View projects</span>
              <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
