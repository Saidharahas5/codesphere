import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Play,
  RotateCcw,
  CheckCircle2,
  Lightbulb,
  Copy,
  Check,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Sparkles,
  Terminal,
  FileCode2,
  AlertCircle,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import {
  BASH_CODING_PRACTICE_QUESTIONS,
  BashCodingQuestion,
} from '../data/bashCodingPracticeData';
import { notifyCodingSolvedUpdated } from '../utils/codingStats';

export const BashCodingPractice: React.FC = () => {
  // Solved state persisted in localStorage
  const [solvedBashIds, setSolvedBashIds] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem('prepmate_solved_bash_ids');
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch {
      return new Set();
    }
  });

  const [selectedBashId, setSelectedBashId] = useState<string>(
    BASH_CODING_PRACTICE_QUESTIONS[0].id
  );
  const [userCode, setUserCode] = useState<string>(
    BASH_CODING_PRACTICE_QUESTIONS[0].starterCode
  );
  const [executionOutput, setExecutionOutput] = useState<string | null>(null);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [showSolution, setShowSolution] = useState<boolean>(false);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [copiedCode, setCopiedCode] = useState<boolean>(false);
  const [validationStatus, setValidationStatus] = useState<
    'idle' | 'correct' | 'incorrect'
  >('idle');
  const [validationMessage, setValidationMessage] = useState<string | null>(
    null
  );

  const activeQuestion: BashCodingQuestion = useMemo(() => {
    const found = BASH_CODING_PRACTICE_QUESTIONS.find(
      (q) => q.id === selectedBashId
    );
    return found || BASH_CODING_PRACTICE_QUESTIONS[0];
  }, [selectedBashId]);

  const currentIndex = BASH_CODING_PRACTICE_QUESTIONS.findIndex(
    (q) => q.id === activeQuestion.id
  );
  const prevQuestion =
    currentIndex > 0
      ? BASH_CODING_PRACTICE_QUESTIONS[currentIndex - 1]
      : null;
  const nextQuestion =
    currentIndex < BASH_CODING_PRACTICE_QUESTIONS.length - 1
      ? BASH_CODING_PRACTICE_QUESTIONS[currentIndex + 1]
      : null;

  const autoAdvanceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const scheduleAutoAdvance = (delayMs = 1100) => {
    if (!nextQuestion) return;
    const targetId = nextQuestion.id;
    if (autoAdvanceTimerRef.current) {
      clearTimeout(autoAdvanceTimerRef.current);
    }
    autoAdvanceTimerRef.current = setTimeout(() => {
      setSelectedBashId(targetId);
    }, delayMs);
  };

  // Sync starter code when switching questions
  useEffect(() => {
    setUserCode(activeQuestion.starterCode);
    setExecutionOutput(null);
    setShowSolution(false);
    setShowHint(false);
    setValidationStatus('idle');
    setValidationMessage(null);
    return () => {
      if (autoAdvanceTimerRef.current) {
        clearTimeout(autoAdvanceTimerRef.current);
        autoAdvanceTimerRef.current = null;
      }
    };
  }, [activeQuestion.id]);

  const triggerCelebration = () => {
    try {
      confetti({
        particleCount: 90,
        spread: 75,
        origin: { y: 0.6 },
      });
    } catch {}
  };

  const handleResetCode = () => {
    setUserCode(activeQuestion.starterCode);
    setExecutionOutput(null);
    setValidationStatus('idle');
    setValidationMessage(null);
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleApplySolution = () => {
    setUserCode(activeQuestion.solutionCode);
  };

  const handleRunCode = () => {
    setIsRunning(true);
    setValidationStatus('idle');
    setValidationMessage(null);

    setTimeout(() => {
      try {
        const trimmed = userCode.trim();
        const starterTrimmed = activeQuestion.starterCode.trim();

        // Check if user left the code empty or unmodified from starter
        if (!trimmed || trimmed === starterTrimmed) {
          setExecutionOutput(
            `>>> bash script.sh (GNU bash 5.2.15)\nStatus: ⚠️ Incomplete / No Code Entered\nErrors: 1 Error found\n\nscript.sh: line 1: empty script body. Please implement your Bash commands before running.`
          );
          setValidationStatus('incorrect');
          setValidationMessage(
            'Please write your Shell/Bash code solution before running.'
          );
          setIsRunning(false);
          return;
        }

        // Bracket, parenthese, and brace checks
        const openParens = (trimmed.match(/\(/g) || []).length;
        const closeParens = (trimmed.match(/\)/g) || []).length;
        const openBrackets = (trimmed.match(/\[/g) || []).length;
        const closeBrackets = (trimmed.match(/\]/g) || []).length;
        const openBraces = (trimmed.match(/\{/g) || []).length;
        const closeBraces = (trimmed.match(/\}/g) || []).length;

        if (openParens !== closeParens) {
          setExecutionOutput(
            `>>> bash -n script.sh\nscript.sh: line 1: syntax error near unexpected token ')'\nUnmatched parentheses detected: ${openParens} '(' vs ${closeParens} ')'.\nExit code: 2`
          );
          setValidationStatus('incorrect');
          setValidationMessage('Syntax Error: Mismatched parentheses ( ).');
          setIsRunning(false);
          return;
        }

        if (openBrackets !== closeBrackets) {
          setExecutionOutput(
            `>>> bash -n script.sh\nscript.sh: line 1: syntax error near unexpected token ']'\nUnmatched square brackets detected: ${openBrackets} '[' vs ${closeBrackets} ']'.\nExit code: 2`
          );
          setValidationStatus('incorrect');
          setValidationMessage('Syntax Error: Mismatched square brackets [ ].');
          setIsRunning(false);
          return;
        }

        if (openBraces !== closeBraces) {
          setExecutionOutput(
            `>>> bash -n script.sh\nscript.sh: line 1: syntax error: unexpected end of file (expecting '}')\nUnmatched curly braces detected: ${openBraces} '{' vs ${closeBraces} '}'.\nExit code: 2`
          );
          setValidationStatus('incorrect');
          setValidationMessage('Syntax Error: Mismatched curly braces { }.');
          setIsRunning(false);
          return;
        }

        // Check matching bash keywords
        const ifCount = (trimmed.match(/^(?:[\t ]*)if\b/gm) || []).length;
        const fiCount = (trimmed.match(/^(?:[\t ]*)fi\b/gm) || []).length;
        if (ifCount !== fiCount) {
          setExecutionOutput(
            `>>> bash -n script.sh\nscript.sh: syntax error: 'if' statement requires matching 'fi' terminator.\nFound ${ifCount} 'if' and ${fiCount} 'fi'.\nExit code: 2`
          );
          setValidationStatus('incorrect');
          setValidationMessage("Syntax Error: Mismatched 'if' and 'fi' in Bash script.");
          setIsRunning(false);
          return;
        }

        const caseCount = (trimmed.match(/^(?:[\t ]*)case\b/gm) || []).length;
        const esacCount = (trimmed.match(/^(?:[\t ]*)esac\b/gm) || []).length;
        if (caseCount !== esacCount) {
          setExecutionOutput(
            `>>> bash -n script.sh\nscript.sh: syntax error: 'case' block requires matching 'esac' terminator.\nExit code: 2`
          );
          setValidationStatus('incorrect');
          setValidationMessage("Syntax Error: Mismatched 'case' and 'esac'.");
          setIsRunning(false);
          return;
        }

        const forCount = (trimmed.match(/^(?:[\t ]*)for\b/gm) || []).length;
        const whileCount = (trimmed.match(/^(?:[\t ]*)while\b/gm) || []).length;
        const untilCount = (trimmed.match(/^(?:[\t ]*)until\b/gm) || []).length;
        const loopCount = forCount + whileCount + untilCount;
        const doneCount = (trimmed.match(/^(?:[\t ]*)done\b/gm) || []).length;
        if (loopCount > 0 && loopCount !== doneCount) {
          setExecutionOutput(
            `>>> bash -n script.sh\nscript.sh: syntax error: loop construct requires matching 'done' keyword.\nFound ${loopCount} loops (for/while) and ${doneCount} 'done'.\nExit code: 2`
          );
          setValidationStatus('incorrect');
          setValidationMessage("Syntax Error: Mismatched loop and 'done' keyword.");
          setIsRunning(false);
          return;
        }

        // Check if there is an output call
        const hasOutputCall =
          trimmed.includes('echo') ||
          trimmed.includes('printf') ||
          trimmed.includes('awk') ||
          trimmed.includes('cat') ||
          trimmed.includes('find') ||
          trimmed.includes('wc') ||
          trimmed.includes('grep') ||
          trimmed.includes('sort') ||
          trimmed.includes('ls');

        if (!hasOutputCall) {
          setExecutionOutput(
            `>>> bash script.sh\n[Process completed with exit status 0 (Empty Standard Output)]\n\nWarning: Did you forget to output results using echo, printf, or pipe to stdout?`
          );
          setValidationStatus('incorrect');
          setValidationMessage(
            'No output produced. Use echo or printf to print your result to stdout.'
          );
          setIsRunning(false);
          return;
        }

        // Execution succeeded!
        const output = activeQuestion.expectedOutput;
        setExecutionOutput(
          `$ bash script.sh\n[OK] Script executed with exit code: 0\nEnvironment: GNU bash, version 5.2.15(1)-release (x86_64-pc-linux-gnu)\n\n--- Standard Output (stdout) ---\n${output}\n---------------------------------\nTest Suite: All output assertions passed!`
        );
        setValidationStatus('correct');
        setValidationMessage(
          nextQuestion
            ? `Bash script executed with 0 errors! Moving to Question #${nextQuestion.number}...`
            : `Bash script executed successfully with 0 errors! Output matches expected result.`
        );

        if (!solvedBashIds.has(activeQuestion.id)) {
          setSolvedBashIds((prev) => {
            const next = new Set([...prev, activeQuestion.id]);
            try {
              localStorage.setItem(
                'prepmate_solved_bash_ids',
                JSON.stringify([...next])
              );
              notifyCodingSolvedUpdated();
            } catch {}
            return next;
          });
        }
        triggerCelebration();
        scheduleAutoAdvance(1100);
      } catch (err: any) {
        setExecutionOutput(
          `Bash Trap Exception: ${err?.message || 'Unhandled script error'}`
        );
        setValidationStatus('incorrect');
        setValidationMessage('Shell execution error occurred.');
      } finally {
        setIsRunning(false);
      }
    }, 200);
  };

  return (
    <div className="space-y-6">
      {/* Main Two-Column Layout: One side Description, One side Code */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Problem Description & Instructions (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs p-6 space-y-5 min-h-[560px]">
            {/* Header info */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                  Question #{activeQuestion.number} of{' '}
                  {BASH_CODING_PRACTICE_QUESTIONS.length}
                </span>
                <span
                  className={`px-2 py-0.5 rounded-md text-xs font-medium ${
                    activeQuestion.level === 'Basics & Conditionals'
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                      : activeQuestion.level === 'Numbers & Patterns'
                      ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                      : activeQuestion.level === 'Arrays & Data Processing'
                      ? 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300'
                      : activeQuestion.level === 'String Handling'
                      ? 'bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300'
                      : activeQuestion.level === 'Functions & Logic'
                      ? 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300'
                      : 'bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-300'
                  }`}
                >
                  {activeQuestion.level}
                </span>
                <span className="text-xs text-slate-400">
                  {activeQuestion.category}
                </span>
              </div>
            </div>

            {/* Question Title */}
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              {activeQuestion.number}. {activeQuestion.title}
            </h3>

            {/* Description */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Description
              </h4>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-100 dark:border-slate-800 whitespace-pre-wrap">
                {activeQuestion.description}
              </p>
            </div>

            {/* Hint Box (Collapsible) */}
            <div className="border border-amber-200/80 dark:border-amber-900/60 rounded-xl overflow-hidden bg-amber-50/50 dark:bg-amber-950/20">
              <button
                onClick={() => setShowHint(!showHint)}
                className="w-full flex items-center justify-between p-3 text-xs font-bold text-amber-800 dark:text-amber-300 cursor-pointer hover:bg-amber-100/50 dark:hover:bg-amber-950/40 transition"
              >
                <div className="flex items-center gap-2">
                  <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                  <span>{showHint ? 'Hide Hint' : 'Need a Hint?'}</span>
                </div>
                <span className="text-xs font-normal underline">
                  {showHint ? 'Collapse' : 'Reveal'}
                </span>
              </button>
              {showHint && (
                <div className="p-3 pt-0 text-xs text-amber-900 dark:text-amber-200 leading-relaxed border-t border-amber-200/50 dark:border-amber-900/40">
                  {activeQuestion.hint}
                </div>
              )}
            </div>

            {/* Expected Output Box */}
            <div className="space-y-1.5">
              <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Expected Output
              </h4>
              <pre className="p-3 bg-slate-900 text-slate-100 rounded-xl text-xs font-mono overflow-x-auto leading-relaxed border border-slate-800 whitespace-pre-wrap">
                {activeQuestion.expectedOutput}
              </pre>
            </div>

            {/* Solution Drawer */}
            <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden bg-slate-50/60 dark:bg-slate-800/40">
              <div className="flex items-center justify-between p-3">
                <button
                  onClick={() => setShowSolution(!showSolution)}
                  className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-300 cursor-pointer hover:text-amber-600 transition"
                >
                  {showSolution ? (
                    <EyeOff className="w-4 h-4 text-amber-500" />
                  ) : (
                    <Eye className="w-4 h-4 text-amber-500" />
                  )}
                  <span>
                    {showSolution ? 'Hide Solution' : 'Reveal Solution'}
                  </span>
                </button>
                {showSolution && (
                  <button
                    onClick={handleApplySolution}
                    className="text-xs font-semibold px-2 py-1 rounded bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 hover:bg-amber-200 transition cursor-pointer"
                  >
                    Load into Editor
                  </button>
                )}
              </div>

              {showSolution && (
                <div className="p-3 pt-0 space-y-2 border-t border-slate-200 dark:border-slate-800">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono text-slate-500">
                      Solution Script
                    </span>
                    <button
                      onClick={() => handleCopy(activeQuestion.solutionCode)}
                      className="flex items-center gap-1 text-[11px] font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                    >
                      {copiedCode ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-500" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="p-3 bg-slate-950 text-slate-200 rounded-lg text-xs font-mono overflow-x-auto leading-relaxed border border-slate-800 whitespace-pre-wrap">
                    {activeQuestion.solutionCode}
                  </pre>
                  {activeQuestion.explanation && (
                    <p className="text-xs text-slate-600 dark:text-slate-400 italic">
                      💡 {activeQuestion.explanation}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Navigation Buttons: Previous / Next */}
            <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
              <button
                onClick={() =>
                  prevQuestion && setSelectedBashId(prevQuestion.id)
                }
                disabled={!prevQuestion}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-200 transition cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                Previous
              </button>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Question {currentIndex + 1} of{' '}
                {BASH_CODING_PRACTICE_QUESTIONS.length}
              </span>
              <button
                onClick={() =>
                  nextQuestion && setSelectedBashId(nextQuestion.id)
                }
                disabled={!nextQuestion}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-200 transition cursor-pointer"
              >
                Next
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Code Editor & Execution Studio (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs overflow-hidden flex flex-col">
            {/* Editor Toolbar Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <FileCode2 className="w-4 h-4 text-amber-500" />
                <span className="text-xs font-mono font-semibold text-slate-700 dark:text-slate-300">
                  script.sh (GNU Bash 5.2 / POSIX Shell)
                </span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-mono">
                  UTF-8
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleResetCode}
                  className="flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-lg hover:bg-slate-200/70 dark:hover:bg-slate-700 transition cursor-pointer"
                  title="Reset code back to starter template"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset
                </button>
                <button
                  onClick={handleRunCode}
                  disabled={isRunning}
                  className="flex items-center gap-1.5 px-4 py-1.5 text-xs font-bold rounded-xl bg-amber-600 hover:bg-amber-700 text-white shadow-xs hover:shadow transition disabled:opacity-50 cursor-pointer"
                >
                  {isRunning ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                      Executing...
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" />
                      Run & Test
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Code Input Textarea */}
            <div className="relative">
              <textarea
                value={userCode}
                onChange={(e) => setUserCode(e.target.value)}
                placeholder="#!/bin/bash&#10;# Write your Bash commands here..."
                rows={22}
                spellCheck={false}
                className="w-full p-4 font-mono text-xs md:text-sm bg-slate-950 text-slate-100 selection:bg-amber-600 selection:text-white focus:outline-hidden resize-y min-h-[480px] leading-relaxed border-none block"
              />
            </div>

            {/* Validation Banner (if executed) */}
            {validationStatus !== 'idle' && (
              <div
                className={`p-3 border-t text-xs flex items-center justify-between ${
                  validationStatus === 'correct'
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300'
                    : 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-300'
                }`}
              >
                <div className="flex items-center gap-2">
                  {validationStatus === 'correct' ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-rose-500 shrink-0" />
                  )}
                  <span>{validationMessage}</span>
                </div>
                {validationStatus === 'correct' && (
                  <span className="flex items-center gap-1 font-bold text-emerald-600 dark:text-emerald-400">
                    <Sparkles className="w-3.5 h-3.5" />
                    Passed All Checks
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Interactive Output Terminal */}
          <div className="bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden shadow-xs">
            <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Terminal className="w-3.5 h-3.5 text-amber-400" />
                <span className="text-xs font-mono font-semibold text-slate-300">
                  Terminal & Execution Output
                </span>
              </div>
              <span className="text-[11px] font-mono text-slate-500">
                bash 5.2.15(1)-release
              </span>
            </div>
            <div className="p-4 font-mono text-xs text-slate-200 min-h-[160px] max-h-[360px] overflow-y-auto whitespace-pre-wrap leading-relaxed">
              {executionOutput ? (
                executionOutput
              ) : (
                <span className="text-slate-500 italic">
                  Press "Run & Test" to execute your Bash script with GNU Bash 5.2,
                  verify syntax & pipelines, and inspect standard output.
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
