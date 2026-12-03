import { LearningRoadmap, RoadmapTask, RoadmapPhase, TargetRole, SyllabusDayTopic } from '../types';
import { getHtml30Days, getCss30Days, getDjango30Days, getReact30Days } from './webFrameworkSyllabi';
import { getTypescript30Days, getJavascript30Days } from './jsTsSyllabi';
import { getJava30Days, getSql30Days } from './javaSqlCppSyllabi';
import { getCpp30Days, getC30Days } from './cAndCppSyllabi';
import { getR30Days } from './rSyllabus';
import {
  getPhp30Days,
  getRuby30Days,
  getDart30Days,
  getScala30Days,
  getKotlin30Days,
  getSwift30Days,
} from './modernLanguagesSyllabi';

// Helper to normalize language names
export function normalizeLanguage(roleOrLang: string): string {
  const lower = roleOrLang.toLowerCase();
  if (lower === 'html' || lower.includes('html')) return 'HTML';
  if (lower === 'css' || lower.includes('css')) return 'CSS';
  if (lower.includes('django') || lower.includes('djanjo')) return 'Django';
  if (lower.includes('react')) return 'React';
  if (lower.includes('python')) return 'Python';
  if (lower.includes('java') && !lower.includes('script')) return 'Java';
  if (lower.includes('c++') || lower.includes('cpp')) return 'C++';
  if (lower.includes('c#') || lower.includes('csharp') || lower.includes('c sharp') || lower.includes('c-sharp') || lower.includes('.net')) return 'C#';
  if (lower.includes('javascript') || lower.includes('node') || lower.includes('mern')) return 'JavaScript';
  if (lower.includes('typescript') || lower === 'ts' || lower.includes('type script')) return 'TypeScript';
  if (lower === 'go' || lower.includes('golang') || lower.includes('go ') || lower.startsWith('go') || lower.includes('(golang)')) return 'Go';
  if (lower.includes('rust')) return 'Rust';
  if (lower.includes('sql') || lower.includes('database') || lower.includes('dbms')) return 'SQL';
  if (lower.includes('kotlin') || lower.includes('android')) return 'Kotlin';
  if (lower.includes('swift') || lower.includes('ios')) return 'Swift';
  if (lower.includes('php')) return 'PHP';
  if (lower.includes('ruby')) return 'Ruby';
  if (lower.includes('dart') || lower.includes('flutter')) return 'Dart';
  if (lower.includes('scala')) return 'Scala';
  if (lower.includes('bash') || lower.includes('shell') || lower.includes('linux')) return 'Shell / Bash';
  if (lower === 'c' || lower.includes('embedded c')) return 'C';
  if (lower === 'r' || lower.startsWith('r ') || lower.includes('r programming') || lower.includes('r language')) return 'R';
  return roleOrLang;
}

export function generateComprehensiveRoadmap(role: TargetRole): LearningRoadmap {
  const lang = normalizeLanguage(role);
  return generateLanguageSyllabus(lang, role);
}

// Generates a 30-Day Syllabus where EVERY DAY COVERS EXACTLY 3 STRUCTURED TOPICS
function generateLanguageSyllabus(lang: string, originalRole: string): LearningRoadmap {
  const days = get30DayPlanForLanguage(lang);

  // Group into 4 weekly phases (7-8 days per week)
  const weeklyPhases: RoadmapPhase[] = [
    {
      weekNumber: 1,
      title: `Week 1: ${lang} Core Syntax, Control Flow & Data Types`,
      level: 'Beginner',
      goal: `Master ${lang} fundamental syntax, primitive types, operators, functions, and elementary collections.`,
      dailyPlan: days.slice(0, 7),
    },
    {
      weekNumber: 2,
      title: `Week 2: Data Structures, Memory Concepts & Built-in APIs`,
      level: 'Beginner',
      goal: `Build proficiency in ${lang} standard data structures, search/sort algorithms, and string manipulation.`,
      dailyPlan: days.slice(7, 14),
    },
    {
      weekNumber: 3,
      title: `Week 3: OOP, Error Handling, Collections & File Systems`,
      level: 'Intermediate',
      goal: `Master object-oriented paradigms in ${lang}, modular architecture, exceptions, and I/O streams.`,
      dailyPlan: days.slice(14, 22),
    },
    {
      weekNumber: 4,
      title: `Week 4: Advanced ${lang}, Concurrency, System Design & Placement Prep`,
      level: 'Advanced',
      goal: `Crack advanced interview rounds with ${lang} multithreading/async, optimization, Big-O trade-offs, and capstone projects.`,
      dailyPlan: days.slice(22, 30),
    },
  ];

  return {
    role: originalRole,
    summary: `Official 30-Day Placement Syllabus for ${lang}. Structured progressively from Beginner to Advanced, covering 3 focused topics each day (90 total core topics) with practice coding challenges and technical interview questions.`,
    priorityFocus: [
      `${lang} Core Foundations (Days 1-10)`,
      `Data Structures & Problem Solving in ${lang} (Days 11-20)`,
      `Advanced Concurrency & Placement Interviews (Days 21-30)`,
    ],
    durationMode: '30-days',
    daily30Plan: days,
    weeklyPhases,
    recommendedProjects: getLanguageProjects(lang),
    highYieldInterviewQuestions: getLanguageInterviewQuestions(lang),
    generatedAt: new Date().toISOString(),
    source: 'rule-based',
  };
}

// 30-Day Syllabus Engine - Every day covers 3 topics
function get30DayPlanForLanguage(lang: string): RoadmapTask[] {
  switch (lang) {
    case 'Python':
      return getPython30Days();
    case 'HTML':
      return getHtml30Days();
    case 'CSS':
      return getCss30Days();
    case 'Django':
      return getDjango30Days();
    case 'React':
      return getReact30Days();
    case 'Java':
      return getJava30Days();
    case 'C++':
      return getCpp30Days();
    case 'JavaScript':
      return getJavascript30Days();
    case 'TypeScript':
      return getTypescript30Days();
    case 'C#':
      return getCSharp30Days();
    case 'Go':
      return getGo30Days();
    case 'Rust':
      return getRust30Days();
    case 'SQL':
      return getSql30Days();
    case 'C':
      return getC30Days();
    case 'PHP':
      return getPhp30Days();
    case 'Ruby':
      return getRuby30Days();
    case 'Dart':
      return getDart30Days();
    case 'Scala':
      return getScala30Days();
    case 'Kotlin':
      return getKotlin30Days();
    case 'Swift':
      return getSwift30Days();
    case 'R':
      return getR30Days();
    default:
      return getGenericLanguage30Days(lang);
  }
}

