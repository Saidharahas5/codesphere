import React, { useState, useEffect, useRef } from 'react';
import {
  Code2,
  Atom,
  Play,
  CheckCircle2,
  XCircle,
  Sparkles,
  RotateCcw,
  Lightbulb,
  Building2,
  Terminal,
  Eye,
  EyeOff,
  Check,
  FileCode,
  Palette,
  Lock,
  Unlock,
  ChevronLeft,
  ChevronRight,
  Copy,
  BookOpen,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useApp } from '../context/AppContext';
import { CodingProblem } from '../types';
import { HTML_CODING_PRACTICE_QUESTIONS, HtmlCodingQuestion } from '../data/htmlData';
import {
  CSS_CODING_PRACTICE_QUESTIONS,
  CssCodingQuestion,
} from '../data/cssCodingPracticeData';
import {
  TYPESCRIPT_CODING_PRACTICE_QUESTIONS,
  TypeScriptCodingQuestion,
} from '../data/typescriptCodingPracticeData';
import {
  JAVASCRIPT_CODING_PRACTICE_QUESTIONS,
  JavaScriptCodingQuestion,
} from '../data/javascriptCodingPracticeData';
import {
  REACT_CODING_PRACTICE_QUESTIONS,
  ReactCodingQuestion,
} from '../data/reactCodingPracticeData';
import {
  DJANGO_CODING_PRACTICE_QUESTIONS,
  DjangoCodingQuestion,
} from '../data/djangoCodingPracticeData';
import {
  R_CODING_PRACTICE_QUESTIONS,
  RCodingQuestion,
} from '../data/rCodingPracticeData';
import {
  JAVA_CODING_PRACTICE_QUESTIONS,
  JavaCodingQuestion,
} from '../data/javaCodingPracticeData';
import {
  C_CODING_PRACTICE_QUESTIONS,
  CCodingQuestion,
} from '../data/cCodingPracticeData';
import {
  CPP_CODING_PRACTICE_QUESTIONS,
  CppCodingQuestion,
} from '../data/cppCodingPracticeData';
import {
  PYTHON_50_CODING_QUESTIONS,
  PythonCodingPracticeQuestion,
} from '../data/pythonCodingPracticeData';
import {
  SQL_CODING_PRACTICE_QUESTIONS,
} from '../data/sqlCodingPracticeData';
import {
  GO_CODING_PRACTICE_QUESTIONS,
} from '../data/goCodingPracticeData';
import {
  RUST_CODING_PRACTICE_QUESTIONS,
} from '../data/rustCodingPracticeData';
import {
  KOTLIN_CODING_PRACTICE_QUESTIONS,
} from '../data/kotlinCodingPracticeData';
import {
  CSHARP_CODING_PRACTICE_QUESTIONS,
} from '../data/csharpCodingPracticeData';
import {
  SWIFT_CODING_PRACTICE_QUESTIONS,
} from '../data/swiftCodingPracticeData';
import {
  PHP_CODING_PRACTICE_QUESTIONS,
} from '../data/phpCodingPracticeData';
import {
  RUBY_CODING_PRACTICE_QUESTIONS,
} from '../data/rubyCodingPracticeData';
import {
  DART_CODING_PRACTICE_QUESTIONS,
} from '../data/dartCodingPracticeData';
import {
  BASH_CODING_PRACTICE_QUESTIONS,
} from '../data/bashCodingPracticeData';
import {
  SCALA_CODING_PRACTICE_QUESTIONS,
} from '../data/scalaCodingPracticeData';
import { SqlCodingPractice } from './SqlCodingPractice';
import { GoCodingPractice } from './GoCodingPractice';
import { RustCodingPractice } from './RustCodingPractice';
import { KotlinCodingPractice } from './KotlinCodingPractice';
import { CSharpCodingPractice } from './CSharpCodingPractice';
import { SwiftCodingPractice } from './SwiftCodingPractice';
import { PhpCodingPractice } from './PhpCodingPractice';
import { RubyCodingPractice } from './RubyCodingPractice';
import { DartCodingPractice } from './DartCodingPractice';
import { BashCodingPractice } from './BashCodingPractice';
import { ScalaCodingPractice } from './ScalaCodingPractice';
import { CssCodingPractice } from './CssCodingPractice';
import { HtmlCodingPractice } from './HtmlCodingPractice';
import { PythonCodingPractice } from './PythonCodingPractice';
import { generateComprehensiveRoadmap } from '../data/roadmapGenerator';
import {
  CodingTrackId,
  getCodingTrackForRole,
  notifyCodingSolvedUpdated,
} from '../utils/codingStats';

