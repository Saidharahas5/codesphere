import { CodingProblem } from '../types';
import { HTML_CODING_PRACTICE_QUESTIONS } from '../data/htmlCodingPracticeData';
import { CSS_CODING_PRACTICE_QUESTIONS } from '../data/cssCodingPracticeData';
import { TYPESCRIPT_CODING_PRACTICE_QUESTIONS } from '../data/typescriptCodingPracticeData';
import { JAVASCRIPT_CODING_PRACTICE_QUESTIONS } from '../data/javascriptCodingPracticeData';
import { REACT_CODING_PRACTICE_QUESTIONS } from '../data/reactCodingPracticeData';
import { DJANGO_CODING_PRACTICE_QUESTIONS } from '../data/djangoCodingPracticeData';
import { R_CODING_PRACTICE_QUESTIONS } from '../data/rCodingPracticeData';
import { JAVA_CODING_PRACTICE_QUESTIONS } from '../data/javaCodingPracticeData';
import { C_CODING_PRACTICE_QUESTIONS } from '../data/cCodingPracticeData';
import { CPP_CODING_PRACTICE_QUESTIONS } from '../data/cppCodingPracticeData';
import { PYTHON_100_CODING_QUESTIONS } from '../data/pythonCodingPracticeData';
import { SQL_CODING_PRACTICE_QUESTIONS } from '../data/sqlCodingPracticeData';
import { GO_CODING_PRACTICE_QUESTIONS } from '../data/goCodingPracticeData';
import { RUST_CODING_PRACTICE_QUESTIONS } from '../data/rustCodingPracticeData';
import { KOTLIN_CODING_PRACTICE_QUESTIONS } from '../data/kotlinCodingPracticeData';
import { CSHARP_CODING_PRACTICE_QUESTIONS } from '../data/csharpCodingPracticeData';
import { SWIFT_CODING_PRACTICE_QUESTIONS } from '../data/swiftCodingPracticeData';
import { PHP_CODING_PRACTICE_QUESTIONS } from '../data/phpCodingPracticeData';
import { RUBY_CODING_PRACTICE_QUESTIONS } from '../data/rubyCodingPracticeData';
import { DART_CODING_PRACTICE_QUESTIONS } from '../data/dartCodingPracticeData';
import { BASH_CODING_PRACTICE_QUESTIONS } from '../data/bashCodingPracticeData';
import { SCALA_CODING_PRACTICE_QUESTIONS } from '../data/scalaCodingPracticeData';

export type CodingTrackId =
  | 'javascript'
  | 'typescript'
  | 'react'
  | 'django'
  | 'r'
  | 'java'
  | 'cpp'
  | 'c'
  | 'python'
  | 'html'
  | 'css'
  | 'sql'
  | 'go'
  | 'rust'
  | 'kotlin'
  | 'csharp'
  | 'swift'
  | 'php'
  | 'ruby'
  | 'dart'
  | 'bash'
  | 'scala'
  | 'algorithms';

export const CODING_SOLVED_UPDATED_EVENT = 'prepmate-coding-solved-updated';

export const notifyCodingSolvedUpdated = () => {
  if (typeof window === 'undefined') return;
  queueMicrotask(() => {
    window.dispatchEvent(new Event(CODING_SOLVED_UPDATED_EVENT));
  });
};

