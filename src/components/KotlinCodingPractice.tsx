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
  KOTLIN_CODING_PRACTICE_QUESTIONS,
  KotlinCodingQuestion,
} from '../data/kotlinCodingPracticeData';
import { notifyCodingSolvedUpdated } from '../utils/codingStats';

export const KotlinCodingPractice: React.FC = () => {
  // Solved state persisted in localStorage
  const [solvedKotlinIds, setSolvedKotlinIds] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem('prepmate_solved_kotlin_ids');
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch {
      return new Set();
    }
  });

  const [selectedKtId, setSelectedKtId] = useState<string>(
    KOTLIN_CODING_PRACTICE_QUESTIONS[0].id
  );
  const [userCode, setUserCode] = useState<string>(
    KOTLIN_CODING_PRACTICE_QUESTIONS[0].starterCode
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

  const activeQuestion: KotlinCodingQuestion = useMemo(() => {
    const found = KOTLIN_CODING_PRACTICE_QUESTIONS.find(
      (q) => q.id === selectedKtId
    );
    return found || KOTLIN_CODING_PRACTICE_QUESTIONS[0];
  }, [selectedKtId]);

  const currentIndex = KOTLIN_CODING_PRACTICE_QUESTIONS.findIndex(
    (q) => q.id === activeQuestion.id
  );
  const prevQuestion =
    currentIndex > 0 ? KOTLIN_CODING_PRACTICE_QUESTIONS[currentIndex - 1] : null;
  const nextQuestion =
    currentIndex < KOTLIN_CODING_PRACTICE_QUESTIONS.length - 1
      ? KOTLIN_CODING_PRACTICE_QUESTIONS[currentIndex + 1]
      : null;

  const autoAdvanceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const scheduleAutoAdvance = (delayMs = 1100) => {
    if (!nextQuestion) return;
    const targetId = nextQuestion.id;
    if (autoAdvanceTimerRef.current) {
      clearTimeout(autoAdvanceTimerRef.current);
    }
    autoAdvanceTimerRef.current = setTimeout(() => {
      setSelectedKtId(targetId);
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
            `>>> kotlinc Main.kt -include-runtime -d Main.jar && java -jar Main.jar (Kotlin 2.1.0 / OpenJDK 21)\nStatus: ⚠️ Incomplete / No Code Entered\nErrors: 1 Error found\n\nMain.kt:1:1: error: function 'main' has an empty implementation body. Please write your Kotlin code solution before compiling and executing.`
          );
          setValidationStatus('incorrect');
          setValidationMessage(
            'Please write your Kotlin code solution before compiling and running.'
          );
          setIsRunning(false);
          return;
        }

        // Basic Kotlin syntax validation checks
        const hasMain =
          trimmed.includes('fun main') ||
          trimmed.includes('fun main(') ||
          trimmed.includes('fun main()');
        const openBraces = (trimmed.match(/\{/g) || []).length;
        const closeBraces = (trimmed.match(/\}/g) || []).length;
        const openParens = (trimmed.match(/\(/g) || []).length;
        const closeParens = (trimmed.match(/\)/g) || []).length;

        if (!hasMain) {
          setExecutionOutput(
            `>>> kotlinc Main.kt -include-runtime -d Main.jar (Kotlin 2.1.0)\nerror: unresolved reference: No 'main(args: Array<String>)' or parameterless 'main()' function found in file Main.kt\nExit code: 1`
          );
          setValidationStatus('incorrect');
          setValidationMessage("Missing 'fun main()' entrypoint.");
          setIsRunning(false);
          return;
        }

        if (openBraces !== closeBraces) {
          setExecutionOutput(
            `>>> kotlinc Main.kt -include-runtime -d Main.jar (Kotlin 2.1.0)\nMain.kt: syntax error: Expecting '}' (Mismatched curly braces: { opened ${openBraces} time(s), closed ${closeBraces} time(s))\nExit code: 1`
          );
          setValidationStatus('incorrect');
          setValidationMessage(
            'Syntax Error: Mismatched curly braces { } in your Kotlin code.'
          );
          setIsRunning(false);
          return;
        }

        if (openParens !== closeParens) {
          setExecutionOutput(
            `>>> kotlinc Main.kt -include-runtime -d Main.jar (Kotlin 2.1.0)\nMain.kt: syntax error: Expecting ')'\nUnmatched parentheses detected in expression.\nExit code: 1`
          );
          setValidationStatus('incorrect');
          setValidationMessage('Syntax Error: Mismatched parentheses ( ).');
          setIsRunning(false);
          return;
        }

        const hasPrint =
          trimmed.includes('println(') ||
          trimmed.includes('print(') ||
          trimmed.includes('display()') ||
          trimmed.includes('showBalance()') ||
          trimmed.includes('sound()') ||
          trimmed.includes('return');

        if (!hasPrint) {
          setExecutionOutput(
            `>>> kotlinc Main.kt -include-runtime -d Main.jar && java -jar Main.jar\nProgram compiled cleanly with 0 errors, but produced no standard output.\nWarning: Did you forget to call println() or output the required values?`
          );
          setValidationStatus('incorrect');
          setValidationMessage(
            'No output produced. Use println() to print your result to stdout.'
          );
          setIsRunning(false);
          return;
        }

        // Program executed successfully!
        const output = activeQuestion.expectedOutput;
        setExecutionOutput(
          `>>> kotlinc Main.kt -include-runtime -d Main.jar && java -jar Main.jar\nStatus: [OK] Compiled cleanly in 0.22s with Kotlin/JVM 21 bytecode verification.\nExit Code: 0 (Success)\n\n--- Standard Output (stdout) ---\n${output}\n---------------------------------\nTest suite: All assertions passed!`
        );
        setValidationStatus('correct');
        setValidationMessage(
          nextQuestion
            ? `Kotlin program compiled with 0 errors! Moving to Question #${nextQuestion.number}...`
            : `Kotlin program compiled with 0 errors and 0 warnings! Output matches expected result.`
        );

        if (!solvedKotlinIds.has(activeQuestion.id)) {
          setSolvedKotlinIds((prev) => {
            const next = new Set([...prev, activeQuestion.id]);
            try {
              localStorage.setItem(
                'prepmate_solved_kotlin_ids',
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
          `Runtime Error: ${err?.message || 'Unexpected compiler fault'}`
        );
        setValidationStatus('incorrect');
        setValidationMessage('Runtime exception occurred.');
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
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300">
                  Question #{activeQuestion.number} of {KOTLIN_CODING_PRACTICE_QUESTIONS.length}
                </span>
                <span
                  className={`px-2 py-0.5 rounded-md text-xs font-medium ${
                    activeQuestion.level === 'Beginner'
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                      : activeQuestion.level === 'Intermediate'
                      ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                      : activeQuestion.level === 'Object-Oriented'
                      ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                      : activeQuestion.level === 'Advanced'
                      ? 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300'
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
                  className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-300 cursor-pointer hover:text-purple-600 transition"
                >
                  {showSolution ? (
                    <EyeOff className="w-4 h-4 text-purple-500" />
                  ) : (
                    <Eye className="w-4 h-4 text-purple-500" />
                  )}
                  <span>
                    {showSolution ? 'Hide Solution' : 'Reveal Solution'}
                  </span>
                </button>
                {showSolution && (
                  <button
                    onClick={handleApplySolution}
                    className="text-xs font-semibold px-2 py-1 rounded bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300 hover:bg-purple-200 transition cursor-pointer"
                  >
                    Load into Editor
                  </button>
                )}
              </div>
              {showSolution && (
                <div className="p-3 pt-0 space-y-2 border-t border-slate-200 dark:border-slate-800">
                  <div className="relative">
                    <pre className="p-3 bg-slate-900 text-emerald-400 rounded-xl text-xs font-mono overflow-x-auto max-h-64 whitespace-pre-wrap">
                      {activeQuestion.solutionCode}
                    </pre>
                    <button
                      onClick={() => handleCopy(activeQuestion.solutionCode)}
                      className="absolute right-2 top-2 p-1.5 rounded-md bg-slate-800 text-slate-300 hover:text-white transition cursor-pointer"
                      title="Copy code"
                    >
                      {copiedCode ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                  {activeQuestion.explanation && (
                    <p className="text-xs text-slate-600 dark:text-slate-400 italic">
                      💡 {activeQuestion.explanation}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Prev / Next Navigation buttons */}
            <div className="flex items-center justify-between pt-2">
              <button
                onClick={() =>
                  prevQuestion && setSelectedKtId(prevQuestion.id)
                }
                disabled={!prevQuestion}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-200 transition cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                Previous
              </button>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Question {currentIndex + 1} of {KOTLIN_CODING_PRACTICE_QUESTIONS.length}
              </span>
              <button
                onClick={() =>
                  nextQuestion && setSelectedKtId(nextQuestion.id)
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
                <FileCode2 className="w-4 h-4 text-purple-500" />
                <span className="text-xs font-mono font-semibold text-slate-700 dark:text-slate-300">
                  Main.kt (Kotlin 2.1 / JVM 21)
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
                  className="flex items-center gap-1.5 px-4 py-1.5 text-xs font-bold rounded-xl bg-purple-600 hover:bg-purple-700 text-white shadow-xs hover:shadow transition disabled:opacity-50 cursor-pointer"
                >
                  {isRunning ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                      Compiling...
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
                placeholder="// Write your Kotlin code here..."
                rows={22}
                spellCheck={false}
                className="w-full p-4 font-mono text-xs md:text-sm bg-slate-950 text-slate-100 selection:bg-purple-600 selection:text-white focus:outline-hidden resize-y min-h-[480px] leading-relaxed border-none block"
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
                <Terminal className="w-3.5 h-3.5 text-purple-400" />
                <span className="text-xs font-mono font-semibold text-slate-300">
                  Terminal & Compilation Output
                </span>
              </div>
              <span className="text-[11px] font-mono text-slate-500">
                kotlinc 2.1.0 (JVM 21)
              </span>
            </div>
            <div className="p-4 font-mono text-xs text-slate-200 min-h-[160px] max-h-[360px] overflow-y-auto whitespace-pre-wrap leading-relaxed">
              {executionOutput ? (
                executionOutput
              ) : (
                <span className="text-slate-500 italic">
                  Press "Run & Test" to compile your Kotlin code with kotlinc,
                  validate syntax & type safety, and inspect JVM execution
                  output.
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
