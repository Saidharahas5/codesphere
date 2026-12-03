export interface GoInterviewQuestion {
  id: string;
  round: number;
  roundTitle: string;
  category: 'Technical' | 'HR / Behavioral';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  question: string;
  expectedKeypoints: string[];
  modelAnswer: string;
}

export interface GoRoundMeta {
  round: number;
  title: string;
  shortTitle: string;
  category: 'Technical' | 'HR / Behavioral';
  description: string;
}

export const GO_INTERVIEW_ROUNDS: GoRoundMeta[] = [
  {
    round: 1,
    title: 'Round 1 — HR & Behavioral Questions',
    shortTitle: 'Round 1: HR & Intro',
    category: 'HR / Behavioral',
    description: 'Self-introduction, company motivation, backend/systems engineering strengths, and career vision.',
  },
  {
    round: 2,
    title: 'Round 2 — Go Basics & Architecture',
    shortTitle: 'Round 2: Go Basics',
    category: 'Technical',
    description: 'Golang origins at Google, design philosophy, compiler, packages, main package, and go.mod modules.',
  },
  {
    round: 3,
    title: 'Round 3 — Variables & Data Types',
    shortTitle: 'Round 3: Variables & Types',
    category: 'Technical',
    description: 'Basic data types, var vs :=, constants, type inference, explicit conversions, and zero values.',
  },
  {
    round: 4,
    title: 'Round 4 — Functions & Closures',
    shortTitle: 'Round 4: Functions',
    category: 'Technical',
    description: 'Function syntax, multiple returns, named return values, variadic parameters, closures, and recursion.',
  },
  {
    round: 5,
    title: 'Round 5 — Arrays, Slices & Maps ⭐⭐',
    shortTitle: 'Round 5: Arrays, Slices & Maps',
    category: 'Technical',
    description: 'Fixed arrays, dynamic slices, slice header internals, len vs cap, append reallocation, and hash maps.',
  },
  {
    round: 6,
    title: 'Round 6 — Structs, Pointers & Interfaces ⭐⭐⭐',
    shortTitle: 'Round 6: Structs & Interfaces',
    category: 'Technical',
    description: 'Struct composition over inheritance, pointer vs value receivers, implicit interface satisfaction, and any.',
  },
  {
    round: 7,
    title: 'Round 7 — Concurrency, Goroutines & Channels ⭐⭐⭐',
    shortTitle: 'Round 7: Concurrency & Channels',
    category: 'Technical',
    description: 'CSP concurrency model, M:N scheduler, goroutines vs OS threads, unbuffered vs buffered channels, select, WaitGroup, Mutex, and race detector.',
  },
  {
    round: 8,
    title: 'Round 8 — Error Handling, Defer, Panic & Recover',
    shortTitle: 'Round 8: Error Handling & Defer',
    category: 'Technical',
    description: 'Explicit error returns, defer execution order (LIFO), panic and recover mechanisms, and sentinel errors.',
  },
  {
    round: 9,
    title: 'Round 9 — Backend, net/http, JSON & Databases',
    shortTitle: 'Round 9: Web & DB',
    category: 'Technical',
    description: 'Standard library net/http, HTTP handlers, JSON serialization/deserialization, database/sql connection pooling, and HTTP error handling.',
  },
];

