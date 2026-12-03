export interface ReactInterviewQuestion {
  id: string;
  round: number;
  roundTitle: string;
  category: 'Technical' | 'HR / Behavioral';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  question: string;
  expectedKeypoints: string[];
  modelAnswer?: string;
}

export const REACT_INTERVIEW_ROUNDS: Array<{
  round: number;
  title: string;
  shortTitle: string;
  category: 'Technical' | 'HR / Behavioral';
  description: string;
}> = [
  {
    round: 1,
    title: 'Round 1 — HR & Behavioral Interview',
    shortTitle: 'Round 1: HR & Behavioral',
    category: 'HR / Behavioral',
    description: 'Self-introduction, resume walkthrough, strengths, weaknesses, motivations, project challenges, and career vision.',
  },
  {
    round: 2,
    title: 'Round 2 — React Basics & Architecture',
    shortTitle: 'Round 2: React Basics',
    category: 'Technical',
    description: 'Core definitions, library vs framework, SPAs, component types, Babel, createRoot, and project bootstrapping (Vite vs CRA).',
  },
  {
    round: 3,
    title: 'Round 3 — JSX Deep Dive',
    shortTitle: 'Round 3: JSX Deep Dive',
    category: 'Technical',
    description: 'JSX mechanics, expressions with {}, fragments, HTML vs JSX differences, className, htmlFor, and inline styling.',
  },
  {
    round: 4,
    title: 'Round 4 — Components & Props',
    shortTitle: 'Round 4: Components & Props',
    category: 'Technical',
    description: 'Functional components, unidirectional data flow, immutability of props, prop drilling, children prop, and function callbacks.',
  },
  {
    round: 5,
    title: 'Round 5 — State & Synthetic Events',
    shortTitle: 'Round 5: State & Events',
    category: 'Technical',
    description: 'State vs variables, immutability, re-rendering triggers, event handling, argument passing, and SyntheticEvent system.',
  },
  {
    round: 6,
    title: 'Round 6 — React Hooks Fundamentals (useState & useEffect)',
    shortTitle: 'Round 6: useState & useEffect',
    category: 'Technical',
    description: 'Rules of Hooks, useState asynchronous batching & updater function, useEffect lifecycle, dependency array, and cleanup.',
  },
  {
    round: 7,
    title: 'Round 7 — Advanced Hooks (useRef, useMemo, useCallback, useContext, useReducer)',
    shortTitle: 'Round 7: Advanced Hooks',
    category: 'Technical',
    description: 'Mutable references without re-renders, referential equality, memoization trade-offs, Context API, and useReducer patterns.',
  },
  {
    round: 8,
    title: 'Round 8 — Lists, Keys & Conditional Rendering',
    shortTitle: 'Round 8: Lists & Conditionals',
    category: 'Technical',
    description: 'Array mapping, stable keys in reconciliation, index-as-key anti-patterns, ternary operators, and short-circuit rendering.',
  },
  {
    round: 9,
    title: 'Round 9 — Forms & Controlled vs Uncontrolled Components',
    shortTitle: 'Round 9: Forms & Inputs',
    category: 'Technical',
    description: 'Single source of truth vs DOM-managed inputs, onSubmit handling, preventDefault(), and file/input refs.',
  },
  {
    round: 10,
    title: 'Round 10 — Routing & Navigation (React Router)',
    shortTitle: 'Round 10: React Router',
    category: 'Technical',
    description: 'Client-side routing, BrowserRouter, Routes & Route, Link vs <a>, useNavigate, useParams, dynamic segments, and route guards.',
  },
  {
    round: 11,
    title: 'Round 11 — API Calls, Asynchronous React & Architecture / Performance',
    shortTitle: 'Round 11: APIs & Performance',
    category: 'Technical',
    description: 'Data fetching in useEffect, Axios vs Fetch, error/loading states, Virtual DOM diffing, CSR vs SSR, RSC, and optimization strategies.',
  },
];

import { REACT_QUESTIONS_PART_1 } from './reactQuestionsPart1';
import { REACT_QUESTIONS_PART_2 } from './reactQuestionsPart2';
import { REACT_QUESTIONS_PART_3 } from './reactQuestionsPart3';

export const REACT_MOCK_INTERVIEW_QUESTIONS: ReactInterviewQuestion[] = [
  ...REACT_QUESTIONS_PART_1,
  ...REACT_QUESTIONS_PART_2,
  ...REACT_QUESTIONS_PART_3,
];
