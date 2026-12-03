import React, { useState } from 'react';
import {
  FolderGit2,
  CheckCircle2,
  Sparkles,
  ExternalLink,
  Code2,
  Layers,
  Cpu,
  Github,
  Check,
  Target,
  Search,
  BookOpen,
  ArrowRight,
  TrendingUp,
  Calendar,
  X,
  Copy,
  Terminal,
  FileCode,
  Award,
  Database,
  FolderTree,
  ListChecks,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useApp } from '../context/AppContext';
import { getProjectsForRole } from '../data/projectsData';
import { ProjectItem } from '../types';
import { RoleSearchModal } from './RoleSearchModal';

export const Projects: React.FC = () => {
  const {
    profile,
    updateProfile,
    projects,
    toggleProject,
    projectDaysChecklist,
    toggleProjectDay,
    roleProjectsStats,
    setActiveTab,
  } = useApp();

  const [isRoleSearchOpen, setIsRoleSearchOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activePlanProject, setActivePlanProject] = useState<ProjectItem | null>(null);
  const [selectedFileIndex, setSelectedFileIndex] = useState<number>(0);
  const [copiedCode, setCopiedCode] = useState<boolean>(false);

  // Get projects for current role and merge live state
  const roleProjects = getProjectsForRole(profile.targetRole).map((baseProj) => {
    const live = projects.find((p) => p.id === baseProj.id);
    return live ? { ...baseProj, completed: live.completed } : baseProj;
  });

  const filteredProjects = roleProjects.filter((p) => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      const matchTitle = p.title.toLowerCase().includes(q);
      const matchDesc = p.description.toLowerCase().includes(q);
      const matchStack = p.techStack.some((t) => t.toLowerCase().includes(q));
      if (!matchTitle && !matchDesc && !matchStack) return false;
    }
    return true;
  });

  const handleToggle = (id: string) => {
    toggleProject(id);
    const proj = projects.find((p) => p.id === id);
    if (proj && !proj.completed) {
      try {
        confetti({ particleCount: 60, spread: 60, origin: { y: 0.6 } });
      } catch {}
    }
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  // Helper to count completed days for active project
  const getCompletedDaysCount = (proj: ProjectItem) => {
    if (!proj.dailyPlan) return 0;
    return proj.dailyPlan.filter((d) => !!projectDaysChecklist[`${proj.id}_day_${d.day}`]).length;
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto transition-colors duration-200">
      {/* Search and Role Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs transition-colors">
        <div className="flex items-center gap-2 w-full">
          <div className="relative flex-1">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search projects or tech..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs bg-slate-50 dark:bg-slate-800/80 focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <button
            type="button"
            onClick={() => setIsRoleSearchOpen(true)}
            className="px-3 py-1.5 text-xs font-bold rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
            title="Change Target Role"
          >
            <Target className="w-3.5 h-3.5 text-indigo-500" />
            <span>Role: <strong className="text-indigo-600 dark:text-indigo-400">{profile.targetRole}</strong></span>
          </button>
        </div>
      </div>

      <RoleSearchModal
        isOpen={isRoleSearchOpen}
        onClose={() => setIsRoleSearchOpen(false)}
        onSelectRole={(r) => updateProfile({ targetRole: r })}
      />

      {/* Projects List */}
      <div className="space-y-6">
        {filteredProjects.length === 0 ? (
          <div className="text-center py-12 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
            <FolderGit2 className="w-10 h-10 text-slate-400 mx-auto" />
            <h4 className="font-bold text-slate-700 dark:text-slate-300 text-sm">No matching projects found</h4>
            <p className="text-xs text-slate-500">Try adjusting your search terms or filter selection.</p>
          </div>
        ) : (
          filteredProjects.map((proj) => (
            <div
              key={proj.id}
              className={`bg-white dark:bg-slate-900 p-6 sm:p-7 rounded-2xl border transition-all flex flex-col md:flex-row gap-6 ${
                proj.completed
                  ? 'border-emerald-300 dark:border-emerald-800/70 shadow-xs bg-emerald-50/20 dark:bg-emerald-950/10'
                  : 'border-slate-200/80 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 shadow-xs'
              }`}
            >
              {/* Left Column: Details */}
              <div className="flex-1 space-y-4">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                  <span
                    className={`font-semibold tracking-wide ${
                      proj.difficulty === 'Beginner'
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : proj.difficulty === 'Intermediate'
                        ? 'text-amber-700 dark:text-amber-400'
                        : 'text-purple-700 dark:text-purple-400'
                    }`}
                  >
                    {proj.difficulty}
                  </span>
                  {proj.duration && (
                    <>
                      <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
                      <span className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-300 font-medium">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" /> {proj.duration}
                      </span>
                    </>
                  )}
                  {proj.levelBadge && (
                    <>
                      <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
                      <span className="text-slate-600 dark:text-slate-300 font-medium">
                        {proj.levelBadge}
                      </span>
                    </>
                  )}
                  <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
                  <span className="text-slate-500 dark:text-slate-400">
                    {proj.role} Track
                  </span>
                  {proj.completed && (
                    <>
                      <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
                      <span className="inline-flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400">
                        <Check className="w-3.5 h-3.5 stroke-[2.5]" /> Completed
                      </span>
                    </>
                  )}
                </div>

                <div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight">
                    {proj.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mt-1">
                    {proj.description}
                  </p>
                </div>

                {/* Goal Banner if specified */}
                {proj.goal && (
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-200 flex items-start gap-2.5">
                    <Target className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-slate-900 dark:text-white">Goal: </span>
                      <span>{proj.goal}</span>
                    </div>
                  </div>
                )}

                {/* Concepts Tags if specified */}
                {proj.concepts && (
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
                      Concepts Covered
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {proj.concepts.map((concept) => (
                        <span
                          key={concept}
                          className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[11px] font-medium border border-slate-200/70 dark:border-slate-700/60"
                        >
                          {concept}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Tech Stack Pills */}
                <div className="space-y-1.5">
                  <span className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
                    Technologies
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {proj.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-md bg-indigo-50/70 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 text-xs font-medium border border-indigo-100/80 dark:border-indigo-900/40"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Architecture & Features Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 text-xs">
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 space-y-1.5">
                    <h5 className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                      <Cpu className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                      Key Features
                    </h5>
                    <ul className="space-y-1 text-slate-600 dark:text-slate-300">
                      {proj.features.map((feat, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <span className="text-indigo-500 font-bold">•</span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 space-y-1.5">
                    <h5 className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      System Architecture
                    </h5>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                      {proj.architecture}
                    </p>
                  </div>
                </div>

                {/* Tables Summary on Card (SQL Projects) */}
                {proj.tablesToCreate && proj.tablesToCreate.length > 0 && (
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 space-y-2 text-xs">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <h5 className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                        <Database className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                        Tables to Create ({proj.tablesToCreate.length})
                      </h5>
                      {proj.finalQueries && (
                        <span className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400">
                          {proj.finalQueries.length} Final SQL Queries
                        </span>
                      )}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      {proj.tablesToCreate.map((tbl) => (
                        <div
                          key={tbl.table}
                          className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-900/80 border border-slate-200/70 dark:border-slate-700/60 text-[11px]"
                        >
                          <span className="font-bold text-slate-900 dark:text-white">{tbl.table}:</span>{' '}
                          <span className="font-mono text-slate-600 dark:text-slate-300">
                            {tbl.columns.join(', ')}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Right Column: Completion Action & Quick Links */}
              <div className="md:w-60 shrink-0 flex flex-col justify-between gap-4 border-t md:border-t-0 md:border-l border-slate-100 dark:border-slate-800 pt-4 md:pt-0 md:pl-6">
                <div className="space-y-2">
                  <span className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
                    Portfolio Status:
                  </span>
                  <button
                    type="button"
                    onClick={() => handleToggle(proj.id)}
                    className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      proj.completed
                        ? 'bg-emerald-600 text-white shadow-xs hover:bg-emerald-700'
                        : 'border border-slate-300 dark:border-slate-700 hover:border-emerald-500 text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/40'
                    }`}
                  >
                    <CheckCircle2 className={`w-4 h-4 ${proj.completed ? 'text-white' : 'text-slate-400'}`} />
                    <span>{proj.completed ? 'Completed' : 'Mark as Built'}</span>
                  </button>

                  {/* 15-Day Plan & Checklist Button */}
                  {proj.dailyPlan && (
                    <button
                      type="button"
                      onClick={() => {
                        setActivePlanProject(proj);
                        setSelectedFileIndex(0);
                      }}
                      className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 font-semibold text-xs flex items-center justify-center gap-2 transition-all shadow-xs cursor-pointer"
                    >
                      <Calendar className="w-4 h-4" />
                      <span>15-Day Plan & Code ({getCompletedDaysCount(proj)}/15)</span>
                    </button>
                  )}
                </div>

                <div className="space-y-2 text-xs">
                  {proj.githubUrl && (
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2 px-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>GitHub Repo</span>
                      <ExternalLink className="w-3 h-3 text-slate-400" />
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      if (proj.role && profile.targetRole !== proj.role) {
                        updateProfile({ targetRole: proj.role });
                      }
                      setActiveTab('coding');
                    }}
                    className="w-full py-2 px-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Code2 className="w-3.5 h-3.5" />
                    <span>Open {proj.role} Sandbox</span>
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Recruiter Viva Tip Card */}
      <div className="bg-slate-900 dark:bg-slate-900 text-white p-6 sm:p-7 rounded-2xl shadow-lg space-y-3 border border-slate-800">
        <h4 className="font-bold text-sm text-indigo-300 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400" />
          Recruiter Interview Advice on Projects:
        </h4>
        <p className="text-xs text-slate-300 leading-relaxed">
          In campus technical rounds, interviewers often ask: <em>&quot;Walk me through your project architecture and tell me about a critical performance bottleneck or file handling edge case you resolved.&quot;</em> Make sure to explain your structure design, memory safety, dynamic allocations, and how data persists across program executions.
        </p>
      </div>

      {/* 15-Day Project Step-by-Step Plan & Starter Code Modal */}
      {activePlanProject && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 w-full max-w-4xl rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col max-h-[92vh] overflow-hidden my-auto animate-in fade-in duration-150">
            {/* Modal Header */}
            <div className="p-5 sm:p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-4 bg-slate-50/50 dark:bg-slate-950/50">
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300">
                    {activePlanProject.duration}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">
                    {activePlanProject.levelBadge}
                  </span>
                  <span className="text-xs text-slate-400">
                    {activePlanProject.role} Programming Capstone
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
                  {activePlanProject.title}: 15-Day Step-by-Step Plan
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActivePlanProject(null)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content Scrollable Area */}
            <div className="p-5 sm:p-6 overflow-y-auto space-y-6 text-xs text-slate-700 dark:text-slate-300">
              {/* Goal & Concepts Card */}
              <div className="p-4 rounded-xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/40 space-y-2">
                <div className="flex items-start gap-2">
                  <Target className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-slate-900 dark:text-white text-xs">Project Goal</h5>
                    <p className="text-slate-600 dark:text-slate-300 mt-0.5">{activePlanProject.goal}</p>
                  </div>
                </div>
                {activePlanProject.concepts && (
                  <div className="pt-2 border-t border-blue-100/70 dark:border-blue-900/30 flex items-center gap-1.5 flex-wrap">
                    <span className="font-bold text-slate-800 dark:text-slate-200 text-[11px]">Core Concepts:</span>
                    {activePlanProject.concepts.map((c) => (
                      <span
                        key={c}
                        className="px-2 py-0.5 rounded-md bg-white dark:bg-slate-800 text-blue-700 dark:text-blue-300 font-semibold text-[10px] border border-blue-200/60 dark:border-slate-700"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* 15-Day Step-by-Step Checklist */}
              {activePlanProject.dailyPlan && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                        Daily Step-by-Step Checklist
                      </h4>
                      <p className="text-[11px] text-slate-500">
                        {getCompletedDaysCount(activePlanProject)} of {activePlanProject.dailyPlan.length} days completed
                      </p>
                    </div>
                    {/* Progress Percentage */}
                    <div className="flex items-center gap-2">
                      <div className="w-24 sm:w-32 bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div
                          className="bg-indigo-600 h-full rounded-full transition-all duration-300"
                          style={{
                            width: `${Math.round((getCompletedDaysCount(activePlanProject) / activePlanProject.dailyPlan.length) * 100)}%`,
                          }}
                        />
                      </div>
                      <span className="font-mono font-bold text-xs text-indigo-600 dark:text-indigo-400">
                        {Math.round((getCompletedDaysCount(activePlanProject) / activePlanProject.dailyPlan.length) * 100)}%
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {activePlanProject.dailyPlan.map((step) => {
                      const isDone = !!projectDaysChecklist[`${activePlanProject.id}_day_${step.day}`];
                      return (
                        <div
                          key={step.day}
                          onClick={() => toggleProjectDay(activePlanProject.id, step.day)}
                          className={`p-3 rounded-xl border transition-all cursor-pointer flex items-start gap-2.5 ${
                            isDone
                              ? 'bg-emerald-50/40 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-800/70 text-slate-900 dark:text-white'
                              : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-800 hover:border-indigo-300'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={isDone}
                            onChange={() => toggleProjectDay(activePlanProject.id, step.day)}
                            onClick={(e) => e.stopPropagation()}
                            className="w-4 h-4 mt-0.5 rounded-sm border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                          />
                          <div className="space-y-0.5 flex-1">
                            <div className="flex items-center justify-between">
                              <span className="font-bold text-xs">
                                Day {step.day}: {step.title}
                              </span>
                              {isDone && (
                                <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                                  Done ✓
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                              {step.description}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* SQL Database Structure & Tables to Create */}
              {(activePlanProject.databaseStructure || activePlanProject.tablesToCreate) && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {activePlanProject.databaseStructure && (
                    <div className="space-y-2">
                      <div className="flex items-center gap-1.5 font-bold text-slate-900 dark:text-white">
                        <FolderTree className="w-4 h-4 text-indigo-500" />
                        <span>Database Structure</span>
                      </div>
                      <pre className="p-3.5 bg-slate-950 text-slate-200 font-mono text-[11px] rounded-xl border border-slate-800 leading-relaxed overflow-x-auto">
                        {activePlanProject.databaseStructure}
                      </pre>
                    </div>
                  )}

                  {activePlanProject.tablesToCreate && activePlanProject.tablesToCreate.length > 0 && (
                    <div className="space-y-2">
                      <div className="flex items-center gap-1.5 font-bold text-slate-900 dark:text-white">
                        <Database className="w-4 h-4 text-emerald-500" />
                        <span>Tables to Create</span>
                      </div>
                      <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-50 dark:bg-slate-800/50">
                        <table className="w-full text-left border-collapse text-[11px]">
                          <thead>
                            <tr className="border-b border-slate-200 dark:border-slate-700/80 bg-slate-100/80 dark:bg-slate-900/70">
                              <th className="py-2 px-3 font-bold text-slate-800 dark:text-slate-200">Table</th>
                              <th className="py-2 px-3 font-bold text-slate-800 dark:text-slate-200">Important Columns</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800">
                            {activePlanProject.tablesToCreate.map((tbl) => (
                              <tr key={tbl.table}>
                                <td className="py-2 px-3 font-bold text-indigo-600 dark:text-indigo-400 align-top whitespace-nowrap">
                                  {tbl.table}
                                </td>
                                <td className="py-2 px-3 font-mono text-slate-600 dark:text-slate-300">
                                  {tbl.columns.join(', ')}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Final SQL Queries to Achieve */}
              {activePlanProject.finalQueries && activePlanProject.finalQueries.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 font-bold text-slate-900 dark:text-white">
                    <ListChecks className="w-4 h-4 text-indigo-500" />
                    <span>Final SQL Queries to Achieve</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800">
                    {activePlanProject.finalQueries.map((queryItem) => (
                      <div
                        key={queryItem}
                        className="text-[11px] text-slate-700 dark:text-slate-200 font-medium leading-relaxed"
                      >
                        {queryItem}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Starter Code Section (Multi-file or Single-file) */}
              {(Boolean(activePlanProject.starterFiles && activePlanProject.starterFiles.length > 0) || Boolean(activePlanProject.starterCode)) && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1.5 font-bold text-slate-900 dark:text-white">
                        <FileCode className="w-4 h-4 text-blue-500" />
                        <span>Starter Code (Day 1 Blueprint)</span>
                      </div>
                      {/* Tabs for multiple files like index.html vs style.css */}
                      {activePlanProject.starterFiles && activePlanProject.starterFiles.length > 1 && (
                        <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-0.5 rounded-lg border border-slate-200 dark:border-slate-700">
                          {activePlanProject.starterFiles.map((f, idx) => (
                            <button
                              key={f.fileName}
                              type="button"
                              onClick={() => setSelectedFileIndex(idx)}
                              className={`px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold transition cursor-pointer ${
                                selectedFileIndex === idx
                                  ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
                                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                              }`}
                            >
                              {f.fileName}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        const codeToCopy =
                          activePlanProject.starterFiles && activePlanProject.starterFiles.length > 0
                            ? activePlanProject.starterFiles[selectedFileIndex]?.code || ''
                            : activePlanProject.starterCode || '';
                        handleCopyCode(codeToCopy);
                      }}
                      className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition cursor-pointer"
                    >
                      {copiedCode ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-500" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>
                            {activePlanProject.starterFiles && activePlanProject.starterFiles.length > 1
                              ? `Copy ${activePlanProject.starterFiles[selectedFileIndex]?.fileName || 'Code'}`
                              : 'Copy Code'}
                          </span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="relative">
                    {activePlanProject.starterFiles && activePlanProject.starterFiles.length > 0 && (
                      <div className="absolute top-2.5 right-3 text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-slate-800/90 text-slate-400 border border-slate-700 select-none">
                        {activePlanProject.starterFiles[selectedFileIndex]?.fileName}
                      </div>
                    )}
                    <pre className="p-4 bg-slate-950 text-slate-100 rounded-xl font-mono text-xs overflow-x-auto leading-relaxed border border-slate-800 max-h-80">
                      {activePlanProject.starterFiles && activePlanProject.starterFiles.length > 0
                        ? activePlanProject.starterFiles[selectedFileIndex]?.code
                        : activePlanProject.starterCode}
                    </pre>
                  </div>
                </div>
              )}

              {/* Expected Output Section */}
              {activePlanProject.expectedOutput && (
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 font-bold text-slate-900 dark:text-white">
                    <Terminal className="w-4 h-4 text-emerald-500" />
                    <span>
                      {activePlanProject.role === 'CSS' || activePlanProject.role === 'HTML' || activePlanProject.role === 'JavaScript'
                        ? 'Expected Browser Preview & Key Behavior'
                        : activePlanProject.role === 'SQL'
                        ? 'Expected SQL Query Output'
                        : 'Expected Starter Console Output'}
                    </span>
                  </div>
                  <pre className="p-4 bg-slate-900 text-emerald-400 font-mono text-xs rounded-xl border border-slate-800 leading-relaxed overflow-x-auto whitespace-pre-wrap">
                    {activePlanProject.expectedOutput}
                  </pre>
                </div>
              )}

              {/* How to follow the 30-day plan */}
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 space-y-2">
                <h5 className="font-bold text-xs text-slate-900 dark:text-white flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-amber-500" />
                  How to Follow the 30-Day Project Plan:
                </h5>
                {activePlanProject.role === 'Python' ? (
                  <div className="space-y-2">
                    <ul className="space-y-1 text-slate-600 dark:text-slate-300 text-[11px] leading-relaxed">
                      <li>• <strong>Daily time:</strong> 1–2 hours.</li>
                      <li>• <strong>First 15 days (Days 1–15):</strong> Complete Project 1: Student Management System (JSON, validation & exceptions).</li>
                      <li>• <strong>Next 15 days (Days 16–30):</strong> Complete Project 2: Personal Expense Tracker (CSV storage & date filtering).</li>
                      <li>• <strong>Every day:</strong> Write the code yourself, run in terminal/VS Code, validate edge cases and fix errors.</li>
                      <li>• <strong>After each project:</strong> Save the source code, screenshots, sample output and README in a GitHub repository.</li>
                    </ul>
                    <div className="pt-2 border-t border-slate-200 dark:border-slate-700/80">
                      <span className="font-bold text-slate-800 dark:text-slate-200 text-[11px]">30-Day Learning Strategy:</span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 mt-1 text-[11px] text-slate-600 dark:text-slate-400">
                        <div>• <strong>Days 1–5:</strong> Variables, conditions, loops, lists & dicts</div>
                        <div>• <strong>Days 6–10:</strong> Search, update, delete & calculations</div>
                        <div>• <strong>Days 11–15:</strong> JSON storage, error handling & testing</div>
                        <div>• <strong>Days 16–20:</strong> Functions, transactions & calculations</div>
                        <div>• <strong>Days 21–25:</strong> Categories, history & date filtering</div>
                        <div>• <strong>Days 26–30:</strong> CSV storage, validation & final testing</div>
                      </div>
                    </div>
                  </div>
                ) : activePlanProject.role === 'JavaScript' ? (
                  <div className="space-y-2">
                    <ul className="space-y-1 text-slate-600 dark:text-slate-300 text-[11px] leading-relaxed">
                      <li>• <strong>Daily time:</strong> 1–2 hours.</li>
                      <li>• <strong>First 15 days (Days 1–15):</strong> Complete Project 1: To-Do List Application (HTML, CSS & JavaScript).</li>
                      <li>• <strong>Next 15 days (Days 16–30):</strong> Complete Project 2: Weather Forecast Application (Fetch API & Open-Meteo).</li>
                      <li>• <strong>Every day:</strong> Write the code yourself, inspect in browser DevTools, test dynamic DOM elements and debug events.</li>
                      <li>• <strong>After each project:</strong> Publish live on GitHub Pages or Netlify, test mobile responsiveness, and save clean code with README.</li>
                    </ul>
                    <div className="pt-2 border-t border-slate-200 dark:border-slate-700/80">
                      <span className="font-bold text-slate-800 dark:text-slate-200 text-[11px]">What you will learn in 30 days:</span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 mt-1 text-[11px] text-slate-600 dark:text-slate-400">
                        <div>• Variables, functions, arrays and objects</div>
                        <div>• DOM manipulation and event handling</div>
                        <div>• Form validation and conditional logic</div>
                        <div>• Local storage and persistent data</div>
                        <div>• Fetch API, promises, async and await</div>
                        <div>• Error handling and responsive UI integration</div>
                      </div>
                    </div>
                  </div>
                ) : activePlanProject.role === 'Java' ? (
                  <div className="space-y-2">
                    <ul className="space-y-1 text-slate-600 dark:text-slate-300 text-[11px] leading-relaxed">
                      <li>• <strong>Daily time:</strong> 1–2 hours.</li>
                      <li>• <strong>First 15 days (Days 1–15):</strong> Complete Project 1: Student Management System (OOP, ArrayList & Scanner).</li>
                      <li>• <strong>Next 15 days (Days 16–30):</strong> Complete Project 2: Banking Management System (Exceptions & File Handling).</li>
                      <li>• <strong>Every day:</strong> Write the code yourself, compile with javac, test Scanner validation, and handle edge cases.</li>
                      <li>• <strong>After each project:</strong> Save the source code, screenshots, sample output and README in a GitHub repository.</li>
                    </ul>
                    <div className="pt-2 border-t border-slate-200 dark:border-slate-700/80">
                      <span className="font-bold text-slate-800 dark:text-slate-200 text-[11px]">Core Skills Covered in 30 Days:</span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 mt-1 text-[11px] text-slate-600 dark:text-slate-400">
                        <div>• <strong>Days 1–5:</strong> Java syntax, variables, operators & Scanner</div>
                        <div>• <strong>Days 6–10:</strong> Classes, objects, constructors & ArrayList</div>
                        <div>• <strong>Days 11–15:</strong> CRUD operations, validation & documentation</div>
                        <div>• <strong>Days 16–20:</strong> Domain modeling, deposits & withdrawals</div>
                        <div>• <strong>Days 21–25:</strong> Multi-account management & transaction history</div>
                        <div>• <strong>Days 26–30:</strong> Exception handling, file I/O & project finalize</div>
                      </div>
                    </div>
                  </div>
                ) : activePlanProject.role === 'SQL' ? (
                  <div className="space-y-2">
                    <ul className="space-y-1 text-slate-600 dark:text-slate-300 text-[11px] leading-relaxed">
                      <li>• <strong>Daily time:</strong> 1–2 hours.</li>
                      <li>• <strong>First 15 days (Days 1–15):</strong> Complete Project 1: Student Management Database (MySQL schema, keys, JOINs, aggregates, views &amp; 8 final reports).</li>
                      <li>• <strong>Next 15 days (Days 16–30):</strong> Complete Project 2: E-Commerce Sales Analysis System (multi-table sales analytics, subqueries, CASE, views, indexes &amp; 10 final reports).</li>
                      <li>• <strong>Every day:</strong> Write and execute SQL scripts in MySQL Workbench or CLI, verify constraints, and validate query outputs.</li>
                      <li>• <strong>After each project:</strong> Organize schema, tables, queries, and reports folders with a clean README.md and push to GitHub.</li>
                    </ul>
                  </div>
                ) : activePlanProject.role === 'CSS' ? (
                  <ul className="space-y-1 text-slate-600 dark:text-slate-300 text-[11px] leading-relaxed">
                    <li>• <strong>Daily time:</strong> 1–2 hours.</li>
                    <li>• <strong>First 15 days (Days 1–15):</strong> Complete Project 1: Personal Portfolio Website (HTML & CSS).</li>
                    <li>• <strong>Next 15 days (Days 16–30):</strong> Complete Project 2: Fashion E-commerce Website UI (HTML & CSS).</li>
                    <li>• <strong>Every day:</strong> Write the HTML & CSS code yourself, preview in the browser, inspect with DevTools, and test mobile responsive breakpoints.</li>
                    <li>• <strong>After each project:</strong> Save the source code, screenshots, and deploy live using GitHub Pages or Netlify to share with recruiters.</li>
                  </ul>
                ) : (
                  <ul className="space-y-1 text-slate-600 dark:text-slate-300 text-[11px] leading-relaxed">
                    <li>• <strong>Daily time:</strong> 1–2 hours.</li>
                    <li>• <strong>First 15 days (Days 1–15):</strong> Complete the Student Management System.</li>
                    <li>• <strong>Next 15 days (Days 16–30):</strong> Complete the Bank Management System.</li>
                    <li>• <strong>Every day:</strong> Write the code yourself, compile with GCC/Clang, test it and fix errors.</li>
                    <li>• <strong>After each project:</strong> Save the source code, screenshots, sample output and README in a separate GitHub repository.</li>
                  </ul>
                )}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 sm:p-5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3 bg-slate-50/50 dark:bg-slate-950/50">
              <span className="text-[11px] text-slate-500">
                Tip: Build daily commits to showcase steady git activity to recruiters.
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (activePlanProject.role && profile.targetRole !== activePlanProject.role) {
                      updateProfile({ targetRole: activePlanProject.role });
                    }
                    setActivePlanProject(null);
                    setActiveTab('coding');
                  }}
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-xs transition cursor-pointer"
                >
                  <Code2 className="w-3.5 h-3.5" />
                  <span>Open {activePlanProject.role} Sandbox</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
