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
  FileCode2,
  AlertCircle,
  Columns,
  Code2,
  MonitorPlay,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import {
  CSS_CODING_PRACTICE_QUESTIONS,
  CSS_SAMPLE_HTML,
  CssCodingQuestion,
} from '../data/cssCodingPracticeData';
import { notifyCodingSolvedUpdated } from '../utils/codingStats';

export const CssCodingPractice: React.FC = () => {
  // Solved state persisted in localStorage
  const [solvedCssIds, setSolvedCssIds] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem('prepmate_solved_css_ids');
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch {
      return new Set();
    }
  });

  const [selectedCssId, setSelectedCssId] = useState<string>(
    CSS_CODING_PRACTICE_QUESTIONS[0].id
  );
  const [userCssCode, setUserCssCode] = useState<string>(
    CSS_CODING_PRACTICE_QUESTIONS[0].starterCode
  );
  const [viewMode, setViewMode] = useState<'split' | 'code' | 'preview'>('split');
  const [showSolution, setShowSolution] = useState<boolean>(false);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [copiedCode, setCopiedCode] = useState<boolean>(false);
  const [copiedHtml, setCopiedHtml] = useState<boolean>(false);
  const [showSampleHtml, setShowSampleHtml] = useState<boolean>(false);
  const [validationResult, setValidationResult] = useState<{
    valid: boolean;
    matchedRules: string[];
    missingRules: string[];
    message: string;
  } | null>(null);

  const previewIframeRef = useRef<HTMLIFrameElement>(null);

  // Active question
  const activeQuestion: CssCodingQuestion = useMemo(() => {
    return (
      CSS_CODING_PRACTICE_QUESTIONS.find((q) => q.id === selectedCssId) ||
      CSS_CODING_PRACTICE_QUESTIONS[0]
    );
  }, [selectedCssId]);

  // Navigation indices
  const currentIndex = CSS_CODING_PRACTICE_QUESTIONS.findIndex(
    (q) => q.id === activeQuestion.id
  );
  const prevQuestion =
    currentIndex > 0 ? CSS_CODING_PRACTICE_QUESTIONS[currentIndex - 1] : null;
  const nextQuestion =
    currentIndex >= 0 && currentIndex < CSS_CODING_PRACTICE_QUESTIONS.length - 1
      ? CSS_CODING_PRACTICE_QUESTIONS[currentIndex + 1]
      : null;

  const autoAdvanceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const scheduleAutoAdvance = (delayMs = 1100) => {
    if (!nextQuestion) return;
    const targetId = nextQuestion.id;
    if (autoAdvanceTimerRef.current) {
      clearTimeout(autoAdvanceTimerRef.current);
    }
    autoAdvanceTimerRef.current = setTimeout(() => {
      setSelectedCssId(targetId);
    }, delayMs);
  };

  // Sync starter code when active question changes
  useEffect(() => {
    setUserCssCode(activeQuestion.starterCode);
    setValidationResult(null);
    setShowSolution(false);
    setShowHint(false);
    return () => {
      if (autoAdvanceTimerRef.current) {
        clearTimeout(autoAdvanceTimerRef.current);
        autoAdvanceTimerRef.current = null;
      }
    };
  }, [activeQuestion.id]);

  // Update live preview iframe content
  useEffect(() => {
    if (previewIframeRef.current) {
      const doc = previewIframeRef.current.contentDocument;
      if (doc) {
        doc.open();
        doc.write(`
          <!DOCTYPE html>
          <html>
          <head>
            <meta charset="utf-8" />
            <title>CSS Preview</title>
            <style>
              /* Base resets for preview sandbox */
              body {
                margin: 0;
                padding: 24px;
                font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                color: #1e293b;
                background-color: #ffffff;
                transition: background-color 0.2s, color 0.2s;
              }
              h1, h2, h3 { margin-top: 0; }
              button {
                padding: 10px 20px;
                font-size: 14px;
                font-weight: 600;
                border-radius: 6px;
                border: 1px solid #cbd5e1;
                background-color: #f8fafc;
                color: #0f172a;
                cursor: pointer;
              }
              .box, .card, .container, .parent {
                padding: 16px;
                border: 1px dashed #cbd5e1;
                border-radius: 8px;
                margin-top: 12px;
              }
              .badge {
                display: inline-block;
                padding: 4px 8px;
                background-color: #e2e8f0;
                border-radius: 4px;
                font-size: 12px;
              }
              /* User Code Injected Below */
              ${userCssCode}
            </style>
          </head>
          <body>
            <h1>Welcome to CSS</h1>
            <p>This is a paragraph.</p>
            <button>Click Me</button>
            <div class="box">
              <span class="badge">Sample Element</span>
              <p style="margin: 8px 0 0 0; font-size: 13px; color: #64748b;">Interactive DOM Sandbox for testing styles</p>
            </div>
          </body>
          </html>
        `);
        doc.close();
      }
    }
  }, [userCssCode, viewMode]);

  // Run and validate CSS
  const handleRunValidation = () => {
    const code = userCssCode.toLowerCase();
    const matchedRules: string[] = [];
    const missingRules: string[] = [];

    activeQuestion.expectedRules.forEach((rule) => {
      const normalizedRule = rule.toLowerCase();
      if (code.includes(normalizedRule)) {
        matchedRules.push(rule);
      } else {
        missingRules.push(rule);
      }
    });

    const isValid = missingRules.length === 0;

    setValidationResult({
      valid: isValid,
      matchedRules,
      missingRules,
      message: isValid
        ? nextQuestion
          ? `All CSS rule requirements met! Moving to Question #${nextQuestion.number}...`
          : 'All CSS rule requirements met! Live styles successfully rendered.'
        : `Missing expected styling rules: ${missingRules.join(', ')}`,
    });

    if (isValid) {
      setSolvedCssIds((prev) => {
        const next = new Set(prev);
        next.add(activeQuestion.id);
        try {
          localStorage.setItem(
            'prepmate_solved_css_ids',
            JSON.stringify(Array.from(next))
          );
          notifyCodingSolvedUpdated();
        } catch {}
        return next;
      });

      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
      scheduleAutoAdvance(1100);
    }
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(userCssCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleCopySampleHtml = () => {
    navigator.clipboard.writeText(CSS_SAMPLE_HTML);
    setCopiedHtml(true);
    setTimeout(() => setCopiedHtml(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Main Two-Column Layout: One side Description, One side Code */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* ========================================================================= */}
        {/* LEFT COLUMN: Problem Description & Details (5 Cols) */}
        {/* ========================================================================= */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-5 min-h-[560px] transition-colors">
            {/* Header badges */}
            <div className="flex items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-2.5 py-1 rounded-md font-mono text-xs font-bold bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300">
                  Question #{activeQuestion.number} of {CSS_CODING_PRACTICE_QUESTIONS.length}
                </span>
                <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  {activeQuestion.category}
                </span>
                <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                  {activeQuestion.level}
                </span>
              </div>
            </div>

            {/* Question Title */}
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
              {activeQuestion.number}. {activeQuestion.title}
            </h2>

            {/* Problem Description */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                Description
              </h4>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-medium bg-slate-50 dark:bg-slate-800/50 p-3.5 rounded-xl border border-slate-100 dark:border-slate-800">
                {activeQuestion.description}
              </p>
            </div>

            {/* Expected Rules to Implement */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                Expected Styling Properties / Keywords
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {activeQuestion.expectedRules.map((rule, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 rounded-md font-mono text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 border border-slate-200 dark:border-slate-700"
                  >
                    {rule}
                  </span>
                ))}
              </div>
            </div>

            {/* Hints Section */}
            <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <button
                onClick={() => setShowHint(!showHint)}
                className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-amber-500/10 hover:bg-amber-500/15 text-amber-700 dark:text-amber-400 text-xs font-bold transition-all cursor-pointer"
              >
                <div className="flex items-center gap-1.5">
                  <Lightbulb className="w-4 h-4 fill-current" />
                  <span>{showHint ? 'Hide Hint' : 'Need a Hint?'}</span>
                </div>
                {showHint ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              </button>

              {showHint && activeQuestion.hints && (
                <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/50 space-y-1.5 animate-in fade-in duration-150">
                  {activeQuestion.hints.map((hint, idx) => (
                    <p
                      key={idx}
                      className="text-xs text-amber-800 dark:text-amber-300 flex items-start gap-1.5 leading-relaxed"
                    >
                      <span>•</span>
                      <span>{hint}</span>
                    </p>
                  ))}
                </div>
              )}
            </div>

            {/* Sample HTML Practice Template Toggle */}
            <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <button
                onClick={() => setShowSampleHtml(!showSampleHtml)}
                className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold transition-all cursor-pointer"
              >
                <div className="flex items-center gap-1.5">
                  <FileCode2 className="w-4 h-4" />
                  <span>{showSampleHtml ? 'Hide Sample HTML' : 'View Sample HTML (index.html)'}</span>
                </div>
                {showSampleHtml ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              </button>

              {showSampleHtml && (
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between text-xs text-slate-400 border-b border-slate-800 pb-1.5">
                    <span className="font-mono text-[11px]">index.html</span>
                    <button
                      onClick={handleCopySampleHtml}
                      className="text-slate-400 hover:text-white flex items-center gap-1 text-[11px] cursor-pointer"
                    >
                      {copiedHtml ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedHtml ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                  <pre className="text-xs text-slate-300 font-mono leading-relaxed whitespace-pre overflow-x-auto">
                    {CSS_SAMPLE_HTML}
                  </pre>
                </div>
              )}
            </div>

            {/* Navigation Buttons: Previous / Next */}
            <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
              <button
                onClick={() => prevQuestion && setSelectedCssId(prevQuestion.id)}
                disabled={!prevQuestion}
                className="px-3.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer flex items-center gap-1"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>

              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Question {currentIndex + 1} of {CSS_CODING_PRACTICE_QUESTIONS.length}
              </span>

              <button
                onClick={() => nextQuestion && setSelectedCssId(nextQuestion.id)}
                disabled={!nextQuestion}
                className="px-3.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer flex items-center gap-1"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* RIGHT COLUMN: Code Editor, Studio & Live Preview (7 Cols) */}
        {/* ========================================================================= */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-slate-950 rounded-2xl border border-slate-800 shadow-xl overflow-hidden flex flex-col">
            {/* Editor & Studio Toolbar */}
            <div className="flex flex-wrap items-center justify-between px-4 py-3 bg-slate-900/90 border-b border-slate-800 gap-2">
              <div className="flex items-center gap-2">
                <FileCode2 className="w-4 h-4 text-blue-400" />
                <span className="text-xs font-mono font-bold text-slate-200">
                  style.css
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-900/50 text-blue-300 border border-blue-700/50">
                  CSS3 Standard
                </span>
              </div>

              {/* View Mode Switcher */}
              <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800">
                <button
                  onClick={() => setViewMode('split')}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer ${
                    viewMode === 'split'
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-400 hover:text-white'
                  }`}
                  title="Split view (Editor + Live Preview)"
                >
                  <Columns className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Split</span>
                </button>
                <button
                  onClick={() => setViewMode('code')}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer ${
                    viewMode === 'code'
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-400 hover:text-white'
                  }`}
                  title="Code editor only"
                >
                  <Code2 className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Editor</span>
                </button>
                <button
                  onClick={() => setViewMode('preview')}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer ${
                    viewMode === 'preview'
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-400 hover:text-white'
                  }`}
                  title="Live Preview only"
                >
                  <MonitorPlay className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Preview</span>
                </button>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setUserCssCode(activeQuestion.starterCode)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors cursor-pointer"
                  title="Reset to starter code"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  onClick={handleCopyCode}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors cursor-pointer"
                  title="Copy CSS code"
                >
                  {copiedCode ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
                <button
                  onClick={() => setShowSolution(!showSolution)}
                  className="px-2.5 py-1 rounded-lg text-xs font-bold text-indigo-300 hover:text-white bg-indigo-950/60 hover:bg-indigo-900 border border-indigo-800/60 transition-colors cursor-pointer flex items-center gap-1"
                >
                  <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                  <span>{showSolution ? 'Hide Solution' : 'Solution'}</span>
                </button>
                <button
                  onClick={handleRunValidation}
                  className="px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all shadow-md hover:shadow-blue-500/25 cursor-pointer flex items-center gap-1.5"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Run & Validate</span>
                </button>
              </div>
            </div>

            {/* Split / Editor / Preview Panels */}
            <div
              className={`grid ${
                viewMode === 'split'
                  ? 'grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-800'
                  : 'grid-cols-1'
              }`}
            >
              {/* Code Editor Area */}
              {(viewMode === 'split' || viewMode === 'code') && (
                <div className="flex flex-col h-[520px] lg:h-[560px] bg-slate-950">
                  <div className="px-3 py-1.5 bg-slate-900/40 text-[11px] font-mono text-slate-400 border-b border-slate-900 flex justify-between items-center">
                    <span>CSS Editor</span>
                    <span>UTF-8</span>
                  </div>
                  <textarea
                    value={userCssCode}
                    onChange={(e) => setUserCssCode(e.target.value)}
                    placeholder="Write your CSS rules here..."
                    spellCheck={false}
                    className="flex-1 w-full p-4 bg-slate-950 text-slate-100 font-mono text-xs leading-relaxed resize-none outline-hidden overflow-y-auto selection:bg-blue-500/30"
                  />
                </div>
              )}

              {/* Live Render Preview Area */}
              {(viewMode === 'split' || viewMode === 'preview') && (
                <div className="flex flex-col h-[520px] lg:h-[560px] bg-white dark:bg-slate-900">
                  <div className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 text-[11px] font-mono text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
                    <span className="flex items-center gap-1.5">
                      <MonitorPlay className="w-3 h-3 text-blue-500" />
                      Live Render Preview
                    </span>
                    <span className="text-[10px] text-slate-400">Sandbox DOM</span>
                  </div>
                  <iframe
                    ref={previewIframeRef}
                    title="Live CSS Preview"
                    sandbox="allow-same-origin allow-scripts"
                    className="w-full flex-1 border-0 bg-white"
                  />
                </div>
              )}
            </div>

            {/* Validation Feedback Banner */}
            {validationResult && (
              <div
                className={`p-4 border-t text-xs font-medium flex items-start gap-3 transition-colors ${
                  validationResult.valid
                    ? 'bg-emerald-950/60 border-emerald-800/80 text-emerald-300'
                    : 'bg-rose-950/60 border-rose-800/80 text-rose-300'
                }`}
              >
                {validationResult.valid ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                )}
                <div className="space-y-1">
                  <div className="font-bold">
                    {validationResult.valid
                      ? '✓ Success: All CSS Requirements Met'
                      : '✗ Validation Incomplete'}
                  </div>
                  <p className="text-slate-300">{validationResult.message}</p>
                </div>
              </div>
            )}

            {/* Revealed Reference Solution */}
            {showSolution && (
              <div className="p-4 bg-slate-900/90 border-t border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-400 border-b border-slate-800 pb-2">
                  <span className="font-mono text-emerald-400 font-bold flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-emerald-400" /> Reference Solution (style.css)
                  </span>
                  <button
                    onClick={() => setUserCssCode(activeQuestion.solutionCode)}
                    className="px-2.5 py-1 rounded-md bg-blue-600 hover:bg-blue-500 text-white text-[11px] font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    <span>Apply Solution to Editor</span>
                  </button>
                </div>
                <pre className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-emerald-300 font-mono text-xs leading-relaxed whitespace-pre overflow-x-auto">
                  {activeQuestion.solutionCode}
                </pre>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
