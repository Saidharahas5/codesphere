export interface KotlinInterviewQuestion {
  id: string;
  round: number;
  roundTitle: string;
  category: 'Technical' | 'HR / Behavioral';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  question: string;
  expectedKeypoints: string[];
  modelAnswer: string;
}

export interface KotlinRoundMeta {
  round: number;
  title: string;
  shortTitle: string;
  category: 'Technical' | 'HR / Behavioral';
  description: string;
}

export const KOTLIN_INTERVIEW_ROUNDS: KotlinRoundMeta[] = [
  {
    round: 1,
    title: 'Round 1 — HR & Behavioral Questions',
    shortTitle: 'Round 1: HR & Intro',
    category: 'HR / Behavioral',
    description: 'Introduction, engineering motivation, strengths/weaknesses, Android/backend vision, and 5-year career goals.',
  },
  {
    round: 2,
    title: 'Round 2 — Kotlin Basics & JVM Interop ⭐',
    shortTitle: 'Round 2: Basics & JVM',
    category: 'Technical',
    description: 'Features, 100% Java interoperability, Kotlin/JVM, Kotlin Multiplatform, main() function, and Android first-class status.',
  },
  {
    round: 3,
    title: 'Round 3 — Variables, Data Types & Null Safety ⭐',
    shortTitle: 'Round 3: Types & Null Safety',
    category: 'Technical',
    description: 'val vs var, primitive mapping, type inference/casting, == vs ===, nullable types, ?., ?:, and !! operators.',
  },
  {
    round: 4,
    title: 'Round 4 — Functions & Lambdas',
    shortTitle: 'Round 4: Functions & Lambdas',
    category: 'Technical',
    description: 'Default/named arguments, higher-order functions, lambdas, inline functions, extension functions, infix, and recursion.',
  },
  {
    round: 5,
    title: 'Round 5 — OOP & Type Hierarchy 🔥 Very Important',
    shortTitle: 'Round 5: OOP & Hierarchy',
    category: 'Technical',
    description: 'Primary/secondary constructors, open inheritance, abstract vs interface, data classes, sealed classes, object, and companion objects.',
  },
  {
    round: 6,
    title: 'Round 6 — Collections & Sequences ⭐',
    shortTitle: 'Round 6: Collections & Sequences',
    category: 'Technical',
    description: 'List vs Set vs Map, mutable vs read-only collections, Array vs List, map/filter/reduce, forEach, and lazy Sequences.',
  },
  {
    round: 7,
    title: 'Round 7 — Coroutines & Asynchronous Programming 🔥 Extremely Important',
    shortTitle: 'Round 7: Coroutines',
    category: 'Technical',
    description: 'Lightweight threads, suspend functions, launch vs async, runBlocking, CoroutineScope, Dispatchers (Main/IO/Default), and cancellation.',
  },
  {
    round: 8,
    title: 'Round 8 — Advanced Kotlin & Idiomatic Patterns ⭐',
    shortTitle: 'Round 8: Advanced Kotlin',
    category: 'Technical',
    description: 'Generics, in/out variance, delegated properties (by), lazy vs lateinit, scope functions (let, run, with, apply, also), smart casting, and destructuring.',
  },
  {
    round: 9,
    title: 'Round 9 — Practical Coding Drills 💻',
    shortTitle: 'Round 9: Coding Drills',
    category: 'Technical',
    description: '40 Hands-on Kotlin coding exercises: Beginner basics, intermediate collections, OOP, advanced coroutines & mini projects.',
  },
];