// PYTHON: 30-Day Complete Syllabus — 30 Days x 3 Topics = 90 Topics
function getPython30Days(): RoadmapTask[] {
  const data: Array<{
    day: number;
    title: string;
    level: 'Beginner' | 'Intermediate' | 'Advanced';
    topics: [SyllabusDayTopic, SyllabusDayTopic, SyllabusDayTopic];
    practiceQuestion: string;
    resourceType: string;
    hours: number;
  }> = [
    {
      day: 1,
      title: 'Day 1 — Python Introduction',
      level: 'Beginner',
      hours: 3,
      resourceType: 'Interactive Python REPL & Docs',
      practiceQuestion: 'Write and run your first Python script printing formatted system info and interactive comments',
      topics: [
        {
          title: 'What is Python? Features and Applications',
          description: 'High-level, interpreted, dynamically typed language. Overview of web dev, automation, AI/ML, and data science use cases.',
        },
        {
          title: 'Python Installation, Execution & Syntax',
          description: 'Setting up python3, running scripts from terminal, basic syntax conventions, and code structure.',
        },
        {
          title: 'Comments, Indentation, Interpreter & REPL',
          description: 'Single and multiline comments, 4-space indentation rules (PEP 8), and the interactive REPL shell.',
        },
      ],
    },
    {
      day: 2,
      title: 'Day 2 — Variables & Data Types',
      level: 'Beginner',
      hours: 3,
      resourceType: 'Type System Lab',
      practiceQuestion: 'Create a program demonstrating dynamic typing and type inspection with type() and isinstance()',
      topics: [
        {
          title: 'Variables, Naming Rules & Dynamic Typing',
          description: 'Variable declaration, memory reference assignment, valid identifier rules, and runtime type binding.',
        },
        {
          title: 'Numeric Data Types: int, float, complex',
          description: 'Arbitrary-precision integers, IEEE-754 floating point numbers, and complex numbers with real and imag parts.',
        },
        {
          title: 'bool, str, None, type() and isinstance()',
          description: 'Boolean truthiness, immutable strings, NoneType singleton, and type checking with type() vs isinstance().',
        },
      ],
    },
    {
      day: 3,
      title: 'Day 3 — Operators',
      level: 'Beginner',
      hours: 3,
      resourceType: 'Expression Sandbox',
      practiceQuestion: 'Build an expression evaluator showing arithmetic, logical short-circuiting, and bitwise flags',
      topics: [
        {
          title: 'Arithmetic Operators & Assignment Operators',
          description: '+, -, *, /, //, %, ** arithmetic operators along with compound assignments (+=, -=, *=, //=).',
        },
        {
          title: 'Comparison Operators & Logical Operators',
          description: '==, !=, <, >, <=, >= comparisons and short-circuit evaluation in and, or, not expressions.',
        },
        {
          title: 'Bitwise, Membership, Identity Operators & Operator Precedence',
          description: 'Bitwise (&, |, ^, ~, <<, >>), in / not in membership, is / is not identity, and operator precedence order.',
        },
      ],
    },
    {
      day: 4,
      title: 'Day 4 — Input & Output',
      level: 'Beginner',
      hours: 3,
      resourceType: 'CLI I/O Drills',
      practiceQuestion: 'Write a formatted student report card generator using input(), print(sep, end), and f-strings',
      topics: [
        {
          title: 'input(), print(), sep and end Arguments',
          description: 'Capturing user input from stdin, print stream configuration, custom separators, and trailing end characters.',
        },
        {
          title: 'Type Conversion & Formatted Strings',
          description: 'Explicit type casting (int, float, str) of input values and string formatting using str.format().',
        },
        {
          title: 'f-strings & Escape Characters',
          description: 'Modern f-strings interpolation, decimal specifiers (e.g. {val:.2f}), and escape characters (\\n, \\t, \\\\).',
        },
      ],
    },
    {
      day: 5,
      title: 'Day 5 — Conditional Statements',
      level: 'Beginner',
      hours: 3,
      resourceType: 'Logic & Branching Lab',
      practiceQuestion: 'Build an automated grading and loan eligibility calculator using nested conditionals and ternary operators',
      topics: [
        {
          title: 'if and if-else Statements',
          description: 'Branching logic, boolean condition evaluation, and execution of indented conditional blocks.',
        },
        {
          title: 'if-elif-else & Nested Conditions',
          description: 'Multi-way branching ladder, structuring non-overlapping condition boundaries, and safe nested conditions.',
        },
        {
          title: 'Conditional Expressions & Multiple Conditions',
          description: 'Ternary one-liner expressions (x if cond else y) and combining multiple conditions with logical operators.',
        },
      ],
    },
    {
      day: 6,
      title: 'Day 6 — Loops',
      level: 'Beginner',
      hours: 3.5,
      resourceType: 'Loop Challenges',
      practiceQuestion: 'Generate prime numbers in a range and print number patterns using nested for and while loops',
      topics: [
        {
          title: 'for Loop & range() Function',
          description: 'Iterating over sequences, range(start, stop, step) generator, and index-based vs item-based iteration.',
        },
        {
          title: 'while Loop & Nested Loops',
          description: 'Condition-driven loops, indefinite repetition, termination guards, and nested loop matrix traversal.',
        },
        {
          title: 'Loop Control: break, continue, pass',
          description: 'Early termination with break, skipping iterations with continue, and pass placeholder semantics.',
        },
      ],
    },
    {
      day: 7,
      title: 'Day 7 — Strings',
      level: 'Beginner',
      hours: 3,
      resourceType: 'String Sandbox',
      practiceQuestion: 'Write a palindrome and anagram validator using string indexing, slicing, and immutability rules',
      topics: [
        {
          title: 'Creating Strings & Immutable Strings',
          description: 'Single, double, and triple-quoted multiline strings, Unicode support, and immutability guarantees.',
        },
        {
          title: 'String Indexing & Slicing',
          description: '0-based indexing, negative indexing from the end, and slicing syntax [start:stop:step] including reversing [::-1].',
        },
        {
          title: 'String Concatenation, Formatting & Escape Sequences',
          description: 'Concatenating with + and *, escape sequences (\\b, \\r, \\0), and memory considerations when assembling text.',
        },
      ],
    },
    {
      day: 8,
      title: 'Day 8 — String Methods',
      level: 'Beginner',
      hours: 3.5,
      resourceType: 'String API Lab',
      practiceQuestion: 'Implement a text cleaner and tokenizer that sanitizes, splits, counts frequencies, and validates inputs',
      topics: [
        {
          title: 'upper(), lower(), strip()',
          description: 'Case transformations (upper, lower, title, capitalize) and whitespace trimming with strip, lstrip, and rstrip.',
        },
        {
          title: 'replace(), split(), join()',
          description: 'Sub-string replacement, splitting strings into lists by delimiter, and joining iterables into unified strings.',
        },
        {
          title: 'find(), index(), count(), startswith(), endswith() & Validation Methods',
          description: 'Sub-string searching, frequency counting, prefix/suffix inspection, and validation (isdigit, isalpha, isalnum).',
        },
      ],
    },
    {
      day: 9,
      title: 'Day 9 — Lists',
      level: 'Beginner',
      hours: 3.5,
      resourceType: 'List Operations Lab',
      practiceQuestion: 'Rotate a list by K elements, remove duplicates, and flatten a 2D list without extra libraries',
      topics: [
        {
          title: 'Creating Lists, Indexing and Slicing',
          description: 'Dynamic mutable arrays, heterogeneous items, indexing, slicing sub-arrays, and slice replacement in-place.',
        },
        {
          title: 'Updating Lists: Adding & Removing Elements',
          description: 'append(), extend(), insert() methods vs removing elements with pop(), remove(), and clear().',
        },
        {
          title: 'List Methods, Nested Lists & Copying Lists',
          description: 'In-place sort(), reverse(), count(), index(), nested 2D matrices, and shallow copy ([ :] or list.copy()).',
        },
      ],
    },
    {
      day: 10,
      title: 'Day 10 — Tuples & Sets',
      level: 'Beginner',
      hours: 3.5,
      resourceType: 'Tuples & Sets Lab',
      practiceQuestion: 'Find unique common elements across three arrays using set math, and unpack tuple coordinates',
      topics: [
        {
          title: 'Tuples: Creating, Indexing, Slicing, Packing & Unpacking, Methods',
          description: 'Immutable sequences, single-element tuples (val,), tuple packing/unpacking, count() and index() methods.',
        },
        {
          title: 'Sets: Creating Sets, Adding & Removing Elements',
          description: 'Unordered collection of unique hashable items, set(), add(), remove(), discard(), and pop().',
        },
        {
          title: 'Set Operations: Union, Intersection, Difference & Set Comprehension',
          description: 'Set theory operations (|, &, -, ^), subset/superset checks, and constructing sets with set comprehension.',
        },
      ],
    },
    {
      day: 11,
      title: 'Day 11 — Dictionaries',
      level: 'Intermediate',
      hours: 3.5,
      resourceType: 'Hash Map Lab',
      practiceQuestion: 'Build a two-sum lookup index and word frequency dictionary using dict methods and comprehension',
      topics: [
        {
          title: 'Creating Dictionaries, Keys & Values, Accessing Elements',
          description: 'Key-value mapping, hashable key requirements, accessing via [key] and safe retrieval using get(key, default).',
        },
        {
          title: 'Adding, Updating & Removing Elements',
          description: 'Inserting new keys, updating with update(), removing with pop(), popitem(), and del statement.',
        },
        {
          title: 'Dictionary Methods, Nested Dictionaries & Dictionary Comprehension',
          description: 'keys(), values(), items() view objects, multi-level nested dictionaries, and dictionary comprehension syntax.',
        },
      ],
    },
    {
      day: 12,
      title: 'Day 12 — Comprehensions',
      level: 'Intermediate',
      hours: 3.5,
      resourceType: 'Comprehensions Studio',
      practiceQuestion: 'Write one-line comprehensions to transpose a matrix, filter even squares, and invert a dictionary mapping',
      topics: [
        {
          title: 'List Comprehension & List Comprehension with Conditions',
          description: 'Transforming sequences into lists: [expr for item in iterable if condition], performance vs loops.',
        },
        {
          title: 'Nested List Comprehension & Set Comprehension',
          description: 'Flattening 2D arrays, multi-level for clauses in list comprehension, and {expr for x in iterable} set comprehension.',
        },
        {
          title: 'Dictionary Comprehension & Generator Expressions',
          description: '{k: v for ...} dict comprehensions and (expr for ...) memory-efficient lazy generator expressions.',
        },
      ],
    },
    {
      day: 13,
      title: 'Day 13 — Functions',
      level: 'Intermediate',
      hours: 3.5,
      resourceType: 'Functions Studio',
      practiceQuestion: 'Design a modular pricing calculator with positional, default, and keyword parameters',
      topics: [
        {
          title: 'Defining Functions, Calling Functions & Return Values',
          description: 'def keyword, function signatures, return statements, returning multiple values as tuples, and docstrings.',
        },
        {
          title: 'Parameters & Arguments, Default Arguments',
          description: 'Difference between parameters and arguments, default fallback values, and the mutable default argument trap.',
        },
        {
          title: 'Keyword Arguments, Positional Arguments & Function Scope',
          description: 'Passing arguments by keyword vs position, keyword-only parameters (*), and initial local scope isolation.',
        },
      ],
    },
    {
      day: 14,
      title: 'Day 14 — Advanced Functions',
      level: 'Intermediate',
      hours: 4,
      resourceType: 'Advanced Functions Lab',
      practiceQuestion: 'Implement a recursive binary search and an event logger using dynamic *args and **kwargs',
      topics: [
        {
          title: '*args & **kwargs Dynamic Arguments',
          description: 'Accepting arbitrary positional arguments as tuple (*args) and keyword arguments as dictionary (**kwargs).',
        },
        {
          title: 'Scope: Local Variables, Global Variables, global & nonlocal',
          description: 'LEGB lookup rules, declaring module-level global variables, and modifying enclosing scope with nonlocal.',
        },
        {
          title: 'Recursion & Recursive Problem Solving',
          description: 'Base cases, recursive steps, call stack visualization, and recursion depth limits in Python.',
        },
      ],
    },
    {
      day: 15,
      title: 'Day 15 — Lambda & Functional Programming',
      level: 'Intermediate',
      hours: 3.5,
      resourceType: 'Functional Programming Lab',
      practiceQuestion: 'Process a list of sales records using lambdas, map, filter, and functools.reduce in a single pipeline',
      topics: [
        {
          title: 'Lambda Functions',
          description: 'Anonymous inline functions with lambda keyword, syntax, single-expression restrictions, and sort key usage.',
        },
        {
          title: 'map(), filter(), reduce()',
          description: 'Transforming iterables with map(), filtering truthy values with filter(), and sequence reduction via functools.reduce().',
        },
        {
          title: 'Higher-Order Functions: Functions as Arguments & Return Values',
          description: 'First-class citizens in Python: passing functions into other functions and returning dynamically generated functions.',
        },
      ],
    },
    {
      day: 16,
      title: 'Day 16 — Modules & Packages',
      level: 'Intermediate',
      hours: 3.5,
      resourceType: 'Packaging Lab',
      practiceQuestion: 'Create a custom math utilities package with __init__.py, import submodules, and run standalone tests',
      topics: [
        {
          title: 'Modules: import, from ... import & Aliases',
          description: 'Modularizing code into .py files, importing entire modules, selective imports with from, and as aliases.',
        },
        {
          title: 'Creating Custom Modules & Packages with __init__.py',
          description: 'Structuring directories into packages, __init__.py role, controlling exports with __all__, and relative imports.',
        },
        {
          title: 'Python Standard Library & pip Package Management',
          description: 'Tour of core standard libraries and installing third-party packages from PyPI using pip.',
        },
      ],
    },
    {
      day: 17,
      title: 'Day 17 — Virtual Environments & Package Management',
      level: 'Intermediate',
      hours: 3,
      resourceType: 'CLI Dev Tools',
      practiceQuestion: 'Create and activate a venv, install packages, pin requirements.txt, and freeze clean project dependencies',
      topics: [
        {
          title: 'Virtual Environments: venv, Activating & Deactivating',
          description: 'Why isolated environments prevent dependency conflicts, creating venv with python -m venv, and activation scripts.',
        },
        {
          title: 'Installing, Updating & Removing Packages',
          description: 'pip install, pip install --upgrade, pip uninstall, and inspecting installed packages with pip list.',
        },
        {
          title: 'requirements.txt & Package Version Management',
          description: 'Exporting dependencies with pip freeze > requirements.txt, version pinning (~=, ==, >=), and reproducibility.',
        },
      ],
    },
    {
      day: 18,
      title: 'Day 18 — File Handling',
      level: 'Intermediate',
      hours: 3.5,
      resourceType: 'File System Lab',
      practiceQuestion: 'Build a log file parser that opens, reads, and appends error counts using safe context managers',
      topics: [
        {
          title: 'Opening Files, File Modes & with open()',
          description: 'open() syntax, file modes (r, w, a, x, r+), text vs binary, and guaranteed deterministic cleanup with with statement.',
        },
        {
          title: 'Reading, Writing & Appending Files',
          description: 'read(), readline(), readlines(), write(), writelines(), and iterating directly line-by-line over file handles.',
        },
        {
          title: 'File Position (seek/tell) & Working with Directories',
          description: 'Moving file cursor with seek(), checking offset with tell(), and directory navigation with os and pathlib.',
        },
      ],
    },
    {
      day: 19,
      title: 'Day 19 — CSV & JSON',
      level: 'Intermediate',
      hours: 3.5,
      resourceType: 'Data Serialization Lab',
      practiceQuestion: 'Read a CSV dataset of placement candidates, parse it into structured JSON, and write to disk',
      topics: [
        {
          title: 'CSV Files: Reading CSV & Writing CSV',
          description: 'Standard csv module: csv.reader, csv.writer, csv.DictReader, and csv.DictWriter with header mappings.',
        },
        {
          title: 'JSON Structure: json.loads() & json.dumps()',
          description: 'JSON format specifications, parsing JSON strings into Python dicts with loads(), and serializing with dumps(indent=2).',
        },
        {
          title: 'Reading JSON Files & Writing JSON Files',
          description: 'Direct file stream I/O using json.load(file) and json.dump(data, file), handling custom object serialization.',
        },
      ],
    },
    {
      day: 20,
      title: 'Day 20 — Exception Handling',
      level: 'Intermediate',
      hours: 4,
      resourceType: 'Error Handling Lab',
      practiceQuestion: 'Build a custom BankTransactionError hierarchy and handle edge cases with try-except-else-finally',
      topics: [
        {
          title: 'Errors vs Exceptions & Exception Hierarchy',
          description: 'Syntax errors vs runtime exceptions, BaseException and Exception tree, and why catching bare Exception is anti-pattern.',
        },
        {
          title: 'try, except, Multiple Exceptions, else & finally',
          description: 'Guarded try blocks, handling specific exceptions in order, else block for clean runs, and finally cleanup.',
        },
        {
          title: 'raise Statement & Custom Exceptions',
          description: 'Explicitly raising exceptions with raise, creating user-defined exceptions by subclassing Exception, and exception chaining.',
        },
      ],
    },
    {
      day: 21,
      title: 'Day 21 — OOP Fundamentals',
      level: 'Advanced',
      hours: 4,
      resourceType: 'OOP Architecture Lab',
      practiceQuestion: 'Design a Student and PlacementDrive class system with instance attributes, methods, and shared class counters',
      topics: [
        {
          title: 'Object-Oriented Programming: Classes, Objects & self',
          description: 'OOP paradigm, class blueprints, instance creation, and the explicit self instance reference parameter.',
        },
        {
          title: 'Attributes, Methods & the __init__() Constructor',
          description: 'Instance initialization with __init__(), defining instance methods, and invoking methods on objects.',
        },
        {
          title: 'Instance Variables & Class Variables',
          description: 'Per-instance state vs class-level shared memory, modifying class variables, and variable shadowing traps.',
        },
      ],
    },
    {
      day: 22,
      title: 'Day 22 — Inheritance',
      level: 'Advanced',
      hours: 4,
      resourceType: 'OOP Inheritance Studio',
      practiceQuestion: 'Implement a multi-level and hierarchical Employee -> Developer -> TechLead structure using super()',
      topics: [
        {
          title: 'Inheritance Basics: Single Inheritance & Multiple Inheritance',
          description: 'Subclassing parent classes (class Child(Parent):), multiple parent inheritance, and the is-a relationship.',
        },
        {
          title: 'Multilevel Inheritance & Hierarchical Inheritance',
          description: 'Grandparent -> Parent -> Child chains and multiple siblings inheriting from a common base class.',
        },
        {
          title: 'super() & Method Overriding',
          description: 'Overriding parent methods in child classes and delegating execution to super().__init__() using MRO.',
        },
      ],
    },
    {
      day: 23,
      title: 'Day 23 — Polymorphism & Encapsulation',
      level: 'Advanced',
      hours: 4,
      resourceType: 'OOP Design Lab',
      practiceQuestion: 'Build an account model with private balance (__balance), getters/setters, and overloaded addition operator',
      topics: [
        {
          title: 'Polymorphism & Duck Typing',
          description: 'Uniform interfaces for different classes ("If it walks like a duck..."), and polymorphic function calls.',
        },
        {
          title: 'Method Overriding & Operator Overloading',
          description: 'Redefining base behavior in subclasses and overloading operators (+, -, ==) using dunder methods.',
        },
        {
          title: 'Encapsulation: Public, Protected, Private Members, Getters & Setters',
          description: 'Data hiding, naming conventions (_single underscore vs __name mangling), and @property getter/setter decorators.',
        },
      ],
    },
    {
      day: 24,
      title: 'Day 24 — Abstraction & Special Methods',
      level: 'Advanced',
      hours: 4,
      resourceType: 'Pythonic Magic Lab',
      practiceQuestion: 'Create an abstract DatabaseConnector class with abc and implement __str__, __repr__, __len__, and __eq__',
      topics: [
        {
          title: 'Abstraction: Abstract Classes, Abstract Methods & abc Module',
          description: 'Hiding implementation details, declaring interface contracts with ABC and @abstractmethod decorators.',
        },
        {
          title: 'Magic/Dunder Methods: __str__() & __repr__()',
          description: 'Human-readable formatting with __str__() vs unambiguous developer debugging representation with __repr__().',
        },
        {
          title: 'Special Methods: __len__() & __eq__()',
          description: 'Making custom classes compatible with built-in len() function and defining value equality with __eq__().',
        },
      ],
    },
    {
      day: 25,
      title: 'Day 25 — Iterators & Generators',
      level: 'Advanced',
      hours: 4,
      resourceType: 'Streaming & Iteration Lab',
      practiceQuestion: 'Build a custom Fibonacci iterator class with __iter__/__next__ and an infinite prime number generator with yield',
      topics: [
        {
          title: 'Iterable vs Iterator, iter() & next()',
          description: 'How Python loops under the hood, calling iter() on iterables, producing elements with next(), and StopIteration.',
        },
        {
          title: 'Creating Custom Iterators & Iterator Protocol',
          description: 'Implementing custom classes that conform to the iterator protocol with __iter__() and __next__() methods.',
        },
        {
          title: 'Generators: yield, Generator Expressions & Generator Advantages',
          description: 'Writing generator functions with yield, lazy on-demand evaluation, and massive memory savings over lists.',
        },
      ],
    },
    {
      day: 26,
      title: 'Day 26 — Decorators & Context Managers',
      level: 'Advanced',
      hours: 4.5,
      resourceType: 'Decorators Studio',
      practiceQuestion: 'Write a @timing_decorator with functools.wraps and create a custom DatabaseTransaction context manager',
      topics: [
        {
          title: 'Nested Functions & Closures',
          description: 'Defining functions inside other functions, lexical scoping, and closures that retain access to outer variables.',
        },
        {
          title: 'Decorators: Function Decorators, Decorators with Arguments & Multiple Decorators',
          description: '@decorator syntax, wrapping functions with functools.wraps, decorators accepting arguments, and chaining.',
        },
        {
          title: 'Context Managers: with Statement & Creating Custom Context Managers',
          description: 'Building custom context managers via __enter__/__exit__ methods and using the @contextlib.contextmanager generator.',
        },
      ],
    },
    {
      day: 27,
      title: 'Day 27 — Regular Expressions & Built-in Libraries',
      level: 'Advanced',
      hours: 4,
      resourceType: 'Regex & Libs Sandbox',
      practiceQuestion: 'Validate email/phone numbers with re.search/re.findall, calculate date differences, and pick random samples',
      topics: [
        {
          title: 'Regular Expressions: Regex Basics, re.search(), re.match()',
          description: 'Regex patterns, character classes, anchors (^, $), re.search() anywhere in text vs re.match() at start.',
        },
        {
          title: 'Advanced Regex: re.findall(), re.sub(), Groups & Quantifiers',
          description: 'Extracting all matches with findall(), search-and-replace with sub(), capturing groups (), and quantifiers (*, +, ?, {m,n}).',
        },
        {
          title: 'Built-in Libraries: math, random, datetime',
          description: 'Standard library utilities: math (sqrt, ceil, floor), random (randint, choice, shuffle), and datetime (date, time, timedelta).',
        },
      ],
    },
    {
      day: 28,
      title: 'Day 28 — Collections & Advanced Python',
      level: 'Advanced',
      hours: 4.5,
      resourceType: 'Collections Lab',
      practiceQuestion: 'Group anagrams using defaultdict(list), count word frequencies with Counter, and demonstrate copy.deepcopy',
      topics: [
        {
          title: 'collections Module: Counter, defaultdict, deque, namedtuple',
          description: 'High-performance specialized container datatypes for frequency tracking, default values, double-ended queues, and records.',
        },
        {
          title: 'Functional Tools: itertools & functools',
          description: 'Combinatoric generators in itertools (permutations, combinations, cycle) and functools (lru_cache, partial).',
        },
        {
          title: 'Memory & Internals: Mutable vs Immutable, Shallow Copy, Deep Copy & Garbage Collection',
          description: 'Object references, shallow copy vs deepcopy recursion, reference counting, and Python cyclic garbage collection.',
        },
      ],
    },
    {
      day: 29,
      title: 'Day 29 — Type Hints & Modern Python',
      level: 'Advanced',
      hours: 4,
      resourceType: 'Modern Python Studio',
      practiceQuestion: 'Refactor code using type annotations, Optional/Union, @dataclass with default values, and match-case statements',
      topics: [
        {
          title: 'Type Annotations: Function Type Hints, Optional, Union & Generic Types',
          description: 'PEP 484 type annotations, typing module (Optional, Union, List, Dict, Tuple, Any, Callable), and static type checking.',
        },
        {
          title: 'Dataclasses & Enums',
          description: 'Modern @dataclass decorator for auto-generating __init__, __repr__, __eq__, and enum.Enum for named constant sets.',
        },
        {
          title: 'Modern Python: Structural Pattern Matching, Walrus Operator & Modern Features',
          description: 'Python 3.10+ match-case statement, the walrus assignment expression operator (:=), and modern dict union operators (|).',
        },
      ],
    },
    {
      day: 30,
      title: 'Day 30 — Python Standard Library & Integration Concepts',
      level: 'Advanced',
      hours: 4.5,
      resourceType: 'Capstone & Best Practices Lab',
      practiceQuestion: 'Build a production CLI tool parsing arguments with argparse, fetching REST JSON data, and logging status cleanly',
      topics: [
        {
          title: 'System & OS Tools: os, pathlib, sys, logging, argparse & Environment Variables',
          description: 'Operating system file operations, path manipulations, sys exit/arguments, standard logging levels, and argparse CLI parsing.',
        },
        {
          title: 'Network & REST APIs: HTTP Requests, REST API Basics & JSON API Data',
          description: 'Sending HTTP GET/POST requests, HTTP status codes, handling JSON payloads, and consuming external REST APIs.',
        },
        {
          title: 'Python Database Connectivity Concepts & Python Coding Best Practices (PEP 8)',
          description: 'DB-API 2.0 standards, connection cursors, parameterized queries preventing SQL injection, and PEP 8 clean code guidelines.',
        },
      ],
    },
  ];

  return data.map((d) => ({
    id: `py_day_${d.day}`,
    day: `Day ${d.day}`,
    topic: d.title,
    level: d.level,
    hours: d.hours,
    resourceType: d.resourceType,
    practiceQuestion: d.practiceQuestion,
    completed: false,
    topics: d.topics,
    tasks: d.topics.map((t) => t.title),
  }));
}

