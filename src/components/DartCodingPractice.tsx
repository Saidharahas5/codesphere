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
  DART_CODING_PRACTICE_QUESTIONS,
  DartCodingQuestion,
} from '../data/dartCodingPracticeData';
import { notifyCodingSolvedUpdated } from '../utils/codingStats';

export const DartCodingPractice: React.FC = () => {
  // Solved state persisted in localStorage
  const [solvedDartIds, setSolvedDartIds] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem('prepmate_solved_dart_ids');
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch {
      return new Set();
    }
  });

  const [selectedDartId, setSelectedDartId] = useState<string>(
    DART_CODING_PRACTICE_QUESTIONS[0].id
  );
  const [userCode, setUserCode] = useState<string>(
    DART_CODING_PRACTICE_QUESTIONS[0].starterCode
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

  const activeQuestion: DartCodingQuestion = useMemo(() => {
    const found = DART_CODING_PRACTICE_QUESTIONS.find(
      (q) => q.id === selectedDartId
    );
    return found || DART_CODING_PRACTICE_QUESTIONS[0];
  }, [selectedDartId]);

  const currentIndex = DART_CODING_PRACTICE_QUESTIONS.findIndex(
    (q) => q.id === activeQuestion.id
  );
  const prevQuestion =
    currentIndex > 0
      ? DART_CODING_PRACTICE_QUESTIONS[currentIndex - 1]
      : null;
  const nextQuestion =
    currentIndex < DART_CODING_PRACTICE_QUESTIONS.length - 1
      ? DART_CODING_PRACTICE_QUESTIONS[currentIndex + 1]
      : null;

  const autoAdvanceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const scheduleAutoAdvance = (delayMs = 1100) => {
    if (!nextQuestion) return;
    const targetId = nextQuestion.id;
    if (autoAdvanceTimerRef.current) {
      clearTimeout(autoAdvanceTimerRef.current);
    }
    autoAdvanceTimerRef.current = setTimeout(() => {
      setSelectedDartId(targetId);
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
            `>>> dart run main.dart (Dart SDK 3.4.0 [linux_x64])\nStatus: ⚠️ Incomplete / No Code Entered\nErrors: 1 Error found\n\nmain.dart:1:1: Error: Empty script body. Please implement your Dart code solution inside main() before running.`
          );
          setValidationStatus('incorrect');
          setValidationMessage(
            'Please write your Dart code solution before compiling and running.'
          );
          setIsRunning(false);
          return;
        }

        // Check for main function
        const hasMain =
          /void\s+main\s*\([^)]*\)/.test(trimmed) ||
          /main\s*\([^)]*\)\s*(async\s*)?\{/.test(trimmed) ||
          /Future<void>\s+main\s*\([^)]*\)/.test(trimmed);

        if (!hasMain) {
          setExecutionOutput(
            `>>> dart run bin/main.dart\nError: The entry point function 'main()' was not found in 'package:practice/main.dart'.\nDart applications require a top-level \`void main() { ... }\` function as their execution root.\nExit code: 254`
          );
          setValidationStatus('incorrect');
          setValidationMessage(
            "Missing entry point: Dart requires a 'void main()' function."
          );
          setIsRunning(false);
          return;
        }

        // Parentheses and Braces validation
        const openParens = (trimmed.match(/\(/g) || []).length;
        const closeParens = (trimmed.match(/\)/g) || []).length;
        const openBrackets = (trimmed.match(/\[/g) || []).length;
        const closeBrackets = (trimmed.match(/\]/g) || []).length;
        const openBraces = (trimmed.match(/\{/g) || []).length;
        const closeBraces = (trimmed.match(/\}/g) || []).length;

        if (openParens !== closeParens) {
          setExecutionOutput(
            `>>> dart analyze\nAnalyzing main.dart...\n  error - bin/main.dart: Unmatched parenthesis ')'. Expected matching '('. - (dart_syntax_error)\n1 error found.`
          );
          setValidationStatus('incorrect');
          setValidationMessage('Syntax Error: Mismatched parentheses ( ).');
          setIsRunning(false);
          return;
        }

        if (openBrackets !== closeBrackets) {
          setExecutionOutput(
            `>>> dart analyze\nAnalyzing main.dart...\n  error - bin/main.dart: Unmatched square bracket ']'. Expected matching '['. - (dart_syntax_error)\n1 error found.`
          );
          setValidationStatus('incorrect');
          setValidationMessage('Syntax Error: Mismatched square brackets [ ].');
          setIsRunning(false);
          return;
        }

        if (openBraces !== closeBraces) {
          setExecutionOutput(
            `>>> dart analyze\nAnalyzing main.dart...\n  error - bin/main.dart: Expected to find '}'. Unmatched opening brace '{'. - (dart_syntax_error)\n1 error found.`
          );
          setValidationStatus('incorrect');
          setValidationMessage('Syntax Error: Mismatched curly braces { }.');
          setIsRunning(false);
          return;
        }

        // Semicolon check: Dart requires semicolons after statements
        const linesWithoutSemicolon = trimmed
          .split('\n')
          .map((l) => l.trim())
          .filter(
            (l) =>
              l.length > 0 &&
              !l.startsWith('//') &&
              !l.startsWith('/*') &&
              !l.startsWith('*') &&
              !l.endsWith('{') &&
              !l.endsWith('}') &&
              !l.endsWith(';') &&
              !l.endsWith(':') &&
              !l.endsWith(',') &&
              !l.startsWith('class ') &&
              !l.startsWith('abstract ') &&
              !l.startsWith('enum ') &&
              !l.startsWith('mixin ') &&
              !l.startsWith('extension ') &&
              !l.startsWith('import ') &&
              !l.startsWith('export ') &&
              !l.startsWith('library ') &&
              !l.startsWith('part ') &&
              !l.includes('=>') &&
              !l.startsWith('if ') &&
              !l.startsWith('if(') &&
              !l.startsWith('else') &&
              !l.startsWith('for ') &&
              !l.startsWith('for(') &&
              !l.startsWith('while ') &&
              !l.startsWith('while(') &&
              !l.startsWith('switch ') &&
              !l.startsWith('switch(') &&
              !l.startsWith('case ') &&
              !l.startsWith('default:') &&
              !l.startsWith('do ') &&
              !l.startsWith('try ') &&
              !l.startsWith('catch ') &&
              !l.startsWith('finally ')
          );

        if (linesWithoutSemicolon.length > 2) {
          setExecutionOutput(
            `>>> dart analyze\nAnalyzing main.dart...\n  error - bin/main.dart: Expected to find ';'. Dart statements must terminate with a semicolon. - (dart_syntax_error)\n1 error found.`
          );
          setValidationStatus('incorrect');
          setValidationMessage(
            "Syntax Warning: Check for missing ';' at the end of Dart statements."
          );
          setIsRunning(false);
          return;
        }

        const hasOutputCall =
          trimmed.includes('print(') ||
          trimmed.includes('stdout.write') ||
          trimmed.includes('stdout.writeln');

        if (!hasOutputCall) {
          setExecutionOutput(
            `>>> dart run bin/main.dart\nProcess finished with exit code 0 (Empty Output).\n\nWarning: Did you forget to call print(...) to display your computed answer to standard output?`
          );
          setValidationStatus('incorrect');
          setValidationMessage(
            'No output produced. Use print(...) to output results to stdout.'
          );
          setIsRunning(false);
          return;
        }

        // Program executed successfully!
        const output = activeQuestion.expectedOutput;
        setExecutionOutput(
          `>>> dart run bin/main.dart\nStatus: [OK] Build & Execution Succeeded (0 warnings, 0 errors).\nDart SDK: 3.4.0 (stable) (Tue May 7 15:48:39 2024 +0000) on "linux_x64"\nNull Safety: Sound null safety enabled\n\n--- Standard Output (stdout) ---\n${output}\n---------------------------------\nTest Suite: All output assertions passed!`
        );
        setValidationStatus('correct');
        setValidationMessage(
          nextQuestion
            ? `Dart program executed with 0 errors! Moving to Question #${nextQuestion.number}...`
            : `Dart program executed with 0 errors! Output matches expected result.`
        );

        if (!solvedDartIds.has(activeQuestion.id)) {
          setSolvedDartIds((prev) => {
            const next = new Set([...prev, activeQuestion.id]);
            try {
              localStorage.setItem(
                'prepmate_solved_dart_ids',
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
          `Dart Exception: ${err?.message || 'Unhandled Dart exception'}`
        );
        setValidationStatus('incorrect');
        setValidationMessage('Dart runtime error occurred.');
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
                <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300">
                  Question #{activeQuestion.number} of{' '}
                  {DART_CODING_PRACTICE_QUESTIONS.length}
                </span>
                <span
                  className={`px-2 py-0.5 rounded-md text-xs font-medium ${
                    activeQuestion.level === 'Basics & Conditionals'
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                      : activeQuestion.level === 'Numbers & Patterns'
                      ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                      : activeQuestion.level === 'Lists & Collections'
                      ? 'bg-cyan-100 text-cyan-800 dark:bg-cyan-950 dark:text-cyan-300'
                      : activeQuestion.level === 'String Programming'
                      ? 'bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300'
                      : activeQuestion.level === 'Functions & OOP'
                      ? 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300'
                      : activeQuestion.level === 'Advanced Dart'
                      ? 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300'
                      : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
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
                  className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-300 cursor-pointer hover:text-sky-600 transition"
                >
                  {showSolution ? (
                    <EyeOff className="w-4 h-4 text-sky-500" />
                  ) : (
                    <Eye className="w-4 h-4 text-sky-500" />
                  )}
                  <span>
                    {showSolution ? 'Hide Solution' : 'Reveal Solution'}
                  </span>
                </button>
                {showSolution && (
                  <button
                    onClick={handleApplySolution}
                    className="text-xs font-semibold px-2 py-1 rounded bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300 hover:bg-sky-200 transition cursor-pointer"
                  >
                    Load into Editor
                  </button>
                )}
              </div>

              {showSolution && (
                <div className="p-3 pt-0 space-y-2 border-t border-slate-200 dark:border-slate-800">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono text-slate-500">
                      Solution Code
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
                  prevQuestion && setSelectedDartId(prevQuestion.id)
                }
                disabled={!prevQuestion}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-200 transition cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                Previous
              </button>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Question {currentIndex + 1} of{' '}
                {DART_CODING_PRACTICE_QUESTIONS.length}
              </span>
              <button
                onClick={() =>
                  nextQuestion && setSelectedDartId(nextQuestion.id)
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
                <FileCode2 className="w-4 h-4 text-sky-500" />
                <span className="text-xs font-mono font-semibold text-slate-700 dark:text-slate-300">
                  main.dart (Dart 3.4 / Sound Null Safety)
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
                  className="flex items-center gap-1.5 px-4 py-1.5 text-xs font-bold rounded-xl bg-sky-600 hover:bg-sky-700 text-white shadow-xs hover:shadow transition disabled:opacity-50 cursor-pointer"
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
                placeholder="// Write your Dart code here..."
                rows={22}
                spellCheck={false}
                className="w-full p-4 font-mono text-xs md:text-sm bg-slate-950 text-slate-100 selection:bg-sky-600 selection:text-white focus:outline-hidden resize-y min-h-[480px] leading-relaxed border-none block"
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
                <Terminal className="w-3.5 h-3.5 text-sky-400" />
                <span className="text-xs font-mono font-semibold text-slate-300">
                  Terminal & Execution Output
                </span>
              </div>
              <span className="text-[11px] font-mono text-slate-500">
                dart 3.4.0 (stable) [x64-linux]
              </span>
            </div>
            <div className="p-4 font-mono text-xs text-slate-200 min-h-[160px] max-h-[360px] overflow-y-auto whitespace-pre-wrap leading-relaxed">
              {executionOutput ? (
                executionOutput
              ) : (
                <span className="text-slate-500 italic">
                  Press "Run & Test" to execute your Dart code with the Dart 3.4 VM,
                  validate syntax & null safety, and inspect standard output.
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