export const GO_MOCK_INTERVIEW_QUESTIONS: GoInterviewQuestion[] = [
  // ==========================================
  // ROUND 1: HR & BEHAVIORAL
  // ==========================================
  {
    id: 'go-hr-1',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'Tell me about yourself.',
    expectedKeypoints: [
      'Concise elevator pitch combining education and backend/systems engineering focus',
      'Hands-on experience with Go (Golang) building microservices, high-throughput APIs, or concurrent distributed systems',
      'Passion for performant, clean, idiomatic code and scalable cloud infrastructure',
      'What you are eager to contribute in this engineering role',
    ],
    modelAnswer:
      "Hello! I am a backend software engineer specializing in high-performance services and cloud-native architecture using Go (Golang). Over the course of my career and project work, I've designed concurrent microservices, RESTful APIs, and distributed event-driven pipelines leveraging Go's lightweight goroutines and standard library tooling. I appreciate Go's pragmatic philosophy—simplicity, zero magic, fast compile times, and robust type safety. Beyond coding, I care deeply about observability, automated testing with race detection, and writing maintainable code that scales seamlessly under heavy traffic. I'm excited about this opportunity because your team solves demanding scalability challenges where Go's concurrency model and performance shine.",
  },
  {
    id: 'go-hr-2',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'Why should we hire you?',
    expectedKeypoints: [
      'Deep grasp of idiomatic Go, CSP concurrency, and systems design principles',
      'Track record of building resilient, low-latency web services and microservices',
      'Pragmatic problem-solver who values simplicity and clean maintainable code',
      'Fast learner and proactive team collaborator who accelerates delivery velocity',
    ],
    modelAnswer:
      "You should hire me because I combine strong computer science fundamentals with hands-on proficiency in idiomatic Go and cloud-native engineering. I don't just write functional code; I understand low-level mechanics like the Go runtime scheduler, memory allocation (stack vs heap escape analysis), channel coordination, and efficient connection pooling. I bring a production mindset: writing comprehensive unit tests with benchmarks, instrumenting metrics, and minimizing overhead. Furthermore, I thrive in collaborative agile environments, learn new domain constraints rapidly, and take pride in delivering robust, zero-downtime services from day one.",
  },
  {
    id: 'go-hr-3',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'What are your strengths and weaknesses?',
    expectedKeypoints: [
      'Strengths: High-performance concurrent systems thinking, root-cause debugging, attention to clean architecture',
      'Weakness: Tendency to over-optimize code too early or dive too deep into compiler/runtime internals',
      'Mitigation: Using benchmarks, profiling (pprof), and business SLAs to guide optimization decisions pragmatically',
    ],
    modelAnswer:
      "My greatest strength is backend reliability and concurrent systems thinking. When architecting services in Go, I anticipate edge cases—deadlocks, race conditions, goroutine leaks, and backpressure—designing systems that handle unpredictable load gracefully. Another strength is clear technical communication and rigorous debugging using tools like delve, pprof, and the race detector.\n\nFor a weakness, I sometimes tend toward premature optimization—analyzing CPU allocations and micro-optimizing byte buffers before verifying if the bottleneck truly matters. To manage this, I adhere strictly to Donald Knuth's maxim: 'Premature optimization is the root of all evil.' I now always establish baseline profiling with pprof and benchmarks before touching production code paths, ensuring effort aligns with user impact.",
  },
  {
    id: 'go-hr-4',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'Why do you want to join our company?',
    expectedKeypoints: [
      'Knowledge of company product, engineering scale, and technological vision',
      'Desire to solve complex distributed systems and throughput challenges',
      'Alignment with company values, culture of engineering excellence, and growth trajectory',
    ],
    modelAnswer:
      "I want to join your company because you are tackling real-world distributed systems challenges where reliability, latency, and throughput are mission-critical. I've followed your engineering blog and open-source contributions, and I respect your focus on modern cloud-native architectures and developer velocity. Working here offers the opportunity to collaborate with talented systems engineers, deploy high-scale Go services, and directly contribute to products that impact thousands of users daily. The culture of ownership and engineering excellence makes this the exact environment where I want to grow long term.",
  },
  {
    id: 'go-hr-5',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'Where do you see yourself in 5 years?',
    expectedKeypoints: [
      'Growth into Senior or Staff Backend / Distributed Systems Engineer',
      'Architecting resilient distributed platforms and mentoring junior engineers',
      'Staying at the forefront of cloud-native infrastructure (Kubernetes, gRPC, microservices)',
    ],
    modelAnswer:
      "In 5 years, I see myself as a Senior or Staff Backend Systems Engineer leading the technical architecture of distributed platforms and high-scale services. I want to be someone the team relies on for complex system designs, performance auditing, and resilience patterns. Alongside technical leadership, I want to actively mentor junior developers, drive engineering best practices, and contribute to company architecture roadmaps while staying hands-on with cutting-edge cloud infrastructure.",
  },

  // ==========================================
  // ROUND 2: GO BASICS
  // ==========================================
  {
    id: 'go-basics-1',
    round: 2,
    roundTitle: 'Round 2 — Go Basics & Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is Go (Golang)?',
    expectedKeypoints: [
      'Open-source, statically typed, compiled programming language designed at Google',
      'Created by Robert Griesemer, Rob Pike, and Ken Thompson in 2007 (announced 2009)',
      'Known for simplicity, fast compilation, built-in concurrency primitives, and garbage collection',
      'Produces a single statically linked standalone executable binary without virtual machines',
    ],
    modelAnswer:
      "Go (often called Golang) is an open-source, statically typed, compiled programming language developed at Google by Robert Griesemer, Rob Pike, and Ken Thompson in 2007 and released publicly in 2009. It was designed to solve modern software engineering challenges: multicore processors, networked systems, massive codebases, and slow build times. Go combines the execution speed and type safety of C/C++ with the readability and development velocity of Python, featuring native concurrency (goroutines and channels), automatic garbage collection, and compilation into a single, self-contained native binary.",
  },
  {
    id: 'go-basics-2',
    round: 2,
    roundTitle: 'Round 2 — Go Basics & Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are the main features of Go?',
    expectedKeypoints: [
      'Simple, minimal syntax with only 25 keywords and no inheritance hierarchies',
      'Statically typed with strong type safety and type inference (:=)',
      'Blazing fast compilation directly to native machine code',
      'Native concurrency via goroutines (lightweight userspace threads) and channels (CSP model)',
      'Automatic garbage collection with sub-millisecond pause times',
      'Rich standard library (net/http, crypto, os, encoding/json) and built-in tooling (go fmt, go test, go vet)',
      'Single static binary distribution without runtime VM dependencies',
    ],
    modelAnswer:
      "The key features of Go include:\n1. **Language Simplicity:** Minimalist grammar with just 25 keywords, avoiding syntactic bloat, complex inheritance, and macros.\n2. **Statically Typed & Compiled:** Compiles straight to machine code, catching errors at compile time and executing at near-C speeds.\n3. **First-Class Concurrency:** Goroutines (2KB stack size vs 1-2MB OS threads) and channels based on Hoare's Communicating Sequential Processes (CSP).\n4. **Efficient Garbage Collection:** Highly tuned concurrent GC optimizing for sub-millisecond latencies.\n5. **Single Binary Deployment:** Produces self-contained binaries including the runtime, making containerization (Docker scratch images) trivial.\n6. **First-Class Toolchain:** Bundled tools like `go fmt` (universal code style), `go test`, `go vet`, and `go mod`.",
  },
  {
    id: 'go-basics-3',
    round: 2,
    roundTitle: 'Round 2 — Go Basics & Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Why was Go created?',
    expectedKeypoints: [
      'Frustration at Google with C++ compile times, complex syntax, and dependency management',
      'Need to efficiently exploit modern multi-core servers and massive distributed networks',
      'Desire for readable, maintainable codebases across thousands of engineers',
      'Bridging the gap between fast execution (C/C++) and fast developer productivity (Python/Java)',
    ],
    modelAnswer:
      "Go was created at Google to resolve severe developer productivity bottlenecks in massive multi-core, networked enterprise environments. In the mid-2000s, Google's main systems were written in C++ and Java. C++ builds took hours, dependency trees were fragile, and writing safe concurrent code with threads and mutexes was notoriously error-prone. Dynamic languages like Python were easy to write but too slow for high-throughput network services. Go was engineered to bridge this gap: offering lightning-fast compile times, native concurrency primitives, memory safety, and an uncompromising focus on simplicity and maintainability.",
  },
  {
    id: 'go-basics-4',
    round: 2,
    roundTitle: 'Round 2 — Go Basics & Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are the advantages of Go?',
    expectedKeypoints: [
      'High runtime performance and minimal memory footprint',
      'Unmatched concurrency handling with millions of goroutines',
      'Instantaneous build and test cycles',
      'Extremely easy learning curve and uniform style enforced by go fmt',
      'Comprehensive batteries-included standard library',
      'Trivial cross-compilation via GOOS and GOARCH environment variables',
    ],
    modelAnswer:
      "The primary advantages of Go are:\n- **High Performance & Low Latency:** Near-C raw throughput with predictable memory utilization.\n- **Scalable Concurrency:** Thousands to millions of concurrent goroutines can run simultaneously on low-spec hardware without thread exhaustion.\n- **Rapid Developer Feedback:** Compiles large codebases in seconds, drastically accelerating iteration.\n- **Simplicity & Team Consistency:** The lack of esoteric language features and strict formatting (`go fmt`) ensures code written by any engineer looks uniform and readable.\n- **Cross-Compilation:** Setting `GOOS=linux GOARCH=amd64 go build` effortlessly builds binaries for any target OS without external toolchains.\n- **Standard Library:** Powerful built-in packages like `net/http` mean external frameworks are often unnecessary.",
  },
  {
    id: 'go-basics-5',
    round: 2,
    roundTitle: 'Round 2 — Go Basics & Architecture',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is the difference between Go and C/C++?',
    expectedKeypoints: [
      'Memory management: Go has automatic garbage collection; C/C++ requires manual memory management (malloc/free, smart pointers)',
      'Safety: Go has memory safety, bounds checking, and no pointer arithmetic; C/C++ allows direct pointer arithmetic and unmanaged buffer access',
      'Concurrency: Go has built-in goroutines and channels; C/C++ relies on OS threads (pthreads, std::thread) and locks',
      'Object Orientation: Go uses composition and structural interfaces without class inheritance; C++ uses class hierarchies, virtual tables, and multiple inheritance',
      'Compilation output: Both compile to machine code, but Go includes a lightweight runtime (scheduler + GC) embedded in every binary',
    ],
    modelAnswer:
      "Key differences between Go and C/C++ include:\n1. **Memory Safety & GC:** Go provides automated garbage collection and bounds checks, preventing memory leaks, use-after-free, and buffer overflows. C/C++ requires manual memory management and raw memory access.\n2. **Pointer Arithmetic:** Go supports pointers for passing references, but explicitly forbids pointer arithmetic (unless using `unsafe`), preventing dangling memory access.\n3. **Concurrency:** Go features native goroutines and channels modeled on CSP. C++ uses OS threads with complex synchronization primitives.\n4. **OOP Paradigm:** C++ features classes, inheritance, polymorphism, templates, and operator overloading. Go has no classes or inheritance—it uses structs, receiver methods, and implicit interfaces.\n5. **Compile Speed & Binaries:** Go compiles exponentially faster than C++ templates and header inclusions, bundling a lightweight runtime inside the single binary.",
  },
  {
    id: 'go-basics-6',
    round: 2,
    roundTitle: 'Round 2 — Go Basics & Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is the Go compiler?',
    expectedKeypoints: [
      'The official compiler is gc (part of the standard Go distribution)',
      'Alternative compilers include gccgo and TinyGo (for WebAssembly/embedded microcontrollers)',
      'Directly generates architecture-specific native machine code (no bytecode or VM)',
      'Optimized for compilation speed, SSA (Static Single Assignment) form, and escape analysis',
    ],
    modelAnswer:
      "The primary Go compiler is `gc` (Go Compiler), which ships with the standard Go distribution and is invoked via commands like `go build` and `go run`. Unlike Java (which emits JVM bytecode) or C# (which compiles to IL), the Go compiler transforms source code directly into optimized machine code targeting the CPU architecture (x86_64, ARM, etc.). The Go compiler pipeline performs parsing, type checking, escape analysis (determining stack vs. heap allocation), and SSA (Static Single Assignment) intermediate representation optimization. Other specialized compilers exist, such as `gccgo` (integrated into GCC) and `TinyGo` (for microcontrollers and WebAssembly).",
  },
  {
    id: 'go-basics-7',
    round: 2,
    roundTitle: 'Round 2 — Go Basics & Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a package in Go?',
    expectedKeypoints: [
      'Primary unit of code modularity, organization, and namespace encapsulation',
      'Every Go source file begins with a package declaration (`package name`)',
      'Files in the same directory must share the same package name',
      'Capitalized identifiers are exported (public); lowercase identifiers are unexported (package-private)',
    ],
    modelAnswer:
      "A package in Go is the fundamental unit of code organization, modularity, and encapsulation. Every Go file must declare its package at the very top using `package <name>`. All `.go` files in a single directory belong to the same package.\n\nPackages also control visibility: Go uses naming conventions rather than `public`/`private` keywords. Any variable, struct, function, or method starting with an uppercase letter (e.g., `Calculator`, `PrintMessage`) is **exported** (accessible by other packages), while names starting with a lowercase letter (e.g., `helperFunc`, `token`) are **unexported** (private to that package).",
  },
  {
    id: 'go-basics-8',
    round: 2,
    roundTitle: 'Round 2 — Go Basics & Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is the main package?',
    expectedKeypoints: [
      'Special package name (`package main`) designating an executable program rather than a shared library',
      'Must contain the entry point function `func main()`',
      'Tells `go build` to generate an executable binary file rather than an archive package',
    ],
    modelAnswer:
      "The `main` package is a special, reserved package declaration in Go that indicates the source file is intended to compile into an **executable program** rather than a reusable library. When you run `go build` on a package named `main`, the compiler links the runtime and produces an executable binary. The `main` package must contain a `main()` function, which acts as the application's entry point.",
  },
  {
    id: 'go-basics-9',
    round: 2,
    roundTitle: 'Round 2 — Go Basics & Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is the purpose of the main() function?',
    expectedKeypoints: [
      'The entry point of every Go executable application',
      'Takes no arguments and returns no value (`func main()`)',
      'Program execution begins here and terminates when `main()` exits (terminating background goroutines)',
      'Arguments are accessed via the `os.Args` slice; exit codes are set via `os.Exit()`',
    ],
    modelAnswer:
      "The `main()` function is the application entry point where Go programs begin execution. It has the signature `func main()`—it accepts no parameters and returns nothing. Command-line arguments are accessed through `os.Args` from the standard library, and exit status codes are set via `os.Exit(code)`. When `main()` finishes executing, the entire program immediately terminates, even if other background goroutines are still running.",
  },
  {
    id: 'go-basics-10',
    round: 2,
    roundTitle: 'Round 2 — Go Basics & Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is go.mod?',
    expectedKeypoints: [
      'The root file of a Go module defining module path, Go language version, and third-party dependencies',
      'Introduced with Go 1.11 to replace the legacy GOPATH workspace requirement',
      'Paired with go.sum which stores cryptographic hashes for reproducible builds and security',
      'Managed via commands like `go mod init`, `go mod tidy`, and `go get`',
    ],
    modelAnswer:
      "`go.mod` is the root configuration file for Go Modules, Go's official dependency management system introduced in Go 1.11 to replace the rigid `$GOPATH` directory structure. Located at the root of a project, `go.mod` declares:\n1. The module's canonical import path (e.g., `module github.com/user/myproject`)\n2. The minimum Go version required (e.g., `go 1.23`)\n3. Direct and indirect external dependencies with their semantic versions\n\nIt is accompanied by `go.sum`, which stores cryptographic checksums of downloaded modules to ensure dependency integrity and reproducible builds. Developers manage it with `go mod tidy` to clean up unused imports.",
  },

  // ==========================================
  // ROUND 3: VARIABLES & DATA TYPES
  // ==========================================
  {
    id: 'go-types-1',
    round: 3,
    roundTitle: 'Round 3 — Variables & Data Types',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are the basic data types in Go?',
    expectedKeypoints: [
      'Boolean: bool (true or false)',
      'Numeric integers: int, int8, int16, int32, int64 and unsigned equivalents uint, uint8 (byte), uint16, uint32, uint64, uintptr',
      'Floating point: float32, float64',
      'Complex numbers: complex64, complex128',
      'Strings: string (immutable sequence of UTF-8 encoded bytes)',
      'Aliases: byte (alias for uint8) and rune (alias for int32 representing a Unicode code point)',
    ],
    modelAnswer:
      "Go's basic data types fall into several categories:\n- **Boolean:** `bool` (values `true` and `false`).\n- **Integers:** Signed (`int`, `int8`, `int16`, `int32`, `int64`) and Unsigned (`uint`, `uint8`, `uint16`, `uint32`, `uint64`, `uintptr`). `int` and `uint` default to 32 or 64 bits depending on the host CPU.\n- **Floating-point:** `float32` and `float64` (IEEE-754 standard).\n- **Complex:** `complex64` and `complex128`.\n- **String:** `string`, an immutable sequence of read-only bytes typically representing UTF-8 text.\n- **Type Aliases:** `byte` is an alias for `uint8`, and `rune` is an alias for `int32` representing a Unicode code point.",
  },
  {
    id: 'go-types-2',
    round: 3,
    roundTitle: 'Round 3 — Variables & Data Types',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do you declare a variable in Go?',
    expectedKeypoints: [
      'Using the var keyword with explicit type: `var age int = 25` or `var age int`',
      'Using the var keyword with type inference: `var name = "Alice"`',
      'Using short variable declaration operator :=: `count := 10`',
      'Grouped block declarations: `var ( x int; y string )`',
    ],
    modelAnswer:
      "In Go, variables can be declared in several ways:\n1. **Standard `var` declaration:**\n   ```go\n   var age int = 25\n   var name string        // Initialized to zero-value \"\"\n   ```\n2. **Type-inferred `var` declaration:**\n   ```go\n   var city = \"San Francisco\"\n   ```\n3. **Short variable declaration (`:=`):**\n   ```go\n   count := 42            // Available only inside function bodies\n   ```\n4. **Grouped declarations:**\n   ```go\n   var (\n       active bool = true\n       timeout = 30\n   )\n   ```",
  },
  {
    id: 'go-types-3',
    round: 3,
    roundTitle: 'Round 3 — Variables & Data Types',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Difference between var and :=.',
    expectedKeypoints: [
      'Scope: `var` can be used at package level and function level; `:=` is strictly limited to inside functions',
      'Initialization: `var` can declare without initial values (giving zero value); `:=` requires an initial value',
      'Type specification: `var` allows explicit typing or inference; `:=` always infers the type',
      'Re-declaration: `:=` permits re-declaration of existing variables provided at least one new variable is declared on the left side',
    ],
    modelAnswer:
      "The differences between `var` and `:=` are:\n- **Scope:** `var` can be used both at the package/global level and inside functions. `:=` (short variable declaration) can **only** be used inside function blocks; using it at package level causes a syntax error.\n- **Initial Values:** With `var`, you can declare variables without assigning an initial value (`var total int`), which defaults to its zero value. `:=` mandates an initial value on the right-hand side (`total := 0`).\n- **Explicit Types:** `var` allows you to explicitly specify the type (`var id int64 = 1`), whereas `:=` always infers the type based on the literal (`id := 1` infers `int`).\n- **Re-declaration:** `:=` allows redeclaring an existing variable if at least one other newly introduced variable is present in the assignment (e.g., `val, err := doSomething()`).",
  },
  {
    id: 'go-types-4',
    round: 3,
    roundTitle: 'Round 3 — Variables & Data Types',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are constants in Go?',
    expectedKeypoints: [
      'Declared with `const` keyword; values must be determined at compile time',
      'Cannot be changed during runtime and cannot be assigned function call results',
      'Can be typed or untyped (untyped constants possess arbitrary precision until bound)',
      'The `iota` enumerator can generate sequential constant values in const blocks',
    ],
    modelAnswer:
      "Constants in Go are immutable values declared using the `const` keyword whose values are evaluated strictly at compile time. Because they must be known at compile time, they cannot be initialized with runtime function returns.\n```go\nconst Pi = 3.14159\nconst StatusOK = 200\n```\nGo features **untyped constants**, which have arbitrary precision and adapt to the target type without explicit casting. In addition, the `iota` keyword serves as an elegant enumerator inside `const` blocks:\n```go\nconst (\n    Sunday = iota // 0\n    Monday        // 1\n    Tuesday       // 2\n)\n```",
  },
  {
    id: 'go-types-5',
    round: 3,
    roundTitle: 'Round 3 — Variables & Data Types',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is type inference?',
    expectedKeypoints: [
      'Compiler automatically deduces the variable type based on the assigned expression value',
      'Occurs with `:=` and `var name = value` syntax',
      'Go remains 100% statically typed—type is fixed once inferred at compile time',
    ],
    modelAnswer:
      "Type inference in Go is a compiler capability where the type of a variable is automatically deduced from the value assigned to it during initialization, eliminating redundant type annotations. For example, in `x := 42`, the compiler infers `x` as type `int`. In `message := \"hello\"`, it infers `string`. Crucially, Go remains strictly statically typed—once the type is inferred during compilation, `x` cannot later be assigned a `string` or any other type.",
  },
  {
    id: 'go-types-6',
    round: 3,
    roundTitle: 'Round 3 — Variables & Data Types',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is type conversion?',
    expectedKeypoints: [
      'Converting a value from one type to another using the `T(v)` syntax',
      'Go has NO implicit type conversion—all conversions must be explicit',
      'Even int and int64 require explicit conversion to prevent subtle arithmetic bugs',
    ],
    modelAnswer:
      "Type conversion is the process of converting a value of one data type into another using the syntax `TargetType(value)`. Unlike C or JavaScript, **Go has absolutely no implicit type conversion** (no type coercion). For instance:\n```go\nvar a int = 42\nvar b float64 = float64(a) // Explicit conversion required\nvar c int64 = int64(a)     // Even int to int64 requires explicit casting\n```\nAttempting `var b float64 = a` triggers a compile-time error. This strictness eliminates insidious overflow, precision, and truncation bugs.",
  },
  {
    id: 'go-types-7',
    round: 3,
    roundTitle: 'Round 3 — Variables & Data Types',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is the zero value in Go?',
    expectedKeypoints: [
      'Default value automatically assigned to variables declared without an explicit initialization',
      'Guarantees memory is always in a known, safe state (no uninitialized garbage memory)',
      'Numbers: 0 (or 0.0 for floats)',
      'Booleans: false',
      'Strings: "" (empty string)',
      'Pointers, slices, maps, channels, functions, interfaces: nil',
    ],
    modelAnswer:
      "In Go, variables declared without an explicit initial value are automatically assigned their **zero value**. This eliminates uninitialized garbage memory found in languages like C/C++.\nThe standard zero values are:\n- `0` for numeric types (`int`, `uint`, `float32`, `float64`, `byte`, `rune`)\n- `false` for boolean (`bool`)\n- `\"\"` (empty string) for `string`\n- `nil` for pointers, slices, maps, channels, interfaces, and function types\n- For `struct` types, all constituent fields are recursively initialized to their zero values.",
  },
  {
    id: 'go-types-8',
    round: 3,
    roundTitle: 'Round 3 — Variables & Data Types',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is the difference between an array and a slice?',
    expectedKeypoints: [
      'Array has fixed length determined at compile-time: `[5]int`; size is part of its type',
      'Array is a value type: assigning or passing copies the entire underlying memory',
      'Slice is dynamic and resizable: `[]int`',
      'Slice is a lightweight 3-word reference struct: pointer to backing array, length, and capacity',
      'Slices are idiomatic in Go; arrays are primarily used as backing storage',
    ],
    modelAnswer:
      "The primary differences are:\n1. **Fixed vs Dynamic Size:** An array has a fixed length defined at compile time (e.g., `[5]int`), and its size is part of its type (`[5]int` and `[10]int` are incompatible types). A slice has a dynamic length (e.g., `[]int`) that can grow via `append()`.\n2. **Value vs Header:** Arrays are value types; assigning an array or passing it to a function copies all its elements. A slice is a lightweight 24-byte header consisting of three components: a pointer to a backing array, `len` (current count), and `cap` (maximum capacity before reallocation).\n3. **Idiomatic Usage:** In Go, slices are ubiquitous for collections and API parameters, while arrays are rarely used directly except as fixed-size buffers or when maximum stack allocation is required.",
  },

  // ==========================================
  // ROUND 4: FUNCTIONS
  // ==========================================
  {
    id: 'go-func-1',
    round: 4,
    roundTitle: 'Round 4 — Functions & Closures',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do you define a function in Go?',
    expectedKeypoints: [
      'Keyword `func`, function name, parameter list with types, optional return types, and code block',
      'Parameter types can be collapsed: `func add(a, b int) int`',
      'Exported functions start with capital letters; private ones start with lowercase',
    ],
    modelAnswer:
      "A function in Go is defined using the `func` keyword:\n```go\nfunc add(x int, y int) int {\n    return x + y\n}\n```\nWhen consecutive parameters share the same type, you can omit the type from all but the last: `func add(x, y int) int`. If a function doesn't return anything, the return type is omitted entirely: `func logMessage(msg string) { ... }`.",
  },
  {
    id: 'go-func-2',
    round: 4,
    roundTitle: 'Round 4 — Functions & Closures',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Can a Go function return multiple values?',
    expectedKeypoints: [
      'Yes, Go natively supports returning multiple values',
      'Return types are enclosed in parentheses: `func divide(a, b float64) (float64, error)`',
      'Idiomatic standard for error handling: returning `(result, err)` pairs',
      'Values can be captured or discarded using the blank identifier `_`',
    ],
    modelAnswer:
      "Yes, Go has first-class native support for multiple return values. Return types are listed in parentheses following the parameter list:\n```go\nfunc divide(a, b float64) (float64, error) {\n    if b == 0 {\n        return 0, errors.New(\"division by zero\")\n    }\n    return a / b, nil\n}\n```\nThis feature forms the bedrock of idiomatic Go error handling, avoiding the need for try/catch exceptions or out-parameter pointers. Callers can unpack the values or discard unneeded ones using `_`:\n```go\nres, err := divide(10, 2)\nresOnly, _ := divide(10, 2)\n```",
  },
  {
    id: 'go-func-3',
    round: 4,
    roundTitle: 'Round 4 — Functions & Closures',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are named return values?',
    expectedKeypoints: [
      'Return values can be declared with names in the signature: `func split(sum int) (x, y int)`',
      'Treated as variables defined at the top of the function initialized to their zero values',
      'Enables "naked" returns (`return` without arguments), though naked returns in long functions are discouraged for readability',
    ],
    modelAnswer:
      "Named return values allow you to name the variables returned in the function signature. They are automatically treated as variables initialized to their zero values at the start of the function:\n```go\nfunc calculate(x, y int) (sum int, product int) {\n    sum = x + y\n    product = x * y\n    return // Naked return returns sum and product\n}\n```\nWhile naked returns are concise in short functions, Go style guides recommend explicitly specifying return variables in larger functions (`return sum, product`) to maintain clarity and prevent accidental shadowing.",
  },
  {
    id: 'go-func-4',
    round: 4,
    roundTitle: 'Round 4 — Functions & Closures',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are variadic functions?',
    expectedKeypoints: [
      'Functions that can accept zero or more arguments of a specified type',
      'Denoted by ellipsis (`...Type`) before the parameter type in the signature',
      'Inside the function, the parameter behaves as a slice (`[]Type`)',
      'Existing slices can be passed using the unpacking operator `slice...`',
    ],
    modelAnswer:
      "A variadic function is a function that accepts any number of trailing arguments of a specific type. It is indicated with `...` before the type:\n```go\nfunc sum(nums ...int) int {\n    total := 0\n    for _, n := range nums {\n        total += n\n    }\n    return total\n}\n```\nInside the function, `nums` is treated as a slice `[]int`. You can call it with individual arguments: `sum(1, 2, 3)` or unpack an existing slice using the `...` suffix: `items := []int{1, 2, 3}; sum(items...)`. `fmt.Println` and `fmt.Printf` are classic examples of variadic functions.",
  },
  {
    id: 'go-func-5',
    round: 4,
    roundTitle: 'Round 4 — Functions & Closures',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is an anonymous function?',
    expectedKeypoints: [
      'Function defined without an identifier/name',
      'Can be assigned to variables, passed as arguments, or immediately invoked (IIFE)',
      'Commonly used with `go` for launching quick goroutines or with `defer` for cleanup logic',
    ],
    modelAnswer:
      "An anonymous function (or function literal) is a function defined without an assigned name. In Go, functions are first-class citizens, so anonymous functions can be assigned to variables, passed to other functions, or invoked immediately:\n```go\n// Assigned to variable\ngreet := func(name string) {\n    fmt.Println(\"Hello,\", name)\n}\ngreet(\"Gopher\")\n\n// Immediately invoked (IIFE)\nfunc() {\n    fmt.Println(\"Executed immediately!\")\n}()\n\n// Inline goroutine\ngo func(id int) {\n    process(id)\n}(42)\n```",
  },
  {
    id: 'go-func-6',
    round: 4,
    roundTitle: 'Round 4 — Functions & Closures',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a closure?',
    expectedKeypoints: [
      'An anonymous function that references and binds variables from outside its body scope',
      'The function retains and can mutate these bound variables across multiple calls',
      'Escapes variables to the heap when returned from the outer function',
    ],
    modelAnswer:
      "A closure is a function value that references variables from outside its own body. The closure binds to these variables, meaning it can both access and modify them even after the outer enclosing function has completed execution:\n```go\nfunc createCounter() func() int {\n    count := 0\n    return func() int {\n        count++\n        return count\n    }\n}\n\nc1 := createCounter()\nfmt.Println(c1()) // 1\nfmt.Println(c1()) // 2\n```\nHere, `count` escapes from the stack to the heap because the inner closure retains a live reference to it across invocations.",
  },
  {
    id: 'go-func-7',
    round: 4,
    roundTitle: 'Round 4 — Functions & Closures',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is recursion?',
    expectedKeypoints: [
      'A function calling itself to break a problem into smaller subproblems',
      'Requires a base condition to terminate execution and avoid infinite calls',
      'Go does not perform tail-call optimization, so deep recursion can lead to stack exhaustion',
    ],
    modelAnswer:
      "Recursion is a programming technique where a function calls itself directly or indirectly until it reaches a defined base condition. A classic example is calculating a factorial:\n```go\nfunc factorial(n int) int {\n    if n <= 1 {\n        return 1 // Base case\n    }\n    return n * factorial(n - 1) // Recursive case\n}\n```\nIn Go, goroutines start with small stacks (2KB) that grow dynamically as needed. However, because the Go compiler does **not** perform tail-call optimization (TCO), excessively deep recursion can consume significant stack space, and iterative loops are generally preferred for deep traversals.",
  },

  // ==========================================
  // ROUND 5: ARRAYS, SLICES & MAPS
  // ==========================================
  {
    id: 'go-collections-1',
    round: 5,
    roundTitle: 'Round 5 — Arrays, Slices & Maps ⭐⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is an array?',
    expectedKeypoints: [
      'Numbered sequence of elements of a single type with fixed, compile-time length',
      'Contiguous block of memory allocated either on the stack or heap',
      'Length cannot be changed after declaration: `var a [5]int`',
      'Value type: copying an array duplicates the entire memory buffer',
    ],
    modelAnswer:
      "An array in Go is a fixed-length, contiguous sequence of elements of a single specified type. Its length is defined at compile time and forms part of its type definition (e.g., `[3]int` is a completely distinct type from `[5]int`). Arrays are value types; assigning one array to another or passing it as a function argument creates a full byte-by-byte copy rather than sharing a reference:\n```go\nvar arr [3]string = [3]string{\"Go\", \"Rust\", \"C++\"}\n```",
  },
  {
    id: 'go-collections-2',
    round: 5,
    roundTitle: 'Round 5 — Arrays, Slices & Maps ⭐⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a slice?',
    expectedKeypoints: [
      'Dynamically sized, flexible view into an underlying array',
      'Composed of 3 fields: Pointer (`Data`), Length (`Len`), and Capacity (`Cap`)',
      'Created via slice literals `[]int{1, 2}`, slicing syntax `arr[1:3]`, or `make([]int, len, cap)`',
      'Passing a slice passes its 24-byte header, pointing to the same backing array',
    ],
    modelAnswer:
      "A slice is a dynamically sized, flexible abstraction built on top of Go's array type. It does not store data directly; instead, it is a lightweight 24-byte struct (on 64-bit systems) containing:\n1. A pointer to the underlying backing array\n2. Length (`len`): the number of elements currently in the slice\n3. Capacity (`cap`): the maximum number of elements from the slice start to the end of the backing array\n\nSlices are created using literals `s := []int{1, 2, 3}`, slicing operators `s = arr[1:4]`, or the `make` built-in function `s := make([]int, length, capacity)`.",
  },
  {
    id: 'go-collections-3',
    round: 5,
    roundTitle: 'Round 5 — Arrays, Slices & Maps ⭐⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are len() and cap()?',
    expectedKeypoints: [
      '`len(s)` returns the number of elements currently present in the slice/array/map/string/channel',
      '`cap(s)` returns the capacity: maximum number of elements the slice can hold before reallocating memory',
      'For an array, `len()` and `cap()` are always equal to the fixed array size',
      'For channels, `cap()` represents the buffer size',
    ],
    modelAnswer:
      "In Go:\n- `len(v)` returns the **length**—the number of elements currently populated in a slice, array, map, string, or channel buffer.\n- `cap(v)` returns the **capacity**—the maximum number of elements a slice can accommodate without allocating a new backing array. For an array, `cap()` is equal to `len()`. For a buffered channel, `cap()` returns the channel's buffer size.\n\nExample:\n```go\ns := make([]int, 3, 5) // len=3, cap=5\nfmt.Println(len(s))    // Output: 3\nfmt.Println(cap(s))    // Output: 5\n```",
  },
  {
    id: 'go-collections-4',
    round: 5,
    roundTitle: 'Round 5 — Arrays, Slices & Maps ⭐⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What does append() do?',
    expectedKeypoints: [
      'Built-in function that adds elements to the end of a slice',
      'If length < capacity, updates the existing backing array and increments length',
      'If length == capacity, allocates a new, larger backing array (usually doubling capacity), copies existing elements, appends new item, and returns updated slice',
      'Must always reassign return value: `s = append(s, val)`',
    ],
    modelAnswer:
      "The built-in `append(slice, ...elements)` function appends elements to the end of a slice. Here is how it functions internally:\n1. **Sufficient Capacity (`len < cap`):** The new element is written directly to the existing backing array at index `len`, and `len` is incremented. The backing array pointer remains unchanged.\n2. **Exceeded Capacity (`len == cap`):** The Go runtime allocates a brand-new, larger backing array (typically doubling the size for small slices, with a growth factor around 1.25x for large slices), copies existing items over, inserts the new element, and points the new slice header to the newly allocated array.\n\nBecause the backing array pointer might change upon reallocation, you must always capture the return value: `s = append(s, elem)`.",
  },
  {
    id: 'go-collections-5',
    round: 5,
    roundTitle: 'Round 5 — Arrays, Slices & Maps ⭐⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a map in Go?',
    expectedKeypoints: [
      'Built-in associative hash table mapping keys to values: `map[KeyType]ValueType`',
      'Keys must be comparable types (supporting `==` and `!=` operators; slices and functions cannot be keys)',
      'Unordered iteration (Go runtime intentionally randomizes map iteration order to prevent dependency on order)',
      'Reference type initialized using `make(map[K]V)` or map literal; reading uninitialized nil map returns zero value, but writing panics',
    ],
    modelAnswer:
      "A map in Go is a built-in, dynamically sized hash table that stores key-value pairs (`map[KeyType]ValueType`). Key characteristics include:\n- **Key Constraints:** Keys must be comparable types supporting equality operators (`==`), such as integers, strings, booleans, structs, and pointers. Slices, maps, and functions cannot serve as keys.\n- **Initialization:** Maps must be initialized with `make(map[string]int)` or a literal before writing. Writing to an uninitialized (`nil`) map causes a runtime panic, though reading from a nil map safely returns the zero value.\n- **Iteration Order:** Map iteration using `for k, v := range m` is intentionally randomized by the Go runtime across runs to prevent developers from depending on insertion order.",
  },
  {
    id: 'go-collections-6',
    round: 5,
    roundTitle: 'Round 5 — Arrays, Slices & Maps ⭐⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'How do you add and delete elements in a map?',
    expectedKeypoints: [
      'Add or update: `m[key] = value`',
      'Delete: `delete(m, key)` (built-in function; safe even if key does not exist)',
      'Check existence using comma-ok idiom: `val, ok := m[key]`',
    ],
    modelAnswer:
      "Operations on Go maps:\n- **Adding / Updating:**\n  ```go\n  m := make(map[string]int)\n  m[\"apple\"] = 5 // Adds key \"apple\" with value 5\n  ```\n- **Deleting:**\n  ```go\n  delete(m, \"apple\") // Removes \"apple\"; no-op if key is absent\n  ```\n- **Checking existence (Comma-ok idiom):** In Go, accessing a nonexistent key returns the type's zero value. To distinguish between a key holding the zero value and a key that is missing, use:\n  ```go\n  val, ok := m[\"orange\"]\n  if ok {\n      fmt.Println(\"Found:\", val)\n  } else {\n      fmt.Println(\"Key does not exist\")\n  }\n  ```",
  },
  {
    id: 'go-collections-7',
    round: 5,
    roundTitle: 'Round 5 — Arrays, Slices & Maps ⭐⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between slice and map.',
    expectedKeypoints: [
      'Slice is an ordered sequence indexed by integers starting at 0; map is an unordered key-value store indexed by arbitrary comparable keys',
      'Slice has predictable sequential memory layout and supports fast indexing and sub-slicing; map uses hash buckets with hash lookups',
      'Slices are safe to read when nil (len=0); reading a nil map returns zero value, but writing to a nil map panics',
      'Neither is safe for concurrent write access without external synchronization (sync.RWMutex or sync.Map)',
    ],
    modelAnswer:
      "Key differences between slice and map:\n1. **Data Model:** A slice is an ordered, 0-indexed list of elements backed by contiguous memory. A map is an unordered hash table associating arbitrary comparable keys with values.\n2. **Lookups:** Slice lookups by index are O(1) memory offsets. Map lookups hash the key and search bucket chains, achieving amortized O(1) time.\n3. **Ordering:** Slices preserve insertion order. Maps randomize iteration order by design.\n4. **Concurrency:** Neither is thread-safe for concurrent writes. Concurrent map writes will crash the program with a fatal runtime error (`fatal error: concurrent map writes`), requiring `sync.RWMutex` or `sync.Map`.",
  },

  // ==========================================
  // ROUND 6: STRUCTS, POINTERS & INTERFACES
  // ==========================================
  {
    id: 'go-oop-1',
    round: 6,
    roundTitle: 'Round 6 — Structs, Pointers & Interfaces ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a struct?',
    expectedKeypoints: [
      'User-defined composite type grouping named fields together',
      'Go’s equivalent to classes, but without inheritance',
      'Supports composition via struct embedding (anonymous fields)',
      'Field visibility controlled by capitalization of field names',
    ],
    modelAnswer:
      "A struct (structure) in Go is a composite user-defined type that groups together zero or more named fields under a single entity. It serves as Go's alternative to classes in traditional OOP:\n```go\ntype User struct {\n    ID       int\n    Username string\n    Email    string\n    Active   bool\n}\n```\nGo supports composition over inheritance through **struct embedding**, where embedding one struct inside another automatically promotes the inner struct's fields and methods to the outer struct without requiring traditional class hierarchies.",
  },
  {
    id: 'go-oop-2',
    round: 6,
    roundTitle: 'Round 6 — Structs, Pointers & Interfaces ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a method in Go?',
    expectedKeypoints: [
      'A function with a special receiver argument placed between `func` and the method name',
      'Binds behavior directly to a type (struct or user-defined type)',
      'Syntax: `func (r ReceiverType) MethodName(params) returns`',
    ],
    modelAnswer:
      "In Go, a method is a function with a special **receiver** argument declared before the function name, binding the function to that specific type:\n```go\ntype Rectangle struct {\n    Width, Height float64\n}\n\n// Method with value receiver (r Rectangle)\nfunc (r Rectangle) Area() float64 {\n    return r.Width * r.Height\n}\n\nrect := Rectangle{Width: 10, Height: 5}\nfmt.Println(rect.Area()) // 50\n```",
  },
  {
    id: 'go-oop-3',
    round: 6,
    roundTitle: 'Round 6 — Structs, Pointers & Interfaces ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Method vs function?',
    expectedKeypoints: [
      'A function is independent with no receiver; called directly by package: `math.Sqrt(x)`',
      'A method is tied to a specific receiver type; called via instance: `rect.Area()`',
      'Methods enable types to satisfy interfaces implicitly',
    ],
    modelAnswer:
      "The differences are:\n- **Definition:** A standard function has no receiver (`func Add(a, b int) int`), whereas a method specifies a receiver parameter (`func (c *Counter) Increment()`).\n- **Invocation:** Functions are called directly in package scope (`pkg.DoWork()`). Methods are called on instances using dot notation (`instance.DoWork()`).\n- **Interface Fulfillment:** Methods allow user-defined types to implement Go interfaces. If a struct implements all methods defined in an interface, it implicitly satisfies that interface.",
  },
  {
    id: 'go-oop-4',
    round: 6,
    roundTitle: 'Round 6 — Structs, Pointers & Interfaces ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a pointer in Go?',
    expectedKeypoints: [
      'Variable that holds the memory address of another variable',
      'Declared with `*Type`; address obtained using `&` (address-of operator)',
      'Dereferenced using `*` to read or modify the underlying value',
      'Go does NOT allow pointer arithmetic (maintains memory safety)',
      'Zero value of a pointer is nil',
    ],
    modelAnswer:
      "A pointer in Go holds the memory address of a value. Pointers allow functions and methods to mutate data in-place and pass large structs efficiently without copying memory:\n```go\nx := 10\np := &x      // p is of type *int, storing memory address of x\n*p = 20      // Dereference p to mutate x\nfmt.Println(x) // Prints 20\n```\nCrucially, unlike C/C++, Go strictly prohibits pointer arithmetic (e.g., `p++` is invalid syntax unless using the `unsafe` package), preventing invalid memory access while preserving performance.",
  },
  {
    id: 'go-oop-5',
    round: 6,
    roundTitle: 'Round 6 — Structs, Pointers & Interfaces ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between pointer and value receiver.',
    expectedKeypoints: [
      'Value receiver `func (t Type)` receives a copy of the struct; mutations do not affect the original caller',
      'Pointer receiver `func (t *Type)` receives memory address; mutations modify the original instance',
      'Pointer receivers avoid copying overhead for large structs',
      'Consistency rule: if one method needs a pointer receiver to mutate state, all methods on that type should generally use pointer receivers',
    ],
    modelAnswer:
      "The difference lies in mutation and copy semantics:\n1. **Value Receiver (`func (u User) GetName()`):** The method receives a copy of the receiver struct. Any field modifications made inside the method stay local to the copy and do not alter the caller's struct. It is safe for concurrent reads.\n2. **Pointer Receiver (`func (u *User) SetEmail(email string)`):** The method receives a pointer to the original instance. Any changes mutate the original struct directly. Additionally, for large structs, pointer receivers eliminate the CPU overhead of copying memory on every call.\n\n**Rule of Thumb:** Use pointer receivers if the method must modify the receiver, if the struct is large, or to maintain consistency across a type's method set.",
  },
  {
    id: 'go-oop-6',
    round: 6,
    roundTitle: 'Round 6 — Structs, Pointers & Interfaces ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is an interface in Go?',
    expectedKeypoints: [
      'Custom type defined as a set of method signatures',
      'Enables polymorphism and decoupled architecture',
      'Implemented implicitly—no `implements` keyword required (structural typing / duck typing)',
      'An interface variable holds both the concrete type and the concrete value',
    ],
    modelAnswer:
      "An interface in Go is an abstract type defined exclusively by a set of method signatures. It specifies what behavior is expected rather than how it is implemented:\n```go\ntype Reader interface {\n    Read(p []byte) (n int, err error)\n}\n```\nAny type that implements all methods declared in an interface automatically and implicitly implements that interface—there is no `implements` keyword. This duck-typing model ('if it walks like a duck and quacks like a duck, it is a duck') keeps packages decoupled and makes unit testing with mocks effortless.",
  },
  {
    id: 'go-oop-7',
    round: 6,
    roundTitle: 'Round 6 — Structs, Pointers & Interfaces ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'How are interfaces implemented in Go?',
    expectedKeypoints: [
      'Implicit implementation: any type that implements the interface’s required method signatures satisfies it',
      'No explicit declaration or dependencies on the interface package required',
      'Enables true decoupling (interfaces are typically declared by consumers, not producers)',
    ],
    modelAnswer:
      "Interfaces are implemented **implicitly** in Go. A type does not need to declare that it implements an interface. As long as the type defines methods with matching names, parameters, and return types, the Go compiler automatically recognizes it as satisfying that interface:\n```go\ntype Greeter interface {\n    Greet() string\n}\n\ntype Person struct{ Name string }\n\n// Implicitly satisfies Greeter without importing Greeter's package\nfunc (p Person) Greet() string {\n    return \"Hello, I am \" + p.Name\n}\n```\nThis enables Go's powerful design guideline: *'Accept interfaces, return structs'*, allowing consumers to define interfaces tailored strictly to their own needs.",
  },
  {
    id: 'go-oop-8',
    round: 6,
    roundTitle: 'Round 6 — Structs, Pointers & Interfaces ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is an empty interface (interface{} or any)?',
    expectedKeypoints: [
      'An interface that specifies zero methods: `interface{}`',
      'Because every type has at least zero methods, every type satisfies it',
      'Go 1.18 introduced `any` as an alias for `interface{}`',
      'Requires type assertions (`val.(string)`) or type switches (`switch v := val.(type)`) to retrieve concrete types',
    ],
    modelAnswer:
      "The empty interface `interface{}` is an interface that specifies zero methods. Because every type in Go possesses at least zero methods, **every single type satisfies the empty interface**. In Go 1.18+, `any` was introduced as a clean built-in alias for `interface{}`.\n\nIt is used when a function needs to accept any data type (e.g., `fmt.Println(a ...any)`). To extract and work with the underlying concrete value safely, developers use type assertions or type switches:\n```go\nfunc describe(val any) {\n    switch v := val.(type) {\n    case int:\n        fmt.Println(\"Integer:\", v)\n    case string:\n        fmt.Println(\"String:\", v)\n    default:\n        fmt.Println(\"Unknown type\")\n    }\n}\n```",
  },

  // ==========================================
  // ROUND 7: CONCURRENCY, GOROUTINES & CHANNELS
  // ==========================================
  {
    id: 'go-concurrency-1',
    round: 7,
    roundTitle: 'Round 7 — Concurrency, Goroutines & Channels ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is concurrency vs parallelism?',
    expectedKeypoints: [
      'Concurrency is about dealing with lots of things at once (structure/composition of code)',
      'Parallelism is about doing lots of things at once (simultaneous execution on multiple CPU cores)',
      'Rob Pike’s famous quote: "Concurrency is not parallelism, although it enables it."',
      'A concurrent program can run on a single CPU core via time-slicing; parallelism requires multi-core hardware',
    ],
    modelAnswer:
      "As Go co-creator Rob Pike famously stated: *'Concurrency is about dealing with lots of things at once. Parallelism is about doing lots of things at once.'*\n- **Concurrency:** Pertains to program structure. It is the composition of independently executing computations. A concurrent system can coordinate multiple tasks simultaneously even on a single CPU core through context switching.\n- **Parallelism:** Pertains to physical execution. It is the simultaneous physical execution of multiple computations at the exact same instant across multiple hardware CPU cores.\nGo provides concurrency primitives (goroutines and channels), and the Go runtime scheduler maps these concurrent tasks to execute in parallel across available CPU cores (`GOMAXPROCS`).",
  },
  {
    id: 'go-concurrency-2',
    round: 7,
    roundTitle: 'Round 7 — Concurrency, Goroutines & Channels ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a goroutine?',
    expectedKeypoints: [
      'Extremely lightweight thread of execution managed by the Go runtime, not the OS',
      'Starts with a minuscule 2KB stack that grows and shrinks dynamically in memory',
      'Created simply by prefixing a function call with the `go` keyword',
      'Hundreds of thousands of goroutines can run concurrently on standard hardware',
    ],
    modelAnswer:
      "A goroutine is an extremely lightweight userspace thread of execution managed directly by the Go runtime scheduler rather than the host operating system kernel. While an OS thread requires 1 to 2 MB of stack allocation and costly kernel context switches, a goroutine starts with only about **2 KB of stack space** that grows and shrinks dynamically on demand.\nYou create a goroutine simply by preceding any function call with the `go` keyword:\n```go\ngo fetchUserMetrics(userID)\n```\nBecause of their minuscule footprint, it is common for Go applications to run tens of thousands or even millions of concurrent goroutines concurrently without exhausting system RAM.",
  },
  {
    id: 'go-concurrency-3',
    round: 7,
    roundTitle: 'Round 7 — Concurrency, Goroutines & Channels ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Goroutine vs thread?',
    expectedKeypoints: [
      'Memory footprint: Goroutines start at 2KB; OS threads start at 1-2MB',
      'Management: Goroutines managed by Go runtime (userspace M:N scheduler); OS threads managed by kernel',
      'Context switching: Goroutine context switch takes ~10-20 nanoseconds (userspace); OS thread context switch takes ~1-2 microseconds (kernel trap + register save)',
      'Creation cost: Goroutines are created almost instantaneously; OS threads require system calls',
    ],
    modelAnswer:
      "Comparison between goroutines and OS threads:\n1. **Memory:** Goroutines start with a tiny 2KB dynamic stack; OS threads require 1–2MB fixed stack allocation.\n2. **Scheduling:** Goroutines use Go's userspace M:N scheduler (multiplexing M goroutines onto N OS threads). OS threads are scheduled by the kernel.\n3. **Context Switch Cost:** Switching OS threads requires a kernel-mode context switch, saving all CPU registers and flushing CPU caches (~1-2 µs). Goroutine context switches happen in userspace with only 3 registers (PC, SP, DX) swapped (~10-20 ns).\n4. **Communication:** Threads typically communicate via shared memory with heavy locking (mutexes). Goroutines communicate primarily via channels following the CSP paradigm: *'Do not communicate by sharing memory; instead, share memory by communicating.'*",
  },
  {
    id: 'go-concurrency-4',
    round: 7,
    roundTitle: 'Round 7 — Concurrency, Goroutines & Channels ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a channel?',
    expectedKeypoints: [
      'Typed conduit through which goroutines synchronize and exchange data safely',
      'Follows Hoare’s CSP (Communicating Sequential Processes) model',
      'Declared with `chan Type` and initialized with `make(chan Type, [capacity])`',
      'Send and receive operations use the arrow operator `<-`',
    ],
    modelAnswer:
      "A channel in Go is a typed conduit through which concurrent goroutines communicate and synchronize execution without explicit locking. It allows one goroutine to send values to another goroutine safely:\n```go\nch := make(chan int) // Unbuffered channel\n\ngo func() {\n    ch <- 42 // Send value into channel\n}()\n\nval := <-ch // Receive value from channel (blocks until sent)\n```\nChannels prevent race conditions by design and form the core mechanism for data flow in Go concurrent programming.",
  },
  {
    id: 'go-concurrency-5',
    round: 7,
    roundTitle: 'Round 7 — Concurrency, Goroutines & Channels ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Buffered vs unbuffered channels.',
    expectedKeypoints: [
      'Unbuffered channel (`make(chan T)`): capacity is 0; send blocks until receiver is ready (synchronous rendezvous)',
      'Buffered channel (`make(chan T, cap)`): has internal buffer queue; send blocks only when buffer is full; receive blocks only when buffer is empty',
      'Unbuffered guarantees synchronous delivery; buffered decouples producers and consumers up to capacity',
    ],
    modelAnswer:
      "The differences are:\n- **Unbuffered Channel (`make(chan int)`):** Capacity is 0. A send operation blocks until another goroutine is actively ready to receive, and a receive blocks until another goroutine sends. It acts as a synchronous rendezvous, guaranteeing that data exchange and synchronization happen simultaneously.\n- **Buffered Channel (`make(chan int, 10)`):** Has a fixed internal FIFO ring buffer. A sender can push items without blocking as long as the buffer is not full. The sender blocks only when the buffer capacity is reached. A receiver blocks only when the buffer is empty. It allows asynchronous processing, decoupling producer and consumer speeds.",
  },
  {
    id: 'go-concurrency-6',
    round: 7,
    roundTitle: 'Round 7 — Concurrency, Goroutines & Channels ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is the select statement?',
    expectedKeypoints: [
      'Control structure that lets a goroutine wait on multiple channel communications simultaneously',
      'Blocks until one of its cases can proceed (send or receive)',
      'If multiple cases are ready, selects one pseudo-randomly to prevent starvation',
      'A `default` case executes immediately if no channel is ready (enabling non-blocking channel ops)',
    ],
    modelAnswer:
      "The `select` statement lets a goroutine wait on multiple channel operations simultaneously. It functions similarly to a `switch`, but every case evaluates a channel send or receive:\n```go\nselect {\ncase msg := <-ch1:\n    fmt.Println(\"Received from ch1:\", msg)\ncase ch2 <- outgoingData:\n    fmt.Println(\"Sent to ch2\")\ncase <-time.After(2 * time.Second):\n    fmt.Println(\"Timed out waiting!\")\ndefault:\n    fmt.Println(\"No channel ready, non-blocking fallback\")\n}\n```\nIf multiple cases are ready simultaneously, Go picks one uniformly at random to prevent starvation.",
  },
  {
    id: 'go-concurrency-7',
    round: 7,
    roundTitle: 'Round 7 — Concurrency, Goroutines & Channels ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a deadlock in Go?',
    expectedKeypoints: [
      'Situation where all running goroutines are blocked waiting on each other or on unfillable channels',
      'Go runtime detects deadlocks at runtime and crashes with `fatal error: all goroutines are asleep - deadlock!`',
      'Common causes: reading from empty unbuffered channel with no sender, forgetting to close channels, circular mutex locking',
    ],
    modelAnswer:
      "A deadlock in Go occurs when a group of goroutines are permanently blocked waiting for resources or channel messages that can never arrive. For example, reading from an unbuffered channel when no active goroutine is sending:\n```go\nfunc main() {\n    ch := make(chan int)\n    ch <- 1 // BLOCKS forever because no goroutine is receiving!\n}\n```\nThe Go runtime detects when all goroutines are asleep with no possibility of waking up and immediately crashes the program with: `fatal error: all goroutines are asleep - deadlock!`.",
  },
  {
    id: 'go-concurrency-8',
    round: 7,
    roundTitle: 'Round 7 — Concurrency, Goroutines & Channels ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is sync.WaitGroup?',
    expectedKeypoints: [
      'Synchronization primitive from `sync` package used to wait for a collection of goroutines to finish',
      '`Add(delta)` increments the counter of active tasks',
      '`Done()` decrements the counter by 1 (typically called via `defer wg.Done()`)',
      '`Wait()` blocks the caller until the counter reaches zero',
      'Must always be passed by pointer (`*sync.WaitGroup`) to avoid copying internal state',
    ],
    modelAnswer:
      "`sync.WaitGroup` is a concurrency synchronization primitive used to wait for a set of goroutines to complete their execution. It maintains an internal atomic counter:\n- `wg.Add(n)`: Increases the counter by `n` before spawning goroutines.\n- `wg.Done()`: Decrements the counter by 1 when a goroutine completes (usually placed in `defer wg.Done()`).\n- `wg.Wait()`: Blocks the calling goroutine (e.g., `main`) until the counter reaches 0.\n\n```go\nvar wg sync.WaitGroup\nfor i := 0; i < 3; i++ {\n    wg.Add(1)\n    go func(id int) {\n        defer wg.Done()\n        worker(id)\n    }(i)\n}\nwg.Wait()\n```",
  },
  {
    id: 'go-concurrency-9',
    round: 7,
    roundTitle: 'Round 7 — Concurrency, Goroutines & Channels ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is sync.Mutex and sync.RWMutex?',
    expectedKeypoints: [
      '`sync.Mutex` provides mutual exclusion: only one goroutine can hold the lock at a time (`Lock()` and `Unlock()`)',
      '`sync.RWMutex` (reader/writer mutex) allows multiple concurrent readers (`RLock()` / `RUnlock()`) but only one exclusive writer (`Lock()` / `Unlock()`)',
      'Always unlock using `defer mu.Unlock()` immediately after acquiring the lock',
      'RWMutex drastically improves read-heavy workload throughput',
    ],
    modelAnswer:
      "`sync.Mutex` and `sync.RWMutex` provide low-level thread-safe synchronization for shared memory:\n1. **`sync.Mutex`:** Standard mutual exclusion lock. Only one goroutine can hold the lock at any time. Any other goroutines attempting to call `mu.Lock()` will block until `mu.Unlock()` is called.\n2. **`sync.RWMutex`:** Reader/Writer mutual exclusion lock. Allows multiple concurrent readers via `mu.RLock()` and `mu.RUnlock()` as long as no writer is holding or waiting for the lock. When a writer calls `mu.Lock()`, it obtains exclusive access, blocking all other readers and writers.\n\nIdiomatically, unlock calls are deferred right after acquisition: `mu.Lock(); defer mu.Unlock()`.",
  },
  {
    id: 'go-concurrency-10',
    round: 7,
    roundTitle: 'Round 7 — Concurrency, Goroutines & Channels ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'What is a race condition and how do you detect it in Go?',
    expectedKeypoints: [
      'Race condition occurs when two or more goroutines access shared memory concurrently and at least one access is a write without synchronization',
      'Leads to unpredictable data corruption, corrupted pointer headers, or crashes',
      'Go provides built-in race detector powered by ThreadSanitizer invoked via `-race` flag: `go test -race` or `go run -race`',
      'Instruments code with ~2-10x CPU and memory overhead; intended for testing and staging CI/CD, not production binaries',
    ],
    modelAnswer:
      "A race condition occurs when two or more goroutines access the same memory location concurrently without synchronization, and at least one of those accesses is a write. This results in undefined behavior, data corruption, and subtle bugs.\n\nGo features an industry-leading built-in **Race Detector** integrated into the toolchain, built on ThreadSanitizer. You run it with the `-race` flag:\n```bash\ngo test -race ./...\ngo run -race main.go\n```\nThe race detector instruments memory accesses and warns immediately with precise stack traces when concurrent uncoordinated memory access occurs. Because it introduces 2x to 10x overhead, it is used during testing and CI/CD pipelines rather than production deployments.",
  },

  // ==========================================
  // ROUND 8: ERROR HANDLING, DEFER, PANIC & RECOVER
  // ==========================================
  {
    id: 'go-err-1',
    round: 8,
    roundTitle: 'Round 8 — Error Handling, Defer, Panic & Recover',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How is error handling done in Go?',
    expectedKeypoints: [
      'Explicit error checking as return values instead of try-catch exception handling',
      'Errors are values implementing the standard `error` interface (`Error() string`)',
      'Idiomatic pattern: `if err != nil { return err }`',
      'Go encourages handling errors immediately where they occur',
    ],
    modelAnswer:
      "Go avoids traditional `try-catch` exception handling. Instead, errors are treated as **ordinary values**. A function that can fail returns an `error` as its final return value:\n```go\nval, err := readFile(\"data.json\")\nif err != nil {\n    // Handle or wrap error\n    return fmt.Errorf(\"failed to read configuration: %w\", err)\n}\n```\nThe built-in `error` type is a simple interface:\n```go\ntype error interface {\n    Error() string\n}\n```\nThis explicit approach forces developers to acknowledge and handle error conditions at the point of origin, creating exceptionally predictable and maintainable code.",
  },
  {
    id: 'go-err-2',
    round: 8,
    roundTitle: 'Round 8 — Error Handling, Defer, Panic & Recover',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is defer and how does it execute?',
    expectedKeypoints: [
      'Pushes a function call onto a stack to be executed right before the enclosing function returns',
      'Executes in LIFO (Last-In, First-Out) order',
      'Arguments to the deferred function are evaluated immediately at the time the defer statement is reached',
      'Commonly used for cleanup: closing files, unlocking mutexes, closing network connections',
    ],
    modelAnswer:
      "`defer` schedules a function call to execute right before the surrounding function returns, regardless of whether the function returns normally or through a panic.\nKey properties:\n1. **LIFO Execution:** Multiple deferred calls execute in reverse order (Last-In, First-Out stack):\n   ```go\n   defer fmt.Println(\"1\")\n   defer fmt.Println(\"2\")\n   // Output when function exits: 2 then 1\n   ```\n2. **Immediate Argument Evaluation:** Arguments passed into the deferred function are evaluated when the `defer` line is encountered, not when the deferred function actually runs.\n3. **Idiomatic Cleanups:** Essential for deterministic resource deallocation:\n   ```go\n   file, err := os.Open(\"log.txt\")\n   if err != nil { return err }\n   defer file.Close()\n   ```",
  },
  {
    id: 'go-err-3',
    round: 8,
    roundTitle: 'Round 8 — Error Handling, Defer, Panic & Recover',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is panic?',
    expectedKeypoints: [
      'Built-in function that stops normal execution of the current function immediately',
      'Executes any deferred functions in the stack before unwinding up the call stack to crash the program',
      'Reserved for unrecoverable runtime errors (e.g., out-of-bounds array access, nil pointer dereference, invalid startup config)',
      'Should NOT be used for ordinary application error handling',
    ],
    modelAnswer:
      "`panic` is a built-in mechanism that interrupts normal program execution when an exceptional, unrecoverable condition occurs (such as accessing an invalid memory address or missing essential startup configuration):\n```go\nif dbURL == \"\" {\n    panic(\"DATABASE_URL environment variable is required\")\n}\n```\nWhen a panic occurs, normal execution stops, but all `defer` statements in the active function and up the calling stack execute in order. If the panic reaches the top of the goroutine call stack without being caught by `recover`, the program prints a stack trace and exits with a non-zero code.",
  },
  {
    id: 'go-err-4',
    round: 8,
    roundTitle: 'Round 8 — Error Handling, Defer, Panic & Recover',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is recover?',
    expectedKeypoints: [
      'Built-in function used to regain control of a panicking goroutine',
      'Only effective when called directly inside a `defer` function',
      'Captures the value passed to `panic` and restores normal execution flow, preventing program crash',
      'Commonly used in HTTP server middlewares to prevent a single buggy request from crashing the entire server',
    ],
    modelAnswer:
      "`recover` is a built-in function that intercepts and stops a panicking goroutine, restoring normal execution flow. It is **only useful inside a deferred function**; calling it outside of a deferred function returns `nil` and does nothing.\n```go\nfunc safeOperation() {\n    defer func() {\n        if r := recover(); r != nil {\n            fmt.Println(\"Recovered from panic:\", r)\n        }\n    }()\n    panic(\"unexpected critical failure!\")\n}\n```\nIn production, HTTP servers (like `net/http`) wrap request handlers in recovery middleware so that if a single handler panics, it logs the error and sends a 500 status code without terminating the entire server process.",
  },
  {
    id: 'go-err-5',
    round: 8,
    roundTitle: 'Round 8 — Error Handling, Defer, Panic & Recover',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is errors.Is and errors.As in Go?',
    expectedKeypoints: [
      'Introduced in Go 1.13 for modern wrapped error inspection',
      '`errors.Is(err, target)` checks if any error in the wrapped chain matches a sentinel error',
      '`errors.As(err, &target)` checks if any error in the wrapped chain matches a specific error type and assigns it',
      'Replaces fragile direct equality (`err == io.EOF`) or naive type assertions',
    ],
    modelAnswer:
      "Introduced in Go 1.13, `errors.Is` and `errors.As` support inspecting wrapped errors (created using `fmt.Errorf(\"...: %w\", err)`):\n- **`errors.Is(err, target)`:** Traverses the chain of wrapped errors to check if any matches the target sentinel error (like `sql.ErrNoRows` or `os.ErrNotExist`). This is safer than `err == target` because it works even when wrapped.\n- **`errors.As(err, &target)`:** Traverses the wrapped error tree looking for a specific concrete error type, extracting it into the target pointer if found:\n```go\nvar pathErr *os.PathError\nif errors.As(err, &pathErr) {\n    fmt.Println(\"Path failed:\", pathErr.Path)\n}\n```",
  },

  // ==========================================
  // ROUND 9: BACKEND, NET/HTTP, JSON & DATABASES
  // ==========================================
  {
    id: 'go-web-1',
    round: 9,
    roundTitle: 'Round 9 — Backend, net/http, JSON & Databases',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is net/http?',
    expectedKeypoints: [
      'Standard library package providing comprehensive HTTP client and server implementations',
      'Production-ready out of the box with HTTP/1.1 and HTTP/2 support',
      'Each incoming HTTP request is automatically handled in its own dedicated goroutine',
      'Enables high-performance web servers without third-party frameworks',
    ],
    modelAnswer:
      "`net/http` is Go's production-grade standard library package providing full HTTP server and client capabilities. Unlike many languages that require heavy third-party web frameworks, Go's standard library is capable of powering high-scale production services directly. Key features include native HTTP/1.1 and HTTP/2 support, TLS/HTTPS configuration, and request multiplexing. Crucially, the HTTP server automatically launches a **new goroutine for every incoming HTTP connection**, enabling massive concurrent request handling with minimal latency.",
  },
  {
    id: 'go-web-2',
    round: 9,
    roundTitle: 'Round 9 — Backend, net/http, JSON & Databases',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is an HTTP handler?',
    expectedKeypoints: [
      'Any type that implements the `http.Handler` interface: `ServeHTTP(http.ResponseWriter, *http.Request)`',
      '`http.ResponseWriter` writes headers, status codes, and response bodies',
      '`*http.Request` contains incoming HTTP headers, body, URL query parameters, and context',
      '`http.HandlerFunc` adapter allows standard functions matching signature to act as handlers',
    ],
    modelAnswer:
      "In Go, an HTTP handler is any type implementing the `http.Handler` interface:\n```go\ntype Handler interface {\n    ServeHTTP(ResponseWriter, *Request)\n}\n```\n- `ResponseWriter`: Used to set headers (`w.Header().Set(...)`), write the HTTP status code (`w.WriteHeader(200)`), and write response bytes (`w.Write(bytes)`).\n- `*Request`: Represents the incoming client request, including URL query params, body stream, headers, and request `Context`.\n\nYou can turn any regular function into a handler using the `http.HandlerFunc` type adapter:\n```go\nfunc healthHandler(w http.ResponseWriter, r *http.Request) {\n    w.WriteHeader(http.StatusOK)\n    w.Write([]byte(`{\"status\":\"healthy\"}`))\n}\nhttp.HandleFunc(\"/health\", healthHandler)\n```",
  },
  {
    id: 'go-web-3',
    round: 9,
    roundTitle: 'Round 9 — Backend, net/http, JSON & Databases',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is JSON encoding/decoding in Go?',
    expectedKeypoints: [
      'Standard package `encoding/json`',
      '`json.Marshal(v)` serializes Go struct/map into JSON byte slice `[]byte`',
      '`json.Unmarshal(data, &v)` deserializes JSON bytes into Go struct pointer',
      'Struct tags (`json:"field_name,omitempty"`) control JSON naming and omit empty values',
      'For streaming network I/O, `json.NewEncoder` and `json.NewDecoder` are more memory-efficient',
    ],
    modelAnswer:
      "JSON processing in Go is handled by the standard `encoding/json` package:\n- **Serialization (Marshal):** Converts Go data into a JSON byte array:\n  ```go\n  type User struct {\n      Name  string `json:\"name\"`\n      Email string `json:\"email,omitempty\"`\n  }\n  data, err := json.Marshal(user)\n  ```\n- **Deserialization (Unmarshal):** Parses JSON bytes into a Go struct pointer:\n  ```go\n  var user User\n  err := json.Unmarshal(data, &user)\n  ```\n- **Streaming (Encoder / Decoder):** When reading directly from an HTTP request body or writing to a response stream, `json.NewDecoder(r.Body).Decode(&user)` and `json.NewEncoder(w).Encode(resp)` stream bytes directly without buffering entire payloads in memory.",
  },
  {
    id: 'go-web-4',
    round: 9,
    roundTitle: 'Round 9 — Backend, net/http, JSON & Databases',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'How do you connect Go with a database?',
    expectedKeypoints: [
      'Standard package `database/sql` provides a generic SQL interface and built-in connection pool',
      'Requires a database driver (e.g., `lib/pq` or `pgx` for PostgreSQL, `go-sql-driver/mysql`) imported via blank import `_ "github.com/lib/pq"`',
      '`sql.Open()` creates a connection pool handle without opening an immediate connection; `db.Ping()` verifies connectivity',
      'Configure connection pooling: `SetMaxOpenConns`, `SetMaxIdleConns`, `SetConnMaxLifetime`',
      'Always prepare queries or use parameterized queries (`db.QueryRow(\"SELECT ... WHERE id = $1\", id)`) to prevent SQL injection',
    ],
    modelAnswer:
      "Go connects to relational databases using the standard `database/sql` package combined with a database driver:\n```go\nimport (\n    \"database/sql\"\n    _ \"github.com/lib/pq\" // Postgres driver registered via init()\n)\n\nfunc initDB() (*sql.DB, error) {\n    db, err := sql.Open(\"postgres\", \"postgres://user:pass@localhost/mydb?sslmode=disable\")\n    if err != nil { return nil, err }\n    \n    // Verify physical connection\n    if err := db.Ping(); err != nil { return nil, err }\n    \n    // Configure built-in connection pool\n    db.SetMaxOpenConns(25)\n    db.SetMaxIdleConns(10)\n    db.SetConnMaxLifetime(5 * time.Minute)\n    return db, nil\n}\n```\n`sql.DB` is not an individual connection; it is a thread-safe connection pool that automatically distributes connections across concurrent goroutines.",
  },
  {
    id: 'go-web-5',
    round: 9,
    roundTitle: 'Round 9 — Backend, net/http, JSON & Databases',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'How do you handle HTTP errors?',
    expectedKeypoints: [
      'Set appropriate HTTP status codes using `http.Error(w, message, code)` or `w.WriteHeader(code)`',
      'Return consistent structured JSON error responses in REST APIs (`{"error": "...", "code": 404}`)',
      'Always return early after sending an error response to avoid continuing execution',
      'Log full internal errors privately while returning safe, sanitized error messages to the client',
    ],
    modelAnswer:
      "In Go HTTP services, error handling is done through clean HTTP response conventions:\n1. **Standard `http.Error` helper:**\n   ```go\n   http.Error(w, \"Resource not found\", http.StatusNotFound)\n   return // Must return to halt handler execution\n   ```\n2. **Structured JSON Errors (REST APIs):**\n   ```go\n   type ErrorResponse struct {\n       Error string `json:\"error\"`\n       Code  int    `json:\"code\"`\n   }\n   \n   func sendJSONError(w http.ResponseWriter, message string, status int) {\n       w.Header().Set(\"Content-Type\", \"application/json\")\n       w.WriteHeader(status)\n       json.NewEncoder(w).Encode(ErrorResponse{Error: message, Code: status})\n   }\n   ```\nAlways log the detailed error internally with request context, and return sanitized, actionable error messages to the client without leaking internal infrastructure details.",
  },
];