// GO (GOLANG): 30 Days x 3 Topics = 90 Topics
function getGo30Days(): RoadmapTask[] {
  const titles = [
    { title: 'Go Workspace, Modules & Toolchain', t1: 'Go Philosophy (Simplicity, Orthogonality, Performance)', t2: 'go mod init, go build, go run, and go test', t3: 'Package main & The Entry func main()' },
    { title: 'Variables, Type Inference & Constants', t1: 'var keyword vs Short Variable Declaration (:=)', t2: 'Zero Values in Go (0, "", nil, false)', t3: 'Untyped vs Typed Constants & iota Enumerator' },
    { title: 'Primitive Types, Conversions & Formatted I/O', t1: 'Integers, Floats, Strings (UTF-8 byte slices)', t2: 'Explicit Type Conversion (No implicit promotion)', t3: 'fmt Package Formatting (%v, %+v, %#v, %T, %d)' },
    { title: 'Control Flow: if, switch & No Parentheses', t1: 'if statements with Short Initialization Statements', t2: 'switch-case (No automatic fallthrough, fallthrough keyword)', t3: 'Type Switches for Dynamic Type Checking' },
    { title: 'Loops in Go: The Single for Keyword', t1: 'Standard Three-component for loop', t2: 'for as while loop & Infinite Loops', t3: 'for-range Loop over Strings, Slices and Maps' },
    { title: 'Arrays & Slices Fundamentals', t1: 'Fixed-size Arrays vs Dynamic Slices', t2: 'Slice Header Anatomy (Pointer, Length, Capacity)', t3: 'make([]T, len, cap) & Slicing Syntax [low:high:max]' },
    { title: 'Slice Operations & Memory Sharing', t1: 'append() Mechanics & Slice Reallocation', t2: 'copy() Function & Memory Isolation', t3: 'Subslice Pitfalls: Preventing Memory Leaks' },
    { title: 'Maps: Hash Tables in Go', t1: 'map[K]V Creation with make() and Literals', t2: 'The Comma-ok Idiom for Key Existence Checks', t3: 'Deleting Keys & Map Non-thread-safe Caveat' },
    { title: 'Functions, Multiple Returns & Named Returns', t1: 'Function Declarations & Parameter Types', t2: 'Multiple Return Values (e.g. (result, error))', t3: 'Named Return Values & Naked Return Risks' },
    { title: 'Pointers & Pass-by-Value Semantics', t1: 'Go Pointers (& for Address, * for Dereferencing)', t2: 'Pass-by-Value Everywhere in Go', t3: 'When to Use Pointer Receivers vs Value Receivers' },
    { title: 'Structs & Custom Data Types', t1: 'type StructName struct { ... } Syntax', t2: 'Struct Instantiation & Field Access', t3: 'Anonymous Structs & Struct Tags (e.g. `json:"name"`' },
    { title: 'Methods on Structs (Value vs Pointer Receivers)', t1: 'Method Receivers (func (s Struct) Method())', t2: 'Pointer Receivers for Mutation and Zero-Copy', t3: 'Nil Receivers & Calling Methods on nil Structs' },
    { title: 'Composition over Inheritance (Embedding)', t1: 'Struct Embedding for Code Reuse', t2: 'Field & Method Promotion from Embedded Structs', t3: 'Overriding Embedded Methods' },
    { title: 'Interfaces: Implicit Implementation', t1: 'Interface Definition & Implicit Compliance', t2: 'Empty Interface (interface{} / any in Go 1.18+)', t3: 'Type Assertions (x.(T)) & Safety Checks' },
    { title: 'Error Handling: The Go Way', t1: 'The error Built-in Interface', t2: 'Custom Errors with fmt.Errorf() and errors.New()', t3: 'Error Wrapping with %w & errors.Is() / errors.As()' },
    { title: 'defer, panic & recover Flow', t1: 'The defer Statement (LIFO Execution Order)', t2: 'panic for Unrecoverable System Failures', t3: 'recover() in Deferred Functions for Graceful Recovery' },
    { title: 'Goroutines: Lightweight Concurrency', t1: 'OS Threads vs Go Goroutines (2KB Initial Stack)', t2: 'Spawning Goroutines with the go keyword', t3: 'The Go Runtime Scheduler (M:N Muxing, P, M, G)' },
    { title: 'Channels: Communicating Sequential Processes', t1: 'Do not communicate by sharing memory; share memory by communicating', t2: 'Unbuffered Channels (Synchronous Handshake)', t3: 'Buffered Channels (Asynchronous Queue)' },
    { title: 'Channel Patterns & Lifecycle', t1: 'Closing Channels & The Comma-ok Channel Read', t2: 'for-range Loop over Channels', t3: 'Preventing Deadlocks & Goroutine Leaks' },
    { title: 'The select Statement for Concurrency Multiplexing', t1: 'Multiplexing Multiple Channels with select', t2: 'Non-blocking Channel Reads with default:', t3: 'Timeout Patterns with time.After()' },
    { title: 'Sync Package: Mutex & WaitGroups', t1: 'sync.WaitGroup for Waiting on Goroutines', t2: 'sync.Mutex & sync.RWMutex for Shared State', t3: 'The Go Race Detector (go test -race)' },
    { title: 'Atomic Operations & Once Initialization', t1: 'sync/atomic Package for Lockless Primitives', t2: 'sync.Once for Safe Singleton Initialization', t3: 'sync.Pool for High-performance Object Reuse' },
    { title: 'Context Package: Cancellation & Timeouts', t1: 'context.Context Interface Anatomy', t2: 'context.WithCancel() for Stopping Goroutines', t3: 'context.WithTimeout() and context.WithValue()' },
    { title: 'Go Standard Library: I/O & Networking', t1: 'io.Reader & io.Writer Universal Interfaces', t2: 'bufio for Buffered Reading & Writing', t3: 'net/http Client for HTTP Requests' },
    { title: 'Building REST APIs with net/http', t1: 'http.Handler & http.HandlerFunc Interfaces', t2: 'http.ServeMux & Routing in Go 1.22+', t3: 'Middleware Chains in Go Web Servers' },
    { title: 'JSON Serialization & Struct Tags', t1: 'json.Marshal() and json.Unmarshal()', t2: 'json.Encoder & json.Decoder Streaming', t3: 'Custom Unmarshaler Implementations' },
    { title: 'Database Access with database/sql', t1: 'database/sql Driver Registration & Connection Pooling', t2: 'Executing Queries (QueryRow, Query, Exec)', t3: 'Transactions (tx.Begin, tx.Commit, tx.Rollback)' },
    { title: 'Go Generics (Go 1.18+)', t1: 'Generic Functions (func Map[T any](...))', t2: 'Type Constraints & the comparable Keyword', t3: 'Writing Reusable Data Structures with Generics' },
    { title: 'Testing & Benchmarking in Go', t1: 'Writing Unit Tests (func TestX(t *testing.T))', t2: 'Table-driven Tests (The Standard Go Pattern)', t3: 'Benchmark Tests (func BenchmarkX(b *testing.B))' },
    { title: 'Go Microservices Capstone & Placement Prep', t1: 'Building a Production Microservice with gRPC & HTTP', t2: 'Dockerizing Go Binaries with Scratch / Alpine', t3: 'Go Concurrency Interview Challenges & STAR Answers' },
  ];

  return titles.map((t, idx) => {
    const day = idx + 1;
    const level: 'Beginner' | 'Intermediate' | 'Advanced' =
      day <= 10 ? 'Beginner' : day <= 20 ? 'Intermediate' : 'Advanced';
    const topics: [SyllabusDayTopic, SyllabusDayTopic, SyllabusDayTopic] = [
      { title: `Topic 1: ${t.t1}`, description: `Idiomatic Go design and syntax mechanics for ${t.t1}.` },
      { title: `Topic 2: ${t.t2}`, description: `Hands-on coding and memory safety patterns in ${t.t2}.` },
      { title: `Topic 3: ${t.t3}`, description: `Concurrency pitfalls, performance benchmarks and interview questions for ${t.t3}.` },
    ];
    return {
      id: `go_day_${day}`,
      day: `Day ${day}`,
      topic: t.title,
      level,
      hours: day > 20 ? 4.5 : day > 10 ? 3.5 : 3,
      resourceType: 'Go Playground & CLI',
      practiceQuestion: `Build an idiomatic Go solution for ${t.title} with 0 race conditions`,
      completed: false,
      topics,
      tasks: topics.map((top) => top.title),
    };
  });
}