export function getCodingTrackForRole(role: string): CodingTrackId {
  const lower = (role || '').toLowerCase().trim();

  if (lower.includes('scala')) return 'scala';
  if (
    lower.includes('bash') ||
    lower.includes('shell') ||
    lower.includes('linux') ||
    lower === 'sh'
  ) {
    return 'bash';
  }
  if (lower.includes('dart') || lower.includes('flutter')) return 'dart';
  if (lower.includes('ruby') || lower.includes('rails') || lower.includes('sinatra')) {
    return 'ruby';
  }
  if (
    lower.includes('php') ||
    lower.includes('laravel') ||
    lower.includes('wordpress') ||
    lower.includes('symfony')
  ) {
    return 'php';
  }
  if (lower.includes('swift') || lower.includes('ios')) return 'swift';
  if (
    lower.includes('c#') ||
    lower.includes('csharp') ||
    lower.includes('.net') ||
    lower.includes('dotnet')
  ) {
    return 'csharp';
  }
  if (lower.includes('kotlin') || lower.includes('android')) return 'kotlin';
  if (lower.includes('rust') || lower.includes('rustc')) return 'rust';
  if (lower.includes('django')) return 'django';
  if (/\bgo\b/.test(lower) || lower.includes('golang')) return 'go';
  if (
    lower.includes('sql') ||
    lower.includes('database') ||
    lower.includes('dbms') ||
    lower.includes('postgres') ||
    lower.includes('mysql')
  ) {
    return 'sql';
  }
  if (lower.includes('typescript') || lower === 'ts') return 'typescript';
  if (lower.includes('react')) return 'react';
  if (lower.includes('c++') || lower.includes('cpp')) return 'cpp';
  if (
    lower === 'r' ||
    lower.includes('r language') ||
    lower.includes('r programming') ||
    lower.includes('r developer')
  ) {
    return 'r';
  }
  if (lower.includes('javascript') || lower === 'js') return 'javascript';
  if (lower.includes('java')) return 'java';
  if (
    lower === 'c' ||
    lower.includes('embedded c') ||
    (/\bc\b/.test(lower) &&
      !lower.includes('c++') &&
      !lower.includes('c#') &&
      !lower.includes('css'))
  ) {
    return 'c';
  }
  if (lower.includes('python')) return 'python';
  if (lower.includes('css')) return 'css';
  if (lower.includes('html')) return 'html';

  return 'algorithms';
}

interface TrackMetadata {
  questions: ReadonlyArray<{ id: string }>;
  storageKey: string;
  defaultSolvedIds: string[];
}

const TRACK_CONFIG: Record<Exclude<CodingTrackId, 'algorithms'>, TrackMetadata> = {
  javascript: {
    questions: JAVASCRIPT_CODING_PRACTICE_QUESTIONS,
    storageKey: 'prepmate_solved_js_ids',
    defaultSolvedIds: [],
  },
  typescript: {
    questions: TYPESCRIPT_CODING_PRACTICE_QUESTIONS,
    storageKey: 'prepmate_solved_ts_ids',
    defaultSolvedIds: [],
  },
  react: {
    questions: REACT_CODING_PRACTICE_QUESTIONS,
    storageKey: 'prepmate_solved_react_ids',
    defaultSolvedIds: [],
  },
  django: {
    questions: DJANGO_CODING_PRACTICE_QUESTIONS,
    storageKey: 'prepmate_solved_django_ids',
    defaultSolvedIds: [],
  },
  r: {
    questions: R_CODING_PRACTICE_QUESTIONS,
    storageKey: 'prepmate_solved_r_ids',
    defaultSolvedIds: [],
  },
  java: {
    questions: JAVA_CODING_PRACTICE_QUESTIONS,
    storageKey: 'prepmate_solved_java_ids',
    defaultSolvedIds: [],
  },
  cpp: {
    questions: CPP_CODING_PRACTICE_QUESTIONS,
    storageKey: 'prepmate_solved_cpp_ids',
    defaultSolvedIds: [],
  },
  c: {
    questions: C_CODING_PRACTICE_QUESTIONS,
    storageKey: 'prepmate_solved_c_ids',
    defaultSolvedIds: [],
  },
  python: {
    questions: PYTHON_100_CODING_QUESTIONS,
    storageKey: 'prepmate_solved_py_ids',
    defaultSolvedIds: [],
  },
  html: {
    questions: HTML_CODING_PRACTICE_QUESTIONS,
    storageKey: 'prepmate_solved_html_ids',
    defaultSolvedIds: [],
  },
  css: {
    questions: CSS_CODING_PRACTICE_QUESTIONS,
    storageKey: 'prepmate_solved_css_ids',
    defaultSolvedIds: [],
  },
  sql: {
    questions: SQL_CODING_PRACTICE_QUESTIONS,
    storageKey: 'prepmate_solved_sql_ids',
    defaultSolvedIds: [],
  },
  go: {
    questions: GO_CODING_PRACTICE_QUESTIONS,
    storageKey: 'prepmate_solved_go_ids',
    defaultSolvedIds: [],
  },
  rust: {
    questions: RUST_CODING_PRACTICE_QUESTIONS,
    storageKey: 'prepmate_solved_rust_ids',
    defaultSolvedIds: [],
  },
  kotlin: {
    questions: KOTLIN_CODING_PRACTICE_QUESTIONS,
    storageKey: 'prepmate_solved_kotlin_ids',
    defaultSolvedIds: [],
  },
  csharp: {
    questions: CSHARP_CODING_PRACTICE_QUESTIONS,
    storageKey: 'prepmate_solved_csharp_ids',
    defaultSolvedIds: [],
  },
  swift: {
    questions: SWIFT_CODING_PRACTICE_QUESTIONS,
    storageKey: 'prepmate_solved_swift_ids',
    defaultSolvedIds: [],
  },
  php: {
    questions: PHP_CODING_PRACTICE_QUESTIONS,
    storageKey: 'prepmate_solved_php_ids',
    defaultSolvedIds: [],
  },
  ruby: {
    questions: RUBY_CODING_PRACTICE_QUESTIONS,
    storageKey: 'prepmate_solved_ruby_ids',
    defaultSolvedIds: [],
  },
  dart: {
    questions: DART_CODING_PRACTICE_QUESTIONS,
    storageKey: 'prepmate_solved_dart_ids',
    defaultSolvedIds: [],
  },
  bash: {
    questions: BASH_CODING_PRACTICE_QUESTIONS,
    storageKey: 'prepmate_solved_bash_ids',
    defaultSolvedIds: [],
  },
  scala: {
    questions: SCALA_CODING_PRACTICE_QUESTIONS,
    storageKey: 'prepmate_solved_scala_ids',
    defaultSolvedIds: [],
  },
};

