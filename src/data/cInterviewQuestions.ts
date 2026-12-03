export interface CInterviewQuestion {
  id: string;
  round: number;
  roundTitle: string;
  category: 'Technical' | 'HR / Behavioral';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  question: string;
  expectedKeypoints: string[];
  modelAnswer?: string;
}

export const C_INTERVIEW_ROUNDS: Array<{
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
    description: 'Self-introduction, resume walkthrough, strengths, weaknesses, company alignment, career goals, and 5-year vision.',
  },
  {
    round: 2,
    title: 'Round 2 — C Basics & Program Structure ⭐⭐⭐',
    shortTitle: 'Round 2: C Basics & Setup',
    category: 'Technical',
    description: 'Procedural paradigm, Dennis Ritchie, features & limitations, structure of a C program, compilation stages, main(), header files, stdio.h/stdlib.h, declaration vs definition, syntax vs runtime vs logical errors, printf() & scanf().',
  },
  {
    round: 3,
    title: 'Round 3 — Data Types, Variables & Constants ⭐⭐',
    shortTitle: 'Round 3: Data Types & Memory',
    category: 'Technical',
    description: 'Basic, derived & user-defined data types, int/float/double/char sizes, signed vs unsigned, void, variable naming rules, constants & literals, type casting (implicit vs explicit), sizeof operator.',
  },
  {
    round: 4,
    title: 'Round 4 — Operators & Control Flow ⭐⭐',
    shortTitle: 'Round 4: Operators & Flow',
    category: 'Technical',
    description: 'Arithmetic, relational, logical, bitwise, assignment, prefix vs postfix ++/--, ternary operator, operator precedence & associativity, if-else, switch-case vs if-else, loops (for, while, do-while), break vs continue, goto keyword.',
  },
  {
    round: 5,
    title: 'Round 5 — Functions & Scope ⭐⭐⭐',
    shortTitle: 'Round 5: Functions & Scope',
    category: 'Technical',
    description: 'Function prototype, definition, calling, call by value vs call by reference, recursion & base condition, storage classes (auto, static, extern, register), inline functions, and header files.',
  },
  {
    round: 6,
    title: 'Round 6 — Arrays & Strings ⭐⭐⭐',
    shortTitle: 'Round 6: Arrays & Strings',
    category: 'Technical',
    description: '1D & 2D arrays, array indexing & boundary checking, multidimensional arrays, null terminator \'\\0\', string.h functions (strlen, strcpy, strcat, strcmp), gets() vs fgets(), puts().',
  },
  {
    round: 7,
    title: 'Round 7 — Pointers & Dynamic Memory Allocation ⭐⭐⭐',
    shortTitle: 'Round 7: Pointers & DMA',
    category: 'Technical',
    description: 'Pointer declaration, & and * operators, pointer arithmetic, NULL/void/wild/dangling pointers, pointer to pointer (**p), array of pointers vs pointer to array, pass by pointer, malloc vs calloc vs realloc vs free, memory leaks, and segmentation faults.',
  },
  {
    round: 8,
    title: 'Round 8 — Structures, Unions, Enums & File Handling ⭐⭐⭐',
    shortTitle: 'Round 8: Structs, Unions & Files',
    category: 'Technical',
    description: 'struct keyword, structure padding, dot (.) vs arrow (->) operator, struct vs union, typedef, enum keyword, fopen & fclose, file modes (r, w, a), fprintf & fscanf, fread & fwrite, feof & EOF.',
  },
  {
    round: 9,
    title: 'Round 9 — Coding Interview Problems in C ⭐⭐⭐',
    shortTitle: 'Round 9: C Coding Problems',
    category: 'Technical',
    description: 'Prime numbers, factorials, Fibonacci, palindrome numbers & strings, armstrong numbers, leap year, largest & second largest in array, duplicates, missing numbers, array sums, character frequencies, reverse string with & without pointers, GCD/LCM, sum of digits, and swapping without temp.',
  },
];

import { C_QUESTIONS_PART_1 } from './cQuestionsPart1';
import { C_QUESTIONS_PART_2 } from './cQuestionsPart2';
import { C_QUESTIONS_PART_3 } from './cQuestionsPart3';
import { C_QUESTIONS_PART_4 } from './cQuestionsPart4';

export const C_MOCK_INTERVIEW_QUESTIONS: CInterviewQuestion[] = [
  ...C_QUESTIONS_PART_1,
  ...C_QUESTIONS_PART_2,
  ...C_QUESTIONS_PART_3,
  ...C_QUESTIONS_PART_4,
];
