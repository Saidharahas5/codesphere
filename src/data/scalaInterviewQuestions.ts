export interface ScalaInterviewQuestion {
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

export interface ScalaInterviewRoundMeta {
  round: number;
  title: string;
  shortTitle: string;
  category: 'Technical' | 'HR / Behavioral';
  description: string;
}

export const SCALA_INTERVIEW_ROUNDS: ScalaInterviewRoundMeta[] = [
  {
    round: 1,
    title: 'Round 1 — HR & Behavioral Interview',
    shortTitle: 'HR & Behavioral',
    category: 'HR / Behavioral',
    description: 'Foundational recruiter and engineering culture behavioral questions tailored for backend Scala, Big Data (Spark), and distributed systems engineers.',
  },
  {
    round: 2,
    title: 'Round 2 — Scala Basics, JVM & Architecture',
    shortTitle: 'Scala Basics & JVM',
    category: 'Technical',
    description: 'Scalable language origins by Martin Odersky, JVM bytecode execution, expressions vs statements, REPL, scalac, and val vs var vs def.',
  },
  {
    round: 3,
    title: 'Round 3 — Unified Type System & Variables',
    shortTitle: 'Type System & Any',
    category: 'Technical',
    description: 'Scala unified type hierarchy: Any, AnyVal, AnyRef (Object), Unit, Null, and the bottom type Nothing, along with type casting and inference.',
  },
  {
    round: 4,
    title: 'Round 4 — Control Flow & Pattern Matching',
    shortTitle: 'Control & Patterns',
    category: 'Technical',
    description: 'Expression-based if-else, for loops, while/do-while, for-comprehensions with yield, match-case expressions, pattern guards, and Java switch contrasts.',
  },
  {
    round: 5,
    title: 'Round 5 — Methods, Functions, Closures & Currying',
    shortTitle: 'Methods & Functions',
    category: 'Technical',
    description: 'Methods vs functions, FunctionN traits, anonymous lambdas, higher-order functions, pure functions, tail recursion (@tailrec), currying, and partial application.',
  },
  {
    round: 6,
    title: 'Round 6 — OOP: Classes, Traits & Case Classes',
    shortTitle: 'OOP & Case Classes',
    category: 'Technical',
    description: 'Classes, singleton objects, companion objects/classes, traits with linearization, abstract classes, case classes, copy, and pattern matching extraction.',
  },
  {
    round: 7,
    title: 'Round 7 — Collections Framework & Transformations',
    shortTitle: 'Collections Framework',
    category: 'Technical',
    description: 'Immutable vs mutable packages, List, Vector, Array, Set, Map, Tuples, Seq, Iterable, and higher-order operators (map, flatMap, filter, reduce, fold, collect).',
  },
  {
    round: 8,
    title: 'Round 8 — Functional Programming Paradigms',
    shortTitle: 'Functional Principles',
    category: 'Technical',
    description: 'Referential transparency, side effects, algebraic data types (ADTs), immutability guarantees, function composition (andThen / compose), and closures.',
  },
  {
    round: 9,
    title: 'Round 9 — Null Safety (Option/Some/None) & Error Handling (Try)',
    shortTitle: 'Option & Try Handling',
    category: 'Technical',
    description: 'Idiomatic avoidance of null using Option[T], Some, and None, getOrElse, monads, and functional error handling using Try[T], Success, and Failure.',
  },
  {
    round: 10,
    title: 'Round 10 — Advanced Scala, Metaprogramming, Concurrency & Akka',
    shortTitle: 'Advanced, Implicits & Akka',
    category: 'Technical',
    description: 'Generics and type bounds, Scala 2 implicits vs Scala 3 givens/using, extension methods, union/intersection types, lazy val, Futures, and the Akka/Pekko actor model.',
  },
];

export const SCALA_MOCK_INTERVIEW_QUESTIONS: ScalaInterviewQuestion[] = [
  // ==========================================
  // ROUND 1: HR & Behavioral Interview
  // ==========================================
  {
    id: 'scala-hr-1',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Interview',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'Tell me about yourself.',
    expectedKeypoints: [
      'Overview of software engineering journey focusing on Scala, distributed systems, and backend platforms',
      'Experience with high-throughput systems, functional programming, or Big Data processing (e.g., Apache Spark, Akka/Pekko, Cats/ZIO)',
      'Balance between object-oriented architecture and functional paradigm discipline',
      'Enthusiasm for building concurrent, type-safe, and fault-tolerant software',
    ],
    modelAnswer:
      "I am a backend software engineer specializing in Scala, distributed systems, and data-intensive pipelines. Over the past several years, I have engineered scalable services and high-throughput data processing platforms leveraging the JVM ecosystem. I love Scala because it bridges pure object-oriented design and mathematical functional programming, delivering compile-time type safety with zero runtime compromises. In my recent roles, I have designed reactive microservices, optimized event-driven streaming architectures with Kafka, and built distributed batch pipelines using Spark and Akka. I take pride in writing clean, referentially transparent code that is easy to reason about and scale horizontally under high load.",
  },
  {
    id: 'scala-hr-2',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Interview',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'Why should we hire you?',
    expectedKeypoints: [
      'Strong grasp of functional programming concepts and JVM internals (memory, GC, multithreading)',
      'Proven track record writing maintainable, resilient Scala applications with comprehensive automated testing',
      'Experience optimizing distributed computation and mitigating race conditions through immutability',
      'Strong collaborative leadership and proactive engineering communication',
    ],
    modelAnswer:
      "You should hire me because I bring deep technical fluency in Scala combined with practical engineering pragmatism. I understand how to balance advanced functional abstractions (like Monads, typeclasses, and immutability) with readable, business-oriented code that whole teams can comfortably maintain. I have hands-on experience tuning JVM garbage collectors, debugging async race conditions, and designing resilient fault-tolerant systems. Beyond technical execution, I am an active collaborator who reviews code constructively, mentors colleagues on functional patterns, and ensures projects deliver real business outcomes on time.",
  },
  {
    id: 'scala-hr-3',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Interview',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'What are your strengths and weaknesses?',
    expectedKeypoints: [
      'Strengths: High-level architectural reasoning, strict type safety, asynchronous concurrency debugging, and data processing',
      'Weakness: Early tendency to favor complex functional typelevel acrobatics over simpler readable solutions',
      'Mitigation: Adopting the "Principle of Least Power", ensuring code remains accessible and productive for the broader team',
    ],
    modelAnswer:
      "My greatest strengths are rigorous type modeling, distributed concurrency design, and asynchronous debugging. I leverage Scala's expressive type system to make invalid application states unrepresentable at compile time. As for a weakness, earlier in my Scala journey I was fascinated by cutting-edge functional typelevel acrobatics and occasionally wrote code that was overly clever or cryptic for non-FP specialists. I addressed this by adhering strictly to the 'Principle of Least Power'—always picking the simplest abstraction that solves the problem and prioritizing clarity, documentation, and team readability over academic purity.",
  },
  {
    id: 'scala-hr-4',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Interview',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'Why do you want to join our company?',
    expectedKeypoints: [
      'Genuine appreciation of the company’s product mission, high scale, and engineering challenges',
      'Excitement for working on mission-critical distributed systems or real-time data pipelines',
      'Alignment with a culture that values engineering craftsmanship, reliability, and continuous learning',
    ],
    modelAnswer:
      "I want to join your company because your engineering team tackles genuinely complex, large-scale problems where performance, resilience, and correctness are paramount. I admire how your infrastructure handles massive throughput and mission-critical workflows with impressive uptime. Scala is a first-class choice for this domain, and I want to apply my expertise in high-concurrency systems and functional architecture to help scale your platform, solve technical bottlenecks, and deliver measurable value to your users.",
  },
  {
    id: 'scala-hr-5',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Interview',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'Where do you see yourself in 5 years?',
    expectedKeypoints: [
      'Evolution into a Principal Engineer, Staff Engineer, or Systems Architect',
      'Deepening expertise in distributed databases, event-driven architectures, and large-scale data engineering',
      'Mentoring junior engineers and influencing organization-wide technical standards',
    ],
    modelAnswer:
      "In 5 years, I see myself as a Staff Engineer or Distributed Systems Architect guiding technical strategy for large-scale data platforms. Technically, I want to lead major architectural initiatives around streaming systems, real-time analytics, and high-resilience services. Culturally, I want to foster a culture of engineering excellence, mentor engineers on clean functional architecture, and contribute to open-source JVM/Scala tools.",
  },

  // ==========================================
  // ROUND 2: Scala Basics
  // ==========================================
  {
    id: 'scala-bas-1',
    round: 2,
    roundTitle: 'Round 2 — Scala Basics, JVM & Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is Scala?',
    expectedKeypoints: [
      'Multi-paradigm, statically typed programming language running on the Java Virtual Machine (JVM)',
      'Conceived and created in 2004 by Martin Odersky at EPFL (École Polytechnique Fédérale de Lausanne)',
      'Smoothly unifies Object-Oriented Programming (OOP) and Functional Programming (FP)',
      'Name stands for "SCAlable LAnguage", indicating it scales from small scripting tasks to massive distributed platforms',
    ],
    modelAnswer:
      "Scala is a modern, statically typed, general-purpose programming language designed by Martin Odersky at EPFL and released in 2004. It seamlessly integrates both Object-Oriented Programming (OOP) and Functional Programming (FP) into a unified, concise syntax. Scala compiles directly to standard JVM bytecode (as well as JavaScript via Scala.js and native machine code via Scala Native), enabling 100% interoperability with existing Java libraries and frameworks. The name 'Scala' stands for 'SCAlable LAnguage', reflecting its ability to scale from lightweight command-line scripts to planetary-scale distributed systems like Apache Spark, Kafka, and Twitter/X services.",
  },
  {
    id: 'scala-bas-2',
    round: 2,
    roundTitle: 'Round 2 — Scala Basics, JVM & Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are the main features of Scala?',
    expectedKeypoints: [
      'Pure Object-Oriented: Every value is an object, every operation is a method call',
      'First-Class Functional: Functions are values, immutable data structures by default, currying, higher-order functions',
      'Statically Typed with Sophisticated Type Inference: Type safety without excessive boilerplate',
      'JVM Interoperability: Seamless two-way integration with Java classes and libraries',
      'Traits and Mixin Composition: Flexible multiple inheritance without the diamond problem',
      'Pattern Matching & Case Classes: Algebraic Data Types (ADTs) and expressive structural deconstruction',
      'Concurrency Support: Non-blocking Futures, Streams, and Actor-based concurrency',
    ],
    modelAnswer:
      "The key features of Scala include:\n1. Seamless Multi-Paradigm Integration: Unifies pure OOP (every value is an object) with pure FP (first-class functions, immutability, referential transparency).\n2. Expressive Static Typing with Type Inference: Provides rock-solid compile-time safety while allowing developers to omit redundant type declarations.\n3. Java Interoperability: Runs on the JVM, directly consumes Java classes, and can be called from Java.\n4. Traits with Mixin Composition: Enables modular code reuse and multiple trait mixing without diamond problem ambiguities.\n5. Case Classes & Pattern Matching: Native support for algebraic data types and structural pattern extraction.\n6. Rich Collections Framework: Comprehensive set of immutable and mutable collections with powerful higher-order functions (map, flatMap, fold).\n7. Advanced Contextual Abstractions: Implicits (Scala 2) and `given`/`using` clauses (Scala 3) for type classes and dependency injection.",
  },
  {
    id: 'scala-bas-3',
    round: 2,
    roundTitle: 'Round 2 — Scala Basics, JVM & Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Why is Scala called a scalable language?',
    expectedKeypoints: [
      'Portmanteau of "SCAlable LAnguage"',
      'Scales with problem complexity: acts as a simple scripting language for beginners and scales to enterprise distributed architectures',
      'Scales computationally: powers modern big data systems (Apache Spark, Apache Flink, Akka) across thousands of compute nodes',
      'Scales expressively: custom Domain-Specific Languages (DSLs) can be defined without compiler plugins',
    ],
    modelAnswer:
      "Scala is named 'SCAlable LAnguage' because it was engineered to scale along two distinct dimensions:\n1. Architectural & Developer Scale: It works as a lightweight scripting tool for small scripts or REPL experimentation, yet scales smoothly to multi-million-line enterprise architectures. Its flexible syntax allows developers to grow the language to meet domain needs by constructing custom Domain-Specific Languages (DSLs).\n2. Computational & Infrastructure Scale: Scala's immutable collections, functional purity, and concurrency models make it the foundation of modern high-scale distributed data processing frameworks, most notably Apache Spark, Apache Flink, and the Akka actor platform, seamlessly executing across clusters of thousands of machines.",
  },
  {
    id: 'scala-bas-4',
    round: 2,
    roundTitle: 'Round 2 — Scala Basics, JVM & Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are the advantages of Scala?',
    expectedKeypoints: [
      'Drastically reduced boilerplate: 2-3x fewer lines of code compared to Java',
      'High safety through immutable collections and sound static typing',
      'Zero-cost interoperability with the entire massive Java/JVM ecosystem',
      'Industry standard for Big Data engineering (Apache Spark)',
      'Expressive pattern matching and case classes make complex business logic clean',
      'Concurrency friendliness: immutable data eliminates multi-threaded race conditions by design',
    ],
    modelAnswer:
      "The major advantages of Scala include:\n- Conciseness & Readability: Eliminates boilerplate (such as getters, setters, equals, hashCode) via case classes and type inference, typically requiring one-third the code of Java.\n- Inherent Concurrency Safety: Emphasizes immutable data structures and pure functions, eliminating shared mutable state and thread concurrency bugs by design.\n- Ecosystem Leverage: Directly reuses any Java library, maven dependency, or enterprise JVM tooling (logging, profiling, APM).\n- Dominance in Big Data: Native language of Apache Spark, Delta Lake, and Kafka streaming pipelines.\n- Expressiveness: Powerful pattern matching, algebraic data types, and traits enable elegant domain modeling.",
  },
  {
    id: 'scala-bas-5',
    round: 2,
    roundTitle: 'Round 2 — Scala Basics, JVM & Architecture',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is the difference between Scala and Java?',
    expectedKeypoints: [
      'Paradigms: Scala was built from day one as a unified OOP + FP language; Java originated as pure imperative OOP (adding lambda features later in Java 8+)',
      'Type System: Scala has a unified hierarchy where primitive types (`Int`, `Double`) are objects inheriting from `AnyVal`; Java has separate primitive types (`int`) and boxed wrappers (`Integer`)',
      'Syntax: In Scala, almost everything is an expression that returns a value (`if`, `match`, code blocks); in Java, control statements are void statements',
      'Boilerplate: Scala provides case classes, primary constructors, and named/default parameters out of the box; Java historically required Lombok or manual record declarations',
      'Immutability: Scala collections default to `scala.collection.immutable`; Java collections default to mutable',
    ],
    modelAnswer:
      "While both run on the JVM, Scala and Java exhibit fundamental architectural differences:\n\n1. Language Design:\n   - Scala was designed from the ground up to synthesize pure functional programming with object-oriented programming.\n   - Java was designed as a class-based imperative OOP language and later backported functional features (Streams, Lambdas in Java 8+).\n\n2. Everything is an Expression:\n   - In Scala, `if-else`, `match-case`, and `{ ... }` blocks are expressions that evaluate to a value.\n   - In Java, `if`, `switch` (prior to switch expressions), and statements produce `void`.\n\n3. Type Hierarchy & Primitives:\n   - Scala has no primitive/wrapper bifurcation; `Int`, `Boolean`, and custom objects all inherit from a single root class `Any`.\n   - Java separates primitives (`int`, `boolean`) from reference types (`java.lang.Object`).\n\n4. Immutability Defaults:\n   - Scala defaults to immutable collections and variables (`val`); mutable collections must be explicitly imported.\n   - Java collections are mutable by default (`java.util.ArrayList`, `HashMap`).\n\n5. Code Conciseness:\n   - Scala case classes provide automatic immutability, `apply`, `unapply`, `copy`, `equals`, and `hashCode` in a single line.",
    codeSnippet:
      "// Scala: concise, immutable case class\ncase class User(id: Long, name: String, email: String)\n\n// Java equivalent requires record (Java 16+) or verbose class with fields, constructor, getters, equals, hashCode, toString",
  },
  {
    id: 'scala-bas-6',
    round: 2,
    roundTitle: 'Round 2 — Scala Basics, JVM & Architecture',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Is Scala purely object-oriented?',
    expectedKeypoints: [
      'Yes, Scala is a pure object-oriented language in the strictest sense',
      'Every value is an object: numbers, booleans, and even functions are instances of classes (`Int`, `Boolean`, `FunctionN`)',
      'Every operation is a method call: `1 + 2` is actually `1.+(2)`',
      'No primitive types exist from the language perspective (the compiler optimizes them to JVM primitives for performance)',
    ],
    modelAnswer:
      "Yes, Scala is a purely object-oriented language. In Scala, every value is an instance of a class, and every operation is a method call. There are no standalone primitive types in the language specification—numbers like `42` are instances of `scala.Int`, and boolean flags are instances of `scala.Boolean`. Even operators like `+` or `*` are regular methods defined on classes; `1 + 2` is syntax sugar for `1.+(2)`. Furthermore, even functions in Scala are objects (instances of `Function0`, `Function1`, `Function2`, etc.). Under the hood, the Scala compiler (`scalac`) optimizes value types to raw JVM primitives for maximum execution speed, but conceptually everything is an object.",
    codeSnippet:
      "val sum = 1 + 2         // Method call sugar\nval explicit = 1.+(2)   // Exact same method invocation on object '1'\nprintln(sum == explicit) // true",
  },
  {
    id: 'scala-bas-7',
    round: 2,
    roundTitle: 'Round 2 — Scala Basics, JVM & Architecture',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Is Scala a functional programming language?',
    expectedKeypoints: [
      'Yes, Scala is a fully-featured, first-class functional programming language',
      'Functions are first-class citizens: can be assigned to variables, passed as parameters, and returned from functions',
      'Rich support for pure functions and referential transparency',
      'Immutable data structures are the default in standard collections',
      'Native algebraic data types (ADTs) with pattern matching',
      'Advanced functional constructs: currying, partial functions, monads (Option, Try, Future), and type classes',
    ],
    modelAnswer:
      "Yes, Scala is a full-fledged functional programming language. In Scala, functions are first-class values: you can assign them to `val` variables, pass them into higher-order functions, and return them dynamically. Scala encourages pure functions (functions with no side effects whose return values depend solely on their inputs). Its standard library emphasizes immutability, providing persistent data structures that guarantee thread safety. Furthermore, Scala provides deep support for functional concepts like currying, partial application, pattern matching, monads (`Option`, `Try`, `Either`, `Future`), and type-level programming supported by libraries like Cats and ZIO.",
  },
  {
    id: 'scala-bas-8',
    round: 2,
    roundTitle: 'Round 2 — Scala Basics, JVM & Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is the Scala compiler?',
    expectedKeypoints: [
      'The compiler program named `scalac`',
      'Translates `.scala` source code files into standard Java `.class` bytecode files',
      'Performs type checking, macro expansion, implicit resolution, and optimization',
      'In Scala 3, the new compiler is named Dotty (based on DOT calculus: Dependent Object Types)',
    ],
    modelAnswer:
      "The Scala compiler (`scalac`) is the tool that parses, type-checks, optimizes, and compiles Scala source code (`.scala`) into standard Java bytecode (`.class` files). Because the resulting bytecode is 100% compliant with the Java Virtual Machine specification, it runs on any standard JVM. In Scala 3, the compiler was completely re-architected under the project name **Dotty**, built on a sound mathematical foundation known as DOT (Dependent Object Types) calculus, providing faster compilation, clearer error messages, and better type inference.",
  },
  {
    id: 'scala-bas-9',
    round: 2,
    roundTitle: 'Round 2 — Scala Basics, JVM & Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is the JVM?',
    expectedKeypoints: [
      'Java Virtual Machine: An abstract computing machine that enables a computer to run compiled Java bytecode',
      'Platform-independent: "Write Once, Run Anywhere"',
      'Provides automated memory management (Generational Garbage Collection), JIT compilation, and thread management',
      'Shared runtime foundation for Java, Scala, Kotlin, Clojure, and Groovy',
    ],
    modelAnswer:
      "The JVM (Java Virtual Machine) is the runtime execution engine that loads, verifies, and executes compiled bytecode instructions. It provides platform independence, allowing code compiled on one operating system to run identically on Linux, Windows, or macOS without recompilation. The JVM provides battle-tested memory management via sophisticated garbage collectors (G1GC, ZGC, Shenandoah), runtime Just-In-Time (JIT) compilation (HotSpot C1/C2 compilers) translating frequently called bytecode into native machine instructions, and robust multi-threaded operating system scheduling.",
  },
  {
    id: 'scala-bas-10',
    round: 2,
    roundTitle: 'Round 2 — Scala Basics, JVM & Architecture',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'How does Scala run on the JVM?',
    expectedKeypoints: [
      '1. Code written in `.scala` files',
      '2. `scalac` compiles Scala source into standard JVM `.class` bytecode files',
      '3. Bytecode is packaged into a JAR along with the `scala-library.jar` standard library runtime',
      '4. The JVM executes the bytecode just like standard Java bytecode, utilizing the JIT compiler and garbage collector',
    ],
    modelAnswer:
      "Scala runs on the JVM through a straightforward compilation and execution pipeline:\n1. Compilation: The developer writes code in `.scala` files. Running `scalac` (or build tools like `sbt`, Mill, or Maven) compiles this code into standard Java `.class` files containing JVM bytecode.\n2. Runtime Dependency: The compiled bytecode references both standard Java runtime classes (`java.lang.*`) and the Scala standard library (`scala-library.jar`).\n3. JVM Execution: When launched (`scala Main` or `java -cp ... Main`), the standard JVM loads the `.class` files, verifies bytecode integrity, executes instructions, and leverages HotSpot JIT optimization just as it would for native Java programs.",
  },
  {
    id: 'scala-bas-11',
    round: 2,
    roundTitle: 'Round 2 — Scala Basics, JVM & Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are expressions in Scala?',
    expectedKeypoints: [
      'In Scala, almost every syntactic construct is an expression that computes and returns a value',
      'Contrasts with imperative statements that only perform side effects and return nothing',
      '`if-else` blocks, `{ ... }` code blocks, and `match` constructs are all expressions',
      'Enables clean functional composition and eliminates mutable temporary variables',
    ],
    modelAnswer:
      "In Scala, virtually every construct is an **expression** that evaluates to a value, rather than a statement that merely executes a side effect. For example, an `if-else` construct in Scala evaluates to the result of whichever branch was executed and can be directly assigned to a `val`. Similarly, a multi-line code block enclosed in `{ ... }` evaluates to the value of its final expression. Expressions make code more declarative, concise, and eliminate the need for mutable temporary variables.",
    codeSnippet:
      "// if-else is an expression that returns a value\nval status = if (score >= 60) \"Passed\" else \"Failed\"\n\n// A block {} is an expression evaluating to the last line\nval area = {\n  val radius = 5.0\n  3.14159 * radius * radius\n}",
  },
  {
    id: 'scala-bas-12',
    round: 2,
    roundTitle: 'Round 2 — Scala Basics, JVM & Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is type inference?',
    expectedKeypoints: [
      'The ability of the Scala compiler to automatically deduce the static type of an expression at compile time',
      'Enables concise code without sacrificing static type safety',
      'Types can still be annotated explicitly (`val x: Int = 10`)',
      'Public API method signatures and recursive methods still require explicit return types for clarity and safety',
    ],
    modelAnswer:
      "Type inference is Scala's ability to automatically determine and verify the type of an expression at compile time without requiring the programmer to explicitly write the type. For example, in `val message = \"Hello\"`, the compiler analyzes the right-hand literal and infers that `message` is of type `java.lang.String`. Scala is still 100% statically typed; once inferred, the type is immutable and strictly enforced. Best practices suggest letting Scala infer local variables while explicitly declaring return types on public library methods and recursive functions.",
    codeSnippet:
      "val number = 42              // Inferred as Int\nval list = List(1, 2, 3)     // Inferred as List[Int]\n// number = \"Scala\"         // Compile error: type mismatch",
  },
  {
    id: 'scala-bas-13',
    round: 2,
    roundTitle: 'Round 2 — Scala Basics, JVM & Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a REPL in Scala?',
    expectedKeypoints: [
      'REPL stands for Read-Eval-Print Loop',
      'Interactive command-line shell launched by typing `scala` in terminal',
      'Reads Scala expressions, evaluates them on the JVM, prints the resulting type and value, and loops',
      'Essential for rapid prototyping, testing API snippets, and interactive learning',
    ],
    modelAnswer:
      "REPL stands for Read-Eval-Print Loop. It is an interactive command-line environment launched by running `scala` (or `sbt console`). In the REPL, you can type Scala expressions, and the shell will compile them on the fly, execute them on the JVM, and instantly print the evaluated result along with its inferred type. It is widely used for prototyping algorithms, exploring library APIs, and testing functional transformations without having to create and compile a standalone project.",
  },
  {
    id: 'scala-bas-14',
    round: 2,
    roundTitle: 'Round 2 — Scala Basics, JVM & Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are immutable and mutable variables?',
    expectedKeypoints: [
      'Immutable variables (`val`): Bound to a value once and cannot be reassigned (read-only reference)',
      'Mutable variables (`var`): Can be reassigned to different values of the same type throughout their lifecycle',
      'Idiomatic Scala strongly favors `val` to avoid race conditions and simplify program reasoning',
      'Immutability applies to the reference; whether the referenced object itself is immutable depends on its class',
    ],
    modelAnswer:
      "In Scala, variables are classified by whether their reference can be changed after assignment:\n1. Immutable Variables (`val`):\n   Declared using the `val` keyword (short for 'value'). Once assigned, a `val` cannot be reassigned to another value. It is strictly read-only, equivalent to `final` in Java.\n2. Mutable Variables (`var`):\n   Declared using the `var` keyword (short for 'variable'). A `var` can be reassigned to new values of the same type.\n\nIdiomatic Scala strongly prefers `val` because immutability prevents bugs in concurrent systems and makes functions referentially transparent.",
    codeSnippet:
      "val immutableName = \"Alice\"\n// immutableName = \"Bob\" // Compile error: Reassignment to val\n\nvar mutableCount = 0\nmutableCount = 1         // Perfectly valid",
  },
  {
    id: 'scala-bas-15',
    round: 2,
    roundTitle: 'Round 2 — Scala Basics, JVM & Architecture',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between val, var, and def.',
    expectedKeypoints: [
      '`val`: Evaluated ONCE at the moment of definition (eager evaluation); cannot be reassigned',
      '`var`: Evaluated immediately and CAN be reassigned to a new value of the same type',
      '`def`: Evaluated ON EVERY CALL (lazy by nature); defines a method that re-executes its body each time it is invoked',
      'Performance and semantics: `val` stores the result in memory; `def` recalculates on demand without consuming field memory',
    ],
    modelAnswer:
      "The differences between `val`, `var`, and `def` in Scala are:\n\n1. `val` (Immutable Value):\n   - Eagerly evaluated once at definition time.\n   - Stored in memory as a field.\n   - Cannot be reassigned.\n\n2. `var` (Mutable Variable):\n   - Eagerly evaluated upon initialization.\n   - Stored in memory as a mutable field.\n   - Can be reassigned to new values.\n\n3. `def` (Method Definition):\n   - Evaluated lazily on **every single invocation**.\n   - Does not allocate storage for a cached value; executes the method body whenever called.\n   - Can take parameter lists, unlike `val` and `var`.",
    codeSnippet:
      "val cachedTime: Long = System.currentTimeMillis() // Evaluated once\ndef dynamicTime: Long = System.currentTimeMillis() // Evaluated on every call\n\nprintln(cachedTime == cachedTime)   // true\nThread.sleep(10)\nprintln(dynamicTime == dynamicTime) // false! Re-evaluated each time",
  },

  // ==========================================
  // ROUND 3: Data Types & Variables
  // ==========================================
  {
    id: 'scala-type-1',
    round: 3,
    roundTitle: 'Round 3 — Unified Type System & Variables',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are the basic data types in Scala?',
    expectedKeypoints: [
      'Numeric: `Byte`, `Short`, `Int`, `Long`, `Float`, `Double`',
      'Character & Text: `Char`, `String` (wraps `java.lang.String`)',
      'Boolean: `Boolean` (`true` and `false`)',
      'Special: `Unit` (equivalent to void, singleton value `()`)',
      'All basic value types inherit directly from `AnyVal` and are objects in Scala',
    ],
    modelAnswer:
      "Scala provides standard basic data types that correspond to JVM primitives, but with object-oriented semantics:\n- Integers: `Byte` (8-bit), `Short` (16-bit), `Int` (32-bit), `Long` (64-bit).\n- Floating-Point: `Float` (32-bit IEEE 754), `Double` (64-bit IEEE 754).\n- Characters: `Char` (16-bit unsigned Unicode).\n- Strings: `String` (directly uses `java.lang.String`, enhanced with `StringOps`).\n- Boolean: `Boolean` (`true` or `false`).\n- Unit: `Unit`, representing absence of a value with a single instance `()`.\nAll numeric, boolean, char, and unit types are subclasses of `AnyVal`.",
  },
  {
    id: 'scala-type-2',
    round: 3,
    roundTitle: 'Round 3 — Unified Type System & Variables',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is Any?',
    expectedKeypoints: [
      'The universal supertype of ALL types in the Scala type system (root of the type hierarchy)',
      'Every class in Scala directly or indirectly inherits from `Any`',
      'Defines universal methods: `==`, `!=`, `equals`, `hashCode`, `toString`, `isInstanceOf`, `asInstanceOf`',
      'Has two direct children: `AnyVal` (value types) and `AnyRef` (reference types)',
    ],
    modelAnswer:
      "In Scala, `Any` is the absolute root of the entire type hierarchy. Every single type in Scala—including primitive numbers, booleans, strings, user-defined classes, and collections—is a subtype of `Any`. It defines universal methods available on every Scala entity, including `==`, `!=`, `equals()`, `hashCode()`, `toString()`, `isInstanceOf[T]`, and `asInstanceOf[T]`. `Any` has exactly two direct subclasses: `AnyVal` (for value types) and `AnyRef` (for reference types).",
  },
  {
    id: 'scala-type-3',
    round: 3,
    roundTitle: 'Round 3 — Unified Type System & Variables',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is AnyVal?',
    expectedKeypoints: [
      'The root class for all VALUE types in Scala',
      'Encompasses 9 built-in types: `Byte`, `Short`, `Int`, `Long`, `Float`, `Double`, `Char`, `Boolean`, and `Unit`',
      'Represented as unboxed primitive values at runtime on the JVM for peak performance',
      'Developers can extend `AnyVal` to create custom Value Classes that avoid heap allocation overhead',
    ],
    modelAnswer:
      "`AnyVal` is the supertype of all value types in Scala. It encompasses the 9 standard built-in types: `Byte`, `Short`, `Int`, `Long`, `Float`, `Double`, `Char`, `Boolean`, and `Unit`. Although they behave like full objects in Scala code, `scalac` compiles them directly into native JVM unboxed primitive types (such as primitive Java `int` or `boolean`) to eliminate heap allocation overhead. Developers can also define custom Value Classes (`class Meter(val v: Double) extends AnyVal`) that provide type safety at compile time without allocating heap objects at runtime.",
  },
  {
    id: 'scala-type-4',
    round: 3,
    roundTitle: 'Round 3 — Unified Type System & Variables',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is AnyRef?',
    expectedKeypoints: [
      'The root class for all REFERENCE types in Scala',
      'Direct alias for `java.lang.Object` on the JVM',
      'All user-defined classes and non-value types inherit from `AnyRef`',
      'Can be assigned `null` (since `Null` is a subtype of `AnyRef`)',
    ],
    modelAnswer:
      "`AnyRef` is the root superclass of all reference types in Scala. On the JVM, `AnyRef` is an exact alias for `java.lang.Object`. All classes defined by developers (unless they extend `AnyVal`) and all standard collection classes (`List`, `Map`, `String`) are subtypes of `AnyRef`. Unlike `AnyVal`, types inheriting from `AnyRef` reside on the JVM heap, participate in garbage collection, and can hold a `null` reference.",
  },
  {
    id: 'scala-type-5',
    round: 3,
    roundTitle: 'Round 3 — Unified Type System & Variables',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'What is Nothing?',
    expectedKeypoints: [
      'The absolute BOTTOM type of the entire Scala type system',
      'Subtype of EVERY other type (both `AnyVal` and `AnyRef`)',
      'Has ZERO instances (no object of type `Nothing` can ever exist)',
      'Signals computations that NEVER return normally (e.g., throwing an exception, infinite loops, empty collections like `Nil: List[Nothing]`)',
    ],
    modelAnswer:
      "`Nothing` is the bottom type of Scala's type system. It is a subtype of literally every other type in Scala—including `Int`, `String`, custom classes, and `Any`. There are no instances or values of type `Nothing`. It serves two critical type-theoretic functions:\n1. Non-returning signals: Methods that never return normally (e.g., `sys.error(\"boom\")`, which throws an exception) have return type `Nothing`. Because `Nothing` is a subtype of everything, you can use `throw new Exception()` anywhere a specific type is required without type mismatch errors.\n2. Covariant empty collections: An empty list `Nil` has type `List[Nothing]`. Because `List[+A]` is covariant, `Nil` can safely act as a `List[String]`, `List[Int]`, or `List[User]`.",
    codeSnippet:
      "def fail(msg: String): Nothing = throw new RuntimeException(msg)\n\n// Allowed because Nothing is a subtype of Int\nval number: Int = if (true) 42 else fail(\"Invalid condition\")",
  },
  {
    id: 'scala-type-6',
    round: 3,
    roundTitle: 'Round 3 — Unified Type System & Variables',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is Null?',
    expectedKeypoints: [
      'A special subtype of all reference types (`AnyRef`)',
      'Has exactly one instance: `null`',
      'Cannot be assigned to value types (`AnyVal` like `Int` or `Boolean`)',
      'Discouraged in idiomatic Scala in favor of `Option[T]`',
    ],
    modelAnswer:
      "In Scala, `Null` is a type whose sole instance is the literal `null`. It is a subtype of all reference types (`AnyRef`), meaning you can assign `null` to any reference variable (e.g. `val s: String = null`). However, `Null` is NOT a subtype of `AnyVal`, so assigning `null` to an `Int` or `Boolean` causes a compile error. Idiomatic Scala strongly discourages the use of `null`, preferring `Option[T]` to handle optionality safely without `NullPointerExceptions`.",
  },
  {
    id: 'scala-type-7',
    round: 3,
    roundTitle: 'Round 3 — Unified Type System & Variables',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is Unit?',
    expectedKeypoints: [
      'Represents the absence of a meaningful value; equivalent to `void` in Java/C++',
      'Unlike `void`, `Unit` is a real object type with exactly one singleton value written as `()` (empty parentheses)',
      'Subtype of `AnyVal`',
      'Used as the return type for side-effecting methods like `println`',
    ],
    modelAnswer:
      "`Unit` is a subtype of `AnyVal` that corresponds to `void` in Java. However, unlike `void` (which is a primitive keyword that cannot be used as a type argument), `Unit` is a legitimate type that has exactly one singleton instance: the empty tuple `()`. Any method executed purely for side effects (like writing to a database, logging, or printing to the console) has a return type of `Unit`.",
    codeSnippet:
      "def logMessage(msg: String): Unit = {\n  println(s\"LOG: $msg\")\n}\n\nval result: Unit = logMessage(\"Started\")\nprintln(result == ()) // true",
  },
  {
    id: 'scala-type-8',
    round: 3,
    roundTitle: 'Round 3 — Unified Type System & Variables',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between Any, AnyVal, and AnyRef.',
    expectedKeypoints: [
      '`Any`: Root of the entire hierarchy; supertype of all types',
      '`AnyVal`: Supertype of all value/primitive types (`Int`, `Double`, `Boolean`, `Unit`); unboxed at runtime',
      '`AnyRef`: Supertype of all reference types; alias for `java.lang.Object`; allocated on the heap',
    ],
    modelAnswer:
      "Summary of Scala's top-level type hierarchy:\n- `Any`: The supreme root superclass of everything in Scala. Both `AnyVal` and `AnyRef` inherit from `Any`.\n- `AnyVal`: Subtype of `Any` representing value types (numbers, booleans, chars, `Unit`, and user-defined value classes). Compiled to efficient JVM primitives without heap allocation overhead.\n- `AnyRef`: Subtype of `Any` representing reference types (all user classes, collections, and Java objects). Corresponds directly to `java.lang.Object` on the JVM and lives on the managed heap.",
  },
  {
    id: 'scala-type-9',
    round: 3,
    roundTitle: 'Round 3 — Unified Type System & Variables',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is type casting in Scala?',
    expectedKeypoints: [
      'Explicit conversion using `.asInstanceOf[T]` for reference casting',
      'Conversion between numeric types using dedicated methods: `.toInt`, `.toDouble`, `.toLong`',
      'Type checking performed safely using `.isInstanceOf[T]` or pattern matching',
      'Prefer pattern matching over raw `asInstanceOf` to prevent `ClassCastException`',
    ],
    modelAnswer:
      "Type casting in Scala refers to converting an expression from one type to another:\n1. Numeric Type Conversion: Numeric value types provide safe explicit conversion methods like `.toInt`, `.toLong`, `.toDouble`, and `.toByte`.\n2. Reference Casting: To cast an object to a target reference type, you invoke `obj.asInstanceOf[TargetType]`. If the object is not compatible, it throws a `ClassCastException` at runtime.\n3. Safe Type Checking: Idiomatic Scala avoids `asInstanceOf` and instead uses pattern matching with typed cases (`case s: String => ...`) or `obj.isInstanceOf[T]`.",
    codeSnippet:
      "val num: Double = 99.7\nval intVal: Int = num.toInt // 99\n\nval obj: Any = \"Scala\"\nval str: String = obj.asInstanceOf[String] // Reference cast",
  },
  {
    id: 'scala-type-10',
    round: 3,
    roundTitle: 'Round 3 — Unified Type System & Variables',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is type inference in Scala?',
    expectedKeypoints: [
      'Local type inference: Compiler uses flow analysis to determine types from context',
      'Infers variable types, collection element types, and method return types',
      'Limitations: Cannot infer recursive method return types or overloaded parameter types',
    ],
    modelAnswer:
      "Type inference in Scala is a compile-time feature where the compiler automatically determines the static types of expressions without explicit type annotations. Scala uses a local type inference algorithm based on Hindley-Milner principles adapted for subtyping. It deduces types for `val` definitions, anonymous functions, and collection types. However, recursive functions require an explicit return type because the compiler cannot determine the base case return type ahead of completing its traversal.",
  },

  // ==========================================
  // ROUND 4: Control Statements
  // ==========================================
  {
    id: 'scala-ctrl-1',
    round: 4,
    roundTitle: 'Round 4 — Control Flow & Pattern Matching',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How does if-else work in Scala?',
    expectedKeypoints: [
      '`if-else` is an expression that returns a value',
      'Format: `val result = if (condition) val1 else val2`',
      'Replaces the need for a separate ternary operator (`?:`) found in Java and C++',
      'If branches return different types, the resulting type is inferred as their lowest common supertype (LUB)',
    ],
    modelAnswer:
      "In Scala, `if-else` is an expression rather than a statement. This means it evaluates to a result and returns a value. Because `if-else` yields a value, it replaces the ternary operator (`?:`) found in Java. If both branches evaluate to compatible types, the variable receives that type; if branches return different types, the compiler infers the Least Upper Bound (LUB) common supertype.",
    codeSnippet:
      "val age = 20\n// if-else as expression returning a String\nval eligibility = if (age >= 18) \"Adult\" else \"Minor\"\nprintln(eligibility) // \"Adult\"",
  },
  {
    id: 'scala-ctrl-2',
    round: 4,
    roundTitle: 'Round 4 — Control Flow & Pattern Matching',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'How is if-else different from Java?',
    expectedKeypoints: [
      'In Scala, `if-else` is an EXPRESSION that evaluates to a value; in Java, `if-else` is a statement returning void',
      'Java requires the ternary operator `? :` for inline assignment; Scala uses `if (...) a else b` natively',
      'Missing `else` branch in Scala yields `Unit` (`()`); Java does not allow `if` to participate in assignments',
    ],
    modelAnswer:
      "The fundamental difference is that in Java, `if-else` is a statement that does not return a value. In Java, to assign a conditional value inline, you must use the ternary operator (`String res = (x > 0) ? \"pos\" : \"neg\";`). In Scala, `if-else` is an expression that always returns a value, rendering the ternary operator unnecessary. Furthermore, if you omit the `else` branch in Scala, the expression returns `Unit` (`()`).",
  },
  {
    id: 'scala-ctrl-3',
    round: 4,
    roundTitle: 'Round 4 — Control Flow & Pattern Matching',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a for loop?',
    expectedKeypoints: [
      'Iterates over collections or ranges using the generator syntax `for (i <- 1 to 5)`',
      'Supports multiple generators, guards (`if` filters), and local variable definitions',
      'Under the hood, a standard `for` loop desugars into `.foreach()` calls',
    ],
    modelAnswer:
      "A `for` loop in Scala iterates over a range or collection using the `<-` generator symbol (e.g. `for (x <- list)`). Scala's for loops are far more powerful than traditional Java loops: you can combine multiple generators to create nested iterations and include conditional guards to filter elements. Under the hood, a standard `for` loop that performs side effects is translated by the compiler into `.foreach()` method calls.",
    codeSnippet:
      "// Range iteration with a guard filter\nfor {\n  i <- 1 to 10\n  if i % 2 == 0\n} println(s\"Even: $i\")",
  },
  {
    id: 'scala-ctrl-4',
    round: 4,
    roundTitle: 'Round 4 — Control Flow & Pattern Matching',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a while loop?',
    expectedKeypoints: [
      'Imperative pre-test loop that executes as long as a boolean condition remains true',
      'Always returns `Unit` (`()`)',
      'Discouraged in idiomatic functional Scala because it requires mutable `var` state to terminate',
    ],
    modelAnswer:
      "A `while` loop is an imperative control loop that executes its body as long as its boolean condition evaluates to `true`. Like `while` loops in Java, it returns `Unit`. Because a `while` loop requires mutable variables (`var`) to update state and eventually break the condition, it is rarely used in idiomatic functional Scala, where recursion and collection combinators (`fold`, `map`) are preferred.",
  },
  {
    id: 'scala-ctrl-5',
    round: 4,
    roundTitle: 'Round 4 — Control Flow & Pattern Matching',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a do-while loop?',
    expectedKeypoints: [
      'Post-test loop: executes body first, then checks the boolean condition',
      'Guaranteed to run at least once',
      'Returns `Unit`',
      '(Note: `do-while` was dropped in Scala 3 in favor of `while` constructs)',
    ],
    modelAnswer:
      "A `do-while` loop is a post-condition loop that executes its block once before testing the boolean condition. If the condition remains true, it repeats execution. It always returns `Unit`. Note that in Scala 3, the `do-while` syntax was deprecated and removed from the language grammar to streamline syntax; looping in Scala 3 is accomplished via `while`, tail recursion, or collection transformations.",
  },
  {
    id: 'scala-ctrl-6',
    round: 4,
    roundTitle: 'Round 4 — Control Flow & Pattern Matching',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a for-yield expression?',
    expectedKeypoints: [
      'A For-Comprehension: transforms collections and constructs new collections using the `yield` keyword',
      'Desugars into chained `.flatMap()`, `.map()`, and `.withFilter()` calls',
      'Works with any monadic type implementing `flatMap` and `map` (List, Option, Future, Try)',
      'Cornerstone of clean, readable monadic functional programming in Scala',
    ],
    modelAnswer:
      "A `for-yield` expression (also known as a **For-Comprehension**) is a functional construct that generates and returns a new collection or monadic structure. Unlike a standard `for` loop (which returns `Unit`), adding `yield` produces a new collection containing the evaluated results. Crucially, the Scala compiler translates for-comprehensions directly into calls to `flatMap`, `map`, and `withFilter`. This makes for-comprehensions the primary syntax for sequencing asynchronous `Future` computations or unwrapping nested `Option` structures cleanly.",
    codeSnippet:
      "val numbers = List(1, 2, 3)\n// For-comprehension returning a new List\nval doubled = for (n <- numbers) yield n * 2\n// doubled is List(2, 4, 6)\n\n// Monadic composition with Option\nval opt1 = Some(10)\nval opt2 = Some(20)\nval sum = for {\n  a <- opt1\n  b <- opt2\n} yield a + b // Some(30)",
  },
  {
    id: 'scala-ctrl-7',
    round: 4,
    roundTitle: 'Round 4 — Control Flow & Pattern Matching',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is pattern matching?',
    expectedKeypoints: [
      'A powerful mechanism for checking a value against patterns and decomposing data structures',
      'Extends beyond simple value matching to type tests, case class extraction, tuple deconstruction, and sequence matching',
      'Exhaustiveness checking: Compiler warns if all possible subtypes/cases are not covered',
      'Implemented using `expr match { case pattern => ... }`',
    ],
    modelAnswer:
      "Pattern matching is one of Scala's most celebrated features. It allows inspecting and decomposing values against structural patterns using the `match` keyword. Far more versatile than Java's traditional `switch`, pattern matching supports:\n1. Constant matching: matching numbers or strings.\n2. Variable binding: capturing matched parts.\n3. Type matching: checking and smart-casting types (`case s: String => s.length`).\n4. Case class destructuring: extracting inner fields via `unapply` extractors.\n5. Sequence matching: matching lists by head and tail (`case head :: tail => ...`).\n6. Exhaustiveness checking: the compiler flags missing cases on sealed hierarchies.",
    codeSnippet:
      "def describe(x: Any): String = x match {\n  case 0 => \"Zero\"\n  case s: String => s\"String of length ${s.length}\"\n  case List(1, _*) => \"List starting with 1\"\n  case (a, b) => s\"Tuple with $a and $b\"\n  case _ => \"Something else\"\n}",
  },
  {
    id: 'scala-ctrl-8',
    round: 4,
    roundTitle: 'Round 4 — Control Flow & Pattern Matching',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How does match-case work?',
    expectedKeypoints: [
      'Evaluates expression and matches top-to-bottom against `case` clauses',
      'First matching case is executed and its result is returned (no fall-through)',
      'Wildcard `_` acts as default catch-all case',
      'Throws `MatchError` at runtime if no case matches and no default is provided',
    ],
    modelAnswer:
      "In Scala, `match-case` takes an expression and compares it sequentially from top to bottom against specified `case` patterns. As soon as a match is found, the associated expression is executed and its value is returned. There is **no fall-through** (meaning no `break` keyword is needed). If no case matches and there is no wildcard default case (`case _ =>`), Scala raises a runtime `scala.MatchError`.",
  },
  {
    id: 'scala-ctrl-9',
    round: 4,
    roundTitle: 'Round 4 — Control Flow & Pattern Matching',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a guard in pattern matching?',
    expectedKeypoints: [
      'An `if` condition appended to a `case` pattern clause: `case pattern if condition =>`',
      'The case only matches if the structural pattern matches AND the guard condition evaluates to true',
      'Allows fine-grained predicate filtering without nested `if` statements',
    ],
    modelAnswer:
      "A pattern guard is an `if` expression attached to a `case` clause (e.g. `case n: Int if n > 0 => ...`). The case branch is only taken if the structural pattern matches AND the boolean guard evaluates to `true`. If the guard evaluates to false, Scala continues checking the subsequent case patterns.",
    codeSnippet:
      "def categorizeNumber(n: Int): String = n match {\n  case x if x < 0 => \"Negative\"\n  case x if x == 0 => \"Zero\"\n  case x if x % 2 == 0 => \"Positive Even\"\n  case _ => \"Positive Odd\"\n}",
  },
  {
    id: 'scala-ctrl-10',
    round: 4,
    roundTitle: 'Round 4 — Control Flow & Pattern Matching',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between match and switch in Java.',
    expectedKeypoints: [
      'Return Value: Scala `match` is an expression returning a value; Java classic `switch` was a statement',
      'Fall-Through: Scala `match` never falls through; Java `switch` historically required `break`',
      'Types: Java switch was limited to primitives, enums, and Strings; Scala `match` matches ANY type, case classes, tuples, collections, and custom extractors',
      'Deconstruction: Scala `match` unpacks fields inside case classes; Java traditional switch cannot',
    ],
    modelAnswer:
      "The differences between Scala's `match` and Java's classic `switch` are:\n\n1. Expression vs Statement:\n   - Scala `match` is an expression that yields a value.\n   - Java `switch` (prior to Java 14 switch expressions) was an imperative statement that did not return values.\n\n2. Fall-Through Behavior:\n   - Scala `match` never falls through to the next case; no `break` statements are needed.\n   - Java switch falls through automatically unless explicitly halted with `break`.\n\n3. Pattern Scope:\n   - Java switch historically supported only integers, strings, and enums.\n   - Scala `match` supports arbitrary types, case classes, regular expressions, collection shapes, tuple destructuring, and pattern guards.",
  },

  // ==========================================
  // ROUND 5: Functions
  // ==========================================
  {
    id: 'scala-fn-1',
    round: 5,
    roundTitle: 'Round 5 — Methods, Functions, Closures & Currying',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a function in Scala?',
    expectedKeypoints: [
      'A first-class object that is an instance of a `FunctionN` trait (e.g., `Function1`, `Function2`)',
      'Can be assigned to variables (`val`), stored in data structures, passed as parameters, and returned',
      'Invoked using its `apply` method: `myFunc(arg)` calls `myFunc.apply(arg)`',
    ],
    modelAnswer:
      "In Scala, a function is a first-class object that implements one of the built-in `FunctionN` traits (from `Function0` to `Function22`). Because functions are real objects, they can be bound to `val` variables, passed into higher-order functions, and returned from other functions. Calling a function with parentheses `f(x)` is syntactic sugar for invoking its `apply` method (`f.apply(x)`).",
    codeSnippet:
      "// Function assigned to a val\nval square: Int => Int = (x: Int) => x * x\nprintln(square(5))        // 25\nprintln(square.apply(5))  // 25 (under the hood)",
  },
  {
    id: 'scala-fn-2',
    round: 5,
    roundTitle: 'Round 5 — Methods, Functions, Closures & Currying',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a method?',
    expectedKeypoints: [
      'A member of a class, trait, or object defined using the `def` keyword',
      'Belongs to its enclosing class instance and is stored in bytecode as a Java method',
      'Not a first-class object on its own (until converted into a function via eta-expansion)',
    ],
    modelAnswer:
      "A method in Scala is a member of a class, trait, or object defined using the `def` keyword. In bytecode, methods compile directly into standard Java methods on the host class. Unlike functions, methods are not objects on their own and do not have an `apply` method. However, when passed to a higher-order function, Scala automatically converts a method into a function object through a process called **eta-expansion**.",
  },
  {
    id: 'scala-fn-3',
    round: 5,
    roundTitle: 'Round 5 — Methods, Functions, Closures & Currying',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between function and method.',
    expectedKeypoints: [
      'Definition: Methods are defined with `def` as members of a class/object; Functions are first-class objects (instances of `FunctionN`) assigned to `val` or written as anonymous literals',
      'Memory: Methods do not allocate heap objects when defined; Function objects are instances allocated on the heap',
      'Eta-Expansion: Methods can be converted into functions using `_` or automatically by compiler context',
      'Parameters: Methods can have multiple parameter lists (curried), type parameters, or implicit parameters; Functions cannot have type parameters',
    ],
    modelAnswer:
      "The differences between methods and functions in Scala are:\n\n1. Object Status:\n   - A method (`def m(x: Int): Int = ...`) is a member of a class/object. It is not an object.\n   - A function (`val f = (x: Int) => ...`) is a first-class object implementing `Function1[Int, Int]`.\n\n2. Eta-Expansion:\n   - A method can be converted into a function object using eta-expansion (e.g., `val f = m _` or automatically when passed to higher-order functions).\n\n3. Signatures:\n   - Methods can take type parameters (`def m[T](x: T)`), implicit parameters, and multiple parameter lists.\n   - Function objects cannot declare type parameters directly.",
  },
  {
    id: 'scala-fn-4',
    round: 5,
    roundTitle: 'Round 5 — Methods, Functions, Closures & Currying',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is an anonymous function?',
    expectedKeypoints: [
      'A function without a name (also known as a function literal or lambda)',
      'Syntax: `(params) => expression`',
      'Can be written concisely using placeholder syntax: `_ * 2`',
    ],
    modelAnswer:
      "An anonymous function (or function literal) is a function defined without a name. It is written using the arrow syntax: `(x: Int) => x * 2`. Anonymous functions are commonly passed directly into collection transformers like `.map()` or `.filter()`. When parameter references appear only once in the function body, Scala permits the shorthand placeholder syntax `_ * 2`.",
    codeSnippet:
      "val list = List(1, 2, 3)\n// Explicit anonymous function\nlist.map((x: Int) => x * 2)\n// Placeholder shorthand equivalent\nlist.map(_ * 2)",
  },
  {
    id: 'scala-fn-5',
    round: 5,
    roundTitle: 'Round 5 — Methods, Functions, Closures & Currying',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a lambda expression?',
    expectedKeypoints: [
      'Another term for an anonymous function literal',
      'Represents a mathematical lambda abstraction from lambda calculus',
      'Compiles to an instance of `FunctionN` or a JVM invokedynamic instruction',
    ],
    modelAnswer:
      "A lambda expression in Scala is another name for an anonymous function literal (e.g., `(a: Int, b: Int) => a + b`). Derived from Alonzo Church's lambda calculus, it allows defining inline, nameless functional transformations. Under the hood, modern Scala compiles lambda expressions into lightweight JVM `invokedynamic` calls.",
  },
  {
    id: 'scala-fn-6',
    round: 5,
    roundTitle: 'Round 5 — Methods, Functions, Closures & Currying',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a higher-order function?',
    expectedKeypoints: [
      'A function that takes one or more functions as arguments, or returns a function as its result',
      'Fundamental to functional programming; enables declarative data transformations',
      'Examples: `map`, `filter`, `flatMap`, `reduce`, `fold`',
    ],
    modelAnswer:
      "A higher-order function (HOF) is a function or method that does at least one of the following:\n1. Accepts one or more functions as parameters (e.g., `list.filter(x => x > 0)`).\n2. Returns a function as its result.\nHigher-order functions enable abstracting common patterns of computation away from manual loops into reusable declarative logic.",
    codeSnippet:
      "// Accepts a function 'op' as parameter\ndef applyOperation(x: Int, y: Int, op: (Int, Int) => Int): Int = op(x, y)\n\nval sum = applyOperation(5, 3, _ + _)      // 8\nval product = applyOperation(5, 3, _ * _)  // 15",
  },
  {
    id: 'scala-fn-7',
    round: 5,
    roundTitle: 'Round 5 — Methods, Functions, Closures & Currying',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a first-class function?',
    expectedKeypoints: [
      'Means functions are treated as first-class citizens in the language',
      'Can be stored in variables, passed as arguments, returned from other functions, and stored in collections',
      'Distinguishes functional languages from older languages where functions were only procedures',
    ],
    modelAnswer:
      "In Scala, functions are first-class citizens. This means functions enjoy all the rights and capabilities of any regular value: they have types, can be assigned to `val` or `var` variables, passed as parameters to other functions, returned as output from functions, and stored in arrays or collections.",
  },
  {
    id: 'scala-fn-8',
    round: 5,
    roundTitle: 'Round 5 — Methods, Functions, Closures & Currying',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a pure function?',
    expectedKeypoints: [
      'Determinism: Always produces the identical output given the identical inputs',
      'No Side Effects: Does not mutate external state, perform network/disk I/O, or throw exceptions',
      'Enables referential transparency, parallelization, and easy testing',
    ],
    modelAnswer:
      "A pure function is a function that satisfies two conditions:\n1. Determinism: For the same input arguments, it will always return the exact same output.\n2. No Side Effects: It causes no observable changes to external program state (does not mutate global variables, write to disk, make network calls, or throw unmanaged exceptions).\nPure functions make programs modular, straightforward to test, and trivially safe to execute concurrently across multiple threads without locking.",
  },
  {
    id: 'scala-fn-9',
    round: 5,
    roundTitle: 'Round 5 — Methods, Functions, Closures & Currying',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are default parameters?',
    expectedKeypoints: [
      'Parameters that specify a fallback default value in the method signature',
      'Syntax: `def connect(host: String = "localhost", port: Int = 8080)`',
      'Caller can omit default parameters when calling the method',
    ],
    modelAnswer:
      "Default parameters allow method signatures to provide fallback values for arguments. If the caller does not provide an argument for that parameter, the default value is automatically substituted. This drastically reduces the need for overloaded methods.",
    codeSnippet:
      "def createConnection(host: String = \"localhost\", port: Int = 8080): String =\n  s\"Connected to $host:$port\"\n\ncreateConnection()                 // \"Connected to localhost:8080\"\ncreateConnection(\"192.168.1.1\")   // \"Connected to 192.168.1.1:8080\"",
  },
  {
    id: 'scala-fn-10',
    round: 5,
    roundTitle: 'Round 5 — Methods, Functions, Closures & Currying',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are named parameters?',
    expectedKeypoints: [
      'Specifying arguments by parameter name at the call site: `method(name = "value")`',
      'Arguments can be supplied in ANY order when named',
      'Improves readability and eliminates ambiguity when methods take multiple parameters of the same type',
    ],
    modelAnswer:
      "Named parameters allow calling a method by explicitly labeling arguments with their parameter names (e.g., `sendEmail(to = \"user@test.com\", subject = \"Welcome\")`). When using named arguments, the order in which you supply them does not matter. This makes code self-documenting and avoids accidental argument transposition.",
  },
  {
    id: 'scala-fn-11',
    round: 5,
    roundTitle: 'Round 5 — Methods, Functions, Closures & Currying',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a recursive function?',
    expectedKeypoints: [
      'A function that calls itself to solve smaller subproblems until a base condition is reached',
      'Must have a well-defined base case to prevent infinite loops',
      'Requires explicit return type annotation in Scala',
      'Risk of `StackOverflowError` if recursion depth is large (unless tail-optimized)',
    ],
    modelAnswer:
      "A recursive function is a function that calls itself during execution to break a problem down into smaller instances until reaching a terminating base case. In Scala, recursive methods must explicitly declare their return type because the compiler cannot infer types across self-referential calls.",
  },
  {
    id: 'scala-fn-12',
    round: 5,
    roundTitle: 'Round 5 — Methods, Functions, Closures & Currying',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is tail recursion?',
    expectedKeypoints: [
      'A recursive function where the recursive call is the ABSOLUTE LAST operation in the function body',
      'Tail Call Optimization (TCO): The Scala compiler converts tail-recursive calls into an efficient iterative loop in bytecode',
      'Eliminates `StackOverflowError` by reusing the current stack frame',
      'Annotated with `@annotation.tailrec` to force the compiler to verify tail recursion at compile time',
    ],
    modelAnswer:
      "Tail recursion is a form of recursion where the recursive call is the very last expression evaluated before returning from the method (there are no pending operations like addition after the call). When a method is tail-recursive, the Scala compiler applies **Tail Call Optimization (TCO)**, transforming the recursion into an efficient iterative loop in JVM bytecode. This avoids allocating new stack frames, completely eliminating the risk of `StackOverflowError`. Adding the `@annotation.tailrec` annotation instructs the compiler to verify this optimization, producing a compile error if the method cannot be tail-optimized.",
    codeSnippet:
      "import scala.annotation.tailrec\n\n@tailrec\ndef factorial(n: BigInt, acc: BigInt = 1): BigInt = {\n  if (n <= 1) acc\n  else factorial(n - 1, n * acc) // Tail call: nothing left to compute after\n}\n\nprintln(factorial(5)) // 120",
  },
  {
    id: 'scala-fn-13',
    round: 5,
    roundTitle: 'Round 5 — Methods, Functions, Closures & Currying',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a partially applied function?',
    expectedKeypoints: [
      'A function call where some arguments are supplied, leaving other arguments unsupplied',
      'Returns a new function that takes the remaining unsupplied arguments',
      'Created using the underscore `_` wildcard for missing parameters',
      'Distinct from Partial Functions (which are defined only for a subset of inputs)',
    ],
    modelAnswer:
      "A partially applied function is created when you invoke a function providing only a subset of its required arguments, using an underscore `_` as a placeholder for the remaining arguments. The result is a brand-new function that accepts the remaining missing arguments.",
    codeSnippet:
      "def add(a: Int, b: Int): Int = a + b\n\n// Partially applying the first argument '5'\nval addFive: Int => Int = add(5, _)\n\nprintln(addFive(10)) // 15",
  },
  {
    id: 'scala-fn-14',
    round: 5,
    roundTitle: 'Round 5 — Methods, Functions, Closures & Currying',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is currying?',
    expectedKeypoints: [
      'Transforming a function that takes multiple arguments into a chain of functions that each take a single argument',
      'Format: `def func(a: Int)(b: Int): Int` instead of `def func(a: Int, b: Int): Int`',
      'Named after mathematician Haskell Curry',
      'Enables partial application, customized DSLs, and implicit/using parameter segregation',
    ],
    modelAnswer:
      "Currying is the technique of converting a function that takes multiple arguments into a sequence of functions, each taking a single argument. A function `(A, B) => C` becomes `A => B => C`. In Scala, methods can define multiple parameter lists directly: `def add(a: Int)(b: Int) = a + b`. Currying is widely used in Scala for:\n1. Facilitating clean partial application (`val addTen = add(10)`).\n2. Separating explicit data parameters from implicit configuration parameters (`def query(sql: String)(implicit db: Connection)`).\n3. Enhancing type inference across parameter lists.",
    codeSnippet:
      "// Curried method with multiple parameter lists\ndef multiply(x: Int)(y: Int): Int = x * y\n\nval triple = multiply(3) _ // Partially applied\nprintln(triple(4)) // 12",
  },
  {
    id: 'scala-fn-15',
    round: 5,
    roundTitle: 'Round 5 — Methods, Functions, Closures & Currying',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between def and val when defining functions.',
    expectedKeypoints: [
      '`val func = (x: Int) => ...`: Evaluated ONCE at definition time; creates a singleton `FunctionN` object on the heap',
      '`def method(x: Int): Int = ...`: Evaluated ON EVERY CALL; compiles directly to a JVM bytecode method without object allocation',
      'Performance: `def` avoids object instantiation overhead unless converted via eta-expansion',
      'Signatures: `def` supports type parameters and multiple parameter lists; `val` functions do not',
    ],
    modelAnswer:
      "When defining functions in Scala:\n- `val` creates a function object: `val f = (x: Int) => x * 2` allocates an instance of `Function1` on the heap when the `val` is evaluated. Calling `f(5)` invokes `f.apply(5)`.\n- `def` creates a method: `def m(x: Int): Int = x * 2` creates a bytecode method on the enclosing class. No function object is allocated when calling `m(5)`.\nUse `def` by default for performance and flexibility (type parameters, implicits); use `val` when you specifically need to pass a pre-instantiated function object around.",
  },

  // ==========================================
  // ROUND 6: Object-Oriented Programming
  // ==========================================
  {
    id: 'scala-oop-1',
    round: 6,
    roundTitle: 'Round 6 — OOP: Classes, Traits & Case Classes',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a class in Scala?',
    expectedKeypoints: [
      'A blueprint for creating objects, encapsulating state and behavior',
      'Supports primary constructors in the class declaration line: `class User(val name: String)`',
      'Class body acts as the constructor body',
      'Supports auxiliary constructors using `def this(...)`',
    ],
    modelAnswer:
      "A class in Scala is a blueprint for creating objects. Scala features concise primary constructor syntax directly in the class header: `class Person(val name: String, var age: Int)`. Any statements in the class body outside method definitions execute as part of the primary constructor. Additional auxiliary constructors can be defined using `def this(...)`.",
    codeSnippet:
      "class Car(val brand: String, var year: Int) {\n  println(s\"Car created: $brand ($year)\") // Runs during construction\n\n  def drive(): String = s\"$brand is driving\"\n}",
  },
  {
    id: 'scala-oop-2',
    round: 6,
    roundTitle: 'Round 6 — OOP: Classes, Traits & Case Classes',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is an object in Scala?',
    expectedKeypoints: [
      'Declared with the `object` keyword',
      'Defines a SINGLETON instance in a thread-safe, lazily initialized manner',
      'Replaces the need for the `static` keyword found in Java/C++',
      'Can be used as utility modules, entry points (`main` method), or companion objects',
    ],
    modelAnswer:
      "In Scala, an `object` is a first-class language construct that defines a singleton instance. Unlike classes, an `object` cannot be instantiated with `new`; Scala automatically creates exactly one lazily initialized, thread-safe instance upon first access. The `object` keyword completely replaces the `static` keyword from Java, housing static-like utility methods, application entry points (`def main`), and factory constructors.",
    codeSnippet:
      "object AppConfig {\n  val appName: String = \"MyApp\"\n  val timeoutSeconds: Int = 30\n}\n\nprintln(AppConfig.appName) // Accessed directly without 'new'",
  },
  {
    id: 'scala-oop-3',
    round: 6,
    roundTitle: 'Round 6 — OOP: Classes, Traits & Case Classes',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Difference between class and object.',
    expectedKeypoints: [
      '`class`: A blueprint that can be instantiated multiple times using `new` or factory methods',
      '`object`: A singleton declaration that has exactly ONE instance created automatically by the runtime',
      'Classes can take constructor parameters; objects CANNOT take constructor parameters',
    ],
    modelAnswer:
      "The differences between a class and an object in Scala are:\n- `class`: A template/blueprint. You can instantiate zero, one, or thousands of instances from a class. Classes can accept constructor parameters (`class Point(val x: Int, val y: Int)`).\n- `object`: A singleton definition. Exactly one instance exists across the lifetime of the application. Objects cannot take constructor parameters.",
  },
  {
    id: 'scala-oop-4',
    round: 6,
    roundTitle: 'Round 6 — OOP: Classes, Traits & Case Classes',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a singleton object?',
    expectedKeypoints: [
      'An object declared using the `object` keyword having only one instance',
      'Lazily created on first access and thread-safe',
      'Hosts utility methods, constant values, and `main` entry point methods',
    ],
    modelAnswer:
      "A singleton object in Scala is an object defined using the `object` keyword. It implements the Singleton Design Pattern natively at the language level. The JVM ensures it is instantiated lazily and thread-safely the first time any of its members are accessed.",
  },
  {
    id: 'scala-oop-5',
    round: 6,
    roundTitle: 'Round 6 — OOP: Classes, Traits & Case Classes',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a companion object?',
    expectedKeypoints: [
      'An `object` that shares the EXACT SAME NAME as a `class` defined in the EXACT SAME SOURCE FILE',
      'Can access the private members of its companion class (and vice versa)',
      'Commonly houses factory `apply` methods, extractors (`unapply`), and static-like helpers',
    ],
    modelAnswer:
      "A companion object in Scala is a singleton object that shares the exact same name as a class and is defined in the same source file. Companion objects and their companion classes share a special privilege: they can access each other's private members. Companion objects are typically used to host factory methods (`def apply`), pattern matching extractors (`def unapply`), and shared constants.",
    codeSnippet:
      "class Account private(val id: String, private var balance: Double) {\n  def getBalance: Double = balance\n}\n\n// Companion object\nobject Account {\n  // Factory method having access to private constructor\n  def create(id: String, initial: Double): Account = new Account(id, initial)\n}",
  },
  {
    id: 'scala-oop-6',
    round: 6,
    roundTitle: 'Round 6 — OOP: Classes, Traits & Case Classes',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a companion class?',
    expectedKeypoints: [
      'The `class` that shares the exact same name and file as a companion `object`',
      'Defines the instance behavior and state',
      'Has full access to the companion object\'s private methods and properties',
    ],
    modelAnswer:
      "A companion class is the class corresponding to a companion object defined with the same name in the same source file. While the companion object acts as the singleton namespace, the companion class defines the instance blueprint. Both companion entities can access each other's private members.",
  },
  {
    id: 'scala-oop-7',
    round: 6,
    roundTitle: 'Round 6 — OOP: Classes, Traits & Case Classes',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is inheritance?',
    expectedKeypoints: [
      'Mechanism where a subclass inherits state and methods from a superclass using `extends`',
      'Supports single class inheritance (a class can only extend one superclass)',
      'Can mix in multiple traits using `with`',
      'Subclasses must satisfy superclass constructor requirements',
    ],
    modelAnswer:
      "Inheritance in Scala allows a child class to inherit fields and methods from a parent class using the `extends` keyword. Scala enforces single class inheritance: a class can directly inherit from only one superclass. However, multiple inheritance of behavior is enabled cleanly through traits.",
    codeSnippet:
      "class Animal(val name: String) {\n  def speak(): String = \"...\"\n}\n\nclass Dog(name: String) extends Animal(name) {\n  override def speak(): String = \"Woof!\"\n}",
  },
  {
    id: 'scala-oop-8',
    round: 6,
    roundTitle: 'Round 6 — OOP: Classes, Traits & Case Classes',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Does Scala support multiple inheritance?',
    expectedKeypoints: [
      'No multiple inheritance of classes (avoids the diamond problem)',
      'Supports multiple inheritance of behavior through TRAITS',
      'Resolved using Class Linearization (deterministic order of mixin precedence)',
    ],
    modelAnswer:
      "Scala does NOT support multiple inheritance of classes (a class can extend only one superclass), preventing classical C++ diamond problem conflicts. However, Scala DOES support multiple inheritance of behavior through **Traits**. A class can mix in multiple traits using `extends TraitA with TraitB with TraitC`. Method collisions are resolved deterministically using a formal algorithm called **Class Linearization**.",
  },
  {
    id: 'scala-oop-9',
    round: 6,
    roundTitle: 'Round 6 — OOP: Classes, Traits & Case Classes',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are traits?',
    expectedKeypoints: [
      'Fundamental unit of code reuse in Scala; analogous to Java interfaces with default methods, but more powerful',
      'Can contain abstract and concrete methods, fields, and behavior',
      'Classes mix in traits using `extends` and `with`',
      'In Scala 3, traits can also accept constructor parameters',
    ],
    modelAnswer:
      "Traits are Scala's primary mechanism for modular code reuse and composition. Declared with the `trait` keyword, they can contain both abstract method declarations and concrete method implementations, as well as state fields. A class can mix in as many traits as desired. In Scala 3, traits can even take constructor parameters.",
    codeSnippet:
      "trait Greetable {\n  def greet(name: String): String = s\"Hello, $name!\"\n}\n\ntrait Loggable {\n  def log(msg: String): Unit = println(s\"[LOG] $msg\")\n}\n\nclass Service extends Greetable with Loggable",
  },
  {
    id: 'scala-oop-10',
    round: 6,
    roundTitle: 'Round 6 — OOP: Classes, Traits & Case Classes',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between traits and abstract classes.',
    expectedKeypoints: [
      'Inheritance: A class can extend only ONE abstract class, but can mix in MULTIPLE traits',
      'Constructor Parameters: In Scala 2, abstract classes can take constructor parameters while traits cannot (Scala 3 permits trait parameters)',
      'Java Interoperability: Abstract classes interoperate more cleanly with Java subclasses than complex trait linearizations',
    ],
    modelAnswer:
      "The differences between traits and abstract classes in Scala are:\n1. Multiplicity: A class can extend only one abstract class, but can mix in multiple traits (`class C extends A with T1 with T2`).\n2. Constructor Parameters: In Scala 2, abstract classes could take constructor parameters, while traits could not. (Scala 3 introduced trait parameters, narrowing this gap).\n3. Java Interoperability: If you need Java code to easily inherit from your Scala base class, an abstract class is preferred.",
  },
  {
    id: 'scala-oop-11',
    round: 6,
    roundTitle: 'Round 6 — OOP: Classes, Traits & Case Classes',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is method overriding?',
    expectedKeypoints: [
      'Providing a new implementation in a subclass for a method inherited from a superclass or trait',
      'MANDATORY `override` keyword in Scala prevents accidental overriding',
      'Compiler checks that an overridden method actually exists in the parent hierarchy',
    ],
    modelAnswer:
      "Method overriding occurs when a child class provides a specialized implementation of a method defined in its superclass or trait. In Scala, the `override` keyword is strictly mandatory when overriding a concrete method. This prevents bugs caused by accidental typos or unintended method shadowing.",
  },
  {
    id: 'scala-oop-12',
    round: 6,
    roundTitle: 'Round 6 — OOP: Classes, Traits & Case Classes',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is method overloading?',
    expectedKeypoints: [
      'Defining multiple methods with the SAME name but DIFFERENT parameter counts or types in the same class',
      'Resolved statically at compile time based on argument types',
    ],
    modelAnswer:
      "Method overloading is defining multiple methods with the same name within the same class, differing in their parameter signatures (number or types of arguments). The compiler determines which method to invoke at compile time based on the caller's argument types.",
  },
  {
    id: 'scala-oop-13',
    round: 6,
    roundTitle: 'Round 6 — OOP: Classes, Traits & Case Classes',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is encapsulation?',
    expectedKeypoints: [
      'Hiding internal state and exposing access only via public methods/accessors',
      'Controlled using access modifiers: `private`, `protected`, and package-scoped `private[package]`',
      'Scala automatically generates getters for `val` and getters/setters for `var` fields',
    ],
    modelAnswer:
      "Encapsulation is the object-oriented principle of hiding internal state and implementation details from external callers. Scala supports access modifiers:\n- `private`: Accessible only within the enclosing class/companion.\n- `protected`: Accessible only to the class and its subclasses.\n- Scoped access `private[my.package]`: Restricts visibility to a designated package or enclosing class.",
  },
  {
    id: 'scala-oop-14',
    round: 6,
    roundTitle: 'Round 6 — OOP: Classes, Traits & Case Classes',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is polymorphism?',
    expectedKeypoints: [
      'Ability of different objects to respond to the same method invocation in their own way ("many forms")',
      'Subtype Polymorphism (dynamic dispatch via inheritance/traits)',
      'Parametric Polymorphism (generics)',
      'Ad-hoc Polymorphism (typeclasses via implicits/givens)',
    ],
    modelAnswer:
      "Polymorphism allows code to treat different types uniformly through a shared interface or abstraction. Scala supports three major types of polymorphism:\n1. Subtype Polymorphism: Invoking methods on a supertype reference that dispatch to subclass implementations at runtime.\n2. Parametric Polymorphism: Writing generic classes and methods parameterized over types (`List[T]`).\n3. Ad-hoc Polymorphism: Typeclasses implemented via implicits (Scala 2) or `given`/`using` (Scala 3).",
  },
  {
    id: 'scala-oop-15',
    round: 6,
    roundTitle: 'Round 6 — OOP: Classes, Traits & Case Classes',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is abstraction?',
    expectedKeypoints: [
      'Hiding complex background details and exposing only essential interfaces',
      'Achieved using abstract classes and traits containing abstract methods and abstract type members',
    ],
    modelAnswer:
      "Abstraction is the process of defining high-level contracts while hiding complex implementation details. In Scala, abstraction is achieved using traits and abstract classes that declare abstract methods (methods without bodies), abstract fields, or abstract type members that concrete subclasses must fulfill.",
  },
  {
    id: 'scala-oop-16',
    round: 6,
    roundTitle: 'Round 6 — OOP: Classes, Traits & Case Classes',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is the extends keyword?',
    expectedKeypoints: [
      'Used to inherit from a superclass or mix in the first trait',
      'Syntax: `class Dog extends Animal` or `class Service extends BaseService with Loggable`',
    ],
    modelAnswer:
      "The `extends` keyword is used in class, object, or trait declarations to specify a superclass or the first trait being mixed in. Any subsequent traits are mixed in using the `with` keyword.",
  },
  {
    id: 'scala-oop-17',
    round: 6,
    roundTitle: 'Round 6 — OOP: Classes, Traits & Case Classes',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is the override keyword?',
    expectedKeypoints: [
      'Mandatory modifier placed before method or field definitions when overriding a concrete member from a superclass or trait',
      'Catches compiler errors if the parent method name or parameters change',
    ],
    modelAnswer:
      "In Scala, the `override` keyword is a mandatory modifier placed before any method or field that redefines a concrete member from a parent class or trait. The compiler enforces that an overridden member actually exists in the supertype, preventing accidental typos.",
  },
  {
    id: 'scala-oop-18',
    round: 6,
    roundTitle: 'Round 6 — OOP: Classes, Traits & Case Classes',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is the super keyword?',
    expectedKeypoints: [
      'Refers to the immediate parent class or next trait in the linearization order',
      'Used to call parent method implementations: `super.render()`',
      'Can target specific traits using `super[TraitName].method()`',
    ],
    modelAnswer:
      "The `super` keyword refers to the immediate superclass or the next trait in the linearization order. It allows a subclass to invoke parent implementations of overridden methods (e.g., `super.init()`). In complex mixin hierarchies, you can disambiguate using `super[SpecificTrait].method()`.",
  },
  {
    id: 'scala-oop-19',
    round: 6,
    roundTitle: 'Round 6 — OOP: Classes, Traits & Case Classes',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a case class?',
    expectedKeypoints: [
      'Special class optimized for modeling immutable data (Algebraic Data Types)',
      'Constructor parameters are immutable `val` fields by default',
      'Compiler automatically generates `apply` (no `new` required), `unapply` (pattern matching), `equals`, `hashCode`, `toString`, and `copy` methods',
      'Serializable by default',
    ],
    modelAnswer:
      "A case class (declared as `case class Person(name: String, age: Int)`) is an enhanced Scala class designed specifically for modeling immutable domain data. Declaring a class as a `case class` prompts the Scala compiler to automatically generate:\n1. Public immutable `val` fields for all constructor parameters.\n2. A companion object with a factory `apply` method (allowing creation without `new`).\n3. An extractor `unapply` method enabling seamless pattern matching.\n4. Structural `equals` and `hashCode` implementations based on field values.\n5. A descriptive `toString` method.\n6. A `.copy()` method for non-destructive updates.",
    codeSnippet:
      "case class User(id: Long, name: String)\n\nval u1 = User(1, \"Alice\")             // No 'new' needed\nval u2 = u1.copy(name = \"Bob\")       // Copy with modification\nprintln(u1 == User(1, \"Alice\"))      // true (structural equality)",
  },
  {
    id: 'scala-oop-20',
    round: 6,
    roundTitle: 'Round 6 — OOP: Classes, Traits & Case Classes',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between normal class and case class.',
    expectedKeypoints: [
      'Instantiation: Normal class requires `new`; Case class instantiated directly via `apply` without `new`',
      'Fields: Normal class constructor params are private unless marked `val`; Case class params are public `val` by default',
      'Equality: Normal class uses reference equality (`==` checks pointer); Case class uses structural value equality',
      'Pattern Matching: Case classes generate `unapply` for pattern matching; Normal classes do not',
      'Copying: Case class automatically provides `.copy()`; Normal class does not',
    ],
    modelAnswer:
      "The primary differences between a normal class and a case class in Scala are:\n\n1. Construction: Case classes can be instantiated without the `new` keyword (`Point(1, 2)`); normal classes require `new Point(1, 2)` unless a manual companion `apply` method is written.\n2. Parameter Defaults: Constructor arguments in a case class are automatically public `val` fields; in normal classes, parameters are private to the constructor unless explicitly prefixed with `val` or `var`.\n3. Equality: Case classes implement structural value equality (`c1 == c2` compares field values); normal classes default to reference identity (`identical`).\n4. Pattern Matching: Case classes automatically generate an `unapply` method, making them immediately destructurable in `match-case` blocks.\n5. Cloning: Case classes generate a `.copy()` method for non-destructive copying.",
  },

  // ==========================================
  // ROUND 7: Collections
  // ==========================================
  {
    id: 'scala-col-1',
    round: 7,
    roundTitle: 'Round 7 — Collections Framework & Transformations',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are collections in Scala?',
    expectedKeypoints: [
      'Rich, unified library of data structures for storing and manipulating groups of elements',
      'Organized into two distinct packages: `scala.collection.immutable` (default) and `scala.collection.mutable`',
      'High-level categories: `Seq` (sequences), `Set` (unique elements), `Map` (key-value pairs)',
    ],
    modelAnswer:
      "Scala collections form a rich, unified library of data structures for handling groups of objects. The framework is strictly organized into two parallel packages:\n1. `scala.collection.immutable` (imported by default): All operations produce new collections while sharing structural memory; thread-safe by design.\n2. `scala.collection.mutable`: Collections that can be mutated in-place.\nAll collections inherit from common base traits like `Iterable` and `Seq`.",
  },
  {
    id: 'scala-col-2',
    round: 7,
    roundTitle: 'Round 7 — Collections Framework & Transformations',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is the difference between List, Set, and Map?',
    expectedKeypoints: [
      '`List`: Ordered sequence of elements, permits duplicate values, indexed sequentially',
      '`Set`: Unordered (or order-agnostic) collection of unique elements, duplicates are discarded',
      '`Map`: Key-value associative dictionary, unique keys mapping to values',
    ],
    modelAnswer:
      "The differences between List, Set, and Map in Scala are:\n- `List`: An ordered linear sequence of elements that allows duplicate values. Elements are accessed by index or by recursive head/tail decomposition.\n- `Set`: A collection containing unique elements with no duplicates. Fast membership checking via `.contains(elem)`.\n- `Map`: An associative key-value store where every key is unique. Looking up a key (`map(key)`) returns its associated value.",
  },
  {
    id: 'scala-col-3',
    round: 7,
    roundTitle: 'Round 7 — Collections Framework & Transformations',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between mutable and immutable collections.',
    expectedKeypoints: [
      'Immutable collections cannot be modified after creation; adding or removing elements returns a brand-new collection that shares unchanged internal structure (structural sharing)',
      'Mutable collections can be updated in-place, modifying internal buffers without creating new objects',
      'Scala defaults to immutable collections to ensure thread safety without locks',
    ],
    modelAnswer:
      "In Scala:\n- **Immutable Collections** (`scala.collection.immutable`): Once created, their contents can never be altered. When you 'add' an element (`list :+ item` or `item :: list`), Scala creates a new collection reference using efficient structural sharing. They are inherently thread-safe and free from concurrent modification exceptions.\n- **Mutable Collections** (`scala.collection.mutable`): Allow in-place mutation of internal buffers (e.g. `ListBuffer`, `mutable.Map`). Modifying them does not allocate new collection wrappers, which can be advantageous in performance-critical micro-loops.",
  },
  {
    id: 'scala-col-4',
    round: 7,
    roundTitle: 'Round 7 — Collections Framework & Transformations',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is Array?',
    expectedKeypoints: [
      'A mutable, fixed-size indexed sequence directly backed by native JVM Java arrays (`int[]`, `Object[]`)',
      'Extremely fast O(1) indexed read/write operations',
      'Can be initialized as `Array(1, 2, 3)`',
    ],
    modelAnswer:
      "An `Array` in Scala is a fixed-size, mutable indexed collection that maps directly to native Java primitive or reference arrays on the JVM (e.g. `Array[Int]` compiles to `int[]`). It provides O(1) random-access read and update speeds (`arr(index) = newVal`). Although fixed in length, its elements can be modified.",
  },
  {
    id: 'scala-col-5',
    round: 7,
    roundTitle: 'Round 7 — Collections Framework & Transformations',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is List?',
    expectedKeypoints: [
      'An immutable, singly linked list composed of `::` (Cons cells) and `Nil` (empty list)',
      'O(1) prepending via `element :: list`',
      'O(N) indexed access; best suited for recursive head/tail processing',
    ],
    modelAnswer:
      "A `List` in Scala is an immutable, singly linked list. It is structurally represented as either `Nil` (an empty list) or a `::` (pronounced 'Cons') cell holding a head element and a tail reference to the rest of the list. Prepending an element (`x :: xs`) takes O(1) constant time, while random indexed access takes O(N) linear time.",
    codeSnippet:
      "val list = 1 :: 2 :: 3 :: Nil // Equivalent to List(1, 2, 3)\nval prepended = 0 :: list     // O(1) prepending without copying original list",
  },
  {
    id: 'scala-col-6',
    round: 7,
    roundTitle: 'Round 7 — Collections Framework & Transformations',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is Vector?',
    expectedKeypoints: [
      'An immutable indexed sequence backed by a 32-way trie (tree)',
      'Provides effectively O(1) constant time for random access, updates, appends, and prepends',
      'The recommended general-purpose immutable sequence in Scala',
    ],
    modelAnswer:
      "A `Vector` is a general-purpose, immutable indexed sequence in Scala implemented as a tree with a branching factor of 32 (a 32-way trie). Because the maximum depth of the tree is 6 levels for any realistic collection size, `Vector` delivers effectively O(1) constant time for random access, updates, appends, and prepends. It is recommended over `List` when random indexing or appending is frequent.",
  },
  {
    id: 'scala-col-7',
    round: 7,
    roundTitle: 'Round 7 — Collections Framework & Transformations',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is Set?',
    expectedKeypoints: [
      'An iterable collection of unique elements with no duplicates',
      'Provides O(1) average membership tests via `.contains(x)` or `set(x)`',
      'Available in immutable and mutable variants',
    ],
    modelAnswer:
      "A `Set` in Scala is a collection of unique elements that prohibits duplicates. Sets implement function invocation syntax for membership: calling `mySet(\"apple\")` is shorthand for `mySet.contains(\"apple\")`, returning a `Boolean`.",
  },
  {
    id: 'scala-col-8',
    round: 7,
    roundTitle: 'Round 7 — Collections Framework & Transformations',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is Map?',
    expectedKeypoints: [
      'An iterable collection of key-value pairs (`Map[K, V]`)',
      'Initialized with arrow syntax: `Map("a" -> 1, "b" -> 2)`',
      'Supports safe querying via `.get(key)` returning `Option[V]`',
    ],
    modelAnswer:
      "A `Map` in Scala is an associative collection of key-value pairs. Pairs are created using the `->` operator (e.g. `Map(\"US\" -> \"Washington\", \"UK\" -> \"London\")`). To safely retrieve a value without risking `NoSuchElementException`, Scala provides `map.get(key)`, which returns `Some(value)` if found or `None` if missing.",
  },
  {
    id: 'scala-col-9',
    round: 7,
    roundTitle: 'Round 7 — Collections Framework & Transformations',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a Tuple?',
    expectedKeypoints: [
      'An ordered, immutable container that groups together a fixed number of heterogeneous elements of DIFFERENT types',
      'Created with parentheses: `(1, "Scala", true)`',
      'Elements accessed via `_1`, `_2`, `_3` or via pattern matching / destructuring',
      'Supports up to 22 elements in Scala 2; arbitrary size in Scala 3',
    ],
    modelAnswer:
      "A Tuple in Scala is an immutable container that holds a fixed number of items, where each item can have a completely different type (heterogeneous). Tuples are defined using parentheses: `val t = (101, \"Active\", true)`. In Scala 2, elements are accessed via 1-based indexing (`t._1`, `t._2`), or unpacked cleanly using pattern matching destructuring (`val (id, status, flag) = t`). In Scala 3, tuples have arbitrary length and pattern matching integration.",
  },
  {
    id: 'scala-col-10',
    round: 7,
    roundTitle: 'Round 7 — Collections Framework & Transformations',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between List and Array.',
    expectedKeypoints: [
      'Mutability: `List` is completely immutable; `Array` is mutable in-place',
      'Data Structure: `List` is a singly linked list (fast head prepend O(1), slow random access O(N)); `Array` is a flat memory buffer (fast random access O(1))',
      'Under the hood: `Array` compiles to raw Java primitive arrays (`int[]`); `List` is an algebraic structure (`::` and `Nil`)',
    ],
    modelAnswer:
      "The differences between `List` and `Array` in Scala are:\n- Mutability: `List` is immutable; `Array` is mutable.\n- Performance: `List` has O(1) prepending and O(N) indexing; `Array` has O(1) indexing and fixed length.\n- JVM Implementation: `Array` maps directly to native Java arrays (`java.lang.Object[]` or primitive arrays); `List` is a Scala-native linked list structure.",
  },
  {
    id: 'scala-col-11',
    round: 7,
    roundTitle: 'Round 7 — Collections Framework & Transformations',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is ListBuffer?',
    expectedKeypoints: [
      'A mutable buffer used to construct immutable `List` structures efficiently',
      'Provides constant O(1) append and prepend operations',
      'Converted to an immutable `List` in O(1) time using `.toList`',
    ],
    modelAnswer:
      "`ListBuffer` is a mutable collection in `scala.collection.mutable` designed for efficiently building lists. While prepending to an immutable `List` is fast, appending is O(N). A `ListBuffer` allows constant O(1) appends and prepends, and can be converted to an immutable `List` in O(1) time without copying memory using `.toList`.",
  },
  {
    id: 'scala-col-12',
    round: 7,
    roundTitle: 'Round 7 — Collections Framework & Transformations',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is Seq?',
    expectedKeypoints: [
      'Base trait for all ordered sequences (collections with defined element order and integer indexing)',
      'Supertype of `List`, `Vector`, `ArraySeq`, `Queue`',
      'Defaults to `scala.collection.immutable.Seq`',
    ],
    modelAnswer:
      "`Seq` is a general trait representing ordered sequences of elements. Sequences have a defined ordering, allow duplicate values, and provide integer-indexed access via `seq(index)`. It is the parent trait of `List`, `Vector`, and `Range`.",
  },
  {
    id: 'scala-col-13',
    round: 7,
    roundTitle: 'Round 7 — Collections Framework & Transformations',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is Iterable?',
    expectedKeypoints: [
      'The base trait for all collections that can be traversed with an iterator',
      'Defines the fundamental `iterator` method',
      'Supertype of `Seq`, `Set`, and `Map`',
    ],
    modelAnswer:
      "`Iterable` is the root trait for all traversable collections in the Scala standard library. It defines the abstract `def iterator: Iterator[A]` method, which enables traversing elements sequentially. `Seq`, `Set`, and `Map` all extend `Iterable`.",
  },
  {
    id: 'scala-col-14',
    round: 7,
    roundTitle: 'Round 7 — Collections Framework & Transformations',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are map(), filter(), and reduce()?',
    expectedKeypoints: [
      '`map(f)`: Transforms each element by applying function `f`, returning a new collection of results',
      '`filter(p)`: Selects all elements satisfying the boolean predicate `p`, discarding non-matching items',
      '`reduce(op)`: Combines all elements iteratively using an associative binary operator `op` into a single value',
    ],
    modelAnswer:
      "These are the core higher-order combinator methods on Scala collections:\n- `map(f)`: Transforms every element by applying function `f` to it, returning a new collection of the same size with transformed values.\n- `filter(p)`: Evaluates predicate `p` on each element, returning a new collection containing only elements where `p` returned `true`.\n- `reduce(op)`: Aggregates elements iteratively using binary operator `op`. Throws an `UnsupportedOperationException` if the collection is empty.",
    codeSnippet:
      "val numbers = List(1, 2, 3, 4, 5)\nval evens = numbers.filter(_ % 2 == 0) // List(2, 4)\nval doubled = evens.map(_ * 2)          // List(4, 8)\nval sum = doubled.reduce(_ + _)         // 12",
  },
  {
    id: 'scala-col-15',
    round: 7,
    roundTitle: 'Round 7 — Collections Framework & Transformations',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is flatMap()?',
    expectedKeypoints: [
      'Applies a transformation function returning a collection to each element, and then flattens the nested collections into a single collection',
      'Equivalent to calling `.map(f)` followed by `.flatten`',
      'The fundamental monadic sequencing operator underpinning for-comprehensions',
    ],
    modelAnswer:
      "`flatMap` applies a function that returns an `Iterable` to each element of a collection, and then flattens the resulting collection of collections into a single flat collection. It is equivalent to `.map(f).flatten`. In monadic programming, `flatMap` represents chained sequencing (e.g. running an asynchronous task after another asynchronous task).",
    codeSnippet:
      "val sentences = List(\"hello world\", \"scala rocks\")\nval words = sentences.flatMap(_.split(\" \"))\n// words is List(\"hello\", \"world\", \"scala\", \"rocks\")",
  },
  {
    id: 'scala-col-16',
    round: 7,
    roundTitle: 'Round 7 — Collections Framework & Transformations',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between map() and flatMap().',
    expectedKeypoints: [
      '`map`: Takes a function `A => B` and returns a collection of `B`, preserving nested structure (can result in `List[List[T]]`)',
      '`flatMap`: Takes a function `A => Iterable[B]` and returns a flattened collection of `B`, unwrapping one level of nesting',
    ],
    modelAnswer:
      "The difference between `map` and `flatMap` is nesting depth:\n- `map`: Applies `A => B`. If `B` is itself a collection (e.g., `List`), `map` produces a nested collection (`List[List[T]]`).\n- `flatMap`: Applies `A => List[B]` and immediately flattens the results, producing a single 1-dimensional `List[B]`.",
  },
  {
    id: 'scala-col-17',
    round: 7,
    roundTitle: 'Round 7 — Collections Framework & Transformations',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is foreach()?',
    expectedKeypoints: [
      'Applies a side-effecting function to every element of the collection',
      'Always returns `Unit` (`()`)',
      'Used purely for side effects like logging, database persistence, or printing',
    ],
    modelAnswer:
      "`foreach` executes a function on each element of a collection purely for its side effects (such as printing or writing to a file). Unlike `map`, `foreach` discards the function results and returns `Unit` (`()`).",
  },
  {
    id: 'scala-col-18',
    round: 7,
    roundTitle: 'Round 7 — Collections Framework & Transformations',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is fold()?',
    expectedKeypoints: [
      'Accumulates collection elements using an initial seed value and a binary operator',
      'Unlike `reduce`, `fold` is safe on empty collections (returns the seed value)',
      'Variants: `foldLeft` (left-associative, tail-recursive, safe) and `foldRight` (right-associative)',
    ],
    modelAnswer:
      "`fold` combines the elements of a collection using an initial accumulator (seed value) and an associative binary operation. Unlike `reduce`, calling `fold` on an empty collection does not throw an exception; it safely returns the initial seed. Scala provides `foldLeft` (which processes elements from head to tail and is tail-recursive) and `foldRight`.",
    codeSnippet:
      "val numbers = List(1, 2, 3, 4)\n// foldLeft with initial accumulator of 10\nval sum = numbers.foldLeft(10)(_ + _) // 10 + 1 + 2 + 3 + 4 = 20",
  },
  {
    id: 'scala-col-19',
    round: 7,
    roundTitle: 'Round 7 — Collections Framework & Transformations',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is collect()?',
    expectedKeypoints: [
      'Combines `filter` and `map` into a single operation using a Partial Function',
      'Tests if the partial function is defined for an element (`isDefinedAt`) and applies it',
      'Written cleanly with pattern matching `case` clauses',
    ],
    modelAnswer:
      "`collect` transforms a collection using a **Partial Function**. It simultaneously filters elements (keeping only those for which the partial function is defined) and maps them to new values in a single pass. It is written using pattern matching `case` statements.",
    codeSnippet:
      "val mixed = List(1, \"two\", 3, \"four\")\n// Collect only integer elements and double them\nval numbersDoubled = mixed.collect {\n  case n: Int => n * 2\n}\n// numbersDoubled is List(2, 6)",
  },
  {
    id: 'scala-col-20',
    round: 7,
    roundTitle: 'Round 7 — Collections Framework & Transformations',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do you remove duplicates from a collection?',
    expectedKeypoints: [
      'Using the `.distinct` method on sequences',
      'Converting to a Set with `.toSet`',
      '`.distinctBy(f)` to deduplicate by specific object properties',
    ],
    modelAnswer:
      "To remove duplicates from a collection in Scala:\n1. Call `.distinct` on any sequence (e.g. `list.distinct`), which preserves original element order.\n2. Convert the collection to a `Set` using `.toSet`.\n3. In modern Scala, use `.distinctBy(_.property)` to deduplicate objects based on a specific attribute.",
    codeSnippet:
      "val nums = List(1, 2, 2, 3, 4, 4, 1)\nprintln(nums.distinct) // List(1, 2, 3, 4)",
  },

  // ==========================================
  // ROUND 8: Functional Programming
  // ==========================================
  {
    id: 'scala-fp-1',
    round: 8,
    roundTitle: 'Round 8 — Functional Programming Paradigms',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is functional programming?',
    expectedKeypoints: [
      'A programming paradigm treating computation as the evaluation of mathematical functions',
      'Avoids changing-state and mutable data',
      'Core tenets: pure functions, immutability, first-class functions, referential transparency',
    ],
    modelAnswer:
      "Functional Programming (FP) is a programming paradigm that treats computation as the evaluation of mathematical functions, avoiding mutable state and side effects. Programs are constructed by composing pure functions. Because data structures are immutable and functions depend only on their inputs, functional programs are easier to reason about, mathematically verify, and scale across concurrent threads.",
  },
  {
    id: 'scala-fp-2',
    round: 8,
    roundTitle: 'Round 8 — Functional Programming Paradigms',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are higher-order functions?',
    expectedKeypoints: [
      'Functions that receive other functions as arguments or return functions as output',
      'Enables functional composition, inversion of control, and declarative pipelines',
    ],
    modelAnswer:
      "Higher-order functions are functions that treat other functions as data: either accepting functions as arguments (like `filter`, `map`, `fold`) or returning functions as output. They form the building blocks of abstraction in functional programming.",
  },
  {
    id: 'scala-fp-3',
    round: 8,
    roundTitle: 'Round 8 — Functional Programming Paradigms',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is immutability?',
    expectedKeypoints: [
      'State cannot be modified after it is created',
      'Modifications create new values while sharing underlying unchanged data structures (structural sharing)',
      'Thread safety guaranteed without mutex locks',
    ],
    modelAnswer:
      "Immutability means an object's state cannot be modified after it is initialized. In Scala, variables declared with `val` and collections from `scala.collection.immutable` cannot be mutated. Immutability makes code inherently thread-safe, prevents side effects, and enables predictable caching.",
  },
  {
    id: 'scala-fp-4',
    round: 8,
    roundTitle: 'Round 8 — Functional Programming Paradigms',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are pure functions?',
    expectedKeypoints: [
      'Deterministic: Same input always results in the same output',
      'Zero side effects: Does not alter external system state',
    ],
    modelAnswer:
      "A pure function is a function whose output is entirely determined by its input parameters, with zero observable side effects on external state. It behaves like a mathematical function (e.g., `f(x) = x + 1`).",
  },
  {
    id: 'scala-fp-5',
    round: 8,
    roundTitle: 'Round 8 — Functional Programming Paradigms',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is referential transparency?',
    expectedKeypoints: [
      'An expression is referentially transparent if it can be replaced with its evaluated result without changing the program’s behavior',
      'The foundational property that makes pure functional code mathematically verifiable and optimizable (memoization, parallelization)',
    ],
    modelAnswer:
      "Referential transparency is a property of expressions in functional programming: an expression is referentially transparent if it can be substituted with its evaluated value anywhere in the program without altering the program's observable behavior. For example, `2 + 3` can be replaced with `5` anywhere. Conversely, `println(\"hello\")` is NOT referentially transparent because replacing it with `()` removes the side-effect printing.",
  },
  {
    id: 'scala-fp-6',
    round: 8,
    roundTitle: 'Round 8 — Functional Programming Paradigms',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is function composition?',
    expectedKeypoints: [
      'Combining two functions `f` and `g` to produce a new function `h(x) = f(g(x))`',
      'In Scala, achieved using `.compose` and `.andThen` methods on `Function1`',
      '`f.andThen(g)` executes `f` first, then `g` (natural pipeline order)',
      '`f.compose(g)` executes `g` first, then `f` (mathematical order)',
    ],
    modelAnswer:
      "Function composition is the process of chaining two functions together so that the output of one function becomes the input of the next. Scala provides two built-in methods on functions:\n- `f.andThen(g)`: First applies `f`, then applies `g` to the result (`g(f(x))`).\n- `f.compose(g)`: First applies `g`, then applies `f` to the result (`f(g(x))`).",
    codeSnippet:
      "val double = (x: Int) => x * 2\nval addThree = (x: Int) => x + 3\n\nval pipeline = double.andThen(addThree) // (5 * 2) + 3 = 13\nprintln(pipeline(5)) // 13",
  },
  {
    id: 'scala-fp-7',
    round: 8,
    roundTitle: 'Round 8 — Functional Programming Paradigms',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is currying?',
    expectedKeypoints: [
      'Translating a multi-argument function into a chain of single-argument functions',
      'Enables clean partial application and specialized parameter lists',
    ],
    modelAnswer:
      "Currying transforms a function that takes multiple arguments into a chain of functions that each accept one argument. In Scala, methods can be defined with multiple parameter lists (`def f(x: Int)(y: Int)`), enabling incremental parameter binding and clean syntax for passing code blocks.",
  },
  {
    id: 'scala-fp-8',
    round: 8,
    roundTitle: 'Round 8 — Functional Programming Paradigms',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a closure?',
    expectedKeypoints: [
      'A function whose return value depends on one or more variables declared outside its own parameter list',
      'The function "closes over" and captures the environment variables in its lexical scope',
    ],
    modelAnswer:
      "A closure is a function that references and captures variables from its surrounding lexical scope that were declared outside its own parameter list. The function retains access to these variables even if executed in another context.",
    codeSnippet:
      "var taxRate = 0.08\n// 'calculateTax' is a closure capturing 'taxRate'\nval calculateTax = (price: Double) => price * taxRate\n\nprintln(calculateTax(100)) // 8.0",
  },
  {
    id: 'scala-fp-9',
    round: 8,
    roundTitle: 'Round 8 — Functional Programming Paradigms',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are side effects?',
    expectedKeypoints: [
      'Any modification of state or interaction with the outside world that occurs outside the function\'s return value',
      'Examples: writing to stdout, mutating a global variable, writing to a database, throwing an exception, making network calls',
    ],
    modelAnswer:
      "A side effect is any action performed by a function beyond simply computing and returning a value. Examples include modifying a global variable, mutating an argument in-place, writing to a database or console, making an HTTP request, or throwing an unhandled exception. Functional programming seeks to minimize and isolate side effects.",
  },
  {
    id: 'scala-fp-10',
    round: 8,
    roundTitle: 'Round 8 — Functional Programming Paradigms',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Why is immutability important in functional programming?',
    expectedKeypoints: [
      'Eliminates race conditions and shared mutable state in multi-threaded/concurrent programs',
      'Guarantees thread safety without requiring mutexes or synchronized blocks',
      'Enables referential transparency and easy caching (memoization)',
      'Prevents unexpected bugs where data is altered across distant modules',
    ],
    modelAnswer:
      "Immutability is foundational to functional programming because:\n1. Concurrency Safety: Without mutable state, multiple threads can read the same data simultaneously without locks, mutexes, or race conditions.\n2. Predictability: Functions cannot accidentally alter incoming arguments, eliminating unexpected side-effect bugs.\n3. Referential Transparency: Because values never mutate, results can be cached (memoized) and reused safely.",
  },

  // ==========================================
  // ROUND 9: Option & Exception Handling
  // ==========================================
  {
    id: 'scala-err-1',
    round: 9,
    roundTitle: 'Round 9 — Null Safety (Option/Some/None) & Error Handling (Try)',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is Option in Scala?',
    expectedKeypoints: [
      'A container type representing an optional value that may or may not exist',
      'Has exactly two subclasses: `Some[T]` (value exists) and `None` (value is absent)',
      'Idiomatic replacement for `null`, eliminating `NullPointerExceptions` at compile time',
      'Can be treated as a collection of 0 or 1 elements, supporting `map`, `flatMap`, `filter`',
    ],
    modelAnswer:
      "`Option[T]` is a container in Scala that explicitly models the presence or absence of a value. It has exactly two subtypes: `Some(value)` (containing a value of type `T`) and `None` (representing the absence of a value). By using `Option`, the compiler forces developers to acknowledge and handle missing values, eliminating `NullPointerExceptions` entirely.",
    codeSnippet:
      "def findUser(id: Int): Option[String] = {\n  if (id == 1) Some(\"Alice\") else None\n}\n\nfindUser(1) // Some(\"Alice\")\nfindUser(2) // None",
  },
  {
    id: 'scala-err-2',
    round: 9,
    roundTitle: 'Round 9 — Null Safety (Option/Some/None) & Error Handling (Try)',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is Some?',
    expectedKeypoints: [
      'A case class extending `Option[T]` that encapsulates an existing value: `Some(value)`',
      'Stores the wrapped value in an accessible `.value` property',
    ],
    modelAnswer:
      "`Some[T]` is a case class that extends `Option[T]`. It wraps an existing non-null value, signaling that a requested result is present (e.g. `Some(\"data\")`).",
  },
  {
    id: 'scala-err-3',
    round: 9,
    roundTitle: 'Round 9 — Null Safety (Option/Some/None) & Error Handling (Try)',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is None?',
    expectedKeypoints: [
      'A singleton case object extending `Option[Nothing]` representing the absence of a value',
      'Acts as an idiomatic, type-safe replacement for `null`',
    ],
    modelAnswer:
      "`None` is a singleton case object extending `Option[Nothing]`. It represents the absence of a value in an `Option` context. Because `Nothing` is a subtype of all types, `None` can be returned anywhere an `Option[T]` is expected.",
  },
  {
    id: 'scala-err-4',
    round: 9,
    roundTitle: 'Round 9 — Null Safety (Option/Some/None) & Error Handling (Try)',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Why is Option preferred over null?',
    expectedKeypoints: [
      'Type Safety: `Option[T]` forces the developer to handle both cases (`Some` and `None`) at compile time',
      'Self-Documenting API: A method returning `Option[User]` explicitly declares that a user might not exist, unlike `User` which might silently be `null`',
      'Monadic Combinators: Supports `.map`, `.flatMap`, `.getOrElse`, and for-comprehensions',
    ],
    modelAnswer:
      "In standard Java or legacy languages, any reference can be `null`, requiring defensive `if (x != null)` checks throughout the code and risking unexpected runtime `NullPointerException` crashes. `Option` solves this by embedding optionality directly into the type system: a method returning `Option[User]` makes missing data explicitly part of the contract. Furthermore, `Option` can be transformed directly using functional combinators like `map`, `flatMap`, and for-comprehensions without manual null checks.",
  },
  {
    id: 'scala-err-5',
    round: 9,
    roundTitle: 'Round 9 — Null Safety (Option/Some/None) & Error Handling (Try)',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'How do you access a value from an Option?',
    expectedKeypoints: [
      'Pattern matching: `opt match { case Some(v) => v; case None => default }`',
      'Fallback extraction: `opt.getOrElse(defaultValue)`',
      'Combinator transformations: `opt.map(f)` or for-comprehension',
      'Direct extraction via `.get` is dangerous and discouraged because calling `.get` on `None` throws `NoSuchElementException`',
    ],
    modelAnswer:
      "There are several ways to access values from an `Option`:\n1. Safe fallback with `getOrElse`: `opt.getOrElse(\"default\")`.\n2. Pattern matching: `opt match { case Some(v) => v; case None => \"default\" }`.\n3. Functional mapping: `opt.map(v => v.toUpperCase)`.\n4. Calling `.get` directly is considered an anti-pattern because calling `.get` on `None` throws a runtime `NoSuchElementException`.",
  },
  {
    id: 'scala-err-6',
    round: 9,
    roundTitle: 'Round 9 — Null Safety (Option/Some/None) & Error Handling (Try)',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is getOrElse()?',
    expectedKeypoints: [
      'Extracts the value if `Some`, or returns a supplied fallback default value if `None`',
      'The fallback parameter is evaluated lazily (call-by-name)',
    ],
    modelAnswer:
      "`getOrElse()` extracts the inner value of a `Some(value)`. If called on `None`, it evaluates and returns the provided fallback default argument. The default argument is passed as a by-name parameter (`=> B`), meaning it is evaluated only if the Option is indeed `None`.",
    codeSnippet:
      "val present: Option[String] = Some(\"Production\")\nval missing: Option[String] = None\n\nprintln(present.getOrElse(\"Development\")) // \"Production\"\nprintln(missing.getOrElse(\"Development\")) // \"Development\"",
  },
  {
    id: 'scala-err-7',
    round: 9,
    roundTitle: 'Round 9 — Null Safety (Option/Some/None) & Error Handling (Try)',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Difference between Some and None.',
    expectedKeypoints: [
      '`Some`: A case class wrapping a present value of type `T`',
      '`None`: A singleton object representing the absence of a value',
      'Both are the only two subclasses of `Option[T]`',
    ],
    modelAnswer:
      "`Some` and `None` represent the two mutually exclusive outcomes of an `Option`: `Some(x)` holds an actual value `x`, while `None` is a singleton object representing the complete absence of a value.",
  },
  {
    id: 'scala-err-8',
    round: 9,
    roundTitle: 'Round 9 — Null Safety (Option/Some/None) & Error Handling (Try)',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How does exception handling work in Scala?',
    expectedKeypoints: [
      'Traditional `try-catch-finally` blocks that use pattern matching in the `catch` clause',
      'All exceptions are unchecked in Scala',
      'Idiomatic Scala prefers functional types (`Try`, `Either`) over throwing raw exceptions',
    ],
    modelAnswer:
      "Scala handles exceptions via `try { ... } catch { case e: Exception => ... } finally { ... }`. Notice that inside the `catch` block, Scala uses pattern matching with `case` statements rather than separate catch clauses. All exceptions in Scala are unchecked. In modern functional Scala, developers prefer capturing failures inside data types like `Try` or `Either` rather than throwing raw exceptions.",
    codeSnippet:
      "try {\n  val result = 10 / 0\n} catch {\n  case e: ArithmeticException => println(\"Division by zero!\")\n  case e: Exception => println(s\"General error: ${e.getMessage}\")\n} finally {\n  println(\"Cleanup always runs\")\n}",
  },
  {
    id: 'scala-err-9',
    round: 9,
    roundTitle: 'Round 9 — Null Safety (Option/Some/None) & Error Handling (Try)',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are try, catch, and finally?',
    expectedKeypoints: [
      '`try`: Encloses the block of code to execute that may throw an exception',
      '`catch`: Uses pattern matching to catch and handle specific exception types',
      '`finally`: Executes guaranteed cleanup logic regardless of whether an exception occurred',
    ],
    modelAnswer:
      "- `try`: Executes code that might raise an exception. Like everything in Scala, `try-catch` is an expression that yields a value.\n- `catch`: Uses pattern matching (`case e: ErrorType => ...`) to inspect and handle exceptions.\n- `finally`: Executes unconditionally after `try` and `catch` finish, typically used to close files, sockets, or database connections.",
  },
  {
    id: 'scala-err-10',
    round: 9,
    roundTitle: 'Round 9 — Null Safety (Option/Some/None) & Error Handling (Try)',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How is throw used?',
    expectedKeypoints: [
      'Keyword used to raise an exception object (`throw new RuntimeException("error")`)',
      'In Scala, `throw` is an expression with type `Nothing`',
      'Because `Nothing` is a subtype of all types, `throw` can be used anywhere without type mismatch errors',
    ],
    modelAnswer:
      "In Scala, `throw` raises an exception instance. Importantly, `throw` is an expression that has the return type `Nothing`. Because `Nothing` is a subtype of every other type, a `throw` expression can appear in any branch of an `if-else` or pattern match without triggering a compiler type error.",
  },
  {
    id: 'scala-err-11',
    round: 9,
    roundTitle: 'Round 9 — Null Safety (Option/Some/None) & Error Handling (Try)',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is Try?',
    expectedKeypoints: [
      'Monadic container in `scala.util.Try` that encapsulates computations that may throw exceptions',
      'Has two subclasses: `Success[T]` (contains result) and `Failure[Throwable]` (contains caught exception)',
      'Allows handling errors in a functional pipeline without disrupting execution flow',
    ],
    modelAnswer:
      "`Try[T]` (from `scala.util.Try`) is a monadic functional abstraction representing a computation that can either return a successful value of type `T` or raise an exception. It has two subtypes: `Success(value)` and `Failure(exception)`. Wrapping risky code in `Try(riskyOperation())` automatically catches non-fatal exceptions and wraps them in `Failure`, allowing errors to be piped through `map`, `flatMap`, and for-comprehensions.",
    codeSnippet:
      "import scala.util.{Try, Success, Failure}\n\ndef parseAge(str: String): Try[Int] = Try(str.toInt)\n\nparseAge(\"25\") match {\n  case Success(age) => println(s\"Valid age: $age\")\n  case Failure(ex)  => println(s\"Invalid number format: ${ex.getMessage}\")\n}",
  },
  {
    id: 'scala-err-12',
    round: 9,
    roundTitle: 'Round 9 — Null Safety (Option/Some/None) & Error Handling (Try)',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between Try, Success, and Failure.',
    expectedKeypoints: [
      '`Try[T]`: The sealed abstract parent container type',
      '`Success[T]`: Subclass holding the successfully computed value',
      '`Failure`: Subclass holding the caught `Throwable` exception',
    ],
    modelAnswer:
      "`Try[T]` is the abstract base container. `Success(v)` represents a completed computation holding the result `v`. `Failure(e)` represents a failed computation holding the caught exception `e`.",
  },
  {
    id: 'scala-err-13',
    round: 9,
    roundTitle: 'Round 9 — Null Safety (Option/Some/None) & Error Handling (Try)',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Why is Try useful in functional programming?',
    expectedKeypoints: [
      'Converts unexpected exceptions into regular first-class values',
      'Preserves referential transparency',
      'Supports monadic chaining: `.map`, `.flatMap`, `.recover`, `.recoverWith` without nested try-catch blocks',
    ],
    modelAnswer:
      "`Try` is invaluable in functional programming because it converts abrupt runtime exceptions into predictable, first-class values that can be passed, composed, and transformed. This restores referential transparency to code that might fail and provides recovery combinators like `.recover` and `.recoverWith` to supply fallbacks cleanly.",
  },

  // ==========================================
  // ROUND 10: Advanced Scala
  // ==========================================
  {
    id: 'scala-adv-1',
    round: 10,
    roundTitle: 'Round 10 — Advanced Scala, Metaprogramming, Concurrency & Akka',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are generics in Scala?',
    expectedKeypoints: [
      'Type parameterization allowing classes and methods to operate on abstract types specified by callers',
      'Syntax: `class Box[T](val value: T)`',
      'Supports variance annotations: Covariant `[+T]`, Contravariant `[-T]`, Invariant `[T]`',
    ],
    modelAnswer:
      "Generics allow writing classes, traits, and methods parameterized over types, enabling reusable code without sacrificing static type safety. Declared using square brackets (`[T]`), Scala generics also support variance annotations: invariant (`[T]`), covariant (`[+T]`, where `Box[Dog]` is a `Box[Animal]`), and contravariant (`[-T]`).",
  },
  {
    id: 'scala-adv-2',
    round: 10,
    roundTitle: 'Round 10 — Advanced Scala, Metaprogramming, Concurrency & Akka',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are type parameters?',
    expectedKeypoints: [
      'Variables representing types rather than values, declared inside square brackets `[A, B]`',
      'Instantiated with concrete types at call site or class construction',
    ],
    modelAnswer:
      "Type parameters are placeholder symbols (conventionally single uppercase letters like `T`, `A`, `B`) declared in square brackets on classes or methods. They allow algorithms and data structures to operate identically across different types while enforcing compile-time type verification.",
  },
  {
    id: 'scala-adv-3',
    round: 10,
    roundTitle: 'Round 10 — Advanced Scala, Metaprogramming, Concurrency & Akka',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'What are type bounds?',
    expectedKeypoints: [
      'Upper Type Bound (`T <: SuperType`): Restricts `T` to be a subtype of `SuperType`',
      'Lower Type Bound (`T >: SubType`): Restricts `T` to be a supertype of `SubType`',
      'Context Bound (`T : Ordering`): Enforces that an implicit typeclass instance exists for `T`',
    ],
    modelAnswer:
      "Type bounds constrain the types that can be supplied to generic type parameters:\n1. Upper Bound (`T <: Base`): `T` must be a subclass of `Base` (guarantees that methods of `Base` can be invoked on `T`).\n2. Lower Bound (`T >: Derived`): `T` must be a supertype of `Derived` (commonly used in covariant collections when prepending).\n3. Context Bound (`T : TypeClass`): Requires that an implicit/given instance of `TypeClass[T]` is available in scope.",
    codeSnippet:
      "// Upper bound: T must extend Animal\ndef examine[T <: Animal](animal: T): Unit = println(animal.name)\n\n// Context bound: requires an implicit Ordering[T]\ndef maxElement[T : Ordering](a: T, b: T): T =\n  if (implicitly[Ordering[T]].gt(a, b)) a else b",
  },
  {
    id: 'scala-adv-4',
    round: 10,
    roundTitle: 'Round 10 — Advanced Scala, Metaprogramming, Concurrency & Akka',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'What is implicit in Scala?',
    expectedKeypoints: [
      'Scala 2 feature used for implicit parameters, implicit conversions, and implicit classes',
      'Compiler automatically searches scope for matching `implicit val` or `implicit def`',
      'Used for dependency injection, typeclasses, and ad-hoc polymorphism',
    ],
    modelAnswer:
      "In Scala 2, `implicit` is a powerful keyword used to ask the compiler to supply parameters or conversions automatically. It serves three main purposes:\n1. Implicit Parameters: A method parameter list marked `implicit` is automatically filled by the compiler using an in-scope `implicit val`.\n2. Implicit Conversions: Automatically converting one type to another when types mismatch.\n3. Implicit Classes: Adding extension methods to existing types. (In Scala 3, implicits were redesigned into clearer concepts: `given`, `using`, and `extension`).",
  },
  {
    id: 'scala-adv-5',
    round: 10,
    roundTitle: 'Round 10 — Advanced Scala, Metaprogramming, Concurrency & Akka',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'What are given instances in Scala 3?',
    expectedKeypoints: [
      'The modern Scala 3 replacement for Scala 2 `implicit val` / `implicit object`',
      'Defined using `given` keyword: `given String = "default"` or `given Ordering[Person] with { ... }`',
      'Consumed in methods using `using` clauses: `def render(user: User)(using config: Config)`',
      'Eliminates ambiguity and improves compiler error messages',
    ],
    modelAnswer:
      "In Scala 3, `given` instances replace Scala 2's implicit values to define contextual values and typeclass implementations cleanly. A `given` clause defines a value that can be synthesized by the compiler (e.g., `given Ordering[Int] = ...`). At the call site, methods declare dependencies using `using` clauses (e.g., `def sort[T](list: List[T])(using ord: Ordering[T])`). This clearly separates the definition of contextual capabilities (`given`) from their consumption (`using`).",
    codeSnippet:
      "// Scala 3 syntax\ntrait Show[T] { def show(v: T): String }\n\n// Defining a given instance\ngiven Show[Int] with {\n  def show(v: Int): String = s\"Integer: $v\"\n}\n\n// Consuming via using\ndef printValue[T](v: T)(using s: Show[T]): Unit = println(s.show(v))",
  },
  {
    id: 'scala-adv-6',
    round: 10,
    roundTitle: 'Round 10 — Advanced Scala, Metaprogramming, Concurrency & Akka',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are extension methods?',
    expectedKeypoints: [
      'Allows adding new methods to existing types without modifying their source code or using subclassing',
      'In Scala 2: created using `implicit class Extension(val target: TargetType)`',
      'In Scala 3: natively supported with `extension (target: TargetType) { def myMethod = ... }`',
    ],
    modelAnswer:
      "Extension methods allow you to add new methods to an existing class (even standard library classes like `String` or `Int`) without modifying its source code or using inheritance. In Scala 3, they are natively declared using the `extension` keyword.",
    codeSnippet:
      "// Scala 3 extension method\nextension (s: String)\n  def isEmail: Boolean = s.contains(\"@\") && s.contains(\".\")\n\nprintln(\"dev@scala.org\".isEmail) // true",
  },
  {
    id: 'scala-adv-7',
    round: 10,
    roundTitle: 'Round 10 — Advanced Scala, Metaprogramming, Concurrency & Akka',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are enums in Scala 3?',
    expectedKeypoints: [
      'First-class enum syntax introduced in Scala 3 using the `enum` keyword',
      'Replaces the verbose Scala 2 pattern of `sealed trait` + `case object`',
      'Can define parameterized cases, methods, fields, and full Generalized Algebraic Data Types (GADTs)',
    ],
    modelAnswer:
      "Scala 3 introduced first-class `enum` constructs, replacing the verbose Scala 2 pattern of defining a `sealed trait` with multiple `case object` children. Scala 3 enums are concise, type-safe, support parameters, methods, and can represent complex Generalized Algebraic Data Types (GADTs).",
    codeSnippet:
      "// Scala 3 enum\nenum Status(val code: Int) {\n  case Pending extends Status(100)\n  case Approved extends Status(200)\n  case Rejected extends Status(400)\n}\n\nprintln(Status.Approved.code) // 200",
  },
  {
    id: 'scala-adv-8',
    round: 10,
    roundTitle: 'Round 10 — Advanced Scala, Metaprogramming, Concurrency & Akka',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'What are opaque types?',
    expectedKeypoints: [
      'Scala 3 feature (`opaque type T = BaseType`) providing zero-overhead type abstractions',
      'Outside the defining scope, `T` is treated as a completely distinct, incompatible type from `BaseType`',
      'Inside the defining scope, `T` is recognized as equivalent to `BaseType`',
      'Delivers compile-time domain modeling safety without allocating wrapper heap objects at runtime',
    ],
    modelAnswer:
      "Opaque types (introduced in Scala 3) allow developers to define domain-specific type aliases that are completely opaque to outside code without incurring any runtime boxing overhead. For example, `opaque type UserId = Long` ensures that outside its defining companion, a `UserId` cannot be accidentally mixed up with a generic `Long` or `OrderId`. Unlike value classes or wrapper case classes, opaque types vanish completely at compile time, compiling directly to raw unboxed primitive types with zero memory penalty.",
    codeSnippet:
      "// Scala 3 opaque type\nobject Domain {\n  opaque type LogId = String\n  object LogId {\n    def apply(s: String): LogId = s\n  }\n}\n// Outside Domain, LogId is NOT a String; compiler rejects invalid assignments",
  },
  {
    id: 'scala-adv-9',
    round: 10,
    roundTitle: 'Round 10 — Advanced Scala, Metaprogramming, Concurrency & Akka',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'What are union types?',
    expectedKeypoints: [
      'Scala 3 feature denoted with `A | B`',
      'Represents a value that can be of type `A` OR type `B`',
      'Commutative: `A | B` is identical to `B | A`',
      'Alternative to `Either[A, B]` when tags are not required',
    ],
    modelAnswer:
      "Union types (written as `A | B` in Scala 3) represent values that can belong to either type `A` or type `B`. Unlike `Either[A, B]`, union types do not require wrapping values in `Left` or `Right` tags. They are commutative (`A | B` is identical to `B | A`), making them ideal for handling diverse return types or nullable Java APIs without wrapper overhead.",
    codeSnippet:
      "// Scala 3 union type\ndef parseInput(input: String): Int | String =\n  if (input.forall(_.isDigit)) input.toInt else input",
  },
  {
    id: 'scala-adv-10',
    round: 10,
    roundTitle: 'Round 10 — Advanced Scala, Metaprogramming, Concurrency & Akka',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'What are intersection types?',
    expectedKeypoints: [
      'Scala 3 feature denoted with `A & B`',
      'Represents a value that is simultaneously of type `A` AND type `B`',
      'Commutative: `A & B` is identical to `B & A`',
      'Replaces the compound type syntax `A with B` from Scala 2',
    ],
    modelAnswer:
      "Intersection types (written as `A & B` in Scala 3) represent values that simultaneously satisfy both type `A` and type `B`. A variable of type `A & B` can access all methods and fields from both types. Unlike compound types in Scala 2 (`A with B`), intersection types are symmetric and commutative (`A & B == B & A`).",
  },
  {
    id: 'scala-adv-11',
    round: 10,
    roundTitle: 'Round 10 — Advanced Scala, Metaprogramming, Concurrency & Akka',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is lazy evaluation?',
    expectedKeypoints: [
      'Evaluation strategy that delays the computation of an expression until its value is first accessed',
      'Saves CPU and memory if the value is never used',
      'Supports infinite streams and lazy data structures (`LazyList`)',
    ],
    modelAnswer:
      "Lazy evaluation is an evaluation model where an expression is not computed when it is defined, but rather deferred until the exact moment its value is first read during execution. If the value is never referenced, the computation never runs, saving processing time and memory. It also enables defining conceptually infinite data structures (such as `LazyList`).",
  },
  {
    id: 'scala-adv-12',
    round: 10,
    roundTitle: 'Round 10 — Advanced Scala, Metaprogramming, Concurrency & Akka',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is lazy val?',
    expectedKeypoints: [
      'A `val` modified with the `lazy` keyword (`lazy val x = expr`)',
      'Evaluated once on first access and memoized (cached) for all subsequent reads',
      'Thread-safe initialization enforced by the Scala runtime using double-checked locking',
      'Commonly used to resolve circular initialization dependencies or defer expensive operations',
    ],
    modelAnswer:
      "In Scala, a `lazy val` is an immutable value that is evaluated lazily on its first access rather than when it is defined. Once evaluated, the result is memoized (cached), and subsequent accesses return the cached value immediately without re-executing the initialization expression. Scala guarantees thread-safe initialization of `lazy val` using internal synchronization locks. It is commonly used for expensive I/O operations and resolving circular dependencies.",
    codeSnippet:
      "lazy val expensiveDatabaseConnection: Connection = {\n  println(\"Initializing heavy database connection...\")\n  Database.connect()\n}\n// The connection is NOT opened here, but only when expensiveDatabaseConnection is first called",
  },
  {
    id: 'scala-adv-13',
    round: 10,
    roundTitle: 'Round 10 — Advanced Scala, Metaprogramming, Concurrency & Akka',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'What are implicits/givens?',
    expectedKeypoints: [
      'Language mechanism for contextual resolution and typeclass patterns',
      'In Scala 2: `implicit val`, `implicit def`, `implicit class`',
      'In Scala 3: `given` instances and `using` parameters',
      'Allows the compiler to inject dependencies and type capabilities without manual parameter passing',
    ],
    modelAnswer:
      "Implicits (Scala 2) and Givens/Using (Scala 3) are Scala's contextual abstraction systems. They allow the compiler to look up and supply required values, configurations, or typeclass instances automatically based on their types. Rather than manually passing database connections, execution contexts, or serializers through every function call, developers declare them as contextual givens, and the compiler injects them safely at compile time.",
  },
  {
    id: 'scala-adv-14',
    round: 10,
    roundTitle: 'Round 10 — Advanced Scala, Metaprogramming, Concurrency & Akka',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are Futures?',
    expectedKeypoints: [
      'A monadic handle representing an asynchronous computation that will complete with a value or failure at some future time',
      'Non-blocking and asynchronous; requires an `ExecutionContext` (thread pool) to execute',
      'Supports functional composition via `.map`, `.flatMap`, and for-comprehensions',
      'Callbacks: `onComplete`, `foreach`',
    ],
    modelAnswer:
      "A `Future[T]` (from `scala.concurrent.Future`) is an object representing the eventual result of an asynchronous computation. A Future starts executing non-blockingly on a background thread managed by an `ExecutionContext`. Once completed, it holds either a `Success(value)` or a `Failure(exception)`. Because `Future` implements `map` and `flatMap`, multiple asynchronous computations can be composed sequentially or in parallel using for-comprehensions without blocking any threads.",
    codeSnippet:
      "import scala.concurrent.Future\nimport scala.concurrent.ExecutionContext.Implicits.global\n\nval futureUser = Future { fetchUserFromDb(101) }\nval futureOrders = Future { fetchOrdersForUser(101) }\n\n// Composed concurrently\nval combined: Future[(User, List[Order])] = for {\n  u <- futureUser\n  o <- futureOrders\n} yield (u, o)",
  },
  {
    id: 'scala-adv-15',
    round: 10,
    roundTitle: 'Round 10 — Advanced Scala, Metaprogramming, Concurrency & Akka',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is asynchronous programming?',
    expectedKeypoints: [
      'Programming model where long-running I/O or CPU tasks execute without blocking calling threads',
      'Threads are freed to handle other requests while waiting for network, disk, or timers',
      'Implemented in Scala via Futures, Promises, reactive streams, and the Actor model',
    ],
    modelAnswer:
      "Asynchronous programming is a non-blocking paradigm where long-running operations (like database queries or external HTTP calls) yield their calling threads while waiting for results to return. When the task completes, the runtime schedules the next step on an available thread pool. In Scala, asynchronous programming is achieved primarily through `Future`, `Promise`, and reactive libraries like Akka and ZIO, allowing small thread pools to service hundreds of thousands of concurrent requests.",
  },
  {
    id: 'scala-adv-16',
    round: 10,
    roundTitle: 'Round 10 — Advanced Scala, Metaprogramming, Concurrency & Akka',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is concurrency in Scala?',
    expectedKeypoints: [
      'Executing multiple computations during overlapping time intervals',
      'Multiple models in Scala: Low-level JVM threads (synchronized/volatile), Monadic Futures (`scala.concurrent.Future`), and the Actor Model (Akka/Pekko)',
      'Scala\'s immutability by default prevents data races and shared mutable state problems',
    ],
    modelAnswer:
      "Concurrency in Scala refers to coordinating multiple independent lines of execution. Scala supports several concurrency models:\n1. Functional Futures: Monadic asynchronous tasks orchestrated with thread pools.\n2. Actor Model (Akka / Apache Pekko): Message-driven, isolated state concurrency.\n3. Functional Effect Systems: Cats Effect / ZIO fibers (lightweight green threads).\nScala's default immutable data structures provide a massive advantage for concurrency because multiple threads can read data simultaneously without locks or data race hazards.",
  },
  {
    id: 'scala-adv-17',
    round: 10,
    roundTitle: 'Round 10 — Advanced Scala, Metaprogramming, Concurrency & Akka',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'What is Akka?',
    expectedKeypoints: [
      'A toolkit and runtime for building highly concurrent, distributed, fault-tolerant, message-driven applications on the JVM',
      'Implements the Actor Model: Actors encapsulate private state and communicate exclusively via asynchronous immutable message passing',
      'Features: Akka Actors, Akka Streams (reactive streams), Akka HTTP, Akka Cluster (distributed clustering and sharding)',
      'Self-healing resilience through "Let It Crash" philosophy and supervision hierarchies',
      'Open-source fork: Apache Pekko',
    ],
    modelAnswer:
      "Akka (and its open-source Apache fork, **Apache Pekko**) is a high-performance toolkit and ecosystem for building concurrent, distributed, resilient, and reactive systems on the JVM. Key pillars include:\n1. The Actor Model: Each Actor encapsulates state and behavior, processing messages sequentially from its mailbox without multi-threaded lock contention. Actors communicate strictly through asynchronous message passing.\n2. Fault Tolerance ('Let It Crash'): Actors form parent-child supervision hierarchies. If an actor fails due to an unexpected exception, its supervisor decides whether to restart, resume, or terminate it.\n3. Distribution & Clustering: Akka Cluster allows actors to be distributed seamlessly across multiple network machines, supporting distributed sharding, persistence, and virtual actor addressing.",
  },
];
