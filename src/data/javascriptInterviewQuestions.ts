export interface JavaScriptInterviewQuestion {
  id: string;
  round: number;
  roundTitle: string;
  category: 'Technical' | 'HR / Behavioral';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  question: string;
  expectedKeypoints: string[];
  modelAnswer?: string;
}

export const JAVASCRIPT_INTERVIEW_ROUNDS: Array<{
  round: number;
  title: string;
  shortTitle: string;
  category: 'Technical' | 'HR / Behavioral';
  description: string;
}> = [
  {
    round: 1,
    title: 'Round 1 — HR & Behavioral Questions',
    shortTitle: 'Round 1: HR & Behavioral',
    category: 'HR / Behavioral',
    description: 'Self-introduction, company motivation, strengths & weaknesses, hiring justification, and 5-year career vision.',
  },
  {
    round: 2,
    title: 'Round 2 — JavaScript Basics & Data Types ⭐⭐⭐',
    shortTitle: 'Round 2: Basics & Types',
    category: 'Technical',
    description: 'JavaScript fundamentals, features, JS vs Java, client/server usage, HTML inclusion, var/let/const, dynamic typing, primitives vs references, undefined vs null, NaN, and type conversion vs coercion.',
  },
  {
    round: 3,
    title: 'Round 3 — Operators & Conditions ⭐⭐',
    shortTitle: 'Round 3: Operators & Flow',
    category: 'Technical',
    description: '== vs ===, != vs !==, logical operators, ternary operator, spread vs rest operators (...), optional chaining (?.), and nullish coalescing (??).',
  },
  {
    round: 4,
    title: 'Round 4 — Functions & Functional Concepts ⭐⭐⭐',
    shortTitle: 'Round 4: Functions',
    category: 'Technical',
    description: 'Function declarations vs expressions, arrow functions & lexical this, parameters & arguments, callback functions, higher-order functions, IIFE, and pure functions.',
  },
  {
    round: 5,
    title: 'Round 5 — Scope, Hoisting & Closures ⭐⭐⭐',
    shortTitle: 'Round 5: Scope & Closures',
    category: 'Technical',
    description: 'Global, function, block, and lexical scopes, hoisting mechanism, let/const TDZ (Temporal Dead Zone), closure mechanics, memory retention, and practical use cases.',
  },
  {
    round: 6,
    title: 'Round 6 — Arrays & Objects ⭐⭐⭐',
    shortTitle: 'Round 6: Arrays & Objects',
    category: 'Technical',
    description: 'Array methods (push, pop, shift, unshift), slice vs splice, map vs forEach, filter, reduce, object property access, Object.keys/values/entries, and object & array destructuring.',
  },
  {
    round: 7,
    title: 'Round 7 — DOM & Event Handling ⭐⭐⭐',
    shortTitle: 'Round 7: DOM & Events',
    category: 'Technical',
    description: 'DOM tree, element selection (getElementById vs querySelector), addEventListener, event bubbling vs capturing, event delegation, preventDefault(), and stopPropagation().',
  },
  {
    round: 8,
    title: 'Round 8 — Asynchronous JavaScript & Event Loop ⭐⭐⭐',
    shortTitle: 'Round 8: Async & Event Loop',
    category: 'Technical',
    description: 'Single-threaded synchronous vs non-blocking asynchronous execution, event loop, call stack, task vs microtask queue, setTimeout & setInterval, Promises & Promise states, Promise.all/race, async/await, and Fetch API.',
  },
  {
    round: 9,
    title: 'Round 9 — Advanced JavaScript Concepts ⭐⭐⭐',
    shortTitle: 'Round 9: Advanced JS',
    category: 'Technical',
    description: '"this" keyword bindings, call/apply/bind, prototypes & prototype chaining, ES6 classes, strict mode, JSON parsing & stringification, Web Storage (localStorage, sessionStorage, cookies), shallow vs deep copy, currying, and debouncing vs throttling.',
  },
  {
    round: 10,
    title: 'Round 10 — JavaScript Coding & Problem Solving ⭐⭐⭐',
    shortTitle: 'Round 10: Coding Problems',
    category: 'Technical',
    description: 'String reversal, palindrome check, largest element, deduplication, vowel counting, factorial, prime check, Fibonacci, missing numbers, swapping variables, even/odd filtering, and solving problems using map, filter, & reduce.',
  },
];

import { JS_QUESTIONS_PART_1 } from './javascriptQuestionsPart1';
import { JS_QUESTIONS_PART_2 } from './javascriptQuestionsPart2';
import { JS_QUESTIONS_PART_3 } from './javascriptQuestionsPart3';
import { JS_QUESTIONS_PART_4 } from './javascriptQuestionsPart4';

export const JAVASCRIPT_MOCK_INTERVIEW_QUESTIONS: JavaScriptInterviewQuestion[] = [
  ...JS_QUESTIONS_PART_1,
  ...JS_QUESTIONS_PART_2,
  ...JS_QUESTIONS_PART_3,
  ...JS_QUESTIONS_PART_4,
];
