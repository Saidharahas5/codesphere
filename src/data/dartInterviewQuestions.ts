export interface DartInterviewQuestion {
  id: string;
  round: number;
  roundTitle: string;
  category: 'Technical' | 'HR / Behavioral';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  question: string;
  expectedKeypoints: string[];
  modelAnswer: string;
  codeSnippet?: string;
}

export interface DartInterviewRoundMeta {
  round: number;
  title: string;
  shortTitle: string;
  category: 'Technical' | 'HR / Behavioral';
  description: string;
}

export const DART_INTERVIEW_ROUNDS: DartInterviewRoundMeta[] = [
  {
    round: 1,
    title: 'Round 1 — HR & Behavioral Interview',
    shortTitle: 'HR & Behavioral',
    category: 'HR / Behavioral',
    description: 'Foundational behavioral and culture-fit questions tailored for Dart, Flutter, and cross-platform software engineers.',
  },
  {
    round: 2,
    title: 'Round 2 — Dart Basics, VM & Sound Null Safety',
    shortTitle: 'Dart Basics & VM',
    category: 'Technical',
    difficulty: 'Beginner',
    description: 'Dart architecture, JIT vs AOT compilation, Dart VM, type inference, var/final/const, dynamic vs Object, and sound null safety (? and !).',
  } as DartInterviewRoundMeta,
  {
    round: 3,
    title: 'Round 3 — Variables & Operators',
    shortTitle: 'Variables & Operators',
    category: 'Technical',
    description: 'Variable declaration, final vs const compile-time immutability, arithmetic/relational/logical operators, null-aware (??, ??=), cascade (..), spread (...), and == vs identical().',
  },
  {
    round: 4,
    title: 'Round 4 — Control Statements & Flow',
    shortTitle: 'Control Flow',
    category: 'Technical',
    description: 'if-else branching, switch expressions & pattern matching, for, for-in, while, do-while loops, break/continue, and conditional expressions.',
  },
  {
    round: 5,
    title: 'Round 5 — Functions, Parameters & Closures',
    shortTitle: 'Functions & Parameters',
    category: 'Technical',
    description: 'First-class functions, optional positional vs named parameters, required keyword, arrow functions, higher-order functions, callbacks, and returning functions.',
  },
  {
    round: 6,
    title: 'Round 6 — Collections (List, Set, Map)',
    shortTitle: 'Collections',
    category: 'Technical',
    description: 'List, Set, and Map structures, growable vs fixed-length lists, map/where/reduce functional pipelines, sorting, and deduplication.',
  },
  {
    round: 7,
    title: 'Round 7 — Object-Oriented Programming (OOP)',
    shortTitle: 'OOP & Architecture',
    category: 'Technical',
    description: 'Classes, named and factory constructors, encapsulation, extends vs implements vs with, mixins, abstract classes, interfaces, and super/this keywords.',
  },
  {
    round: 8,
    title: 'Round 8 — Exception Handling',
    shortTitle: 'Exception Handling',
    category: 'Technical',
    description: 'try, on, catch, rethrow, finally blocks, throw keyword, Error vs Exception distinction, and custom exception classes.',
  },
  {
    round: 9,
    title: 'Round 9 — Asynchronous Programming (Futures & Streams)',
    shortTitle: 'Async, Futures & Streams',
    category: 'Technical',
    description: 'Event loop concurrency, Future, async/await, Streams, FutureBuilder in Flutter, async* generator functions, yield, and async error handling.',
  },
  {
    round: 10,
    title: 'Round 10 — Advanced Dart, Records, Isolates & Tooling',
    shortTitle: 'Advanced Dart & Tooling',
    category: 'Technical',
    description: 'Generics, extension methods, enhanced enums, Dart 3 records & patterns, multi-threading with Isolates, dart:core, pubspec.yaml, pub.dev, and GC.',
  },
];