export function getRoleCodingStats(
  role: string,
  algorithmsProblems: CodingProblem[]
): { solved: number; total: number; percentage: number } {
  const trackId = getCodingTrackForRole(role);

  if (trackId === 'algorithms') {
    const solved = algorithmsProblems.filter((p) => p.solved).length;
    const total = algorithmsProblems.length;
    return {
      solved,
      total,
      percentage: total > 0 ? Math.round((solved / total) * 100) : 0,
    };
  }

  const config = TRACK_CONFIG[trackId];
  const validIds = new Set(config.questions.map((q) => q.id));

  let solvedSet: Set<string>;
  try {
    const saved =
      typeof localStorage !== 'undefined' ? localStorage.getItem(config.storageKey) : null;
    if (saved) {
      const parsed = JSON.parse(saved);
      solvedSet = Array.isArray(parsed)
        ? new Set(parsed.filter((id): id is string => typeof id === 'string'))
        : new Set(config.defaultSolvedIds);
    } else {
      solvedSet = new Set(config.defaultSolvedIds);
    }
  } catch {
    solvedSet = new Set(config.defaultSolvedIds);
  }

  let solved = 0;
  solvedSet.forEach((id) => {
    if (validIds.has(id)) {
      solved += 1;
    }
  });

  const total = config.questions.length;
  return {
    solved,
    total,
    percentage: total > 0 ? Math.round((solved / total) * 100) : 0,
  };
}

export const ALL_CODING_TRACK_KEYS = Object.entries(TRACK_CONFIG).map(
  ([trackId, cfg]) => ({
    trackId: trackId as Exclude<CodingTrackId, 'algorithms'>,
    storageKey: cfg.storageKey,
    validIds: new Set(cfg.questions.map((q) => q.id)),
  })
);

export function clearAllCodingSolvedStorage() {
  if (typeof localStorage === 'undefined') return;
  ALL_CODING_TRACK_KEYS.forEach(({ storageKey }) => {
    try {
      localStorage.removeItem(storageKey);
    } catch {}
  });
}

export function hydrateCodingTracksFromMap(solvedByTrack: Record<string, string[]>) {
  if (typeof localStorage === 'undefined') return;
  ALL_CODING_TRACK_KEYS.forEach(({ trackId, storageKey, validIds }) => {
    try {
      const ids = Array.isArray(solvedByTrack[trackId])
        ? solvedByTrack[trackId].filter((id) => typeof id === 'string' && validIds.has(id))
        : [];
      if (ids.length > 0) {
        localStorage.setItem(storageKey, JSON.stringify(ids));
      } else {
        localStorage.removeItem(storageKey);
      }
    } catch {}
  });
  notifyCodingSolvedUpdated();
}

export function readCurrentCodingSolvedMap(): Record<string, string[]> {
  const result: Record<string, string[]> = {};
  if (typeof localStorage === 'undefined') return result;
  ALL_CODING_TRACK_KEYS.forEach(({ trackId, storageKey, validIds }) => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          const clean = parsed.filter(
            (id): id is string => typeof id === 'string' && validIds.has(id)
          );
          if (clean.length > 0) {
            result[trackId] = clean;
          }
        }
      }
    } catch {}
  });
  return result;
}

