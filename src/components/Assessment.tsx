import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  Sparkles,
  ArrowRight,
  Check,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useApp } from '../context/AppContext';
import { getRoleQuestions } from '../data/roleQuestionGenerator';
import { QuizQuestion, QuizResult, TargetRole } from '../types';

export const Assessment: React.FC = () => {
  const { profile, addQuizResult, setActiveTab } = useApp();

  const [selectedRole, setSelectedRole] = useState<TargetRole>(profile.targetRole);
  const [activeQuestions, setActiveQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [timeSpent, setTimeSpent] = useState<number>(0);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'correct' | 'wrong'>('all');

  // Sync with profile role or user selection
  useEffect(() => {
    setSelectedRole(profile.targetRole);
  }, [profile.targetRole]);

  // Load exactly 30 questions whenever role changes
  useEffect(() => {
    const questions = getRoleQuestions(selectedRole);
    setActiveQuestions(questions);
    setCurrentIndex(0);
    setSelectedAnswers({});
    setIsSubmitted(false);
    setTimeSpent(0);
    setIsTimerRunning(true);
  }, [selectedRole]);

  // Timer effect
  useEffect(() => {
    let interval: any;
    if (isTimerRunning && !isSubmitted) {
      interval = setInterval(() => {
        setTimeSpent((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, isSubmitted]);

  const handleSelectOption = (optionIndex: number) => {
    if (isSubmitted) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentIndex]: optionIndex,
    }));
  };

  const handleNext = () => {
    if (currentIndex < activeQuestions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleSubmitQuiz = () => {
    setIsSubmitted(true);
    setIsTimerRunning(false);

    let correctCount = 0;
    const strongTags: string[] = [];
    const weakTags: string[] = [];

    activeQuestions.forEach((q, idx) => {
      const userPick = selectedAnswers[idx];
      if (userPick === q.correctIndex) {
        correctCount++;
        q.tags?.forEach((t) => {
          if (!strongTags.includes(t)) strongTags.push(t);
        });
      } else {
        q.tags?.forEach((t) => {
          if (!weakTags.includes(t)) weakTags.push(t);
        });
      }
    });

    const scorePercentage = Math.round((correctCount / activeQuestions.length) * 100);

    if (scorePercentage >= 70) {
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
        });
      } catch {}
    }

    const newResult: QuizResult = {
      id: `res_${Date.now()}`,
      date: new Date().toISOString(),
      topic: selectedRole,
      totalQuestions: activeQuestions.length,
      correctCount,
      scorePercentage,
      timeSpentSeconds: timeSpent,
      strongAreas: strongTags.slice(0, 3),
      weakAreas: weakTags.slice(0, 3),
    };

    addQuizResult(newResult);
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedAnswers({});
    setIsSubmitted(false);
    setTimeSpent(0);
    setIsTimerRunning(true);
    setReviewFilter('all');
  };

  const calculateFinalStats = () => {
    const total = activeQuestions.length || 30;
    let correct = 0;
    activeQuestions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctIndex) correct++;
    });
    const wrong = Math.max(0, total - correct);
    const percentage = Math.round((correct / total) * 100);
    return { correct, wrong, total, percentage };
  };

  const { correct, wrong, total, percentage } = calculateFinalStats();

  return (
    <div className="space-y-4 max-w-4xl mx-auto transition-colors duration-200">

      {/* Main Quiz Flow */}
      {!isSubmitted ? (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs overflow-hidden transition-colors">
          {/* Question Text */}
          <div className="p-6 sm:p-8 space-y-6">
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-relaxed">
              {activeQuestions[currentIndex]?.question}
            </h3>

            {/* Code snippet if present */}
            {activeQuestions[currentIndex]?.codeSnippet && (
              <div className="p-4 rounded-xl bg-slate-950 text-slate-100 font-mono text-xs overflow-x-auto shadow-inner border border-slate-800">
                <pre>{activeQuestions[currentIndex]?.codeSnippet}</pre>
              </div>
            )}

            {/* Multiple Choice Options */}
            <div className="grid grid-cols-1 gap-3">
              {activeQuestions[currentIndex]?.options.map((option, optIdx) => {
                const isSelected = selectedAnswers[currentIndex] === optIdx;
                const letter = String.fromCharCode(65 + optIdx);

                return (
                  <button
                    key={optIdx}
                    type="button"
                    onClick={() => handleSelectOption(optIdx)}
                    className={`p-4 rounded-xl border text-left flex items-start gap-3 transition-all group cursor-pointer ${
                      isSelected
                        ? 'border-indigo-600 dark:border-indigo-500 bg-indigo-50/70 dark:bg-indigo-950/60 shadow-xs ring-1 ring-indigo-500/30'
                        : 'border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700 hover:bg-slate-50/80 dark:hover:bg-slate-800/60 text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    <div
                      className={`w-6 h-6 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 group-hover:bg-slate-200 dark:group-hover:bg-slate-700'
                      }`}
                    >
                      {isSelected ? <Check className="w-3.5 h-3.5" /> : letter}
                    </div>
                    <span className="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200 leading-normal pt-0.5">
                      {option}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quiz Navigation Footer */}
          <div className="p-4 sm:p-6 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between">
            <button
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
            >
              Previous
            </button>

            <div className="flex items-center gap-2">
              {currentIndex < activeQuestions.length - 1 ? (
                <button
                  onClick={handleNext}
                  className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Next Question</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  onClick={handleSubmitQuiz}
                  className="px-6 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Submit Assessment ({activeQuestions.length} Questions)</span>
                </button>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* Results View & Diagnostic Report */
        <div className="space-y-6 animate-in fade-in duration-300">
          <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs text-center space-y-4 transition-colors">
            <div className="w-16 h-16 rounded-2xl mx-auto flex items-center justify-center shadow-lg bg-gradient-to-tr from-indigo-600 to-violet-600 text-white">
              {percentage >= 70 ? (
                <CheckCircle2 className="w-8 h-8 text-white" />
              ) : (
                <RotateCcw className="w-8 h-8 text-white" />
              )}
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                {selectedRole} Skill Report
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
                {percentage}% Score ({correct} / {total})
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto mt-1">
                {percentage >= 75
                  ? `Great job! Your performance demonstrates strong readiness for ${selectedRole} campus recruitment.`
                  : `Solid effort! Review your correct and wrong answers below to strengthen your ${selectedRole} preparation.`}
              </p>
            </div>

            {/* Score Summary Breakdown (Percentage out of 30, Correct & Wrong Counts) */}
            <div className="grid grid-cols-3 gap-3 max-w-lg mx-auto pt-1">
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/70">
                <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  Percentage
                </div>
                <div className="text-xl font-black font-mono text-indigo-600 dark:text-indigo-400 mt-0.5">
                  {percentage}%
                </div>
                <div className="text-[10px] text-slate-400 dark:text-slate-500">
                  Out of {total}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/80 dark:border-emerald-800/60">
                <div className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                  Correct Answers
                </div>
                <div className="text-xl font-black font-mono text-emerald-600 dark:text-emerald-400 mt-0.5">
                  {correct}
                </div>
                <div className="text-[10px] text-emerald-600/80 dark:text-emerald-400/70">
                  of {total}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200/80 dark:border-rose-800/60">
                <div className="text-[11px] font-semibold text-rose-700 dark:text-rose-400">
                  Wrong Answers
                </div>
                <div className="text-xl font-black font-mono text-rose-600 dark:text-rose-400 mt-0.5">
                  {wrong}
                </div>
                <div className="text-[10px] text-rose-600/80 dark:text-rose-400/70">
                  of {total}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                onClick={handleRestart}
                className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retake Assessment ({total} Questions)</span>
              </button>

              <button
                onClick={() => setActiveTab('roadmap')}
                className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>View Targeted 30-Day Syllabus</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Detailed Question Review */}
          <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-6 transition-colors">
            <div className="border-b border-slate-100 dark:border-slate-800 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Correct & Wrong Answers Review ({total} Questions)
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Review your answers and explanations for {selectedRole}
                </p>
              </div>

              <div className="flex items-center gap-1.5 text-xs">
                <button
                  type="button"
                  onClick={() => setReviewFilter('all')}
                  className={`px-3 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer ${
                    reviewFilter === 'all'
                      ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  All ({total})
                </button>
                <button
                  type="button"
                  onClick={() => setReviewFilter('correct')}
                  className={`px-3 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer ${
                    reviewFilter === 'correct'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/50'
                  }`}
                >
                  Correct ({correct})
                </button>
                <button
                  type="button"
                  onClick={() => setReviewFilter('wrong')}
                  className={`px-3 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer ${
                    reviewFilter === 'wrong'
                      ? 'bg-rose-600 text-white'
                      : 'bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 hover:bg-rose-100 dark:hover:bg-rose-900/50'
                  }`}
                >
                  Wrong ({wrong})
                </button>
              </div>
            </div>

            <div className="space-y-6">
              {activeQuestions
                .map((q, idx) => ({ q, idx }))
                .filter(({ q, idx }) => {
                  const isCorrect = selectedAnswers[idx] === q.correctIndex;
                  if (reviewFilter === 'correct') return isCorrect;
                  if (reviewFilter === 'wrong') return !isCorrect;
                  return true;
                })
                .map(({ q, idx }) => {
                const userChoice = selectedAnswers[idx];
                const isCorrect = userChoice === q.correctIndex;
                const isUnanswered = userChoice === undefined;

                return (
                  <div
                    key={q.id}
                    className={`p-5 rounded-2xl border transition-all ${
                      isCorrect
                        ? 'border-emerald-200 dark:border-emerald-800 bg-emerald-50/20 dark:bg-emerald-950/20'
                        : 'border-rose-200 dark:border-rose-800 bg-rose-50/20 dark:bg-rose-950/20'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0 bg-slate-800 dark:bg-slate-700">
                          {idx + 1}
                        </span>
                        <span className="text-xs font-bold text-slate-700 dark:text-slate-200">{q.topic}</span>
                        <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500">
                          [{q.difficulty}]
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        {isCorrect ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-[10px] font-bold">
                            <CheckCircle2 className="w-3 h-3 text-emerald-600 dark:text-emerald-400" /> Correct
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-300 text-[10px] font-bold">
                            <XCircle className="w-3 h-3 text-rose-600 dark:text-rose-400" />{' '}
                            {isUnanswered ? 'Wrong (Not Answered)' : 'Wrong Answer'}
                          </span>
                        )}
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white mb-3">
                      {q.question}
                    </p>

                    {/* Options list showing user pick and correct option */}
                    <div className="space-y-1.5 mb-3">
                      {q.options.map((opt, optIdx) => {
                        const isThisCorrect = optIdx === q.correctIndex;
                        const isThisUserSelected = optIdx === userChoice;

                        let optClass = 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300';
                        if (isThisCorrect) {
                          optClass = 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200 font-semibold';
                        } else if (isThisUserSelected && !isThisCorrect) {
                          optClass = 'bg-rose-50 dark:bg-rose-950/60 border-rose-300 dark:border-rose-800 text-rose-900 dark:text-rose-200 font-semibold';
                        }

                        return (
                          <div
                            key={optIdx}
                            className={`p-2.5 rounded-lg border text-xs flex items-center justify-between ${optClass}`}
                          >
                            <span>{opt}</span>
                            {isThisCorrect && (
                              <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 ml-1">
                                ✓ Correct Answer
                              </span>
                            )}
                            {isThisUserSelected && !isThisCorrect && (
                              <span className="text-[10px] font-bold text-rose-700 dark:text-rose-400 ml-1">
                                ✗ Your Pick
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Explanation Box */}
                    <div className="p-3 rounded-xl bg-slate-100/90 dark:bg-slate-800 text-xs text-slate-700 dark:text-slate-300 leading-relaxed border border-slate-200/50 dark:border-slate-700">
                      <span className="font-bold text-slate-900 dark:text-white">Explanation: </span>
                      {q.explanation}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
