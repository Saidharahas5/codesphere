export interface JavaInterviewQuestion {
  id: string;
  round: number;
  roundTitle: string;
  category: 'Technical' | 'HR / Behavioral';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  question: string;
  expectedKeypoints: string[];
  modelAnswer?: string;
}

export const JAVA_INTERVIEW_ROUNDS: Array<{
  round: number;
  title: string;
  shortTitle: string;
  category: 'Technical' | 'HR / Behavioral';
  description: string;
}> = [
  {
    round: 1,
    title: 'Round 1 — HR & Personal Introduction',
    shortTitle: 'Round 1: HR & Intro',
    category: 'HR / Behavioral',
    description: 'Self-introduction, resume walkthrough, educational background, strengths, weaknesses, hobbies, and personal motivations.',
  },
  {
    round: 2,
    title: 'Round 2 — Java Basics & Architecture',
    shortTitle: 'Round 2: Java Basics',
    category: 'Technical',
    description: 'Platform independence, WORA, bytecode, .class file, JVM architecture, JDK vs JRE vs JVM, and javac compiler.',
  },
  {
    round: 3,
    title: 'Round 3 — OOPs — Object-Oriented Programming',
    shortTitle: 'Round 3: OOPs Principles',
    category: 'Technical',
    description: 'Four pillars, classes & objects, encapsulation, inheritance types, polymorphism (compile vs runtime), overloading vs overriding, abstraction, abstract class vs interface, super & this, constructor chaining, method hiding, and dynamic method dispatch.',
  },
  {
    round: 4,
    title: 'Round 4 — Java Core Concepts & Memory',
    shortTitle: 'Round 4: Core & Memory',
    category: 'Technical',
    description: 'Data types & sizes, type casting, wrapper classes, autoboxing/unboxing, String immutability & String Constant Pool, StringBuilder/StringBuffer, == vs equals(), hashCode() contract, toString(), final keyword, static keyword, garbage collection & finalize().',
  },
  {
    round: 5,
    title: 'Round 5 — Exception Handling',
    shortTitle: 'Round 5: Exception Handling',
    category: 'Technical',
    description: 'Errors vs exceptions, checked vs unchecked, try-catch-finally, multiple catch blocks, finally execution guarantees, throw vs throws, manual throwing, and custom exceptions.',
  },
  {
    round: 6,
    title: 'Round 6 — Collections Framework',
    shortTitle: 'Round 6: Collections',
    category: 'Technical',
    description: 'Array vs Collection, Collection interface vs Collections utility, List (ArrayList vs LinkedList), Set (HashSet vs TreeSet), Map (HashMap vs TreeMap), internal bucket hashing & collisions, Hashtable, Iterator vs ListIterator, and Comparable vs Comparator.',
  },
  {
    round: 7,
    title: 'Round 7 — Multithreading Basics',
    shortTitle: 'Round 7: Multithreading',
    category: 'Technical',
    description: 'Thread lifecycle, Thread class vs Runnable, start() vs run(), sleep() & join(), synchronized methods/blocks, race conditions, deadlocks & prevention, thread safety, volatile keyword, and Executor Framework.',
  },
  {
    round: 8,
    title: 'Round 8 — Java 8 Features — Modern Java',
    shortTitle: 'Round 8: Java 8 Features',
    category: 'Technical',
    description: 'Lambda expressions, Functional Interfaces, built-in interfaces (Predicate, Function, Consumer, Supplier), Stream API (intermediate vs terminal, map vs filter), Optional, method references, and interface default methods.',
  },
];

import { JAVA_QUESTIONS_PART_1 } from './javaQuestionsPart1';
import { JAVA_QUESTIONS_PART_2 } from './javaQuestionsPart2';
import { JAVA_QUESTIONS_PART_3 } from './javaQuestionsPart3';
import { JAVA_QUESTIONS_PART_4 } from './javaQuestionsPart4';
import { JAVA_QUESTIONS_PART_5 } from './javaQuestionsPart5';

export const JAVA_MOCK_INTERVIEW_QUESTIONS: JavaInterviewQuestion[] = [
  ...JAVA_QUESTIONS_PART_1,
  ...JAVA_QUESTIONS_PART_2,
  ...JAVA_QUESTIONS_PART_3,
  ...JAVA_QUESTIONS_PART_4,
  ...JAVA_QUESTIONS_PART_5,
];