// RUST: 30 Days x 3 Topics = 90 Topics
function getRust30Days(): RoadmapTask[] {
  const titles = [
    { title: 'Rust Toolchain, Cargo & Safety Philosophy', t1: 'Rustup, Rustc, and Cargo Project Manager', t2: 'Memory Safety Without a Garbage Collector', t3: 'Hello World & Cargo.toml Manifest File' },
    { title: 'Variables, Mutability & Shadowing', t1: 'Immutability by Default (let vs let mut)', t2: 'Variable Shadowing and Rebinding', t3: 'Constants (const) vs Immutable Variables' },
    { title: 'Data Types, Scalar Types & Type Inference', t1: 'Integer Types, Overflow in Debug vs Release', t2: 'Floating-Point, Boolean & Char Types', t3: 'Compound Types: Tuples & Fixed-Size Arrays' },
    { title: 'Functions, Statements & Expressions', t1: 'Function Signatures and Return Types (-> T)', t2: 'Statements vs Expressions (Implicit Returns Without ;)', t3: 'Code Blocks as Expressions' },
    { title: 'Control Flow: if, loop, while & for', t1: 'if as an Expression (let x = if cond { 1 } else { 2 })', t2: 'loop and Returning Values from Loops with break', t3: 'for-in Loops over Ranges and Iterators' },
    { title: 'The Core Ownership Model', t1: 'Ownership Rules: Each Value Has an Owner', t2: 'Move Semantics vs Copy Trait (Stack vs Heap)', t3: 'Drop Trait & Automatic Resource Deallocation' },
    { title: 'References & Borrowing', t1: 'Immutable References (&T) and Read-Only Access', t2: 'Mutable References (&mut T) and Exclusivity Rule', t3: 'Data Race Prevention: The Borrow Checker Rules' },
    { title: 'The Slice Type (&[T] & &str)', t1: 'String Slices (&str) vs String Objects', t2: 'Array Slices (&[T]) as Contiguous Views', t3: 'Why Slices Prevent Out-of-Bounds Memory Bugs' },
    { title: 'Structs & Custom Data Types', t1: 'Defining Structs and Instantiating Fields', t2: 'Tuple Structs & Unit-Like Structs', t3: 'Method Syntax with impl Blocks and self' },
    { title: 'Enums & The Option<T> Type', t1: 'Enums with Embedded Data in Variants', t2: 'The Option<T> Enum: Eradicating Null Pointer Exceptions', t3: 'Unwrapping Options Safely (unwrap_or, and_then)' },
    { title: 'Pattern Matching: match & if let', t1: 'The match Control Flow Construct (Exhaustive Checking)', t2: 'Matching with Guards (if cond in match arms)', t3: 'Concise Control Flow with if let and let else' },
    { title: 'Packages, Crates & Modules', t1: 'Cargo Workspace, Binary Crates vs Library Crates', t2: 'Modules (mod) & Privacy Boundaries (pub, pub(crate))', t3: 'use Keyword and Idiomatic Paths' },
    { title: 'Common Collections: Vectors (Vec<T>)', t1: 'Vec<T> Creation, Pushing & Indexing', t2: 'Borrowing Elements vs Vector Reallocation', t3: 'Iterating over Vectors Safely' },
    { title: 'Common Collections: String & HashMap', t1: 'String Internals: UTF-8 Encoded Vector of Bytes', t2: 'HashMap<K, V> Creation, Hashing & Ownership', t3: 'Entry API (entry().or_insert()) for Efficient Updates' },
    { title: 'Error Handling: Result<T, E> & ? Operator', t1: 'Unrecoverable Errors with panic!', t2: 'Recoverable Errors with Result<T, E>', t3: 'The Question Mark Operator (?) for Error Propagation' },
    { title: 'Custom Error Types in Rust', t1: 'Defining Custom Error Enums', t2: 'Implementing std::error::Error and std::fmt::Display', t3: 'The thiserror and anyhow Crates in Production' },
    { title: 'Generics in Functions & Structs', t1: 'Generic Functions and Type Parameters (<T>)', t2: 'Generic Structs and Enums', t3: 'Monomorphization: Zero-Cost Abstractions at Compile-Time' },
    { title: 'Traits: Defining Shared Behavior', t1: 'Defining Traits & Implementing Traits on Types', t2: 'Default Trait Implementations', t3: 'Traits as Parameters (impl Trait Syntax)' },
    { title: 'Trait Bounds & Advanced Traits', t1: 'Trait Bound Syntax (<T: Display + Clone>)', t2: 'The where Clause for Clean Trait Bounds', t3: 'Conditionally Implementing Methods with Trait Bounds' },
    { title: 'Lifetimes: Preventing Dangling References', t1: 'Why Lifetimes Exist (Ensuring References Stay Valid)', t2: 'Lifetime Annotations in Function Signatures (\'a)', t3: 'Lifetime Elision Rules & Structs with References' },
    { title: 'Closures: Anonymous Functions That Capture State', t1: 'Closure Syntax and Type Inference', t2: 'Capturing References vs Moving Ownership (move keyword)', t3: 'The Fn, FnMut, and FnOnce Traits' },
    { title: 'Iterators & Functional Combinators', t1: 'The Iterator Trait and next() Method', t2: 'Iterating: iter(), iter_mut(), into_iter()', t3: 'Iterator Adapters: map, filter, fold, collect' },
    { title: 'Smart Pointers: Box<T>', t1: 'Box<T> for Allocating Data on the Heap', t2: 'Recursive Types & Indirection (Cons Lists)', t3: 'Deref and Drop Traits in Smart Pointers' },
    { title: 'Smart Pointers: Rc<T> & RefCell<T>', t1: 'Rc<T> Reference Counting for Shared Ownership', t2: 'RefCell<T> and Interior Mutability Pattern', t3: 'Combining Rc<RefCell<T>> for Shared Mutable Data' },
    { title: 'Concurrency: Threads & Message Passing', t1: 'Spawning Threads with thread::spawn and move Closures', t2: 'Message Passing Using Channels (mpsc)', t3: 'Channel Sender Cloning & Ownership Transfer' },
    { title: 'Shared-State Concurrency: Mutex & Arc', t1: 'Mutex<T> for Mutual Exclusion', t2: 'Arc<T> (Atomic Reference Counting) for Cross-Thread Sharing', t3: 'Deadlock Prevention & The Send and Sync Traits' },
    { title: 'Asynchronous Rust with Tokio', t1: 'Async / Await Syntax in Rust', t2: 'Futures and The Tokio Runtime', t3: 'Async I/O and Spawning Async Tasks' },
    { title: 'Unsafe Rust & Systems Programming', t1: 'The unsafe Keyword & Raw Pointers (*const T, *mut T)', t2: 'Calling Unsafe Functions and External FFI (C code)', t3: 'Writing Safe Abstractions Over Unsafe Code' },
    { title: 'Writing Tests, Benchmarks & Documentation', t1: 'Unit Tests (#[cfg(test)]) and Integration Tests', t2: 'Doc Tests (Code in Comments Executed as Tests)', t3: 'Criterion for Statistical Micro-benchmarks' },
    { title: 'Rust Placement Capstone & Mock Interview', t1: 'Building a High-Performance Multithreaded Web Server', t2: 'Ownership, Borrowing & Lifetime Interview Challenges', t3: 'System Architecture & Behavioral STAR Preparation' },
  ];

  return titles.map((t, idx) => {
    const day = idx + 1;
    const level: 'Beginner' | 'Intermediate' | 'Advanced' =
      day <= 10 ? 'Beginner' : day <= 20 ? 'Intermediate' : 'Advanced';
    const topics: [SyllabusDayTopic, SyllabusDayTopic, SyllabusDayTopic] = [
      { title: `Topic 1: ${t.t1}`, description: `Memory safety, compiler constraints and mechanics for ${t.t1}.` },
      { title: `Topic 2: ${t.t2}`, description: `Hands-on coding, borrow checker patterns and debugging ${t.t2}.` },
      { title: `Topic 3: ${t.t3}`, description: `High-yield technical interview questions and zero-cost abstractions for ${t.t3}.` },
    ];
    return {
      id: `rust_day_${day}`,
      day: `Day ${day}`,
      topic: t.title,
      level,
      hours: day > 20 ? 4.5 : day > 10 ? 3.5 : 3,
      resourceType: 'Rust Playground & Cargo',
      practiceQuestion: `Implement memory-safe Rust solution for ${t.title} satisfying all borrow checker rules`,
      completed: false,
      topics,
      tasks: topics.map((top) => top.title),
    };
  });
}

