export interface CppInterviewQuestion {
  id: string;
  round: number;
  roundTitle: string;
  category: 'Technical' | 'HR / Behavioral';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  question: string;
  expectedKeypoints: string[];
  modelAnswer?: string;
}

export const CPP_INTERVIEW_ROUNDS: Array<{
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
    description: 'Self-introduction, resume walkthrough, strengths, weaknesses, career choices, company alignment, project challenges, and 5-year goals.',
  },
  {
    round: 2,
    title: 'Round 2 — C++ Basics & Fundamentals',
    shortTitle: 'Round 2: C++ Basics',
    category: 'Technical',
    description: 'C++ paradigm, features, comparison with C & Java, compilation pipeline, source vs executable, headers, namespaces, iostream, tokens, keywords, variables, and data types.',
  },
  {
    round: 3,
    title: 'Round 3 — OOP Questions — Very Important ⭐⭐⭐',
    shortTitle: 'Round 3: OOP Principles',
    category: 'Technical',
    description: 'Classes & objects, encapsulation, abstraction, inheritance types, multiple inheritance, polymorphism (compile vs runtime), overloading vs overriding, abstract classes, interfaces, virtual functions, pure virtual functions, virtual base classes, and diamond problem.',
  },
  {
    round: 4,
    title: 'Round 4 — Constructors & Destructors ⭐⭐⭐',
    shortTitle: 'Round 4: Constructors',
    category: 'Technical',
    description: 'Constructor purpose & types (default, parameterized, copy), private constructors, shallow vs deep copy, destructors, overloading limits, and virtual destructors.',
  },
  {
    round: 5,
    title: 'Round 5 — Pointers & Memory Management ⭐⭐⭐',
    shortTitle: 'Round 5: Pointers & Memory',
    category: 'Technical',
    description: 'Pointers vs references, null/void/wild/dangling pointers, memory leaks, dynamic allocation (new/delete vs malloc/free), smart pointers (unique_ptr, shared_ptr, weak_ptr).',
  },
  {
    round: 6,
    title: 'Round 6 — STL (Standard Template Library) ⭐⭐⭐',
    shortTitle: 'Round 6: STL Library',
    category: 'Technical',
    description: 'STL components (containers, iterators, algorithms), vector vs array, list, stack, queue, priority_queue, deque, set vs unordered_set, map vs unordered_map, and algorithms (sort, reverse, find).',
  },
  {
    round: 7,
    title: 'Round 7 — Important Advanced Concepts ⭐⭐',
    shortTitle: 'Round 7: Advanced Concepts',
    category: 'Technical',
    description: 'this pointer, friend functions & classes, inline functions, static members, const & mutable, lambda functions, move semantics, lvalues vs rvalues, and std::move.',
  },
  {
    round: 8,
    title: 'Round 8 — Exception Handling & File Handling',
    shortTitle: 'Round 8: Exceptions & I/O',
    category: 'Technical',
    description: 'try, catch, throw, multiple catch blocks, catch-all handler (catch(...)), fstream, ifstream, and ofstream file streams.',
  },
  {
    round: 9,
    title: 'Round 9 — Common Coding Interview Questions',
    shortTitle: 'Round 9: Coding Problems',
    category: 'Technical',
    description: 'Reverse string, palindrome check, largest & 2nd largest array element, prime check, recursive factorial, Fibonacci, duplicate elements, merge sorted arrays, common elements, sum, swap without temp, and character frequencies.',
  },
];

import { CPP_QUESTIONS_PART_1 } from './cppQuestionsPart1';
import { CPP_QUESTIONS_PART_2 } from './cppQuestionsPart2';
import { CPP_QUESTIONS_PART_3 } from './cppQuestionsPart3';
import { CPP_QUESTIONS_PART_4 } from './cppQuestionsPart4';

export const CPP_MOCK_INTERVIEW_QUESTIONS: CppInterviewQuestion[] = [
  ...CPP_QUESTIONS_PART_1,
  ...CPP_QUESTIONS_PART_2,
  ...CPP_QUESTIONS_PART_3,
  ...CPP_QUESTIONS_PART_4,
];