export const KOTLIN_MOCK_INTERVIEW_QUESTIONS: KotlinInterviewQuestion[] = [
  // ==========================================
  // ROUND 1: HR & Behavioral Questions (5 Questions)
  // ==========================================
  {
    id: 'kt_hr_1',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'Tell me about yourself.',
    expectedKeypoints: [
      'Education and software engineering background with focus on Kotlin, Android, or modern JVM backend development',
      'Hands-on experience building clean, null-safe applications using Kotlin features (coroutines, data classes, Jetpack Compose / Ktor)',
      'Passion for readable, expressive, and robust modern software architecture',
      'Excitement to contribute high-quality code and problem solving to the team',
    ],
    modelAnswer:
      "Hello! I am a passionate software engineer specializing in modern JVM and Android development with Kotlin. I graduated with a degree in Computer Science, where I originally worked with Java before transitioning to Kotlin. What immediately drew me to Kotlin was how it eliminates entire classes of bugs—especially the dreaded NullPointerException—while drastically cutting down boilerplate through features like data classes, extension functions, and first-class coroutines for asynchronous programming. In my recent projects, I have architected responsive Android apps and backend services utilizing Coroutines, Flow, Jetpack components, and clean architectural principles like MVVM. Outside of direct product development, I enjoy contributing to open-source Kotlin libraries and staying current with Kotlin Multiplatform advancements. I am eager to bring my strong grasp of Kotlin idioms, performance tuning, and user-centric problem solving to your engineering team.",
  },
  {
    id: 'kt_hr_2',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'Why should we hire you?',
    expectedKeypoints: [
      'Strong technical grounding in idiomatic Kotlin: coroutines, null safety, scope functions, and OOP',
      'Ability to write clean, maintainable, self-documenting code with high test coverage',
      'Seamless Java-Kotlin interoperability and migration experience',
      'Collaborative team mindset, proactive communication, and commitment to continuous learning',
    ],
    modelAnswer:
      "You should hire me because I combine deep command of Kotlin's language features with a product-driven, quality-first engineering mindset. I don't just write Kotlin as 'Java with different syntax'; I leverage Kotlin idioms such as immutability with val, sealed classes for state modeling, higher-order functions, and structured concurrency with Coroutines to build resilient applications. I understand the intricacies of JVM bytecode, memory leaks, and background thread dispatching. Furthermore, I am an enthusiastic collaborator who values thorough code reviews, automated unit tests, and cross-functional teamwork. I am ready to jump into your codebase, deliver immediate impact, and help elevate our product's reliability and developer velocity.",
  },
  {
    id: 'kt_hr_3',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'What are your strengths and weaknesses?',
    expectedKeypoints: [
      'Strength: Analytical problem solver, quick adoption of modern frameworks, disciplined approach to clean architecture and null safety',
      'Strength: Strong debugging skills across asynchronous Coroutines and UI lifecycles',
      'Weakness: Tendency to over-refactor working code to achieve theoretical elegance',
      'Remedy: Setting pragmatic deadlines and balancing idiomatic beauty with rapid product iteration',
    ],
    modelAnswer:
      "My greatest strength is my methodical approach to architecture and clean code. I take pride in crafting modular, null-safe, and highly testable Kotlin applications, especially when managing complex asynchronous state flows with coroutines and LiveData/StateFlow. Another strength is adaptability: I rapidly digest new tools and frameworks like Jetpack Compose and KMP. As for a weakness, I sometimes spend excess time fine-tuning and micro-refactoring functional code seeking maximum conciseness. To manage this, I practice timeboxing: I deliver robust, functional solutions first that pass all unit tests and meet sprint goals, reserving architectural polish for scheduled refactoring windows.",
  },
  {
    id: 'kt_hr_4',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'Why do you want to join our company?',
    expectedKeypoints: [
      'Genuine interest in the company product vision, engineering scale, and technological challenges',
      'Admiration for company adoption of modern tech standards (Kotlin, reactive programming, high availability)',
      'Desire to grow alongside high-caliber engineers solving meaningful user problems',
    ],
    modelAnswer:
      "I want to join your company because your engineering culture prioritizes building thoughtful, reliable, and high-performance products that solve real problems for millions of users. I have closely followed how your team embraces modern software engineering practices, including modern Kotlin architecture and reactive data streams. Working here provides the exact environment I thrive in: solving challenging technical problems, collaborating with talented mentors and peers, and building scalable software that creates tangible value for end users.",
  },
  {
    id: 'kt_hr_5',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'Where do you see yourself in 5 years?',
    expectedKeypoints: [
      'Progression to a Senior Engineer or Tech Lead driving architectural choices',
      'Mastery of end-to-end Kotlin ecosystem (Android, Kotlin Multiplatform, backend Ktor/Spring Boot)',
      'Mentoring junior developers and championing engineering best practices',
    ],
    modelAnswer:
      "In 5 years, I envision myself as a Senior Engineer or Technical Lead within the team. Technically, I want to lead major architectural initiatives, such as cross-platform code sharing via Kotlin Multiplatform, streamlining CI/CD build pipelines, and mentoring teammates on writing performant, idiomatic code. Organizationally, I want to be someone who bridges product goals with robust systems design, fostering an inclusive, high-velocity engineering culture and continuously contributing to the company's long-term success.",
  },

  // ==========================================
  // ROUND 2: Kotlin Basics & JVM Interop (10 Questions)
  // ==========================================
  {
    id: 'kt_basic_1',
    round: 2,
    roundTitle: 'Round 2 — Kotlin Basics & JVM Interop ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is Kotlin?',
    expectedKeypoints: [
      'Modern, statically typed programming language developed by JetBrains',
      'Runs on the Java Virtual Machine (JVM) and compiles to Java bytecode',
      'Also compiles to JavaScript (Kotlin/JS) and native machine code (Kotlin/Native)',
      'Officially designated by Google as the preferred language for Android development',
    ],
    modelAnswer:
      "Kotlin is a modern, statically typed, cross-platform programming language developed by JetBrains in 2011 and open-sourced under Apache 2.0. It runs primarily on the Java Virtual Machine (JVM) and compiles down to standard Java bytecode, making it 100% interoperable with Java. Additionally, Kotlin can compile to JavaScript (Kotlin/JS) and native machine binaries (Kotlin/Native). In 2019, Google officially named Kotlin the preferred, first-class language for Android app development due to its conciseness, safety, and modern feature set.",
  },
  {
    id: 'kt_basic_2',
    round: 2,
    roundTitle: 'Round 2 — Kotlin Basics & JVM Interop ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are the main features of Kotlin?',
    expectedKeypoints: [
      'Null Safety: Eliminates NullPointerException at compile-time',
      'Conciseness: Drastically reduces boilerplate (data classes, type inference)',
      'Interoperability: 100% bidirectional interoperability with existing Java code and libraries',
      'Coroutines: Lightweight, structured asynchronous concurrency',
      'Functional & OOP support: First-class functions, lambdas, immutability, and class hierarchies',
      'Smart casts and extension functions',
    ],
    modelAnswer:
      "The primary features of Kotlin include:\n1. Null Safety: The type system distinguishes between nullable (`String?`) and non-nullable (`String`) references at compile time, eliminating NullPointerExceptions.\n2. Concise Syntax: Data classes automatically generate getters, setters, equals, hashCode, and toString; semicolons are optional; boilerplate is reduced by ~40% compared to Java.\n3. 100% Java Interoperability: Existing Java libraries, frameworks, and classes can be called directly without wrappers.\n4. Coroutines: Built-in support for non-blocking asynchronous programming without callback hell.\n5. Extension Functions: Ability to extend existing classes with new methods without inheritance.\n6. Functional & Object-Oriented: Blends object-oriented principles with functional programming constructs like lambdas, higher-order functions, and immutability.",
  },
  {
    id: 'kt_basic_3',
    round: 2,
    roundTitle: 'Round 2 — Kotlin Basics & JVM Interop ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Why is Kotlin used for Android development?',
    expectedKeypoints: [
      'Google endorsed Kotlin as the official "Kotlin-first" Android language in Google I/O 2019',
      'Elimination of NullPointerExceptions (the #1 cause of Android crashes)',
      'Jetpack Compose and Android Jetpack libraries are engineered Kotlin-first',
      'Coroutines simplify background tasks, networking, and UI thread safety',
      'Concise syntax accelerates developer productivity and speeds up time-to-market',
    ],
    modelAnswer:
      "Kotlin is the standard for Android development because it addresses the historic pain points of Java on Android:\n1. Google 'Kotlin-First' Commitment: All new Android APIs, documentation, and the modern UI toolkit (Jetpack Compose) are developed specifically with Kotlin in mind.\n2. NullPointerExceptions: In Java, NPEs were historically responsible for the majority of Google Play Store crashes. Kotlin catches null issues at compile time.\n3. Coroutines: Android apps must never block the Main (UI) thread. Coroutines make complex asynchronous networking and database tasks as simple as sequential synchronous code.\n4. Developer Velocity: Codebases written in Kotlin are typically 30-40% smaller, easier to read, and faster to test than their Java counterparts.",
  },
  {
    id: 'kt_basic_4',
    round: 2,
    roundTitle: 'Round 2 — Kotlin Basics & JVM Interop ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are the advantages of Kotlin?',
    expectedKeypoints: [
      'Safe from null pointer errors',
      'Drastically less boilerplate code',
      'Zero performance overhead compared to Java (runs on same JVM bytecode)',
      'Easy migration: gradual adoption alongside existing Java codebases',
      'Multiplatform capabilities (sharing business logic across Android, iOS, Web, and Desktop)',
    ],
    modelAnswer:
      "Key advantages of Kotlin include:\n- High Safety: Compile-time null checks and smart casting prevent crashes.\n- Low Boilerplate: No need for manual getters/setters, builders, or verbose anonymous listeners.\n- Equal Performance: Kotlin compiles to identical bytecode to Java and runs on the JVM with equivalent speed.\n- Frictionless Adoption: Java and Kotlin can coexist in the exact same project and seamlessly call each other.\n- Modern Language Idioms: Lambdas, sealed classes, pattern matching with `when`, and operator overloading.",
  },
  {
    id: 'kt_basic_5',
    round: 2,
    roundTitle: 'Round 2 — Kotlin Basics & JVM Interop ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between Kotlin and Java.',
    expectedKeypoints: [
      'Null Safety: Built into Kotlin type system; Java relies on @Nullable annotations which do not prevent NPE at compile time',
      'Boilerplate: Kotlin uses data classes, type inference, properties; Java requires explicit getters/setters/constructors',
      'Concurrency: Kotlin uses lightweight Coroutines; Java uses OS threads and CompletableFuture / Loom Virtual Threads',
      'Checked Exceptions: Kotlin does NOT have checked exceptions; Java enforces checked exceptions',
      'Extension Functions: Native in Kotlin; absent in Java (requires static utility classes)',
      'Smart Casts: Automatic in Kotlin; manual casting required in Java',
    ],
    modelAnswer:
      "Key differences between Kotlin and Java:\n1. Null Safety: Kotlin distinguishes nullable (`T?`) and non-nullable (`T`) types at compile time. Java allows any reference to be null, causing runtime `NullPointerException`s.\n2. Conciseness: Kotlin provides `data class`, type inference, and properties. A single line in Kotlin replaces 50+ lines of Java boilerplate.\n3. Checked Exceptions: Java forces developers to catch or declare checked exceptions (`IOException`, `SQLException`), often leading to empty catch blocks. Kotlin does not enforce checked exceptions.\n4. Extension Functions: Kotlin lets developers add methods to third-party or framework classes without subclassing. Java requires external static utility classes.\n5. Coroutines vs Threads: Kotlin provides coroutines for lightweight, structured concurrency. Java traditionally relies on heavier operating system threads.\n6. Smart Casts: In Kotlin, once an `is` check passes, the compiler automatically casts the variable; Java requires manual casting.",
  },
  {
    id: 'kt_basic_6',
    round: 2,
    roundTitle: 'Round 2 — Kotlin Basics & JVM Interop ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Is Kotlin fully interoperable with Java?',
    expectedKeypoints: [
      'Yes, 100% bidirectional interoperability',
      'Kotlin code can call Java classes, methods, and collections directly',
      'Java code can call Kotlin functions, properties, and companion objects using annotations like @JvmStatic, @JvmField, and @JvmOverloads',
    ],
    modelAnswer:
      "Yes, Kotlin is 100% bidirectionally interoperable with Java. You can call existing Java code from Kotlin seamlessly without any special configuration. Conversely, Java code can consume Kotlin classes and functions directly. Kotlin provides annotations like `@JvmStatic` (to expose companion object methods as static Java methods), `@JvmField` (to expose properties as public fields), and `@JvmOverloads` (to generate multiple overloaded methods in Java for Kotlin functions with default arguments).",
  },
  {
    id: 'kt_basic_7',
    round: 2,
    roundTitle: 'Round 2 — Kotlin Basics & JVM Interop ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is Kotlin/JVM?',
    expectedKeypoints: [
      'The flavor and compiler target of Kotlin that compiles Kotlin source code into standard Java bytecode (.class files)',
      'Executes on any standard Java Virtual Machine (JVM 8, 11, 17, 21+)',
      'Leverages the entire Java standard library and runtime ecosystem',
    ],
    modelAnswer:
      "Kotlin/JVM is the original and most widely used target of the Kotlin compiler. It compiles `.kt` Kotlin source files into standard Java bytecode (`.class` files) that run on any standard JVM (like HotSpot or OpenJDK). This means Kotlin/JVM can run anywhere Java runs—backend servers, cloud containers, desktop apps, and Android devices—and has instant access to thousands of enterprise Java libraries like Spring, Hibernate, and Jackson.",
  },
  {
    id: 'kt_basic_8',
    round: 2,
    roundTitle: 'Round 2 — Kotlin Basics & JVM Interop ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is Kotlin Multiplatform (KMP)?',
    expectedKeypoints: [
      'JetBrains technology allowing developers to share core business logic across platforms',
      'Targets Android, iOS, Desktop (JVM), Web (Wasm/JS), and backend servers',
      'Uses commonMain for shared logic and expect/actual declarations for platform-specific implementations',
      'Unlike Flutter or React Native, KMP does not force a shared UI layer (though Compose Multiplatform is available)',
    ],
    modelAnswer:
      "Kotlin Multiplatform (KMP) is an open-source technology developed by JetBrains that allows developers to write shared business logic once in Kotlin and run it across Android, iOS, Desktop, Web (WebAssembly), and backend servers. Unlike Flutter or React Native which abstract the entire platform including the UI, KMP focuses on sharing core logic—networking, data caching, persistence, and business rules—while giving developers the freedom to build native platform UIs (e.g. Swift/SwiftUI on iOS and Jetpack Compose on Android). Platform-specific capabilities are interfaced using the `expect` and `actual` keywords.",
  },
  {
    id: 'kt_basic_9',
    round: 2,
    roundTitle: 'Round 2 — Kotlin Basics & JVM Interop ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a Kotlin file extension?',
    expectedKeypoints: [
      '.kt is the standard file extension for Kotlin source files',
      '.kts is used for Kotlin Script files (used in Gradle Kotlin DSL build scripts)',
    ],
    modelAnswer:
      "The standard file extension for Kotlin source code files is `.kt`. In addition, `.kts` is used for Kotlin Script files, which are executed sequentially as scripts and are heavily used in modern Android and JVM projects for Gradle build scripts (`build.gradle.kts`).",
  },
  {
    id: 'kt_basic_10',
    round: 2,
    roundTitle: 'Round 2 — Kotlin Basics & JVM Interop ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is the main() function in Kotlin?',
    expectedKeypoints: [
      'The entry point of every standalone Kotlin application',
      'Can be declared as a top-level function outside any class: fun main() { ... }',
      'Command-line arguments can optionally be accepted: fun main(args: Array<String>)',
    ],
    modelAnswer:
      "The `main()` function is the entry point of a Kotlin application. Unlike Java, where `main` must reside inside a class as a `public static void main(String[] args)`, in Kotlin it can be defined as a clean top-level function outside of any class:\n```kotlin\nfun main() {\n    println(\"Hello, Kotlin!\")\n}\n```\nSince Kotlin 1.3, parameterizing it with `args: Array<String>` is optional unless your application explicitly processes command-line arguments.",
  },

  // ==========================================
  // ROUND 3: Variables, Data Types & Null Safety (10 Questions)
  // ==========================================
  {
    id: 'kt_var_1',
    round: 3,
    roundTitle: 'Round 3 — Variables, Data Types & Null Safety ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Difference between val and var.',
    expectedKeypoints: [
      'val defines a read-only (immutable) variable binding; cannot be reassigned once initialized',
      'var defines a mutable variable that can be reassigned multiple times',
      'val is preferred by default for functional purity and thread safety',
    ],
    modelAnswer:
      "- `val` (Value): Declares a read-only variable reference. Once assigned, it cannot be reassigned. It is equivalent to a `final` variable in Java. Note that while the reference itself cannot change, if it points to a mutable object (like a `MutableList`), the internal contents of that object can still be modified.\n- `var` (Variable): Declares a mutable variable that can be reassigned to a new value of the same type at any time.\nIdiomatic Kotlin favors `val` by default to prevent unintentional side effects and ensure thread safety.",
  },
  {
    id: 'kt_var_2',
    round: 3,
    roundTitle: 'Round 3 — Variables, Data Types & Null Safety ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are the basic data types in Kotlin?',
    expectedKeypoints: [
      'Numbers: Byte, Short, Int, Long, Float, Double',
      'Booleans: Boolean (true or false)',
      'Characters: Char (single 16-bit Unicode character)',
      'Strings: String (immutable sequence of characters with string templates $)',
      'Arrays: Array<T>',
      'In Kotlin, everything is an object (no primitive keywords like in Java; compiler optimizes to primitives at bytecode level)',
    ],
    modelAnswer:
      "Kotlin does not expose raw primitive keywords (like `int` or `boolean` in Java); everything is an object with methods and properties:\n1. Integers: `Byte` (8-bit), `Short` (16-bit), `Int` (32-bit, default), `Long` (64-bit).\n2. Floating Points: `Float` (32-bit), `Double` (64-bit, default).\n3. Booleans: `Boolean` (`true` or `false`).\n4. Characters: `Char` (e.g. `'A'`; numbers cannot be directly assigned to char without conversion).\n5. Strings: `String` (supports string interpolation: `\"Hello, $name\"`).\nAt compile time, the Kotlin compiler automatically optimizes these into low-level Java primitives (e.g., `Int` compiles to primitive `int`) for maximum runtime performance.",
  },
  {
    id: 'kt_var_3',
    round: 3,
    roundTitle: 'Round 3 — Variables, Data Types & Null Safety ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is type inference in Kotlin?',
    expectedKeypoints: [
      'The compiler automatically determines the data type of a variable from its initializer expression',
      'Explicit type annotations are optional in most cases: val age = 25 infers Int',
      'Kotlin is 100% statically typed; types are resolved at compile time, not runtime',
    ],
    modelAnswer:
      "Type inference is the compiler's capability to deduce the type of a variable or expression without requiring the developer to provide an explicit type annotation. For example:\n```kotlin\nval count = 42       // Inferred as Int\nval pi = 3.14        // Inferred as Double\nval message = \"Hi\"   // Inferred as String\n```\nKotlin is strictly statically typed: once inferred, the variable's type is fixed and cannot hold values of a different type.",
  },
  {
    id: 'kt_var_4',
    round: 3,
    roundTitle: 'Round 3 — Variables, Data Types & Null Safety ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is type casting in Kotlin (as and as?)?',
    expectedKeypoints: [
      'Explicit conversion between types',
      'Unsafe cast operator as: throws ClassCastException if the cast fails',
      'Safe cast operator as?: returns null instead of throwing an exception if the cast fails',
    ],
    modelAnswer:
      "Type casting converts a reference from one type to another:\n1. Unsafe Cast (`as`): Throws a `ClassCastException` if the object is not an instance of the target type:\n```kotlin\nval x: Any = \"Kotlin\"\nval str: String = x as String // Succeeds\nval num: Int = x as Int       // Throws ClassCastException!\n```\n2. Safe Cast (`as?`): Returns `null` instead of crashing if the cast fails:\n```kotlin\nval safeNum: Int? = x as? Int // safeNum is null, no crash!\n```",
  },
  {
    id: 'kt_var_5',
    round: 3,
    roundTitle: 'Round 3 — Variables, Data Types & Null Safety ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is the difference between == and === in Kotlin?',
    expectedKeypoints: [
      '== checks structural equality (translates to .equals() in Java, null-safe)',
      '=== checks referential equality (checks whether two references point to the exact same memory instance)',
    ],
    modelAnswer:
      "In Kotlin:\n- `==` checks Structural Equality. It compares the contents of two objects by calling their `.equals()` method under the hood, with automatic null checks. If both are null, it evaluates to true.\n- `===` checks Referential Equality. It evaluates whether both references point to the exact same physical instance in memory (identical object identity).\n```kotlin\nval a = Integer(100)\nval b = Integer(100)\nprintln(a == b)  // true (same content)\nprintln(a === b) // false (different memory instances)\n```",
  },
  {
    id: 'kt_var_6',
    round: 3,
    roundTitle: 'Round 3 — Variables, Data Types & Null Safety ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a nullable type in Kotlin?',
    expectedKeypoints: [
      'Types in Kotlin are non-nullable by default: String cannot hold null',
      'A nullable type is denoted by appending a question mark: String?',
      'Compiler enforces that nullable variables cannot be accessed directly without safe navigation or null verification',
    ],
    modelAnswer:
      "In Kotlin, all types are non-nullable by default. Attempting to assign `null` to a non-nullable variable produces a compile-time error:\n```kotlin\nvar a: String = \"Hello\"\n// a = null // ❌ Compile error: Null can not be a value of a non-null type String\n```\nTo declare a variable that CAN hold null, you append `?` to the type name: `var b: String? = \"Hello\"; b = null;`. The compiler will then disallow any direct method calls on `b` unless you handle the possible `null` case using safe call `?.`, the Elvis operator `?:`, or smart casting.",
  },
  {
    id: 'kt_var_7',
    round: 3,
    roundTitle: 'Round 3 — Variables, Data Types & Null Safety ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is the safe-call operator ?.',
    expectedKeypoints: [
      'Operator allowing safe access to properties or methods on a nullable reference: object?.property',
      'If the object is not null, it executes the call and returns the result',
      'If the object is null, it skips the call and returns null without throwing NullPointerException',
    ],
    modelAnswer:
      "The safe-call operator `?.` executes an operation only if the target reference is NOT null. If the reference is null, the expression short-circuits and simply evaluates to `null` without throwing a `NullPointerException`:\n```kotlin\nval name: String? = null\nval len: Int? = name?.length // len is null; no crash!\n```\nSafe calls can also be chained: `user?.address?.city?.uppercase()`.",
  },
  {
    id: 'kt_var_8',
    round: 3,
    roundTitle: 'Round 3 — Variables, Data Types & Null Safety ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is the Elvis operator ?:',
    expectedKeypoints: [
      'Null-coalescing operator: expression ?: fallbackValue',
      'If the expression on the left is not null, it returns it; otherwise, it returns the expression on the right',
      'Can also be used with control flow like return or throw: val id = userId ?: throw IllegalArgumentException()',
    ],
    modelAnswer:
      "The Elvis operator `?:` provides a default fallback value when a nullable expression evaluates to `null`:\n```kotlin\nval input: String? = null\nval length: Int = input?.length ?: 0 // returns 0 because input is null\n```\nIt can also be used with control flow statements on the right side, such as early returns:\n```kotlin\nval token = response?.token ?: return\n```",
  },
  {
    id: 'kt_var_9',
    round: 3,
    roundTitle: 'Round 3 — Variables, Data Types & Null Safety ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is the not-null assertion operator !!?',
    expectedKeypoints: [
      'Converts any nullable value to its non-nullable type (e.g. String? -> String)',
      'Tells the compiler: I guarantee this value is not null',
      'Throws NullPointerException immediately if the value is null at runtime',
      'Should be used sparingly or avoided in favor of safe calls and Elvis operator',
    ],
    modelAnswer:
      "The not-null assertion operator `!!` forcefully converts a nullable reference into a non-nullable reference. It explicitly tells the compiler: 'I promise this value is not null; if I am wrong, crash the program with a `NullPointerException`':\n```kotlin\nval name: String? = null\nval len = name!!.length // 💥 Throws NullPointerException at runtime\n```\nIn production code, `!!` is considered a code smell and should be avoided in favor of safe calls `?.`, the Elvis operator `?:`, or `let` blocks.",
  },
  {
    id: 'kt_var_10',
    round: 3,
    roundTitle: 'Round 3 — Variables, Data Types & Null Safety ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'How does Kotlin handle null safety?',
    expectedKeypoints: [
      'Type system separates nullable (T?) and non-nullable (T) types at compile time',
      'Safe call operator (?.) prevents dereference crashes',
      'Elvis operator (?:) provides default fallbacks',
      'Smart casting automatically casts nullable types to non-nullable after an if (x != null) check',
      'Safe cast (as?) and let {} scoping function',
    ],
    modelAnswer:
      "Kotlin handles null safety comprehensively at the compiler level through several cooperating features:\n1. Non-nullable vs Nullable Types: Types are non-nullable by default (`String`), and nullable variants require explicit declaration (`String?`).\n2. Compile-Time Verification: You cannot invoke methods on a nullable reference directly; rustc/kotlinc will refuse to compile.\n3. Safe Calls (`?.`): Safely evaluates property or method calls, returning `null` if the receiver is null.\n4. Elvis Operator (`?:`): Provides a clean fallback value or early return if a reference is null.\n5. Smart Casts: When you check `if (x != null)`, the compiler automatically treats `x` as non-nullable inside the `if` block.\n6. Scope Functions: `value?.let { ... }` ensures the enclosed code block only runs with a guaranteed non-null value.",
  },

  // ==========================================
  // ROUND 4: Functions & Lambdas (10 Questions)
  // ==========================================
  {
    id: 'kt_func_1',
    round: 4,
    roundTitle: 'Round 4 — Functions & Lambdas',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a function in Kotlin?',
    expectedKeypoints: [
      'Declared using the fun keyword: fun add(a: Int, b: Int): Int { return a + b }',
      'Functions are first-class citizens in Kotlin: can be stored in variables, passed as arguments, returned from other functions',
      'Can be top-level, member functions, or local functions defined inside another function',
      'Single-expression syntax: fun add(a: Int, b: Int) = a + b',
    ],
    modelAnswer:
      "In Kotlin, functions are declared using the `fun` keyword:\n```kotlin\nfun multiply(a: Int, b: Int): Int {\n    return a * b\n}\n\n// Or concise single-expression syntax:\nfun multiply(a: Int, b: Int) = a * b\n```\nFunctions in Kotlin are first-class citizens: they can exist at the top level without being wrapped in a class, be passed as parameters, assigned to variables, or returned from other functions.",
  },
  {
    id: 'kt_func_2',
    round: 4,
    roundTitle: 'Round 4 — Functions & Lambdas',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are function parameters?',
    expectedKeypoints: [
      'Values passed into a function defined in parentheses: (name: Type)',
      'In Kotlin, function parameters are read-only (val) by default; they cannot be reassigned inside the function body',
    ],
    modelAnswer:
      "Function parameters specify the inputs a function accepts. In Kotlin, parameters are defined using Pascal notation (`name: Type`) and are strictly read-only (`val`). You cannot reassign a parameter inside the function body:\n```kotlin\nfun greet(name: String, count: Int) {\n    // name = \"New\" // ❌ Compile error: Val cannot be reassigned\n    repeat(count) { println(\"Hello, $name\") }\n}\n```",
  },
  {
    id: 'kt_func_3',
    round: 4,
    roundTitle: 'Round 4 — Functions & Lambdas',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are default arguments in Kotlin?',
    expectedKeypoints: [
      'Parameters that have a default value assigned in the function signature: fun greet(name: String = \"Guest\")',
      'Callers can omit arguments for parameters that have defaults',
      'Eliminates the need for multiple overloaded methods in Java',
    ],
    modelAnswer:
      "Default arguments allow function parameters to have pre-specified default values that are used if the caller does not provide an argument:\n```kotlin\nfun connect(host: String, port: Int = 8080, timeout: Int = 3000) {\n    println(\"Connecting to $host:$port with timeout $timeout\")\n}\n\nconnect(\"localhost\") // uses port=8080, timeout=3000\nconnect(\"example.com\", 443) // uses timeout=3000\n```\nThis feature completely eliminates the need for creating cascading overloaded methods in Java.",
  },
  {
    id: 'kt_func_4',
    round: 4,
    roundTitle: 'Round 4 — Functions & Lambdas',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are named arguments in Kotlin?',
    expectedKeypoints: [
      'Allows specifying the parameter name when calling a function: connect(host = \"api.com\", timeout = 5000)',
      'Permits passing arguments in any arbitrary order',
      'Significantly improves readability for functions with many parameters or boolean flags',
    ],
    modelAnswer:
      "Named arguments allow callers to explicitly specify parameter names when invoking a function:\n```kotlin\nfun createUser(name: String, age: Int, isAdmin: Boolean = false) { /* ... */ }\n\ncreateUser(age = 28, name = \"Alice\", isAdmin = true)\n```\nThis eliminates ambiguity—especially with boolean flags or multiple parameters of the same type—and lets you skip parameters with default values while setting later ones.",
  },
  {
    id: 'kt_func_5',
    round: 4,
    roundTitle: 'Round 4 — Functions & Lambdas',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are higher-order functions?',
    expectedKeypoints: [
      'A function that takes another function as a parameter, returns a function, or both',
      'Parameter syntax: operation: (Int, Int) -> Int',
      'Core foundation of functional APIs like map, filter, and forEach',
    ],
    modelAnswer:
      "A higher-order function is a function that either takes one or more functions as arguments, or returns a function:\n```kotlin\nfun calculate(a: Int, b: Int, operation: (Int, Int) -> Int): Int {\n    return operation(a, b)\n}\n\nval sum = calculate(5, 3) { x, y -> x + y } // 8\nval product = calculate(5, 3) { x, y -> x * y } // 15\n```\nStandard library functions like `map`, `filter`, and `fold` are all higher-order functions.",
  },
  {
    id: 'kt_func_6',
    round: 4,
    roundTitle: 'Round 4 — Functions & Lambdas',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are lambda expressions in Kotlin?',
    expectedKeypoints: [
      'Anonymous functions enclosed in curly braces: { a: Int, b: Int -> a + b }',
      'If the lambda has only one parameter, it can be referred to implicitly using the it keyword',
      'Trailing lambda convention: if the last parameter of a function is a lambda, it can be placed outside the parentheses',
    ],
    modelAnswer:
      "A lambda expression is an anonymous function literal that can be treated as a value:\n```kotlin\nval square = { x: Int -> x * x }\nprintln(square(5)) // 25\n```\nTwo important Kotlin conventions:\n1. The `it` shorthand: If a lambda has only one parameter, you can omit its name and refer to it as `it`: `listOf(1, 2, 3).map { it * 2 }`.\n2. Trailing Lambda: If a function's final parameter is a lambda, you can place it outside the parentheses: `view.setOnClickListener { /* click code */ }`.",
  },
  {
    id: 'kt_func_7',
    round: 4,
    roundTitle: 'Round 4 — Functions & Lambdas',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'What is an inline function in Kotlin?',
    expectedKeypoints: [
      'Declared with the inline keyword before fun',
      'Instructs the compiler to copy the function body and its lambda arguments directly to the call site at compile time',
      'Eliminates runtime object allocation overhead for function objects and closures',
      'Enables non-local returns (returning from the calling function from inside the lambda)',
    ],
    modelAnswer:
      "In Kotlin, using higher-order functions causes the JVM to allocate a new `Function` object and closure wrapper in memory for each lambda execution. Marking a higher-order function with the `inline` keyword instructs the compiler to inline both the function code and the lambda body directly into the call site at bytecode level:\n```kotlin\ninline fun executeTimer(action: () -> Unit) {\n    val start = System.currentTimeMillis()\n    action()\n    println(\"Elapsed: ${System.currentTimeMillis() - start}ms\")\n}\n```\nBenefits: Zero memory allocation overhead, and it allows non-local returns (`return` statements inside the lambda can exit the outer enclosing function).",
  },
  {
    id: 'kt_func_8',
    round: 4,
    roundTitle: 'Round 4 — Functions & Lambdas',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is an extension function in Kotlin?',
    expectedKeypoints: [
      'Adds new functions to an existing class without modifying its source code or inheriting from it',
      'Syntax: fun ReceiverType.functionName()',
      'Inside the function, this refers to the receiver object instance',
      'Resolved statically at compile time',
    ],
    modelAnswer:
      "An extension function allows you to extend a class with new functionality without having to inherit from it or modify its source code:\n```kotlin\nfun String.isPalindrome(): Boolean {\n    return this == this.reversed()\n}\n\nprintln(\"radar\".isPalindrome()) // true\n```\nUnder the hood, extension functions compile down to static utility methods where the receiver object (`String`) is passed as the first parameter. They are resolved statically at compile time.",
  },
  {
    id: 'kt_func_9',
    round: 4,
    roundTitle: 'Round 4 — Functions & Lambdas',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is an infix function in Kotlin?',
    expectedKeypoints: [
      'Marked with the infix keyword',
      'Allows calling the function without parentheses or dot notation: a function b',
      'Must be a member function or extension function with exactly ONE parameter',
    ],
    modelAnswer:
      "An `infix` function allows you to call a method using infix notation (omitting the dot and parentheses):\n```kotlin\ninfix fun Int.times(str: String): String = str.repeat(this)\n\nval result = 3 times \"Ha\" // Evaluates to \"HaHaHa\"\n```\nRequirements for an infix function:\n1. Must be a member function or extension function.\n2. Must have exactly one parameter.\n3. The parameter cannot accept variable arguments (`vararg`) or have a default value.\nA classic example from the standard library is the `to` operator used in map pairs: `mapOf(1 to \"One\", 2 to \"Two\")`.",
  },
  {
    id: 'kt_func_10',
    round: 4,
    roundTitle: 'Round 4 — Functions & Lambdas',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a recursive function and what is tailrec in Kotlin?',
    expectedKeypoints: [
      'A recursive function is a function that calls itself to solve smaller subproblems',
      'tailrec keyword instructs the compiler to optimize tail-recursive functions into fast iterative loops',
      'Prevents StackOverflowError on deep recursion calls',
    ],
    modelAnswer:
      "A recursive function is a function that calls itself until reaching a base condition. Kotlin provides the `tailrec` modifier for tail-recursive functions (where the recursive call is the very last operation executed):\n```kotlin\ntailrec fun factorial(n: Long, accumulator: Long = 1): Long {\n    return if (n <= 1) accumulator else factorial(n - 1, n * accumulator)\n}\n```\nWhen marked with `tailrec`, the Kotlin compiler optimizes the recursion into an efficient iterative loop in the bytecode, eliminating stack frames and completely preventing `StackOverflowError`.",
  },

  // ==========================================
  // ROUND 5: OOP & Type Hierarchy (19 Questions)
  // ==========================================
  {
    id: 'kt_oop_1',
    round: 5,
    roundTitle: 'Round 5 — OOP & Type Hierarchy 🔥 Very Important',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is OOP?',
    expectedKeypoints: [
      'Object-Oriented Programming: paradigm organized around data (attributes) and behavior (methods)',
      'Four core pillars: Encapsulation, Abstraction, Inheritance, and Polymorphism',
      'Kotlin is a modern multi-paradigm language that fully supports OOP alongside Functional Programming',
    ],
    modelAnswer:
      "Object-Oriented Programming (OOP) is a programming paradigm centered on the concept of 'objects' that bundle data (properties/state) and code (functions/behavior). OOP models real-world systems through four foundational principles: Encapsulation (data hiding), Abstraction (hiding implementation complexity), Inheritance (code reuse and hierarchies), and Polymorphism (uniform interfaces for different underlying forms). Kotlin seamlessly blends full OOP capabilities with functional programming.",
  },
  {
    id: 'kt_oop_2',
    round: 5,
    roundTitle: 'Round 5 — OOP & Type Hierarchy 🔥 Very Important',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a class and what is an object?',
    expectedKeypoints: [
      'Class: A blueprint or template defining the properties and behaviors of an entity',
      'Object: A concrete runtime instance of a class that holds specific state',
      'Instantiated in Kotlin without the new keyword: val car = Car()',
    ],
    modelAnswer:
      "- A Class is a user-defined blueprint or template that defines properties and methods common to all instances:\n```kotlin\nclass Car(val brand: String, var speed: Int) {\n    fun accelerate() { speed += 10 }\n}\n```\n- An Object is a physical runtime instance of a class occupying memory with concrete state. In Kotlin, objects are instantiated directly without the `new` keyword: `val myCar = Car(\"Tesla\", 0)`.",
  },
  {
    id: 'kt_oop_3',
    round: 5,
    roundTitle: 'Round 5 — OOP & Type Hierarchy 🔥 Very Important',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a constructor in Kotlin?',
    expectedKeypoints: [
      'Special member used to initialize instances of a class',
      'Kotlin distinguishes between Primary Constructors (declared in class header) and Secondary Constructors (declared with constructor keyword)',
    ],
    modelAnswer:
      "A constructor is a special function used to initialize new object instances of a class. Kotlin supports two forms of constructors:\n1. Primary Constructor: Part of the class header, declared directly after the class name.\n2. Secondary Constructors: Declared inside the class body using the `constructor` keyword when multiple ways of initialization are needed.",
  },
  {
    id: 'kt_oop_4',
    round: 5,
    roundTitle: 'Round 5 — OOP & Type Hierarchy 🔥 Very Important',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a primary constructor and what is init block?',
    expectedKeypoints: [
      'Primary constructor is declared directly in the class header: class Person(val name: String, var age: Int)',
      'val/var in primary constructor automatically generates fields, getters, and setters',
      'The init block runs during object instantiation for initialization code that cannot be placed in the header',
    ],
    modelAnswer:
      "The primary constructor is declared right in the class header:\n```kotlin\nclass Person(val name: String, var age: Int) {\n    init {\n        require(age >= 0) { \"Age cannot be negative!\" }\n        println(\"Person $name initialized\")\n    }\n}\n```\nPlacing `val` or `var` directly in the constructor parameters automatically creates member properties and their getters/setters. The `init` block is executed immediately when the primary constructor runs, serving as the constructor's execution body.",
  },
  {
    id: 'kt_oop_5',
    round: 5,
    roundTitle: 'Round 5 — OOP & Type Hierarchy 🔥 Very Important',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a secondary constructor in Kotlin?',
    expectedKeypoints: [
      'Declared inside the class body using the constructor keyword',
      'Must delegate to the primary constructor using this(...) if a primary constructor exists',
      'Used for backwards compatibility or alternative initializations',
    ],
    modelAnswer:
      "A secondary constructor is an additional constructor declared in the class body using `constructor`. If the class has a primary constructor, every secondary constructor MUST delegate to it directly or indirectly using `this()`:\n```kotlin\nclass Rectangle(val width: Int, val height: Int) {\n    // Secondary constructor for creating a square\n    constructor(side: Int) : this(side, side) {\n        println(\"Square created with side $side\")\n    }\n}\n```",
  },
  {
    id: 'kt_oop_6',
    round: 5,
    roundTitle: 'Round 5 — OOP & Type Hierarchy 🔥 Very Important',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is inheritance in Kotlin and why is open needed?',
    expectedKeypoints: [
      'Inheritance allows a child class to inherit properties and methods from a parent class',
      'All classes and methods in Kotlin are final by default (cannot be inherited)',
      'The open keyword must be added to a class or method to allow inheritance or overriding',
      'All Kotlin classes inherit from Any by default',
    ],
    modelAnswer:
      "Inheritance allows a subclass to inherit state and behavior from a superclass using the colon `:` syntax:\n```kotlin\nopen class Animal(val name: String) {\n    open fun sound() = println(\"Some generic sound\")\n}\n\nclass Dog(name: String) : Animal(name) {\n    override fun sound() = println(\"Woof!\")\n}\n```\nCrucially, in Kotlin, classes and methods are `final` by default to prevent the fragile base-class problem. To allow a class to be subclassed or a method to be overridden, you must explicitly mark it with the `open` keyword.",
  },
  {
    id: 'kt_oop_7',
    round: 5,
    roundTitle: 'Round 5 — OOP & Type Hierarchy 🔥 Very Important',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is polymorphism in Kotlin?',
    expectedKeypoints: [
      'Ability of different classes to respond to the same interface or method call in their own specific ways',
      'Static Polymorphism: Method overloading at compile time',
      'Dynamic Polymorphism: Method overriding at runtime via virtual table lookup',
    ],
    modelAnswer:
      "Polymorphism allows objects of different classes to be treated through a common supertype or interface:\n- Compile-time (Static) Polymorphism: Method overloading, where multiple functions share the same name but have different parameter signatures.\n- Runtime (Dynamic) Polymorphism: Method overriding, where a subclass provides its own specific implementation of an open method defined in a superclass or interface (`override fun sound()`). When invoked on a supertype reference (`val a: Animal = Dog()`), the runtime dynamically invokes the subclass's version.",
  },
  {
    id: 'kt_oop_8',
    round: 5,
    roundTitle: 'Round 5 — OOP & Type Hierarchy 🔥 Very Important',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is encapsulation in Kotlin?',
    expectedKeypoints: [
      'Bundling data and methods into a single unit while restricting direct external access to internal state',
      'Achieved using visibility modifiers: public (default), private, protected, internal',
      'Kotlin properties encapsulate backing fields with auto-generated getters and setters',
    ],
    modelAnswer:
      "Encapsulation is the practice of hiding an object's internal state and requiring all interaction to occur through a well-defined public interface. In Kotlin:\n- Visibility Modifiers: `public` (default), `private` (accessible only within current class/file), `protected` (accessible in subclasses), and `internal` (accessible anywhere within the same Gradle module).\n- Property Accessors: Kotlin encapsulates fields by creating properties. When you define `var count: Int`, Kotlin generates private backing fields with public getters and setters automatically, which you can customize.",
  },
  {
    id: 'kt_oop_9',
    round: 5,
    roundTitle: 'Round 5 — OOP & Type Hierarchy 🔥 Very Important',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is abstraction in Kotlin?',
    expectedKeypoints: [
      'Hiding internal implementation details and exposing only essential features to the user',
      'Achieved in Kotlin through abstract classes and interfaces',
    ],
    modelAnswer:
      "Abstraction focuses on exposing WHAT an object does rather than HOW it does it. It hides implementation details behind clean boundaries. In Kotlin, abstraction is achieved via:\n1. Interfaces: Contract defining methods without concrete state.\n2. Abstract Classes: Incomplete base classes holding partial implementations and abstract method contracts that subclasses must fulfill.",
  },
  {
    id: 'kt_oop_10',
    round: 5,
    roundTitle: 'Round 5 — OOP & Type Hierarchy 🔥 Very Important',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is an abstract class in Kotlin?',
    expectedKeypoints: [
      'Class marked with the abstract keyword that cannot be instantiated directly',
      'Can contain abstract members (without body) and non-abstract members (with body)',
      'Can hold state (backing fields and instance variables)',
      'Inherited using colon :',
    ],
    modelAnswer:
      "An abstract class is a class marked with `abstract` that cannot be instantiated directly on its own. It serves as a base class designed for inheritance:\n```kotlin\nabstract class Vehicle(val name: String) {\n    abstract fun drive() // No body; must be implemented by subclass\n    fun describe() = println(\"Vehicle: $name\") // Concrete method\n}\n\nclass Car : Vehicle(\"Sedan\") {\n    override fun drive() = println(\"Car is driving on roads\")\n}\n```",
  },
  {
    id: 'kt_oop_11',
    round: 5,
    roundTitle: 'Round 5 — OOP & Type Hierarchy 🔥 Very Important',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is an interface in Kotlin?',
    expectedKeypoints: [
      'Contract defined with interface keyword',
      'Can contain abstract method declarations and default method implementations with bodies',
      'Can declare properties, but they cannot have backing fields (must be abstract or have custom getters)',
      'A class can implement multiple interfaces',
    ],
    modelAnswer:
      "An interface in Kotlin defines a behavioral contract that classes can implement. Unlike Java 7 and earlier, Kotlin interfaces can contain default method implementations with bodies:\n```kotlin\ninterface Clickable {\n    fun onClick()\n    fun onDoubleClick() = println(\"Double-clicked!\") // Default implementation\n}\n```\nInterfaces can also declare properties, but because interfaces are stateless, those properties cannot hold backing fields; they must either be abstract or provide custom getters.",
  },
  {
    id: 'kt_oop_12',
    round: 5,
    roundTitle: 'Round 5 — OOP & Type Hierarchy 🔥 Very Important',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between abstract class and interface.',
    expectedKeypoints: [
      'State: Abstract classes can store instance state with backing fields; interfaces cannot have backing fields',
      'Inheritance: A class can extend only ONE abstract class (single inheritance), but can implement MULTIPLE interfaces',
      'Constructors: Abstract classes have constructors; interfaces cannot have constructors',
    ],
    modelAnswer:
      "Key differences:\n1. Backing State: An abstract class can have instance properties with backing fields. An interface CANNOT have backing fields (its properties must be abstract or compute values dynamically via getters).\n2. Constructors: An abstract class can have constructors with parameters; an interface cannot have any constructors.\n3. Multiple Inheritance: A Kotlin class can inherit from only ONE abstract class (single class inheritance), but can implement ANY number of interfaces.\nUse an interface to define a polymorphic role or capability; use an abstract class when you need to share constructor logic and state across tightly related subclasses.",
  },
  {
    id: 'kt_oop_13',
    round: 5,
    roundTitle: 'Round 5 — OOP & Type Hierarchy 🔥 Very Important',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is method overriding and method overloading?',
    expectedKeypoints: [
      'Overriding: Subclass provides a specific implementation of an open method from superclass using override keyword',
      'Overloading: Multiple functions in the same scope having the same name but different parameter count or types',
    ],
    modelAnswer:
      "- Method Overriding: When a subclass changes or provides its own implementation of a method defined in its parent class or interface. In Kotlin, the superclass method must be marked `open`, and the subclass method must explicitly declare the `override` keyword.\n- Method Overloading: When multiple methods in the same class share the exact same name but have different parameter types, numbers of parameters, or parameter orders.",
  },
  {
    id: 'kt_oop_14',
    round: 5,
    roundTitle: 'Round 5 — OOP & Type Hierarchy 🔥 Very Important',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a data class in Kotlin?',
    expectedKeypoints: [
      'Class specifically designed to hold data: data class User(val id: Int, val name: String)',
      'Compiler automatically generates equals(), hashCode(), toString(), copy(), and componentN() functions',
      'Primary constructor must have at least one parameter marked with val or var',
      'Cannot be abstract, open, sealed, or inner',
    ],
    modelAnswer:
      "A `data class` is a concise class created primarily to hold data. The compiler automatically derives several utility methods from the properties declared in the primary constructor:\n```kotlin\ndata class User(val id: Int, val name: String, val email: String)\n```\nAutomatically generated:\n1. `equals()` and `hashCode()` for content comparison.\n2. `toString()` (e.g. `User(id=1, name=Alice, email=...)`).\n3. `copy()` for making copies with modified fields: `val user2 = user1.copy(name = \"Bob\")`.\n4. `component1()`, `component2()`... for destructuring: `val (id, name) = user`.\nThis removes over 50 lines of boilerplate compared to a standard Java POJO.",
  },
  {
    id: 'kt_oop_15',
    round: 5,
    roundTitle: 'Round 5 — OOP & Type Hierarchy 🔥 Very Important',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a sealed class in Kotlin?',
    expectedKeypoints: [
      'Represents restricted class hierarchies where all direct subclasses are known at compile time',
      'Declared with sealed class or sealed interface',
      'Used for Modeling state (e.g. Loading, Success, Error)',
      'Enables exhaustive when expressions without requiring an else branch',
    ],
    modelAnswer:
      "A `sealed class` represents a restricted, closed class hierarchy. All subclasses of a sealed class must be declared within the same package and compilation module, making the full set of subclasses known at compile time:\n```kotlin\nsealed class UiState {\n    object Loading : UiState()\n    data class Success(val data: List<String>) : UiState()\n    data class Error(val exception: Throwable) : UiState()\n}\n```\nBecause the compiler knows all possible subclasses, evaluating a sealed class with a `when` expression is completely exhaustive—no `else` branch is required:\n```kotlin\nwhen (state) {\n    is UiState.Loading -> showSpinner()\n    is UiState.Success -> showData(state.data)\n    is UiState.Error -> showError(state.exception)\n}\n```",
  },
  {
    id: 'kt_oop_16',
    round: 5,
    roundTitle: 'Round 5 — OOP & Type Hierarchy 🔥 Very Important',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is an object declaration in Kotlin (Singleton)?',
    expectedKeypoints: [
      'Defines a Singleton in a single declaration using the object keyword',
      'Thread-safe and lazily initialized on first access',
      'Cannot have constructors',
    ],
    modelAnswer:
      "The `object` keyword in Kotlin provides a first-class, thread-safe Singleton pattern in a single declaration:\n```kotlin\nobject DatabaseManager {\n    val url = \"jdbc:postgresql://localhost:5432/mydb\"\n    fun connect() = println(\"Connecting to $url\")\n}\n\n// Usage:\nDatabaseManager.connect()\n```\nKotlin's `object` declaration is lazily initialized when accessed for the first time and is completely thread-safe under the hood, replacing the verbose Double-Checked Locking singleton pattern in Java.",
  },
  {
    id: 'kt_oop_17',
    round: 5,
    roundTitle: 'Round 5 — OOP & Type Hierarchy 🔥 Very Important',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a companion object in Kotlin?',
    expectedKeypoints: [
      'An object tied to a class that functions like static members in Java: companion object { ... }',
      'Can be accessed using ClassName.member',
      'Can implement interfaces and hold factory methods (e.g. newInstance())',
      'Can be annotated with @JvmStatic for Java interoperability',
    ],
    modelAnswer:
      "Kotlin does not have a `static` keyword. Instead, classes use `companion object` to define members that belong to the class itself rather than instances of the class:\n```kotlin\nclass User private constructor(val name: String) {\n    companion object {\n        fun createGuest(): User = User(\"Guest\")\n    }\n}\n\nval guest = User.createGuest()\n```\nUnlike Java statics, a companion object is a real object instance at runtime: it can implement interfaces, hold state, and be assigned to variables.",
  },

  // ==========================================
  // ROUND 6: Collections & Sequences (10 Questions)
  // ==========================================
  {
    id: 'kt_coll_1',
    round: 6,
    roundTitle: 'Round 6 — Collections & Sequences ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are collections in Kotlin?',
    expectedKeypoints: [
      'Data structures that group multiple elements together in stdlib: List, Set, and Map',
      'Strictly categorized into Read-Only (immutable views) and Mutable collections',
      'Rich functional transformation APIs (map, filter, reduce, groupBy)',
    ],
    modelAnswer:
      "Collections in Kotlin are standardized data structures that store groups of related items. The Kotlin standard library provides three core collection types: `List` (ordered collection with index access), `Set` (collection of unique elements), and `Map` (key-value pairs). Kotlin uniquely splits every collection type into two interfaces: a read-only interface (`List<T>`) and a mutable interface (`MutableList<T>`).",
  },
  {
    id: 'kt_coll_2',
    round: 6,
    roundTitle: 'Round 6 — Collections & Sequences ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Difference between List, Set, and Map.',
    expectedKeypoints: [
      'List: Ordered collection with duplicates allowed; zero-based indexed access (list[0])',
      'Set: Unordered collection of unique items; no duplicates allowed',
      'Map: Collection of key-value pairs; keys are unique; values can be duplicated',
    ],
    modelAnswer:
      "- `List`: An ordered collection where elements have fixed indices. Duplicates are allowed: `listOf(1, 2, 2, 3)`.\n- `Set`: A collection of unique elements with no duplicates. Adding an existing element is ignored: `setOf(\"A\", \"B\", \"A\")` contains only `\"A\"` and `\"B\"`.\n- `Map`: A collection of key-value pairs (`Map<K, V>`). Each key is unique and maps to exactly one value: `mapOf(1 to \"One\", 2 to \"Two\")`.",
  },
  {
    id: 'kt_coll_3',
    round: 6,
    roundTitle: 'Round 6 — Collections & Sequences ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Difference between mutable and immutable collections.',
    expectedKeypoints: [
      'Read-Only Collections (List, Set, Map): Created with listOf(), setOf(), mapOf(); only provide read access (get, size); no add, remove, or clear methods',
      'Mutable Collections (MutableList, MutableSet, MutableMap): Created with mutableListOf(), etc.; provide modifying methods (add, remove, clear, set)',
    ],
    modelAnswer:
      "Kotlin enforces clean collection access at compile time:\n- Read-Only (Immutable view): `List<T>`, `Set<T>`, `Map<K, V>`. These interfaces only expose read-only methods (`size`, `get()`, `contains()`). There are no mutating methods like `.add()` or `.remove()`.\n- Mutable: `MutableList<T>`, `MutableSet<T>`, `MutableMap<K, V>`. These extend the read-only interfaces and add write capabilities (`add()`, `remove()`, `clear()`).\n```kotlin\nval readOnly = listOf(1, 2, 3) // readOnly.add(4) ❌ Compile error\nval mutable = mutableListOf(1, 2, 3)\nmutable.add(4) // ✅ Allowed\n```",
  },
  {
    id: 'kt_coll_4',
    round: 6,
    roundTitle: 'Round 6 — Collections & Sequences ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between Array and List in Kotlin.',
    expectedKeypoints: [
      'Array: Fixed size, mapped to native Java arrays (T[]), sequential contiguous memory, mutable elements',
      'List: Resizable interface (implemented by ArrayList by default), separate Read-Only (List) vs Mutable (MutableList) types',
      'Arrays are invariant in Kotlin; List is covariant (List<out T>)',
    ],
    modelAnswer:
      "Key differences:\n1. Fixed Size vs Dynamic: An `Array<T>` has a fixed size defined at creation time that can never change. A `MutableList<T>` is dynamically resizable.\n2. Representation: `Array<T>` maps directly to a native Java array (e.g. `Integer[]` or primitive `int[]` via `IntArray`). `List<T>` is an interface implemented by Java's `ArrayList`.\n3. Variance: `Array<T>` is invariant (an `Array<String>` cannot be passed where `Array<Any>` is expected). `List<out T>` is covariant (a `List<String>` can be safely passed to a function expecting `List<Any>`).",
  },
  {
    id: 'kt_coll_5',
    round: 6,
    roundTitle: 'Round 6 — Collections & Sequences ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is MutableList in Kotlin?',
    expectedKeypoints: [
      'A generic ordered collection of elements that supports adding, removing, and updating elements',
      'Created with mutableListOf(elements...)',
      'Backed by java.util.ArrayList on the JVM',
    ],
    modelAnswer:
      "`MutableList<T>` is a resizable, ordered collection that provides write operations such as `add()`, `remove()`, `removeAt()`, and updating elements via index: `list[0] = newValue`. It is instantiated using `mutableListOf()`:\n```kotlin\nval numbers = mutableListOf(10, 20)\nnumbers.add(30)\nnumbers.remove(10)\nprintln(numbers) // [20, 30]\n```",
  },
  {
    id: 'kt_coll_6',
    round: 6,
    roundTitle: 'Round 6 — Collections & Sequences ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is HashMap in Kotlin?',
    expectedKeypoints: [
      'Hash-table based implementation of MutableMap storing key-value pairs',
      'Allows average O(1) time complexity for insertions and lookups',
      'Created with hashMapOf() or HashMap() constructor',
    ],
    modelAnswer:
      "`HashMap<K, V>` is a hash-table based collection that implements `MutableMap`. It stores pairs of keys and values, providing average O(1) performance for lookups, insertions, and deletions:\n```kotlin\nval capitals = hashMapOf(\"France\" to \"Paris\", \"Japan\" to \"Tokyo\")\ncapitals[\"Germany\"] = \"Berlin\"\nprintln(capitals[\"France\"]) // Paris\n```",
  },
  {
    id: 'kt_coll_7',
    round: 6,
    roundTitle: 'Round 6 — Collections & Sequences ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is HashSet in Kotlin?',
    expectedKeypoints: [
      'Hash-table based implementation of MutableSet storing unique elements',
      'Backed by java.util.HashSet on the JVM',
      'Provides O(1) average time complexity for contains(), add(), and remove()',
    ],
    modelAnswer:
      "`HashSet<T>` is an unordered collection of unique elements that uses hashing to prevent duplicates and provide average O(1) performance for element lookups and insertion:\n```kotlin\nval set = hashSetOf(1, 2, 3)\nset.add(2) // Returns false, duplicate rejected\nprintln(set.contains(3)) // true\n```",
  },
  {
    id: 'kt_coll_8',
    round: 6,
    roundTitle: 'Round 6 — Collections & Sequences ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are map(), filter(), and reduce() in Kotlin?',
    expectedKeypoints: [
      'map(): Transforms each element in a collection using a lambda, returning a new collection of results',
      'filter(): Selects elements that satisfy a predicate condition, returning a new filtered collection',
      'reduce(): Combines all elements into a single accumulated result starting from the first element',
    ],
    modelAnswer:
      "Core functional transformation functions in Kotlin:\n- `map()`: Transforms each element in the collection into a new value:\n```kotlin\nval numbers = listOf(1, 2, 3, 4)\nval doubled = numbers.map { it * 2 } // [2, 4, 6, 8]\n```\n- `filter()`: Returns a list containing only elements that match the given predicate:\n```kotlin\nval evens = numbers.filter { it % 2 == 0 } // [2, 4]\n```\n- `reduce()`: Accumulates values sequentially from left to right:\n```kotlin\nval sum = numbers.reduce { acc, next -> acc + next } // 10\n```",
  },
  {
    id: 'kt_coll_9',
    round: 6,
    roundTitle: 'Round 6 — Collections & Sequences ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is the forEach() function in Kotlin?',
    expectedKeypoints: [
      'Higher-order function that executes a given lambda on each element of a collection sequentially',
      'Functional alternative to traditional for loops',
      'forEachIndexed provides both index and element',
    ],
    modelAnswer:
      "`forEach()` is a higher-order function that iterates through every element in an iterable collection and performs an action:\n```kotlin\nval names = listOf(\"Alice\", \"Bob\", \"Charlie\")\nnames.forEach { println(\"Hello, $it\") }\n\n// With index:\nnames.forEachIndexed { index, name ->\n    println(\"$index: $name\")\n}\n```",
  },
  {
    id: 'kt_coll_10',
    round: 6,
    roundTitle: 'Round 6 — Collections & Sequences ⭐',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'What are Sequences in Kotlin and how do they differ from Collections?',
    expectedKeypoints: [
      'Sequences evaluate transformations lazily (one element at a time through all chain steps)',
      'Collections evaluate transformations eagerly (creates an intermediate list at every step in the chain)',
      'Sequences are created using asSequence() or generateSequence()',
      'Ideal for large datasets or infinite streams to avoid massive intermediate memory allocations',
    ],
    modelAnswer:
      "The key difference between Collections and Sequences is Eager vs. Lazy evaluation:\n- Collections (`Iterable`): Operations are EAGER. When chaining `list.map { ... }.filter { ... }`, Kotlin immediately creates a full intermediate list for `map`, then another list for `filter`. For large datasets, this wastes memory.\n- Sequences (`Sequence`): Operations are LAZY. Processing happens element-by-element across the entire pipeline. If you have 1,000,000 items and take the first 5 (`.asSequence().filter { ... }.take(5).toList()`), it stops evaluation after finding the first 5 elements instead of processing all 1,000,000 items.",
  },

  // ==========================================
  // ROUND 7: Coroutines & Asynchronous Programming (13 Questions)
  // ==========================================
  {
    id: 'kt_coro_1',
    round: 7,
    roundTitle: 'Round 7 — Coroutines & Asynchronous Programming 🔥 Extremely Important',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are Kotlin Coroutines?',
    expectedKeypoints: [
      'Lightweight concurrency framework for writing asynchronous, non-blocking code sequentially',
      'Coroutines can be suspended and resumed without blocking the underlying OS thread',
      'Provided by kotlinx.coroutines library',
      'Replaces callbacks, RxJava, and AsyncTask with structured concurrency',
    ],
    modelAnswer:
      "Kotlin Coroutines are a rich concurrency framework that enables developers to write asynchronous, non-blocking code in a clean, sequential style. Often called 'lightweight threads', coroutines run on top of actual OS threads. When a coroutine needs to wait (for network I/O, database fetch, or delay), it suspends execution and yields its thread to do other work, resuming later when the result is ready without blocking the thread.",
  },
  {
    id: 'kt_coro_2',
    round: 7,
    roundTitle: 'Round 7 — Coroutines & Asynchronous Programming 🔥 Extremely Important',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Why are coroutines used?',
    expectedKeypoints: [
      'Non-blocking UI: Keeps Android Main thread responsive at 60/120 FPS',
      'Eliminates callback hell: Async code reads just like synchronous code',
      'Extremely resource efficient: Millions of coroutines can run concurrently on just a few threads',
      'Structured concurrency: Parent-child relationship guarantees cancellation and leak prevention',
    ],
    modelAnswer:
      "Coroutines are used because they solve the biggest challenges in asynchronous programming:\n1. Thread Efficiency: Traditional JVM threads consume ~1MB of stack memory each. Coroutines consume mere bytes of heap memory, allowing 100,000+ concurrent tasks without OutOfMemoryErrors.\n2. Readable Code: Eliminates callback hell and nested reactive streams (`flatMap`, `subscribe`), letting developers use standard `try/catch` and sequential statements for async code.\n3. Main Thread Safety: Allows offloading heavy work to background dispatchers and returning safely to the UI thread.",
  },
  {
    id: 'kt_coro_3',
    round: 7,
    roundTitle: 'Round 7 — Coroutines & Asynchronous Programming 🔥 Extremely Important',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between a coroutine and a thread.',
    expectedKeypoints: [
      'Managed by: Threads are managed by the OS kernel; Coroutines are managed by the user-space runtime/library',
      'Resource cost: Thread requires ~1MB stack memory; Coroutine requires a few kilobytes',
      'Context switching: Threads require expensive OS context switches; Coroutine suspension is cheap in user space',
      'Blocking vs Suspending: Thread blocking halts the OS thread; Coroutine suspension frees the thread for other tasks',
    ],
    modelAnswer:
      "Key differences:\n1. Management: OS Threads are heavy entities scheduled by the operating system kernel. Coroutines are user-space constructs scheduled cooperatively by the Kotlin runtime.\n2. Memory Footprint: Spawning thousands of threads will quickly crash the JVM with `OutOfMemoryError: unable to create new native thread`. You can spawn 100,000 coroutines on a single thread with minimal RAM.\n3. Blocking vs Suspending: When a thread sleeps (`Thread.sleep()`), it remains blocked and cannot do any other work. When a coroutine suspends (`delay()`), the underlying thread is released immediately to execute other coroutines.",
  },
  {
    id: 'kt_coro_4',
    round: 7,
    roundTitle: 'Round 7 — Coroutines & Asynchronous Programming 🔥 Extremely Important',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is suspend keyword in Kotlin?',
    expectedKeypoints: [
      'Keyword prepended to a function signature: suspend fun fetchData()',
      'Signifies that the function can pause execution without blocking the underlying thread and resume later',
      'Can only be called from inside another suspend function or a coroutine builder',
    ],
    modelAnswer:
      "The `suspend` keyword marks a function as a 'suspending function'. It signals to the Kotlin compiler that this function can pause execution at suspension points (such as network calls or delays) and resume at a later time, all without blocking the underlying OS thread. Suspending functions can ONLY be invoked from inside another suspending function or from within a coroutine builder (like `launch` or `async`).",
  },
  {
    id: 'kt_coro_5',
    round: 7,
    roundTitle: 'Round 7 — Coroutines & Asynchronous Programming 🔥 Extremely Important',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a suspend function and how does it work under the hood?',
    expectedKeypoints: [
      'Compiles down to Continuation-Passing Style (CPS)',
      'Compiler generates a state machine where each suspension point is a label/state',
      'Accepts an implicit Continuation<T> parameter in generated bytecode',
    ],
    modelAnswer:
      "A suspend function is a function that can pause its execution and resume later. Under the hood, the Kotlin compiler transforms suspending functions using Continuation-Passing Style (CPS):\n1. It injects a hidden `Continuation<T>` callback parameter into the bytecode method signature.\n2. It converts the function body into a finite state machine. Each suspension point becomes a distinct state.\n3. When suspended, the state machine stores local variables in a Continuation object. When the async operation completes, `continuation.resumeWith()` is called to resume execution at the exact next state.",
  },
  {
    id: 'kt_coro_6',
    round: 7,
    roundTitle: 'Round 7 — Coroutines & Asynchronous Programming 🔥 Extremely Important',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is launch() in Kotlin coroutines?',
    expectedKeypoints: [
      'Coroutine builder that starts a new coroutine without blocking the current thread',
      'Fire-and-forget: does not return a computed result value',
      'Returns a Job object that can be used to manage the coroutine lifecycle (e.g. job.cancel(), job.join())',
    ],
    modelAnswer:
      "`launch` is a coroutine builder designed for 'fire-and-forget' tasks. It starts a new coroutine concurrently without returning a computed value to the caller:\n```kotlin\nval job = CoroutineScope(Dispatchers.IO).launch {\n    saveAnalyticsData()\n}\njob.cancel() // Cancels execution\n```\nIt returns a `Job` object that provides control over the coroutine, such as checking its active status, waiting for its completion with `job.join()`, or cancelling it with `job.cancel()`.",
  },
  {
    id: 'kt_coro_7',
    round: 7,
    roundTitle: 'Round 7 — Coroutines & Asynchronous Programming 🔥 Extremely Important',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is async() in Kotlin coroutines?',
    expectedKeypoints: [
      'Coroutine builder used to perform asynchronous computations that return a result',
      'Returns a Deferred<T> object (which is a Job that carries a future result)',
      'The result is awaited and unpacked using deferred.await()',
    ],
    modelAnswer:
      "`async` is a coroutine builder used when you need to compute and return a result asynchronously. It returns a `Deferred<T>` instance:\n```kotlin\nval deferredResult: Deferred<Int> = CoroutineScope(Dispatchers.Default).async {\n    calculateComplexFormula()\n}\nval finalScore = deferredResult.await() // Awaits and unpacks the computed Int\n```\nMultiple `async` calls can be launched concurrently and combined using `.await()` for parallel decomposition.",
  },
  {
    id: 'kt_coro_8',
    round: 7,
    roundTitle: 'Round 7 — Coroutines & Asynchronous Programming 🔥 Extremely Important',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between launch() and async().',
    expectedKeypoints: [
      'Return Value: launch returns a Job (no result); async returns Deferred<T> holding a future result',
      'Use Case: launch for fire-and-forget operations; async for concurrent tasks where the output is required',
      'Exception Handling: launch propagates exceptions immediately up the hierarchy; async encapsulates exceptions until .await() is called',
    ],
    modelAnswer:
      "Key differences:\n1. Return Type: `launch` returns a `Job` (represents the lifecycle, returns no value). `async` returns a `Deferred<T>` (represents a promise/future holding a value of type `T`).\n2. Consuming Result: With `launch`, you cannot await a returned value. With `async`, you call `.await()` to retrieve the result.\n3. Exception Behavior: Uncaught exceptions in `launch` propagate immediately up the hierarchy (often crashing the scope unless handled). Exceptions in `async` are captured inside the `Deferred` object and only rethrown when `.await()` is called.",
  },
  {
    id: 'kt_coro_9',
    round: 7,
    roundTitle: 'Round 7 — Coroutines & Asynchronous Programming 🔥 Extremely Important',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is runBlocking()?',
    expectedKeypoints: [
      'Coroutine builder that bridges regular blocking code and suspending code',
      'Blocks the current thread until the coroutine and all its children complete',
      'Primarily used in main() functions and unit tests; should NOT be used in production Android UI code',
    ],
    modelAnswer:
      "`runBlocking` is a coroutine builder that bridges normal blocking code and the coroutine world. Unlike `launch` or `async`, `runBlocking` BLOCKS the current thread until all code inside its block finishes execution:\n```kotlin\nfun main() = runBlocking {\n    launch {\n        delay(1000L)\n        println(\"World!\")\n    }\n    println(\"Hello,\")\n}\n```\nIt is primarily intended for writing unit tests and top-level `main()` entry points. It should NEVER be called on the Android Main thread because it will freeze the UI and cause ANR (Application Not Responding) dialogs.",
  },
  {
    id: 'kt_coro_10',
    round: 7,
    roundTitle: 'Round 7 — Coroutines & Asynchronous Programming 🔥 Extremely Important',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is CoroutineScope?',
    expectedKeypoints: [
      'Defines the lifecycle and boundary for coroutines to enforce Structured Concurrency',
      'Holds a CoroutineContext',
      'Cancelling a scope automatically cancels all child coroutines running inside it',
      'Common scopes: viewModelScope, lifecycleScope, GlobalScope (discouraged)',
    ],
    modelAnswer:
      "A `CoroutineScope` defines the lifecycle and boundaries for launching coroutines. It is the foundation of Structured Concurrency in Kotlin: all coroutines must be launched within a scope, and when that scope is cancelled, every child coroutine launched within it is automatically cancelled as well.\nCommon scopes in Android:\n- `viewModelScope`: Cancelled automatically when the ViewModel is cleared.\n- `lifecycleScope`: Tied to Activity/Fragment lifecycles.\n- `GlobalScope`: Unconfined application-wide scope (strongly discouraged because it risks memory leaks).",
  },
  {
    id: 'kt_coro_11',
    round: 7,
    roundTitle: 'Round 7 — Coroutines & Asynchronous Programming 🔥 Extremely Important',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are Dispatchers in Kotlin Coroutines?',
    expectedKeypoints: [
      'Dispatchers specify which thread or thread pool the coroutine executes on',
      'Supplied via CoroutineContext (e.g. launch(Dispatchers.IO))',
      'Allows switching threads easily using withContext(Dispatchers.Main)',
    ],
    modelAnswer:
      "A `CoroutineDispatcher` determines which thread or thread pool is used to execute a coroutine. It abstracts thread management away from business logic:\n```kotlin\nCoroutineScope(Dispatchers.Main).launch {\n    val data = withContext(Dispatchers.IO) {\n        fetchFromNetwork() // Runs on background I/O thread\n    }\n    updateUi(data) // Runs on Main UI thread\n}\n```\nKotlin provides predefined standard dispatchers optimized for different workloads.",
  },
  {
    id: 'kt_coro_12',
    round: 7,
    roundTitle: 'Round 7 — Coroutines & Asynchronous Programming 🔥 Extremely Important',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are Dispatchers.Main, Dispatchers.IO, and Dispatchers.Default?',
    expectedKeypoints: [
      'Dispatchers.Main: Android Main UI thread (rendering UI, interacting with views)',
      'Dispatchers.IO: Optimized for disk and network I/O operations (elastic thread pool up to 64 threads)',
      'Dispatchers.Default: Optimized for CPU-intensive work (sorting lists, JSON parsing, heavy math; thread count equal to CPU cores)',
      'Dispatchers.Unconfined: Executes coroutine in caller thread until first suspension point',
    ],
    modelAnswer:
      "The three primary dispatchers:\n1. `Dispatchers.Main`: Confined to the main UI thread. Used for UI updates, view manipulation, and lightweight tasks. (Requires `kotlinx-coroutines-android`).\n2. `Dispatchers.IO`: Optimized for blocking input/output operations like reading files, database queries (Room), or network HTTP requests (Retrofit). It uses an elastic on-demand thread pool (up to 64 threads or core count).\n3. `Dispatchers.Default`: Optimized for CPU-intensive computations such as complex algorithms, image processing, or large JSON parsing. It uses a thread pool with a size equal to the number of CPU cores.",
  },
  {
    id: 'kt_coro_13',
    round: 7,
    roundTitle: 'Round 7 — Coroutines & Asynchronous Programming 🔥 Extremely Important',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'What is coroutine cancellation and how does it work?',
    expectedKeypoints: [
      'Coroutines are cancelled by calling job.cancel()',
      'Cancellation is cooperative: a coroutine must check for cancellation or call suspending functions that yield (like delay or yield)',
      'Suspending functions throw CancellationException on cancellation, which can be caught for cleanup in finally blocks',
      'NonCancellable context can be used in finally to ensure cleanup finishes',
    ],
    modelAnswer:
      "Coroutine cancellation is COOPERATIVE. When `job.cancel()` is called, the coroutine is not forcefully terminated at an arbitrary machine instruction. Instead:\n1. All standard suspending functions in `kotlinx.coroutines` (like `delay()`, `yield()`, `withContext()`) automatically check for cancellation and throw a `CancellationException` if the job has been cancelled.\n2. In tight CPU-bound loops without suspending functions, the code must cooperatively check `isActive` or call `ensureActive()`:\n```kotlin\nval job = launch(Dispatchers.Default) {\n    while (isActive) { /* do computation */ }\n}\n```\nClean-up operations can be placed in `finally` blocks, using `withContext(NonCancellable)` if suspending cleanup is required.",
  },

  // ==========================================
  // ROUND 8: Advanced Kotlin & Idiomatic Patterns (13 Questions)
  // ==========================================
  {
    id: 'kt_adv_1',
    round: 8,
    roundTitle: 'Round 8 — Advanced Kotlin & Idiomatic Patterns ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are generics in Kotlin?',
    expectedKeypoints: [
      'Allows classes, interfaces, and functions to take types as parameters: class Box<T>(val item: T)',
      'Provides strong compile-time type safety without runtime casting',
      'Subject to type erasure at runtime on the JVM (unless using reified inline functions)',
    ],
    modelAnswer:
      "Generics allow you to write reusable code parameterized by types. Instead of working with concrete types or untyped `Any`, you define generic parameters inside angle brackets `<T>`:\n```kotlin\nclass Stack<T> {\n    private val elements = mutableListOf<T>()\n    fun push(item: T) = elements.add(item)\n    fun pop(): T? = elements.removeLastOrNull()\n}\n```\nGenerics ensure compile-time type safety so bugs are caught by the compiler rather than throwing `ClassCastException` at runtime.",
  },
  {
    id: 'kt_adv_2',
    round: 8,
    roundTitle: 'Round 8 — Advanced Kotlin & Idiomatic Patterns ⭐',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'What are variance and type parameters in Kotlin?',
    expectedKeypoints: [
      'Variance describes how subtyping between more complex types relates to subtyping between their component types',
      'Invariance: Type<A> is unrelated to Type<B> even if A is a subtype of B',
      'Covariance: Type<A> is a subtype of Type<B> when A is a subtype of B (out modifier)',
      'Contravariance: Type<B> is a subtype of Type<A> when A is a subtype of B (in modifier)',
    ],
    modelAnswer:
      "Variance describes how generic subtyping behaves. By default, generics are invariant: `List<String>` is not considered a subtype of `List<Any>`. Kotlin provides declaration-site variance to control this:\n1. Invariance: `Box<A>` and `Box<B>` have no subtyping relationship.\n2. Covariance (`out`): Preserves subtyping relationship. If `Dog` is an `Animal`, `Producer<Dog>` can be used where `Producer<Animal>` is expected. The type parameter can only be produced (output), not consumed.\n3. Contravariance (`in`): Inverts subtyping. `Consumer<Animal>` can be passed where `Consumer<Dog>` is expected.",
  },
  {
    id: 'kt_adv_3',
    round: 8,
    roundTitle: 'Round 8 — Advanced Kotlin & Idiomatic Patterns ⭐',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'What are the in and out keywords in Kotlin?',
    expectedKeypoints: [
      'out marks a type parameter as Covariant (producer only; can appear in return positions, not as arguments)',
      'in marks a type parameter as Contravariant (consumer only; can appear as argument types, not as return types)',
      'Enables declaration-site variance directly on the class definition',
    ],
    modelAnswer:
      "In Kotlin:\n- `out` (Covariance / Producer): Specifies that the type parameter can only be produced (returned) from methods, never consumed as parameter arguments. For example, Kotlin's `List<out E>` is covariant: a `List<String>` can be safely assigned to `List<Any>` because you only read from it.\n- `in` (Contravariance / Consumer): Specifies that the type parameter can only be consumed (passed in as an argument), never returned:\n```kotlin\ninterface Comparable<in T> {\n    fun compareTo(other: T): Int\n}\n```\nRemember: 'PECS' — Producer Out, Consumer In.",
  },
  {
    id: 'kt_adv_4',
    round: 8,
    roundTitle: 'Round 8 — Advanced Kotlin & Idiomatic Patterns ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are delegated properties and the by keyword?',
    expectedKeypoints: [
      'Delegates the getter and setter logic of a property to an external helper object',
      'Syntax: val property: Type by DelegateObject()',
      'Standard library delegates: lazy, Delegates.observable(), Delegates.vetoable()',
    ],
    modelAnswer:
      "Delegated properties allow you to hand off the getter and setter logic of a property to a separate delegate object using the `by` keyword:\n```kotlin\nvar observedName: String by Delegates.observable(\"Initial\") { prop, old, new ->\n    println(\"Changed from $old to $new\")\n}\n```\nWhenever the property is accessed or updated, Kotlin invokes the delegate's `getValue()` and `setValue()` operator methods, eliminating repetitive boilerplate across multiple classes.",
  },
  {
    id: 'kt_adv_5',
    round: 8,
    roundTitle: 'Round 8 — Advanced Kotlin & Idiomatic Patterns ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is lazy initialization in Kotlin (by lazy)?',
    expectedKeypoints: [
      'Property initialized only on first access: val db by lazy { Database() }',
      'Value is computed once and cached for all subsequent accesses',
      'Can only be used with val (read-only properties)',
      'Thread-safe by default (LazyThreadSafetyMode.SYNCHRONIZED)',
    ],
    modelAnswer:
      "`by lazy` is a standard delegate that defers the initialization of a read-only (`val`) property until the property is accessed for the very first time:\n```kotlin\nval database: Database by lazy {\n    println(\"Connecting to database...\")\n    Database.connect()\n}\n```\nThe initialization lambda runs only once; subsequent accesses immediately return the cached result. It is thread-safe by default and is ideal for expensive resources.",
  },
  {
    id: 'kt_adv_6',
    round: 8,
    roundTitle: 'Round 8 — Advanced Kotlin & Idiomatic Patterns ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is lateinit in Kotlin?',
    expectedKeypoints: [
      'lateinit modifier allows non-null var properties to be initialized after object construction',
      'Bypasses the requirement to assign a value in the constructor',
      'Accessing before initialization throws UninitializedPropertyAccessException',
      'Can only be used with mutable var properties of non-primitive types',
    ],
    modelAnswer:
      "`lateinit` stands for late initialization. It allows you to declare a non-nullable mutable (`var`) property without initializing it inside the constructor:\n```kotlin\nlateinit var presenter: MainPresenter\n\nfun setup() {\n    presenter = MainPresenter()\n}\n```\nIf you access the property before initializing it, Kotlin throws an `UninitializedPropertyAccessException`. You can verify initialization using `::presenter.isInitialized`.",
  },
  {
    id: 'kt_adv_7',
    round: 8,
    roundTitle: 'Round 8 — Advanced Kotlin & Idiomatic Patterns ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between lateinit and lazy.',
    expectedKeypoints: [
      'lateinit is used with var; lazy is used with val',
      'lateinit is manually initialized later; lazy is initialized automatically on first read via lambda',
      'lateinit cannot be used on primitive types; lazy can be used with any type',
      'lazy is thread-safe by default; lateinit has no built-in thread synchronization',
    ],
    modelAnswer:
      "Key differences:\n1. Mutability: `lateinit` works ONLY with `var` (mutable). `lazy` works ONLY with `val` (read-only).\n2. Initialization: `lateinit` requires you to assign the value explicitly in your code (e.g. in `@Before` test setup or Android `onCreate`). `lazy` initializes automatically on first property read.\n3. Type Support: `lateinit` cannot be used on primitive types (`Int`, `Double`, `Boolean`); `lazy` supports all types.\n4. Thread Safety: `lazy` is thread-safe by default (`LazyThreadSafetyMode.SYNCHRONIZED`); `lateinit` provides no thread safety.",
  },
  {
    id: 'kt_adv_8',
    round: 8,
    roundTitle: 'Round 8 — Advanced Kotlin & Idiomatic Patterns ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are scope functions in Kotlin?',
    expectedKeypoints: [
      'Functions that execute a block of code within the context of an object',
      'Five functions: let, run, with, apply, also',
      'Differ in how the context object is referenced (this vs it) and what they return (context object vs lambda result)',
    ],
    modelAnswer:
      "Scope functions are standard library utilities that execute a block of code within the context of an object, creating a temporary scope. Kotlin provides five scope functions: `let`, `run`, `with`, `apply`, and `also`. They differ along two dimensions:\n1. Context Object Reference: Referenced as `this` (extension receiver) or as `it` (lambda argument).\n2. Return Value: Returns the context object itself (allowing method chaining), or returns the result of the lambda expression.",
  },
  {
    id: 'kt_adv_9',
    round: 8,
    roundTitle: 'Round 8 — Advanced Kotlin & Idiomatic Patterns ⭐',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'Difference between let, run, with, apply, and also.',
    expectedKeypoints: [
      'apply: context = this, returns context object (ideal for object configuration)',
      'also: context = it, returns context object (ideal for additional side effects like logging)',
      'let: context = it, returns lambda result (ideal for null-safe execution and transformations)',
      'run: context = this, returns lambda result (ideal for object configuration + computation)',
      'with: context = this, returns lambda result (non-extension: with(obj) { ... })',
    ],
    modelAnswer:
      "Summary table:\n- `apply`: Receiver `this`, returns `this`. Best for configuring object properties:\n  `val dialog = AlertDialog.Builder(ctx).apply { setTitle(\"Alert\"); setCancelable(false) }`\n- `also`: Argument `it`, returns `this`. Best for side-effects without altering the object:\n  `val list = getNumbers().also { log(\"Fetched list: $it\") }`\n- `let`: Argument `it`, returns lambda result. Best for null-checks and transformations:\n  `user?.let { sendEmail(it.email) }`\n- `run`: Receiver `this`, returns lambda result. Best for computing a result from an object:\n  `val result = service.run { connect(); getStatus() }`\n- `with`: Receiver `this`, returns lambda result. Takes object as argument: `with(binding) { nameText.text = \"Hi\" }`.",
  },
  {
    id: 'kt_adv_10',
    round: 8,
    roundTitle: 'Round 8 — Advanced Kotlin & Idiomatic Patterns ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is smart casting in Kotlin?',
    expectedKeypoints: [
      'Compiler automatically casts a variable to a specific type after type checks like is or null checks like != null',
      'No explicit casting (as) needed inside the verified scope',
      'Works only when the compiler can guarantee the variable does not change between the check and usage (val properties)',
    ],
    modelAnswer:
      "Smart casting is a compiler optimization where Kotlin automatically casts a variable to a target type once a type check (`is`) or null-check (`!= null`) succeeds:\n```kotlin\nfun printLength(obj: Any) {\n    if (obj is String) {\n        // obj is automatically smart-cast to String here!\n        println(\"Length: ${obj.length}\")\n    }\n}\n```\nSmart casting only works if the compiler can guarantee the variable cannot be mutated after the check (e.g. `val` local variables or immutable properties).",
  },
  {
    id: 'kt_adv_11',
    round: 8,
    roundTitle: 'Round 8 — Advanced Kotlin & Idiomatic Patterns ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is destructuring declaration in Kotlin?',
    expectedKeypoints: [
      'Unpacks an object into multiple individual variables: val (name, age) = person',
      'Relies on componentN() operator functions generated by data classes',
      'Works with data classes, Maps, and Pairs/Triples',
    ],
    modelAnswer:
      "Destructuring allows you to unpack an object into multiple variables in a single concise declaration:\n```kotlin\ndata class Point(val x: Int, val y: Int)\n\nval (x, y) = Point(10, 20)\nprintln(\"x=$x, y=$y\")\n```\nUnder the hood, Kotlin maps this to `component1()`, `component2()`, etc. It works seamlessly in loops over maps: `for ((key, value) in map) { println(\"$key -> $value\") }`.",
  },
  {
    id: 'kt_adv_12',
    round: 8,
    roundTitle: 'Round 8 — Advanced Kotlin & Idiomatic Patterns ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is operator overloading in Kotlin?',
    expectedKeypoints: [
      'Allows custom implementations for predefined language operators (+, -, *, ==, [], etc.)',
      'Declared with the operator modifier followed by fixed standard method names (plus, minus, times, get)',
    ],
    modelAnswer:
      "Kotlin allows you to provide custom implementations for a predefined set of operators on your classes using the `operator` modifier with designated function names:\n```kotlin\ndata class Vector(val x: Int, val y: Int) {\n    operator fun plus(other: Vector) = Vector(x + other.x, y + other.y)\n}\n\nval v1 = Vector(1, 2)\nval v2 = Vector(3, 4)\nval v3 = v1 + v2 // Invokes plus(): Vector(4, 6)\n```\nOther common operators include `minus` (`-`), `times` (`*`), `get`/`set` (`[]`), and `invoke` (`()`).",
  },
  {
    id: 'kt_adv_13',
    round: 8,
    roundTitle: 'Round 8 — Advanced Kotlin & Idiomatic Patterns ⭐',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'What is reified type parameter in Kotlin and when is it used?',
    expectedKeypoints: [
      'Bypasses JVM type erasure for generic parameters in inline functions',
      'Syntax: inline fun <reified T> isType(value: Any): Boolean = value is T',
      'Allows using T::class.java and value is T directly inside the function',
    ],
    modelAnswer:
      "On the JVM, generic type arguments are erased at runtime (type erasure). You cannot normally inspect `T::class` or check `value is T`. However, by combining an `inline` function with the `reified` modifier, the compiler inlines the concrete type at the call site, keeping the type information intact at runtime:\n```kotlin\ninline fun <reified T> printIfType(value: Any) {\n    if (value is T) {\n        println(\"Value $value is of type ${T::class.simpleName}\")\n    }\n}\n```\nThis is widely used in Android for starting activities: `startActivity<DetailActivity>()`.",
  },

  // ==========================================
  // ROUND 9: Practical Coding Drills (40 Questions)
  // ==========================================
  {
    id: "kt_mock_code_1",
    round: 9,
    roundTitle: "Round 9 — Practical Coding Drills 💻",
    category: "Technical",
    difficulty: "Beginner",
    question: "Print Your Personal Details: Write a program to display your name, age, college, and branch on separate lines.",
    expectedKeypoints: [
      "Use println().",
      "Expected Output: Name: Kavya Age: 20 College: Vignan's Institute Branch: Data Science",
      "println() prints the specified message followed by a line separator to standard output."
    ],
    modelAnswer: `\`\`\`kotlin\nfun main() {
    println("Name: Kavya")
    println("Age: 20")
    println("College: Vignan's Institute")
    println("Branch: Data Science")
}\n\`\`\``
  },
  {
    id: "kt_mock_code_2",
    round: 9,
    roundTitle: "Round 9 — Practical Coding Drills 💻",
    category: "Technical",
    difficulty: "Beginner",
    question: "Add Two Numbers: Store two numbers and display their sum.",
    expectedKeypoints: [
      "Use val to declare values and + to add them.",
      "Expected Output: Sum = 40",
      "val declares immutable variables. String interpolation with ${expr} evaluates the sum directly inside the string."
    ],
    modelAnswer: `\`\`\`kotlin\nfun main() {
    val a = 25
    val b = 15

    println("Sum = \${a + b}")
}\n\`\`\``
  },
  {
    id: "kt_mock_code_3",
    round: 9,
    roundTitle: "Round 9 — Practical Coding Drills 💻",
    category: "Technical",
    difficulty: "Beginner",
    question: "Check Even or Odd: Determine whether an integer is even or odd.",
    expectedKeypoints: [
      "Use the remainder operator %.",
      "Expected Output: Odd",
      "The modulo operator % returns the remainder of division by 2; 0 indicates an even number."
    ],
    modelAnswer: `\`\`\`kotlin\nfun main() {
    val number = 17

    if (number % 2 == 0) {
        println("Even")
    } else {
        println("Odd")
    }
}\n\`\`\``
  },
  {
    id: "kt_mock_code_4",
    round: 9,
    roundTitle: "Round 9 — Practical Coding Drills 💻",
    category: "Technical",
    difficulty: "Beginner",
    question: "Find the Largest of Three Numbers: Compare three numbers and print the largest.",
    expectedKeypoints: [
      "Use if, else if, and else.",
      "Expected Output: Largest = 48",
      "In Kotlin, `if` is an expression that returns a value directly to assign to a variable."
    ],
    modelAnswer: `\`\`\`kotlin\nfun main() {
    val a = 25
    val b = 48
    val c = 36

    val largest = if (a >= b && a >= c) a
                  else if (b >= c) b
                  else c

    println("Largest = \$largest")
}\n\`\`\``
  },
  {
    id: "kt_mock_code_5",
    round: 9,
    roundTitle: "Round 9 — Practical Coding Drills 💻",
    category: "Technical",
    difficulty: "Beginner",
    question: "Calculate Factorial: Calculate the factorial of a positive integer. Example: 5! = 120.",
    expectedKeypoints: [
      "Multiply numbers from 1 through n.",
      "Expected Output: Factorial = 120",
      "1..n represents a closed range in Kotlin. 1L represents a 64-bit Long to avoid integer overflow."
    ],
    modelAnswer: `\`\`\`kotlin\nfun main() {
    val n = 5
    var factorial = 1L

    for (i in 1..n) {
        factorial *= i
    }

    println("Factorial = \$factorial")
}\n\`\`\``
  },
  {
    id: "kt_mock_code_6",
    round: 9,
    roundTitle: "Round 9 — Practical Coding Drills 💻",
    category: "Technical",
    difficulty: "Beginner",
    question: "Print a Multiplication Table: Print the multiplication table of a number from 1 to 10.",
    expectedKeypoints: [
      "Use a for loop with the range 1..10.",
      "Expected Output: 7 x 1 = 7 7 x 2 = 14 7 x 3 = 21 7 x 4 = 28 7 x 5 = 35 7 x 6 = 42 7 x 7 = 49 7 x 8 = 56 7 x 9 = 63 7 x 10 = 70",
      "for (i in 1..10) iterates through values from 1 to 10 inclusive."
    ],
    modelAnswer: `\`\`\`kotlin\nfun main() {
    val number = 7

    for (i in 1..10) {
        println("\$number x \$i = \${number * i}")
    }
}\n\`\`\``
  },
  {
    id: "kt_mock_code_7",
    round: 9,
    roundTitle: "Round 9 — Practical Coding Drills 💻",
    category: "Technical",
    difficulty: "Beginner",
    question: "Reverse a Number: Reverse the digits of an integer. Example: 1234 becomes 4321.",
    expectedKeypoints: [
      "Use % 10 to get the last digit and / 10 to remove it.",
      "Expected Output: Reversed = 4321",
      "Extracting the least significant digit with % 10 and shifting the reversed number left by factor 10."
    ],
    modelAnswer: `\`\`\`kotlin\nfun main() {
    var number = 1234
    var reversed = 0

    while (number > 0) {
        reversed = reversed * 10 + number % 10
        number /= 10
    }

    println("Reversed = \$reversed")
}\n\`\`\``
  },
  {
    id: "kt_mock_code_8",
    round: 9,
    roundTitle: "Round 9 — Practical Coding Drills 💻",
    category: "Technical",
    difficulty: "Beginner",
    question: "Check a Palindrome Number: Check whether a number reads the same forward and backward, such as 121.",
    expectedKeypoints: [
      "Reverse the number and compare it with the original.",
      "Expected Output: Palindrome",
      "A palindrome number equals its reversed value."
    ],
    modelAnswer: `\`\`\`kotlin\nfun main() {
    val number = 121
    var temp = number
    var reversed = 0

    while (temp > 0) {
        reversed = reversed * 10 + temp % 10
        temp /= 10
    }

    println(if (number == reversed) "Palindrome" else "Not palindrome")
}\n\`\`\``
  },
  {
    id: "kt_mock_code_9",
    round: 9,
    roundTitle: "Round 9 — Practical Coding Drills 💻",
    category: "Technical",
    difficulty: "Beginner",
    question: "Check a Prime Number: Determine whether a number greater than 1 is prime.",
    expectedKeypoints: [
      "Test divisors from 2 up to the square root of the number.",
      "Expected Output: Prime",
      "Checking divisors up to sqrt(n) optimizes trial division from O(n) to O(sqrt(n))."
    ],
    modelAnswer: `\`\`\`kotlin\nfun main() {
    val n = 29
    var isPrime = n > 1

    for (i in 2..n / 2) {
        if (i * i > n) break

        if (n % i == 0) {
            isPrime = false
            break
        }
    }

    println(if (isPrime) "Prime" else "Not prime")
}\n\`\`\``
  },
  {
    id: "kt_mock_code_10",
    round: 9,
    roundTitle: "Round 9 — Practical Coding Drills 💻",
    category: "Technical",
    difficulty: "Beginner",
    question: "Generate Fibonacci Numbers: Print the first 10 Fibonacci numbers.",
    expectedKeypoints: [
      "Each number is the sum of the previous two numbers.",
      "Expected Output: 0 1 1 2 3 5 8 13 21 34 ",
      "Kotlin's repeat(times) standard library function runs the block a fixed number of times."
    ],
    modelAnswer: `\`\`\`kotlin\nfun main() {
    var a = 0
    var b = 1

    repeat(10) {
        print("\$a ")
        val next = a + b
        a = b
        b = next
    }
}\n\`\`\``
  },
  {
    id: "kt_mock_code_11",
    round: 9,
    roundTitle: "Round 9 — Practical Coding Drills 💻",
    category: "Technical",
    difficulty: "Intermediate",
    question: "Find the Sum of List Elements: Calculate the sum of all integers in a list.",
    expectedKeypoints: [
      "Use the sum() function.",
      "Expected Output: Sum = 150",
      "listOf() creates an immutable list, and sum() aggregates the integers."
    ],
    modelAnswer: `\`\`\`kotlin\nfun main() {
    val numbers = listOf(10, 20, 30, 40, 50)

    println("Sum = \${numbers.sum()}")
}\n\`\`\``
  },
  {
    id: "kt_mock_code_12",
    round: 9,
    roundTitle: "Round 9 — Practical Coding Drills 💻",
    category: "Technical",
    difficulty: "Intermediate",
    question: "Find the Second-Largest Distinct Number: Find the second-largest distinct number in a list.",
    expectedKeypoints: [
      "Remove duplicates, sort the values, and select the second-largest.",
      "Expected Output: Second largest = 30",
      "distinct() removes duplicates, sortedDescending() sorts in decreasing order, and getOrNull(1) fetches the second element safely."
    ],
    modelAnswer: `\`\`\`kotlin\nfun main() {
    val numbers = listOf(10, 40, 20, 40, 30)

    val result = numbers.distinct().sortedDescending().getOrNull(1)

    println("Second largest = \$result")
}\n\`\`\``
  },
  {
    id: "kt_mock_code_13",
    round: 9,
    roundTitle: "Round 9 — Practical Coding Drills 💻",
    category: "Technical",
    difficulty: "Intermediate",
    question: "Remove Duplicate Elements: Remove duplicate numbers while preserving their original order.",
    expectedKeypoints: [
      "Use distinct().",
      "Expected Output: [1, 2, 3, 4]",
      "distinct() returns a list containing only distinct elements from the given collection, preserving iteration order."
    ],
    modelAnswer: `\`\`\`kotlin\nfun main() {
    val numbers = listOf(1, 2, 2, 3, 1, 4)

    println(numbers.distinct())
}\n\`\`\``
  },
  {
    id: "kt_mock_code_14",
    round: 9,
    roundTitle: "Round 9 — Practical Coding Drills 💻",
    category: "Technical",
    difficulty: "Intermediate",
    question: "Count Vowels in a String: Count the vowels in a string, ignoring letter case.",
    expectedKeypoints: [
      "Use count() and lowercase().",
      "Expected Output: Vowel count = 7",
      "text.lowercase().count { it in vowels } counts all characters that exist in the vowels string."
    ],
    modelAnswer: `\`\`\`kotlin\nfun main() {
    val text = "Hello Kotlin Programming"
    val vowels = "aeiou"

    val count = text.lowercase().count { it in vowels }

    println("Vowel count = \$count")
}\n\`\`\``
  },
  {
    id: "kt_mock_code_15",
    round: 9,
    roundTitle: "Round 9 — Practical Coding Drills 💻",
    category: "Technical",
    difficulty: "Intermediate",
    question: "Check Whether Two Strings Are Anagrams: Determine whether two words contain the same letters in a different order.",
    expectedKeypoints: [
      "Sort the characters in both words and compare them.",
      "Expected Output: Anagrams",
      "Converting strings to char arrays, sorting them, and comparing structural equality determines if they have identical characters."
    ],
    modelAnswer: `\`\`\`kotlin\nfun main() {
    val first = "listen"
    val second = "silent"

    val result = first.toCharArray().sorted() ==
                 second.toCharArray().sorted()

    println(if (result) "Anagrams" else "Not anagrams")
}\n\`\`\``
  },
  {
    id: "kt_mock_code_16",
    round: 9,
    roundTitle: "Round 9 — Practical Coding Drills 💻",
    category: "Technical",
    difficulty: "Intermediate",
    question: "Count Word Frequencies: Count how many times each word occurs in a sentence.",
    expectedKeypoints: [
      "Use groupingBy() and eachCount().",
      "Expected Output: {kotlin=2, is=2, easy=1, and=1, useful=1}",
      "groupingBy { keySelector }.eachCount() builds a frequency Map cleanly in a single pass."
    ],
    modelAnswer: `\`\`\`kotlin\nfun main() {
    val sentence = "kotlin is easy and kotlin is useful"

    val counts = sentence.split(" ")
        .groupingBy { it }
        .eachCount()

    println(counts)
}\n\`\`\``
  },
  {
    id: "kt_mock_code_17",
    round: 9,
    roundTitle: "Round 9 — Practical Coding Drills 💻",
    category: "Technical",
    difficulty: "Intermediate",
    question: "Find the First Non-Repeating Character: Find the first character that occurs only once in a string.",
    expectedKeypoints: [
      "Count each character, then inspect the original string in order.",
      "Expected Output: First unique character = w",
      "firstOrNull returns the first element matching the predicate, or null if no such element was found."
    ],
    modelAnswer: `\`\`\`kotlin\nfun main() {
    val text = "swiss"

    val result = text.firstOrNull { ch ->
        text.count { it == ch } == 1
    }

    println("First unique character = \$result")
}\n\`\`\``
  },
  {
    id: "kt_mock_code_18",
    round: 9,
    roundTitle: "Round 9 — Practical Coding Drills 💻",
    category: "Technical",
    difficulty: "Intermediate",
    question: "Check Balanced Parentheses: Check whether brackets are correctly matched, such as ({[]}).",
    expectedKeypoints: [
      "Use a mutable list as a stack.",
      "Expected Output: Balanced = true",
      "A LIFO stack matches opening and closing delimiters in linear O(n) time."
    ],
    modelAnswer: `\`\`\`kotlin\nfun main() {
    val text = "({[]})"
    val stack = mutableListOf<Char>()
    var valid = true

    for (ch in text) {
        when (ch) {
            '(', '[', '{' -> stack.add(ch)

            ')', ']', '}' -> {
                val expected = when (ch) {
                    ')' -> '('
                    ']' -> '['
                    else -> '{'
                }

                if (stack.isEmpty() || stack.removeAt(stack.lastIndex) != expected) {
                    valid = false
                    break
                }
            }
        }
    }

    println("Balanced = \${valid && stack.isEmpty()}")
}\n\`\`\``
  },
  {
    id: "kt_mock_code_19",
    round: 9,
    roundTitle: "Round 9 — Practical Coding Drills 💻",
    category: "Technical",
    difficulty: "Intermediate",
    question: "Implement Binary Search: Search for a number in a sorted list and return its index.",
    expectedKeypoints: [
      "Repeatedly compare the target with the middle element.",
      "Expected Output: 3",
      "Binary search halves the search range at each iteration, giving O(log n) search performance."
    ],
    modelAnswer: `\`\`\`kotlin\nfun binarySearch(numbers: List<Int>, target: Int): Int {
    var left = 0
    var right = numbers.lastIndex

    while (left <= right) {
        val mid = left + (right - left) / 2

        when {
            numbers[mid] == target -> return mid
            numbers[mid] < target -> left = mid + 1
            else -> right = mid - 1
        }
    }

    return -1
}

fun main() {
    val numbers = listOf(2, 5, 8, 12, 16, 23)

    println(binarySearch(numbers, 12))
}\n\`\`\``
  },
  {
    id: "kt_mock_code_20",
    round: 9,
    roundTitle: "Round 9 — Practical Coding Drills 💻",
    category: "Technical",
    difficulty: "Intermediate",
    question: "Rotate a List to the Left: Rotate [1, 2, 3, 4, 5] left by two positions. Expected result: [3, 4, 5, 1, 2].",
    expectedKeypoints: [
      "Use drop() and take().",
      "Expected Output: [3, 4, 5, 1, 2]",
      "numbers.drop(k) yields the tail after k elements, and numbers.take(k) gives the first k elements."
    ],
    modelAnswer: `\`\`\`kotlin\nfun main() {
    val numbers = listOf(1, 2, 3, 4, 5)
    val k = 2 % numbers.size

    val rotated = numbers.drop(k) + numbers.take(k)

    println(rotated)
}\n\`\`\``
  },
  {
    id: "kt_mock_code_21",
    round: 9,
    roundTitle: "Round 9 — Practical Coding Drills 💻",
    category: "Technical",
    difficulty: "Intermediate",
    question: "Create a Student Class: Create a Student class with a name, age, and marks. Display the student's details.",
    expectedKeypoints: [
      "Use a primary constructor.",
      "Expected Output: Name: Kavya Age: 20 Marks: 89.5",
      "Kotlin primary constructors declare class properties concisely in the class header."
    ],
    modelAnswer: `\`\`\`kotlin\nclass Student(
    val name: String,
    val age: Int,
    val marks: Double
) {
    fun display() {
        println("Name: \$name")
        println("Age: \$age")
        println("Marks: \$marks")
    }
}

fun main() {
    val student = Student("Kavya", 20, 89.5)
    student.display()
}\n\`\`\``
  },
  {
    id: "kt_mock_code_22",
    round: 9,
    roundTitle: "Round 9 — Practical Coding Drills 💻",
    category: "Technical",
    difficulty: "Intermediate",
    question: "Create a Bank Account: Implement deposit, withdrawal, and balance-checking operations.",
    expectedKeypoints: [
      "Use a private balance property.",
      "Expected Output: Balance = 750.0",
      "Encapsulation protects the internal state (private var balance) while exposing controlled public mutators."
    ],
    modelAnswer: `\`\`\`kotlin\nclass BankAccount {
    private var balance = 0.0

    fun deposit(amount: Double) {
        if (amount > 0) balance += amount
    }

    fun withdraw(amount: Double) {
        if (amount > 0 && amount <= balance) {
            balance -= amount
        } else {
            println("Invalid withdrawal")
        }
    }

    fun showBalance() {
        println("Balance = \$balance")
    }
}

fun main() {
    val account = BankAccount()
    account.deposit(1000.0)
    account.withdraw(250.0)
    account.showBalance()
}\n\`\`\``
  },
  {
    id: "kt_mock_code_23",
    round: 9,
    roundTitle: "Round 9 — Practical Coding Drills 💻",
    category: "Technical",
    difficulty: "Intermediate",
    question: "Demonstrate Inheritance: Create a parent class Animal and a child class Dog that overrides a method.",
    expectedKeypoints: [
      "Kotlin classes and methods are final by default; use open to allow inheritance and overriding.",
      "Expected Output: Dog barks",
      "Kotlin requires the `open` keyword to allow subclasses and method overrides, preventing unintended inheritance."
    ],
    modelAnswer: `\`\`\`kotlin\nopen class Animal {
    open fun sound() {
        println("Animal makes a sound")
    }
}

class Dog : Animal() {
    override fun sound() {
        println("Dog barks")
    }
}

fun main() {
    val dog = Dog()
    dog.sound()
}\n\`\`\``
  },
  {
    id: "kt_mock_code_24",
    round: 9,
    roundTitle: "Round 9 — Practical Coding Drills 💻",
    category: "Technical",
    difficulty: "Intermediate",
    question: "Create a Data Class: Store employee information and demonstrate automatic equality and readable output.",
    expectedKeypoints: [
      "Use data class.",
      "Expected Output: Employee(id=101, name=Ravi, salary=35000.0) Employee(id=101, name=Ravi, salary=40000.0) false",
      "data class automatically generates toString(), equals(), hashCode(), copy(), and componentN() functions."
    ],
    modelAnswer: `\`\`\`kotlin\ndata class Employee(
    val id: Int,
    val name: String,
    val salary: Double
)

fun main() {
    val employee1 = Employee(101, "Ravi", 35000.0)
    val employee2 = employee1.copy(salary = 40000.0)

    println(employee1)
    println(employee2)
    println(employee1 == employee2)
}\n\`\`\``
  },
  {
    id: "kt_mock_code_25",
    round: 9,
    roundTitle: "Round 9 — Practical Coding Drills 💻",
    category: "Technical",
    difficulty: "Intermediate",
    question: "Implement an Interface: Define a Shape interface and implement it for a rectangle and circle.",
    expectedKeypoints: [
      "Use interface and override the area() method.",
      "Expected Output: 20.0 28.274333882308138",
      "Interfaces define polymorphic contracts that different classes implement using override."
    ],
    modelAnswer: `\`\`\`kotlin\ninterface Shape {
    fun area(): Double
}

class Rectangle(
    private val width: Double,
    private val height: Double
) : Shape {
    override fun area() = width * height
}

class Circle(private val radius: Double) : Shape {
    override fun area() = Math.PI * radius * radius
}

fun main() {
    println(Rectangle(4.0, 5.0).area())
    println(Circle(3.0).area())
}\n\`\`\``
  },
  {
    id: "kt_mock_code_26",
    round: 9,
    roundTitle: "Round 9 — Practical Coding Drills 💻",
    category: "Technical",
    difficulty: "Advanced",
    question: "Write a Generic Function: Create a function that returns the first element of any list or null if the list is empty.",
    expectedKeypoints: [
      "Use a generic type parameter <T>.",
      "Expected Output: 10 Kotlin null",
      "Generics allow defining reusable functions that work on arbitrary types while preserving compile-time type safety."
    ],
    modelAnswer: `\`\`\`kotlin\nfun <T> firstElement(items: List<T>): T? {
    return items.firstOrNull()
}

fun main() {
    println(firstElement(listOf(10, 20, 30)))
    println(firstElement(listOf("Kotlin", "Java")))
    println(firstElement(emptyList<Int>()))
}\n\`\`\``
  },
  {
    id: "kt_mock_code_27",
    round: 9,
    roundTitle: "Round 9 — Practical Coding Drills 💻",
    category: "Technical",
    difficulty: "Advanced",
    question: "Use a Sealed Class for Results: Represent success and failure outcomes using a sealed class.",
    expectedKeypoints: [
      "Handle each result with a when expression.",
      "Expected Output: Success: Data loaded Error: Network unavailable",
      "Sealed classes represent restricted class hierarchies, enabling exhaustive when statements without an else clause."
    ],
    modelAnswer: `\`\`\`kotlin\nsealed class Result

data class Success(val message: String) : Result()
data class Failure(val error: String) : Result()

fun display(result: Result) {
    when (result) {
        is Success -> println("Success: \${result.message}")
        is Failure -> println("Error: \${result.error}")
    }
}

fun main() {
    display(Success("Data loaded"))
    display(Failure("Network unavailable"))
}\n\`\`\``
  },
  {
    id: "kt_mock_code_28",
    round: 9,
    roundTitle: "Round 9 — Practical Coding Drills 💻",
    category: "Technical",
    difficulty: "Advanced",
    question: "Handle Nullable Values Safely: Safely calculate the length of a string that might be null.",
    expectedKeypoints: [
      "Use the safe-call operator ?. and the Elvis operator ?:.",
      "Expected Output: Length = 0",
      "?. performs a safe dereference returning null if the receiver is null, and ?: (Elvis operator) provides a default fallback."
    ],
    modelAnswer: `\`\`\`kotlin\nfun main() {
    val name: String? = null

    val length = name?.length ?: 0

    println("Length = \$length")
}\n\`\`\``
  },
  {
    id: "kt_mock_code_29",
    round: 9,
    roundTitle: "Round 9 — Practical Coding Drills 💻",
    category: "Technical",
    difficulty: "Advanced",
    question: "Use a Higher-Order Function: Create a function that accepts another function and applies it to two integers.",
    expectedKeypoints: [
      "Pass a function as a parameter.",
      "Expected Output: 15 50",
      "A higher-order function takes functions as parameters or returns a function, enabling declarative abstractions."
    ],
    modelAnswer: `\`\`\`kotlin\nfun calculate(a: Int, b: Int, operation: (Int, Int) -> Int): Int {
    return operation(a, b)
}

fun main() {
    println(calculate(10, 5) { a, b -> a + b })
    println(calculate(10, 5) { a, b -> a * b })
}\n\`\`\``
  },
  {
    id: "kt_mock_code_30",
    round: 9,
    roundTitle: "Round 9 — Practical Coding Drills 💻",
    category: "Technical",
    difficulty: "Advanced",
    question: "Use a Custom Extension Function: Add an extension function to String that counts the vowels in the string.",
    expectedKeypoints: [
      "Define a function using fun String.functionName().",
      "Expected Output: 5",
      "Extension functions extend a class with new functionality without having to inherit or use decorator patterns."
    ],
    modelAnswer: `\`\`\`kotlin\nfun String.countVowels(): Int {
    return this.lowercase().count { it in "aeiou" }
}

fun main() {
    println("Kotlin Programming".countVowels())
}\n\`\`\``
  },
  {
    id: "kt_mock_code_31",
    round: 9,
    roundTitle: "Round 9 — Practical Coding Drills 💻",
    category: "Technical",
    difficulty: "Advanced",
    question: "Use a Sequence for Lazy Processing: Generate numbers from 1 to 100, filter even numbers, square them, and print the first five results.",
    expectedKeypoints: [
      "Use asSequence(), filter(), map(), and take().",
      "Expected Output: [4, 16, 36, 64, 100]",
      "Sequences evaluate lazily on element-by-element basis, avoiding intermediate collection allocations."
    ],
    modelAnswer: `\`\`\`kotlin\nfun main() {
    val result = (1..100)
        .asSequence()
        .filter { it % 2 == 0 }
        .map { it * it }
        .take(5)
        .toList()

    println(result)
}\n\`\`\``
  },
  {
    id: "kt_mock_code_32",
    round: 9,
    roundTitle: "Round 9 — Practical Coding Drills 💻",
    category: "Technical",
    difficulty: "Advanced",
    question: "Use Coroutines: Launch two asynchronous tasks and wait for both results.",
    expectedKeypoints: [
      "Use the kotlinx.coroutines library with async and await.",
      "Expected Output: First result: 50 Second result: 50",
      "async starts a coroutine that returns a Deferred, which produces a result when awaited via await()."
    ],
    modelAnswer: `\`\`\`kotlin\nimport kotlinx.coroutines.*

fun main() = runBlocking {
    val first = async {
        20 + 30
    }

    val second = async {
        10 * 5
    }

    println("First result: \${first.await()}")
    println("Second result: \${second.await()}")
}\n\`\`\``
  },
  {
    id: "kt_mock_code_33",
    round: 9,
    roundTitle: "Round 9 — Practical Coding Drills 💻",
    category: "Technical",
    difficulty: "Advanced",
    question: "Read and Write a File: Write a message to a file and then read it back.",
    expectedKeypoints: [
      "Use writeText() and readText() from java.io.File.",
      "Expected Output: Learning Kotlin file handling",
      "Kotlin extends Java File with intuitive extension methods like writeText() and readText()."
    ],
    modelAnswer: `\`\`\`kotlin\nimport java.io.File

fun main() {
    val file = File("notes.txt")

    try {
        file.writeText("Learning Kotlin file handling")
        println(file.readText())
    } catch (e: Exception) {
        println("File error: \${e.message}")
    }
}\n\`\`\``
  },
  {
    id: "kt_mock_code_34",
    round: 9,
    roundTitle: "Round 9 — Practical Coding Drills 💻",
    category: "Technical",
    difficulty: "Advanced",
    question: "Implement a Stack: Create a generic stack that supports pushing, popping, and checking the top element.",
    expectedKeypoints: [
      "Use a MutableList<T>.",
      "Expected Output: Top: 20 Removed: 20",
      "A custom generic Stack demonstrates managing LIFO dynamic collections safely."
    ],
    modelAnswer: `\`\`\`kotlin\nclass Stack<T> {
    private val items = mutableListOf<T>()

    fun push(item: T) {
        items.add(item)
    }

    fun pop(): T? {
        return if (items.isEmpty()) null else items.removeAt(items.lastIndex)
    }

    fun peek(): T? = items.lastOrNull()
}

fun main() {
    val stack = Stack<Int>()
    stack.push(10)
    stack.push(20)

    println("Top: \${stack.peek()}")
    println("Removed: \${stack.pop()}")
}\n\`\`\``
  },
  {
    id: "kt_mock_code_35",
    round: 9,
    roundTitle: "Round 9 — Practical Coding Drills 💻",
    category: "Technical",
    difficulty: "Advanced",
    question: "Sort Employees by Salary: Store employee objects and sort them by salary from lowest to highest.",
    expectedKeypoints: [
      "Use sortedBy().",
      "Expected Output: Anu: 25000.0 Ravi: 30000.0 Kavya: 45000.0",
      "sortedBy { selector } returns a list of elements sorted according to the natural sort order of the selector value."
    ],
    modelAnswer: `\`\`\`kotlin\ndata class Employee(val name: String, val salary: Double)

fun main() {
    val employees = listOf(
        Employee("Ravi", 30000.0),
        Employee("Kavya", 45000.0),
        Employee("Anu", 25000.0)
    )

    employees.sortedBy { it.salary }.forEach {
        println("\${it.name}: \${it.salary}")
    }
}\n\`\`\``
  },
  {
    id: "kt_mock_code_36",
    round: 9,
    roundTitle: "Round 9 — Practical Coding Drills 💻",
    category: "Technical",
    difficulty: "Advanced",
    question: "Student Grade Calculator: Accept marks in five subjects, calculate the average, and assign a grade.",
    expectedKeypoints: [
      "Use a list, average(), and a when expression.",
      "Expected Output: Average: 86.6 Grade: B",
      "Collection average() calculates the arithmetic mean, and conditional when branches without argument evaluate boolean guards."
    ],
    modelAnswer: `\`\`\`kotlin\nfun main() {
    val marks = listOf(85, 90, 78, 92, 88)
    val average = marks.average()

    val grade = when {
        average >= 90 -> "A"
        average >= 80 -> "B"
        average >= 70 -> "C"
        average >= 60 -> "D"
        else -> "F"
    }

    println("Average: \$average")
    println("Grade: \$grade")
}\n\`\`\``
  },
  {
    id: "kt_mock_code_37",
    round: 9,
    roundTitle: "Round 9 — Practical Coding Drills 💻",
    category: "Technical",
    difficulty: "Advanced",
    question: "To-Do List Manager: Add tasks, mark them as complete, and display all tasks.",
    expectedKeypoints: [
      "Use a mutable list and a data class.",
      "Expected Output: Learn Kotlin: Done Practice coding: Pending",
      "A mutable list holds active task items whose mutable properties can be updated as state changes."
    ],
    modelAnswer: `\`\`\`kotlin\ndata class Task(val title: String, var completed: Boolean = false)

fun main() {
    val tasks = mutableListOf<Task>()

    tasks.add(Task("Learn Kotlin"))
    tasks.add(Task("Practice coding"))
    tasks[0].completed = true

    tasks.forEach {
        val status = if (it.completed) "Done" else "Pending"
        println("\${it.title}: \$status")
    }
}\n\`\`\``
  },
  {
    id: "kt_mock_code_38",
    round: 9,
    roundTitle: "Round 9 — Practical Coding Drills 💻",
    category: "Technical",
    difficulty: "Advanced",
    question: "Expense Tracker: Store expenses by category and calculate the total amount spent.",
    expectedKeypoints: [
      "Use groupBy() and sumOf().",
      "Expected Output: Total expenses: ₹850.0 Food: ₹400.0 Travel: ₹100.0 Books: ₹350.0",
      "sumOf aggregates numeric attributes, and groupBy clusters elements into a Map of categories."
    ],
    modelAnswer: `\`\`\`kotlin\ndata class Expense(val category: String, val amount: Double)

fun main() {
    val expenses = listOf(
        Expense("Food", 250.0),
        Expense("Travel", 100.0),
        Expense("Food", 150.0),
        Expense("Books", 350.0)
    )

    val total = expenses.sumOf { it.amount }
    val categories = expenses.groupBy { it.category }

    println("Total expenses: ₹\$total")

    categories.forEach { (category, items) ->
        println("\$category: ₹\${items.sumOf { it.amount }}")
    }
}\n\`\`\``
  },
  {
    id: "kt_mock_code_39",
    round: 9,
    roundTitle: "Round 9 — Practical Coding Drills 💻",
    category: "Technical",
    difficulty: "Advanced",
    question: "Contact Book: Store contacts with names and phone numbers, then search for a contact by name.",
    expectedKeypoints: [
      "Use a data class and find().",
      "Expected Output: Contact(name=Kavya, phone=9988776655)",
      "find { predicate } returns the first matching element using case-insensitive matching."
    ],
    modelAnswer: `\`\`\`kotlin\ndata class Contact(val name: String, val phone: String)

fun main() {
    val contacts = mutableListOf(
        Contact("Ravi", "9876543210"),
        Contact("Anu", "9123456780")
    )

    contacts.add(Contact("Kavya", "9988776655"))

    val searchName = "Kavya"
    val contact = contacts.find {
        it.name.equals(searchName, ignoreCase = true)
    }

    println(contact ?: "Contact not found")
}\n\`\`\``
  },
  {
    id: "kt_mock_code_40",
    round: 9,
    roundTitle: "Round 9 — Practical Coding Drills 💻",
    category: "Technical",
    difficulty: "Advanced",
    question: "Command-Line Calculator: Write a calculator that accepts two numbers and an operator and performs addition, subtraction, multiplication, or division.",
    expectedKeypoints: [
      "Use readLine() and when.",
      "Expected Output: Result = 15.0",
      "Demonstrates defensive null-safety parsing, branch exhaustiveness with when, and zero-division protection."
    ],
    modelAnswer: `\`\`\`kotlin\nfun main() {
    val a: Double? = 10.0
    val operator = "+"
    val b: Double? = 5.0

    if (a == null || b == null) {
        println("Please enter valid numbers")
        return
    }

    val result = when (operator) {
        "+" -> a + b
        "-" -> a - b
        "*" -> a * b
        "/" -> if (b != 0.0) a / b else null
        else -> null
    }

    if (result == null) {
        println("Invalid operator or division by zero")
    } else {
        println("Result = \$result")
    }
}\n\`\`\``
  }
];