function getCSharp30Days(): RoadmapTask[] {
  const titles = [
    { title: '.NET Architecture, CLR, CTS, CLS & Managed Execution', t1: 'C# vs .NET, Common Language Runtime (CLR) & JIT Compilation', t2: 'CTS, CLS, Assemblies (.dll, .exe) and Namespaces', t3: 'Managed vs Unmanaged Code & Garbage Collection Overview' },
    { title: 'C# Syntax, Data Types & Variables', t1: 'Value Types vs Reference Types (Stack vs Heap allocation)', t2: 'Built-in Primitives (int, long, double, bool, char, decimal)', t3: 'The object Base Class & Boxing / Unboxing Performance Costs' },
    { title: 'Variable Declarations, Type Safety & Nullable Types', t1: 'Explicit Typing vs Implicit var vs dynamic vs object', t2: 'Nullable Value Types (Nullable<T>, int?) & Nullable Reference Types', t3: 'Null-Coalescing (??, ??=) and Null-Conditional (?.) Operators' },
    { title: 'Operators, Expressions & Pattern Matching', t1: 'Arithmetic, Logical, Bitwise and Relational Operators', t2: 'Type Testing & Casting: is, as, and typeof Operators', t3: 'C# Pattern Matching: Type Patterns, Switch Expressions & Property Patterns' },
    { title: 'Control Flow & Conditional Branching', t1: 'if-else Statements & Nested Conditions', t2: 'Switch Statements vs Modern Pattern Matching Switch Expressions', t3: 'Ternary Conditional Operator (?:) & Guard Clauses' },
    { title: 'Loops, Iteration & Jump Statements', t1: 'for, while, and do-while Iterative Constructs', t2: 'foreach Loop & IEnumerable Iteration Semantics', t3: 'break, continue, return, and goto Jump Statements' },
    { title: 'Methods, Parameters & Method Overloading', t1: 'Method Signatures, Return Values and Expression-Bodied Methods', t2: 'Parameter Modifiers: ref, out, in, and params Keyword', t3: 'Method Overloading Rules, Compile-time Resolution & Optional Parameters' },
    { title: 'Classes, Objects & Properties', t1: 'Class vs Object (Blueprint vs Instance in Managed Memory)', t2: 'Fields vs Properties, Auto-Implemented Properties & init-only Setters', t3: 'Object Initializers, new Operator & Memory Allocation' },
    { title: 'Constructors, Destructors & Static Classes', t1: 'Default, Parameterized & Static Constructors', t2: 'Constructor Chaining (this(), base()) & Private Constructors', t3: 'Destructors (Finalizers) vs IDisposable Pattern' },
    { title: 'Encapsulation & Access Modifiers', t1: 'Encapsulation Principle & Data Hiding via Properties', t2: 'Access Modifiers: public, private, protected, internal, protected internal', t3: 'file-scoped types and Module Encapsulation in C#' },
    { title: 'Inheritance & Class Hierarchies', t1: 'Single Class Inheritance & The base Keyword', t2: 'Member Shadowing (new keyword) vs Member Overriding (override keyword)', t3: 'sealed Classes & Methods (Preventing Inheritance)' },
    { title: 'Polymorphism & Virtual Methods', t1: 'Compile-time (Static) vs Runtime (Dynamic) Polymorphism', t2: 'virtual, override, and base Method Invocation Mechanism', t3: 'Virtual Method Table (vtable) and Dynamic Dispatch Internals' },
    { title: 'Abstract Classes & Abstract Methods', t1: 'abstract Keyword for Incomplete Base Implementations', t2: 'Abstract Methods vs Virtual Methods vs Concrete Methods', t3: 'Abstract Class Design Patterns & Template Method Pattern' },
    { title: 'Interfaces & Interface Implementation', t1: 'Interface Definition & Multiple Interface Implementation', t2: 'Abstract Class vs Interface (When to use which)', t3: 'Explicit Interface Implementation & Default Interface Methods (C# 8+)' },
    { title: 'Structs, Enums & Memory Semantics', t1: 'struct (Value Type) vs class (Reference Type) Deep Dive', t2: 'readonly struct, ref struct & Stack Allocation Guarantees', t3: 'enum Types, Underlying Integral Types & [Flags] Bitwise Enums' },
    { title: 'Exception Handling & Custom Exceptions', t1: 'try, catch, finally Blocks & Exception Propagation', t2: 'Exception Filters (when clause) & Rethrowing (throw vs throw ex)', t3: 'Custom Exception Classes & Application Exception Best Practices' },
    { title: 'Memory Management, Garbage Collection & IDisposable', t1: 'Garbage Collector Generations (Gen 0, Gen 1, Gen 2) & LOH', t2: 'IDisposable Interface & The using Statement / Declaration', t3: 'Dispose() vs Finalize() (Destructor) & SafeHandle' },
    { title: 'Strings, String Manipulation & StringBuilder', t1: 'String Immutability, String Interning Pool & Memory Overhead', t2: 'String Formatting, String Interpolation ($) & Raw String Literals', t3: 'StringBuilder vs string Concatenation & Performance Benchmarks' },
    { title: 'Arrays, Array Methods & Multi-dimensional Arrays', t1: 'Single-Dimensional Arrays, Array Class Methods (Sort, Reverse, BinarySearch)', t2: 'Rectangular (2D [,]) vs Jagged Arrays ([][]) Memory Differences', t3: 'Span<T> and Memory<T> for High-Performance Slice Operations' },
    { title: 'Collections: List<T>, ArrayList & Collection Initializers', t1: 'List<T> Internal Array Resizing, Capacity vs Count', t2: 'List<T> vs ArrayList (Type Safety & Boxing Avoidance)', t3: 'Collection Initializers, LinkedList<T>, Queue<T>, and Stack<T>' },
    { title: 'Hash Tables, Dictionaries & Hash Sets', t1: 'Dictionary<TKey, TValue> Bucket Mechanics & Hash Codes', t2: 'Dictionary vs Hashtable & KeyValuePair Enumeration', t3: 'HashSet<T> for O(1) Lookups & Mathematical Set Operations' },
    { title: 'Generic Programming in C#', t1: 'Generics (Generic Classes, Methods & Delegates)', t2: 'Generic Constraints (where T : class, struct, new(), IComparable)', t3: 'Covariance (out) and Contravariance (in) in Generic Interfaces' },
    { title: 'IEnumerable, ICollection & IList Interfaces', t1: 'IEnumerable<T> and The IEnumerator<T> Pattern (yield return)', t2: 'ICollection<T> vs IList<T> (Count, Add, Remove vs Indexer)', t3: 'Choosing Between IEnumerable, IQueryable, and List in Real Code' },
    { title: 'Delegates, Multicast Delegates & Events', t1: 'Delegates as Type-Safe Function Pointers', t2: 'Multicast Delegates (+, -, InvocationList)', t3: 'Events (event keyword), Publisher-Subscriber Pattern & EventHandler' },
    { title: 'Func, Action, Predicate & Lambda Expressions', t1: 'Built-in Generic Delegates: Func<T, TResult> and Action<T>', t2: 'Predicate<T> for Boolean Testing & Comparison with Func<T, bool>', t3: 'Lambda Expressions (=>), Closures & Variable Capture Pitfalls' },
    { title: 'Extension Methods, Anonymous Types & Records', t1: 'Extension Methods (this Modifier in static Class)', t2: 'Anonymous Types (new { ... }) & Tuple Types ((string, int))', t3: 'record and record struct (Value-based Equality, with Expression)' },
    { title: 'LINQ Foundations & LINQ Operators', t1: 'Language Integrated Query: Query Syntax vs Method / Fluent Syntax', t2: 'Filtering and Projection: Where, Select, SelectMany', t3: 'Deferred / Lazy Execution vs Immediate Execution (ToList, ToArray, Count)' },
    { title: 'Advanced LINQ: Grouping, Joining & Aggregations', t1: 'GroupBy, OrderBy, ThenBy & Lookup Data Structures', t2: 'Joins: Join, GroupJoin, and Left Outer Join in LINQ', t3: 'LINQ to Objects vs LINQ to Entities (IQueryable Expression Trees)' },
    { title: 'Asynchronous Programming: async, await & Tasks', t1: 'Task, Task<TResult>, and The async / await State Machine', t2: 'Task.WhenAll, Task.WhenAny, and CancellationTokens', t3: 'Task vs Thread (Thread Pool Efficiency) & Avoiding Deadlocks (ConfigureAwait)' },
    { title: 'ASP.NET Core Architecture, Dependency Injection & Security', t1: 'ASP.NET Core Host, Middleware Pipeline & appsettings.json', t2: 'Dependency Injection Service Lifetimes: Transient, Scoped, Singleton', t3: 'JWT Authentication, Authorization ([Authorize]) & Web API Placement Capstone' },
  ];

  return titles.map((t, idx) => {
    const day = idx + 1;
    const level: 'Beginner' | 'Intermediate' | 'Advanced' =
      day <= 10 ? 'Beginner' : day <= 20 ? 'Intermediate' : 'Advanced';
    const topics: [SyllabusDayTopic, SyllabusDayTopic, SyllabusDayTopic] = [
      { title: `Topic 1: ${t.t1}`, description: `Core semantics, CLR mechanics and runtime design for ${t.t1}.` },
      { title: `Topic 2: ${t.t2}`, description: `Hands-on C# coding, standard idioms and edge cases for ${t.t2}.` },
      { title: `Topic 3: ${t.t3}`, description: `Top placement interview questions, architecture trade-offs and best practices for ${t.t3}.` },
    ];
    return {
      id: `csharp_day_${day}`,
      day: `Day ${day}`,
      topic: t.title,
      level,
      hours: day > 20 ? 4.5 : day > 10 ? 3.5 : 3,
      resourceType: 'C# Interactive Studio / .NET CLI',
      practiceQuestion: `Implement production-ready C# solution for ${t.title} with unit tests and clean architecture`,
      completed: false,
      topics,
      tasks: topics.map((top) => top.title),
    };
  });
}

