import React, { useEffect } from 'react';
import {
  Layers,
  Check,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useApp } from '../context/AppContext';
import { generateComprehensiveRoadmap } from '../data/roadmapGenerator';

export const Roadmap: React.FC = () => {
  const {
    profile,
    roadmap,
    setRoadmap,
    toggleDaily30Task,
  } = useApp();

  // Synchronize roadmap with target language/role and ensure 3-topics-per-day structure
  useEffect(() => {
    if (
      !roadmap.daily30Plan ||
      roadmap.daily30Plan.length === 0 ||
      !roadmap.daily30Plan[0].topics ||
      roadmap.role !== profile.targetRole
    ) {
      setRoadmap(generateComprehensiveRoadmap(profile.targetRole));
    }
  }, [profile.targetRole, roadmap, setRoadmap]);

  // 30-Day stats
  const dailyTasks = roadmap.daily30Plan || [];
  const completedDailyCount = dailyTasks.filter((t) => t.completed).length;

  const handleToggleDaily = (id: string) => {
    toggleDaily30Task(id);
    const task = dailyTasks.find((t) => t.id === id);
    if (task && !task.completed && (completedDailyCount + 1) % 5 === 0) {
      try {
        confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
      } catch {}
    }
  };

  return (
    <div className="space-y-5 max-w-5xl mx-auto">
      {/* 30-Day Syllabus List: Every Day covers 3 topics */}
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
          <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
            Daily Syllabus Schedule ({dailyTasks.length} Days Displayed)
          </h3>
          <span className="text-xs text-slate-500 dark:text-slate-400 hidden sm:inline">
            3 Topics per day • 90 total topics
          </span>
        </div>

        <div className="space-y-4">
          {dailyTasks.map((task) => {
            const dayTopics =
              task.topics && task.topics.length === 3
                ? task.topics
                : [
                    { title: `Topic 1: ${task.tasks[0] || 'Core Syntax & Mechanics'}`, description: `Fundamental understanding and rules for ${task.tasks[0] || task.topic}.` },
                    { title: `Topic 2: ${task.tasks[1] || 'Hands-on Implementation'}`, description: `Practical coding exercises, edge cases and syntax execution.` },
                    { title: `Topic 3: ${task.tasks[2] || 'Placement Interview Questions'}`, description: `Common technical interview screening questions and Big-O trade-offs.` },
                  ];

            return (
              <div
                key={task.id}
                className={`p-5 rounded-2xl border transition-all bg-white dark:bg-slate-900 shadow-xs flex items-start gap-4 ${
                  task.completed
                    ? 'opacity-75 bg-slate-50/80 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800'
                    : 'border-slate-200/90 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-500/40'
                }`}
              >
                {/* Complete Day Checkbox */}
                <button
                  type="button"
                  onClick={() => handleToggleDaily(task.id)}
                  className={`mt-1 w-6 h-6 rounded-lg border flex items-center justify-center transition-colors shrink-0 cursor-pointer ${
                    task.completed
                      ? 'bg-emerald-600 border-emerald-600 text-white shadow-2xs'
                      : 'border-slate-300 dark:border-slate-700 hover:border-indigo-400 dark:hover:border-indigo-500 bg-white dark:bg-slate-800'
                  }`}
                  title={task.completed ? 'Mark incomplete' : 'Mark day completed'}
                >
                  {task.completed && <Check className="w-4 h-4 stroke-[3]" />}
                </button>

                {/* Day Content */}
                <div className="flex-1 space-y-3">
                  {/* Top Bar of Card */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-md bg-slate-900 dark:bg-indigo-600 text-white font-extrabold text-xs">
                        {task.day}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider ${
                          task.level === 'Beginner'
                            ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                            : task.level === 'Intermediate'
                            ? 'bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800'
                            : 'bg-rose-50 dark:bg-rose-950/60 text-rose-800 dark:text-rose-300 border border-rose-200 dark:border-rose-800'
                        }`}
                      >
                        {task.level}
                      </span>
                      <h4
                        className={`text-sm sm:text-base font-bold text-slate-900 dark:text-white ${
                          task.completed ? 'line-through text-slate-500 dark:text-slate-400' : ''
                        }`}
                      >
                        {task.topic}
                      </h4>
                    </div>
                  </div>

                  {/* ONLY 3 TOPICS COVERED ON THIS DAY */}
                  <div className="space-y-2 pt-1">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-700 dark:text-indigo-400">
                      <Layers className="w-3.5 h-3.5" />
                      <span>3 Topics to Cover on {task.day}:</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                      {dayTopics.map((top, idx) => (
                        <div
                          key={idx}
                          className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/80 flex flex-col justify-between space-y-1.5 transition-colors"
                        >
                          <div className="flex items-center gap-2">
                            <span className="w-5 h-5 rounded-full bg-indigo-600 text-white font-bold text-[10px] flex items-center justify-center shrink-0">
                              {idx + 1}
                            </span>
                            <h5 className="font-bold text-xs text-slate-900 dark:text-white line-clamp-1">
                              {top.title.replace(/^Topic \d+:\s*/, '')}
                            </h5>
                          </div>
                          <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                            {top.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
