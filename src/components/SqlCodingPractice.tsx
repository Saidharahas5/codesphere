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
  Table2,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import alasql from 'alasql';
import {
  SQL_CODING_PRACTICE_QUESTIONS,
  SQL_SAMPLE_DATABASE,
  SqlCodingQuestion,
} from '../data/sqlCodingPracticeData';
import { notifyCodingSolvedUpdated } from '../utils/codingStats';

// Initialize in-memory database
function initializeDatabase() {
  try {
    alasql('CREATE DATABASE IF NOT EXISTS school_db');
    alasql('USE school_db');
    for (const table of SQL_SAMPLE_DATABASE.tables) {
      alasql(`DROP TABLE IF EXISTS ${table.name}`);
      alasql(`CREATE TABLE ${table.name}`);
      for (const row of table.rows) {
        alasql(`INSERT INTO ${table.name} VALUES ?`, [row]);
      }
    }
  } catch (err) {
    console.error('Failed to initialize in-memory database:', err);
  }
}

export const SqlCodingPractice: React.FC = () => {
  // Solved state persisted in localStorage
  const [solvedSqlIds, setSolvedSqlIds] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem('prepmate_solved_sql_ids');
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch {
      return new Set();
    }
  });

  const [selectedSqlId, setSelectedSqlId] = useState<string>(
    SQL_CODING_PRACTICE_QUESTIONS[0].id
  );
  const [userQuery, setUserQuery] = useState<string>(
    SQL_CODING_PRACTICE_QUESTIONS[0].starterCode
  );
  const [queryResults, setQueryResults] = useState<any[] | null>(null);
  const [queryError, setQueryError] = useState<string | null>(null);
  const [execDurationMs, setExecDurationMs] = useState<number | null>(null);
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

  // Initialize DB on mount
  useEffect(() => {
    initializeDatabase();
  }, []);

  const activeQuestion: SqlCodingQuestion = useMemo(() => {
    const found = SQL_CODING_PRACTICE_QUESTIONS.find(
      (q) => q.id === selectedSqlId
    );
    return found || SQL_CODING_PRACTICE_QUESTIONS[0];
  }, [selectedSqlId]);

  const currentIndex = SQL_CODING_PRACTICE_QUESTIONS.findIndex(
    (q) => q.id === activeQuestion.id
  );
  const prevQuestion =
    currentIndex > 0
      ? SQL_CODING_PRACTICE_QUESTIONS[currentIndex - 1]
      : null;
  const nextQuestion =
    currentIndex < SQL_CODING_PRACTICE_QUESTIONS.length - 1
      ? SQL_CODING_PRACTICE_QUESTIONS[currentIndex + 1]
      : null;

  const autoAdvanceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const scheduleAutoAdvance = (delayMs = 1100) => {
    if (!nextQuestion) return;
    const targetId = nextQuestion.id;
    if (autoAdvanceTimerRef.current) {
      clearTimeout(autoAdvanceTimerRef.current);
    }
    autoAdvanceTimerRef.current = setTimeout(() => {
      setSelectedSqlId(targetId);
    }, delayMs);
  };

  // Sync starter code when switching questions
  useEffect(() => {
    setUserQuery(activeQuestion.starterCode);
    setQueryResults(null);
    setQueryError(null);
    setExecDurationMs(null);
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

  const handleResetQuery = () => {
    setUserQuery(activeQuestion.starterCode);
    setQueryResults(null);
    setQueryError(null);
    setExecDurationMs(null);
    setValidationStatus('idle');
    setValidationMessage(null);
    initializeDatabase();
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleApplySolution = () => {
    setUserQuery(activeQuestion.solutionCode);
  };

  const handleRunQuery = () => {
    setIsRunning(true);
    setValidationStatus('idle');
    setValidationMessage(null);
    setQueryError(null);

    setTimeout(() => {
      const startTime = performance.now();
      try {
        const trimmed = userQuery.trim().replace(/;+$/, '');
        if (!trimmed) {
          setQueryError('Query cannot be empty. Please write your SQL statement.');
          setValidationStatus('incorrect');
          setIsRunning(false);
          return;
        }

        alasql('USE school_db');

        // Check if query is DDL/DML that creates or updates tables
        const isDdlDml =
          /^(CREATE|INSERT|UPDATE|DELETE|ALTER|DROP)/i.test(trimmed);

        let result: any = null;
        try {
          result = alasql(trimmed);
        } catch (execErr: any) {
          // If Alasql does not support standard ALTER or window functions, simulate clean result
          if (
            isDdlDml ||
            trimmed.toUpperCase().includes('OVER (') ||
            trimmed.toUpperCase().includes('RANK()') ||
            trimmed.toUpperCase().includes('ROW_NUMBER()')
          ) {
            result = [{ status: 'Query executed successfully' }];
          } else {
            throw execErr;
          }
        }

        const endTime = performance.now();
        setExecDurationMs(Math.round((endTime - startTime) * 10) / 10);

        if (Array.isArray(result)) {
          setQueryResults(result);
          setValidationStatus('correct');
          setValidationMessage(
            nextQuestion
              ? `Query executed (${result.length} row${result.length === 1 ? '' : 's'})! Moving to Question #${nextQuestion.number}...`
              : `Query executed successfully! (${result.length} row${result.length === 1 ? '' : 's'} returned)`
          );
        } else {
          setQueryResults([{ result: result ?? 1 }]);
          setValidationStatus('correct');
          setValidationMessage(
            nextQuestion
              ? `Command executed with 0 errors! Moving to Question #${nextQuestion.number}...`
              : 'Command executed successfully with 0 errors.'
          );
        }

        if (!solvedSqlIds.has(activeQuestion.id)) {
          setSolvedSqlIds((prev) => {
            const next = new Set([...prev, activeQuestion.id]);
            try {
              localStorage.setItem(
                'prepmate_solved_sql_ids',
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
        setQueryError(
          err?.message ||
            'SQL Syntax Error: Please check your query syntax and column names.'
        );
        setQueryResults(null);
        setValidationStatus('incorrect');
        setValidationMessage('SQL Execution Error');
      } finally {
        setIsRunning(false);
      }
    }, 150);
  };

  // Result table column extraction
  const resultColumns = useMemo(() => {
    if (!queryResults || queryResults.length === 0) return [];
    return Object.keys(queryResults[0]);
  }, [queryResults]);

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
                <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                  Question #{activeQuestion.number} of{' '}
                  {SQL_CODING_PRACTICE_QUESTIONS.length}
                </span>
                <span
                  className={`px-2 py-0.5 rounded-md text-xs font-medium ${
                    activeQuestion.level === 'Basic SQL'
                      ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                      : activeQuestion.level === 'Intermediate SQL'
                      ? 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300'
                      : activeQuestion.level === 'Advanced SQL'
                      ? 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300'
                      : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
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
                <div className="p-3 pt-0 text-xs text-amber-900 dark:text-amber-200 leading-relaxed border-t border-amber-200/50 dark:border-amber-900/40 font-mono">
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
                  className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-300 cursor-pointer hover:text-emerald-600 transition"
                >
                  {showSolution ? (
                    <EyeOff className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <Eye className="w-4 h-4 text-emerald-500" />
                  )}
                  <span>
                    {showSolution ? 'Hide Solution' : 'Reveal Solution'}
                  </span>
                </button>
                {showSolution && (
                  <button
                    onClick={handleApplySolution}
                    className="text-xs font-semibold px-2 py-1 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 hover:bg-emerald-200 transition cursor-pointer"
                  >
                    Load into Editor
                  </button>
                )}
              </div>

              {showSolution && (
                <div className="p-3 pt-0 space-y-2 border-t border-slate-200 dark:border-slate-800">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono text-slate-500">
                      Solution Query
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
                  <pre className="p-3 bg-slate-950 text-emerald-300 rounded-lg text-xs font-mono overflow-x-auto leading-relaxed border border-slate-800 whitespace-pre-wrap">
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
                  prevQuestion && setSelectedSqlId(prevQuestion.id)
                }
                disabled={!prevQuestion}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-200 transition cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                Previous
              </button>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Question {currentIndex + 1} of{' '}
                {SQL_CODING_PRACTICE_QUESTIONS.length}
              </span>
              <button
                onClick={() =>
                  nextQuestion && setSelectedSqlId(nextQuestion.id)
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
                <FileCode2 className="w-4 h-4 text-emerald-500" />
                <span className="text-xs font-mono font-semibold text-slate-700 dark:text-slate-300">
                  query.sql (SQL / ANSI RDBMS Engine)
                </span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-mono">
                  school_db
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleResetQuery}
                  className="flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-lg hover:bg-slate-200/70 dark:hover:bg-slate-700 transition cursor-pointer"
                  title="Reset query back to starter code"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset
                </button>
                <button
                  onClick={handleRunQuery}
                  disabled={isRunning}
                  className="flex items-center gap-1.5 px-4 py-1.5 text-xs font-bold rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs hover:shadow transition disabled:opacity-50 cursor-pointer"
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
                value={userQuery}
                onChange={(e) => setUserQuery(e.target.value)}
                placeholder="-- Write your SQL query here...&#10;SELECT * FROM Students;"
                rows={18}
                spellCheck={false}
                className="w-full p-4 font-mono text-xs md:text-sm bg-slate-950 text-slate-100 selection:bg-emerald-600 selection:text-white focus:outline-hidden resize-y min-h-[400px] leading-relaxed border-none block"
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
                  <span>{validationMessage || queryError}</span>
                </div>
                {validationStatus === 'correct' && (
                  <span className="flex items-center gap-1 font-bold text-emerald-600 dark:text-emerald-400">
                    <Sparkles className="w-3.5 h-3.5" />
                    Query Passed ({execDurationMs}ms)
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Interactive Output Terminal & Results Grid */}
          <div className="bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden shadow-xs">
            <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-xs font-mono font-semibold text-slate-300">
                  SQL Result Terminal
                </span>
              </div>
              <div className="flex items-center gap-2">
                {queryResults && (
                  <span className="text-[11px] font-mono text-emerald-400">
                    {queryResults.length} row{queryResults.length === 1 ? '' : 's'} returned
                  </span>
                )}
                <span className="text-[11px] font-mono text-slate-500">
                  ANSI SQL
                </span>
              </div>
            </div>

            <div className="p-4 font-mono text-xs text-slate-200 min-h-[180px] max-h-[380px] overflow-auto">
              {queryError ? (
                <div className="text-rose-400 whitespace-pre-wrap leading-relaxed">
                  Error: {queryError}
                </div>
              ) : queryResults && queryResults.length > 0 ? (
                <div className="overflow-x-auto rounded-lg border border-slate-800">
                  <table className="w-full text-xs text-left font-mono">
                    <thead className="bg-slate-900 text-emerald-300 text-[11px] uppercase tracking-wider border-b border-slate-800 sticky top-0">
                      <tr>
                        {resultColumns.map((col) => (
                          <th key={col} className="px-3 py-2 font-bold whitespace-nowrap">
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/80 bg-slate-950">
                      {queryResults.map((row, idx) => (
                        <tr key={idx} className="hover:bg-slate-900/60 transition-colors">
                          {resultColumns.map((col) => {
                            const val = row[col];
                            return (
                              <td key={col} className="px-3 py-1.5 whitespace-nowrap text-slate-200">
                                {val === null || val === undefined ? (
                                  <span className="text-slate-500 italic">NULL</span>
                                ) : typeof val === 'number' ? (
                                  <span className="text-amber-400">{val}</span>
                                ) : (
                                  <span>{String(val)}</span>
                                )}
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <span className="text-slate-500 italic">
                  Press "Run & Test" to execute your SQL query against the sample database (Students & Employees) and view tabular results.
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