// GENERIC FALLBACK: Generates 30 Days x 3 Topics for any other language/role
function getGenericLanguage30Days(lang: string): RoadmapTask[] {
  const tasks: RoadmapTask[] = [];
  const phases = [
    { title: 'Syntax & Foundations', topics: ['Environment & Tooling', 'Variables & Types', 'Operators & Expressions', 'Conditionals & Branching', 'Loops & Iteration', 'Functions & Scopes', 'Data Structures (Arrays/Lists)', 'Hash Tables & Maps', 'String Processing', 'Memory & Value Models'] },
    { title: 'Intermediate Engineering', topics: ['OOP Concepts & Classes', 'Encapsulation & Interfaces', 'Inheritance & Composition', 'Polymorphism & Dynamic Dispatch', 'Error & Exception Handling', 'File I/O & Serialization', 'Packages & Modularization', 'Built-in Standard Library', 'Iterators & Collections', 'Testing & Debugging Frameworks'] },
    { title: 'Advanced & Placement Prep', topics: ['Concurrency & Multithreading', 'Asynchronous I/O Pipelines', 'Memory Management & Profiling', 'Web Services & REST APIs', 'Database Connectivity (SQL/NoSQL)', 'Security & Best Practices', 'LeetCode Algorithmic Drills', 'System Design Patterns', 'Production Optimization', 'Placement Capstone & Mock Interview'] },
  ];

  let dayCounter = 1;
  phases.forEach((phase, pIdx) => {
    const level: 'Beginner' | 'Intermediate' | 'Advanced' =
      pIdx === 0 ? 'Beginner' : pIdx === 1 ? 'Intermediate' : 'Advanced';

    phase.topics.forEach((topicName) => {
      const topics: [SyllabusDayTopic, SyllabusDayTopic, SyllabusDayTopic] = [
        {
          title: `Topic 1: ${lang} ${topicName} Core Concepts`,
          description: `Master fundamental syntax, keywords, and structural paradigms for ${topicName} in ${lang}.`,
        },
        {
          title: `Topic 2: ${lang} ${topicName} Practical Implementation`,
          description: `Hands-on coding exercises, edge cases, and best practices when working with ${topicName}.`,
        },
        {
          title: `Topic 3: ${lang} ${topicName} Placement Interview Questions`,
          description: `Top company interview questions, Big-O trade-offs, and common interviewer follow-ups for ${topicName}.`,
        },
      ];

      tasks.push({
        id: `gen_day_${dayCounter}`,
        day: `Day ${dayCounter}`,
        topic: `${lang} ${topicName}`,
        level,
        hours: pIdx === 2 ? 4.5 : pIdx === 1 ? 3.5 : 3,
        resourceType: 'Interactive Coding & Practice',
        practiceQuestion: `Solve practical placement exercise on ${lang} ${topicName} with clean tests`,
        completed: false,
        topics,
        tasks: topics.map((t) => t.title),
      });
      dayCounter++;
    });
  });

  return tasks;
}

// Helper project recommendations
function getLanguageProjects(lang: string) {
  return [
    {
      title: `${lang} Full-Stack Placement Management Portal`,
      description: `A production-ready platform featuring authentication, database operations, and high-performance REST APIs demonstrating complete mastery of ${lang}.`,
      techStack: [lang, 'PostgreSQL', 'Docker', 'REST API'],
    },
    {
      title: `${lang} Distributed Caching & Task Processing Engine`,
      description: `Implements in-memory caching, concurrent workers, and thread-safe data structures showcasing algorithmic performance in ${lang}.`,
      techStack: [lang, 'Concurrency', 'Redis', 'Unit Tests'],
    },
  ];
}

// Helper interview questions
function getLanguageInterviewQuestions(lang: string) {
  return [
    `How does memory allocation and garbage collection/cleanup operate internally in ${lang}?`,
    `Explain the concurrency model in ${lang} and how race conditions are prevented.`,
    `What are the performance differences between mutable and immutable data structures in ${lang}?`,
    `Walk through how hash collisions are handled in the standard dictionary/map implementation in ${lang}.`,
  ];
}