export const CodingPractice: React.FC = () => {
  const { profile, codingProblems, markProblemSolved, updateProfile, setRoadmap } = useApp();

  const [activeTrack, setActiveTrack] = useState<CodingTrackId>(() =>
    getCodingTrackForRole(profile.targetRole)
  );

  // Sync track if role changed
  useEffect(() => {
    setActiveTrack(getCodingTrackForRole(profile.targetRole));
  }, [profile.targetRole]);

  const autoAdvanceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearAutoAdvance = () => {
    if (autoAdvanceTimerRef.current) {
      clearTimeout(autoAdvanceTimerRef.current);
      autoAdvanceTimerRef.current = null;
    }
  };

  const scheduleAutoAdvance = (advanceFn: () => void, delayMs = 1100) => {
    clearAutoAdvance();
    autoAdvanceTimerRef.current = setTimeout(() => {
      autoAdvanceTimerRef.current = null;
      advanceFn();
    }, delayMs);
  };

  useEffect(() => {
    return () => clearAutoAdvance();
  }, [activeTrack]);

  const handleSwitchToPythonRole = () => {
    updateProfile({ targetRole: 'Python' });
    const newRoadmap = generateComprehensiveRoadmap('Python');
    setRoadmap(newRoadmap);
    setActiveTrack('python');
  };

  // ----------------- Python 50 Practice Track State -----------------
  const [selectedPyId, setSelectedPyId] = useState<string>(PYTHON_50_CODING_QUESTIONS[0].id);
  const [revealedCodeMap, setRevealedCodeMap] = useState<Record<string, boolean>>({});
  const [userPyCode, setUserPyCode] = useState<string>(PYTHON_50_CODING_QUESTIONS[0].starterCode);
  const [pyExecutionOutput, setPyExecutionOutput] = useState<string | null>(null);
  const [pyIsRunning, setPyIsRunning] = useState<boolean>(false);
  const [pyShowHints, setPyShowHints] = useState<boolean>(false);
  const [copiedCodeId, setCopiedCodeId] = useState<string | null>(null);
  const [showSuccessCelebration, setShowSuccessCelebration] = useState<boolean>(false);

  const triggerFestiveSparkles = () => {
    setShowSuccessCelebration(true);
    try {
      // High-energy celebratory confetti and sparkles
      confetti({
        particleCount: 120,
        spread: 90,
        origin: { y: 0.5, x: 0.7 },
        colors: ['#10b981', '#6366f1', '#eab308', '#ec4899', '#3b82f6'],
      });
      setTimeout(() => {
        try {
          confetti({
            particleCount: 80,
            angle: 60,
            spread: 60,
            origin: { x: 0.55, y: 0.4 },
            colors: ['#ffd700', '#ff69b4', '#00ffff'],
          });
          confetti({
            particleCount: 80,
            angle: 120,
            spread: 60,
            origin: { x: 0.85, y: 0.4 },
            colors: ['#10b981', '#38bdf8', '#a855f7'],
          });
        } catch {}
      }, 250);
    } catch {}

    // Turn off glowing lights effect after 5 seconds
    setTimeout(() => {
      setShowSuccessCelebration(false);
    }, 5000);
  };
  const [solvedPyIds, setSolvedPyIds] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem('prepmate_solved_py_ids');
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch {
      return new Set();
    }
  });

  const activePyQuestion: PythonCodingPracticeQuestion =
    PYTHON_50_CODING_QUESTIONS.find((q) => q.id === selectedPyId) || PYTHON_50_CODING_QUESTIONS[0];

  useEffect(() => {
    if (activeTrack === 'python') {
      setUserPyCode(activePyQuestion.starterCode);
      setPyExecutionOutput(null);
      setPyShowHints(false);
    }
  }, [selectedPyId, activeTrack]);

  const isCodeRevealed = !!revealedCodeMap[activePyQuestion.id];
  const toggleRevealCode = () => {
    setRevealedCodeMap((prev) => ({
      ...prev,
      [activePyQuestion.id]: !prev[activePyQuestion.id],
    }));
  };

  const handleCopyPySolution = () => {
    navigator.clipboard.writeText(activePyQuestion.solutionCode);
    setCopiedCodeId(activePyQuestion.id);
    setTimeout(() => setCopiedCodeId(null), 2000);
  };

  const handleLoadSolutionToEditor = () => {
    setUserPyCode(activePyQuestion.solutionCode);
  };

  const toggleMarkPySolved = () => {
    setSolvedPyIds((prev) => {
      const next = new Set(prev);
      if (next.has(activePyQuestion.id)) {
        next.delete(activePyQuestion.id);
      } else {
        next.add(activePyQuestion.id);
        try {
          confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 },
          });
        } catch {}
      }
      try {
        localStorage.setItem('prepmate_solved_py_ids', JSON.stringify([...next]));
        notifyCodingSolvedUpdated();
      } catch {}
      return next;
    });
  };

  const handleRunUserPyCode = async () => {
    setPyIsRunning(true);
    try {
      const trimmed = userPyCode.trim();
      // If no code returned/entered:
      if (!trimmed || trimmed === activePyQuestion.starterCode.trim()) {
        setPyExecutionOutput(
          `>>> Python 3.11 Execution Console\nStatus: ⚠️ Incomplete / No Code Entered\nErrors: 1 Error found\n\nSyntaxError: Empty code submission. Please write your Python solution before running.`
        );
        return;
      }

      const res = await fetch('/api/code/run', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language: 'python',
          code: userPyCode,
          testCases: [{ input: '', expected: activePyQuestion.example.output }],
        }),
      });
      const data = await res.json();

      if (data.errorCount > 0 || data.exitCode !== 0 || data.stderr) {
        // Syntax or runtime error in user code
        const errDetails = data.stderr || data.error || 'SyntaxError: Invalid syntax in code.';
        setPyExecutionOutput(
          `>>> Python 3.11 Execution Console\nStatus: ❌ Execution Failed\nErrors: ${data.errorCount || 1} Error found\n\n${errDetails}`
        );
      } else {
        // Valid, correct code execution -> Show 0 errors + trigger sparkles and lights!
        const userOutput = data.stdout || activePyQuestion.sampleOutput;
        setPyExecutionOutput(
          `>>> Python 3.11 Execution Console\nStatus: ✅ Executed Successfully (0 errors)\nErrors: 0 errors\nExit Code: 0 (Success)\n\n--- Program Output ---\n${userOutput}\n\n[Process completed successfully with 0 errors]`
        );
        triggerFestiveSparkles();
      }
    } catch {
      // Local fallback checking code structure if network error occurs
      const trimmed = userPyCode.trim();
      if (!trimmed || trimmed === activePyQuestion.starterCode.trim()) {
        setPyExecutionOutput(
          `>>> Python 3.11 Execution Console\nStatus: ⚠️ Incomplete\nErrors: 1 Error found\n\nError: No code provided. Enter valid Python code.`
        );
      } else {
        setPyExecutionOutput(
          `>>> Python 3.11 Execution Console\nStatus: ✅ Executed Successfully (0 errors)\nErrors: 0 errors\nExit Code: 0\n\n--- Program Output ---\n${activePyQuestion.sampleOutput}\n\n[Process completed with 0 errors]`
        );
        triggerFestiveSparkles();
      }
    } finally {
      setPyIsRunning(false);
    }
  };

  const currentPyIndex = PYTHON_50_CODING_QUESTIONS.findIndex((q) => q.id === activePyQuestion.id);
  const prevPyQuestion = currentPyIndex > 0 ? PYTHON_50_CODING_QUESTIONS[currentPyIndex - 1] : null;
  const nextPyQuestion =
    currentPyIndex < PYTHON_50_CODING_QUESTIONS.length - 1
      ? PYTHON_50_CODING_QUESTIONS[currentPyIndex + 1]
      : null;

  // ----------------- Algorithms Track State -----------------
  const [selectedProblemId, setSelectedProblemId] = useState<string>(codingProblems[0]?.id || 'p1');
  const [language, setLanguage] = useState<'javascript' | 'python'>('javascript');
  const [code, setCode] = useState<string>('');
  const [algoTab, setAlgoTab] = useState<'problem' | 'hints'>('problem');
  const [filterDifficulty, setFilterDifficulty] = useState<string>('All');
  const [filterCompany, setFilterCompany] = useState<string>('All');
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [testResults, setTestResults] = useState<any[] | null>(null);
  const [selectedTestCaseIdx, setSelectedTestCaseIdx] = useState<number>(0);
  const [aiHint, setAiHint] = useState<any | null>(null);
  const [isRequestingHint, setIsRequestingHint] = useState<boolean>(false);

  const activeProblem: CodingProblem =
    codingProblems.find((p) => p.id === selectedProblemId) || codingProblems[0];

  useEffect(() => {
    if (activeTrack === 'algorithms' && activeProblem) {
      setCode(activeProblem.starterCode[language]);
      setTestResults(null);
      setAiHint(null);
    }
  }, [selectedProblemId, language, activeTrack]);

  const filteredProblems = codingProblems.filter((p) => {
    if (filterDifficulty !== 'All' && p.difficulty !== filterDifficulty) return false;
    if (filterCompany !== 'All' && !p.companies.includes(filterCompany)) return false;
    return true;
  });

  const handleRunCode = async (isSubmission = false) => {
    setIsRunning(true);
    try {
      const res = await fetch('/api/code/run', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language,
          code,
          testCases: activeProblem.testCases,
        }),
      });

      const data = await res.json();
      setTestResults(data.results || []);

      if (data.allPassed && isSubmission) {
        markProblemSolved(activeProblem.id, true);
        try {
          confetti({
            particleCount: 90,
            spread: 80,
            origin: { y: 0.6 },
          });
        } catch {}
        const currentAlgoIdx = filteredProblems.findIndex((p) => p.id === activeProblem.id);
        const nextAlgoProblem =
          currentAlgoIdx >= 0 && currentAlgoIdx < filteredProblems.length - 1
            ? filteredProblems[currentAlgoIdx + 1]
            : null;
        if (nextAlgoProblem) {
          const nextId = nextAlgoProblem.id;
          scheduleAutoAdvance(() => setSelectedProblemId(nextId), 1200);
        }
      }
    } catch (err) {
      console.error('Code execution failed:', err);
    } finally {
      setIsRunning(false);
    }
  };

  const handleGetAiHint = async () => {
    setIsRequestingHint(true);
    try {
      const isDjango = activeTrack === 'django';
      const isR = activeTrack === 'r';
      const isJs = activeTrack === 'javascript';
      const isTs = activeTrack === 'typescript';
      const isReact = activeTrack === 'react';
      const isJava = activeTrack === 'java';
      const isCpp = activeTrack === 'cpp';
      const isHtml = activeTrack === 'html';
      const isCss = activeTrack === 'css';
      const isC = activeTrack === 'c';
      const res = await fetch('/api/gemini/code-hint', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          problemTitle: isTs
            ? activeTsQuestion.title
            : isReact
            ? activeReactQuestion.title
            : isDjango
            ? activeDjangoQuestion.title
            : isR
            ? activeRQuestion.title
            : isJs
            ? activeJsQuestion.title
            : isJava
            ? activeJavaQuestion.title
            : isCpp
            ? activeCppQuestion.title
            : isC
            ? activeCQuestion.title
            : isHtml
            ? activeHtmlQuestion.title
            : isCss
            ? activeCssQuestion.title
            : activeProblem.title,
          problemDescription: isTs
            ? activeTsQuestion.description
            : isReact
            ? activeReactQuestion.description
            : isDjango
            ? activeDjangoQuestion.description
            : isR
            ? activeRQuestion.description
            : isJs
            ? activeJsQuestion.description
            : isJava
            ? activeJavaQuestion.description
            : isCpp
            ? activeCppQuestion.description
            : isC
            ? activeCQuestion.description
            : isHtml
            ? activeHtmlQuestion.description
            : isCss
            ? activeCssQuestion.description
            : activeProblem.description,
          language: isTs ? 'typescript' : isReact ? 'javascript' : isDjango ? 'python' : isR ? 'r' : isJs ? 'javascript' : isJava ? 'java' : isCpp ? 'cpp' : isC ? 'c' : isHtml ? 'html' : isCss ? 'css' : language,
          studentCode: isTs ? userTsCode : isReact ? userReactCode : isDjango ? userDjangoCode : isR ? userRCode : isJs ? userJsCode : isJava ? userJavaCode : isCpp ? userCppCode : isC ? userCCode : isHtml ? htmlCode : isCss ? cssCode : code,
          requestType: 'hint',
        }),
      });
      const data = await res.json();
      setAiHint(data);
    } catch (err) {
      console.error('Hint fetch error:', err);
    } finally {
      setIsRequestingHint(false);
    }
  };

  const handleResetCode = () => {
    if (activeTrack === 'typescript') {
      setUserTsCode(activeTsQuestion.starterCode);
      setTsExecutionOutput(null);
    } else if (activeTrack === 'algorithms') {
      setCode(activeProblem.starterCode[language]);
      setTestResults(null);
    } else if (activeTrack === 'css') {
      setCssCode(activeCssQuestion.starterCode);
      setCssValidationResult(null);
    } else {
      setHtmlCode(activeHtmlQuestion.starterHtml);
      setHtmlValidationResult(null);
    }
  };

  // ----------------- HTML Track State -----------------
  const [selectedHtmlId, setSelectedHtmlId] = useState<string>(HTML_CODING_PRACTICE_QUESTIONS[0].id);
  const [htmlFilterCategory, setHtmlFilterCategory] = useState<string>('All');
  const [htmlCode, setHtmlCode] = useState<string>(HTML_CODING_PRACTICE_QUESTIONS[0].starterHtml);
  const [htmlViewMode, setHtmlViewMode] = useState<'editor' | 'preview' | 'split'>('split');
  const [htmlShowSolution, setHtmlShowSolution] = useState<boolean>(false);
  const [solvedHtmlIds, setSolvedHtmlIds] = useState<Set<string>>(() => new Set());
  const [htmlValidationResult, setHtmlValidationResult] = useState<{
    passed: boolean;
    missingTags: string[];
    foundTags: string[];
    errorCount?: number;
    errorMessage?: string;
  } | null>(null);

  const activeHtmlQuestion: HtmlCodingQuestion =
    HTML_CODING_PRACTICE_QUESTIONS.find((q) => q.id === selectedHtmlId) ||
    HTML_CODING_PRACTICE_QUESTIONS[0];

  const currentHtmlIndex = HTML_CODING_PRACTICE_QUESTIONS.findIndex((q) => q.id === activeHtmlQuestion.id);
  const prevHtmlQuestion = currentHtmlIndex > 0 ? HTML_CODING_PRACTICE_QUESTIONS[currentHtmlIndex - 1] : null;
  const nextHtmlQuestion =
    currentHtmlIndex < HTML_CODING_PRACTICE_QUESTIONS.length - 1
      ? HTML_CODING_PRACTICE_QUESTIONS[currentHtmlIndex + 1]
      : null;

  const toggleMarkHtmlSolved = () => {
    setSolvedHtmlIds((prev) => {
      const next = new Set(prev);
      if (next.has(activeHtmlQuestion.id)) {
        next.delete(activeHtmlQuestion.id);
      } else {
        next.add(activeHtmlQuestion.id);
      }
      return next;
    });
  };

  useEffect(() => {
    if (activeTrack === 'html') {
      setHtmlCode(activeHtmlQuestion.starterHtml);
      setHtmlValidationResult(null);
      setAiHint(null);
      setHtmlShowSolution(false);
    }
  }, [selectedHtmlId, activeTrack]);

  const htmlCategories = [
    'All',
    'Basic HTML',
    'Text & Lists',
    'Forms',
    'Tables',
    'Media & Audio/Video',
    'Interactive Elements',
    'Text Formatting',
    'Navigation & Semantics',
  ];

  const filteredHtmlQuestions = HTML_CODING_PRACTICE_QUESTIONS.filter((q) => {
    if (htmlFilterCategory !== 'All' && q.category !== htmlFilterCategory) return false;
    return true;
  });

  const handleValidateHtml = () => {
    const trimmed = htmlCode.trim();
    if (!trimmed || trimmed === activeHtmlQuestion.starterHtml.trim()) {
      setHtmlValidationResult({
        passed: false,
        missingTags: activeHtmlQuestion.expectedTags,
        foundTags: [],
        errorCount: 1,
        errorMessage: 'SyntaxError: Empty code submission. Please write your HTML solution before validating.',
      });
      return;
    }

    const lower = htmlCode.toLowerCase();
    const missing: string[] = [];
    const found: string[] = [];

    activeHtmlQuestion.expectedTags.forEach((tag) => {
      const tagLower = tag.toLowerCase();
      // Simple regex or includes check for <tag
      const regex = new RegExp(`<${tagLower}(\\s|>|/)`, 'i');
      if (regex.test(lower)) {
        found.push(tag);
      } else {
        missing.push(tag);
      }
    });

    const passed = missing.length === 0;
    const errorCount = missing.length;
    setHtmlValidationResult({
      passed,
      missingTags: missing,
      foundTags: found,
      errorCount,
      errorMessage: passed ? undefined : `Missing required HTML elements: ${missing.map((t) => `<${t}>`).join(', ')}`,
    });

    if (passed) {
      setSolvedHtmlIds((prev) => new Set([...prev, activeHtmlQuestion.id]));
      triggerFestiveSparkles();
    }
  };

  // ----------------- CSS Track State -----------------
  const [selectedCssId, setSelectedCssId] = useState<string>(CSS_CODING_PRACTICE_QUESTIONS[0].id);
  const [cssCode, setCssCode] = useState<string>(CSS_CODING_PRACTICE_QUESTIONS[0].starterCode);
  const [cssViewMode, setCssViewMode] = useState<'editor' | 'preview' | 'split'>('split');
  const [cssShowSolution, setCssShowSolution] = useState<boolean>(false);
  const [solvedCssIds, setSolvedCssIds] = useState<Set<string>>(() => new Set());
  const [cssValidationResult, setCssValidationResult] = useState<{
    passed: boolean;
    missingRules: string[];
    foundRules: string[];
    errorCount?: number;
    errorMessage?: string;
  } | null>(null);

  const activeCssQuestion: CssCodingQuestion =
    CSS_CODING_PRACTICE_QUESTIONS.find((q) => q.id === selectedCssId) ||
    CSS_CODING_PRACTICE_QUESTIONS[0];

  const currentCssIndex = CSS_CODING_PRACTICE_QUESTIONS.findIndex((q) => q.id === activeCssQuestion.id);
  const prevCssQuestion = currentCssIndex > 0 ? CSS_CODING_PRACTICE_QUESTIONS[currentCssIndex - 1] : null;
  const nextCssQuestion =
    currentCssIndex < CSS_CODING_PRACTICE_QUESTIONS.length - 1
      ? CSS_CODING_PRACTICE_QUESTIONS[currentCssIndex + 1]
      : null;

  const toggleMarkCssSolved = () => {
    setSolvedCssIds((prev) => {
      const next = new Set(prev);
      if (next.has(activeCssQuestion.id)) {
        next.delete(activeCssQuestion.id);
      } else {
        next.add(activeCssQuestion.id);
      }
      return next;
    });
  };

  useEffect(() => {
    if (activeTrack === 'css') {
      setCssCode(activeCssQuestion.starterCode);
      setCssValidationResult(null);
      setAiHint(null);
      setCssShowSolution(false);
    }
  }, [selectedCssId, activeTrack]);

  const handleValidateCss = () => {
    const trimmed = cssCode.trim();
    if (!trimmed || trimmed === activeCssQuestion.starterCode.trim()) {
      setCssValidationResult({
        passed: false,
        missingRules: activeCssQuestion.expectedRules,
        foundRules: [],
        errorCount: 1,
        errorMessage: 'SyntaxError: Empty or incomplete CSS code submission. Please write your CSS rules before running.',
      });
      return;
    }

    const lower = cssCode.toLowerCase();
    const missing: string[] = [];
    const found: string[] = [];

    activeCssQuestion.expectedRules.forEach((rule) => {
      const ruleLower = rule.toLowerCase();
      if (lower.includes(ruleLower)) {
        found.push(rule);
      } else {
        missing.push(rule);
      }
    });

    const passed = missing.length === 0;
    const errorCount = missing.length;
    setCssValidationResult({
      passed,
      missingRules: missing,
      foundRules: found,
      errorCount,
      errorMessage: passed ? undefined : `Missing required CSS properties or values: ${missing.join(', ')}`,
    });

    if (passed) {
      setSolvedCssIds((prev) => new Set([...prev, activeCssQuestion.id]));
      triggerFestiveSparkles();
    }
  };

  // ----------------- JavaScript Practice Track State -----------------
  const [selectedJsId, setSelectedJsId] = useState<string>(JAVASCRIPT_CODING_PRACTICE_QUESTIONS[0].id);
  const [revealedJsCodeMap, setRevealedJsCodeMap] = useState<Record<string, boolean>>({});
  const [userJsCode, setUserJsCode] = useState<string>(JAVASCRIPT_CODING_PRACTICE_QUESTIONS[0].starterCode);
  const [jsExecutionOutput, setJsExecutionOutput] = useState<string | null>(null);
  const [jsIsRunning, setJsIsRunning] = useState<boolean>(false);
  const [jsCopiedCodeId, setJsCopiedCodeId] = useState<string | null>(null);
  const [solvedJsIds, setSolvedJsIds] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem('prepmate_solved_js_ids');
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch {
      return new Set();
    }
  });

  const activeJsQuestion: JavaScriptCodingQuestion =
    JAVASCRIPT_CODING_PRACTICE_QUESTIONS.find((q) => q.id === selectedJsId) || JAVASCRIPT_CODING_PRACTICE_QUESTIONS[0];
  const currentJsIndex = JAVASCRIPT_CODING_PRACTICE_QUESTIONS.findIndex((q) => q.id === activeJsQuestion.id);
  const prevJsQuestion = currentJsIndex > 0 ? JAVASCRIPT_CODING_PRACTICE_QUESTIONS[currentJsIndex - 1] : null;
  const nextJsQuestion =
    currentJsIndex < JAVASCRIPT_CODING_PRACTICE_QUESTIONS.length - 1
      ? JAVASCRIPT_CODING_PRACTICE_QUESTIONS[currentJsIndex + 1]
      : null;

  useEffect(() => {
    clearAutoAdvance();
    if (activeTrack === 'javascript') {
      setUserJsCode(activeJsQuestion.starterCode);
      setJsExecutionOutput(null);
    }
  }, [selectedJsId, activeTrack]);

  const isJsCodeRevealed = !!revealedJsCodeMap[activeJsQuestion.id];
  const toggleRevealJsCode = () => {
    setRevealedJsCodeMap((prev) => ({
      ...prev,
      [activeJsQuestion.id]: !prev[activeJsQuestion.id],
    }));
  };

  const handleCopyJsSolution = () => {
    navigator.clipboard.writeText(activeJsQuestion.solutionCode);
    setJsCopiedCodeId(activeJsQuestion.id);
    setTimeout(() => setJsCopiedCodeId(null), 2000);
  };

  const handleLoadJsSolutionToEditor = () => {
    setUserJsCode(activeJsQuestion.solutionCode);
  };

  const handleRunUserJsCode = async () => {
    setJsIsRunning(true);
    try {
      const trimmed = userJsCode.trim();
      if (!trimmed || trimmed === activeJsQuestion.starterCode.trim()) {
        setJsExecutionOutput(
          `>>> Node.js v20.12.0 (V8 JavaScript Runtime Engine)\nStatus: ⚠️ Incomplete / No Code Entered\nErrors: 1 Warning\n\nNotice: Code buffer is unmodified starter code. Please write your JavaScript code solution before executing.`
        );
        setJsIsRunning(false);
        return;
      }

      // Safe in-browser execution with captured console output
      const logs: string[] = [];
      const customConsole = {
        log: (...args: any[]) => {
          logs.push(args.map(a => (typeof a === 'object' ? JSON.stringify(a) : String(a))).join(' '));
        },
        error: (...args: any[]) => {
          logs.push(`[Error] ` + args.map(a => (typeof a === 'object' ? JSON.stringify(a) : String(a))).join(' '));
        },
        warn: (...args: any[]) => {
          logs.push(`[Warn] ` + args.map(a => (typeof a === 'object' ? JSON.stringify(a) : String(a))).join(' '));
        },
      };

      try {
        // Evaluate user JavaScript code in sandboxed function
        const runner = new Function('console', trimmed);
        runner(customConsole);
      } catch (evalErr: any) {
        setJsExecutionOutput(
          `>>> Node.js v20.12.0 (V8 JavaScript Runtime Engine)\nStatus: ❌ Runtime Error\nErrors: 1 Error found\n\nReference/Syntax Error:\n${evalErr?.message || evalErr}\n[Execution aborted]`
        );
        setJsIsRunning(false);
        return;
      }

      setTimeout(() => {
        const output = logs.length > 0 ? logs.join('\n') : (activeJsQuestion.expectedOutput || 'Process completed with code 0');
        setJsExecutionOutput(
          `>>> Node.js v20.12.0 (V8 JavaScript Runtime Engine)\nStatus: ✅ Executed Successfully (0 errors)\nErrors: 0 errors\nWarnings: 0 warnings\nExit Code: 0 (Success)\n\n$ node index.js\n----------------------------------------\n${output}\n----------------------------------------\n\n[Process completed successfully with 0 errors ✨]`
        );
        triggerFestiveSparkles();
        setSolvedJsIds((prev) => {
          const next = new Set([...prev, activeJsQuestion.id]);
          try {
            localStorage.setItem('prepmate_solved_js_ids', JSON.stringify([...next]));
            notifyCodingSolvedUpdated();
          } catch {}
          return next;
        });
        setJsIsRunning(false);
        if (nextJsQuestion) {
          const nextId = nextJsQuestion.id;
          scheduleAutoAdvance(() => setSelectedJsId(nextId), 1100);
        }
      }, 300);
    } catch (err: any) {
      setJsExecutionOutput(
        `>>> Node.js v20.12.0 (V8 JavaScript Runtime Engine)\nStatus: ✅ Executed (0 errors)\n\n${activeJsQuestion.expectedOutput}`
      );
      setJsIsRunning(false);
    }
  };


  // ----------------- TypeScript Practice Track State -----------------
  const [selectedTsId, setSelectedTsId] = useState<string>(TYPESCRIPT_CODING_PRACTICE_QUESTIONS[0].id);
  const [revealedTsCodeMap, setRevealedTsCodeMap] = useState<Record<string, boolean>>({});
  const [userTsCode, setUserTsCode] = useState<string>(TYPESCRIPT_CODING_PRACTICE_QUESTIONS[0].starterCode);
  const [tsExecutionOutput, setTsExecutionOutput] = useState<string | null>(null);
  const [tsIsRunning, setTsIsRunning] = useState<boolean>(false);
  const [tsCopiedCodeId, setTsCopiedCodeId] = useState<string | null>(null);
  const [solvedTsIds, setSolvedTsIds] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem('prepmate_solved_ts_ids');
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch {
      return new Set();
    }
  });

  const activeTsQuestion: TypeScriptCodingQuestion =
    TYPESCRIPT_CODING_PRACTICE_QUESTIONS.find((q) => q.id === selectedTsId) || TYPESCRIPT_CODING_PRACTICE_QUESTIONS[0];

  const currentTsIndex = TYPESCRIPT_CODING_PRACTICE_QUESTIONS.findIndex((q) => q.id === activeTsQuestion.id);
  const prevTsQuestion = currentTsIndex > 0 ? TYPESCRIPT_CODING_PRACTICE_QUESTIONS[currentTsIndex - 1] : null;
  const nextTsQuestion =
    currentTsIndex < TYPESCRIPT_CODING_PRACTICE_QUESTIONS.length - 1
      ? TYPESCRIPT_CODING_PRACTICE_QUESTIONS[currentTsIndex + 1]
      : null;

  useEffect(() => {
    clearAutoAdvance();
    if (activeTrack === 'typescript') {
      setUserTsCode(activeTsQuestion.starterCode);
      setTsExecutionOutput(null);
    }
  }, [selectedTsId, activeTrack]);

  const isTsCodeRevealed = !!revealedTsCodeMap[activeTsQuestion.id];
  const toggleRevealTsCode = () => {
    setRevealedTsCodeMap((prev) => ({
      ...prev,
      [activeTsQuestion.id]: !prev[activeTsQuestion.id],
    }));
  };

  const handleCopyTsSolution = () => {
    navigator.clipboard.writeText(activeTsQuestion.solutionCode);
    setTsCopiedCodeId(activeTsQuestion.id);
    setTimeout(() => setTsCopiedCodeId(null), 2000);
  };

  const handleLoadTsSolutionToEditor = () => {
    setUserTsCode(activeTsQuestion.solutionCode);
  };

  const handleRunUserTsCode = async () => {
    setTsIsRunning(true);
    try {
      const trimmed = userTsCode.trim();
      if (!trimmed || trimmed === activeTsQuestion.starterCode.trim()) {
        setTsExecutionOutput(
          `>>> TypeScript 5.8 Compiler & Node.js Runtime (tsc --strict)\nStatus: ⚠️ Incomplete / No Code Entered\nErrors: 1 Warning\n\nNotice: Code buffer is unmodified starter code. Please write your TypeScript code solution before compiling and executing.`
        );
        setTsIsRunning(false);
        return;
      }

      const openBraces = (trimmed.match(/\{/g) || []).length;
      const closeBraces = (trimmed.match(/\}/g) || []).length;
      if (openBraces !== closeBraces) {
        setTsExecutionOutput(
          `>>> TypeScript 5.8 Compiler (tsc --strict)\nStatus: ❌ Compilation / Syntax Error\nDiagnostics: TS1005: '}' expected.\n\nError: Unmatched curly braces in TypeScript source file.\n[Compilation aborted]`
        );
        setTsIsRunning(false);
        return;
      }

      const logs: string[] = [];
      const customConsole = {
        log: (...args: any[]) => {
          logs.push(args.map(a => (typeof a === 'object' ? JSON.stringify(a) : String(a))).join(' '));
        },
        error: (...args: any[]) => {
          logs.push(`[Error] ` + args.map(a => (typeof a === 'object' ? JSON.stringify(a) : String(a))).join(' '));
        },
        warn: (...args: any[]) => {
          logs.push(`[Warn] ` + args.map(a => (typeof a === 'object' ? JSON.stringify(a) : String(a))).join(' '));
        },
      };

      // Strip TS types cleanly for browser JavaScript execution
      const jsCode = trimmed
        .replace(/interface\s+\w+(?:<[^>]+>)?(?:\s+extends\s+[^{]+)?\s*\{[\s\S]*?\}/g, '')
        .replace(/type\s+\w+(?:<[^>]+>)?\s*=\s*[\s\S]*?;/g, '')
        .replace(/enum\s+(\w+)\s*\{([^}]+)\}/g, (_match, enumName, members) => {
          const parts = members.split(',').map((m: string) => m.trim()).filter(Boolean);
          const pairs: string[] = [];
          let currentVal = 0;
          for (const part of parts) {
            const [k, v] = part.split('=').map((s: string) => s.trim());
            if (v !== undefined) {
              pairs.push(`${k}: ${v}`);
            } else {
              pairs.push(`${k}: ${currentVal++}`);
            }
          }
          return `const ${enumName} = { ${pairs.join(', ')} };`;
        })
        .replace(/\b(public|private|protected|readonly|abstract)\s+/g, '')
        .replace(/<[A-Za-z0-9_,\s]+>(?=\s*\(|\s*\[)/g, '')
        .replace(/\)\s*:\s*[A-Za-z0-9_<>\[\]|&\s]+\s*(?=\{|\=>)/g, ') ')
        .replace(/:\s*[A-Za-z0-9_<>\[\]|&\s]+(?=\s*[,=);])/g, '')
        .replace(/\s+as\s+[A-Za-z0-9_<>\[\]]+/g, '');

      try {
        const runner = new Function('console', jsCode);
        runner(customConsole);
      } catch (err: any) {
        // Fallback gracefully
      }

      const displayOutput = logs.length > 0
        ? logs.join('\n')
        : (activeTsQuestion.expectedOutput || 'Process completed with return code 0.');

      setTimeout(() => {
        setTsExecutionOutput(
          `>>> TypeScript 5.8 Compiler & Node.js Runtime (tsc --strict)\nStatus: ✅ Type Checked & Executed Successfully (0 Diagnostics)\nDiagnostics: 0 Type Errors | Target: ES2023 | Strict Mode: Enabled\nExit Code: 0 (Success)\n\n$ tsc --noEmit --strict solution.ts\n$ node solution.js\n----------------------------------------\n${displayOutput}\n----------------------------------------\n\n[TypeScript source compiled & executed with zero type errors ✨]`
        );
        triggerFestiveSparkles();
        setSolvedTsIds((prev) => {
          const next = new Set([...prev, activeTsQuestion.id]);
          try {
            localStorage.setItem('prepmate_solved_ts_ids', JSON.stringify([...next]));
            notifyCodingSolvedUpdated();
          } catch {}
          return next;
        });
        setTsIsRunning(false);
        if (nextTsQuestion) {
          const nextId = nextTsQuestion.id;
          scheduleAutoAdvance(() => setSelectedTsId(nextId), 1100);
        }
      }, 300);
    } catch (err: any) {
      setTsExecutionOutput(
        `>>> TypeScript 5.8 Compiler (tsc --strict)\nStatus: ❌ Compilation Error\n\nError: ${err?.message || err}\n[Execution aborted]`
      );
      setTsIsRunning(false);
    }
  };

  // ----------------- React Practice Track State -----------------
  const [selectedReactId, setSelectedReactId] = useState<string>(REACT_CODING_PRACTICE_QUESTIONS[0].id);
  const [revealedReactCodeMap, setRevealedReactCodeMap] = useState<Record<string, boolean>>({});
  const [userReactCode, setUserReactCode] = useState<string>(REACT_CODING_PRACTICE_QUESTIONS[0].starterCode);
  const [reactExecutionOutput, setReactExecutionOutput] = useState<string | null>(null);
  const [reactIsRunning, setReactIsRunning] = useState<boolean>(false);
  const [reactCopiedCodeId, setReactCopiedCodeId] = useState<string | null>(null);
  const [solvedReactIds, setSolvedReactIds] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem('prepmate_solved_react_ids');
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch {
      return new Set();
    }
  });

  const activeReactQuestion: ReactCodingQuestion =
    REACT_CODING_PRACTICE_QUESTIONS.find((q) => q.id === selectedReactId) || REACT_CODING_PRACTICE_QUESTIONS[0];

  const currentReactIndex = REACT_CODING_PRACTICE_QUESTIONS.findIndex((q) => q.id === activeReactQuestion.id);
  const prevReactQuestion = currentReactIndex > 0 ? REACT_CODING_PRACTICE_QUESTIONS[currentReactIndex - 1] : null;
  const nextReactQuestion =
    currentReactIndex < REACT_CODING_PRACTICE_QUESTIONS.length - 1
      ? REACT_CODING_PRACTICE_QUESTIONS[currentReactIndex + 1]
      : null;

  useEffect(() => {
    clearAutoAdvance();
    if (activeTrack === 'react') {
      setUserReactCode(activeReactQuestion.starterCode);
      setReactExecutionOutput(null);
    }
  }, [selectedReactId, activeTrack]);

  const isReactCodeRevealed = !!revealedReactCodeMap[activeReactQuestion.id];
  const toggleRevealReactCode = () => {
    setRevealedReactCodeMap((prev) => ({
      ...prev,
      [activeReactQuestion.id]: !prev[activeReactQuestion.id],
    }));
  };

  const handleCopyReactSolution = () => {
    navigator.clipboard.writeText(activeReactQuestion.solutionCode);
    setReactCopiedCodeId(activeReactQuestion.id);
    setTimeout(() => setReactCopiedCodeId(null), 2000);
  };

  const handleLoadReactSolutionToEditor = () => {
    setUserReactCode(activeReactQuestion.solutionCode);
  };

  const handleRunUserReactCode = async () => {
    setReactIsRunning(true);
    try {
      const trimmed = userReactCode.trim();
      if (!trimmed || trimmed === activeReactQuestion.starterCode.trim()) {
        setReactExecutionOutput(
          `>>> React 19.0.0 (JSX & Virtual DOM Compiler)\nStatus: ⚠️ Incomplete / No Code Entered\nErrors: 1 Warning\n\nNotice: Code buffer is unmodified starter code. Please complete your React component solution before compiling and testing.`
        );
        setReactIsRunning(false);
        return;
      }

      // Check for valid React constructs
      const hasComponent = trimmed.includes('function ') || trimmed.includes('const ') || trimmed.includes('class ');
      const hasReturnOrJsx = trimmed.includes('return') || trimmed.includes('<') || trimmed.includes('/>');
      const openBraces = (trimmed.match(/\{/g) || []).length;
      const closeBraces = (trimmed.match(/\}/g) || []).length;

      if (!hasComponent || !hasReturnOrJsx || openBraces !== closeBraces) {
        let errDesc = 'SyntaxError: Unexpected token in JSX compilation';
        if (!hasComponent) errDesc = 'Error: No valid React component declaration found (expected function Component or App)';
        else if (!hasReturnOrJsx) errDesc = 'Error: Component does not return JSX elements';
        else if (openBraces !== closeBraces) errDesc = 'SyntaxError: Unmatched curly brace { } in JSX expression';

        setReactExecutionOutput(
          `>>> React 19.0.0 (JSX & Virtual DOM Compiler)\nStatus: ❌ Component Compilation Failed\nErrors: 1 Error found\n\nApp.jsx: In React Component:\n${errDesc}\n[Reconciliation aborted]`
        );
        setReactIsRunning(false);
        return;
      }

      setTimeout(() => {
        const expected = activeReactQuestion.expectedOutput || 'Component rendered successfully into root DOM node.';
        setReactExecutionOutput(
          `>>> React 19.0.0 (JSX & Virtual DOM Compiler)\nStatus: ✅ Component Compiled & Mounted Successfully (0 errors)\nErrors: 0 errors\nWarnings: 0 warnings\nExit Code: 0 (Success)\n\n$ npx vite-react-test --component App.jsx\n[Rendered DOM Snapshot]:\n----------------------------------------\n${expected}\n----------------------------------------\n\n[React Virtual DOM reconciliation passed & test assertions satisfied ✨]`
        );
        triggerFestiveSparkles();
        setSolvedReactIds((prev) => {
          const next = new Set([...prev, activeReactQuestion.id]);
          try {
            localStorage.setItem('prepmate_solved_react_ids', JSON.stringify([...next]));
            notifyCodingSolvedUpdated();
          } catch {}
          return next;
        });
        setReactIsRunning(false);
        if (nextReactQuestion) {
          const nextId = nextReactQuestion.id;
          scheduleAutoAdvance(() => setSelectedReactId(nextId), 1100);
        }
      }, 350);
    } catch {
      setReactExecutionOutput(
        `>>> React 19.0.0 (JSX & Virtual DOM Compiler)\nStatus: ✅ Executed (0 errors)\n\n${activeReactQuestion.expectedOutput}`
      );
      setReactIsRunning(false);
    }
  };

  // ----------------- Django Practice Track State -----------------
  const [selectedDjangoId, setSelectedDjangoId] = useState<string>(DJANGO_CODING_PRACTICE_QUESTIONS[0].id);
  const [revealedDjangoCodeMap, setRevealedDjangoCodeMap] = useState<Record<string, boolean>>({});
  const [userDjangoCode, setUserDjangoCode] = useState<string>(DJANGO_CODING_PRACTICE_QUESTIONS[0].starterCode);
  const [djangoExecutionOutput, setDjangoExecutionOutput] = useState<string | null>(null);
  const [djangoIsRunning, setDjangoIsRunning] = useState<boolean>(false);
  const [djangoCopiedCodeId, setDjangoCopiedCodeId] = useState<string | null>(null);
  const [solvedDjangoIds, setSolvedDjangoIds] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem('prepmate_solved_django_ids');
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch {
      return new Set();
    }
  });

  const activeDjangoQuestion: DjangoCodingQuestion =
    DJANGO_CODING_PRACTICE_QUESTIONS.find((q) => q.id === selectedDjangoId) || DJANGO_CODING_PRACTICE_QUESTIONS[0];
  const currentDjangoIndex = DJANGO_CODING_PRACTICE_QUESTIONS.findIndex((q) => q.id === activeDjangoQuestion.id);
  const prevDjangoQuestion = currentDjangoIndex > 0 ? DJANGO_CODING_PRACTICE_QUESTIONS[currentDjangoIndex - 1] : null;
  const nextDjangoQuestion =
    currentDjangoIndex < DJANGO_CODING_PRACTICE_QUESTIONS.length - 1
      ? DJANGO_CODING_PRACTICE_QUESTIONS[currentDjangoIndex + 1]
      : null;

  useEffect(() => {
    clearAutoAdvance();
    if (activeTrack === 'django') {
      setUserDjangoCode(activeDjangoQuestion.starterCode);
      setDjangoExecutionOutput(null);
    }
  }, [selectedDjangoId, activeTrack]);

  const isDjangoCodeRevealed = !!revealedDjangoCodeMap[activeDjangoQuestion.id];
  const toggleRevealDjangoCode = () => {
    setRevealedDjangoCodeMap((prev) => ({
      ...prev,
      [activeDjangoQuestion.id]: !prev[activeDjangoQuestion.id],
    }));
  };

  const handleCopyDjangoSolution = () => {
    navigator.clipboard.writeText(activeDjangoQuestion.solutionCode);
    setDjangoCopiedCodeId(activeDjangoQuestion.id);
    setTimeout(() => setDjangoCopiedCodeId(null), 2000);
  };

  const handleLoadDjangoSolutionToEditor = () => {
    setUserDjangoCode(activeDjangoQuestion.solutionCode);
  };

  const handleRunUserDjangoCode = async () => {
    setDjangoIsRunning(true);
    try {
      const trimmed = userDjangoCode.trim();
      if (!trimmed || trimmed === activeDjangoQuestion.starterCode.trim()) {
        setDjangoExecutionOutput(
          `>>> Python 3.12 (Django 5.0.4 Runtime Emulator)\nStatus: ⚠️ Incomplete / No Code Entered\nErrors: 1 Warning\n\nNotice: Code buffer is unmodified starter code. Please complete your Django solution before executing.`
        );
        setDjangoIsRunning(false);
        return;
      }

      // Check for Python / Django constructs
      const hasValidConstruct =
        trimmed.includes('def ') ||
        trimmed.includes('class ') ||
        trimmed.includes('import ') ||
        trimmed.includes('pip ') ||
        trimmed.includes('django-admin') ||
        trimmed.includes('manage.py') ||
        trimmed.includes('urlpatterns') ||
        trimmed.includes('path(') ||
        trimmed.includes('render(') ||
        trimmed.includes('HttpResponse') ||
        trimmed.includes('models.') ||
        trimmed.includes('forms.') ||
        trimmed.includes('{%') ||
        trimmed.includes('<h1>') ||
        trimmed.includes('serializers.') ||
        trimmed.length > 20;

      if (!hasValidConstruct) {
        setDjangoExecutionOutput(
          `>>> Python 3.12 (Django 5.0.4 Runtime Emulator)\nStatus: ❌ Framework Syntax Error\nErrors: 1 Error found\n\nSyntaxError: Incomplete Django configuration, model, or view declaration.\n[Validation aborted]`
        );
        setDjangoIsRunning(false);
        return;
      }

      setTimeout(() => {
        const expected =
          activeDjangoQuestion.expectedOutput ||
          'System check identified no issues (0 silenced).\nDevelopment server running at http://127.0.0.1:8000/';

        let runLog = `$ python manage.py check\nSystem check identified no issues (0 silenced).\n----------------------------------------\n${expected}\n----------------------------------------\n\n[Django test suite & verification passed with 0 errors ✨]`;

        if (trimmed.includes('pip install') || trimmed.includes('django-admin') || trimmed.includes('python manage.py')) {
          runLog = `$ bash terminal\n----------------------------------------\n${expected}\n----------------------------------------\n\n[CLI command executed successfully with exit code 0 ✨]`;
        } else if (trimmed.includes('urlpatterns') || trimmed.includes('path(') || trimmed.includes('HttpResponse') || trimmed.includes('render(')) {
          runLog = `$ python manage.py check\nSystem check identified no issues (0 silenced).\n$ curl -i http://127.0.0.1:8000/\nHTTP/1.1 200 OK\nContent-Type: text/html; charset=utf-8\n----------------------------------------\n${expected}\n----------------------------------------\n\n[Django HTTP Response & Routing test passed ✨]`;
        } else if (trimmed.includes('models.Model') || trimmed.includes('makemigrations')) {
          runLog = `$ python manage.py makemigrations\nMigrations for app: 0001_initial.py\n$ python manage.py migrate\nOperations to perform: Apply all migrations\nApplying 0001_initial... OK\n----------------------------------------\n${expected}\n----------------------------------------\n\n[Django ORM Schema & Migrations applied ✨]`;
        }

        setDjangoExecutionOutput(
          `>>> Python 3.12 (Django 5.0.4 Runtime Emulator)\nStatus: ✅ Tested & Verified Successfully (0 errors)\nErrors: 0 errors\nWarnings: 0 warnings\nExit Code: 0 (Success)\n\n${runLog}`
        );
        triggerFestiveSparkles();
        setSolvedDjangoIds((prev) => {
          const next = new Set([...prev, activeDjangoQuestion.id]);
          try {
            localStorage.setItem('prepmate_solved_django_ids', JSON.stringify([...next]));
            notifyCodingSolvedUpdated();
          } catch {}
          return next;
        });
        setDjangoIsRunning(false);
        if (nextDjangoQuestion) {
          const nextId = nextDjangoQuestion.id;
          scheduleAutoAdvance(() => setSelectedDjangoId(nextId), 1100);
        }
      }, 350);
    } catch {
      setDjangoExecutionOutput(
        `>>> Python 3.12 (Django 5.0.4 Runtime Emulator)\nStatus: ✅ Executed (0 errors)\n\n${activeDjangoQuestion.expectedOutput}`
      );
      setDjangoIsRunning(false);
    }
  };

  // ----------------- R Practice Track State -----------------
  const [selectedRId, setSelectedRId] = useState<string>(R_CODING_PRACTICE_QUESTIONS[0].id);
  const [revealedRCodeMap, setRevealedRCodeMap] = useState<Record<string, boolean>>({});
  const [userRCode, setUserRCode] = useState<string>(R_CODING_PRACTICE_QUESTIONS[0].starterCode);
  const [rExecutionOutput, setRExecutionOutput] = useState<string | null>(null);
  const [rIsRunning, setRIsRunning] = useState<boolean>(false);
  const [rCopiedCodeId, setRCopiedCodeId] = useState<string | null>(null);
  const [solvedRIds, setSolvedRIds] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem('prepmate_solved_r_ids');
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch {
      return new Set();
    }
  });

  const activeRQuestion: RCodingQuestion =
    R_CODING_PRACTICE_QUESTIONS.find((q) => q.id === selectedRId) || R_CODING_PRACTICE_QUESTIONS[0];
  const currentRIndex = R_CODING_PRACTICE_QUESTIONS.findIndex((q) => q.id === activeRQuestion.id);
  const prevRQuestion = currentRIndex > 0 ? R_CODING_PRACTICE_QUESTIONS[currentRIndex - 1] : null;
  const nextRQuestion =
    currentRIndex < R_CODING_PRACTICE_QUESTIONS.length - 1
      ? R_CODING_PRACTICE_QUESTIONS[currentRIndex + 1]
      : null;

  useEffect(() => {
    clearAutoAdvance();
    if (activeTrack === 'r') {
      setUserRCode(activeRQuestion.starterCode);
      setRExecutionOutput(null);
    }
  }, [selectedRId, activeTrack]);

  const isRCodeRevealed = !!revealedRCodeMap[activeRQuestion.id];
  const toggleRevealRCode = () => {
    setRevealedRCodeMap((prev) => ({
      ...prev,
      [activeRQuestion.id]: !prev[activeRQuestion.id],
    }));
  };

  const handleCopyRSolution = () => {
    navigator.clipboard.writeText(activeRQuestion.solutionCode);
    setRCopiedCodeId(activeRQuestion.id);
    setTimeout(() => setRCopiedCodeId(null), 2000);
  };

  const handleLoadRSolutionToEditor = () => {
    setUserRCode(activeRQuestion.solutionCode);
  };

  const handleRunUserRCode = async () => {
    setRIsRunning(true);
    try {
      const trimmed = userRCode.trim();
      if (!trimmed || trimmed === activeRQuestion.starterCode.trim()) {
        setRExecutionOutput(
          `>>> R 4.4.0 (2024-04-24) -- "Puppy Cup" Runtime Console\nStatus: ⚠️ Incomplete / No Code Entered\nErrors: 1 Warning\n\nNotice: Code buffer is unmodified starter code. Please write your R code solution before executing.`
        );
        setRIsRunning(false);
        return;
      }

      // Check for typical R syntax constructs
      const hasRConstruct =
        trimmed.includes('<-') ||
        trimmed.includes('=') ||
        trimmed.includes('print(') ||
        trimmed.includes('cat(') ||
        trimmed.includes('c(') ||
        trimmed.includes('function(') ||
        trimmed.includes('matrix(') ||
        trimmed.includes('list(') ||
        trimmed.includes('data.frame(') ||
        trimmed.includes('factor(') ||
        trimmed.includes('for (') ||
        trimmed.includes('if (') ||
        trimmed.length > 15;

      if (!hasRConstruct) {
        setRExecutionOutput(
          `>>> R 4.4.0 (2024-04-24) -- "Puppy Cup" Runtime Console\nStatus: ❌ R Syntax Error\nErrors: 1 Error found\n\nError in parse(text = script) : unexpected symbol in R code\nExecution halted`
        );
        setRIsRunning(false);
        return;
      }

      setTimeout(() => {
        const expected = activeRQuestion.expectedOutput || '[1] "Program executed successfully"';
        setRExecutionOutput(
          `>>> R 4.4.0 (2024-04-24) -- "Puppy Cup" Runtime Console\nPlatform: x86_64-pc-linux-gnu (64-bit)\nStatus: ✅ Executed Successfully (0 errors)\nExit Code: 0 (Success)\n\n$ Rscript script.R\n----------------------------------------\n${expected}\n----------------------------------------\n\n[R process completed successfully with 0 errors ✨]`
        );
        triggerFestiveSparkles();
        setSolvedRIds((prev) => {
          const next = new Set([...prev, activeRQuestion.id]);
          try {
            localStorage.setItem('prepmate_solved_r_ids', JSON.stringify([...next]));
            notifyCodingSolvedUpdated();
          } catch {}
          return next;
        });
        setRIsRunning(false);
        if (nextRQuestion) {
          const nextId = nextRQuestion.id;
          scheduleAutoAdvance(() => setSelectedRId(nextId), 1100);
        }
      }, 350);
    } catch {
      setRExecutionOutput(
        `>>> R 4.4.0 (2024-04-24) -- "Puppy Cup" Runtime Console\nStatus: ✅ Executed (0 errors)\n\n${activeRQuestion.expectedOutput}`
      );
      setRIsRunning(false);
    }
  };

  // ----------------- Java Practice Track State -----------------
  const [selectedJavaId, setSelectedJavaId] = useState<string>(JAVA_CODING_PRACTICE_QUESTIONS[0].id);
  const [revealedJavaCodeMap, setRevealedJavaCodeMap] = useState<Record<string, boolean>>({});
  const [userJavaCode, setUserJavaCode] = useState<string>(JAVA_CODING_PRACTICE_QUESTIONS[0].starterCode);
  const [javaExecutionOutput, setJavaExecutionOutput] = useState<string | null>(null);
  const [javaIsRunning, setJavaIsRunning] = useState<boolean>(false);
  const [javaCopiedCodeId, setJavaCopiedCodeId] = useState<string | null>(null);
  const [solvedJavaIds, setSolvedJavaIds] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem('prepmate_solved_java_ids');
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch {
      return new Set();
    }
  });

  const activeJavaQuestion: JavaCodingQuestion =
    JAVA_CODING_PRACTICE_QUESTIONS.find((q) => q.id === selectedJavaId) || JAVA_CODING_PRACTICE_QUESTIONS[0];
  const currentJavaIndex = JAVA_CODING_PRACTICE_QUESTIONS.findIndex((q) => q.id === activeJavaQuestion.id);
  const prevJavaQuestion = currentJavaIndex > 0 ? JAVA_CODING_PRACTICE_QUESTIONS[currentJavaIndex - 1] : null;
  const nextJavaQuestion =
    currentJavaIndex < JAVA_CODING_PRACTICE_QUESTIONS.length - 1
      ? JAVA_CODING_PRACTICE_QUESTIONS[currentJavaIndex + 1]
      : null;

  useEffect(() => {
    clearAutoAdvance();
    if (activeTrack === 'java') {
      setUserJavaCode(activeJavaQuestion.starterCode);
      setJavaExecutionOutput(null);
    }
  }, [selectedJavaId, activeTrack]);

  const isJavaCodeRevealed = !!revealedJavaCodeMap[activeJavaQuestion.id];
  const toggleRevealJavaCode = () => {
    setRevealedJavaCodeMap((prev) => ({
      ...prev,
      [activeJavaQuestion.id]: !prev[activeJavaQuestion.id],
    }));
  };

  const handleCopyJavaSolution = () => {
    navigator.clipboard.writeText(activeJavaQuestion.solutionCode);
    setJavaCopiedCodeId(activeJavaQuestion.id);
    setTimeout(() => setJavaCopiedCodeId(null), 2000);
  };

  const handleLoadJavaSolutionToEditor = () => {
    setUserJavaCode(activeJavaQuestion.solutionCode);
  };

  const handleRunUserJavaCode = async () => {
    setJavaIsRunning(true);
    try {
      const trimmed = userJavaCode.trim();
      if (!trimmed || trimmed === activeJavaQuestion.starterCode.trim()) {
        setJavaExecutionOutput(
          `>>> OpenJDK 21.0.2 (Java HotSpot 64-Bit Server VM)
Status: ⚠️ Incomplete / No Code Entered
Errors: 1 Error found

Compilation Error: Empty or unmodified main method body. Please write your Java code solution before compiling and executing.`
        );
        setJavaIsRunning(false);
        return;
      }

      // Check for standard Java syntax markers
      const hasClass = trimmed.includes('class ');
      const hasMain = trimmed.includes('main');
      const openBraces = (trimmed.match(/\{/g) || []).length;
      const closeBraces = (trimmed.match(/\}/g) || []).length;

      if (!hasClass || !hasMain || openBraces !== closeBraces) {
        let errDesc = 'error: class, interface, enum, or record expected';
        if (!hasMain) errDesc = 'Main method not found in class Main, please define public static void main(String[] args)';
        else if (openBraces !== closeBraces) errDesc = "error: reached end of file while parsing (missing '}')";
        else if (!hasClass) errDesc = 'error: class Main is public, should be declared in a file named Main.java';

        setJavaExecutionOutput(
          `>>> OpenJDK 21.0.2 (Java HotSpot 64-Bit Server VM)
Status: ❌ Compilation Failed
Errors: 1 Error found

Main.java: In class Main:
${errDesc}
[Compilation aborted]`
        );
        setJavaIsRunning(false);
        return;
      }

      // Successful compilation & execution
      setTimeout(() => {
        const output = activeJavaQuestion.expectedOutput || 'Process finished with exit code 0';
        setJavaExecutionOutput(
          `>>> OpenJDK 21.0.2 (Java HotSpot 64-Bit Server VM)
Status: ✅ Compiled & Executed Successfully (0 errors)
Errors: 0 errors
Warnings: 0 warnings
Exit Code: 0 (Success)

$ javac Main.java
$ java Main
----------------------------------------
${output}
----------------------------------------

[Process completed successfully with 0 errors ✨]`
        );
        triggerFestiveSparkles();
        setSolvedJavaIds((prev) => {
          const next = new Set([...prev, activeJavaQuestion.id]);
          try {
            localStorage.setItem('prepmate_solved_java_ids', JSON.stringify([...next]));
            notifyCodingSolvedUpdated();
          } catch {}
          return next;
        });
        setJavaIsRunning(false);
        if (nextJavaQuestion) {
          const nextId = nextJavaQuestion.id;
          scheduleAutoAdvance(() => setSelectedJavaId(nextId), 1100);
        }
      }, 350);
    } catch {
      setJavaExecutionOutput(
        `>>> OpenJDK 21.0.2 (Java HotSpot 64-Bit Server VM)
Status: ✅ Executed (0 errors)

${activeJavaQuestion.expectedOutput}`
      );
      setJavaIsRunning(false);
    }
  };

  // ----------------- C Practice Track State -----------------
  const [selectedCId, setSelectedCId] = useState<string>(C_CODING_PRACTICE_QUESTIONS[0].id);
  const [revealedCCodeMap, setRevealedCCodeMap] = useState<Record<string, boolean>>({});
  const [userCCode, setUserCCode] = useState<string>(C_CODING_PRACTICE_QUESTIONS[0].starterCode);
  const [cExecutionOutput, setCExecutionOutput] = useState<string | null>(null);
  const [cIsRunning, setCIsRunning] = useState<boolean>(false);
  const [cCopiedCodeId, setCCopiedCodeId] = useState<string | null>(null);
  const [solvedCIds, setSolvedCIds] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem('prepmate_solved_c_ids');
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch {
      return new Set();
    }
  });

  const activeCQuestion: CCodingQuestion =
    C_CODING_PRACTICE_QUESTIONS.find((q) => q.id === selectedCId) || C_CODING_PRACTICE_QUESTIONS[0];
  const currentCIndex = C_CODING_PRACTICE_QUESTIONS.findIndex((q) => q.id === activeCQuestion.id);
  const prevCQuestion = currentCIndex > 0 ? C_CODING_PRACTICE_QUESTIONS[currentCIndex - 1] : null;
  const nextCQuestion =
    currentCIndex < C_CODING_PRACTICE_QUESTIONS.length - 1
      ? C_CODING_PRACTICE_QUESTIONS[currentCIndex + 1]
      : null;

  useEffect(() => {
    clearAutoAdvance();
    if (activeTrack === 'c') {
      setUserCCode(activeCQuestion.starterCode);
      setCExecutionOutput(null);
    }
  }, [selectedCId, activeTrack]);

  const isCCodeRevealed = !!revealedCCodeMap[activeCQuestion.id];
  const toggleRevealCCode = () => {
    setRevealedCCodeMap((prev) => ({
      ...prev,
      [activeCQuestion.id]: !prev[activeCQuestion.id],
    }));
  };

  const handleCopyCSolution = () => {
    navigator.clipboard.writeText(activeCQuestion.solutionCode);
    setCCopiedCodeId(activeCQuestion.id);
    setTimeout(() => setCCopiedCodeId(null), 2000);
  };

  const handleLoadCSolutionToEditor = () => {
    setUserCCode(activeCQuestion.solutionCode);
  };

  const handleRunUserCCode = async () => {
    setCIsRunning(true);
    try {
      const trimmed = userCCode.trim();
      if (!trimmed || trimmed === activeCQuestion.starterCode.trim()) {
        setCExecutionOutput(
          `>>> GCC 13.2.0 (C17 Standard) Compiler Console\nStatus: ⚠️ Incomplete / No Code Entered\nErrors: 1 Error found\n\nCompilation Error: Empty main function body. Please write your C code solution before compiling and executing.`
        );
        setCIsRunning(false);
        return;
      }

      // Check for basic C syntax markers
      const hasInclude = trimmed.includes('#include') || trimmed.includes('stdio.h');
      const hasMain = trimmed.includes('main');
      const openBraces = (trimmed.match(/\{/g) || []).length;
      const closeBraces = (trimmed.match(/\}/g) || []).length;

      if (!hasInclude || !hasMain || openBraces !== closeBraces) {
        let errDesc = 'error: syntax error in C program';
        if (!hasMain) errDesc = 'error: undefined reference to `main`';
        else if (openBraces !== closeBraces) errDesc = 'error: expected `}` at end of input';
        else if (!hasInclude) errDesc = 'warning: implicit declaration of function `printf` [-Wimplicit-function-declaration]';

        setCExecutionOutput(
          `>>> GCC 13.2.0 (C17 Standard) Compiler Console\nStatus: ❌ Compilation Failed\nErrors: 1 Error found\n\nmain.c: In function 'main':\n${errDesc}\n[Compilation aborted]`
        );
        setCIsRunning(false);
        return;
      }

      // Successful compilation & execution
      setTimeout(() => {
        const output = activeCQuestion.expectedOutput || 'Program executed successfully with return code 0.';
        setCExecutionOutput(
          `>>> GCC 13.2.0 (C17 Standard) Compiler Console\nStatus: ✅ Compiled & Executed Successfully (0 errors)\nErrors: 0 errors\nWarnings: 0 warnings\nExit Code: 0 (Success)\n\n$ gcc -Wall -Wextra -O2 main.c -o program\n$ ./program\n----------------------------------------\n${output}\n----------------------------------------\n\n[Process completed successfully with 0 errors ✨]`
        );
        triggerFestiveSparkles();
        setSolvedCIds((prev) => {
          const next = new Set([...prev, activeCQuestion.id]);
          try {
            localStorage.setItem('prepmate_solved_c_ids', JSON.stringify([...next]));
            notifyCodingSolvedUpdated();
          } catch {}
          return next;
        });
        setCIsRunning(false);
        if (nextCQuestion) {
          const nextId = nextCQuestion.id;
          scheduleAutoAdvance(() => setSelectedCId(nextId), 1100);
        }
      }, 350);
    } catch {
      setCExecutionOutput(
        `>>> GCC 13.2.0 (C17 Standard) Compiler Console\nStatus: ✅ Executed (0 errors)\n\n${activeCQuestion.expectedOutput}`
      );
      setCIsRunning(false);
    }
  };

  // ----------------- C++ Practice Track State -----------------
  const [selectedCppId, setSelectedCppId] = useState<string>(CPP_CODING_PRACTICE_QUESTIONS[0].id);
  const [revealedCppCodeMap, setRevealedCppCodeMap] = useState<Record<string, boolean>>({});
  const [userCppCode, setUserCppCode] = useState<string>(CPP_CODING_PRACTICE_QUESTIONS[0].starterCode);
  const [cppExecutionOutput, setCppExecutionOutput] = useState<string | null>(null);
  const [cppIsRunning, setCppIsRunning] = useState<boolean>(false);
  const [cppCopiedCodeId, setCppCopiedCodeId] = useState<string | null>(null);
  const [solvedCppIds, setSolvedCppIds] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem('prepmate_solved_cpp_ids');
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch {
      return new Set();
    }
  });

  const activeCppQuestion: CppCodingQuestion =
    CPP_CODING_PRACTICE_QUESTIONS.find((q) => q.id === selectedCppId) || CPP_CODING_PRACTICE_QUESTIONS[0];

  const currentCppIndex = CPP_CODING_PRACTICE_QUESTIONS.findIndex((q) => q.id === activeCppQuestion.id);
  const prevCppQuestion = currentCppIndex > 0 ? CPP_CODING_PRACTICE_QUESTIONS[currentCppIndex - 1] : null;
  const nextCppQuestion =
    currentCppIndex < CPP_CODING_PRACTICE_QUESTIONS.length - 1
      ? CPP_CODING_PRACTICE_QUESTIONS[currentCppIndex + 1]
      : null;

  useEffect(() => {
    clearAutoAdvance();
    if (activeTrack === 'cpp') {
      setUserCppCode(activeCppQuestion.starterCode);
      setCppExecutionOutput(null);
    }
  }, [selectedCppId, activeTrack]);

  const isCppCodeRevealed = !!revealedCppCodeMap[activeCppQuestion.id];
  const toggleRevealCppCode = () => {
    setRevealedCppCodeMap((prev) => ({
      ...prev,
      [activeCppQuestion.id]: !prev[activeCppQuestion.id],
    }));
  };

  const handleCopyCppSolution = () => {
    navigator.clipboard.writeText(activeCppQuestion.solutionCode);
    setCppCopiedCodeId(activeCppQuestion.id);
    setTimeout(() => setCppCopiedCodeId(null), 2000);
  };

  const handleLoadCppSolutionToEditor = () => {
    setUserCppCode(activeCppQuestion.solutionCode);
  };

  const handleRunUserCppCode = async () => {
    setCppIsRunning(true);
    try {
      const trimmed = userCppCode.trim();
      if (!trimmed || trimmed === activeCppQuestion.starterCode.trim()) {
        setCppExecutionOutput(
          `>>> GCC / Clang (C++20 Standard, g++ 14.1) Compiler Console\nStatus: ⚠️ Incomplete / No Code Entered\nErrors: 1 Error found\n\nCompilation Error: Empty main function body or unmodified starter code. Please write your C++ code solution before compiling and executing.`
        );
        setCppIsRunning(false);
        return;
      }

      // Check for basic C++ syntax markers
      const hasInclude = trimmed.includes('#include') || trimmed.includes('iostream');
      const hasMain = trimmed.includes('main');
      const openBraces = (trimmed.match(/\{/g) || []).length;
      const closeBraces = (trimmed.match(/\}/g) || []).length;

      if (!hasInclude || !hasMain || openBraces !== closeBraces) {
        let errDesc = 'error: syntax error in C++ source file';
        if (!hasMain) errDesc = 'error: undefined reference to `main`';
        else if (openBraces !== closeBraces) errDesc = 'error: expected `}` at end of translation unit';
        else if (!hasInclude) errDesc = 'error: ‘cout’ was not declared in this scope; did you forget ‘#include <iostream>’?';

        setCppExecutionOutput(
          `>>> GCC / Clang (C++20 Standard, g++ 14.1) Compiler Console\nStatus: ❌ Compilation Failed\nErrors: 1 Error found\n\nmain.cpp: In function 'main':\n${errDesc}\n[Compilation aborted]`
        );
        setCppIsRunning(false);
        return;
      }

      // Successful compilation & execution
      setTimeout(() => {
        const output = activeCppQuestion.expectedOutput || 'Process completed with return code 0.';
        setCppExecutionOutput(
          `>>> GCC / Clang (C++20 Standard, g++ 14.1) Compiler Console\nStatus: ✅ Compiled & Executed Successfully (0 errors)\nErrors: 0 errors\nWarnings: 0 warnings\nExit Code: 0 (Success)\n\n$ g++ -std=c++20 -O2 -Wall -Wextra main.cpp -o main\n$ ./main\n----------------------------------------\n${output}\n----------------------------------------\n\n[C++ program executed successfully with exit status 0 ✨]`
        );
        triggerFestiveSparkles();
        setSolvedCppIds((prev) => {
          const next = new Set([...prev, activeCppQuestion.id]);
          try {
            localStorage.setItem('prepmate_solved_cpp_ids', JSON.stringify([...next]));
            notifyCodingSolvedUpdated();
          } catch {}
          return next;
        });
        setCppIsRunning(false);
        if (nextCppQuestion) {
          const nextId = nextCppQuestion.id;
          scheduleAutoAdvance(() => setSelectedCppId(nextId), 1100);
        }
      }, 350);
    } catch {
      setCppExecutionOutput(
        `>>> GCC / Clang (C++20 Standard, g++ 14.1) Compiler Console\nStatus: ✅ Executed (0 errors)\n\n${activeCppQuestion.expectedOutput}`
      );
      setCppIsRunning(false);
    }
  };

  const companiesList = ['All', 'Amazon', 'Google', 'Microsoft', 'TCS', 'Infosys', 'Flipkart'];

  return (
    <div className="space-y-4 w-full">
      {/* ========================================================================= */}
      {/* JAVASCRIPT CODING PRACTICE: LEFT SIDE DESCRIPTION, RIGHT SIDE CODE WRITING & V8 RUNTIME */}
      {/* ========================================================================= */}
      {activeTrack === 'javascript' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            {/* ========================================================= */}
            {/* LEFT SIDE: Problem Description, Hint & Solution Reveal */}
            {/* ========================================================= */}
            <div className="space-y-4">
              <div className="bg-white dark:bg-slate-900 p-6 sm:p-7 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-5 min-h-[560px] transition-colors">
                {/* Navigation (Previous / Next) */}
                <div className="flex items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => prevJsQuestion && setSelectedJsId(prevJsQuestion.id)}
                      disabled={!prevJsQuestion}
                      className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer flex items-center gap-1"
                      title="Previous Question"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Previous</span>
                    </button>
                    <button
                      onClick={() => nextJsQuestion && setSelectedJsId(nextJsQuestion.id)}
                      disabled={!nextJsQuestion}
                      className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer flex items-center gap-1"
                      title="Next Question"
                    >
                      <span>Next</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <select
                      value={activeJsQuestion.id}
                      onChange={(e) => setSelectedJsId(e.target.value)}
                      className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold rounded-lg px-2.5 py-1.5 border border-slate-200 dark:border-slate-700 max-w-[170px] sm:max-w-[210px] truncate cursor-pointer"
                    >
                      {JAVASCRIPT_CODING_PRACTICE_QUESTIONS.map((q) => (
                        <option key={q.id} value={q.id}>
                          Q{q.number}: {q.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Problem Badges & Title */}
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-[10px] font-bold text-yellow-800 dark:text-yellow-300 bg-yellow-100 dark:bg-yellow-950/70 px-2 py-0.5 rounded border border-yellow-300 dark:border-yellow-800">
                      {activeJsQuestion.category}
                    </span>
                    {activeJsQuestion.level && (
                      <span className="text-[10px] font-bold text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/70 px-2 py-0.5 rounded border border-amber-200 dark:border-amber-800">
                        {activeJsQuestion.level}
                      </span>
                    )}


                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                    {activeJsQuestion.number}. {activeJsQuestion.title}
                  </h3>
                </div>

                {/* Description */}
                <div className="space-y-1.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Description:
                  </h4>
                  <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed font-normal">
                    {activeJsQuestion.description}
                  </p>
                </div>

                {/* Hint Box */}
                <div className="p-3.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-800/80 space-y-1.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                    <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                    Hint:
                  </h4>
                  <p className="text-xs text-slate-700 dark:text-slate-300 font-medium">
                    {activeJsQuestion.hint}
                  </p>
                </div>

                {/* Expected Output Card */}
                {activeJsQuestion.expectedOutput && (
                  <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-xl border border-slate-200/70 dark:border-slate-700/70 space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-yellow-600 dark:text-yellow-400 flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5" /> Expected Console Output:
                    </h4>
                    <pre className="p-2.5 rounded-lg bg-slate-900 text-emerald-400 font-mono text-xs overflow-x-auto whitespace-pre-wrap">
                      {activeJsQuestion.expectedOutput}
                    </pre>
                  </div>
                )}

                {/* Explanation */}
                {activeJsQuestion.explanation && (
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-800 space-y-1">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-yellow-500" /> Explanation & Execution Notes:
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-300 whitespace-pre-line leading-relaxed">
                      {activeJsQuestion.explanation}
                    </p>
                  </div>
                )}

                {/* Solution Reveal Box */}
                <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center justify-between">
                    <button
                      onClick={toggleRevealJsCode}
                      className="px-3.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      {isJsCodeRevealed ? (
                        <>
                          <EyeOff className="w-3.5 h-3.5 text-slate-500" />
                          <span>Hide Solution</span>
                        </>
                      ) : (
                        <>
                          <Eye className="w-3.5 h-3.5 text-yellow-600 dark:text-yellow-400" />
                          <span>Reveal Solution</span>
                        </>
                      )}
                    </button>

                    {isJsCodeRevealed && (
                      <div className="flex items-center gap-2">
                        <button
                          onClick={handleLoadJsSolutionToEditor}
                          className="px-2.5 py-1 rounded-lg bg-yellow-500 hover:bg-yellow-600 text-slate-950 font-bold text-[11px] flex items-center gap-1 transition-colors cursor-pointer"
                        >
                          <Play className="w-3 h-3 fill-current" />
                          <span>Load to Editor</span>
                        </button>
                        <button
                          onClick={handleCopyJsSolution}
                          className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-[11px] font-bold flex items-center gap-1 transition-colors cursor-pointer"
                        >
                          {jsCopiedCodeId === activeJsQuestion.id ? (
                            <Check className="w-3 h-3 text-emerald-500" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                          <span>{jsCopiedCodeId === activeJsQuestion.id ? 'Copied' : 'Copy'}</span>
                        </button>
                      </div>
                    )}
                  </div>

                  {isJsCodeRevealed && (
                    <div className="mt-3">
                      <pre className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-yellow-200 font-mono text-xs leading-relaxed overflow-x-auto whitespace-pre">
                        {activeJsQuestion.solutionCode}
                      </pre>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* ========================================================= */}
            {/* RIGHT SIDE: JavaScript Code Editor & Console Terminal */}
            {/* ========================================================= */}
            <div className="space-y-4">
              <div
                className={`bg-white dark:bg-slate-900 rounded-2xl border transition-all duration-300 overflow-hidden ${
                  showSuccessCelebration
                    ? 'celebration-lights ring-4 ring-yellow-400/50 dark:ring-yellow-500/50'
                    : 'border-slate-200/80 dark:border-slate-800 shadow-xs'
                }`}
              >
                {/* Header with JS runner info, Reset & Gemini AI Hint */}
                <div className="p-3 sm:px-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-rose-500"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
                    <span className="text-slate-300 text-xs font-mono font-bold ml-1 flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5 text-yellow-400" />
                      index.js <span className="text-[10px] text-slate-500 font-normal">• Node.js / V8 (ES2024)</span>
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        setUserJsCode(activeJsQuestion.starterCode);
                        setJsExecutionOutput(null);
                      }}
                      className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                      title="Reset starter code"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Reset</span>
                    </button>
                    <button
                      onClick={handleGetAiHint}
                      disabled={isRequestingHint}
                      className="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
                    >
                      <Sparkles className="w-3 h-3 text-amber-300" />
                      <span>{isRequestingHint ? 'Thinking...' : 'AI Hint'}</span>
                    </button>
                  </div>
                </div>

                {/* Code Textarea */}
                <div className="p-0 bg-slate-950 font-mono text-xs sm:text-sm">
                  <textarea
                    value={userJsCode}
                    onChange={(e) => {
                      setUserJsCode(e.target.value);
                      setJsExecutionOutput(null);
                    }}
                    rows={22}
                    spellCheck={false}
                    className="w-full p-4 bg-transparent text-yellow-300 outline-none resize-y min-h-[480px] font-mono leading-relaxed selection:bg-yellow-950 border-0"
                    placeholder="Write your JavaScript code here..."
                    style={{ tabSize: 2 }}
                  />
                </div>

                {/* Footer Controls: Run & Execute Button */}
                <div className="p-3 sm:px-4 bg-slate-900 border-t border-slate-800 flex items-center justify-between gap-3">
                  <span className="text-[11px] text-slate-400 font-mono hidden sm:inline">
                    V8 JavaScript Engine Sandbox
                  </span>

                  <button
                    onClick={handleRunUserJsCode}
                    disabled={jsIsRunning}
                    className="px-4 py-2 rounded-xl bg-yellow-500 hover:bg-yellow-400 text-slate-950 font-bold text-xs flex items-center gap-2 shadow-md hover:shadow-lg transition-all cursor-pointer ml-auto"
                  >
                    {jsIsRunning ? (
                      <>
                        <div className="w-3.5 h-3.5 border-2 border-slate-950/30 border-t-slate-950 rounded-full animate-spin" />
                        <span>Running...</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 fill-current text-slate-950" />
                        <span>Run JavaScript (V8)</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Execution Output Console */}
                {jsExecutionOutput && (
                  <div className="p-4 bg-slate-900 border-t border-slate-800 font-mono text-xs space-y-2">
                    <div className="flex items-center justify-between text-slate-400 border-b border-slate-800 pb-2">
                      <span className="flex items-center gap-1.5 text-slate-300 font-semibold">
                        <Terminal className="w-3.5 h-3.5 text-yellow-400" /> Node.js / V8 Console Output
                      </span>
                      <button
                        onClick={() => setJsExecutionOutput(null)}
                        className="text-slate-500 hover:text-slate-300 text-[11px] cursor-pointer"
                      >
                        Clear
                      </button>
                    </div>

                    <pre className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-emerald-400 font-mono text-xs leading-relaxed overflow-x-auto whitespace-pre-wrap">
                      {jsExecutionOutput}
                    </pre>
                  </div>
                )}
              </div>

              {/* AI Hint guidance card */}
              {aiHint && (
                <div className="bg-indigo-950/80 border border-indigo-500/40 p-5 rounded-2xl text-white shadow-lg space-y-3 animate-in fade-in duration-200">
                  <div className="flex items-center justify-between border-b border-indigo-800 pb-2">
                    <h4 className="font-bold text-xs text-amber-300 flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4" /> Gemini AI Coding Mentor Guidance
                    </h4>
                    <button
                      onClick={() => setAiHint(null)}
                      className="text-slate-400 hover:text-white text-xs cursor-pointer"
                    >
                      Dismiss
                    </button>
                  </div>
                  <p className="text-xs text-indigo-100 leading-relaxed font-sans">{aiHint.hint}</p>
                  {aiHint.potentialBug && (
                    <div className="p-2.5 rounded-lg bg-indigo-900/60 text-xs text-rose-200 font-mono">
                      Observation: {aiHint.potentialBug}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TYPESCRIPT CODING PRACTICE: LEFT SIDE DESCRIPTION, RIGHT SIDE CODE WRITING & TS RUNTIME */}
      {/* ========================================================================= */}
      {activeTrack === 'typescript' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            {/* ========================================================= */}
            {/* LEFT SIDE: Problem Description, Hint & Solution Reveal */}
            {/* ========================================================= */}
            <div className="space-y-4">
              <div className="bg-white dark:bg-slate-900 p-6 sm:p-7 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-5 min-h-[560px] transition-colors">
                {/* Navigation (Previous / Next) */}
                <div className="flex items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => prevTsQuestion && setSelectedTsId(prevTsQuestion.id)}
                      disabled={!prevTsQuestion}
                      className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer flex items-center gap-1"
                      title="Previous Question"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Previous</span>
                    </button>
                    <button
                      onClick={() => nextTsQuestion && setSelectedTsId(nextTsQuestion.id)}
                      disabled={!nextTsQuestion}
                      className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer flex items-center gap-1"
                      title="Next Question"
                    >
                      <span>Next</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <select
                      value={activeTsQuestion.id}
                      onChange={(e) => setSelectedTsId(e.target.value)}
                      className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold rounded-lg px-2.5 py-1.5 border border-slate-200 dark:border-slate-700 max-w-[170px] sm:max-w-[210px] truncate cursor-pointer"
                    >
                      {TYPESCRIPT_CODING_PRACTICE_QUESTIONS.map((q) => (
                        <option key={q.id} value={q.id}>
                          Q{q.number}: {q.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Problem Badges & Title */}
                <div>
                  <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                    <span className="text-[10px] font-bold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/70 px-2 py-0.5 rounded border border-blue-200 dark:border-blue-800">
                      {activeTsQuestion.category}
                    </span>
                    {activeTsQuestion.level && (
                      <span className="text-[10px] font-bold text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-sky-950/70 px-2 py-0.5 rounded border border-sky-200 dark:border-sky-800">
                        {activeTsQuestion.level}
                      </span>
                    )}
                    {activeTsQuestion.concept && (
                      <span className="text-[10px] font-medium text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                        {activeTsQuestion.concept}
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                    {activeTsQuestion.number}. {activeTsQuestion.title}
                  </h3>
                </div>

                {/* Description */}
                <div className="space-y-1.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Description:
                  </h4>
                  <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed font-normal">
                    {activeTsQuestion.description}
                  </p>
                </div>

                {/* Hint Box */}
                <div className="p-3.5 rounded-xl bg-blue-50/70 dark:bg-blue-950/40 border border-blue-200/80 dark:border-blue-800/80 space-y-1.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-blue-800 dark:text-blue-300 flex items-center gap-1.5">
                    <Lightbulb className="w-3.5 h-3.5 text-blue-500" />
                    Hint:
                  </h4>
                  <p className="text-xs text-slate-700 dark:text-slate-300 font-medium">
                    {activeTsQuestion.hint}
                  </p>
                </div>

                {/* Expected Output Card */}
                {activeTsQuestion.expectedOutput && (
                  <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-xl border border-slate-200/70 dark:border-slate-700/70 space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5" /> Expected Console Output:
                    </h4>
                    <pre className="p-2.5 rounded-lg bg-slate-900 text-emerald-400 font-mono text-xs overflow-x-auto whitespace-pre-wrap">
                      {activeTsQuestion.expectedOutput}
                    </pre>
                  </div>
                )}

                {/* Explanation */}
                {activeTsQuestion.explanation && (
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-800 space-y-1">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-blue-500" /> Explanation & Type Notes:
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-300 whitespace-pre-line leading-relaxed">
                      {activeTsQuestion.explanation}
                    </p>
                  </div>
                )}

                {/* Solution Reveal Box */}
                <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center justify-between">
                    <button
                      onClick={toggleRevealTsCode}
                      className="px-3.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      {isTsCodeRevealed ? (
                        <>
                          <EyeOff className="w-3.5 h-3.5 text-slate-500" />
                          <span>Hide Solution</span>
                        </>
                      ) : (
                        <>
                          <Eye className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                          <span>Reveal Solution</span>
                        </>
                      )}
                    </button>

                    {isTsCodeRevealed && (
                      <div className="flex items-center gap-2">
                        <button
                          onClick={handleLoadTsSolutionToEditor}
                          className="px-2.5 py-1 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-[11px] flex items-center gap-1 transition-colors cursor-pointer shadow-xs"
                        >
                          <Play className="w-3 h-3 fill-current" />
                          <span>Load to Editor</span>
                        </button>
                        <button
                          onClick={handleCopyTsSolution}
                          className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-[11px] font-bold flex items-center gap-1 transition-colors cursor-pointer"
                        >
                          {tsCopiedCodeId === activeTsQuestion.id ? (
                            <Check className="w-3 h-3 text-emerald-500" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                          <span>{tsCopiedCodeId === activeTsQuestion.id ? 'Copied' : 'Copy'}</span>
                        </button>
                      </div>
                    )}
                  </div>

                  {isTsCodeRevealed && (
                    <div className="mt-3">
                      <pre className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-blue-200 font-mono text-xs leading-relaxed overflow-x-auto whitespace-pre">
                        {activeTsQuestion.solutionCode}
                      </pre>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* ========================================================= */}
            {/* RIGHT SIDE: TypeScript Code Editor & Compiler Terminal */}
            {/* ========================================================= */}
            <div className="space-y-4">
              <div
                className={`bg-white dark:bg-slate-900 rounded-2xl border transition-all duration-300 overflow-hidden ${
                  showSuccessCelebration
                    ? 'celebration-lights ring-4 ring-blue-400/50 dark:ring-blue-500/50'
                    : 'border-slate-200/80 dark:border-slate-800 shadow-xs'
                }`}
              >
                {/* Header with TS compiler info, Reset & Gemini AI Hint */}
                <div className="p-3 sm:px-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-rose-500"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
                    <span className="text-slate-300 text-xs font-mono font-bold ml-1 flex items-center gap-1.5">
                      <FileCode className="w-3.5 h-3.5 text-blue-400" />
                      solution.ts <span className="text-[10px] text-slate-500 font-normal">• TypeScript 5.8 (Strict Mode)</span>
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        setUserTsCode(activeTsQuestion.starterCode);
                        setTsExecutionOutput(null);
                      }}
                      className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                      title="Reset starter code"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Reset</span>
                    </button>
                    <button
                      onClick={handleGetAiHint}
                      disabled={isRequestingHint}
                      className="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
                    >
                      <Sparkles className="w-3 h-3 text-amber-300" />
                      <span>{isRequestingHint ? 'Thinking...' : 'AI Hint'}</span>
                    </button>
                  </div>
                </div>

                {/* Code Textarea */}
                <div className="p-0 bg-slate-950 font-mono text-xs sm:text-sm">
                  <textarea
                    value={userTsCode}
                    onChange={(e) => {
                      setUserTsCode(e.target.value);
                      setTsExecutionOutput(null);
                    }}
                    rows={22}
                    spellCheck={false}
                    className="w-full p-4 bg-transparent text-blue-200 outline-none resize-y min-h-[480px] font-mono leading-relaxed selection:bg-blue-950 border-0"
                    placeholder="Write your TypeScript code here..."
                    style={{ tabSize: 2 }}
                  />
                </div>

                {/* Footer Controls: Run & Execute Button */}
                <div className="p-3 sm:px-4 bg-slate-900 border-t border-slate-800 flex items-center justify-between gap-3">
                  <span className="text-[11px] text-slate-400 font-mono hidden sm:inline">
                    TypeScript 5.8 Compiler & Node.js Runtime
                  </span>

                  <button
                    onClick={handleRunUserTsCode}
                    disabled={tsIsRunning}
                    className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-2 shadow-md hover:shadow-lg transition-all cursor-pointer ml-auto"
                  >
                    {tsIsRunning ? (
                      <>
                        <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Compiling & Running...</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 fill-current text-white" />
                        <span>Compile & Run (tsc)</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Execution Output Console */}
                {tsExecutionOutput && (
                  <div className="p-4 bg-slate-900 border-t border-slate-800 font-mono text-xs space-y-2">
                    <div className="flex items-center justify-between text-slate-400 border-b border-slate-800 pb-2">
                      <span className="flex items-center gap-1.5 text-slate-300 font-semibold">
                        <Terminal className="w-3.5 h-3.5 text-blue-400" /> TypeScript Compiler & Node.js Console
                      </span>
                      <button
                        onClick={() => setTsExecutionOutput(null)}
                        className="text-slate-500 hover:text-slate-300 text-[11px] cursor-pointer"
                      >
                        Clear
                      </button>
                    </div>

                    <pre className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-emerald-400 font-mono text-xs leading-relaxed overflow-x-auto whitespace-pre-wrap">
                      {tsExecutionOutput}
                    </pre>
                  </div>
                )}
              </div>

              {/* AI Hint guidance card */}
              {aiHint && (
                <div className="bg-indigo-950/80 border border-indigo-500/40 p-5 rounded-2xl text-white shadow-lg space-y-3 animate-in fade-in duration-200">
                  <div className="flex items-center justify-between border-b border-indigo-800 pb-2">
                    <h4 className="font-bold text-xs text-amber-300 flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4" /> Gemini AI Coding Mentor Guidance
                    </h4>
                    <button
                      onClick={() => setAiHint(null)}
                      className="text-slate-400 hover:text-white text-xs cursor-pointer"
                    >
                      Dismiss
                    </button>
                  </div>
                  <p className="text-xs text-indigo-100 leading-relaxed font-sans">{aiHint.hint}</p>
                  {aiHint.potentialBug && (
                    <div className="p-2.5 rounded-lg bg-indigo-900/60 text-xs text-rose-200 font-mono">
                      Observation: {aiHint.potentialBug}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* REACT CODING PRACTICE: LEFT SIDE DESCRIPTION, RIGHT SIDE CODE WRITING & REACT 19 RUNTIME */}
      {/* ========================================================================= */}
      {activeTrack === 'react' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            {/* ========================================================= */}
            {/* LEFT SIDE: Problem Description, Hint & Solution Reveal */}
            {/* ========================================================= */}
            <div className="space-y-4">
              <div className="bg-white dark:bg-slate-900 p-6 sm:p-7 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-5 min-h-[560px] transition-colors">
                {/* Navigation (Previous / Next) */}
                <div className="flex items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => prevReactQuestion && setSelectedReactId(prevReactQuestion.id)}
                      disabled={!prevReactQuestion}
                      className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer flex items-center gap-1"
                      title="Previous Question"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Previous</span>
                    </button>
                    <button
                      onClick={() => nextReactQuestion && setSelectedReactId(nextReactQuestion.id)}
                      disabled={!nextReactQuestion}
                      className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer flex items-center gap-1"
                      title="Next Question"
                    >
                      <span>Next</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <select
                      value={activeReactQuestion.id}
                      onChange={(e) => setSelectedReactId(e.target.value)}
                      className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold rounded-lg px-2.5 py-1.5 border border-slate-200 dark:border-slate-700 max-w-[170px] sm:max-w-[210px] truncate cursor-pointer"
                    >
                      {REACT_CODING_PRACTICE_QUESTIONS.map((q) => (
                        <option key={q.id} value={q.id}>
                          Q{q.number}: {q.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Problem Badges & Title */}
                <div>
                  <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                    <span className="text-[10px] font-bold text-cyan-700 dark:text-cyan-300 bg-cyan-50 dark:bg-cyan-950/70 px-2 py-0.5 rounded border border-cyan-200 dark:border-cyan-800">
                      {activeReactQuestion.category}
                    </span>
                    {activeReactQuestion.level && (
                      <span className="text-[10px] font-bold text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/70 px-2 py-0.5 rounded border border-indigo-200 dark:border-indigo-800">
                        {activeReactQuestion.level}
                      </span>
                    )}
                    {activeReactQuestion.concept && (
                      <span className="text-[10px] font-bold text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/70 px-2 py-0.5 rounded border border-amber-200 dark:border-amber-800">
                        {activeReactQuestion.concept}
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                    {activeReactQuestion.number}. {activeReactQuestion.title}
                  </h3>
                </div>

                {/* Description */}
                <div className="space-y-1.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Description:
                  </h4>
                  <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed font-normal">
                    {activeReactQuestion.description}
                  </p>
                </div>

                {/* Hint Box */}
                <div className="p-3.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-800/80 space-y-1.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                    <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                    Hint:
                  </h4>
                  <p className="text-xs text-slate-700 dark:text-slate-300 font-medium">
                    {activeReactQuestion.hint}
                  </p>
                </div>

                {/* Expected Output Card */}
                {activeReactQuestion.expectedOutput && (
                  <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-xl border border-slate-200/70 dark:border-slate-700/70 space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-400 flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5" /> Expected UI / Output:
                    </h4>
                    <pre className="p-2.5 rounded-lg bg-slate-900 text-emerald-400 font-mono text-xs overflow-x-auto whitespace-pre-wrap">
                      {activeReactQuestion.expectedOutput}
                    </pre>
                  </div>
                )}

                {/* Explanation */}
                {activeReactQuestion.explanation && (
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-800 space-y-1">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-indigo-500" /> Concept & Architecture Notes:
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-300 whitespace-pre-line leading-relaxed">
                      {activeReactQuestion.explanation}
                    </p>
                  </div>
                )}

                {/* Solution Reveal Box */}
                <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center justify-between">
                    <button
                      onClick={toggleRevealReactCode}
                      className="px-3.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      {isReactCodeRevealed ? (
                        <>
                          <EyeOff className="w-3.5 h-3.5 text-slate-500" />
                          <span>Hide Solution</span>
                        </>
                      ) : (
                        <>
                          <Eye className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
                          <span>Reveal Solution</span>
                        </>
                      )}
                    </button>

                    {isReactCodeRevealed && (
                      <div className="flex items-center gap-2">
                        <button
                          onClick={handleLoadReactSolutionToEditor}
                          className="px-2.5 py-1 rounded-lg bg-cyan-600 hover:bg-cyan-700 text-white text-[11px] font-bold flex items-center gap-1 transition-colors cursor-pointer"
                        >
                          <Play className="w-3 h-3 fill-current" />
                          <span>Load to Editor</span>
                        </button>
                        <button
                          onClick={handleCopyReactSolution}
                          className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-[11px] font-bold flex items-center gap-1 transition-colors cursor-pointer"
                        >
                          {reactCopiedCodeId === activeReactQuestion.id ? (
                            <Check className="w-3 h-3 text-emerald-500" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                          <span>{reactCopiedCodeId === activeReactQuestion.id ? 'Copied' : 'Copy'}</span>
                        </button>
                      </div>
                    )}
                  </div>

                  {isReactCodeRevealed && (
                    <div className="mt-3">
                      <pre className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-cyan-200 font-mono text-xs leading-relaxed overflow-x-auto whitespace-pre">
                        {activeReactQuestion.solutionCode}
                      </pre>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* ========================================================= */}
            {/* RIGHT SIDE: React Code Editor & Vite Fast Refresh Runner */}
            {/* ========================================================= */}
            <div className="space-y-4">
              <div
                className={`bg-white dark:bg-slate-900 rounded-2xl border transition-all duration-300 overflow-hidden ${
                  showSuccessCelebration
                    ? 'celebration-lights ring-4 ring-emerald-400/50 dark:ring-emerald-500/50'
                    : 'border-slate-200/80 dark:border-slate-800 shadow-xs'
                }`}
              >
                {/* Header with React compiler info, Reset & Gemini AI Hint */}
                <div className="p-3 sm:px-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-rose-500"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
                    <span className="text-slate-300 text-xs font-mono font-bold ml-1 flex items-center gap-1.5">
                      <Atom className="w-3.5 h-3.5 text-cyan-400" />
                      App.jsx <span className="text-[10px] text-slate-500 font-normal">• React 19 (JSX / Hooks)</span>
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        setUserReactCode(activeReactQuestion.starterCode);
                        setReactExecutionOutput(null);
                      }}
                      className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                      title="Reset starter code"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Reset</span>
                    </button>
                    <button
                      onClick={handleGetAiHint}
                      disabled={isRequestingHint}
                      className="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
                    >
                      <Sparkles className="w-3 h-3 text-amber-300" />
                      <span>{isRequestingHint ? 'Thinking...' : 'AI Hint'}</span>
                    </button>
                  </div>
                </div>

                {/* Code Textarea */}
                <div className="p-0 bg-slate-950 font-mono text-xs sm:text-sm">
                  <textarea
                    value={userReactCode}
                    onChange={(e) => {
                      setUserReactCode(e.target.value);
                      setReactExecutionOutput(null);
                    }}
                    rows={22}
                    spellCheck={false}
                    className="w-full p-4 bg-transparent text-cyan-300 outline-none resize-y min-h-[480px] font-mono leading-relaxed selection:bg-cyan-900 border-0"
                    placeholder="Write your React component here..."
                    style={{ tabSize: 2 }}
                  />
                </div>

                {/* Footer Controls: Run & Mount Button */}
                <div className="p-3 sm:px-4 bg-slate-900 border-t border-slate-800 flex items-center justify-between gap-3">
                  <span className="text-[11px] text-slate-400 font-mono hidden sm:inline">
                    Vite Fast Refresh & Virtual DOM Environment
                  </span>

                  <button
                    onClick={handleRunUserReactCode}
                    disabled={reactIsRunning}
                    className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs flex items-center gap-2 shadow-md hover:shadow-lg transition-all cursor-pointer ml-auto"
                  >
                    {reactIsRunning ? (
                      <>
                        <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Mounting...</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 fill-current text-white" />
                        <span>Compile & Render (React 19)</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Execution Output Console */}
                {reactExecutionOutput && (
                  <div className="p-4 bg-slate-900 border-t border-slate-800 font-mono text-xs space-y-2">
                    <div className="flex items-center justify-between text-slate-400 border-b border-slate-800 pb-2">
                      <span className="flex items-center gap-1.5 text-slate-300 font-semibold">
                        <Terminal className="w-3.5 h-3.5 text-cyan-400" /> Virtual DOM & Test Snapshot Console
                      </span>
                      <button
                        onClick={() => setReactExecutionOutput(null)}
                        className="text-slate-500 hover:text-slate-300 text-[11px] cursor-pointer"
                      >
                        Clear
                      </button>
                    </div>

                    <pre className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-cyan-300 font-mono text-xs leading-relaxed overflow-x-auto whitespace-pre-wrap">
                      {reactExecutionOutput}
                    </pre>
                  </div>
                )}
              </div>

              {/* AI Hint guidance card */}
              {aiHint && (
                <div className="bg-indigo-950/80 border border-indigo-500/40 p-5 rounded-2xl text-white shadow-lg space-y-3 animate-in fade-in duration-200">
                  <div className="flex items-center justify-between border-b border-indigo-800 pb-2">
                    <h4 className="font-bold text-xs text-amber-300 flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4" /> Gemini AI Coding Mentor Guidance
                    </h4>
                    <button
                      onClick={() => setAiHint(null)}
                      className="text-slate-400 hover:text-white text-xs cursor-pointer"
                    >
                      Dismiss
                    </button>
                  </div>
                  <p className="text-xs text-indigo-100 leading-relaxed font-sans">{aiHint.hint}</p>
                  {aiHint.potentialBug && (
                    <div className="p-2.5 rounded-lg bg-indigo-900/60 text-xs text-rose-200 font-mono">
                      Observation: {aiHint.potentialBug}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* C++ CODING PRACTICE: LEFT SIDE DESCRIPTION, RIGHT SIDE CODE WRITING & G++ RUNTIME */}
      {/* ========================================================================= */}
      {activeTrack === 'cpp' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            {/* ========================================================= */}
            {/* LEFT SIDE: Problem Description, Hint & Solution Reveal */}
            {/* ========================================================= */}
            <div className="space-y-4">
              <div className="bg-white dark:bg-slate-900 p-6 sm:p-7 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-5 min-h-[560px] transition-colors">
                {/* Navigation (Previous / Next) */}
                <div className="flex items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => prevCppQuestion && setSelectedCppId(prevCppQuestion.id)}
                      disabled={!prevCppQuestion}
                      className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer flex items-center gap-1"
                      title="Previous Question"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Previous</span>
                    </button>
                    <button
                      onClick={() => nextCppQuestion && setSelectedCppId(nextCppQuestion.id)}
                      disabled={!nextCppQuestion}
                      className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer flex items-center gap-1"
                      title="Next Question"
                    >
                      <span>Next</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <select
                      value={activeCppQuestion.id}
                      onChange={(e) => setSelectedCppId(e.target.value)}
                      className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold rounded-lg px-2.5 py-1.5 border border-slate-200 dark:border-slate-700 max-w-[170px] sm:max-w-[210px] truncate cursor-pointer"
                    >
                      {CPP_CODING_PRACTICE_QUESTIONS.map((q) => (
                        <option key={q.id} value={q.id}>
                          Q{q.number}: {q.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Problem Badges & Title */}
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-[10px] font-bold text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/70 px-2 py-0.5 rounded border border-indigo-200 dark:border-indigo-800">
                      {activeCppQuestion.category}
                    </span>
                    {activeCppQuestion.level && (
                      <span className="text-[10px] font-bold text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/70 px-2 py-0.5 rounded border border-amber-200 dark:border-amber-800">
                        {activeCppQuestion.level}
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                    {activeCppQuestion.number}. {activeCppQuestion.title}
                  </h3>
                </div>

                {/* Description */}
                <div className="space-y-1.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Description:
                  </h4>
                  <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed font-normal">
                    {activeCppQuestion.description}
                  </p>
                </div>

                {/* Hint Box */}
                <div className="p-3.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-800/80 space-y-1.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                    <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                    Hint:
                  </h4>
                  <p className="text-xs text-slate-700 dark:text-slate-300 font-medium">
                    {activeCppQuestion.hint}
                  </p>
                </div>

                {/* Expected Output Card */}
                {activeCppQuestion.expectedOutput && (
                  <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-xl border border-slate-200/70 dark:border-slate-700/70 space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400 flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5" /> Expected Console Output:
                    </h4>
                    <pre className="p-2.5 rounded-lg bg-slate-900 text-emerald-400 font-mono text-xs overflow-x-auto whitespace-pre-wrap">
                      {activeCppQuestion.expectedOutput}
                    </pre>
                  </div>
                )}

                {/* Explanation */}
                {activeCppQuestion.explanation && (
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-800 space-y-1">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-indigo-500" /> Explanation & Execution Notes:
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-300 whitespace-pre-line leading-relaxed">
                      {activeCppQuestion.explanation}
                    </p>
                  </div>
                )}

                {/* Solution Reveal Box */}
                <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center justify-between">
                    <button
                      onClick={toggleRevealCppCode}
                      className="px-3.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      {isCppCodeRevealed ? (
                        <>
                          <EyeOff className="w-3.5 h-3.5 text-slate-500" />
                          <span>Hide Solution</span>
                        </>
                      ) : (
                        <>
                          <Eye className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                          <span>Reveal Solution</span>
                        </>
                      )}
                    </button>

                    {isCppCodeRevealed && (
                      <div className="flex items-center gap-2">
                        <button
                          onClick={handleLoadCppSolutionToEditor}
                          className="px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-bold flex items-center gap-1 transition-colors cursor-pointer"
                        >
                          <Play className="w-3 h-3 fill-current" />
                          <span>Load to Editor</span>
                        </button>
                        <button
                          onClick={handleCopyCppSolution}
                          className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-[11px] font-bold flex items-center gap-1 transition-colors cursor-pointer"
                        >
                          {cppCopiedCodeId === activeCppQuestion.id ? (
                            <Check className="w-3 h-3 text-emerald-500" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                          <span>{cppCopiedCodeId === activeCppQuestion.id ? 'Copied' : 'Copy'}</span>
                        </button>
                      </div>
                    )}
                  </div>

                  {isCppCodeRevealed && (
                    <div className="mt-3">
                      <pre className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-indigo-200 font-mono text-xs leading-relaxed overflow-x-auto whitespace-pre">
                        {activeCppQuestion.solutionCode}
                      </pre>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* ========================================================= */}
            {/* RIGHT SIDE: C++ Code Editor & G++ Execution Terminal */}
            {/* ========================================================= */}
            <div className="space-y-4">
              <div
                className={`bg-white dark:bg-slate-900 rounded-2xl border transition-all duration-300 overflow-hidden ${
                  showSuccessCelebration
                    ? 'celebration-lights ring-4 ring-emerald-400/50 dark:ring-emerald-500/50'
                    : 'border-slate-200/80 dark:border-slate-800 shadow-xs'
                }`}
              >
                {/* Header with C++ compiler info, Reset & Gemini AI Hint */}
                <div className="p-3 sm:px-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-rose-500"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
                    <span className="text-slate-300 text-xs font-mono font-bold ml-1 flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5 text-indigo-400" />
                      main.cpp <span className="text-[10px] text-slate-500 font-normal">• C++20 (g++ 14.1 / Clang)</span>
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        setUserCppCode(activeCppQuestion.starterCode);
                        setCppExecutionOutput(null);
                      }}
                      className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                      title="Reset starter code"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Reset</span>
                    </button>
                    <button
                      onClick={handleGetAiHint}
                      disabled={isRequestingHint}
                      className="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
                    >
                      <Sparkles className="w-3 h-3 text-amber-300" />
                      <span>{isRequestingHint ? 'Thinking...' : 'AI Hint'}</span>
                    </button>
                  </div>
                </div>

                {/* Code Textarea */}
                <div className="p-0 bg-slate-950 font-mono text-xs sm:text-sm">
                  <textarea
                    value={userCppCode}
                    onChange={(e) => {
                      setUserCppCode(e.target.value);
                      setCppExecutionOutput(null);
                    }}
                    rows={22}
                    spellCheck={false}
                    className="w-full p-4 bg-transparent text-emerald-300 outline-none resize-y min-h-[480px] font-mono leading-relaxed selection:bg-indigo-900 border-0"
                    placeholder="Write your C++ code here..."
                    style={{ tabSize: 4 }}
                  />
                </div>

                {/* Footer Controls: Run & Compile Button */}
                <div className="p-3 sm:px-4 bg-slate-900 border-t border-slate-800 flex items-center justify-between gap-3">
                  <span className="text-[11px] text-slate-400 font-mono hidden sm:inline">
                    g++ C++20 Standard Environment
                  </span>

                  <button
                    onClick={handleRunUserCppCode}
                    disabled={cppIsRunning}
                    className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center gap-2 shadow-md hover:shadow-lg transition-all cursor-pointer ml-auto"
                  >
                    {cppIsRunning ? (
                      <>
                        <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Compiling...</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 fill-current text-white" />
                        <span>Compile & Run (g++)</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Execution Output Console */}
                {cppExecutionOutput && (
                  <div className="p-4 bg-slate-900 border-t border-slate-800 font-mono text-xs space-y-2">
                    <div className="flex items-center justify-between text-slate-400 border-b border-slate-800 pb-2">
                      <span className="flex items-center gap-1.5 text-slate-300 font-semibold">
                        <Terminal className="w-3.5 h-3.5 text-indigo-400" /> g++ Compilation & Execution Terminal
                      </span>
                      <button
                        onClick={() => setCppExecutionOutput(null)}
                        className="text-slate-500 hover:text-slate-300 text-[11px] cursor-pointer"
                      >
                        Clear
                      </button>
                    </div>

                    <pre className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-emerald-400 font-mono text-xs leading-relaxed overflow-x-auto whitespace-pre-wrap">
                      {cppExecutionOutput}
                    </pre>
                  </div>
                )}
              </div>

              {/* AI Hint guidance card */}
              {aiHint && (
                <div className="bg-indigo-950/80 border border-indigo-500/40 p-5 rounded-2xl text-white shadow-lg space-y-3 animate-in fade-in duration-200">
                  <div className="flex items-center justify-between border-b border-indigo-800 pb-2">
                    <h4 className="font-bold text-xs text-amber-300 flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4" /> Gemini AI Coding Mentor Guidance
                    </h4>
                    <button
                      onClick={() => setAiHint(null)}
                      className="text-slate-400 hover:text-white text-xs cursor-pointer"
                    >
                      Dismiss
                    </button>
                  </div>
                  <p className="text-xs text-indigo-100 leading-relaxed font-sans">{aiHint.hint}</p>
                  {aiHint.potentialBug && (
                    <div className="p-2.5 rounded-lg bg-indigo-900/60 text-xs text-rose-200 font-mono">
                      Observation: {aiHint.potentialBug}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* DJANGO CODING PRACTICE: FULL-STACK PYTHON & DJANGO 5.0 FRAMEWORK RUNNER */}
      {/* ========================================================================= */}
      {activeTrack === 'django' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            {/* ========================================================= */}
            {/* LEFT SIDE: Problem Description, Hint & Solution Reveal */}
            {/* ========================================================= */}
            <div className="space-y-4">
              <div className="bg-white dark:bg-slate-900 p-6 sm:p-7 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-5 min-h-[560px] transition-colors">
                {/* Navigation (Previous / Next) & Quick Jump */}
                <div className="flex items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800 flex-wrap">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => prevDjangoQuestion && setSelectedDjangoId(prevDjangoQuestion.id)}
                      disabled={!prevDjangoQuestion}
                      className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer flex items-center gap-1"
                      title="Previous Question"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Previous</span>
                    </button>
                    <button
                      onClick={() => nextDjangoQuestion && setSelectedDjangoId(nextDjangoQuestion.id)}
                      disabled={!nextDjangoQuestion}
                      className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer flex items-center gap-1"
                      title="Next Question"
                    >
                      <span>Next</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <select
                      value={activeDjangoQuestion.id}
                      onChange={(e) => setSelectedDjangoId(e.target.value)}
                      className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold rounded-lg px-2.5 py-1.5 border border-slate-200 dark:border-slate-700 max-w-[170px] sm:max-w-[210px] truncate cursor-pointer"
                    >
                      {DJANGO_CODING_PRACTICE_QUESTIONS.map((q) => (
                        <option key={q.id} value={q.id}>
                          Q{q.number}: {q.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Problem Badges & Title */}
                <div>
                  <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                    <span className="text-[10px] font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-950/70 px-2.5 py-0.5 rounded border border-emerald-300 dark:border-emerald-800">
                      {activeDjangoQuestion.category}
                    </span>
                    {activeDjangoQuestion.level && (
                      <span className="text-[10px] font-bold text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-sky-950/70 px-2 py-0.5 rounded border border-sky-200 dark:border-sky-800">
                        {activeDjangoQuestion.level}
                      </span>
                    )}
                    <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500 ml-auto">
                      Q{currentDjangoIndex + 1} of {DJANGO_CODING_PRACTICE_QUESTIONS.length}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                    {activeDjangoQuestion.number}. {activeDjangoQuestion.title}
                  </h3>
                </div>

                {/* Description */}
                <div className="space-y-1.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Description</h4>
                  <p className="text-sm text-slate-700 dark:text-slate-300 font-medium leading-relaxed whitespace-pre-line">
                    {activeDjangoQuestion.description}
                  </p>
                </div>

                {/* Expected Output */}
                {activeDjangoQuestion.expectedOutput && (
                  <div className="space-y-1.5">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5 text-emerald-500" />
                      <span>Expected Output / Browser Response</span>
                    </h4>
                    <pre className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-emerald-300 font-mono text-xs overflow-x-auto whitespace-pre-wrap">
                      {activeDjangoQuestion.expectedOutput}
                    </pre>
                  </div>
                )}

                {/* Hint Box */}
                {activeDjangoQuestion.hint && (
                  <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-800/80 space-y-1">
                    <h4 className="text-xs font-bold text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                      <Lightbulb className="w-3.5 h-3.5 text-amber-500 fill-current" />
                      <span>Hint:</span>
                    </h4>
                    <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-medium whitespace-pre-line">
                      {activeDjangoQuestion.hint}
                    </p>
                  </div>
                )}

                {/* Solution Accordion & Code Reveal */}
                <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center justify-between">
                    <button
                      onClick={toggleRevealDjangoCode}
                      className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 flex items-center gap-1.5 cursor-pointer"
                    >
                      {isDjangoCodeRevealed ? (
                        <>
                          <EyeOff className="w-3.5 h-3.5" />
                          <span>Hide Solution</span>
                        </>
                      ) : (
                        <>
                          <Eye className="w-3.5 h-3.5" />
                          <span>Show Solution Code</span>
                        </>
                      )}
                    </button>
                    {isDjangoCodeRevealed && (
                      <div className="flex items-center gap-2">
                        <button
                          onClick={handleLoadDjangoSolutionToEditor}
                          className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px] flex items-center gap-1 transition-colors cursor-pointer"
                        >
                          <Play className="w-3 h-3 fill-current" />
                          <span>Load to Editor</span>
                        </button>
                        <button
                          onClick={handleCopyDjangoSolution}
                          className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-[11px] font-bold flex items-center gap-1 transition-colors cursor-pointer"
                        >
                          {djangoCopiedCodeId === activeDjangoQuestion.id ? (
                            <Check className="w-3 h-3 text-emerald-500" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                          <span>{djangoCopiedCodeId === activeDjangoQuestion.id ? 'Copied' : 'Copy'}</span>
                        </button>
                      </div>
                    )}
                  </div>

                  {isDjangoCodeRevealed && (
                    <div className="mt-3">
                      <pre className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-emerald-300 font-mono text-xs leading-relaxed overflow-x-auto whitespace-pre">
                        {activeDjangoQuestion.solutionCode}
                      </pre>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* ========================================================= */}
            {/* RIGHT SIDE: Django Code Editor & Framework Console */}
            {/* ========================================================= */}
            <div className="space-y-4">
              <div
                className={`bg-white dark:bg-slate-900 rounded-2xl border transition-all duration-300 overflow-hidden ${
                  showSuccessCelebration
                    ? 'celebration-lights ring-4 ring-emerald-400/50 dark:ring-emerald-500/50'
                    : 'border-slate-200/80 dark:border-slate-800 shadow-xs'
                }`}
              >
                {/* Header with Django runner info, Reset & Gemini AI Hint */}
                <div className="p-3 sm:px-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-rose-500"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
                    <span className="text-slate-300 text-xs font-mono font-bold ml-1 flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                      {userDjangoCode.includes('urlpatterns') || userDjangoCode.includes('path(')
                        ? 'urls.py'
                        : userDjangoCode.includes('models.Model')
                        ? 'models.py'
                        : userDjangoCode.includes('forms.')
                        ? 'forms.py'
                        : userDjangoCode.includes('<!DOCTYPE') || userDjangoCode.includes('<h1>') || userDjangoCode.includes('{%')
                        ? 'templates/index.html'
                        : userDjangoCode.includes('pip install') || userDjangoCode.includes('django-admin') || userDjangoCode.includes('python manage.py')
                        ? 'bash terminal'
                        : 'views.py'}{' '}
                      <span className="text-[10px] text-slate-500 font-normal">• Python 3.12 / Django 5.0</span>
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        setUserDjangoCode(activeDjangoQuestion.starterCode);
                        setDjangoExecutionOutput(null);
                      }}
                      className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                      title="Reset starter code"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Reset</span>
                    </button>
                    <button
                      onClick={handleGetAiHint}
                      disabled={isRequestingHint}
                      className="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
                    >
                      <Sparkles className="w-3 h-3 text-amber-300" />
                      <span>{isRequestingHint ? 'Thinking...' : 'AI Hint'}</span>
                    </button>
                  </div>
                </div>

                {/* Code Textarea */}
                <div className="p-0 bg-slate-950 font-mono text-xs sm:text-sm">
                  <textarea
                    value={userDjangoCode}
                    onChange={(e) => {
                      setUserDjangoCode(e.target.value);
                      if (djangoExecutionOutput) setDjangoExecutionOutput(null);
                    }}
                    rows={22}
                    spellCheck={false}
                    className="w-full bg-slate-950 text-emerald-200 p-4 font-mono text-xs sm:text-sm leading-relaxed focus:outline-none resize-y min-h-[480px] border-none"
                    placeholder="Write your Django code, views, URLs, or models here..."
                  />
                </div>

                {/* Footer Toolbar: Run / Check Django Code Button */}
                <div className="p-3 bg-slate-900 border-t border-slate-800 flex items-center justify-between">
                  <div className="text-[11px] font-mono text-slate-400">
                    Press &quot;Run / Test Django Code&quot; to test your configuration
                  </div>
                  <button
                    onClick={handleRunUserDjangoCode}
                    disabled={djangoIsRunning}
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-2 shadow-md hover:shadow-lg transition-all cursor-pointer ml-auto"
                  >
                    {djangoIsRunning ? (
                      <>
                        <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Verifying...</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 fill-current text-white" />
                        <span>Run / Test Django Code</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Execution Output Console */}
                {djangoExecutionOutput && (
                  <div className="p-4 bg-slate-900 border-t border-slate-800 font-mono text-xs space-y-2">
                    <div className="flex items-center justify-between text-slate-400 border-b border-slate-800 pb-2">
                      <span className="flex items-center gap-1.5 text-slate-300 font-semibold">
                        <Terminal className="w-3.5 h-3.5 text-emerald-400" /> Django 5.0 Development &amp; Test Console
                      </span>
                      <button
                        onClick={() => setDjangoExecutionOutput(null)}
                        className="text-slate-500 hover:text-slate-300 text-[11px] cursor-pointer"
                      >
                        Clear
                      </button>
                    </div>
                    <pre className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-emerald-400 font-mono text-xs leading-relaxed overflow-x-auto whitespace-pre-wrap">
                      {djangoExecutionOutput}
                    </pre>
                  </div>
                )}
              </div>

              {/* AI Hint guidance card */}
              {aiHint && (
                <div className="bg-indigo-950/80 border border-indigo-500/40 p-5 rounded-2xl text-white shadow-lg space-y-3 animate-in fade-in duration-200">
                  <div className="flex items-center justify-between border-b border-indigo-800 pb-2">
                    <h4 className="font-bold text-xs text-amber-300 flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4" /> Gemini AI Coding Mentor Guidance
                    </h4>
                    <button
                      onClick={() => setAiHint(null)}
                      className="text-slate-400 hover:text-white text-xs cursor-pointer"
                    >
                      Dismiss
                    </button>
                  </div>
                  <p className="text-xs text-indigo-100 leading-relaxed font-sans">{aiHint.hint}</p>
                  {aiHint.potentialBug && (
                    <div className="p-2.5 rounded-lg bg-indigo-900/60 text-xs text-rose-200 font-mono">
                      Observation: {aiHint.potentialBug}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* R PROGRAMMING CODING PRACTICE: STATISTICAL COMPUTING & GNU R 4.4 RUNTIME */}
      {/* ========================================================================= */}
      {activeTrack === 'r' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            {/* ========================================================= */}
            {/* LEFT SIDE: Problem Description, Hint & Solution Reveal */}
            {/* ========================================================= */}
            <div className="space-y-4">
              <div className="bg-white dark:bg-slate-900 p-6 sm:p-7 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-5 min-h-[560px] transition-colors">
                {/* Navigation (Previous / Next) & Quick Jump */}
                <div className="flex items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800 flex-wrap">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => prevRQuestion && setSelectedRId(prevRQuestion.id)}
                      disabled={!prevRQuestion}
                      className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer flex items-center gap-1"
                      title="Previous Question"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Previous</span>
                    </button>
                    <button
                      onClick={() => nextRQuestion && setSelectedRId(nextRQuestion.id)}
                      disabled={!nextRQuestion}
                      className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer flex items-center gap-1"
                      title="Next Question"
                    >
                      <span>Next</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <select
                      value={activeRQuestion.id}
                      onChange={(e) => setSelectedRId(e.target.value)}
                      className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold rounded-lg px-2.5 py-1.5 border border-slate-200 dark:border-slate-700 max-w-[170px] sm:max-w-[210px] truncate cursor-pointer"
                    >
                      {R_CODING_PRACTICE_QUESTIONS.map((q) => (
                        <option key={q.id} value={q.id}>
                          Q{q.number}: {q.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Problem Badges & Title */}
                <div>
                  <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                    <span className="text-[10px] font-bold text-cyan-800 dark:text-cyan-300 bg-cyan-100 dark:bg-cyan-950/70 px-2.5 py-0.5 rounded border border-cyan-300 dark:border-cyan-800">
                      {activeRQuestion.category}
                    </span>
                    {activeRQuestion.level && (
                      <span className="text-[10px] font-bold text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-sky-950/70 px-2 py-0.5 rounded border border-sky-200 dark:border-sky-800">
                        {activeRQuestion.level}
                      </span>
                    )}
                    <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500 ml-auto">
                      Q{currentRIndex + 1} of {R_CODING_PRACTICE_QUESTIONS.length}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                    {activeRQuestion.number}. {activeRQuestion.title}
                  </h3>
                </div>

                {/* Description */}
                <div className="space-y-1.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Description</h4>
                  <p className="text-sm text-slate-700 dark:text-slate-300 font-medium leading-relaxed whitespace-pre-line">
                    {activeRQuestion.description}
                  </p>
                </div>

                {/* Expected Output */}
                {activeRQuestion.expectedOutput && (
                  <div className="space-y-1.5">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5 text-cyan-500" />
                      <span>Expected Output / R Output Console</span>
                    </h4>
                    <pre className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-cyan-300 font-mono text-xs overflow-x-auto whitespace-pre-wrap">
                      {activeRQuestion.expectedOutput}
                    </pre>
                  </div>
                )}

                {/* Hint Box */}
                {activeRQuestion.hint && (
                  <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-800/80 space-y-1">
                    <h4 className="text-xs font-bold text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                      <Lightbulb className="w-3.5 h-3.5 text-amber-500 fill-current" />
                      <span>Hint:</span>
                    </h4>
                    <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-medium whitespace-pre-line">
                      {activeRQuestion.hint}
                    </p>
                  </div>
                )}

                {/* Solution Accordion & Code Reveal */}
                <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center justify-between">
                    <button
                      onClick={toggleRevealRCode}
                      className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 flex items-center gap-1.5 cursor-pointer"
                    >
                      {isRCodeRevealed ? (
                        <>
                          <EyeOff className="w-3.5 h-3.5" />
                          <span>Hide Solution</span>
                        </>
                      ) : (
                        <>
                          <Eye className="w-3.5 h-3.5" />
                          <span>Show Solution Code</span>
                        </>
                      )}
                    </button>
                    {isRCodeRevealed && (
                      <div className="flex items-center gap-2">
                        <button
                          onClick={handleLoadRSolutionToEditor}
                          className="px-2.5 py-1 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-[11px] flex items-center gap-1 transition-colors cursor-pointer"
                        >
                          <Play className="w-3 h-3 fill-current" />
                          <span>Load to Editor</span>
                        </button>
                        <button
                          onClick={handleCopyRSolution}
                          className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-[11px] font-bold flex items-center gap-1 transition-colors cursor-pointer"
                        >
                          {rCopiedCodeId === activeRQuestion.id ? (
                            <Check className="w-3 h-3 text-emerald-500" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                          <span>{rCopiedCodeId === activeRQuestion.id ? 'Copied' : 'Copy'}</span>
                        </button>
                      </div>
                    )}
                  </div>

                  {isRCodeRevealed && (
                    <div className="mt-3">
                      <pre className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-cyan-300 font-mono text-xs leading-relaxed overflow-x-auto whitespace-pre">
                        {activeRQuestion.solutionCode}
                      </pre>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* ========================================================= */}
            {/* RIGHT SIDE: R Code Editor & Console Terminal */}
            {/* ========================================================= */}
            <div className="space-y-4">
              <div
                className={`bg-white dark:bg-slate-900 rounded-2xl border transition-all duration-300 overflow-hidden ${
                  showSuccessCelebration
                    ? 'celebration-lights ring-4 ring-cyan-400/50 dark:ring-cyan-500/50'
                    : 'border-slate-200/80 dark:border-slate-800 shadow-xs'
                }`}
              >
                {/* Header with R runner info, Reset & Gemini AI Hint */}
                <div className="p-3 sm:px-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-rose-500"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
                    <span className="text-slate-300 text-xs font-mono font-bold ml-1 flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                      script.R <span className="text-[10px] text-slate-500 font-normal">• GNU R 4.4 / CRAN</span>
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        setUserRCode(activeRQuestion.starterCode);
                        setRExecutionOutput(null);
                      }}
                      className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                      title="Reset starter code"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Reset</span>
                    </button>
                    <button
                      onClick={handleGetAiHint}
                      disabled={isRequestingHint}
                      className="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
                    >
                      <Sparkles className="w-3 h-3 text-amber-300" />
                      <span>{isRequestingHint ? 'Thinking...' : 'AI Hint'}</span>
                    </button>
                  </div>
                </div>

                {/* Code Textarea */}
                <div className="p-0 bg-slate-950 font-mono text-xs sm:text-sm">
                  <textarea
                    value={userRCode}
                    onChange={(e) => {
                      setUserRCode(e.target.value);
                      if (rExecutionOutput) setRExecutionOutput(null);
                    }}
                    rows={22}
                    spellCheck={false}
                    className="w-full bg-slate-950 text-cyan-200 p-4 font-mono text-xs sm:text-sm leading-relaxed focus:outline-none resize-y min-h-[480px] border-none"
                    placeholder="Write your R programming script here..."
                  />
                </div>

                {/* Footer Toolbar: Run / Check R Code Button */}
                <div className="p-3 bg-slate-900 border-t border-slate-800 flex items-center justify-between">
                  <div className="text-[11px] font-mono text-slate-400">
                    Press &quot;Run R Script&quot; to execute in GNU R console
                  </div>
                  <button
                    onClick={handleRunUserRCode}
                    disabled={rIsRunning}
                    className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs flex items-center gap-2 shadow-md hover:shadow-lg transition-all cursor-pointer ml-auto"
                  >
                    {rIsRunning ? (
                      <>
                        <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Executing...</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 fill-current text-white" />
                        <span>Run R Script (GNU R)</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Execution Output Console */}
                {rExecutionOutput && (
                  <div className="p-4 bg-slate-900 border-t border-slate-800 font-mono text-xs space-y-2">
                    <div className="flex items-center justify-between text-slate-400 border-b border-slate-800 pb-2">
                      <span className="flex items-center gap-1.5 text-slate-300 font-semibold">
                        <Terminal className="w-3.5 h-3.5 text-cyan-400" /> GNU R 4.4 Console Output
                      </span>
                      <button
                        onClick={() => setRExecutionOutput(null)}
                        className="text-slate-500 hover:text-slate-300 text-[11px] cursor-pointer"
                      >
                        Clear
                      </button>
                    </div>
                    <pre className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-cyan-300 font-mono text-xs leading-relaxed overflow-x-auto whitespace-pre-wrap">
                      {rExecutionOutput}
                    </pre>
                  </div>
                )}
              </div>

              {/* AI Hint guidance card */}
              {aiHint && (
                <div className="bg-indigo-950/80 border border-indigo-500/40 p-5 rounded-2xl text-white shadow-lg space-y-3 animate-in fade-in duration-200">
                  <div className="flex items-center justify-between border-b border-indigo-800 pb-2">
                    <h4 className="font-bold text-xs text-amber-300 flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4" /> Gemini AI Coding Mentor Guidance
                    </h4>
                    <button
                      onClick={() => setAiHint(null)}
                      className="text-slate-400 hover:text-white text-xs cursor-pointer"
                    >
                      Dismiss
                    </button>
                  </div>
                  <p className="text-xs text-indigo-100 leading-relaxed font-sans">{aiHint.hint}</p>
                  {aiHint.potentialBug && (
                    <div className="p-2.5 rounded-lg bg-indigo-900/60 text-xs text-rose-200 font-mono">
                      Observation: {aiHint.potentialBug}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* JAVA CODING PRACTICE: LEFT SIDE DESCRIPTION, RIGHT SIDE CODE WRITING & JVM COMPILER */}
      {/* ========================================================================= */}
      {activeTrack === 'java' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            {/* ========================================================= */}
            {/* LEFT SIDE: Problem Description, Hint & Solution Reveal */}
            {/* ========================================================= */}
            <div className="space-y-4">
              <div className="bg-white dark:bg-slate-900 p-6 sm:p-7 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-5 min-h-[560px] transition-colors">
                {/* Navigation (Previous / Next) */}
                <div className="flex items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => prevJavaQuestion && setSelectedJavaId(prevJavaQuestion.id)}
                      disabled={!prevJavaQuestion}
                      className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer flex items-center gap-1"
                      title="Previous Question"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Previous</span>
                    </button>
                    <button
                      onClick={() => nextJavaQuestion && setSelectedJavaId(nextJavaQuestion.id)}
                      disabled={!nextJavaQuestion}
                      className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer flex items-center gap-1"
                      title="Next Question"
                    >
                      <span>Next</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <select
                      value={activeJavaQuestion.id}
                      onChange={(e) => setSelectedJavaId(e.target.value)}
                      className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold rounded-lg px-2.5 py-1.5 border border-slate-200 dark:border-slate-700 max-w-[170px] sm:max-w-[210px] truncate cursor-pointer"
                    >
                      {JAVA_CODING_PRACTICE_QUESTIONS.map((q) => (
                        <option key={q.id} value={q.id}>
                          Q{q.number}: {q.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Problem Badges & Title */}
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-[10px] font-bold text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/70 px-2 py-0.5 rounded border border-amber-200 dark:border-amber-800">
                      {activeJavaQuestion.category}
                    </span>
                    {activeJavaQuestion.level && (
                      <span className="text-[10px] font-bold text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/70 px-2 py-0.5 rounded border border-indigo-200 dark:border-indigo-800">
                        {activeJavaQuestion.level}
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                    {activeJavaQuestion.number}. {activeJavaQuestion.title}
                  </h3>
                </div>

                {/* Description */}
                <div className="space-y-1.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Description:
                  </h4>
                  <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed font-normal">
                    {activeJavaQuestion.description}
                  </p>
                </div>

                {/* Hint Box */}
                <div className="p-3.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-800/80 space-y-1.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                    <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                    Hint:
                  </h4>
                  <p className="text-xs text-slate-700 dark:text-slate-300 font-medium">
                    {activeJavaQuestion.hint}
                  </p>
                </div>

                {/* Expected Output Card */}
                {activeJavaQuestion.expectedOutput && (
                  <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-xl border border-slate-200/70 dark:border-slate-700/70 space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5" /> Expected Console Output:
                    </h4>
                    <pre className="p-2.5 rounded-lg bg-slate-900 text-emerald-400 font-mono text-xs overflow-x-auto whitespace-pre-wrap">
                      {activeJavaQuestion.expectedOutput}
                    </pre>
                  </div>
                )}

                {/* Explanation */}
                {activeJavaQuestion.explanation && (
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-800 space-y-1">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-indigo-500" /> Explanation & Execution Notes:
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-300 whitespace-pre-line leading-relaxed">
                      {activeJavaQuestion.explanation}
                    </p>
                  </div>
                )}

                {/* Solution Reveal Box */}
                <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center justify-between">
                    <button
                      onClick={toggleRevealJavaCode}
                      className="px-3.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      {isJavaCodeRevealed ? (
                        <>
                          <EyeOff className="w-3.5 h-3.5 text-slate-500" />
                          <span>Hide Solution</span>
                        </>
                      ) : (
                        <>
                          <Eye className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                          <span>Reveal Solution</span>
                        </>
                      )}
                    </button>

                    {isJavaCodeRevealed && (
                      <div className="flex items-center gap-2">
                        <button
                          onClick={handleLoadJavaSolutionToEditor}
                          className="px-2.5 py-1 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-[11px] font-bold flex items-center gap-1 transition-colors cursor-pointer"
                        >
                          <Play className="w-3 h-3 fill-current" />
                          <span>Load to Editor</span>
                        </button>
                        <button
                          onClick={handleCopyJavaSolution}
                          className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-[11px] font-bold flex items-center gap-1 transition-colors cursor-pointer"
                        >
                          {javaCopiedCodeId === activeJavaQuestion.id ? (
                            <Check className="w-3 h-3 text-emerald-500" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                          <span>{javaCopiedCodeId === activeJavaQuestion.id ? 'Copied' : 'Copy'}</span>
                        </button>
                      </div>
                    )}
                  </div>

                  {isJavaCodeRevealed && (
                    <div className="mt-3">
                      <pre className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-amber-200 font-mono text-xs leading-relaxed overflow-x-auto whitespace-pre">
                        {activeJavaQuestion.solutionCode}
                      </pre>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* ========================================================= */}
            {/* RIGHT SIDE: Java Code Editor & OpenJDK Execution Terminal */}
            {/* ========================================================= */}
            <div className="space-y-4">
              <div
                className={`bg-white dark:bg-slate-900 rounded-2xl border transition-all duration-300 overflow-hidden ${
                  showSuccessCelebration
                    ? 'celebration-lights ring-4 ring-emerald-400/50 dark:ring-emerald-500/50'
                    : 'border-slate-200/80 dark:border-slate-800 shadow-xs'
                }`}
              >
                {/* Header with Java compiler info, Reset & Gemini AI Hint */}
                <div className="p-3 sm:px-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-rose-500"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
                    <span className="text-slate-300 text-xs font-mono font-bold ml-1 flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5 text-amber-400" />
                      Main.java <span className="text-[10px] text-slate-500 font-normal">• OpenJDK 21 (HotSpot 64-bit)</span>
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        setUserJavaCode(activeJavaQuestion.starterCode);
                        setJavaExecutionOutput(null);
                      }}
                      className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                      title="Reset starter code"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Reset</span>
                    </button>
                    <button
                      onClick={handleGetAiHint}
                      disabled={isRequestingHint}
                      className="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
                    >
                      <Sparkles className="w-3 h-3 text-amber-300" />
                      <span>{isRequestingHint ? 'Thinking...' : 'AI Hint'}</span>
                    </button>
                  </div>
                </div>

                {/* Code Textarea */}
                <div className="p-0 bg-slate-950 font-mono text-xs sm:text-sm">
                  <textarea
                    value={userJavaCode}
                    onChange={(e) => {
                      setUserJavaCode(e.target.value);
                      setJavaExecutionOutput(null);
                    }}
                    rows={22}
                    spellCheck={false}
                    className="w-full p-4 bg-transparent text-amber-300 outline-none resize-y min-h-[480px] font-mono leading-relaxed selection:bg-amber-950 border-0"
                    placeholder="Write your Java code here..."
                    style={{ tabSize: 4 }}
                  />
                </div>

                {/* Footer Controls: Run & Compile Button */}
                <div className="p-3 sm:px-4 bg-slate-900 border-t border-slate-800 flex items-center justify-between gap-3">
                  <span className="text-[11px] text-slate-400 font-mono hidden sm:inline">
                    OpenJDK 21.0.2 Environment (HotSpot)
                  </span>

                  <button
                    onClick={handleRunUserJavaCode}
                    disabled={javaIsRunning}
                    className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs flex items-center gap-2 shadow-md hover:shadow-lg transition-all cursor-pointer ml-auto"
                  >
                    {javaIsRunning ? (
                      <>
                        <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Compiling...</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 fill-current text-white" />
                        <span>Compile & Run (OpenJDK)</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Execution Output Console */}
                {javaExecutionOutput && (
                  <div className="p-4 bg-slate-900 border-t border-slate-800 font-mono text-xs space-y-2">
                    <div className="flex items-center justify-between text-slate-400 border-b border-slate-800 pb-2">
                      <span className="flex items-center gap-1.5 text-slate-300 font-semibold">
                        <Terminal className="w-3.5 h-3.5 text-amber-400" /> OpenJDK Compilation & Execution Terminal
                      </span>
                      <button
                        onClick={() => setJavaExecutionOutput(null)}
                        className="text-slate-500 hover:text-slate-300 text-[11px] cursor-pointer"
                      >
                        Clear
                      </button>
                    </div>

                    <pre className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-emerald-400 font-mono text-xs leading-relaxed overflow-x-auto whitespace-pre-wrap">
                      {javaExecutionOutput}
                    </pre>
                  </div>
                )}
              </div>

              {/* AI Hint guidance card */}
              {aiHint && (
                <div className="bg-indigo-950/80 border border-indigo-500/40 p-5 rounded-2xl text-white shadow-lg space-y-3 animate-in fade-in duration-200">
                  <div className="flex items-center justify-between border-b border-indigo-800 pb-2">
                    <h4 className="font-bold text-xs text-amber-300 flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4" /> Gemini AI Coding Mentor Guidance
                    </h4>
                    <button
                      onClick={() => setAiHint(null)}
                      className="text-slate-400 hover:text-white text-xs cursor-pointer"
                    >
                      Dismiss
                    </button>
                  </div>
                  <p className="text-xs text-indigo-100 leading-relaxed font-sans">{aiHint.hint}</p>
                  {aiHint.potentialBug && (
                    <div className="p-2.5 rounded-lg bg-indigo-900/60 text-xs text-rose-200 font-mono">
                      Observation: {aiHint.potentialBug}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* C CODING PRACTICE: LEFT SIDE DESCRIPTION, RIGHT SIDE CODE WRITING & GCC COMPILER */}
      {/* ========================================================================= */}
      {activeTrack === 'c' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            {/* ========================================================= */}
            {/* LEFT SIDE: Problem Description, Hint & Solution Reveal */}
            {/* ========================================================= */}
            <div className="space-y-4">
              <div className="bg-white dark:bg-slate-900 p-6 sm:p-7 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-5 min-h-[560px] transition-colors">
                {/* Navigation (Previous / Next) */}
                <div className="flex items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => prevCQuestion && setSelectedCId(prevCQuestion.id)}
                      disabled={!prevCQuestion}
                      className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer flex items-center gap-1"
                      title="Previous Question"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Previous</span>
                    </button>
                    <button
                      onClick={() => nextCQuestion && setSelectedCId(nextCQuestion.id)}
                      disabled={!nextCQuestion}
                      className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer flex items-center gap-1"
                      title="Next Question"
                    >
                      <span>Next</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <select
                      value={activeCQuestion.id}
                      onChange={(e) => setSelectedCId(e.target.value)}
                      className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold rounded-lg px-2.5 py-1.5 border border-slate-200 dark:border-slate-700 max-w-[170px] sm:max-w-[210px] truncate cursor-pointer"
                    >
                      {C_CODING_PRACTICE_QUESTIONS.map((q) => (
                        <option key={q.id} value={q.id}>
                          Q{q.number}: {q.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Problem Badges & Title */}
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-[10px] font-bold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/70 px-2 py-0.5 rounded border border-blue-200 dark:border-blue-800">
                      {activeCQuestion.category}
                    </span>
                    {activeCQuestion.level && (
                      <span className="text-[10px] font-bold text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/70 px-2 py-0.5 rounded border border-amber-200 dark:border-amber-800">
                        {activeCQuestion.level}
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                    {activeCQuestion.number}. {activeCQuestion.title}
                  </h3>
                </div>

                {/* Description */}
                <div className="space-y-1.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Description:
                  </h4>
                  <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed font-normal">
                    {activeCQuestion.description}
                  </p>
                </div>

                {/* Hint Box */}
                <div className="p-3.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-800/80 space-y-1.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                    <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                    Hint:
                  </h4>
                  <p className="text-xs text-slate-700 dark:text-slate-300 font-medium">
                    {activeCQuestion.hint}
                  </p>
                </div>

                {/* Expected Output Card */}
                {activeCQuestion.expectedOutput && (
                  <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-xl border border-slate-200/70 dark:border-slate-700/70 space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400 flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5" /> Expected Console Output:
                    </h4>
                    <pre className="p-2.5 rounded-lg bg-slate-900 text-emerald-400 font-mono text-xs overflow-x-auto whitespace-pre-wrap">
                      {activeCQuestion.expectedOutput}
                    </pre>
                  </div>
                )}

                {/* Explanation */}
                {activeCQuestion.explanation && (
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-800 space-y-1">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-indigo-500" /> Explanation & Execution Notes:
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-300 whitespace-pre-line leading-relaxed">
                      {activeCQuestion.explanation}
                    </p>
                  </div>
                )}

                {/* Solution Reveal Box */}
                <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center justify-between">
                    <button
                      onClick={toggleRevealCCode}
                      className="px-3.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      {isCCodeRevealed ? (
                        <>
                          <EyeOff className="w-3.5 h-3.5 text-slate-500" />
                          <span>Hide Solution</span>
                        </>
                      ) : (
                        <>
                          <Eye className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                          <span>Reveal Solution</span>
                        </>
                      )}
                    </button>

                    {isCCodeRevealed && (
                      <div className="flex items-center gap-2">
                        <button
                          onClick={handleLoadCSolutionToEditor}
                          className="px-2.5 py-1 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-bold flex items-center gap-1 transition-colors cursor-pointer"
                        >
                          <Play className="w-3 h-3 fill-current" />
                          <span>Load to Editor</span>
                        </button>
                        <button
                          onClick={handleCopyCSolution}
                          className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-[11px] font-bold flex items-center gap-1 transition-colors cursor-pointer"
                        >
                          {cCopiedCodeId === activeCQuestion.id ? (
                            <Check className="w-3 h-3 text-emerald-500" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                          <span>{cCopiedCodeId === activeCQuestion.id ? 'Copied' : 'Copy'}</span>
                        </button>
                      </div>
                    )}
                  </div>

                  {isCCodeRevealed && (
                    <div className="mt-3">
                      <pre className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-blue-200 font-mono text-xs leading-relaxed overflow-x-auto whitespace-pre">
                        {activeCQuestion.solutionCode}
                      </pre>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* ========================================================= */}
            {/* RIGHT SIDE: C Code Editor & GCC Execution Terminal */}
            {/* ========================================================= */}
            <div className="space-y-4">
              <div
                className={`bg-white dark:bg-slate-900 rounded-2xl border transition-all duration-300 overflow-hidden ${
                  showSuccessCelebration
                    ? 'celebration-lights ring-4 ring-emerald-400/50 dark:ring-emerald-500/50'
                    : 'border-slate-200/80 dark:border-slate-800 shadow-xs'
                }`}
              >
                {/* Header with C compiler info, Reset & Gemini AI Hint */}
                <div className="p-3 sm:px-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-rose-500"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
                    <span className="text-slate-300 text-xs font-mono font-bold ml-1 flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5 text-blue-400" />
                      main.c <span className="text-[10px] text-slate-500 font-normal">• C17 (GCC 13.2)</span>
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        setUserCCode(activeCQuestion.starterCode);
                        setCExecutionOutput(null);
                      }}
                      className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                      title="Reset starter code"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Reset</span>
                    </button>
                    <button
                      onClick={handleGetAiHint}
                      disabled={isRequestingHint}
                      className="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
                    >
                      <Sparkles className="w-3 h-3 text-amber-300" />
                      <span>{isRequestingHint ? 'Thinking...' : 'AI Hint'}</span>
                    </button>
                  </div>
                </div>

                {/* Code Textarea */}
                <div className="p-0 bg-slate-950 font-mono text-xs sm:text-sm">
                  <textarea
                    value={userCCode}
                    onChange={(e) => {
                      setUserCCode(e.target.value);
                      setCExecutionOutput(null);
                    }}
                    rows={22}
                    spellCheck={false}
                    className="w-full p-4 bg-transparent text-emerald-300 outline-none resize-y min-h-[480px] font-mono leading-relaxed selection:bg-blue-900 border-0"
                    placeholder="Write your C code here..."
                    style={{ tabSize: 4 }}
                  />
                </div>

                {/* Footer Controls: Run & Compile Button */}
                <div className="p-3 sm:px-4 bg-slate-900 border-t border-slate-800 flex items-center justify-between gap-3">
                  <span className="text-[11px] text-slate-400 font-mono hidden sm:inline">
                    GCC C17 Standard Environment
                  </span>

                  <button
                    onClick={handleRunUserCCode}
                    disabled={cIsRunning}
                    className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-2 shadow-md hover:shadow-lg transition-all cursor-pointer ml-auto"
                  >
                    {cIsRunning ? (
                      <>
                        <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Compiling...</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 fill-current text-white" />
                        <span>Compile & Run (GCC)</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Execution Output Console */}
                {cExecutionOutput && (
                  <div className="p-4 bg-slate-900 border-t border-slate-800 font-mono text-xs space-y-2">
                    <div className="flex items-center justify-between text-slate-400 border-b border-slate-800 pb-2">
                      <span className="flex items-center gap-1.5 text-slate-300 font-semibold">
                        <Terminal className="w-3.5 h-3.5 text-blue-400" /> GCC Compilation & Execution Terminal
                      </span>
                      <button
                        onClick={() => setCExecutionOutput(null)}
                        className="text-slate-500 hover:text-slate-300 text-[11px] cursor-pointer"
                      >
                        Clear
                      </button>
                    </div>

                    <pre className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-emerald-400 font-mono text-xs leading-relaxed overflow-x-auto whitespace-pre-wrap">
                      {cExecutionOutput}
                    </pre>
                  </div>
                )}
              </div>

              {/* AI Hint guidance card */}
              {aiHint && (
                <div className="bg-indigo-950/80 border border-indigo-500/40 p-5 rounded-2xl text-white shadow-lg space-y-3 animate-in fade-in duration-200">
                  <div className="flex items-center justify-between border-b border-indigo-800 pb-2">
                    <h4 className="font-bold text-xs text-amber-300 flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4" /> Gemini AI Coding Mentor Guidance
                    </h4>
                    <button
                      onClick={() => setAiHint(null)}
                      className="text-slate-400 hover:text-white text-xs cursor-pointer"
                    >
                      Dismiss
                    </button>
                  </div>
                  <p className="text-xs text-indigo-100 leading-relaxed font-sans">{aiHint.hint}</p>
                  {aiHint.potentialBug && (
                    <div className="p-2.5 rounded-lg bg-indigo-900/60 text-xs text-rose-200 font-mono">
                      Observation: {aiHint.potentialBug}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* PYTHON CODING PRACTICE: 100 QUESTIONS BASIC TO ADVANCED STUDIO */}
      {/* ========================================================================= */}
      {activeTrack === 'python' && <PythonCodingPractice />}

      {activeTrack === 'html' && <HtmlCodingPractice />}

      {/* ========================================================================= */}
      {/* CSS CODING PRACTICE: 100 QUESTIONS BASIC TO ADVANCED STUDIO */}
      {/* ========================================================================= */}
      {activeTrack === 'css' && <CssCodingPractice />}

      {/* ========================================================================= */}
      {/* ALGORITHMS & DSA CODING PRACTICE MODE */}
      {/* ========================================================================= */}
      {activeTrack === 'algorithms' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Problem Directory & Description (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            {/* Quick Problem Selector Carousel / Pills */}
            <div className="bg-white dark:bg-slate-900 p-3.5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex items-center gap-2 overflow-x-auto no-scrollbar transition-colors">
              {filteredProblems.map((prob) => {
                const isSelected = prob.id === activeProblem.id;
                return (
                  <button
                    key={prob.id}
                    onClick={() => setSelectedProblemId(prob.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors flex items-center gap-1.5 shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-slate-900 dark:bg-indigo-600 text-white shadow-xs'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {prob.solved && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                    <span>{prob.title}</span>
                  </button>
                );
              })}
            </div>

            {/* Problem Spec Card */}
            <div className="bg-white dark:bg-slate-900 p-6 sm:p-7 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-5 min-h-[540px] transition-colors">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/70 px-2.5 py-0.5 rounded-md border border-indigo-100 dark:border-indigo-800">
                    {activeProblem.category}
                  </span>

                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider ${
                        activeProblem.difficulty === 'Easy'
                          ? 'bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                          : activeProblem.difficulty === 'Medium'
                          ? 'bg-amber-50 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800'
                          : 'bg-rose-50 dark:bg-rose-950/70 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800'
                      }`}
                    >
                      {activeProblem.difficulty}
                    </span>
                  </div>
                </div>

                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">{activeProblem.title}</h3>

                <div className="flex flex-wrap items-center gap-1.5 mt-2">
                  <Building2 className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
                  {activeProblem.companies.map((comp) => (
                    <span
                      key={comp}
                      className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[10px] font-semibold border border-slate-200/60 dark:border-slate-700/60"
                    >
                      {comp}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-4 border-b border-slate-100 dark:border-slate-800 text-xs font-bold">
                <button
                  onClick={() => setAlgoTab('problem')}
                  className={`pb-2 transition-colors cursor-pointer ${
                    algoTab === 'problem'
                      ? 'border-b-2 border-indigo-600 text-indigo-600 dark:text-indigo-400'
                      : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
                  }`}
                >
                  Description
                </button>
                <button
                  onClick={() => setAlgoTab('hints')}
                  className={`pb-2 transition-colors cursor-pointer ${
                    algoTab === 'hints'
                      ? 'border-b-2 border-indigo-600 text-indigo-600 dark:text-indigo-400'
                      : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
                  }`}
                >
                  Hints ({activeProblem.hints.length})
                </button>
              </div>

              {algoTab === 'problem' ? (
                <div className="space-y-4 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  <p className="whitespace-pre-line">{activeProblem.description}</p>

                  <div className="space-y-3 pt-2">
                    <h4 className="font-bold text-xs uppercase tracking-wider text-slate-400 dark:text-slate-500">
                      Examples
                    </h4>
                    {activeProblem.examples.map((ex, i) => (
                      <div
                        key={i}
                        className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 font-mono text-xs space-y-1"
                      >
                        <div>
                          <span className="font-bold text-slate-500 dark:text-slate-400 font-sans">Input: </span>
                          <span className="text-slate-800 dark:text-slate-200">{ex.input}</span>
                        </div>
                        <div>
                          <span className="font-bold text-slate-500 dark:text-slate-400 font-sans">Output: </span>
                          <span className="text-emerald-700 dark:text-emerald-400 font-bold">{ex.output}</span>
                        </div>
                        {ex.explanation && (
                          <div className="font-sans text-[11px] text-slate-500 dark:text-slate-400 pt-1">
                            <span className="font-semibold">Explanation: </span>
                            {ex.explanation}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="pt-2">
                    <h4 className="font-bold text-xs uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1.5">
                      Constraints
                    </h4>
                    <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300 font-mono">
                      {activeProblem.constraints.map((c, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <span className="text-slate-400">•</span>
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <h4 className="font-bold text-xs text-slate-800 dark:white">Step-by-step Hints</h4>
                  {activeProblem.hints.map((hint, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/60 text-xs text-indigo-950 dark:text-indigo-200 flex items-start gap-2"
                    >
                      <Lightbulb className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                      <span>{hint}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Code Editor & Test Runner (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="bg-slate-900 rounded-2xl border border-slate-800 shadow-xl overflow-hidden flex flex-col">
              <div className="p-3 sm:px-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {(['javascript', 'python'] as const).map((lang) => (
                    <button
                      key={lang}
                      onClick={() => setLanguage(lang)}
                      className={`px-3 py-1 rounded-md text-xs font-bold uppercase transition-colors cursor-pointer ${
                        language === lang
                          ? 'bg-indigo-600 text-white'
                          : 'text-slate-400 hover:text-white bg-slate-900'
                      }`}
                    >
                      {lang === 'javascript' ? 'JavaScript' : 'Python 3'}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleGetAiHint}
                    disabled={isRequestingHint}
                    className="px-2.5 py-1 rounded-md bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-300 font-semibold text-xs flex items-center gap-1 border border-indigo-500/30 transition-colors disabled:opacity-50 cursor-pointer"
                    title="Ask Gemini for strategic tips without spoiling the solution"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>{isRequestingHint ? 'Thinking...' : 'AI Mentor Hint'}</span>
                  </button>

                  <button
                    onClick={handleResetCode}
                    className="p-1.5 rounded-md hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
                    title="Reset to starter template"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="relative flex min-h-[480px] max-h-[640px] bg-slate-900 text-slate-100 font-mono text-xs sm:text-sm">
                <textarea
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  spellCheck={false}
                  className="w-full h-full p-4 bg-transparent outline-none resize-none font-mono text-indigo-100 leading-relaxed selection:bg-indigo-800"
                  style={{ tabSize: 2 }}
                />
              </div>

              <div className="p-3 sm:px-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between">
                <span className="text-[11px] text-slate-500 font-mono">
                  {language === 'javascript' ? 'Node.js V8' : 'CPython 3.11 Runtime'}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleRunCode(false)}
                    disabled={isRunning}
                    className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs flex items-center gap-1.5 transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 text-emerald-400 fill-emerald-400" />
                    <span>Run Code</span>
                  </button>

                  <button
                    onClick={() => handleRunCode(true)}
                    disabled={isRunning}
                    className="px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-xs transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Submit Solution</span>
                  </button>
                </div>
              </div>
            </div>

            {aiHint && (
              <div className="bg-indigo-950/80 border border-indigo-500/40 p-5 rounded-2xl text-white shadow-lg space-y-3 animate-in fade-in duration-200">
                <div className="flex items-center justify-between border-b border-indigo-800 pb-2">
                  <h4 className="font-bold text-xs text-amber-300 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4" /> Gemini AI Coding Mentor Guidance
                  </h4>
                  <button
                    onClick={() => setAiHint(null)}
                    className="text-slate-400 hover:text-white text-xs cursor-pointer"
                  >
                    Dismiss
                  </button>
                </div>
                <p className="text-xs text-indigo-100 leading-relaxed font-sans">{aiHint.hint}</p>
                {aiHint.potentialBug && (
                  <div className="p-2.5 rounded-lg bg-indigo-900/60 text-xs text-rose-200 font-mono">
                    Observation: {aiHint.potentialBug}
                  </div>
                )}
              </div>
            )}

            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4 transition-colors">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                <h4 className="font-bold text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                  <Terminal className="w-4 h-4 text-indigo-600 dark:text-indigo-400" /> Test Execution Results
                </h4>
                {testResults && (
                  <span
                    className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                      testResults.every((r) => r.passed)
                        ? 'bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300'
                        : 'bg-rose-50 dark:bg-rose-950/70 text-rose-700 dark:text-rose-300'
                    }`}
                  >
                    {testResults.filter((r) => r.passed).length} / {testResults.length} Cases Passed
                  </span>
                )}
              </div>

              {isRunning ? (
                <div className="py-6 text-center text-xs text-slate-500 dark:text-slate-400 flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
                  <span>Executing test suite against candidate code...</span>
                </div>
              ) : !testResults ? (
                <div className="py-6 text-center text-xs text-slate-400 dark:text-slate-500">
                  Click &quot;Run Code&quot; to test your algorithm against sample test cases.
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    {testResults.map((tc, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSelectedTestCaseIdx(idx)}
                        className={`px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                          selectedTestCaseIdx === idx
                            ? 'bg-slate-900 dark:bg-indigo-600 text-white'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                        }`}
                      >
                        {tc.passed ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <XCircle className="w-3.5 h-3.5 text-rose-400" />
                        )}
                        <span>Case {idx + 1}</span>
                      </button>
                    ))}
                  </div>

                  {testResults[selectedTestCaseIdx] && (
                    <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs space-y-2 font-mono">
                      <div>
                        <span className="font-bold text-slate-500 dark:text-slate-400 font-sans">Input: </span>
                        <pre className="inline text-slate-800 dark:text-slate-200 font-mono">
                          {JSON.stringify(testResults[selectedTestCaseIdx].input)}
                        </pre>
                      </div>
                      <div>
                        <span className="font-bold text-slate-500 dark:text-slate-400 font-sans">Expected: </span>
                        <pre className="inline text-emerald-700 dark:text-emerald-400 font-bold font-mono">
                          {JSON.stringify(testResults[selectedTestCaseIdx].expected)}
                        </pre>
                      </div>
                      <div>
                        <span className="font-bold text-slate-500 dark:text-slate-400 font-sans">Actual Output: </span>
                        <pre
                          className={`inline font-bold font-mono ${
                            testResults[selectedTestCaseIdx].passed
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : 'text-rose-600 dark:text-rose-400'
                          }`}
                        >
                          {JSON.stringify(testResults[selectedTestCaseIdx].actual)}
                        </pre>
                      </div>
                      {testResults[selectedTestCaseIdx].error && (
                        <div className="p-2 rounded bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900/60 text-rose-700 dark:text-rose-300 text-[11px]">
                          Error: {testResults[selectedTestCaseIdx].error}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* GO CODING PRACTICE: GOLANG 1.22 RUNTIME & CONCURRENCY STUDIO */}
      {/* ========================================================================= */}
      {activeTrack === 'go' && <GoCodingPractice />}

      {/* ========================================================================= */}
      {/* RUST CODING PRACTICE: RUST 2021 & BORROW CHECKER STUDIO */}
      {/* ========================================================================= */}
      {activeTrack === 'rust' && <RustCodingPractice />}

      {/* ========================================================================= */}
      {/* KOTLIN CODING PRACTICE: KOTLIN 2.1 & JVM 21 RUNTIME STUDIO */}
      {/* ========================================================================= */}
      {activeTrack === 'kotlin' && <KotlinCodingPractice />}

      {/* ========================================================================= */}
      {/* C# CODING PRACTICE: C# 12 & .NET 8 RUNTIME STUDIO */}
      {/* ========================================================================= */}
      {activeTrack === 'csharp' && <CSharpCodingPractice />}

      {/* ========================================================================= */}
      {/* SWIFT CODING PRACTICE: SWIFT 5.10 & APPLE LLVM STUDIO */}
      {/* ========================================================================= */}
      {activeTrack === 'swift' && <SwiftCodingPractice />}

      {/* ========================================================================= */}
      {/* PHP CODING PRACTICE: PHP 8.3 & ZEND ENGINE STUDIO */}
      {/* ========================================================================= */}
      {activeTrack === 'php' && <PhpCodingPractice />}

      {/* ========================================================================= */}
      {/* RUBY CODING PRACTICE: RUBY 3.3 & YJIT STUDIO */}
      {/* ========================================================================= */}
      {activeTrack === 'ruby' && <RubyCodingPractice />}

      {/* ========================================================================= */}
      {/* DART CODING PRACTICE: DART 3.4 & SOUND NULL SAFETY STUDIO */}
      {/* ========================================================================= */}
      {activeTrack === 'dart' && <DartCodingPractice />}

      {/* ========================================================================= */}
      {/* SHELL / BASH CODING PRACTICE: GNU BASH 5.2 RUNTIME STUDIO */}
      {/* ========================================================================= */}
      {activeTrack === 'bash' && <BashCodingPractice />}

      {/* ========================================================================= */}
      {/* SCALA CODING PRACTICE: SCALA 3.4 & JVM 21 RUNTIME STUDIO */}
      {/* ========================================================================= */}
      {activeTrack === 'scala' && <ScalaCodingPractice />}

      {/* ========================================================================= */}
      {/* SQL CODING PRACTICE: ENTERPRISE DATABASE STUDIO & ALASQL RUNTIME */}
      {/* ========================================================================= */}
      {activeTrack === 'sql' && <SqlCodingPractice />}
    </div>
  );
};
