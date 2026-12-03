import React, { useState } from 'react';
import {
  CalendarCheck,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  ArrowRight,
  Filter,
  Layers,
  Terminal,
  Code2,
  Database,
  Cpu,
  Rocket,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useApp } from '../context/AppContext';

export const ChecklistTracker: React.FC = () => {
  const { checklist, toggleChecklistTask, resetChecklist } = useApp();

  const [filterCategory, setFilterCategory] = useState<string>('all');

  const completedCount = checklist.filter((t) => t.completed).length;
  const totalCount = checklist.length;
  const percentage = Math.round((completedCount / totalCount) * 100);

  const handleToggle = (id: string) => {
    toggleChecklistTask(id);
    const task = checklist.find((t) => t.id === id);
    if (task && !task.completed) {
      if ((completedCount + 1) % 6 === 0 || completedCount + 1 === totalCount) {
        try {
          confetti({ particleCount: 60, spread: 60, origin: { y: 0.6 } });
        } catch {}
      }
    }
  };

  // Group tasks by phase
  const phases = [
    {
      id: 1,
      name: '1. Project setup',
      days: 'Day 1',
      icon: Terminal,
      color: 'indigo',
    },
    {
      id: 2,
      name: '2. Frontend development',
      days: 'Days 2–4',
      icon: Code2,
      color: 'blue',
    },
    {
      id: 3,
      name: '3. Backend development',
      days: 'Days 5–7',
      icon: Database,
      color: 'emerald',
    },
    {
      id: 4,
      name: '4. Connect frontend and backend',
      days: 'Days 8–9',
      icon: Layers,
      color: 'purple',
    },
    {
      id: 5,
      name: '5. AI features',
      days: 'Days 10–12',
      icon: Cpu,
      color: 'amber',
    },
    {
      id: 6,
      name: '6. Testing and deployment',
      days: 'Days 13–15',
      icon: Rocket,
      color: 'rose',
    },
  ];

  return (
    <div className="space-y-6 max-w-5xl mx-auto transition-colors duration-200">
      {/* Header and Progress Card */}
      <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-5 transition-colors">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-md bg-amber-50 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300 text-xs font-bold border border-amber-200 dark:border-amber-800 flex items-center gap-1">
                <CalendarCheck className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                15-Day Placement Schedule
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">College Timetable Aligned</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
              Your Placement Project Checklist
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xl mt-1 leading-relaxed">
              Track the step-by-step 15-day implementation plan from setup to AI deployment. Adjust the pace to your academic semester timetable.
            </p>
          </div>

          {/* Large Progress Widget */}
          <div className="bg-slate-50 dark:bg-slate-800/60 p-4 sm:p-5 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 shrink-0 w-full md:w-64 text-center md:text-left space-y-2 transition-colors">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Project Completion</span>
              <span className="text-lg font-black text-indigo-600 dark:text-indigo-400">{percentage}%</span>
            </div>
            <div className="w-full bg-slate-200 dark:bg-slate-700 h-2.5 rounded-full overflow-hidden">
              <div
                className="bg-indigo-600 dark:bg-indigo-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${percentage}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 font-medium">
              <span>{completedCount} of {totalCount} tasks completed</span>
              <button
                type="button"
                onClick={resetChecklist}
                className="text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 flex items-center gap-1 transition-colors cursor-pointer"
                title="Reset all tasks to uncompleted"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            </div>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 border-t border-slate-100 dark:border-slate-800 pt-3">
          <Filter className="w-3.5 h-3.5 text-slate-400 shrink-0 hidden sm:block" />
          {[
            { id: 'all', label: 'All 6 Phases' },
            { id: 'setup', label: '1. Setup' },
            { id: 'frontend', label: '2. Frontend' },
            { id: 'backend', label: '3. Backend' },
            { id: 'integration', label: '4. Integration' },
            { id: 'ai', label: '5. AI Features' },
            { id: 'deployment', label: '6. Testing & Deployment' },
          ].map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setFilterCategory(cat.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                filterCategory === cat.id
                  ? 'bg-slate-900 dark:bg-indigo-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Phases Accordion / List */}
      <div className="space-y-6">
        {phases.map((phase) => {
          const phaseTasks = checklist.filter((t) => t.phaseId === phase.id);
          const visibleTasks =
            filterCategory === 'all'
              ? phaseTasks
              : phaseTasks.filter((t) => t.category === filterCategory);

          if (visibleTasks.length === 0) return null;

          const PhaseIcon = phase.icon;
          const completedInPhase = phaseTasks.filter((t) => t.completed).length;

          return (
            <div
              key={phase.id}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs overflow-hidden transition-colors"
            >
              {/* Phase Header */}
              <div className="p-4 sm:p-5 bg-slate-50/80 dark:bg-slate-850/80 border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-950/70 border border-indigo-100 dark:border-indigo-800 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold text-xs shrink-0">
                    <PhaseIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white">
                        {phase.name}
                      </h3>
                      <span className="px-2 py-0.5 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-bold text-[10px]">
                        {phase.days}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="text-right text-xs font-semibold text-slate-600 dark:text-slate-400">
                  <span className="font-bold text-indigo-600 dark:text-indigo-400">{completedInPhase}</span> / {phaseTasks.length} done
                </div>
              </div>

              {/* Task Items */}
              <div className="p-4 sm:p-6 divide-y divide-slate-100 dark:divide-slate-800 space-y-3">
                {visibleTasks.map((task) => (
                  <div
                    key={task.id}
                    className={`pt-3 first:pt-0 flex items-start gap-3.5 transition-all ${
                      task.completed ? 'opacity-70' : ''
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => handleToggle(task.id)}
                      className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center transition-colors shrink-0 cursor-pointer ${
                        task.completed
                          ? 'bg-emerald-600 border-emerald-600 text-white shadow-2xs'
                          : 'border-slate-300 dark:border-slate-700 hover:border-indigo-400 dark:hover:border-indigo-500 bg-white dark:bg-slate-800'
                      }`}
                    >
                      {task.completed && <CheckCircle2 className="w-4 h-4" />}
                    </button>

                    <div className="flex-1 space-y-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4
                          onClick={() => handleToggle(task.id)}
                          className={`text-xs sm:text-sm font-bold text-slate-900 dark:text-white cursor-pointer ${
                            task.completed ? 'line-through text-slate-400 dark:text-slate-500' : ''
                          }`}
                        >
                          {task.title}
                        </h4>
                        <span className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">{task.dayRange}</span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{task.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Helpful College Project Guidance Card */}
      <div className="bg-slate-900 dark:bg-slate-900 text-white p-6 sm:p-7 rounded-2xl shadow-lg space-y-3 border border-slate-800">
        <h4 className="font-bold text-sm text-indigo-300 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400" />
          Pro-Tip for Your Placement Prep & Capstone Viva
        </h4>
        <p className="text-xs text-slate-300 leading-relaxed">
          When demonstrating this project in placement interviews or college project evaluations, highlight how you integrated{' '}
          <span className="text-white font-semibold">Gemini AI</span> via server-side Express endpoints to generate personalized roadmaps, run code, and provide instant technical feedback.
          Interviewers love seeing real full-stack architecture, clean TypeScript types, and modular React components.
        </p>
      </div>
    </div>
  );
};