export const DART_MOCK_INTERVIEW_QUESTIONS: DartInterviewQuestion[] = [
  // ==========================================
  // ROUND 1: HR & Behavioral Interview
  // ==========================================
  {
    id: 'dart-hr-1',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Interview',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'Tell me about yourself.',
    expectedKeypoints: [
      'Concise professional background in Dart and cross-platform app development (Flutter / backend)',
      'Experience building performant mobile, web, or desktop applications',
      'Familiarity with reactive state management, asynchronous programming (Futures/Streams), and clean architecture',
      'Enthusiasm for high-fidelity user experiences and maintainable software engineering',
    ],
    modelAnswer:
      "I am a software engineer specializing in Dart and cross-platform application development with Flutter. Over the past several years, I have built and delivered high-performance mobile, web, and desktop applications with clean architecture and reactive state management. I love Dart because its sound null safety, fast compilation models (JIT for sub-second hot reload and AOT for native arm64 machine code), and expressive modern features make developer velocity incredibly high without sacrificing type safety. In my recent roles, I have designed reusable UI component libraries, managed complex asynchronous data streams, and integrated REST/GraphQL APIs with offline-first local databases. I am excited to bring my technical skills and product-focused mindset to your team.",
  },
  {
    id: 'dart-hr-2',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Interview',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'Why should we hire you?',
    expectedKeypoints: [
      'Deep technical mastery in modern Dart (sound null safety, records, isolates, async)',
      'Proven ability to build smooth 60/120 FPS UI experiences with low memory footprint',
      'Strong engineering discipline: unit testing, integration tests, clean architecture',
      'Proactive communication, rapid onboarding, and collaborative teamwork',
    ],
    modelAnswer:
      "You should hire me because I combine strong mastery of Dart's language capabilities with a relentless focus on software quality and user experience. I write robust, idiomatic Dart code adhering to sound null safety and clean architectural patterns (like BLoC, Riverpod, or clean domain layers). I understand the internal mechanics of Dart—such as the event loop, Isolates for heavy background workloads, and garbage collection behaviors—enabling me to prevent jank and maintain silky-smooth 60/120 FPS performance. Beyond code, I write comprehensive tests, document architectures clearly, and collaborate effectively with designers and backend teams to deliver dependable products on time.",
  },
  {
    id: 'dart-hr-3',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Interview',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'What are your strengths and weaknesses?',
    expectedKeypoints: [
      'Strengths: Deep architectural foresight, debugging asynchronous workflows, cross-platform performance optimization',
      'Weakness: Tendency to spend too much time polishing micro-animations or premature optimizations',
      'Correction: Using profiling metrics and timeboxing to prioritize core user-facing milestones first',
    ],
    modelAnswer:
      "My core strengths are deep architectural reasoning, asynchronous stream management, and performance profiling. I excel at diagnosing tricky race conditions, managing memory leaks, and structuring large Dart codebases into modular, testable packages. As for a weakness, earlier in my career I would occasionally get absorbed in micro-optimizing UI transitions or refactoring state logic before feature validation was finalized. To mitigate this, I now adopt a metric-driven approach: I profile with DevTools before optimizing, set strict timeboxes for visual polish, and ensure core business deliverables are tested and shipped before deep refactoring.",
  },
  {
    id: 'dart-hr-4',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Interview',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'Why do you want to join our company?',
    expectedKeypoints: [
      'Alignment with the company’s product mission and technology stack',
      'Excitement about scaling cross-platform digital experiences to real users',
      'Appreciation for the team’s culture of continuous learning and high engineering standards',
    ],
    modelAnswer:
      "I want to join your company because your product solves genuine user problems at scale, and your engineering team has demonstrated a clear dedication to modern engineering practices. I admire how your application delivers seamless, reliable experiences across platforms, and I am excited by the technical challenges you are tackling around real-time synchronization, offline capabilities, and high-performance rendering. Joining your team offers the ideal opportunity to contribute my Dart expertise to impactful features while learning from a talented group of engineers.",
  },
  {
    id: 'dart-hr-5',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Interview',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'Where do you see yourself in 5 years?',
    expectedKeypoints: [
      'Growth toward Senior / Staff Cross-Platform Engineer or Technical Lead',
      'Deepening expertise in native platform channels, systems design, and developer tooling',
      'Mentoring other developers and establishing engineering best practices across the organization',
    ],
    modelAnswer:
      "In 5 years, I see myself as a Staff Engineer or Technical Lead guiding the technical strategy for multi-platform products. On the technical side, I want to master platform-level integrations, Dart C-interop (FFI), and scalable distributed architectures. On the leadership side, I want to mentor junior and mid-level developers, advocate for high code review and testing standards, and help shape architectural standards that empower our team to ship robust software rapidly.",
  },

  // ==========================================
  // ROUND 2: Dart Basics
  // ==========================================
  {
    id: 'dart-bas-1',
    round: 2,
    roundTitle: 'Round 2 — Dart Basics, VM & Sound Null Safety',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is Dart?',
    expectedKeypoints: [
      'Client-optimized, object-oriented, strongly typed programming language developed by Google',
      'Created by Lars Bak and Kasper Lund; announced in 2011',
      'Primary language powering Google\'s Flutter UI toolkit',
      'Supports dual compilation: JIT (Just-In-Time) for fast development and AOT (Ahead-Of-Time) for production speed',
    ],
    modelAnswer:
      "Dart is a client-optimized, object-oriented, class-based, strongly typed programming language developed by Google. Introduced by Lars Bak and Kasper Lund in 2011, Dart was designed specifically for building fast, cross-platform applications across mobile (iOS/Android), web, desktop (macOS/Windows/Linux), and backend servers. It is the core language powering the Flutter UI framework. Dart stands out because of its dual compilation pipeline (JIT for sub-second hot reload and AOT for machine code execution), sound null safety, and single-threaded event loop architecture.",
  },
  {
    id: 'dart-bas-2',
    round: 2,
    roundTitle: 'Round 2 — Dart Basics, VM & Sound Null Safety',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are the main features of Dart?',
    expectedKeypoints: [
      'Sound Null Safety: Compiler guarantees non-nullable variables never contain null',
      'Dual Compilation (JIT & AOT): Fast development cycles and blazing production binaries',
      'Single-Threaded Event Loop Concurrency: Async programming with Futures and Streams; Isolates for parallel work',
      'Pure Object-Oriented: Everything is an object, including numbers, functions, and null',
      'Rich Standard Library: Powerful collections, math, crypto, and async primitives',
      'Modern Language Constructs: Mixins, extension methods, pattern matching, records (Dart 3)',
    ],
    modelAnswer:
      "Key features of Dart include:\n1. Sound Null Safety: Introduced in Dart 2.12, variables are non-nullable by default, preventing null reference exceptions at compile time.\n2. Dual Compilation (JIT & AOT): JIT enables Flutter's Stateful Hot Reload; AOT compiles to native ARM/x86 machine code for fast startup and consistent 60/120 FPS performance.\n3. Pure Object-Oriented: Every variable references an object (even numbers and functions inherit from `Object`).\n4. Event-Driven Concurrency: Non-blocking asynchronous I/O via the event loop, `Future`, and `Stream` APIs, alongside `Isolates` for true multi-core parallel CPU execution.\n5. Modern Syntax: Dart 3 introduced Records, Pattern Matching, Sealed classes, and enhanced Switch expressions.\n6. Multi-Platform Targets: Compiles to native machine code for mobile/desktop and to optimized JavaScript or WebAssembly (Wasm) for the web.",
  },
  {
    id: 'dart-bas-3',
    round: 2,
    roundTitle: 'Round 2 — Dart Basics, VM & Sound Null Safety',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Why is Dart used with Flutter?',
    expectedKeypoints: [
      'JIT compilation powers Stateful Hot Reload (instant UI updates without losing app state)',
      'AOT compilation produces native ARM/x64 machine code without a JavaScript bridge or JVM interpretation',
      'Fast object allocation and generational garbage collection handles thousands of short-lived UI widget rebuilds effortlessly',
      'Declarative UI syntax eliminates the need for separate markup languages (like JSX or XML)',
      'Single-threaded event loop avoids complex thread lock synchronization for UI rendering',
    ],
    modelAnswer:
      "Dart was chosen for Flutter for several critical architectural reasons:\n1. Sub-second Stateful Hot Reload: During development, Dart's JIT compiler injects updated code into the running Dart VM in milliseconds while preserving the current app state.\n2. High-Performance AOT Compilation: For production, Dart compiles Ahead-Of-Time directly into native machine code (ARM64/x86). This eliminates bridge overhead (unlike React Native's JS bridge) and achieves smooth 60/120 FPS UI rendering.\n3. Generational Garbage Collector: Flutter builds and destroys thousands of lightweight immutable Widget objects every second. Dart's young-generation allocation and garbage collector are optimized specifically for rapidly freeing short-lived objects without jank.\n4. Unified Codebase: Dart's clean syntax allows UI layout, styling, and business logic to reside in a single language, avoiding separate markup languages (like XML or HTML).",
  },
  {
    id: 'dart-bas-4',
    round: 2,
    roundTitle: 'Round 2 — Dart Basics, VM & Sound Null Safety',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is the difference between Dart and Java?',
    expectedKeypoints: [
      'Compilation: Dart supports both JIT (hot reload) and AOT (native binary); Java compiles to bytecode executed on the JVM',
      'Null Safety: Dart has 100% sound null safety enforced at compile time; Java uses `@Nullable` annotations or `Optional` with runtime `NullPointerException` risks',
      'Multiple Inheritance: Dart uses Mixins (`with` keyword); Java uses multiple interfaces with default methods',
      'Concurrency: Dart uses a single-threaded event loop with Isolates; Java uses shared-memory multi-threading with mutex locks',
      'Platform Target: Dart is optimized for multi-platform client applications (Flutter); Java is predominantly used for enterprise server backends and Android',
    ],
    modelAnswer:
      "While both are strongly typed, object-oriented languages, Dart and Java diverge significantly:\n\n1. Compilation & Runtime:\n   - Dart compiles via JIT during development and AOT directly into native machine code for production. It does not require a virtual machine on user devices.\n   - Java compiles to bytecode executed on the Java Virtual Machine (JVM).\n\n2. Null Safety:\n   - Dart features Sound Null Safety: if a type is `String`, it can NEVER be null at runtime, verified by the compiler.\n   - Java types can be null by default, making `NullPointerException` a frequent runtime issue.\n\n3. Concurrency Model:\n   - Dart uses an event loop with non-blocking async/await and memory-isolated `Isolates` (no shared mutable memory, avoiding lock contention).\n   - Java uses shared-memory threads requiring synchronized blocks, locks, and atomic primitives.\n\n4. Code Reuse:\n   - Dart supports Mixins (`with` keyword) to share implementation code across unrelated classes.\n   - Java relies on class inheritance and interface default methods.\n\n5. Syntactic Conciseness:\n   - Dart features named/optional parameters, cascade notation (`..`), spread operators (`...`), and top-level functions, resulting in much less boilerplate than Java.",
  },
  {
    id: 'dart-bas-5',
    round: 2,
    roundTitle: 'Round 2 — Dart Basics, VM & Sound Null Safety',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is Dart VM?',
    expectedKeypoints: [
      'Execution engine providing the runtime environment for Dart code',
      'Includes an interpreter, JIT compiler, object memory allocator, and garbage collector',
      'Used during development for CLI tools, backend servers, and Flutter debug mode',
      'In production client builds, Dart VM is replaced by AOT-compiled native runtime snapshot',
    ],
    modelAnswer:
      "The Dart VM is the runtime execution engine that powers Dart programs on local machines and servers. It includes an interpreter, a Just-In-Time (JIT) compiler, a memory management subsystem with a generational garbage collector, and core library implementations. During development and debug mode, Flutter runs on the Dart VM, enabling stateful hot reload, interactive debugging, and code profiling via Dart DevTools. In production release builds on mobile and desktop, the Dart VM's JIT is not shipped; instead, the code is compiled AOT into native machine code paired with a lightweight Dart runtime snapshot.",
  },
  {
    id: 'dart-bas-6',
    round: 2,
    roundTitle: 'Round 2 — Dart Basics, VM & Sound Null Safety',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is JIT and AOT compilation in Dart?',
    expectedKeypoints: [
      'JIT (Just-In-Time): Compiles code dynamically at runtime; enables sub-second Hot Reload and fast iteration in Debug mode',
      'AOT (Ahead-Of-Time): Compiles code directly into native machine code (ARM/x64) before deployment; used in Release mode',
      'AOT ensures instant startup, zero compilation overhead on device, and predictable 60/120 FPS execution',
      'Dart is one of the rare languages supporting both compilation workflows seamlessly',
    ],
    modelAnswer:
      "Dart features a dual-compiler architecture:\n\n1. JIT (Just-In-Time) Compilation:\n   - Used during development (Debug mode).\n   - Code is compiled to machine instructions dynamically while the application runs.\n   - Powers Flutter's **Stateful Hot Reload**: code edits are injected into the VM in under a second without losing widget state or restarting the app.\n\n2. AOT (Ahead-Of-Time) Compilation:\n   - Used for production deployments (Release mode).\n   - The Dart source code is compiled entirely into native machine code (ARM64, x86_64) before the app is distributed.\n   - Provides lightning-fast application startup, smaller memory footprint, and eliminates frame drops caused by runtime compilation pauses.",
  },
  {
    id: 'dart-bas-7',
    round: 2,
    roundTitle: 'Round 2 — Dart Basics, VM & Sound Null Safety',
    category: 'Technical',
    difficulty: 'Beginner',
    question: "What are Dart's built-in data types?",
    expectedKeypoints: [
      'Numbers: `int` (arbitrary or 64-bit integers) and `double` (64-bit floating point); both inherit from `num`',
      'Strings: `String` (UTF-16 code units)',
      'Booleans: `bool` (literal `true` and `false`)',
      'Collections: `List` (arrays), `Set` (unique items), `Map` (key-value pairs)',
      'Runes: UTF-32 code points in a string (emojis, Unicode graphemes)',
      'Symbols: Compile-time operator or identifier declarations (`#name`)',
      'Special types: `Null` (represents `null`), `Never` (indicates computation that never completes), `Record` (Dart 3 tuples)',
    ],
    modelAnswer:
      "Dart provides a rich set of built-in data types, all of which are objects:\n1. Numbers: `int` (integers) and `double` (64-bit IEEE 754 floating points). Both are subclasses of `num`.\n2. Strings (`String`): Immutable sequences of UTF-16 code units.\n3. Booleans (`bool`): Boolean values `true` and `false`.\n4. Collections:\n   - `List`: Ordered index-based collection (e.g. `[1, 2, 3]`).\n   - `Set`: Collection of unique, unordered items (e.g. `{'apple', 'banana'}`).\n   - `Map`: Key-value associative dictionary (e.g. `{'id': 101, 'name': 'Dev'}`).\n5. Runes: Represents 32-bit Unicode code points in strings (used for emojis and special glyphs).\n6. Symbols: Represents compile-time identifiers (`#myIdentifier`).\n7. Null: The singleton class `Null` whose only instance is `null`.\n8. Records (Dart 3): Anonymous, immutable aggregate tuple types (e.g. `(int, String)`).",
  },
  {
    id: 'dart-bas-8',
    round: 2,
    roundTitle: 'Round 2 — Dart Basics, VM & Sound Null Safety',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is type inference in Dart?',
    expectedKeypoints: [
      'The ability of the Dart analyzer and compiler to automatically deduce variable types based on initial values',
      'Declared using the `var` keyword',
      'Dart is still statically typed; inferred types cannot be reassigned to mismatched types',
      'Reduces boilerplate while maintaining complete compile-time type safety',
    ],
    modelAnswer:
      "Type inference is Dart's ability to automatically determine and lock in the static type of a variable at compile time based on the value assigned during initialization. When you declare `var name = 'Alice';`, Dart's analyzer infers that `name` is strictly of type `String`. Unlike dynamic languages, `name` cannot subsequently be assigned an integer (`name = 42;` causes a compile-time error). Type inference combines the convenience and conciseness of dynamic languages with the safety and performance optimizations of static type checking.",
    codeSnippet:
      "var message = 'Hello Dart'; // Inferred as String\n// message = 100; // Compile-time error: A value of type 'int' can't be assigned to a variable of type 'String'",
  },
  {
    id: 'dart-bas-9',
    round: 2,
    roundTitle: 'Round 2 — Dart Basics, VM & Sound Null Safety',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is the difference between var, final, and const?',
    expectedKeypoints: [
      '`var`: Mutable variable whose type is inferred; value can be reassigned later to objects of the same type',
      '`final`: Single-assignment variable initialized at runtime; cannot be reassigned once set',
      '`const`: Compile-time constant; value must be known at compile time and is deeply immutable',
      'All `const` variables are implicitly `final`, but `final` variables can hold runtime results (e.g., `DateTime.now()`)',
    ],
    modelAnswer:
      "The differences between `var`, `final`, and `const` in Dart are:\n\n1. `var`:\n   - Mutable variable with type inference.\n   - Can be reassigned to new values of the same type at any point.\n\n2. `final`:\n   - Immutable once initialized.\n   - Initialized at **runtime** (e.g. `final now = DateTime.now();`). Once set, it cannot be reassigned.\n\n3. `const`:\n   - **Compile-time** constant.\n   - Its value must be fully known and resolved at compile time (e.g. `const pi = 3.14159;`).\n   - Deeply immutable: fields and elements of a `const` collection cannot be modified.\n   - Canonicalized in memory: two identical `const` objects share the exact same memory instance.",
    codeSnippet:
      "var count = 10;\ncount = 20; // Valid\n\nfinal currentTime = DateTime.now(); // Valid: resolved at runtime\n// currentTime = DateTime.now(); // Error: final variable can only be set once\n\nconst gravity = 9.8; // Valid: resolved at compile time\n// const now = DateTime.now(); // Error: DateTime.now() is not a compile-time constant",
  },
  {
    id: 'dart-bas-10',
    round: 2,
    roundTitle: 'Round 2 — Dart Basics, VM & Sound Null Safety',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is dynamic in Dart?',
    expectedKeypoints: [
      'A special type annotation that disables static compile-time type checking',
      'Allows variables to hold any type and be reassigned to different types at runtime',
      'Method calls on `dynamic` variables are resolved at runtime (duck typing)',
      'Should be used sparingly (e.g. JSON deserialization) because typos cause runtime `NoSuchMethodError`',
    ],
    modelAnswer:
      "`dynamic` is a special type in Dart that tells the compiler to turn off static type checking for that variable. A `dynamic` variable can hold any object type and be reassigned to completely different types during execution. Furthermore, you can call any method or access any property on a `dynamic` variable without compiler warnings; Dart resolves the invocation at runtime. However, if the object does not implement that method at runtime, it crashes with a `NoSuchMethodError`. `dynamic` should only be used when handling loosely structured data like incoming JSON payloads.",
    codeSnippet:
      "dynamic val = 'Dart';\nval = 123;         // Allowed: reassigned to int\nval = [1, 2, 3];   // Allowed: reassigned to List\n// val.someNonExistentMethod(); // Compiles, but crashes at runtime with NoSuchMethodError",
  },
  {
    id: 'dart-bas-11',
    round: 2,
    roundTitle: 'Round 2 — Dart Basics, VM & Sound Null Safety',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is Object in Dart?',
    expectedKeypoints: [
      'The root class of the non-nullable Dart class hierarchy (all non-null classes inherit from `Object`)',
      'Unlike `dynamic`, an `Object` reference is statically checked by the compiler',
      'You can only invoke methods defined on `Object` (`toString()`, `hashCode`, `==`, `runtimeType`) unless cast or type-checked with `is`',
      '`Object?` is the root of the nullable class hierarchy (supertype of all Dart types, including `null`)',
    ],
    modelAnswer:
      "In Dart, `Object` is the root class of the non-nullable class hierarchy. Every non-nullable class (including `int`, `String`, and custom classes) is a subclass of `Object`. The critical difference between `Object` and `dynamic` is type safety: with `Object`, the compiler enforces static type checks. You can assign any non-null value to an `Object` variable, but you can only call methods defined directly on `Object` (such as `.toString()`, `.hashCode`, and `==`). To call custom methods, you must perform an explicit type test using `is` (which automatically smart-casts the variable).",
    codeSnippet:
      "Object item = 'Hello World';\n// item.toUpperCase(); // Compile error: Object doesn't define toUpperCase\n\nif (item is String) {\n  print(item.toUpperCase()); // Allowed! Smart-cast to String\n}",
  },
  {
    id: 'dart-bas-12',
    round: 2,
    roundTitle: 'Round 2 — Dart Basics, VM & Sound Null Safety',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is null in Dart?',
    expectedKeypoints: [
      'Represents the absence of a value or an uninitialized reference',
      'The solitary instance of the `Null` class',
      'In Sound Null Safety, `null` is outside the regular type hierarchy; non-nullable types cannot hold `null`',
      'Only nullable types (marked with `?`, like `int?` or `String?`) can accept `null`',
    ],
    modelAnswer:
      "In Dart, `null` is a keyword representing the absence of an object or value. It is the sole instance of the `Null` class. Before Dart 2.12, `null` was a subtype of every class, allowing any variable to unexpectedly contain `null`. Under modern Sound Null Safety, `null` is no longer a subtype of `Object`. This means standard types like `String` or `int` cannot hold `null`. Only types explicitly marked as nullable with a question mark (e.g. `String?`, `User?`) can hold the `null` reference.",
  },
  {
    id: 'dart-bas-13',
    round: 2,
    roundTitle: 'Round 2 — Dart Basics, VM & Sound Null Safety',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is null safety in Dart?',
    expectedKeypoints: [
      'Introduced in Dart 2.12; variables are non-nullable by default',
      '"Sound" null safety: guarantees at compile time and runtime that non-nullable variables can NEVER be null',
      'Eliminates null dereference crashes (`NoSuchMethodError` / NullPointerExceptions) in production',
      'Allows compiler optimizations: smaller binary sizes and faster code execution by skipping redundant null checks',
    ],
    modelAnswer:
      "Null safety in Dart means that types are non-nullable by default. If you declare a variable as `String name`, the Dart compiler guarantees that `name` can never be assigned `null`. If your code attempts to assign `null` to a non-nullable variable, the compiler rejects the build. Dart's null safety is 'sound', meaning the guarantee holds true at both compile-time and runtime. This completely eliminates unexpected null dereferencing crashes in production and enables the compiler to generate smaller, faster native binaries because it does not need to emit defensive null-check instructions.",
    codeSnippet:
      "String nonNullable = 'Dart';\n// nonNullable = null; // Compile error!\n\nString? nullable = 'Dart';\nnullable = null; // Valid",
  },
  {
    id: 'dart-bas-14',
    round: 2,
    roundTitle: 'Round 2 — Dart Basics, VM & Sound Null Safety',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What does ? mean in Dart?',
    expectedKeypoints: [
      'Type suffix: Indicates a nullable type (`String? name` can be a String or `null`)',
      'Null-aware method/property access (`?.`): Invokes method only if receiver is not null',
      'Conditional/ternary operator: `condition ? trueVal : falseVal`',
    ],
    modelAnswer:
      "In Dart, the question mark `?` serves several distinct purposes:\n1. Nullable Type Annotation: Appended to a type name (e.g. `int?`, `String?`) to indicate that the variable is nullable and can hold either a value of that type or `null`.\n2. Null-Aware Property/Method Access (`?.`): Executes a method or accesses a property only if the target object is not null. If the object is null, the entire expression evaluates safely to null rather than throwing an exception (e.g., `user?.profile?.avatarUrl`).\n3. Ternary Operator (`condition ? expr1 : expr2`): Evaluates and returns `expr1` if true, or `expr2` if false.",
    codeSnippet:
      "String? title = null; // Nullable type\nint? length = title?.length; // Null-aware access (length is null, no crash)\n\nbool isLoggedIn = false;\nString status = isLoggedIn ? 'Active' : 'Guest'; // Ternary operator",
  },
  {
    id: 'dart-bas-15',
    round: 2,
    roundTitle: 'Round 2 — Dart Basics, VM & Sound Null Safety',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What does ! mean in Dart?',
    expectedKeypoints: [
      'Null assertion operator (bang operator): Asserts to the compiler that a nullable expression is guaranteed not to be null',
      'Casts a nullable type `T?` to its non-nullable variant `T`',
      'Throws a runtime `TypeError` / exception if the value actually is null',
      'Logical NOT operator when placed before a boolean: `!isValid`',
      'Best practice: Avoid `!` in production; prefer null-aware operators (`??`), `if (val != null)` checks, or `late` initialization',
    ],
    modelAnswer:
      "In Dart, the exclamation mark `!` (the 'bang' operator) has two main roles:\n1. Null Assertion Operator (postfix `!`):\n   When placed after a nullable variable or expression (e.g., `String text = nullableText!;`), it asserts to the compiler: 'I guarantee this value is not null right now.' It casts `T?` to `T`. However, if the value actually is `null` at runtime, Dart immediately throws a fatal exception. Because of this risk, it should be used very sparingly in favor of safe checks (`??` or `if (x != null)`).\n2. Logical NOT operator (prefix `!`):\n   Inverts a boolean expression (e.g., `!isCompleted`).",
    codeSnippet:
      "String? maybeName = 'Bob';\nString definiteName = maybeName!; // Asserts not null\n\nString? dangerousNull = null;\n// dangerousNull!; // Throws TypeError at runtime!",
  },

  // ==========================================
  // ROUND 3: Variables & Operators
  // ==========================================
  {
    id: 'dart-var-1',
    round: 3,
    roundTitle: 'Round 3 — Variables & Operators',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do you declare a variable in Dart?',
    expectedKeypoints: [
      'Using type inference: `var name = "Alice";`',
      'Using explicit static typing: `String name = "Alice";`',
      'Using immutability keywords: `final name = "Alice";` or `const name = "Alice";`',
      'Using dynamic typing: `dynamic data = 123;`',
      'Using `late` for delayed initialization: `late String config;`',
    ],
    modelAnswer:
      "In Dart, variables can be declared in several ways depending on mutability and typing requirements:\n1. With Type Inference: `var count = 10;` (compiler infers `int`).\n2. With Explicit Type: `String greeting = 'Hello';`\n3. With Runtime Immutability: `final age = 25;` (cannot be reassigned).\n4. With Compile-Time Constant: `const pi = 3.14159;` (deeply immutable at compile time).\n5. With Dynamic Typing: `dynamic value = 'Flexible';` (turns off static type checks).\n6. With Late Initialization: `late final String apiKey;` (signals that the non-nullable variable will be initialized before its first read).",
  },
  {
    id: 'dart-var-2',
    round: 3,
    roundTitle: 'Round 3 — Variables & Operators',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is the difference between final and const?',
    expectedKeypoints: [
      '`final`: Value is assigned ONCE and determined at RUNTIME; object contents can be mutable if class allows it',
      '`const`: Value is assigned ONCE and must be known at COMPILE TIME; object is deeply immutable',
      'Canonicalization: `const` objects with identical properties share the exact same memory instance (`identical(a, b) == true`)',
      'Class fields: `final` can be used for instance fields; `const` can only be used for `static const` fields on a class',
    ],
    modelAnswer:
      "The critical differences between `final` and `const` in Dart are:\n\n1. Initialization Time:\n   - `final` is initialized at **runtime**. It can hold values calculated while the app executes (e.g. `final deviceId = getDeviceId();`, `final now = DateTime.now();`).\n   - `const` is evaluated at **compile time**. Every value in a `const` expression must be known before execution begins.\n\n2. Immutability Depth:\n   - `final` only protects the reference from reassignment. For instance, `final list = [1, 2];` prevents `list = [3];`, but `list.add(3);` is still permitted.\n   - `const` creates deep, transitive immutability. A `const [1, 2]` cannot be modified; calling `.add()` throws an `UnsupportedError`.\n\n3. Memory Canonicalization:\n   - Dart canonicalizes `const` instances: creating `const Point(1, 2)` multiple times reuses the exact same single memory address, saving memory.",
    codeSnippet:
      "final List<int> fList = [1, 2];\nfList.add(3); // Allowed: reference is final, but list is mutable\n\nconst List<int> cList = [1, 2];\n// cList.add(3); // Throws UnsupportedError: Cannot add to an unmodifiable list",
  },
  {
    id: 'dart-var-3',
    round: 3,
    roundTitle: 'Round 3 — Variables & Operators',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are arithmetic operators in Dart?',
    expectedKeypoints: [
      'Addition (`+`), Subtraction (`-`), Multiplication (`*`)',
      'Division (`/`): Always returns a `double` in Dart, even for integer division (e.g. `5 / 2 == 2.5`)',
      'Integer Division (`~/`): Truncating division returning an `int` (e.g. `5 ~/ 2 == 2`)',
      'Modulo (`%`): Remainder of integer division',
      'Increment (`++`) and Decrement (`--`) prefix and postfix operators',
    ],
    modelAnswer:
      "Dart supports standard arithmetic operators with one unique specialty regarding division:\n- `+` (Add): `a + b`\n- `-` (Subtract): `a - b`\n- `*` (Multiply): `a * b`\n- `/` (Divide): Always produces a `double` in Dart. `7 / 2` yields `3.5`.\n- `~/` (Truncating Integer Division): Divides two numbers and returns the integer portion rounded toward zero. `7 ~/ 2` yields `3`.\n- `%` (Modulo): Returns the remainder of division. `7 % 2` yields `1`.\n- `-expr` (Unary minus): Negates an expression.\n- `++` and `--`: Prefix and postfix increment/decrement.",
    codeSnippet:
      "int a = 7;\nint b = 2;\nprint(a / b);  // 3.5 (double)\nprint(a ~/ b); // 3 (int)\nprint(a % b);  // 1 (int)",
  },
  {
    id: 'dart-var-4',
    round: 3,
    roundTitle: 'Round 3 — Variables & Operators',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are relational operators?',
    expectedKeypoints: [
      'Equality (`==`) and Inequality (`!=`)',
      'Greater than (`>`) and Greater than or equal to (`>=`)',
      'Less than (`<`) and Less than or equal to (`<=`)',
      'Always return a boolean (`bool`) result',
      '`==` invokes the object\'s `operator ==(Object other)` method',
    ],
    modelAnswer:
      "Relational (comparison) operators in Dart compare two operands and evaluate to a `bool` (`true` or `false`):\n- `==` (Equal): Checks value equality by invoking the object's `==` method.\n- `!=` (Not equal): Evaluates whether two values are not equal.\n- `>` (Greater than) and `>=` (Greater than or equal to).\n- `<` (Less than) and `<=` (Less than or equal to).\nIn Dart, `==` can be overridden in custom classes to provide value-based equality rather than default reference equality.",
  },
  {
    id: 'dart-var-5',
    round: 3,
    roundTitle: 'Round 3 — Variables & Operators',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are logical operators?',
    expectedKeypoints: [
      'Logical AND (`&&`): Evaluates to true only if both operands are true; short-circuits',
      'Logical OR (`||`): Evaluates to true if either operand is true; short-circuits',
      'Logical NOT (`!`): Inverts a boolean expression',
      'Operands must strictly be of type `bool` (Dart does not have falsy coercion for numbers or strings)',
    ],
    modelAnswer:
      "Logical operators in Dart perform boolean logic and support short-circuit evaluation:\n- `&&` (Logical AND): Returns `true` only if both expressions evaluate to `true`. If the first operand is false, the second is not evaluated.\n- `||` (Logical OR): Returns `true` if at least one expression is `true`. If the first operand is true, the second is skipped.\n- `!` (Logical NOT): Inverts the boolean value (`!true` becomes `false`).\nCrucially, Dart is strictly type-safe: expressions inside `if (...)` or logical operations MUST be explicit booleans (there is no concept of `0`, `\"\"`, or `null` evaluating implicitly to false).",
  },
  {
    id: 'dart-var-6',
    round: 3,
    roundTitle: 'Round 3 — Variables & Operators',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is the null-aware operator ???',
    expectedKeypoints: [
      'If-null operator: Evaluates to left expression if not null; otherwise evaluates to right expression',
      'Format: `expr1 ?? expr2`',
      'Used for providing fallback or default values when dealing with nullable expressions',
      'Short-circuits: `expr2` is not evaluated if `expr1` is non-null',
    ],
    modelAnswer:
      "The `??` operator (the 'if-null' operator) returns the expression on its left if it is not null; otherwise, it evaluates and returns the expression on its right. It is widely used to supply safe fallback values when working with nullable data (such as API responses or user preferences). It is short-circuiting, meaning the right-hand expression is only executed if the left-hand expression is actually null.",
    codeSnippet:
      "String? serverName = null;\nString displayName = serverName ?? 'Default Guest';\nprint(displayName); // 'Default Guest'",
  },
  {
    id: 'dart-var-7',
    round: 3,
    roundTitle: 'Round 3 — Variables & Operators',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is the null-aware assignment operator ??=?',
    expectedKeypoints: [
      'Assigns a value to a variable ONLY if that variable is currently null',
      'Format: `variable ??= value;`',
      'If variable already contains a non-null value, it remains unchanged',
      'Helpful for lazy initialization of caching variables',
    ],
    modelAnswer:
      "The `??=` operator (null-aware assignment) assigns a value to a variable only if that variable currently contains `null`. If the variable already holds any non-null value, the assignment is skipped and the current value is preserved. It is commonly used for lazy initialization or establishing fallback configurations.",
    codeSnippet:
      "int? port;\nport ??= 8080; // port was null, now 8080\nport ??= 9090; // port is already 8080, stays 8080\nprint(port);   // 8080",
  },
  {
    id: 'dart-var-8',
    round: 3,
    roundTitle: 'Round 3 — Variables & Operators',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is the cascade operator ..?',
    expectedKeypoints: [
      'Allows performing a sequence of operations on the SAME object without retyping the variable name',
      'Format: `target..method1()..method2()..property = val;`',
      'Returns the original target object regardless of what the cascaded methods return',
      'Null-shorting cascade `?..` safely halts cascade sequence if target is null',
    ],
    modelAnswer:
      "The cascade operator `..` (double-dot) allows you to perform a sequence of method calls, property setters, and operations on the identical object receiver. Instead of returning the result of each individual method call, the cascade expression always evaluates to the target object itself. This avoids the need for temporary variables or method chaining. Dart also provides the null-shorting cascade `?..`, which skips the entire sequence safely if the receiver is null.",
    codeSnippet:
      "// Without cascade:\n// var list = [3, 1, 2];\n// list.sort();\n// list.add(4);\n\n// With cascade:\nvar list = [3, 1, 2]\n  ..sort()\n  ..add(4);\nprint(list); // [1, 2, 3, 4]",
  },
  {
    id: 'dart-var-9',
    round: 3,
    roundTitle: 'Round 3 — Variables & Operators',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is the spread operator ...?',
    expectedKeypoints: [
      'Inserts all elements of a collection into another collection literal',
      'Format: `[...listA, ...listB]`',
      'Null-aware spread operator (`...?`): safely ignores the collection if it is null',
      'Available for `List`, `Set`, and `Map` literals',
    ],
    modelAnswer:
      "The spread operator `...` provides a concise way to insert multiple elements from one collection into another collection literal. Dart also provides the null-aware spread operator `...?`, which checks if the collection to be spread is null; if it is null, it gracefully skips it without throwing an exception. The spread operator works across Lists, Sets, and Maps.",
    codeSnippet:
      "var initial = [1, 2];\nvar full = [0, ...initial, 3]; // [0, 1, 2, 3]\n\nList<int>? maybeList = null;\nvar safe = [10, ...?maybeList, 20]; // [10, 20]",
  },
  {
    id: 'dart-var-10',
    round: 3,
    roundTitle: 'Round 3 — Variables & Operators',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is the difference between == and identical()?',
    expectedKeypoints: [
      '`==`: Structural/Value equality. Invokes `operator ==` which can be overridden in custom classes',
      '`identical(a, b)`: Reference equality. Checks whether two references point to the exact SAME object in memory',
      'By default, `Object.operator ==` defaults to `identical()`, but standard classes like `String` and `int` override it',
      '`const` instances of identical data evaluate to true under both `==` and `identical()` due to canonicalization',
    ],
    modelAnswer:
      "In Dart, `==` and `identical()` check two different forms of equality:\n\n1. `==` Operator (Value / Structural Equality):\n   Invokes the `operator ==(Object other)` method on the left operand. Classes can override `==` (and `hashCode`) to define custom value equality. For example, two distinct `Point(2, 3)` instances can be considered equal if their coordinates match.\n\n2. `identical(a, b)` (Reference / Identity Equality):\n   A top-level function that tests whether `a` and `b` reference the exact same memory address. It ignores any custom `operator ==` implementation. Two separate instances on the heap with identical values return `false` under `identical()`, unless they are compile-time `const` canonicalized instances.",
    codeSnippet:
      "var a = [1, 2];\nvar b = [1, 2];\nprint(identical(a, b)); // false (different heap objects)\n\nconst c = [1, 2];\nconst d = [1, 2];\nprint(identical(c, d)); // true (canonicalized const instance)",
  },

  // ==========================================
  // ROUND 4: Control Statements
  // ==========================================
  {
    id: 'dart-ctrl-1',
    round: 4,
    roundTitle: 'Round 4 — Control Statements & Flow',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is an if-else statement?',
    expectedKeypoints: [
      'Conditional branching construct executing code blocks based on boolean conditions',
      'Condition inside `if (...)` must strictly evaluate to a `bool`',
      'Supports `else if` chaining and trailing `else` fallback',
      'Dart also supports collection-if inside list/map literals (`[if (isAdmin) AdminWidget()]`)',
    ],
    modelAnswer:
      "An `if-else` statement is a control flow structure that evaluates a boolean condition and executes corresponding branches of code. Dart enforces strict boolean typing: conditions must evaluate to `bool` (`true` or `false`). Beyond traditional block statements, Dart also supports 'Collection If' directly inside collection literals, allowing developers to conditionally include elements in a List, Set, or Map without imperative loops.",
    codeSnippet:
      "int score = 85;\nif (score >= 90) {\n  print('A');\n} else if (score >= 80) {\n  print('B');\n} else {\n  print('C');\n}\n\n// Collection If in a List:\nbool showDetails = true;\nvar widgets = ['Header', if (showDetails) 'Details', 'Footer'];",
  },
  {
    id: 'dart-ctrl-2',
    round: 4,
    roundTitle: 'Round 4 — Control Statements & Flow',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'How does the switch statement work in Dart?',
    expectedKeypoints: [
      'Evaluates an expression against multiple `case` clauses',
      'In Dart 3, `switch` was completely overhauled into powerful Pattern Matching expressions',
      'No fall-through without explicit `continue label;`; `break` is no longer mandatory at the end of each case in modern Dart',
      'Supports Switch Expressions: `var res = switch(val) { pattern => expr, _ => defaultExpr };`',
    ],
    modelAnswer:
      "In modern Dart (Dart 3+), `switch` works both as a traditional control statement and as an expressive pattern-matching expression:\n1. Switch Statements: Match values, types, and record patterns against `case` clauses. Cases do not fall through by default, so explicit `break` keywords are optional in modern Dart. Empty cases still fall through.\n2. Switch Expressions: Allow evaluating a value and returning a result in a single concise expression using the `=>` syntax with `_` as the wildcard default case.",
    codeSnippet:
      "// Dart 3 Switch Expression\nString httpStatus(int code) => switch (code) {\n  200 => 'OK',\n  404 => 'Not Found',\n  500 => 'Internal Server Error',\n  _ => 'Unknown Code',\n};\n\nprint(httpStatus(404)); // 'Not Found'",
  },
  {
    id: 'dart-ctrl-3',
    round: 4,
    roundTitle: 'Round 4 — Control Statements & Flow',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a for loop?',
    expectedKeypoints: [
      'Standard counter-based iteration loop: `for (int i = 0; i < n; i++)`',
      'Scoped loop counter variable created for each iteration',
      'Supports Collection For inside collection literals (`[for (var x in items) x * 2]`)',
    ],
    modelAnswer:
      "A `for` loop is a standard index-based iteration loop structured with initialization, condition, and increment expressions: `for (var i = 0; i < count; i++)`. Dart also provides 'Collection For' syntax, which allows executing a loop directly inside a collection literal to dynamically generate items.",
    codeSnippet:
      "for (int i = 1; i <= 3; i++) {\n  print('Count: $i');\n}\n\n// Collection For\nvar squares = [for (int i in [1, 2, 3]) i * i]; // [1, 4, 9]",
  },
  {
    id: 'dart-ctrl-4',
    round: 4,
    roundTitle: 'Round 4 — Control Statements & Flow',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a for-in loop?',
    expectedKeypoints: [
      'Iterates directly over elements of any object implementing the `Iterable` interface (List, Set, etc.)',
      'Format: `for (var element in collection)`',
      'Cleaner and less error-prone than manual index management',
    ],
    modelAnswer:
      "A `for-in` loop is an iterator-based loop that walks through every element of any collection implementing `Iterable` (such as `List`, `Set`, or `Map.entries`). It eliminates the need to manage counter variables or array bounds manually, making code safer and more readable.",
    codeSnippet:
      "var fruits = ['Apple', 'Banana', 'Cherry'];\nfor (var fruit in fruits) {\n  print(fruit);\n}",
  },
  {
    id: 'dart-ctrl-5',
    round: 4,
    roundTitle: 'Round 4 — Control Statements & Flow',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a while loop?',
    expectedKeypoints: [
      'Condition-checked pre-test loop',
      'Evaluates condition BEFORE executing the block; if false initially, loop body never executes',
      'Requires condition to be modified inside the loop body to prevent infinite loops',
    ],
    modelAnswer:
      "A `while` loop checks its boolean condition before executing the loop body. If the condition is initially false, the loop body never runs. It is typically used when the exact number of iterations is unknown before loop entry (e.g., reading from a socket until an EOF delimiter is encountered).",
    codeSnippet:
      "int count = 0;\nwhile (count < 3) {\n  print('While count: $count');\n  count++;\n}",
  },
  {
    id: 'dart-ctrl-6',
    round: 4,
    roundTitle: 'Round 4 — Control Statements & Flow',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a do-while loop?',
    expectedKeypoints: [
      'Post-test loop: Condition evaluated AFTER executing the body',
      'Guaranteed to execute at least ONCE regardless of the condition',
      'Format: `do { ... } while (condition);`',
    ],
    modelAnswer:
      "A `do-while` loop is a post-test loop where the body is executed first before evaluating the condition. Because the check occurs at the end of each iteration, the loop body is guaranteed to execute at least once, even if the condition is false from the start.",
    codeSnippet:
      "int attempts = 0;\ndo {\n  print('Attempt: $attempts');\n  attempts++;\n} while (attempts < 1); // Executes once",
  },
  {
    id: 'dart-ctrl-7',
    round: 4,
    roundTitle: 'Round 4 — Control Statements & Flow',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are break and continue?',
    expectedKeypoints: [
      '`break`: Immediately terminates the loop and jumps to the code following the loop',
      '`continue`: Skips the rest of the current iteration and advances immediately to the next iteration',
      'Can be paired with labeled statements to break or continue outer loops in nested scenarios',
    ],
    modelAnswer:
      "In Dart, `break` and `continue` alter loop execution flow:\n- `break`: Terminates loop execution immediately, transferring control to the statement directly following the loop.\n- `continue`: Skips the remainder of the current loop iteration and immediately starts the next iteration.\nBoth can target labeled loops (`outerLoop: for (...)`) to break out of multiple nested loops simultaneously.",
    codeSnippet:
      "for (int i = 0; i < 5; i++) {\n  if (i == 2) continue; // Skips 2\n  if (i == 4) break;    // Stops before 4\n  print(i); // Prints 0, 1, 3\n}",
  },
  {
    id: 'dart-ctrl-8',
    round: 4,
    roundTitle: 'Round 4 — Control Statements & Flow',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a conditional expression in Dart?',
    expectedKeypoints: [
      'Ternary operator: `condition ? expr1 : expr2`',
      'If-null operator: `expr1 ?? expr2`',
      'Expressions return a value and can be assigned directly to variables or passed as function arguments',
    ],
    modelAnswer:
      "Dart features two primary conditional expressions that evaluate to a value without requiring full `if-else` blocks:\n1. Ternary Operator (`condition ? expr1 : expr2`): If `condition` is true, evaluates `expr1`; otherwise evaluates `expr2`.\n2. Null-Coalescing Expression (`expr1 ?? expr2`): If `expr1` is non-null, returns its value; otherwise returns `expr2`.\nBecause these are expressions, they can be assigned inline to variables or passed directly as arguments to widgets and functions.",
  },

  // ==========================================
  // ROUND 5: Functions
  // ==========================================
  {
    id: 'dart-fn-1',
    round: 5,
    roundTitle: 'Round 5 — Functions, Parameters & Closures',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a function in Dart?',
    expectedKeypoints: [
      'A first-class object that encapsulates a reusable block of executable code',
      'Can be assigned to variables, passed as arguments, and returned from other functions',
      'Has the base type `Function`',
      'Can be declared at top-level, as class methods, or as local functions inside other functions',
    ],
    modelAnswer:
      "In Dart, functions are first-class objects (instances of the `Function` class). This means functions can be assigned to variables, stored in data structures, passed as parameters to other functions, and returned from other functions. Functions can be declared at the top level of a file, as methods inside classes, or nested locally within another function. If a function does not explicitly return a value, it implicitly returns `null` (with return type `void`).",
  },
  {
    id: 'dart-fn-2',
    round: 5,
    roundTitle: 'Round 5 — Functions, Parameters & Closures',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do you define a function in Dart?',
    expectedKeypoints: [
      'Specifying return type, function name, parameter list, and function body in curly braces',
      'Omitting return type defaults to `dynamic`, though explicit typing is strongly recommended',
      'Short functions can use the arrow syntax `=>`',
    ],
    modelAnswer:
      "A function in Dart is defined by declaring its return type, name, argument list in parentheses, and the body in curly braces `{}`. For single-expression functions, Dart provides the shorthand arrow syntax `=> expression`.",
    codeSnippet:
      "// Block body\nint add(int a, int b) {\n  return a + b;\n}\n\n// Arrow syntax shorthand\nint multiply(int a, int b) => a * b;",
  },
  {
    id: 'dart-fn-3',
    round: 5,
    roundTitle: 'Round 5 — Functions, Parameters & Closures',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are optional parameters?',
    expectedKeypoints: [
      'Parameters that do not require an argument to be supplied by the caller',
      'Two types: Optional Positional parameters (wrapped in `[]`) and Optional Named parameters (wrapped in `{}`)',
      'Must either be nullable (`Type?`) or provide a default value (`Type param = defaultValue`)',
      'Must follow any required positional parameters',
    ],
    modelAnswer:
      "Optional parameters in Dart are function parameters that callers are not required to provide. Dart provides two mutually exclusive types of optional parameters:\n1. Optional Positional Parameters: Wrapped in square brackets `[Type param]`. Arguments are matched based on position.\n2. Optional Named Parameters: Wrapped in curly braces `{Type param}`. Arguments are specified by parameter name at the call site.\nUnder sound null safety, optional parameters must either have a nullable type (e.g. `String?`) or declare a default value (e.g. `int timeout = 30`).",
  },
  {
    id: 'dart-fn-4',
    round: 5,
    roundTitle: 'Round 5 — Functions, Parameters & Closures',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are named parameters?',
    expectedKeypoints: [
      'Parameters defined inside curly braces `{}` in the parameter list',
      'Specified at the call site by name (`func(name: "val")`) in any order',
      'Optional by default, but can be made mandatory with the `required` keyword',
      'Extensively used across Flutter widget constructors for self-documenting code',
    ],
    modelAnswer:
      "Named parameters in Dart are enclosed in curly braces `{}` in the function signature. When calling the function, the caller provides arguments prefixed with the parameter name (e.g., `createUser(name: 'Alice', age: 30)`). Because arguments are matched by name, their order at the call site does not matter. Named parameters are the cornerstone of Flutter widget APIs because they make complex UI component instantiation clear and self-documenting.",
    codeSnippet:
      "void configureServer({String host = 'localhost', int port = 8080}) {\n  print('Server at $host:$port');\n}\n\n// Calling with named arguments in any order\nconfigureServer(port: 9000, host: '127.0.0.1');",
  },
  {
    id: 'dart-fn-5',
    round: 5,
    roundTitle: 'Round 5 — Functions, Parameters & Closures',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are positional parameters?',
    expectedKeypoints: [
      'Parameters matched strictly by their ordinal position in the function argument list',
      'Required by default unless enclosed in square brackets `[]`',
      'Must appear before any named parameters in the signature',
    ],
    modelAnswer:
      "Positional parameters are arguments matched strictly by their order and position in the argument list. Standard parameters are required positional parameters. To make positional parameters optional, they are wrapped in square brackets `[Type param = default]`. The caller must supply positional arguments in the exact order they are declared.",
    codeSnippet:
      "String greet(String firstName, [String? lastName]) {\n  return lastName != null ? 'Hello $firstName $lastName' : 'Hello $firstName';\n}\n\nprint(greet('John'));         // Hello John\nprint(greet('John', 'Doe'));   // Hello John Doe",
  },
  {
    id: 'dart-fn-6',
    round: 5,
    roundTitle: 'Round 5 — Functions, Parameters & Closures',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are required parameters?',
    expectedKeypoints: [
      'Parameters that must be supplied by the caller, or the compiler raises an error',
      'Standard positional parameters are required by default',
      'Named parameters can be made required using the `required` keyword (`{required String id}`)',
    ],
    modelAnswer:
      "Required parameters are parameters that the caller MUST provide, otherwise a compile-time error occurs. Standard positional parameters are required by default. For named parameters (which are optional by default), prefixing the parameter with the `required` keyword makes it mandatory for the caller to provide it at compile time.",
    codeSnippet:
      "void sendEmail({required String recipient, String subject = 'No Subject'}) {\n  print('Sending to $recipient with subject: $subject');\n}\n\n// sendEmail(); // Compile error: The named parameter 'recipient' is required\nsendEmail(recipient: 'dev@example.com');",
  },
  {
    id: 'dart-fn-7',
    round: 5,
    roundTitle: 'Round 5 — Functions, Parameters & Closures',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are default parameter values?',
    expectedKeypoints: [
      'Values assigned to optional parameters when the caller omits them',
      'Declared using the `=` operator in the parameter list (`{int count = 1}`)',
      'Default values MUST be compile-time constants',
      'If no default value is provided, optional parameters default to `null`',
    ],
    modelAnswer:
      "Default parameter values are fallback values automatically assigned to optional parameters when the caller does not pass a value. They are defined using the `=` operator (e.g. `[int retryLimit = 3]` or `{bool enableLogging = false}`). In Dart, default values MUST be compile-time constants. If an optional parameter has no default value and is nullable, it defaults to `null`.",
  },
  {
    id: 'dart-fn-8',
    round: 5,
    roundTitle: 'Round 5 — Functions, Parameters & Closures',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is an anonymous function?',
    expectedKeypoints: [
      'A function without a name (also known as a lambda or closure)',
      'Enclosed in parentheses and a body: `(param) { ... }` or `(param) => expr`',
      'Commonly passed directly to collection iterators (`forEach`, `map`, `where`)',
    ],
    modelAnswer:
      "An anonymous function (lambda / closure) is a function created without a name. It consists of zero or more parameters in parentheses followed by a code block `{}` or an arrow expression `=>`. Anonymous functions are commonly passed inline into collection methods like `.forEach()`, `.map()`, and event handlers.",
    codeSnippet:
      "var items = [1, 2, 3];\nitems.forEach((item) {\n  print('Item value: $item');\n});",
  },
  {
    id: 'dart-fn-9',
    round: 5,
    roundTitle: 'Round 5 — Functions, Parameters & Closures',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is an arrow function?',
    expectedKeypoints: [
      'Shorthand syntax for single-expression functions using `=>` (fat arrow)',
      'Format: `returnType funcName(params) => expression;`',
      'The expression is automatically evaluated and returned (implicit return)',
      'Cannot contain statements or multi-line blocks; only a single expression',
    ],
    modelAnswer:
      "An arrow function in Dart is a concise syntactic shortcut for defining functions containing only a single expression. It uses the fat arrow `=>` operator between the parameter list and the expression. The expression is automatically evaluated and its result is returned. Only expressions (not blocks of statements, loops, or `if` blocks) can appear after `=>`.",
    codeSnippet:
      "// Block syntax:\nint square(int n) {\n  return n * n;\n}\n\n// Arrow equivalent:\nint squareArrow(int n) => n * n;",
  },
  {
    id: 'dart-fn-10',
    round: 5,
    roundTitle: 'Round 5 — Functions, Parameters & Closures',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a higher-order function?',
    expectedKeypoints: [
      'A function that takes one or more functions as arguments, or returns a function',
      'Made possible because functions in Dart are first-class objects',
      'Standard library examples: `map()`, `where()`, `reduce()`, `forEach()`',
    ],
    modelAnswer:
      "A higher-order function is a function that either accepts another function as an argument, returns a function as its result, or both. Because functions in Dart are first-class citizens with the type `Function`, higher-order functions are fundamental to idiomatic Dart programming. Common examples include collection methods like `list.where((item) => item.isEven)` and `list.map((item) => item * 2)`.",
    codeSnippet:
      "// Accepts a function 'transformer' as argument\nList<int> applyTransform(List<int> list, int Function(int) transformer) {\n  return [for (var n in list) transformer(n)];\n}\n\nvar doubled = applyTransform([1, 2, 3], (x) => x * 2); // [2, 4, 6]",
  },
  {
    id: 'dart-fn-11',
    round: 5,
    roundTitle: 'Round 5 — Functions, Parameters & Closures',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a callback function?',
    expectedKeypoints: [
      'A function passed as an argument to another function, intended to be invoked when an event or action occurs',
      'Extensively used in Flutter for UI interactions (`onPressed`, `onChanged`, `onTap`)',
      'Defined using typedefs like `VoidCallback` or custom function signatures',
    ],
    modelAnswer:
      "A callback function is a function passed as an argument into another function or component, meant to be 'called back' when a specific event occurs or a task completes. Callbacks are central to Flutter UI event handling (such as button click handlers `onPressed: () => handleClick()`). Dart provides predefined typedefs like `VoidCallback` (`void Function()`) and `ValueChanged<T>` (`void Function(T value)`) to type callbacks cleanly.",
  },
  {
    id: 'dart-fn-12',
    round: 5,
    roundTitle: 'Round 5 — Functions, Parameters & Closures',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Can a Dart function return another function?',
    expectedKeypoints: [
      'Yes, functions are first-class objects and can be returned directly',
      'The returned function forms a closure, capturing variables from its parent lexical scope',
      'Return type signature is written as `ReturnType Function(ArgTypes)`',
    ],
    modelAnswer:
      "Yes, a Dart function can return another function. When a nested function is returned, it retains access to variables declared in its enclosing parent function, forming a closure. The return type is declared using the function type signature `Function` or more precisely `int Function(int)`.",
    codeSnippet:
      "// Function returning another function\nint Function(int) makeMultiplier(int factor) {\n  return (int number) => number * factor; // Closure capturing 'factor'\n}\n\nvar triple = makeMultiplier(3);\nprint(triple(10)); // 30",
  },

  // ==========================================
  // ROUND 6: Collections
  // ==========================================
  {
    id: 'dart-col-1',
    round: 6,
    roundTitle: 'Round 6 — Collections (List, Set, Map)',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a List in Dart?',
    expectedKeypoints: [
      'An ordered collection of objects accessible by zero-based integer index',
      'Equivalent to an array in other languages',
      'Can be growable (default) or fixed-length',
      'Declared as literals `[1, 2, 3]` or via constructors like `List.generate()`',
    ],
    modelAnswer:
      "A `List` in Dart is an ordered, zero-indexed collection of objects, corresponding to an array in languages like JavaScript, Java, or C#. Lists preserve the insertion order of elements and allow duplicate entries. Lists are parameterized with generics (e.g. `List<String>`). In Dart, list literals `[item1, item2]` create growable lists by default.",
    codeSnippet:
      "List<String> languages = ['Dart', 'Kotlin', 'Swift'];\nprint(languages[0]); // 'Dart'\nlanguages.add('Rust');\nprint(languages.length); // 4",
  },
  {
    id: 'dart-col-2',
    round: 6,
    roundTitle: 'Round 6 — Collections (List, Set, Map)',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a Set?',
    expectedKeypoints: [
      'An unordered collection of unique elements',
      'Duplicate elements are automatically discarded',
      'Created using curly brace literals `{"a", "b"}` or `Set()` constructor',
      'O(1) average lookup time via hash table implementation',
    ],
    modelAnswer:
      "A `Set` in Dart is an unordered collection of unique items. Duplicate values are not permitted; if an existing item is added again, the operation is ignored. Sets are backed by hash tables, providing average O(1) time complexity for testing membership with `.contains()`. Set literals use curly braces: `var colors = {'red', 'green', 'blue'};`.",
    codeSnippet:
      "Set<int> numbers = {1, 2, 2, 3};\nprint(numbers); // {1, 2, 3} (duplicate '2' removed)\nprint(numbers.contains(2)); // true",
  },
  {
    id: 'dart-col-3',
    round: 6,
    roundTitle: 'Round 6 — Collections (List, Set, Map)',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a Map?',
    expectedKeypoints: [
      'An associative collection of key-value pairs',
      'Keys must be unique; values can be duplicated',
      'Keys and values can be of any type, commonly `Map<String, dynamic>` for JSON',
      'Created using `{key: value}` literals or `Map()` constructor',
    ],
    modelAnswer:
      "A `Map` in Dart is an associative collection of key-value pairs. Each key in a map must be unique, while values may be repeated. Looking up a value by its key (`map[key]`) executes in O(1) average time. If you query a key that does not exist, Dart returns `null`. Maps are declared using curly braces with colons: `var user = {'id': 1, 'name': 'Alex'};`.",
  },
  {
    id: 'dart-col-4',
    round: 6,
    roundTitle: 'Round 6 — Collections (List, Set, Map)',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between List, Set, and Map?',
    expectedKeypoints: [
      'List: Ordered, indexed by integers (0, 1, 2...), allows duplicate values',
      'Set: Unordered (or insertion-ordered), unique values only, no duplicates',
      'Map: Key-value dictionary, unique keys mapping to arbitrary values',
      'Syntax: List uses `[]`, Set uses `{}`, Map uses `{key: value}`',
    ],
    modelAnswer:
      "The differences between List, Set, and Map in Dart are:\n\n1. `List`:\n   - Ordered sequence accessed by integer indices.\n   - Permits duplicate values.\n   - Syntax: `[1, 2, 2, 3]`.\n\n2. `Set`:\n   - Collection of distinct, unique elements.\n   - Duplicate values are disallowed and automatically deduplicated.\n   - Syntax: `{1, 2, 3}`.\n\n3. `Map`:\n   - Key-value dictionary where unique keys map to values.\n   - Values are accessed via their key (`map['key']`).\n   - Syntax: `{'key': 'value'}`.",
  },
  {
    id: 'dart-col-5',
    round: 6,
    roundTitle: 'Round 6 — Collections (List, Set, Map)',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do you add and remove elements from a List?',
    expectedKeypoints: [
      'Adding: `.add(item)`, `.addAll(iterable)`, `.insert(index, item)`, `.insertAll(index, iterable)`',
      'Removing: `.remove(item)`, `.removeAt(index)`, `.removeLast()`, `.removeWhere(predicate)`, `.clear()`',
    ],
    modelAnswer:
      "Elements can be added and removed from a growable List using built-in methods:\n- Adding: `list.add(val)` (appends to end), `list.addAll([val1, val2])` (appends collection), and `list.insert(index, val)` (inserts at specific index).\n- Removing: `list.remove(val)` (removes first matching occurrence), `list.removeAt(index)` (removes element at index and returns it), `list.removeLast()` (removes final element), `list.removeWhere((item) => condition)` (removes elements matching predicate), and `list.clear()` (empties list).",
    codeSnippet:
      "var items = [10, 20, 30];\nitems.add(40);        // [10, 20, 30, 40]\nitems.insert(0, 5);   // [5, 10, 20, 30, 40]\nitems.remove(20);     // [5, 10, 30, 40]\nitems.removeAt(0);    // [10, 30, 40]",
  },
  {
    id: 'dart-col-6',
    round: 6,
    roundTitle: 'Round 6 — Collections (List, Set, Map)',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do you iterate through a List?',
    expectedKeypoints: [
      '`for-in` loop: `for (var item in list)`',
      'Standard `for` loop: `for (var i = 0; i < list.length; i++)`',
      '`.forEach()` method: `list.forEach((item) => ...)`',
      'Iterator pipeline: `list.map()`, `list.where()`',
    ],
    modelAnswer:
      "A List in Dart can be traversed in several ways:\n1. `for-in` loop (most idiomatic for simple iteration): `for (var item in list) { ... }`\n2. Standard indexed `for` loop: `for (var i = 0; i < list.length; i++) { print(list[i]); }`\n3. Functional `.forEach()`: `list.forEach((item) => print(item));`\n4. Declarative transformations using `.map()` and `.where()` pipelines.",
  },
  {
    id: 'dart-col-7',
    round: 6,
    roundTitle: 'Round 6 — Collections (List, Set, Map)',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are map(), where(), and reduce()?',
    expectedKeypoints: [
      '`map()`: Transforms each element into a new form, returning a lazy `Iterable`',
      '`where()`: Filters elements according to a predicate boolean condition, returning a lazy `Iterable`',
      '`reduce()`: Combines elements sequentially into a single value using an accumulator function',
      '`fold()`: Similar to `reduce()`, but accepts an explicit initial value and can change the result type',
    ],
    modelAnswer:
      "These are higher-order functional methods provided by Dart's `Iterable` interface:\n1. `map((e) => transform(e))`:\n   Transforms every element in the collection into a new representation. Returns a lazy `Iterable` (convert to list with `.toList()`).\n2. `where((e) => condition(e))`:\n   Filters the collection, retaining only elements for which the predicate returns `true`.\n3. `reduce((acc, curr) => acc + curr)`:\n   Combines the collection elements iteratively into a single value using the first element as the starting accumulator.",
    codeSnippet:
      "var numbers = [1, 2, 3, 4, 5];\n\n// where + map + reduce\nvar sumOfDoubledEvens = numbers\n  .where((n) => n.isEven)     // [2, 4]\n  .map((n) => n * 2)          // [4, 8]\n  .reduce((a, b) => a + b);   // 12",
  },
  {
    id: 'dart-col-8',
    round: 6,
    roundTitle: 'Round 6 — Collections (List, Set, Map)',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a growable List?',
    expectedKeypoints: [
      'A list whose length can expand or shrink dynamically as elements are added or removed',
      'Default behavior for list literals in Dart (`[1, 2, 3]`)',
      'Backed by a dynamic array that reallocates capacity as needed',
    ],
    modelAnswer:
      "A growable List is a list whose size is dynamic. You can freely add elements (`.add()`, `.addAll()`) or remove elements (`.remove()`, `.clear()`), and the underlying runtime automatically handles memory reallocation. In Dart, any list created using bracket literal syntax (`[1, 2, 3]`) is growable by default.",
  },
  {
    id: 'dart-col-9',
    round: 6,
    roundTitle: 'Round 6 — Collections (List, Set, Map)',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a fixed-length List?',
    expectedKeypoints: [
      'A list whose length cannot be changed once created (calling `.add()` or `.remove()` throws an `UnsupportedError`)',
      'Created via `List.filled(length, val, growable: false)` or `List.empty(growable: false)`',
      'Individual elements CAN still be modified by index (`list[0] = newVal`) unless the list is also unmodifiable/const',
      'More memory-efficient when the exact size is known upfront',
    ],
    modelAnswer:
      "A fixed-length List is a list whose size is permanently fixed at construction time. Attempting to add or remove elements (via `.add()`, `.remove()`, etc.) raises an `UnsupportedError` at runtime. However, elements at existing indices CAN be updated (`list[0] = 99;`). Fixed-length lists are created using constructors with `growable: false`, such as `List.filled(5, 0, growable: false)`.",
    codeSnippet:
      "var fixedList = List<int>.filled(3, 0, growable: false);\nfixedList[0] = 42; // Allowed\n// fixedList.add(10); // Throws UnsupportedError: Cannot add to a fixed-length list",
  },
  {
    id: 'dart-col-10',
    round: 6,
    roundTitle: 'Round 6 — Collections (List, Set, Map)',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do you check whether a List contains an element?',
    expectedKeypoints: [
      'Using the `.contains(element)` method which returns `bool`',
      'Uses `==` operator to test matching equality',
      'For complex conditions, use `.any((item) => condition)`',
    ],
    modelAnswer:
      "You check if a List contains an element using the `.contains(element)` method, which evaluates each element using the `==` operator and returns a `bool`. For conditional checks based on item properties, you can use `.any((item) => item.id == targetId)`.",
    codeSnippet:
      "var fruits = ['apple', 'banana', 'orange'];\nprint(fruits.contains('banana')); // true\nprint(fruits.contains('grape'));  // false\n\n// Conditional check\nprint(fruits.any((f) => f.startsWith('b'))); // true",
  },
  {
    id: 'dart-col-11',
    round: 6,
    roundTitle: 'Round 6 — Collections (List, Set, Map)',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do you sort a List?',
    expectedKeypoints: [
      'Using the in-place `.sort()` method',
      'Default `.sort()` sorts `Comparable` items in natural ascending order',
      'Accepts a custom comparator callback `(a, b) => a.compareTo(b)` or `(a, b) => b.compareTo(a)` for descending order',
    ],
    modelAnswer:
      "A growable List is sorted using the in-place `.sort()` method. For types that implement `Comparable` (like `int` or `String`), calling `.sort()` sorts them in ascending order. You can also pass a custom comparator function `(a, b) => a.compareTo(b)` to sort objects by specific properties or in descending order.",
    codeSnippet:
      "var scores = [40, 10, 50, 20];\nscores.sort(); // [10, 20, 40, 50]\n\n// Descending sort with custom comparator\nscores.sort((a, b) => b.compareTo(a)); // [50, 40, 20, 10]",
  },
  {
    id: 'dart-col-12',
    round: 6,
    roundTitle: 'Round 6 — Collections (List, Set, Map)',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do you remove duplicates from a List?',
    expectedKeypoints: [
      'Converting the List to a Set with `.toSet()` and back to a List with `.toList()`',
      'Format: `list.toSet().toList();`',
      'Relies on `==` and `hashCode` implementations of elements',
    ],
    modelAnswer:
      "The most idiomatic and efficient way to remove duplicates from a List in Dart is to convert it to a `Set` (which inherently rejects duplicates) and then convert it back to a `List` using `list.toSet().toList()`. In Dart, `LinkedHashSet` preserves the original insertion order during conversion.",
    codeSnippet:
      "var duplicates = [1, 2, 2, 3, 4, 4, 5];\nvar unique = duplicates.toSet().toList();\nprint(unique); // [1, 2, 3, 4, 5]",
  },

  // ==========================================
  // ROUND 7: Object-Oriented Programming
  // ==========================================
  {
    id: 'dart-oop-1',
    round: 7,
    roundTitle: 'Round 7 — Object-Oriented Programming (OOP)',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a class in Dart?',
    expectedKeypoints: [
      'A blueprint for creating objects, defining instance fields and methods',
      'Supports single inheritance and mixins',
      'Every class implicitly defines an interface',
      'Declared using the `class` keyword',
    ],
    modelAnswer:
      "A class in Dart is a blueprint for instantiating objects. It encapsulates state (instance variables/fields) and behavior (methods, getters, setters). Dart is class-based and pure object-oriented: every object is an instance of a class, and all classes inherit from `Object` (or `Object?`). Interestingly, in Dart, every class also implicitly defines an interface containing all its instance members.",
  },
  {
    id: 'dart-oop-2',
    round: 7,
    roundTitle: 'Round 7 — Object-Oriented Programming (OOP)',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is an object?',
    expectedKeypoints: [
      'A concrete runtime instance of a class holding actual values in memory',
      'Created by invoking a constructor (the `new` keyword is optional in Dart)',
      'Possesses properties, methods, and a unique `hashCode`',
    ],
    modelAnswer:
      "An object is a concrete, runtime instance of a class. It encapsulates specific field values and has access to all methods defined on its class and superclasses. In modern Dart, objects are instantiated directly by calling the constructor without needing the `new` keyword (e.g. `User('Sam')` instead of `new User('Sam')`).",
  },
  {
    id: 'dart-oop-3',
    round: 7,
    roundTitle: 'Round 7 — Object-Oriented Programming (OOP)',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a constructor?',
    expectedKeypoints: [
      'Special method invoked during object instantiation to initialize state',
      'Shares the exact name of the class',
      'Supports syntactic sugar initializing formals: `ClassName(this.field1, this.field2);`',
      'Can include an initializer list to initialize final fields before constructor body runs',
    ],
    modelAnswer:
      "A constructor is a special method called when creating an instance of a class to initialize its state. Dart provides concise initializing formals syntax (`this.propertyName`) that automatically assigns incoming arguments to instance fields without requiring boilerplate assignments in the constructor body. Constructors can also feature an initializer list (`: field = expr`) to initialize `final` fields before the constructor body executes.",
    codeSnippet:
      "class Car {\n  final String make;\n  final int year;\n\n  // Dart initializing formals shorthand\n  Car(this.make, this.year);\n}",
  },
  {
    id: 'dart-oop-4',
    round: 7,
    roundTitle: 'Round 7 — Object-Oriented Programming (OOP)',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a named constructor?',
    expectedKeypoints: [
      'Constructor with a specific name in format `ClassName.constructorName(...)`',
      'Enables multiple constructors with distinct purposes in a single class',
      'Commonly used for deserialization (`User.fromJson(Map json)`) or default presets',
    ],
    modelAnswer:
      "A named constructor in Dart allows a class to define multiple constructors with explicit, descriptive names formatted as `ClassName.identifier(...)`. Because Dart does not support constructor overloading by parameter types, named constructors provide clear, distinct ways to instantiate an object (e.g. `Point.origin()` or `User.fromJson(json)`).",
    codeSnippet:
      "class Point {\n  final double x, y;\n\n  Point(this.x, this.y);\n\n  // Named constructor\n  Point.origin() : x = 0, y = 0;\n\n  // Named constructor for JSON parsing\n  Point.fromJson(Map<String, dynamic> json)\n      : x = (json['x'] as num).toDouble(),\n        y = (json['y'] as num).toDouble();\n}",
  },
  {
    id: 'dart-oop-5',
    round: 7,
    roundTitle: 'Round 7 — Object-Oriented Programming (OOP)',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a factory constructor?',
    expectedKeypoints: [
      'A constructor declared with the `factory` keyword',
      'Does NOT always create a new instance of its class; can return an existing instance from cache or an instance of a subtype',
      'Does not have direct access to `this` before returning',
      'Commonly used for Singleton pattern, object caching, or polymorphic subclass instantiation',
    ],
    modelAnswer:
      "A factory constructor (defined using the `factory` keyword) is a constructor that does not necessarily create a brand-new instance of its class each time it is called. Instead, it can return an existing cached instance from memory, a singleton, or an instance of a subclass. Unlike generative constructors, a factory constructor has a `return` statement returning the desired object instance.",
    codeSnippet:
      "class DatabaseService {\n  static final DatabaseService _instance = DatabaseService._internal();\n\n  // Private named constructor\n  DatabaseService._internal();\n\n  // Factory constructor returning singleton instance\n  factory DatabaseService() {\n    return _instance;\n  }\n}\n\n// Both calls return the exact same instance:\nvar s1 = DatabaseService();\nvar s2 = DatabaseService();\nprint(identical(s1, s2)); // true",
  },
  {
    id: 'dart-oop-6',
    round: 7,
    roundTitle: 'Round 7 — Object-Oriented Programming (OOP)',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a default constructor?',
    expectedKeypoints: [
      'An unparameterized, no-argument constructor generated automatically by Dart if no constructor is declared',
      'Takes no arguments and invokes the superclass no-argument constructor',
      'If you declare ANY custom constructor, the default constructor is no longer provided',
    ],
    modelAnswer:
      "If you declare a class without writing any constructors, Dart automatically provides a default generative constructor. It has no arguments and an empty body (`ClassName() {}`), invoking the superclass's no-argument constructor. As soon as you declare any constructor (generative, named, or factory), Dart removes the default constructor.",
  },
  {
    id: 'dart-oop-7',
    round: 7,
    roundTitle: 'Round 7 — Object-Oriented Programming (OOP)',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is inheritance?',
    expectedKeypoints: [
      'OOP mechanism where a subclass inherits fields and methods from a superclass',
      'Declared with the `extends` keyword',
      'Dart supports single inheritance: a class can only extend one direct superclass',
      'Subclasses can override superclass methods using `@override`',
    ],
    modelAnswer:
      "Inheritance is an object-oriented mechanism where a child class (subclass) inherits state and behavior from a parent class (superclass) using the `extends` keyword. Dart supports single inheritance: a class can extend only one superclass. A subclass inherits all non-private instance methods and fields, and can specialize behavior via method overriding.",
    codeSnippet:
      "class Vehicle {\n  void move() => print('Vehicle moving');\n}\n\nclass Bicycle extends Vehicle {\n  @override\n  void move() => print('Pedaling bicycle');\n}",
  },
  {
    id: 'dart-oop-8',
    round: 7,
    roundTitle: 'Round 7 — Object-Oriented Programming (OOP)',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is method overriding?',
    expectedKeypoints: [
      'Redefining an inherited method in a subclass to provide specialized implementation',
      'Annotated with `@override` to enforce compile-time verification',
      'Can invoke the parent implementation using `super.methodName()`',
    ],
    modelAnswer:
      "Method overriding occurs when a subclass provides its own specific implementation of a method that is already defined in its superclass or interface. In Dart, you annotate the overridden method with `@override`. This informs the Dart analyzer to verify that a matching method exists in the superclass, catching spelling or parameter mismatches at compile time.",
  },
  {
    id: 'dart-oop-9',
    round: 7,
    roundTitle: 'Round 7 — Object-Oriented Programming (OOP)',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is polymorphism?',
    expectedKeypoints: [
      'Ability of different classes to respond to the same interface or method call in their own way ("many forms")',
      'Enables treating objects of various subclasses uniformly via a shared superclass or interface reference',
      'Resolved dynamically at runtime based on the actual object type',
    ],
    modelAnswer:
      "Polymorphism ('many forms') is the OOP principle that allows objects of different classes to be treated as instances of a common superclass or interface. When a method is called on a superclass reference, Dart invokes the specialized implementation of the actual underlying object at runtime (dynamic dispatch).",
    codeSnippet:
      "abstract class Shape {\n  double area();\n}\n\nclass Circle extends Shape {\n  final double r;\n  Circle(this.r);\n  @override\n  double area() => 3.14159 * r * r;\n}\n\nclass Square extends Shape {\n  final double s;\n  Square(this.s);\n  @override\n  double area() => s * s;\n}\n\nvoid printArea(Shape shape) => print('Area: ${shape.area()}');",
  },
  {
    id: 'dart-oop-10',
    round: 7,
    roundTitle: 'Round 7 — Object-Oriented Programming (OOP)',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is encapsulation?',
    expectedKeypoints: [
      'Bundling data and methods into a cohesive unit and restricting direct external access to internal state',
      'In Dart, privacy is scoped to the LIBRARY level, not the class level',
      'Identified by prefixing names with an underscore (`_privateField`, `_privateMethod`)',
      'Public getters and setters (`get`, `set`) expose controlled access',
    ],
    modelAnswer:
      "Encapsulation is the practice of hiding the internal state and implementation details of an object from unauthorized external modification, exposing access only through a controlled public API. In Dart, privacy is enforced at the **library (file) level** rather than the class level. Any identifier prefixed with an underscore `_` (e.g. `_apiKey`, `_calculate()`) is strictly private to that file and inaccessible from other files.",
    codeSnippet:
      "class BankAccount {\n  double _balance = 0.0; // Private to this library/file\n\n  double get balance => _balance; // Public getter\n\n  void deposit(double amount) {\n    if (amount > 0) _balance += amount;\n  }\n}",
  },
  {
    id: 'dart-oop-11',
    round: 7,
    roundTitle: 'Round 7 — Object-Oriented Programming (OOP)',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Does Dart support method overloading?',
    expectedKeypoints: [
      'No, Dart does NOT support traditional method overloading (same method name with different parameter signatures)',
      'Dart solves this cleanly using optional positional parameters, named parameters, and default values',
      'For constructors, Dart uses Named Constructors instead of overloading',
    ],
    modelAnswer:
      "No, Dart does not support traditional method or constructor overloading (defining multiple methods with the same name but different parameter types in the same class). Dart deliberately omitted overloading to avoid complexity and method resolution ambiguity. Instead, Dart achieves the exact same flexibility more cleanly through:\n1. Optional Positional Parameters (`[int timeout]`)\n2. Named Parameters with Default Values (`{String format = 'json'}`)\n3. Named Constructors for classes (`User.fromXml()`, `User.fromJson()`).",
  },
  {
    id: 'dart-oop-12',
    round: 7,
    roundTitle: 'Round 7 — Object-Oriented Programming (OOP)',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is an abstract class?',
    expectedKeypoints: [
      'A class declared with the `abstract` keyword that cannot be directly instantiated',
      'Can contain both abstract methods (without bodies) and concrete implemented methods',
      'Used as a base contract for subclasses to extend or implement',
    ],
    modelAnswer:
      "An abstract class in Dart is a class declared with the `abstract` keyword. It serves as an architectural template and cannot be instantiated directly using a standard generative constructor (though it can define factory constructors). Abstract classes can contain abstract method signatures (methods without a body) as well as concrete methods with full implementations.",
    codeSnippet:
      "abstract class Logger {\n  void log(String message); // Abstract method\n\n  void logError(String error) {\n    log('[ERROR] $error'); // Concrete helper method\n  }\n}",
  },
  {
    id: 'dart-oop-13',
    round: 7,
    roundTitle: 'Round 7 — Object-Oriented Programming (OOP)',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is an interface in Dart?',
    expectedKeypoints: [
      'Dart does not have a dedicated `interface` keyword (until `interface class` in Dart 3)',
      'Every class in Dart implicitly defines an interface containing all its instance members',
      'Any class can act as an interface using the `implements` keyword',
      'When implementing a class, you must provide implementations for ALL its fields and methods',
    ],
    modelAnswer:
      "Unlike Java or TypeScript, Dart did not historically have an `interface` keyword. Instead, **every class in Dart implicitly defines an interface** consisting of all its instance members and any interfaces it implements. Any class can be used as an interface using the `implements` keyword. When a class implements another class, it inherits NO implementation code—it must re-implement every single field and method defined by that interface.",
  },
  {
    id: 'dart-oop-14',
    round: 7,
    roundTitle: 'Round 7 — Object-Oriented Programming (OOP)',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is the difference between extends, implements, and with?',
    expectedKeypoints: [
      '`extends`: Single class inheritance. Inherits implementation and state. Subclass inherits superclass code and only overrides what is needed',
      '`implements`: Adopts an interface contract. Inherits NO code. Class MUST provide its own implementation for every member. Can implement multiple classes',
      '`with`: Mixin composition. Reuses code from one or more mixins without formal class hierarchy inheritance',
    ],
    modelAnswer:
      "These three keywords represent Dart's three mechanisms of code reuse and polymorphism:\n\n1. `extends` (Inheritance):\n   - Single inheritance only (`class A extends B`).\n   - Inherits both interface and concrete implementations from the superclass.\n\n2. `implements` (Interface Adoption):\n   - Supports multiple interfaces (`class A implements B, C`).\n   - Inherits ONLY method signatures; inherits NO implementation code. The class must implement every single member.\n\n3. `with` (Mixin Application):\n   - Mixes in reusable methods and state from one or more mixins (`class A extends B with C, D`).\n   - Inherits concrete code without creating a deep inheritance tree.",
    codeSnippet:
      "class Animal {\n  void breathe() => print('Breathing');\n}\n\nmixin Swimmer {\n  void swim() => print('Swimming');\n}\n\nabstract class Worker {\n  void work();\n}\n\n// Combining extends, with, and implements\nclass Duck extends Animal with Swimmer implements Worker {\n  @override\n  void work() => print('Hunting food');\n}",
  },
  {
    id: 'dart-oop-15',
    round: 7,
    roundTitle: 'Round 7 — Object-Oriented Programming (OOP)',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are mixins?',
    expectedKeypoints: [
      'A way to reuse a class’s code in multiple class hierarchies without traditional inheritance',
      'Declared with the `mixin` keyword (e.g. `mixin Flying { ... }`)',
      'Applied to classes using the `with` keyword',
      'Cannot be instantiated and cannot define generative constructors',
      'Can constrain allowed target classes using the `on` clause (`mixin Flyable on Animal`)',
    ],
    modelAnswer:
      "A mixin in Dart is a construct that encapsulates reusable methods and properties that can be applied to multiple classes across unrelated hierarchies. Mixins solve the need for multiple inheritance without the associated diamond problem. Declared using the `mixin` keyword, they cannot declare generative constructors and cannot be instantiated directly with `.new`. Classes incorporate mixins using the `with` keyword. You can restrict which classes can use a mixin by specifying the `on` keyword (e.g. `mixin StateManager on StatefulWidget`).",
  },
  {
    id: 'dart-oop-16',
    round: 7,
    roundTitle: 'Round 7 — Object-Oriented Programming (OOP)',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is the super keyword?',
    expectedKeypoints: [
      'Refers to the immediate superclass',
      'Used to call superclass methods (`super.dispose()`) or constructor (`: super(name)`)',
      'Dart 2.17 introduced super-initializing parameters: `ClassName(super.name);`',
    ],
    modelAnswer:
      "The `super` keyword refers to the immediate superclass of the current class. It is used to:\n1. Invoke a method on the superclass: `super.initState()`.\n2. Forward parameters to a superclass constructor: `: super(title: title)`.\n3. In modern Dart, super-initializing formals allow forwarding arguments directly to the superclass constructor using `ClassName({super.key, required this.child});`.",
    codeSnippet:
      "class Parent {\n  final String name;\n  Parent(this.name);\n}\n\nclass Child extends Parent {\n  // Super-initializing parameter shorthand (Dart 2.17+)\n  Child(super.name);\n}",
  },
  {
    id: 'dart-oop-17',
    round: 7,
    roundTitle: 'Round 7 — Object-Oriented Programming (OOP)',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is the this keyword?',
    expectedKeypoints: [
      'Refers to the current instance of the class',
      'Used to avoid shadowing between parameters and instance fields',
      'Used in constructor initializing formals: `User(this.name);`',
      'Used for constructor redirection: `User.guest() : this("Guest");`',
    ],
    modelAnswer:
      "The `this` keyword refers to the current instance of the class. It is commonly used to disambiguate instance variable names when shadowed by method parameters, to redirect to another constructor (`ClassName.guest() : this('Guest');`), and in constructor initializing formals (`this.fieldName`).",
  },
  {
    id: 'dart-oop-18',
    round: 7,
    roundTitle: 'Round 7 — Object-Oriented Programming (OOP)',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are static members?',
    expectedKeypoints: [
      'Variables and methods declared with the `static` keyword that belong to the CLASS itself rather than instances',
      'Called using class name notation: `ClassName.staticMember`',
      'Static variables are lazily initialized on first access',
      'Static methods do NOT have access to `this`',
    ],
    modelAnswer:
      "Static members (methods and variables marked with `static`) belong to the class itself rather than to individual instances. They are accessed directly through the class name (e.g. `MathUtils.pi`). Static methods do not have access to `this` because they are not bound to an instance. In Dart, static variables are lazily initialized—they are not evaluated until they are first read in the program.",
  },

  // ==========================================
  // ROUND 8: Exception Handling
  // ==========================================
  {
    id: 'dart-err-1',
    round: 8,
    roundTitle: 'Round 8 — Exception Handling',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is exception handling in Dart?',
    expectedKeypoints: [
      'Mechanism to catch and handle unexpected runtime errors without crashing the program',
      'Managed using `try`, `on`, `catch`, `finally`, and `rethrow` keywords',
      'All exceptions and errors are non-checked (Dart does not have checked exceptions)',
    ],
    modelAnswer:
      "Exception handling in Dart is the mechanism used to intercept and recover from runtime failures gracefully, preventing unexpected application termination. Dart code handles errors using `try`, `on`, `catch`, and `finally` blocks. Crucially, Dart exceptions are entirely unchecked: functions do not need to declare which exceptions they might throw in their signature.",
  },
  {
    id: 'dart-err-2',
    round: 8,
    roundTitle: 'Round 8 — Exception Handling',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is the difference between try, catch, and finally?',
    expectedKeypoints: [
      '`try`: Encloses code that might throw an exception',
      '`on ExceptionType`: Catches a SPECIFIC type of exception',
      '`catch (e, s)`: Captures the exception object `e` and optional stack trace `s`',
      '`finally`: Guaranteed to execute regardless of whether an exception occurred or was handled',
      '`rethrow`: Propagates an already caught exception further up the call stack',
    ],
    modelAnswer:
      "Dart's error handling keywords work cohesively:\n- `try`: Demarcates the block of code to monitor for exceptions.\n- `on Type`: Catches a specific class of exception without needing the exception object.\n- `catch (e, s)`: Captures the exception object `e` and the stack trace `s`.\n- `finally`: Executes unconditionally after `try` and `catch` blocks finish, ensuring cleanup (like closing streams or database connections) always occurs.\n- `rethrow`: Preserves the original stack trace and re-throws the exception up to callers.",
    codeSnippet:
      "try {\n  int result = 10 ~/ 0; // Throws IntegerDivisionByZeroException\n} on UnsupportedError catch (e, stackTrace) {\n  print('Caught specific error: $e');\n} catch (e) {\n  print('Caught generic exception: $e');\n} finally {\n  print('Cleanup always executes');\n}",
  },
  {
    id: 'dart-err-3',
    round: 8,
    roundTitle: 'Round 8 — Exception Handling',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is the throw keyword?',
    expectedKeypoints: [
      'Used to raise or throw an exception or error',
      'In Dart, `throw` is an EXPRESSION, meaning it can be used in fat arrow functions and ternary expressions',
      'Can throw any non-null object, but throwing instances of `Exception` or `Error` is standard',
    ],
    modelAnswer:
      "The `throw` keyword triggers an exception or error. Unlike many languages where `throw` is a statement, in Dart `throw` is an expression. This allows you to throw errors directly inside arrow functions or as the fallback in ternary / null-coalescing expressions.",
    codeSnippet:
      "// Throw as expression\nint parseAge(int? age) => age ?? throw ArgumentError('Age cannot be null');\n\nvoid validateEmail(String email) {\n  if (!email.contains('@')) {\n    throw FormatException('Invalid email format');\n  }\n}",
  },
  {
    id: 'dart-err-4',
    round: 8,
    roundTitle: 'Round 8 — Exception Handling',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'How do you create a custom exception?',
    expectedKeypoints: [
      'Create a class implementing the `Exception` interface',
      'Override `toString()` to provide meaningful error descriptions',
      'Can store contextual fields (e.g., HTTP status code, timestamp)',
    ],
    modelAnswer:
      "To create a custom exception in Dart, define a class that implements the `Exception` interface. Implement a descriptive `toString()` method and include any domain-specific error details (such as error codes or invalid inputs).",
    codeSnippet:
      "class NetworkTimeoutException implements Exception {\n  final String message;\n  final int statusCode;\n\n  NetworkTimeoutException(this.message, {this.statusCode = 408});\n\n  @override\n  String toString() => 'NetworkTimeoutException: $message (Code: $statusCode)';\n}\n\n// Usage:\n// throw NetworkTimeoutException('Connection timed out');",
  },
  {
    id: 'dart-err-5',
    round: 8,
    roundTitle: 'Round 8 — Exception Handling',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is the difference between an error and an exception?',
    expectedKeypoints: [
      '`Exception`: Represents conditions that a reasonable application MIGHT want to catch and recover from (network timeout, invalid user input)',
      '`Error`: Represents a programmatic failure or bug that SHOULD NOT be caught (e.g., `RangeError`, `ArgumentError`, `CastError`, `StackOverflowError`)',
      'Exceptions are expected business occurrences; Errors indicate developer mistakes to be fixed in code',
    ],
    modelAnswer:
      "In Dart, `Error` and `Exception` serve distinct architectural purposes:\n\n1. `Exception` (Subclasses of `Exception`):\n   Represents unexpected but recoverable conditions that an application should anticipate and handle gracefully at runtime (e.g. `FormatException`, `SocketException`, `TimeoutException`).\n\n2. `Error` (Subclasses of `Error`):\n   Represents a developer programming mistake, invariant violation, or fatal system failure that should NOT be caught or recovered from (e.g. `RangeError`, `NoSuchMethodError`, `TypeError`, `OutOfMemoryError`). Errors signal that the code itself must be modified and fixed.",
  },

  // ==========================================
  // ROUND 9: Asynchronous Programming
  // ==========================================
  {
    id: 'dart-async-1',
    round: 9,
    roundTitle: 'Round 9 — Asynchronous Programming (Futures & Streams)',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is asynchronous programming?',
    expectedKeypoints: [
      'Programming paradigm where operations run without blocking the execution thread',
      'Dart runs code in a single-threaded Event Loop with Event and Microtask queues',
      'Enables high UI responsiveness (60/120 FPS) while waiting for network, disk, or timers',
      'Implemented using `Future`, `Stream`, `async`, and `await`',
    ],
    modelAnswer:
      "Asynchronous programming is a concurrency model where time-consuming operations (such as HTTP requests, file reads, or database queries) are scheduled to execute in the background without blocking the main execution thread. In Dart, code runs in a single-threaded Event Loop containing two queues: the Microtask Queue (high priority) and the Event Queue (I/O, user gestures, timers). Asynchronous programming ensures Flutter UIs remain fluid and responsive at 60/120 FPS while long-running I/O operations resolve.",
  },
  {
    id: 'dart-async-2',
    round: 9,
    roundTitle: 'Round 9 — Asynchronous Programming (Futures & Streams)',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a Future in Dart?',
    expectedKeypoints: [
      'An object representing the eventual result of an asynchronous computation',
      'Has two states: Uncompleted and Completed (Completed with a Value or Completed with an Error)',
      'Handled using `async`/`await` or callback chaining (`.then()`, `.catchError()`)',
    ],
    modelAnswer:
      "A `Future<T>` in Dart represents an asynchronous computation that will produce a result of type `T` (or an error) at some point in the future. It corresponds to a Promise in JavaScript. A Future starts in an uncompleted state; once the asynchronous task finishes, the Future completes either with a value (`Future.value()`) or with an error (`Future.error()`).",
    codeSnippet:
      "Future<String> fetchUser() {\n  return Future.delayed(Duration(seconds: 1), () => 'Alice');\n}\n\n// Usage\nfetchUser().then((user) => print('User: $user'));",
  },
  {
    id: 'dart-async-3',
    round: 9,
    roundTitle: 'Round 9 — Asynchronous Programming (Futures & Streams)',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is async?',
    expectedKeypoints: [
      'Keyword added before a function body to mark it as asynchronous',
      'Automatically wraps the return value in a `Future`',
      'Enables the use of the `await` keyword inside the function',
    ],
    modelAnswer:
      "The `async` keyword marks a function as asynchronous. Adding `async` before a function body accomplishes two things:\n1. It permits the use of the `await` keyword inside that function.\n2. It automatically wraps the function's return value into a `Future<T>`. Even if you return a plain string `'hello'`, Dart returns `Future<String>`.",
  },
  {
    id: 'dart-async-4',
    round: 9,
    roundTitle: 'Round 9 — Asynchronous Programming (Futures & Streams)',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is await?',
    expectedKeypoints: [
      'Keyword used to pause execution of an `async` function until a `Future` completes',
      'Unwraps the `Future<T>` into its resolved value of type `T`',
      'Can only be used inside an `async` function',
      'Does not block the underlying thread; the event loop continues processing other UI events',
    ],
    modelAnswer:
      "The `await` keyword pauses execution within the enclosing `async` function until the specified `Future` completes, unwrapping and returning its value. Importantly, `await` does NOT block the main operating system thread; the Dart event loop continues running, rendering UI frames and processing other events while waiting for the Future to resolve.",
    codeSnippet:
      "Future<void> displayUserData() async {\n  print('Fetching...');\n  String user = await fetchUser(); // Pauses here non-blockingly\n  print('Welcome, $user');\n}",
  },
  {
    id: 'dart-async-5',
    round: 9,
    roundTitle: 'Round 9 — Asynchronous Programming (Futures & Streams)',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between Future and Stream?',
    expectedKeypoints: [
      '`Future`: Delivers a SINGLE asynchronous result (or error) and then completes',
      '`Stream`: Delivers a SEQUENCE of asynchronous events (zero, one, or many values) over time',
      '`Future` is consumed with `await`; `Stream` is consumed with `await for` or `.listen()`',
      'Analogy: A Future is like an HTTP GET response; a Stream is like a WebSocket or audio playback',
    ],
    modelAnswer:
      "The difference between a `Future` and a `Stream` is the number of events emitted over time:\n- `Future`: Represents a single asynchronous event. It delivers one value (or one error) and terminates (like an HTTP response or reading a single file).\n- `Stream`: Represents a sequence of asynchronous events emitted over an indefinite duration. It can emit zero, one, or thousands of values over time before closing (like sensor data, WebSockets, or UI touch events).\nA Future is listened to via `await`, while a Stream is listened to via `await for` or `stream.listen()`.",
  },
  {
    id: 'dart-async-6',
    round: 9,
    roundTitle: 'Round 9 — Asynchronous Programming (Futures & Streams)',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a Stream?',
    expectedKeypoints: [
      'A sequence of asynchronous data events',
      'Two types: Single-subscription stream (default; can only be listened to once) and Broadcast stream (can have multiple listeners)',
      'Created using `StreamController` or `async*` generator functions with `yield`',
      'Provides reactive operators: `.map()`, `.where()`, `.take()`, `.debounce()`',
    ],
    modelAnswer:
      "A `Stream<T>` is a conduit of asynchronous data events. When data is available, an event is pushed into the stream, and registered listeners receive it. Dart streams come in two flavors:\n1. Single-Subscription Stream: Can be listened to by only one subscriber. Best for sequential data like file reads.\n2. Broadcast Stream (`stream.asBroadcastStream()`): Allows multiple independent listeners to subscribe at any time (e.g. state management updates or mouse events).",
  },
  {
    id: 'dart-async-7',
    round: 9,
    roundTitle: 'Round 9 — Asynchronous Programming (Futures & Streams)',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is FutureBuilder in Flutter?',
    expectedKeypoints: [
      'A Flutter widget that builds its UI based on the latest snapshot of interaction with a `Future`',
      'Provides an `AsyncSnapshot` containing connection status (`ConnectionState.waiting`, `done`) and data/error',
      'Handles loading spinners, error states, and populated UI cleanly',
    ],
    modelAnswer:
      "`FutureBuilder` is a Flutter widget that subscribes to a `Future` and rebuilds its UI whenever the Future's state changes. Its `builder` callback receives a `BuildContext` and an `AsyncSnapshot<T>`. Through the snapshot, you can inspect `snapshot.connectionState` (e.g. `waiting`, `done`), check for errors with `snapshot.hasError`, and render the final payload with `snapshot.data`.",
    codeSnippet:
      "// Typical FutureBuilder pattern in Flutter\n/*\nFutureBuilder<User>(\n  future: fetchUser(),\n  builder: (context, snapshot) {\n    if (snapshot.connectionState == ConnectionState.waiting) {\n      return CircularProgressIndicator();\n    } else if (snapshot.hasError) {\n      return Text('Error: ${snapshot.error}');\n    }\n    return Text('User: ${snapshot.data?.name}');\n  },\n)\n*/",
  },
  {
    id: 'dart-async-8',
    round: 9,
    roundTitle: 'Round 9 — Asynchronous Programming (Futures & Streams)',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is async*?',
    expectedKeypoints: [
      'Keyword used to define an asynchronous generator function',
      'Returns a `Stream<T>` instead of a `Future`',
      'Emits values sequentially using the `yield` keyword',
    ],
    modelAnswer:
      "The `async*` keyword designates an asynchronous generator function. Unlike `async` (which returns a single `Future`), an `async*` function returns a `Stream<T>`. Inside an `async*` function, you can use `await` to pause on asynchronous tasks and use `yield` to push multiple values sequentially into the generated stream.",
    codeSnippet:
      "Stream<int> countStream(int max) async* {\n  for (int i = 1; i <= max; i++) {\n    await Future.delayed(Duration(milliseconds: 500));\n    yield i; // Emits value to the stream\n  }\n}",
  },
  {
    id: 'dart-async-9',
    round: 9,
    roundTitle: 'Round 9 — Asynchronous Programming (Futures & Streams)',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is yield?',
    expectedKeypoints: [
      'Keyword used inside generator functions (`sync*` or `async*`) to emit a value',
      'Does not terminate the function; pauses until the next value is requested or generated',
      '`yield*` (yield-each) delegates to another Stream or Iterable to emit all its values',
    ],
    modelAnswer:
      "The `yield` keyword emits a value from a generator function (`sync*` for Iterables or `async*` for Streams). Unlike `return` (which terminates function execution), `yield` delivers a value and pauses the function until the consumer asks for the next item. Dart also provides `yield*` (yield star), which yields all elements from another Stream or Iterable sequentially.",
  },
  {
    id: 'dart-async-10',
    round: 9,
    roundTitle: 'Round 9 — Asynchronous Programming (Futures & Streams)',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'How do you handle errors in asynchronous code?',
    expectedKeypoints: [
      'Using standard `try...catch` blocks around `await` expressions',
      'Using `.catchError()` callback on `Future` chains',
      'Handling stream errors with `stream.listen(onError: (e) { ... })` or in Flutter with `StreamBuilder` / `snapshot.hasError`',
    ],
    modelAnswer:
      "In Dart, errors in asynchronous code can be handled in two main ways:\n1. With `async`/`await`: Wrap the `await` statement inside standard `try-catch` blocks. If the Future completes with an error, Dart throws it as a catchable exception.\n2. With Future callbacks: Chain `.catchError((error) { ... })` onto the Future.\nFor Streams, you can pass an `onError` callback to `stream.listen(data, onError: (err) { ... })` or use `.handleError()`.",
    codeSnippet:
      "Future<void> loadData() async {\n  try {\n    var data = await fetchNetworkData();\n  } on SocketException catch (e) {\n    print('Network error: $e');\n  } catch (e) {\n    print('General error: $e');\n  }\n}",
  },

  // ==========================================
  // ROUND 10: Advanced Dart
  // ==========================================
  {
    id: 'dart-adv-1',
    round: 10,
    roundTitle: 'Round 10 — Advanced Dart, Records, Isolates & Tooling',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are generics?',
    expectedKeypoints: [
      'Type parameterization allowing classes, methods, and collections to operate on specified types (`<T>`)',
      'Provides compile-time type safety without sacrificing code reusability',
      'Dart generics are REIFIED: type information is preserved at runtime (unlike Java type erasure)',
      'Supports bounded type parameters: `<T extends num>`',
    ],
    modelAnswer:
      "Generics allow you to write reusable, type-safe code parameterized by types (e.g. `List<T>`, `Box<T>`). In Dart, generics are **reified**, meaning type parameters are preserved at runtime (unlike Java, where type erasure discards generic information). Calling `print(list is List<String>)` works accurately at runtime. You can also restrict generic types using bounded generics, such as `<T extends Comparable<T>>`.",
    codeSnippet:
      "class Cache<T> {\n  final Map<String, T> _cache = {};\n  void set(String key, T value) => _cache[key] = value;\n  T? get(String key) => _cache[key];\n}",
  },
  {
    id: 'dart-adv-2',
    round: 10,
    roundTitle: 'Round 10 — Advanced Dart, Records, Isolates & Tooling',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a generic class?',
    expectedKeypoints: [
      'A class defined with type parameters `<T>` that adapts to whatever type is supplied at instantiation',
      'Ensures type consistency across instance variables, method parameters, and return types',
    ],
    modelAnswer:
      "A generic class is a class declared with one or more type parameters inside angle brackets (e.g. `class ApiResponse<T>`). When instantiated, the caller specifies the concrete type (e.g. `ApiResponse<User>`), and the compiler enforces type checking across all fields and methods that use `T`.",
  },
  {
    id: 'dart-adv-3',
    round: 10,
    roundTitle: 'Round 10 — Advanced Dart, Records, Isolates & Tooling',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are extensions in Dart?',
    expectedKeypoints: [
      'Extension methods allow adding new functionality to existing classes without modifying them or using subclassing',
      'Declared with `extension ExtensionName on TargetType { ... }`',
      'Can add methods, getters, setters, and operators to standard types (like `String` or `BuildContext`)',
      'Resolved statically at compile time',
    ],
    modelAnswer:
      "Extension methods (introduced in Dart 2.7) allow you to add new methods, getters, setters, and operators to existing libraries or classes (including third-party packages or built-in classes like `String` or `DateTime`) without modifying their source code or using subclassing. Extensions are resolved statically at compile time.",
    codeSnippet:
      "extension StringExtensions on String {\n  bool get isValidEmail => contains('@') && contains('.');\n  String capitalize() => '${this[0].toUpperCase()}${substring(1)}';\n}\n\n// Usage:\nprint('dart'.capitalize()); // 'Dart'\nprint('user@example.com'.isValidEmail); // true",
  },
  {
    id: 'dart-adv-4',
    round: 10,
    roundTitle: 'Round 10 — Advanced Dart, Records, Isolates & Tooling',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are enums?',
    expectedKeypoints: [
      'Enumerated types declaring a fixed set of constant values (`enum Status { idle, active }`)',
      'Dart 2.17+ supports Enhanced Enums: enums can have fields, constructors, methods, and implement interfaces',
    ],
    modelAnswer:
      "An enum (enumeration) represents a fixed set of constant values. Modern Dart (2.17+) supports Enhanced Enums, allowing enums to have fields, `const` constructors, getters, methods, and even implement interfaces, behaving almost like full classes.",
    codeSnippet:
      "enum ServerEnvironment {\n  dev('https://dev.api.com'),\n  prod('https://api.com');\n\n  final String url;\n  const ServerEnvironment(this.url);\n}\n\nprint(ServerEnvironment.prod.url); // 'https://api.com'",
  },
  {
    id: 'dart-adv-5',
    round: 10,
    roundTitle: 'Round 10 — Advanced Dart, Records, Isolates & Tooling',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'What are records in Dart?',
    expectedKeypoints: [
      'Introduced in Dart 3: anonymous, immutable, aggregate tuple types',
      'Allows returning multiple values from a function without creating custom classes',
      'Supports positional fields (accessed via `$1`, `$2`) and named fields (accessed via `.name`)',
      'Supports pattern matching and destructuring',
    ],
    modelAnswer:
      "Records (introduced in Dart 3) are anonymous, immutable, aggregate types that allow grouping multiple values together into a single composite value without creating a boilerplate class. Records feature compile-time type safety, can have both positional fields (accessed with `$1`, `$2`) and named fields, and integrate seamlessly with Dart 3 pattern matching and destructuring.",
    codeSnippet:
      "// Returning a record with both positional and named fields\n(String, {int age}) getUserData() {\n  return ('Alice', age: 28);\n}\n\nvar (name, :age) = getUserData(); // Destructuring\nprint('$name is $age years old'); // 'Alice is 28 years old'",
  },
  {
    id: 'dart-adv-6',
    round: 10,
    roundTitle: 'Round 10 — Advanced Dart, Records, Isolates & Tooling',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'What are isolates?',
    expectedKeypoints: [
      'Dart\'s model for multi-core parallel execution and true multi-threading',
      'Each isolate has its own isolated memory heap and dedicated event loop',
      'Isolates do NOT share mutable memory (zero race conditions, no mutex locks)',
      'Communicate exclusively via message passing (`SendPort` and `ReceivePort`)',
      '`Isolate.run()` helper simplifies executing heavy CPU computations off the main thread',
    ],
    modelAnswer:
      "An Isolate is Dart's model for multi-core concurrent execution. Unlike traditional shared-memory threads, each Isolate has its own independent memory heap and private event loop. Because memory is not shared between Isolates, there is no shared mutable state, eliminating data races and the need for mutex locking. Isolates communicate strictly by passing serialized messages through `ReceivePort` and `SendPort`. Flutter applications use Isolates to offload heavy CPU-bound tasks (like parsing 50MB JSON payloads or image processing) without dropping UI frames. Modern Dart provides `Isolate.run(() => heavyTask())` for running one-off tasks effortlessly.",
    codeSnippet:
      "// Spawning a background computation with Isolate.run\nFuture<int> computeHeavySum() async {\n  return await Isolate.run(() {\n    int sum = 0;\n    for (int i = 0; i < 100000000; i++) sum += i;\n    return sum;\n  });\n}",
  },
  {
    id: 'dart-adv-7',
    round: 10,
    roundTitle: 'Round 10 — Advanced Dart, Records, Isolates & Tooling',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is dart:async?',
    expectedKeypoints: [
      'Core standard library module providing asynchronous primitives',
      'Supplies `Future`, `Stream`, `StreamController`, `Completer`, `Timer`, and `Zone`',
      'Imported automatically or via `import \'dart:async\';`',
    ],
    modelAnswer:
      "`dart:async` is Dart's foundational standard library for asynchronous programming. It contains the implementations for `Future`, `Stream`, `StreamController`, `StreamSubscription`, `Completer`, and `Timer`. While `Future` and `Stream` are exported in the default environment, advanced utilities like `StreamController` and `Completer` are accessed through `dart:async`.",
  },
  {
    id: 'dart-adv-8',
    round: 10,
    roundTitle: 'Round 10 — Advanced Dart, Records, Isolates & Tooling',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is dart:core?',
    expectedKeypoints: [
      'The foundational standard library of the Dart language',
      'Provides core types: `int`, `double`, `String`, `bool`, `List`, `Map`, `Set`, `Object`, `DateTime`',
      'Automatically imported into EVERY Dart file without an explicit import statement',
    ],
    modelAnswer:
      "`dart:core` is the essential standard library providing Dart's built-in types, collections, and primitives (`Object`, `String`, `num`, `bool`, `List`, `Map`, `Set`, `DateTime`, `Uri`). It is automatically imported into every single Dart file; you never need to write `import 'dart:core';`.",
  },
  {
    id: 'dart-adv-9',
    round: 10,
    roundTitle: 'Round 10 — Advanced Dart, Records, Isolates & Tooling',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a library in Dart?',
    expectedKeypoints: [
      'The modular unit of organization and privacy boundary in Dart',
      'Every Dart file is considered a library',
      'Declared explicitly using the `library` directive',
      'Controls encapsulation: private members (prefixed with `_`) are accessible across parts of the same library',
    ],
    modelAnswer:
      "In Dart, a library is the primary unit of code organization and the privacy boundary for identifiers. Every Dart file is treated as a library by default. You can explicitly declare a library using `library my_library;` and group multiple files into a single library using `part` and `part of` directives. Any identifier beginning with an underscore `_` is visible throughout the entire library, but invisible outside it.",
  },
  {
    id: 'dart-adv-10',
    round: 10,
    roundTitle: 'Round 10 — Advanced Dart, Records, Isolates & Tooling',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is an import statement?',
    expectedKeypoints: [
      'Directive used to access code from other files, packages, or standard libraries',
      'Supports URI schemes: `dart:` (built-in), `package:` (dependencies), relative paths (`./`)',
      'Supports prefixes (`as http`), selective imports (`show`, `hide`), and deferred loading (`deferred as`)',
    ],
    modelAnswer:
      "The `import` statement makes APIs from other files, external packages, or core libraries accessible in the current file. Key import modifiers include:\n- Namespacing with `as`: `import 'package:http/http.dart' as http;`\n- Selective imports with `show`: imports only specified symbols.\n- Excluding symbols with `hide`: imports everything except specified symbols.\n- Deferred loading (`deferred as`): enables lazy loading of libraries on the web.",
    codeSnippet:
      "import 'dart:math' as math; // Namespaced import\nimport 'dart:convert' show jsonDecode; // Only imports jsonDecode",
  },
  {
    id: 'dart-adv-11',
    round: 10,
    roundTitle: 'Round 10 — Advanced Dart, Records, Isolates & Tooling',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a package in Dart?',
    expectedKeypoints: [
      'A container for reusable Dart code, libraries, executables, and assets',
      'Defined by a `pubspec.yaml` file in its root directory',
      'Code to be shared publicly is placed in the `lib/` directory',
      'Can be published and shared on pub.dev',
    ],
    modelAnswer:
      "A package is the modular distribution container for Dart code and libraries. A package consists of a root folder containing a `pubspec.yaml` manifest file and a `lib/` directory holding public Dart files. Packages can depend on other packages and can be published to pub.dev for open-source sharing.",
  },
  {
    id: 'dart-adv-12',
    round: 10,
    roundTitle: 'Round 10 — Advanced Dart, Records, Isolates & Tooling',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is pubspec.yaml?',
    expectedKeypoints: [
      'The configuration and dependency manifest file of a Dart or Flutter project',
      'Specifies metadata (name, version, description, homepage)',
      'Declares runtime dependencies (`dependencies`) and test/dev dependencies (`dev_dependencies`)',
      'Specifies Dart and Flutter SDK constraints',
      'In Flutter, registers assets (images, fonts, audio)',
    ],
    modelAnswer:
      "`pubspec.yaml` is the project configuration and dependency manifest for Dart and Flutter projects. Written in YAML, it declares the package metadata (name, version), SDK version constraints (e.g. `sdk: ^3.0.0`), production dependencies (`dependencies`), development dependencies like linters and test frameworks (`dev_dependencies`), and Flutter asset and font registrations.",
  },
  {
    id: 'dart-adv-13',
    round: 10,
    roundTitle: 'Round 10 — Advanced Dart, Records, Isolates & Tooling',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is pub.dev?',
    expectedKeypoints: [
      'The official public package repository for the Dart and Flutter ecosystems',
      'Hosts open-source packages and plugins',
      'Evaluates packages on Pub Points, popular metrics, verified publishers, and cross-platform support',
    ],
    modelAnswer:
      "`pub.dev` is the official package registry for Dart and Flutter. It hosts open-source packages, libraries, and native plugins. The platform automatically scores packages based on code quality, documentation, sound null safety, and platform compatibility (Pub Points), helping developers select reliable, battle-tested dependencies.",
  },
  {
    id: 'dart-adv-14',
    round: 10,
    roundTitle: 'Round 10 — Advanced Dart, Records, Isolates & Tooling',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is garbage collection?',
    expectedKeypoints: [
      'Automated memory management system that reclaims memory allocated to unreferenced objects',
      'Dart uses a Generational Garbage Collector with two generations: Young (nursery) and Old',
      'Young-generation collector uses semi-space copying, perfectly optimized for Flutter\'s short-lived widgets',
      'Old-generation collector uses mark-sweep-compact for longer-lived state objects',
    ],
    modelAnswer:
      "Garbage collection in Dart is the automated memory management subsystem that detects and reclaims heap memory occupied by unreachable objects. Dart uses a dual-generation garbage collector:\n1. Young Generation (Nursery):\n   Optimized for Flutter, where thousands of lightweight UI widgets are instantiated and discarded every second. Uses a copying collector that reclaims dead short-lived objects in milliseconds without noticeable pauses.\n2. Old Generation:\n   Tenured objects that survive young-generation passes are moved to the old generation, which is reclaimed via a mark-sweep-compact collection algorithm.",
  },
  {
    id: 'dart-adv-15',
    round: 10,
    roundTitle: 'Round 10 — Advanced Dart, Records, Isolates & Tooling',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is lexical scope in Dart?',
    expectedKeypoints: [
      'Scope is determined statically by the physical layout of code and nested curly braces `{}`',
      'Inner blocks can access variables declared in outer enclosing blocks, but not vice versa',
      'Enables closures: inner functions capture and remember variables from their defining lexical environment',
    ],
    modelAnswer:
      "Dart is a lexically scoped language, meaning the scope of variables is determined statically by the physical structure and nesting of curly braces `{}` in the code. A variable defined in an outer block is accessible to all inner nested functions and blocks. Conversely, variables defined inside an inner block cannot be seen by outer blocks. Lexical scoping is what allows Dart functions to act as closures, preserving access to surrounding variables even after the outer function finishes execution.",
    codeSnippet:
      "void outer() {\n  var outerVar = 'Visible to inner';\n  void inner() {\n    print(outerVar); // Accesses lexical parent variable\n  }\n  inner();\n}",
  },
];
