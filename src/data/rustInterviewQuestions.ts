export interface RustInterviewQuestion {
  id: string;
  round: number;
  roundTitle: string;
  category: 'Technical' | 'HR / Behavioral';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  question: string;
  expectedKeypoints: string[];
  modelAnswer: string;
}

export interface RustRoundMeta {
  round: number;
  title: string;
  shortTitle: string;
  category: 'Technical' | 'HR / Behavioral';
  description: string;
}

export const RUST_INTERVIEW_ROUNDS: RustRoundMeta[] = [
  {
    round: 1,
    title: 'Round 1 — HR & Behavioral Questions',
    shortTitle: 'Round 1: HR & Intro',
    category: 'HR / Behavioral',
    description: 'Self-introduction, company motivation, systems engineering philosophy, and 5-year career vision.',
  },
  {
    round: 2,
    title: 'Round 2 — Rust Basics & Toolchain',
    shortTitle: 'Round 2: Rust Basics',
    category: 'Technical',
    description: 'Language purpose, zero-cost abstractions, Rust vs C++, Cargo build manager, rustc, crates, and modules.',
  },
  {
    round: 3,
    title: 'Round 3 — Variables & Data Types',
    shortTitle: 'Round 3: Variables & Types',
    category: 'Technical',
    description: 'Immutability by default, let mut, scalar vs compound types, tuples, arrays, and vector differences.',
  },
  {
    round: 4,
    title: 'Round 4 — Ownership & Borrowing System 🔥⭐⭐⭐',
    shortTitle: 'Round 4: Ownership & Borrowing',
    category: 'Technical',
    description: 'The 3 ownership rules, borrowing, mutable references, aliasing XOR mutability, moves, and Copy vs Clone.',
  },
  {
    round: 5,
    title: 'Round 5 — Lifetimes & Memory Safety ⭐⭐⭐',
    shortTitle: 'Round 5: Lifetimes',
    category: 'Technical',
    description: "Preventing dangling references, 'a lifetime annotations, lifetime elision rules, and 'static duration.",
  },
  {
    round: 6,
    title: 'Round 6 — Functions, Control Flow & Pattern Matching',
    shortTitle: 'Round 6: Functions & Control',
    category: 'Technical',
    description: 'Expression vs statement, match exhaustiveness, if let, while let, loop break values, and closures.',
  },
  {
    round: 7,
    title: 'Round 7 — Structs, Enums & Pattern Matching',
    shortTitle: 'Round 7: Structs & Enums',
    category: 'Technical',
    description: 'Classic, tuple, and unit structs, Option<T>, Result<T, E>, enum variants with data, and match guards.',
  },
  {
    round: 8,
    title: 'Round 8 — Traits & Generics ⭐⭐',
    shortTitle: 'Round 8: Traits & Generics',
    category: 'Technical',
    description: 'Defining and implementing traits, generic functions, trait bounds, impl Trait, dyn Trait, and derive macros.',
  },
  {
    round: 9,
    title: 'Round 9 — Error Handling & Collections',
    shortTitle: 'Round 9: Errors & Collections',
    category: 'Technical',
    description: 'panic! vs Result, the ? propagation operator, unwrap vs expect, String vs &str, and HashMap Entry API.',
  },
  {
    round: 10,
    title: 'Round 10 — Concurrency & Advanced Rust ⭐⭐⭐',
    shortTitle: 'Round 10: Concurrency & Systems',
    category: 'Technical',
    description: 'thread::spawn, mpsc channels, Mutex<T>, Arc<T>, Send/Sync traits, data race guarantees, and unsafe Rust.',
  },
  {
    round: 11,
    title: 'Round 11 — Practical Coding & Idiomatic Rust Implementations',
    shortTitle: 'Round 11: Coding Drills',
    category: 'Technical',
    description: '30 Hands-on coding exercises across Beginner, Intermediate, and Advanced Rust concepts.',
  },
];

export const RUST_MOCK_INTERVIEW_QUESTIONS: RustInterviewQuestion[] = [
  // ==========================================
  // ROUND 1: HR & Behavioral Questions (5 Questions)
  // ==========================================
  {
    id: 'rust_hr_1',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'Tell me about yourself.',
    expectedKeypoints: [
      'Concise professional background in computer science or software engineering',
      'Passion for low-level systems programming, memory safety, and high-performance engineering with Rust',
      'Hands-on experience with Cargo, concurrent architectures, or network services',
      'Motivation to solve difficult reliability and performance challenges in production',
    ],
    modelAnswer:
      "Hello! I am a software engineer with a strong focus on systems programming, high-performance backends, and memory-safe architecture. My journey started with core computer science principles and C/C++, where I experienced firsthand the complexities of manual pointer arithmetic, segment faults, and concurrency race conditions. When I adopted Rust, I was inspired by its type system and borrow checker, which enforce compile-time memory safety without a garbage collector. Over my recent projects, I have engineered concurrent microservices and tooling using Rust's async ecosystem (like Tokio) and Cargo, emphasizing zero-cost abstractions, clean error handling with Result, and thread safety via Arc and Mutex. Outside of coding, I actively follow Rust RFCs and open-source systems libraries. I am excited about this role because your engineering team builds mission-critical, low-latency services where Rust's guarantees of speed and reliability directly impact product scale.",
  },
  {
    id: 'rust_hr_2',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'Why should we hire you?',
    expectedKeypoints: [
      'Strong grasp of Rust mental models: ownership, lifetimes, and algebraic data types',
      'Pragmatic problem solver who writes maintainable, idiomatic Rust rather than overusing unsafe',
      'Rapid learner capable of navigating complex compiler diagnostics and refactoring systems code',
      'Collaborative engineer dedicated to automated testing, benchmarking, and documentation',
    ],
    modelAnswer:
      "You should hire me because I combine deep understanding of Rust's unique idioms with a disciplined software engineering mindset. Rather than fighting the borrow checker, I design data ownership hierarchies upfront so systems remain robust, leak-free, and easy to maintain. I know how to navigate the tradeoff between static dispatch with generics for raw throughput and dynamic dispatch with trait objects for modularity. Furthermore, I prioritize testing, writing doc-tests, unit tests, and integration suites that validate edge cases. I am self-directed, humble, and eager to contribute to team discussions, code reviews, and high-availability systems from day one.",
  },
  {
    id: 'rust_hr_3',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'What are your strengths and weaknesses?',
    expectedKeypoints: [
      'Strength: Attention to detail in memory layout, concurrency safety, and compiler-driven refactoring',
      'Strength: Tenacity when debugging complex edge cases and writing clean idiomatic code',
      'Weakness: Tendency to spend extra time micro-optimizing code upfront before profiling',
      'Remedy: Applying profiling tools (like flamegraphs, criterion, perf) to prioritize real bottlenecks first',
    ],
    modelAnswer:
      "My greatest strength is analytical problem-solving and architectural rigor. In systems programming, subtle off-by-one errors or unsynchronized data structures can cause catastrophic outages; I pay careful attention to lifetime boundaries, error propagation, and concurrency invariants. Another strength is resilience: I leverage compiler feedback constructively to deliver airtight implementations. As for a weakness, I sometimes have a tendency to prematurely optimize data structures or zero-copy pipelines before measuring actual system latency. To address this, I have adopted a strict benchmark-driven workflow: I write clean, readable idiomatic Rust first, run benchmarks with Criterion or profile with perf/flamegraphs, and only optimize when real data warrants it.",
  },
  {
    id: 'rust_hr_4',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'Why do you want to join our company?',
    expectedKeypoints: [
      'Alignment with company mission, technological scale, and systems architecture',
      'Respect for company engineering standards and adoption of modern reliable stacks',
      'Desire to build high-throughput, low-latency, or mission-critical software with fellow passionate engineers',
    ],
    modelAnswer:
      "I want to join your company because your engineering culture prioritizes exceptional reliability, security, and performance at scale. Building systems in Rust requires high engineering discipline, and your team has demonstrated leadership in adopting modern, robust technologies for your infrastructure. I have closely followed how your platform manages high concurrency and delivers low latencies to users. Joining your team offers me the opportunity to work alongside world-class engineers on real-world scalability challenges where every microsecond and memory allocation matters.",
  },
  {
    id: 'rust_hr_5',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'Where do you see yourself in 5 years?',
    expectedKeypoints: [
      'Evolution from a strong systems contributor into a senior/lead systems architect',
      'Mentorship of junior and mid-level engineers in safe systems programming',
      'Driving major architectural decisions around distributed systems, protocols, and performance profiling',
    ],
    modelAnswer:
      "In 5 years, I envision myself as a Senior Systems Engineer or Technical Lead within the organization. Technically, I want to be someone who designs core backend frameworks, distributed consensus nodes, or critical platform services, establishing best practices for concurrency and memory safety. Beyond individual contributions, I aim to mentor junior team members, assist developers transitioning to Rust, and lead technical architectural reviews. Ultimately, I want to be recognized as a reliable engineer who delivers high-impact, fault-tolerant infrastructure that underpins the company's long-term business goals.",
  },

  // ==========================================
  // ROUND 2: Rust Basics & Toolchain (9 Questions)
  // ==========================================
  {
    id: 'rust_basics_1',
    round: 2,
    roundTitle: 'Round 2 — Rust Basics & Toolchain',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is Rust?',
    expectedKeypoints: [
      'Statically typed, compiled systems programming language developed by Mozilla research',
      'Guarantees memory safety and thread safety without requiring a garbage collector',
      'Empowers developers with zero-cost abstractions, high performance, and ergonomic tooling',
    ],
    modelAnswer:
      "Rust is a modern, statically typed systems programming language designed for performance, memory safety, and safe concurrency. Originally created by Graydon Hoare at Mozilla Research, Rust achieves memory safety without a runtime Garbage Collector (GC) through an innovative compile-time ownership and borrowing model. It delivers bare-metal performance comparable to C and C++ while statically eliminating entire categories of common bugs like null pointer dereferences, buffer overflows, use-after-free, and data races.",
  },
  {
    id: 'rust_basics_2',
    round: 2,
    roundTitle: 'Round 2 — Rust Basics & Toolchain',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are the main features of Rust?',
    expectedKeypoints: [
      'Ownership and borrowing model for compile-time memory safety without GC',
      'Zero-cost abstractions: higher-level abstractions compile down to optimal machine code',
      'Fearless concurrency: type system prevents data races at compile time',
      'Pattern matching, expressive algebraic data types (enums and structs), and trait-based polymorphism',
      'Helpful compiler error messages with suggested solutions',
    ],
    modelAnswer:
      "The primary features of Rust include:\n1. Compile-Time Memory Safety: Ownership, borrowing, and lifetimes ensure no dangling pointers or double frees without any runtime GC pauses.\n2. Zero-Cost Abstractions: Generics, iterators, and traits compile into machine code as fast as handcrafted assembly or C.\n3. Fearless Concurrency: The Send and Sync traits prevent data races across threads at compile time.\n4. Rich Type System: Algebraic data types (enum with payloads), pattern matching with match, and Option/Result for robust error handling without null pointers.\n5. Outstanding Tooling: Cargo for package management and building, rustfmt for formatting, and clippy for comprehensive linting.",
  },
  {
    id: 'rust_basics_3',
    round: 2,
    roundTitle: 'Round 2 — Rust Basics & Toolchain',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Why is Rust used?',
    expectedKeypoints: [
      'Eliminating memory security vulnerabilities (responsible for ~70% of CVEs in C/C++ codebases)',
      'High throughput and predictable low latencies without GC pauses',
      'Embedded systems, browser engines, operating systems, blockchains, and cloud-native microservices',
    ],
    modelAnswer:
      "Rust is used because it solves the fundamental dilemma between performance and safety. In traditional languages like C and C++, developers have raw performance but suffer from memory corruption vulnerabilities, which industry studies by Microsoft and Google show account for ~70% of security vulnerabilities. In GC languages like Java or Go, safety is achieved at the expense of runtime overhead, memory bloat, and unpredictable GC pauses. Rust provides both: C-level speed and predictable low latency, combined with mathematical guarantees of memory safety. It is widely adopted by companies like AWS, Microsoft, Meta, Google, and Cloudflare for high-scale backend services, OS kernels, networking proxies, and game engines.",
  },
  {
    id: 'rust_basics_4',
    round: 2,
    roundTitle: 'Round 2 — Rust Basics & Toolchain',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are the advantages of Rust?',
    expectedKeypoints: [
      'No Garbage Collection pause times or memory footprint overhead',
      'Compile-time safety preventing undefined behavior and memory leaks',
      'Strong type safety with immutability by default and absence of null pointers',
      'Superior package management and build consistency with Cargo and crates.io',
      'Extensive documentation, community support, and standard testing framework',
    ],
    modelAnswer:
      "Key advantages of Rust include:\n- Predictable Performance: No GC sweeps, minimal runtime footprint, and precise control over memory layout and allocations.\n- Eliminates Common Vulnerabilities: No null pointer crashes, no use-after-free, no dangling pointers, and no buffer overruns.\n- First-Class Concurrency: Eliminates data races at compile time.\n- Modern Ecosystem: Cargo provides a unified build system, test runner, dependency manager, and documentation generator.\n- Fearless Refactoring: If a large codebase compiles after refactoring, it is statistically very likely to be functionally sound due to strict type guarantees.",
  },
  {
    id: 'rust_basics_5',
    round: 2,
    roundTitle: 'Round 2 — Rust Basics & Toolchain',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between Rust and C++.',
    expectedKeypoints: [
      'Memory Management: Rust uses compile-time ownership/borrowing; C++ uses RAII with manual pointers and smart pointers (unique_ptr, shared_ptr) where undefined behavior is still possible',
      'Default Immutability: Variables are immutable by default in Rust; mutable by default in C++',
      'Null Pointers: Rust has no null (uses Option<T>); C++ has nullptr and raw pointers allowing null dereferences',
      'Concurrency: Rust enforces thread safety via Send/Sync; C++ allows data races which result in undefined behavior',
      'Package Ecosystem: Rust has standard Cargo and crates.io; C++ has no universally standardized package manager',
    ],
    modelAnswer:
      "While both Rust and C++ compile to native code without a garbage collector and support RAII, they differ significantly:\n1. Memory Safety: In Rust, memory safety is guaranteed by the compiler through ownership and the borrow checker. In C++, memory safety relies on developer discipline; mistakes lead to undefined behavior, dangling references, or double frees.\n2. Null Safety: Rust completely eliminates null pointers, using the `Option<T>` enum. C++ has raw pointers and `nullptr`, which can cause runtime crashes.\n3. Default Mutability: Rust variables are immutable by default (`let x = 5;`), requiring explicit `mut`. In C++, variables are mutable by default.\n4. Concurrency: Rust's type system statically catches data races at compile time (`Send` and `Sync`). C++ multithreading allows data races that silently corrupt memory.\n5. Tooling: Rust provides a single official package manager and build tool (`Cargo`), whereas C++ uses a fragmented landscape (CMake, Make, Conan, vcpkg).",
  },
  {
    id: 'rust_basics_6',
    round: 2,
    roundTitle: 'Round 2 — Rust Basics & Toolchain',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is Cargo?',
    expectedKeypoints: [
      'Rust official build system and package manager',
      'Downloads and compiles dependencies, builds binaries and libraries',
      'Runs tests, benchmarks, formatting, and documentation generation',
    ],
    modelAnswer:
      "Cargo is the official package manager and build system for Rust. It automates almost every step of the development workflow: downloading and building third-party dependencies from crates.io, compiling your project with rustc, running automated unit and integration tests (`cargo test`), checking code without producing binaries (`cargo check`), generating and viewing HTML documentation (`cargo doc --open`), and creating optimized release binaries (`cargo build --release`).",
  },
  {
    id: 'rust_basics_7',
    round: 2,
    roundTitle: 'Round 2 — Rust Basics & Toolchain',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is rustc?',
    expectedKeypoints: [
      'The Rust compiler binary that transforms Rust source code into machine code or intermediate representations',
      'Uses LLVM as its backend for optimization and machine code generation',
      'Invoked under the hood by Cargo during builds',
    ],
    modelAnswer:
      "rustc is the compiler for the Rust programming language. It accepts `.rs` source files, performs lexical analysis, parsing, type checking, borrow checking, and translates the code into LLVM Intermediate Representation (LLVM IR). It then leverages the LLVM backend for sophisticated machine-code optimizations and native target code generation (.exe, ELF, Mach-O). While developers can call `rustc main.rs` directly for simple single-file scripts, almost all production development delegates compilation to Cargo.",
  },
  {
    id: 'rust_basics_8',
    round: 2,
    roundTitle: 'Round 2 — Rust Basics & Toolchain',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a crate in Rust?',
    expectedKeypoints: [
      'The smallest unit of code compilation and distribution in Rust',
      'Can be a binary crate (with main.rs) or a library crate (with lib.rs)',
      'Published and consumed via crates.io',
    ],
    modelAnswer:
      "A crate is the smallest unit of code compilation and packaging in Rust. Crates come in two flavors:\n1. Binary Crates: Executable programs that compile to a runnable binary; they must contain a `main()` function, typically located at `src/main.rs`.\n2. Library Crates: Collections of reusable modules, functions, traits, and types intended to be shared and consumed by other programs, typically located at `src/lib.rs`.\nA Cargo 'package' is a bundle of one or more crates described by a `Cargo.toml` file.",
  },
  {
    id: 'rust_basics_9',
    round: 2,
    roundTitle: 'Round 2 — Rust Basics & Toolchain',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a module and what is Cargo.toml?',
    expectedKeypoints: [
      'Module: Organization unit within a crate for scoping, privacy (pub vs private), and namespacing using the mod keyword',
      'Cargo.toml: Manifest file in TOML format defining package metadata, dependencies, build features, and compilation profiles',
      'Cargo.lock: Auto-generated file recording exact resolved dependency versions for reproducible builds',
    ],
    modelAnswer:
      "A module in Rust (declared with the `mod` keyword) is a way to organize code inside a crate for readable namespacing, separation of concerns, and privacy control. By default, items inside a module are private to their parent module unless explicitly marked with `pub`.\n\n`Cargo.toml` is the manifest file for a Rust package, written in TOML (Tom's Obvious, Minimal Language). It contains metadata such as the package `[package]` name, version, edition (e.g. 2021), authors, and specifies external dependencies under `[dependencies]`. When Cargo resolves dependencies, it creates a `Cargo.lock` file containing the exact hash and version of every dependency to ensure completely reproducible builds across machines.",
  },

  // ==========================================
  // ROUND 3: Variables & Data Types (9 Questions)
  // ==========================================
  {
    id: 'rust_vars_1',
    round: 3,
    roundTitle: 'Round 3 — Variables & Data Types',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do you declare a variable in Rust?',
    expectedKeypoints: [
      'Declared using the let keyword: let x = 10;',
      'Immutable by default; requires mut for mutability: let mut x = 10;',
      'Explicit type annotations optional thanks to type inference: let x: i32 = 10;',
    ],
    modelAnswer:
      "In Rust, variables are declared using the `let` keyword:\n```rust\nlet x = 5; // Immutable variable of inferred type i32\nlet mut y: i64 = 10; // Mutable variable with explicit type i64\ny += 5;\n```\nRust variables are immutable by default to prevent accidental state modification and promote thread safety.",
  },
  {
    id: 'rust_vars_2',
    round: 3,
    roundTitle: 'Round 3 — Variables & Data Types',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is immutability in Rust?',
    expectedKeypoints: [
      'Once a variable is bound to a value, that value cannot be changed',
      'Enforced strictly by the compiler at compile time',
      'Guarantees safety in concurrent multi-threaded environments and avoids unintended side-effects',
    ],
    modelAnswer:
      "Immutability in Rust means that once a value is bound to a variable name, it cannot be reassigned or mutated. If you write `let x = 5; x = 6;`, the compiler will refuse to build and report an error: `cannot assign twice to immutable variable`. Immutability by default encourages functional, bug-free programming and makes multithreading vastly safer because immutable data can be freely shared across threads without locks or synchronization.",
  },
  {
    id: 'rust_vars_3',
    round: 3,
    roundTitle: 'Round 3 — Variables & Data Types',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Difference between let and let mut.',
    expectedKeypoints: [
      'let creates an immutable variable binding (read-only)',
      'let mut creates a mutable variable binding allowing reassignment and in-place modifications',
      'Variables should only be declared mut when mutation is strictly necessary',
    ],
    modelAnswer:
      "`let` creates an immutable binding; attempting to reassign it or call mutating methods on it produces a compile-time error. In contrast, `let mut` signals to both the compiler and future readers of your code that this variable's value will intentionally change during its scope.\n```rust\nlet a = 10;\n// a = 20; // ❌ Compile error: cannot assign twice\n\nlet mut b = 10;\nb = 20; // ✅ Allowed: mutable binding\n```",
  },
  {
    id: 'rust_vars_4',
    round: 3,
    roundTitle: 'Round 3 — Variables & Data Types',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are the primitive data types in Rust?',
    expectedKeypoints: [
      'Signed integers: i8, i16, i32, i64, i128, isize',
      'Unsigned integers: u8, u16, u32, u64, u128, usize',
      'Floating point numbers: f32, f64 (f64 is default)',
      'Boolean: bool (true or false)',
      'Character: char (4 bytes, represents a Unicode Scalar Value)',
    ],
    modelAnswer:
      "Rust's primitive data types are split into two categories:\n1. Scalars (single values):\n   - Signed Integers: `i8`, `i16`, `i32` (default), `i64`, `i128`, `isize` (pointer-sized).\n   - Unsigned Integers: `u8`, `u16`, `u32`, `u64`, `u128`, `usize` (used for indexing).\n   - Floating Points: `f32` and `f64` (default IEEE-754 double precision).\n   - Boolean: `bool` (`true` or `false`, 1 byte).\n   - Character: `char` (4 bytes, supports Unicode scalar values like `'a'`, `'🦀'`, or `'中'`).\n2. Compounds: Tuples `(i32, f64, u8)` and Arrays `[i32; 5]`.",
  },
  {
    id: 'rust_vars_5',
    round: 3,
    roundTitle: 'Round 3 — Variables & Data Types',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is type inference?',
    expectedKeypoints: [
      'The compiler automatically deduces the type of an expression based on usage context',
      'Rust is statically typed; all types are determined at compile time, not runtime',
      'Explicit annotations are only required when the compiler cannot disambiguate',
    ],
    modelAnswer:
      "Type inference is the Rust compiler's ability to automatically determine the type of a variable without requiring the programmer to write explicit type annotations. For example, in `let x = 42;`, rustc infers `x` is `i32`. In `let mut vec = Vec::new(); vec.push(10u8);`, rustc looks ahead at the `push(10u8)` call and infers that `vec` is of type `Vec<u8>`. Rust remains 100% statically typed: every type is finalized at compile time with zero runtime performance cost.",
  },
  {
    id: 'rust_vars_6',
    round: 3,
    roundTitle: 'Round 3 — Variables & Data Types',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is type casting in Rust?',
    expectedKeypoints: [
      'Rust does not perform implicit type coercion between numeric primitives',
      'Explicit casting is performed using the as keyword (e.g. x as f64)',
      'Complex or fallible conversions use the From and TryFrom standard traits',
    ],
    modelAnswer:
      "Unlike C or C++, Rust performs no implicit type casting between numeric types to prevent subtle truncation bugs. For example, adding an `i32` to an `i64` without explicit conversion will fail to compile. Explicit conversion between primitive types is done using the `as` operator:\n```rust\nlet a: i32 = 100;\nlet b: f64 = a as f64;\nlet c: u8 = (a + 5) as u8;\n```\nFor custom types and safer conversions that might overflow, Rust idioms favor implementing the standard `From`, `Into`, and `TryFrom` traits.",
  },
  {
    id: 'rust_vars_7',
    round: 3,
    roundTitle: 'Round 3 — Variables & Data Types',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are scalar and compound types?',
    expectedKeypoints: [
      'Scalar types represent a single value: integers, floats, booleans, characters',
      'Compound types group multiple values into one type: tuples and arrays',
      'Tuples can hold multiple different types; arrays hold elements of the exact same type with fixed size',
    ],
    modelAnswer:
      "A scalar type represents a single value. Rust has four primary scalar types: integers, floating-point numbers, booleans, and characters.\n\nA compound type groups multiple values into a single entity:\n1. Tuple: A fixed-length collection of values of potentially different types, e.g., `(i32, f64, &str)` accessed via dot indices like `tup.0` or destructuring.\n2. Array: A fixed-size collection where every element must have the exact same type and is allocated contiguously on the stack, e.g., `[i32; 5]`.",
  },
  {
    id: 'rust_vars_8',
    round: 3,
    roundTitle: 'Round 3 — Variables & Data Types',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a tuple and what is an array in Rust?',
    expectedKeypoints: [
      'Tuple: Fixed-length, heterogenous types, zero-indexed access (tuple.0), supports pattern matching',
      'Array: Fixed-length, homogeneous types, stack-allocated, signature is [T; N] where N is known at compile time',
      'Out of bounds access on an array causes a compile error or runtime panic, never memory corruption',
    ],
    modelAnswer:
      "A tuple is a general way of grouping together values with a variety of types into one compound type with a fixed size:\n```rust\nlet person: (&str, i32, bool) = (\"Alice\", 28, true);\nprintln!(\"Name: {}, Age: {}\", person.0, person.1);\n```\nAn array is a collection of multiple values of the exact same type stored contiguously in memory with a fixed length known at compile-time:\n```rust\nlet numbers: [i32; 4] = [1, 2, 3, 4];\nlet zeros = [0; 100]; // 100 elements initialized to 0\nprintln!(\"First: {}\", numbers[0]);\n```",
  },
  {
    id: 'rust_vars_9',
    round: 3,
    roundTitle: 'Round 3 — Variables & Data Types',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between an array and a vector.',
    expectedKeypoints: [
      'Array: Fixed size known at compile-time, stack-allocated, type is [T; N]',
      'Vector (Vec<T>): Dynamically resizable, heap-allocated, can grow or shrink at runtime via push/pop',
      'Array has zero allocation overhead; Vector provides flexibility when size is dynamic',
    ],
    modelAnswer:
      "The key differences between an Array and a Vector (`Vec<T>`) are:\n1. Memory Location: Arrays are allocated on the stack (unless inside a heap structure), whereas Vectors store their elements on the heap with a 3-word pointer/capacity/length header on the stack.\n2. Sizing: Arrays have a fixed length specified at compile time (`[i32; 5]`) and cannot grow or shrink. Vectors are dynamic; they can grow, shrink, and reallocate capacity at runtime (`vec.push(42)`).\n3. Syntax: Arrays are declared with `[1, 2, 3]`; Vectors are created with `vec![1, 2, 3]` or `Vec::new()`.\nUse arrays when the size is fixed and known in advance for maximum cache locality and zero heap overhead; use vectors for dynamic collections.",
  },

  // ==========================================
  // ROUND 4: Ownership & Borrowing System (12 Questions)
  // ==========================================
  {
    id: 'rust_own_1',
    round: 4,
    roundTitle: 'Round 4 — Ownership & Borrowing System 🔥⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is ownership in Rust?',
    expectedKeypoints: [
      'Rust central memory management discipline that guarantees memory safety at compile time without a GC',
      'Every value in Rust has a unique owner variable',
      'When the owner goes out of scope, the value is automatically dropped and memory is freed',
    ],
    modelAnswer:
      "Ownership is Rust's signature feature for managing memory without requiring a garbage collector or manual `malloc`/`free`. It is a set of rules enforced entirely at compile time by the borrow checker. By tracking which variable owns which resource and strictly managing value lifetimes, Rust prevents memory leaks, double-free vulnerabilities, use-after-free bugs, and null pointer exceptions with zero runtime overhead.",
  },
  {
    id: 'rust_own_2',
    round: 4,
    roundTitle: 'Round 4 — Ownership & Borrowing System 🔥⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are the three ownership rules?',
    expectedKeypoints: [
      '1. Each value in Rust has an owner.',
      '2. There can only be one owner at a time.',
      '3. When the owner goes out of scope, the value will be dropped.',
    ],
    modelAnswer:
      "The three fundamental rules of Ownership in Rust are:\n1. Each value in Rust has an owner (a variable).\n2. There can only be ONE owner at any given time.\n3. When the owner goes out of scope, the value will be automatically dropped (its memory is deallocated via the `Drop` trait).",
  },
  {
    id: 'rust_own_3',
    round: 4,
    roundTitle: 'Round 4 — Ownership & Borrowing System 🔥⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Why does Rust use ownership?',
    expectedKeypoints: [
      'To provide memory safety and prevent memory leaks without the overhead of a garbage collector',
      'To eliminate data races at compile time in concurrent code',
      'To achieve deterministic cleanup of resources (memory, sockets, file descriptors) through RAII',
    ],
    modelAnswer:
      "Rust uses ownership to simultaneously achieve high performance, memory safety, and deterministic resource reclamation. In traditional systems languages (C/C++), developers manually manage memory, which notoriously leads to critical security flaws like use-after-free, double frees, and buffer overflows. In GC languages (Go, Java), the runtime engine periodically pauses execution or consumes significant memory to sweep unreachable objects. Ownership solves both problems: the compiler verifies memory validity statically, freeing resources immediately when their owner leaves scope (RAII), with zero runtime pause and predictable latency.",
  },
  {
    id: 'rust_own_4',
    round: 4,
    roundTitle: 'Round 4 — Ownership & Borrowing System 🔥⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is borrowing?',
    expectedKeypoints: [
      'Accessing a value without taking ownership of it',
      'Created using references (& or &mut)',
      'The original owner retains ownership while the borrower has temporary access',
    ],
    modelAnswer:
      "Borrowing is the mechanism of creating a reference to a value so you can read or modify it without taking ownership. Just like borrowing a physical book, when you borrow a value, the original owner keeps ownership, and when the borrower's reference goes out of scope, the original owner still has access to the value. Borrowing avoids unnecessary deep copies and transfers of heap memory.",
  },
  {
    id: 'rust_own_5',
    round: 4,
    roundTitle: 'Round 4 — Ownership & Borrowing System 🔥⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a reference and what is the difference between borrowing and ownership?',
    expectedKeypoints: [
      'Reference: A pointer to a value that is guaranteed by the compiler to always point to valid data of a specific type',
      'Ownership grants full control and responsibility for dropping the resource',
      'Borrowing is temporary access via a reference without drop responsibility',
    ],
    modelAnswer:
      "A reference is like a pointer in C/C++: an address that points to data stored elsewhere. However, unlike raw pointers, Rust references are statically guaranteed by the compiler to always point to valid, initialized memory.\n\nThe difference between borrowing and ownership:\n- Ownership: The owner variable has ultimate rights to the value, can mutate it (if `mut`), transfer it, and is responsible for deallocating it when going out of scope.\n- Borrowing: You receive a reference (`&T` or `&mut T`) to observe or update the data temporarily. You cannot deallocate it or outlive the owner.",
  },
  {
    id: 'rust_own_6',
    round: 4,
    roundTitle: 'Round 4 — Ownership & Borrowing System 🔥⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is mutable borrowing and what is an immutable reference?',
    expectedKeypoints: [
      'Immutable reference (&T): Allows reading the borrowed value; cannot modify it; multiple immutable references can coexist simultaneously',
      'Mutable reference (&mut T): Allows modifying the borrowed value; only ONE mutable reference is allowed at a time in a given scope',
      'Aliasing XOR Mutability guarantee',
    ],
    modelAnswer:
      "- Immutable Reference (`&T`): Gives read-only access to the referenced data. You can have arbitrarily many immutable references to the same data at the same time because reading data cannot cause data races or corruption.\n- Mutable Reference (`&mut T`): Gives exclusive write access to the referenced data. You can mutate the underlying value through the reference (`*ref = new_val;`). However, Rust allows only ONE active mutable reference to a particular piece of data in a given scope, preventing simultaneous mutations.",
  },
  {
    id: 'rust_own_7',
    round: 4,
    roundTitle: 'Round 4 — Ownership & Borrowing System 🔥⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'What is the borrowing rule (The Golden Rule of Rust)?',
    expectedKeypoints: [
      'At any given time, you can have either:',
      '1. Any number of immutable references (&T), OR',
      '2. Exactly ONE mutable reference (&mut T)',
      'References must always be valid (cannot outlive the owner)',
      'This principle is often summarized as: Aliasing XOR Mutability',
    ],
    modelAnswer:
      "The Borrowing Rules in Rust are:\n1. At any given time, you may have either one mutable reference (`&mut T`) OR any number of immutable references (`&T`) to a resource—NEVER both simultaneously.\n2. References must always be valid: a reference can never outlive the data it refers to (no dangling references).\n\nThis rule guarantees data race freedom at compile time. A data race occurs when two or more pointers access the same memory concurrently, at least one is writing, and there is no synchronization. By enforcing 'Aliasing XOR Mutability', Rust makes data races impossible at compile time.",
  },
  {
    id: 'rust_own_8',
    round: 4,
    roundTitle: 'Round 4 — Ownership & Borrowing System 🔥⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is the ownership move?',
    expectedKeypoints: [
      'Assigning a non-Copy value to another variable transfers ownership (moves it)',
      'The source variable becomes invalidated and can no longer be used',
      'Prevents double-free errors on heap-allocated data',
    ],
    modelAnswer:
      "In Rust, when you assign a variable holding non-trivial data (like a `String` or `Vec`) to another variable, or pass it by value into a function, ownership is MOVED to the destination. The original variable becomes uninitialized and invalid:\n```rust\nlet s1 = String::from(\"hello\");\nlet s2 = s1; // Ownership moves to s2\n// println!(\"{}\", s1); // ❌ Compile error: borrow of moved value: `s1`\n```\nUnder the hood, Rust shallow-copies the pointer, length, and capacity metadata on the stack without duplicating heap memory, and invalidates `s1` so only `s2` frees the heap buffer when leaving scope.",
  },
  {
    id: 'rust_own_9',
    round: 4,
    roundTitle: 'Round 4 — Ownership & Borrowing System 🔥⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is the Copy trait?',
    expectedKeypoints: [
      'Marker trait for types whose values can be duplicated simply by copying bits on the stack (memcpy)',
      'Values implementing Copy do not move upon assignment; both copies remain valid',
      'Implemented by primitive scalars (integers, floats, booleans, char) and tuples containing only Copy types',
    ],
    modelAnswer:
      "The `Copy` trait is a marker trait in Rust. If a type implements `Copy`, an assignment or passing by value does not move ownership; instead, it performs a bitwise copy (like a shallow `memcpy` on the stack). Both the original and new variable remain completely valid:\n```rust\nlet x = 42;\nlet y = x; // x is copied, not moved\nprintln!(\"x = {}, y = {}\", x, y); // ✅ Completely valid\n```\nTypes that manage external resources (like heap memory in `String` or file descriptors) cannot implement `Copy` because copying would cause double frees. Any type that implements `Drop` cannot implement `Copy`.",
  },
  {
    id: 'rust_own_10',
    round: 4,
    roundTitle: 'Round 4 — Ownership & Borrowing System 🔥⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is the Clone trait and how does it differ from Copy?',
    expectedKeypoints: [
      'Clone: Trait for explicit, potentially expensive, deep-copy operations via .clone()',
      'Copy: Implicit, lightweight bitwise copy on the stack',
      'Clone can duplicate heap-allocated memory (e.g. String or Vec)',
    ],
    modelAnswer:
      "- `Copy` is implicit and cheap: it happens automatically on assignment via a bitwise stack copy. It is reserved for small scalar types.\n- `Clone` is explicit: you must call `.clone()` manually. It signifies that the duplication may be expensive and involve allocating new heap memory:\n```rust\nlet s1 = String::from(\"hello\");\nlet s2 = s1.clone(); // Deep copy: allocates new heap buffer for s2\nprintln!(\"s1: {}, s2: {}\", s1, s2); // ✅ Both valid\n```\n`Copy` requires `Clone` as a supertrait (`trait Copy: Clone`), meaning any type implementing `Copy` must also implement `Clone`.",
  },
  {
    id: 'rust_own_11',
    round: 4,
    roundTitle: 'Round 4 — Ownership & Borrowing System 🔥⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is the Drop trait?',
    expectedKeypoints: [
      'Customizes the code that runs when a value goes out of scope',
      'Used to release resources such as heap memory, network sockets, or file handles (RAII)',
      'Rust calls drop() automatically; you cannot call x.drop() manually',
    ],
    modelAnswer:
      "The `Drop` trait provides RAII (Resource Acquisition Is Initialization) cleanup in Rust. When a value's owner variable leaves its scope, Rust automatically executes that type's `drop(&mut self)` method before freeing the memory:\n```rust\nstruct DatabaseConnection;\n\nimpl Drop for DatabaseConnection {\n    fn drop(&mut self) {\n        println!(\"Closing database connection safely!\");\n    }\n}\n```\nYou cannot call `val.drop()` directly because Rust would attempt to drop it again at the end of the scope; if you want to drop a value early, you invoke the standard library function `drop(val)`.",
  },
  {
    id: 'rust_own_12',
    round: 4,
    roundTitle: 'Round 4 — Ownership & Borrowing System 🔥⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'Can you have multiple mutable references in Rust?',
    expectedKeypoints: [
      'No, not within the same scope simultaneously',
      'Prevents data races, iterator invalidation, and pointer aliasing bugs',
      'Sequential mutable references in non-overlapping lexical scopes or via NLL (Non-Lexical Lifetimes) are allowed',
    ],
    modelAnswer:
      "No, you CANNOT have multiple active mutable references to the same data at the same time in the same scope. If you try:\n```rust\nlet mut s = String::from(\"hello\");\nlet r1 = &mut s;\nlet r2 = &mut s; // ❌ Compile Error: cannot borrow `s` as mutable more than once at a time\nprintln!(\"{}, {}\", r1, r2);\n```\nThis restriction eliminates data races and pointer aliasing bugs. However, thanks to Non-Lexical Lifetimes (NLL), you can have multiple mutable references sequentially if the first reference's usage has completely concluded before the second is created.",
  },

  // ==========================================
  // ROUND 5: Lifetimes & Memory Safety (7 Questions)
  // ==========================================
  {
    id: 'rust_life_1',
    round: 5,
    roundTitle: 'Round 5 — Lifetimes & Memory Safety ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a lifetime in Rust?',
    expectedKeypoints: [
      'A compile-time construct that describes the scope during which a reference is guaranteed to be valid',
      'Prevents dangling references (references pointing to deallocated memory)',
      'Most lifetimes are inferred automatically by the compiler via lifetime elision rules',
    ],
    modelAnswer:
      "In Rust, every reference has a lifetime, which is the scope for which that reference is valid. Lifetimes ensure that references never outlive the data they point to, completely eliminating dangling pointers. In most everyday code, lifetimes are implicit and inferred by the compiler. Explicit generic lifetime annotations (such as `'a`) are required when a function accepts multiple references or returns a reference and the compiler cannot unambiguously determine which parameter's lifetime the return value is tied to.",
  },
  {
    id: 'rust_life_2',
    round: 5,
    roundTitle: 'Round 5 — Lifetimes & Memory Safety ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'Why does Rust use lifetimes?',
    expectedKeypoints: [
      'To prevent dangling references at compile time without a runtime garbage collector',
      'To allow safe zero-copy borrows across function calls and struct fields',
      'To inform the borrow checker how lifetimes of different references relate to one another',
    ],
    modelAnswer:
      "Rust uses lifetimes so the borrow checker can statically verify that no reference will ever point to freed memory (dangling references). In languages like C++, if a function returns a pointer to a local stack variable or to a vector that gets reallocated, accessing it causes undefined behavior or security exploits. In Rust, lifetimes track the relationship between input and output references at compile time, guaranteeing that code compiles ONLY if the referenced data is guaranteed to live at least as long as the reference itself.",
  },
  {
    id: 'rust_life_3',
    round: 5,
    roundTitle: 'Round 5 — Lifetimes & Memory Safety ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Advanced',
    question: "What is the lifetime annotation syntax ('a)?",
    expectedKeypoints: [
      "A leading apostrophe followed by a short name, conventionally 'a, 'b",
      "Placed inside angle brackets like generics: fn longest<'a>(x: &'a str, y: &'a str) -> &'a str",
      "Does not change how long a value lives; it merely documents relationships between lifetimes for the compiler",
    ],
    modelAnswer:
      "Lifetime annotations use an apostrophe followed by an identifier, such as `'a`. They are declared inside angle brackets like generic type parameters:\n```rust\nfn longest<'a>(x: &'a str, y: &'a str) -> &'a str {\n    if x.len() > y.len() { x } else { y }\n}\n```\nHere, `'a` specifies that the returned reference will be valid for the intersection (the shorter of the two) of the lifetimes of `x` and `y`. Lifetime annotations do not change how long any value actually lives; they describe the relationship between multiple references to reassure the borrow checker.",
  },
  {
    id: 'rust_life_4',
    round: 5,
    roundTitle: 'Round 5 — Lifetimes & Memory Safety ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'What are lifetime elision rules?',
    expectedKeypoints: [
      'Compiler heuristics that allow omitting explicit lifetime annotations in common function patterns',
      'Rule 1: Each elided lifetime in input parameters gets its own distinct lifetime parameter',
      'Rule 2: If there is exactly one input lifetime, that lifetime is assigned to all output lifetimes',
      'Rule 3: If there are multiple input lifetimes and one is &self or &mut self, self lifetime is assigned to output lifetimes',
    ],
    modelAnswer:
      "Lifetime elision rules are three deterministic patterns programmed into rustc that let developers omit explicit lifetime annotations in standard functions:\n1. Rule 1: The compiler assigns an independent lifetime parameter to each parameter that is a reference (e.g. `fn foo(x: &i32, y: &i32)` becomes `fn foo<'a, 'b>(x: &'a i32, y: &'b i32)`).\n2. Rule 2: If there is exactly one input lifetime parameter, that lifetime is assigned to all output lifetime parameters (e.g. `fn first(x: &str) -> &str` becomes `fn first<'a>(x: &'a str) -> &'a str`).\n3. Rule 3: If there are multiple input lifetime parameters, but one of them is `&self` or `&mut self`, the lifetime of `self` is assigned to all output lifetime parameters.\nIf all three rules are evaluated and output references still have undetermined lifetimes, compilation stops with an error asking for explicit annotations.",
  },
  {
    id: 'rust_life_5',
    round: 5,
    roundTitle: 'Round 5 — Lifetimes & Memory Safety ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Advanced',
    question: "What is 'static lifetime?",
    expectedKeypoints: [
      'A special lifetime that lasts for the entire duration of the program execution',
      'All string literals have a static lifetime (&\'static str)',
      'Data can also be placed in static storage using the static keyword or leaked intentionally via Box::leak()',
    ],
    modelAnswer:
      "`'static` is a reserved lifetime that indicates the referenced data is guaranteed to live for the entire duration of the running program. All string literals in Rust have the `'static` lifetime because they are stored directly in the read-only data segment of the compiled binary:\n```rust\nlet s: &'static str = \"I live forever in the binary rodata segment!\";\n```\nWhen `'static` is used as a trait bound (e.g. `T: 'static`), it means the type `T` does not contain any non-static references, which is required when transferring ownership of values across threads via `thread::spawn`.",
  },
  {
    id: 'rust_life_6',
    round: 5,
    roundTitle: 'Round 5 — Lifetimes & Memory Safety ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a dangling reference and how does Rust prevent it?',
    expectedKeypoints: [
      'A reference that points to memory that has already been deallocated or repurposed',
      'Common cause of security bugs and crashes in C/C++',
      'Rust borrow checker compares scopes at compile time and rejects any reference outliving its target',
    ],
    modelAnswer:
      "A dangling reference occurs when code points to a memory location that has been freed or reassigned. In C/C++, returning a pointer to a local stack variable causes a dangling pointer because the stack frame is popped upon return.\n```rust\n// In Rust, this code fails to compile:\nfn create_dangle() -> &String {\n    let s = String::from(\"hello\");\n    &s // ❌ Compile error: `s` does not live long enough\n} // `s` is dropped here, so returning `&s` would create a dangling reference!\n```\nThe Rust compiler checks lifetime scopes at compile time, guaranteeing that code with dangling references will never compile.",
  },
  {
    id: 'rust_life_7',
    round: 5,
    roundTitle: 'Round 5 — Lifetimes & Memory Safety ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'How do you define a struct with references and lifetimes?',
    expectedKeypoints: [
      'Structs storing references must declare explicit generic lifetime parameters: struct Excerpt<\'a> { part: &\'a str }',
      'Ensures an instance of the struct cannot outlive the reference it holds',
      'Implementing methods on the struct also requires declaring the lifetime parameter',
    ],
    modelAnswer:
      "When a struct holds a reference rather than owning its data, you must annotate the struct definition with a lifetime parameter:\n```rust\nstruct BookExcerpt<'a> {\n    title: &'a str,\n    highlight: &'a str,\n}\n\nfn main() {\n    let novel = String::from(\"Rust in Action. Chapter 1 was thrilling.\");\n    let excerpt = BookExcerpt {\n        title: \"Rust in Action\",\n        highlight: &novel[16..38],\n    };\n    println!(\"{}: {}\", excerpt.title, excerpt.highlight);\n}\n```\nThis annotation guarantees that no `BookExcerpt` instance can outlive the `novel` String it borrows from.",
  },

  // ==========================================
  // ROUND 6: Functions, Control Flow & Pattern Matching (6 Questions)
  // ==========================================
  {
    id: 'rust_func_1',
    round: 6,
    roundTitle: 'Round 6 — Functions, Control Flow & Pattern Matching',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do you define a function in Rust?',
    expectedKeypoints: [
      'Defined using the fn keyword: fn function_name(param: Type) -> ReturnType',
      'Parameters must have explicit type annotations',
      'Return value can be specified with -> and omitting the semicolon on the final expression returns it',
    ],
    modelAnswer:
      "Functions are declared with the `fn` keyword. Parameters require type annotations, and the return type is declared after an arrow `->`:\n```rust\nfn add(a: i32, b: i32) -> i32 {\n    a + b // Note: no semicolon; expression returns the value\n}\n```\nRust uses snake_case as the conventional style for function and variable names.",
  },
  {
    id: 'rust_func_2',
    round: 6,
    roundTitle: 'Round 6 — Functions, Control Flow & Pattern Matching',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is the difference between expressions and statements in Rust?',
    expectedKeypoints: [
      'Statements are instructions that perform an action and do not return a value (e.g. let x = 5; ending in semicolon)',
      'Expressions evaluate to a value (e.g. 5 + 6, if conditions, blocks { ... })',
      'Adding a semicolon converts an expression into a statement returning ()',
    ],
    modelAnswer:
      "Rust is an expression-oriented language:\n- Statements are instructions that do not return a value. For example, `let x = 6;` is a statement. Statements end in semicolons `;`.\n- Expressions evaluate to a resultant value. For example, `5 + 6` evaluates to `11`. Calling a function, an `if` block, or a curly brace block `{ let a = 1; a + 2 }` are expressions.\nIf you put a semicolon at the end of an expression, you turn it into a statement, which evaluates to the unit type `()`.",
  },
  {
    id: 'rust_func_3',
    round: 6,
    roundTitle: 'Round 6 — Functions, Control Flow & Pattern Matching',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are control flow statements in Rust (if, loop, while, for)?',
    expectedKeypoints: [
      'if is an expression that can return a value (let x = if cond { 1 } else { 2 };)',
      'loop creates an infinite loop and can break with a value (break result;)',
      'while iterates while a condition evaluates to true',
      'for iterates over any type implementing IntoIterator (e.g. for item in &collection)',
    ],
    modelAnswer:
      "Rust provides four primary control flow constructs:\n1. `if`: Can be used as a statement or an expression: `let status = if score >= 50 { \"Pass\" } else { \"Fail\" };`.\n2. `loop`: Executes indefinitely until an explicit `break`. It can return a computed value: `let result = loop { counter += 1; if counter == 10 { break counter * 2; } };`.\n3. `while`: Standard conditional loop: `while count > 0 { count -= 1; }`.\n4. `for`: The most idiomatic loop in Rust, iterating safely over collections or ranges without manual indexing: `for i in 0..5 { println!(\"{}\", i); }`.",
  },
  {
    id: 'rust_func_4',
    round: 6,
    roundTitle: 'Round 6 — Functions, Control Flow & Pattern Matching',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is pattern matching and what is the match keyword?',
    expectedKeypoints: [
      'match is an extremely powerful control flow operator that compares a value against a series of patterns',
      'Exhaustive: the compiler ensures every possible variant or case is handled',
      'Can destructure enums, structs, tuples, and apply match guards (if condition)',
    ],
    modelAnswer:
      "`match` is Rust's pattern matching operator. It compares a value against multiple patterns and executes the branch corresponding to the first matching pattern:\n```rust\nlet number = 3;\nlet message = match number {\n    1 => \"One\",\n    2 | 3 => \"Two or Three\",\n    4..=10 => \"Between four and ten\",\n    _ => \"Something else\", // wildcard pattern\n};\n```\n`match` in Rust must be EXHAUSTIVE: if you miss a possible variant of an enum or integer range, rustc will refuse to compile the program.",
  },
  {
    id: 'rust_func_5',
    round: 6,
    roundTitle: 'Round 6 — Functions, Control Flow & Pattern Matching',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are if let and while let constructs in Rust?',
    expectedKeypoints: [
      'if let: Concise syntax to match a single pattern while ignoring all other patterns',
      'Cleaner alternative to an exhaustive match with only one branch and a wildcard _ => ()',
      'while let: Repeatedly executes a loop block as long as a value continues to match a specific pattern',
    ],
    modelAnswer:
      "`if let` allows you to handle values that match one pattern while ignoring all others, avoiding boilerplate `match` expressions:\n```rust\nlet config_max: Option<i32> = Some(100);\n\n// Instead of an exhaustive match:\nif let Some(max) = config_max {\n    println!(\"Max configured to: {}\", max);\n}\n```\nSimilarly, `while let` runs a loop for as long as a pattern matches, which is ideal for consuming items from a queue or iterator:\n```rust\nlet mut stack = vec![1, 2, 3];\nwhile let Some(top) = stack.pop() {\n    println!(\"Popped: {}\", top);\n}\n```",
  },
  {
    id: 'rust_func_6',
    round: 6,
    roundTitle: 'Round 6 — Functions, Control Flow & Pattern Matching',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a closure in Rust?',
    expectedKeypoints: [
      'Anonymous functions that can capture variables from their enclosing environment: |x| x + 1',
      'Type annotations are usually inferred automatically',
      'Implemented via three traits: Fn (borrows immutably), FnMut (borrows mutably), and FnOnce (consumes ownership)',
      'The move keyword forces ownership capture of environment variables',
    ],
    modelAnswer:
      "A closure in Rust is an anonymous function you can save in a variable or pass as an argument to other functions. Closures can capture values from the scope in which they are defined:\n```rust\nlet multiplier = 3;\nlet multiply = |x: i32| x * multiplier;\nprintln!(\"Result: {}\", multiply(5)); // 15\n```\nRust categorizes closures into three traits depending on how they capture their environment:\n1. `Fn`: Borrows captured values immutably (`&T`). Can be called repeatedly without mutation.\n2. `FnMut`: Borrows captured values mutably (`&mut T`). Can modify the captured environment.\n3. `FnOnce`: Takes ownership of captured values and moves them. Can only be called once.\nThe `move` keyword (`move || { ... }`) forces the closure to take ownership of captured variables, which is essential when spawning threads.",
  },

  // ==========================================
  // ROUND 7: Structs, Enums & Pattern Matching (7 Questions)
  // ==========================================
  {
    id: 'rust_struct_1',
    round: 7,
    roundTitle: 'Round 7 — Structs, Enums & Pattern Matching',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a struct in Rust?',
    expectedKeypoints: [
      'Custom data type that packages together related values into a meaningful group',
      'Three forms: classic named-field structs, tuple structs, and unit-like structs',
      'Methods and associated functions are defined inside separate impl blocks',
    ],
    modelAnswer:
      "A struct (structure) in Rust is a custom composite data type that allows you to name and package together related values:\n```rust\nstruct User {\n    username: String,\n    email: String,\n    active: bool,\n    sign_in_count: u64,\n}\n```\nMethods associated with a struct are defined in an `impl User { ... }` block, cleanly separating the data definition from its behavioral logic.",
  },
  {
    id: 'rust_struct_2',
    round: 7,
    roundTitle: 'Round 7 — Structs, Enums & Pattern Matching',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are the types of structs in Rust?',
    expectedKeypoints: [
      '1. Classic Structs with named fields: struct Point { x: f64, y: f64 }',
      '2. Tuple Structs with positional fields: struct Color(u8, u8, u8)',
      '3. Unit-like Structs without fields: struct Marker;',
    ],
    modelAnswer:
      "Rust supports three types of structs:\n1. Classic Named-Field Struct: Fields have names, allowing access via `point.x`.\n2. Tuple Struct: Fields are unnamed and accessed by position (`color.0`, `color.1`), useful for creating distinct newtypes: `struct Meters(f64);`.\n3. Unit-Like Struct: Has no fields at all (`struct EmptyState;`). Used when you need to implement a trait on a type without storing any internal state.",
  },
  {
    id: 'rust_struct_3',
    round: 7,
    roundTitle: 'Round 7 — Structs, Enums & Pattern Matching',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is an enum in Rust?',
    expectedKeypoints: [
      'Enumeration type that can be one of several possible variants',
      'Variants can contain rich attached data (tuples, structs, primitives)',
      'Evaluated and unpacked using pattern matching with match or if let',
    ],
    modelAnswer:
      "An `enum` (enumeration) in Rust defines a type by enumerating its possible variants. Unlike C or Java enums which are typically just named integers, Rust enums are algebraic data types where each variant can store different types and amounts of data:\n```rust\nenum WebEvent {\n    PageLoad,\n    KeyPress(char),\n    Click { x: i64, y: i64 },\n    Paste(String),\n}\n```\nThis enables expressive domain modeling that the compiler validates with exhaustive pattern matching.",
  },
  {
    id: 'rust_struct_4',
    round: 7,
    roundTitle: 'Round 7 — Structs, Enums & Pattern Matching',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is the Option enum?',
    expectedKeypoints: [
      'Standard library enum used to represent a value that can be either present or absent',
      'Variants: Some(T) and None',
      'Completely replaces null pointers, making null dereference crashes impossible',
    ],
    modelAnswer:
      "The `Option<T>` enum is Rust's type-safe replacement for `null`. It is defined in the standard library as:\n```rust\nenum Option<T> {\n    Some(T),\n    None,\n}\n```\nBecause Rust does not have null, any time a value might be missing, you must wrap it in `Option<T>`. You cannot use the inner value `T` without explicitly handling the `None` case (via `match`, `if let`, `unwrap_or`, etc.), eliminating null pointer dereferences at compile time.",
  },
  {
    id: 'rust_struct_5',
    round: 7,
    roundTitle: 'Round 7 — Structs, Enums & Pattern Matching',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is the Result enum?',
    expectedKeypoints: [
      'Standard library enum used for recoverable error handling',
      'Variants: Ok(T) containing success value, and Err(E) containing error value',
      'Forces callers to handle potential failures before accessing the success result',
    ],
    modelAnswer:
      "The `Result<T, E>` enum is Rust's standard type for recoverable error handling:\n```rust\nenum Result<T, E> {\n    Ok(T),\n    Err(E),\n}\n```\nFunctions that can fail (like reading a file or opening a network socket) return a `Result`. Callers must explicitly check whether the operation succeeded (`Ok`) or failed (`Err`), ensuring error handling is never forgotten.",
  },
  {
    id: 'rust_struct_6',
    round: 7,
    roundTitle: 'Round 7 — Structs, Enums & Pattern Matching',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between Option and Result.',
    expectedKeypoints: [
      'Option<T> represents presence or absence of a value (Some(T) vs None); gives no explanation why it is absent',
      'Result<T, E> represents success or failure with a reason (Ok(T) vs Err(E))',
      'Can convert between them using .ok() and .ok_or(err)',
    ],
    modelAnswer:
      "- `Option<T>` is used when something may or may not exist, and failure is a simple absence without detailed explanation (e.g. `vector.get(index)` returns `None` if index is out of bounds).\n- `Result<T, E>` is used when an operation can fail and the caller needs to inspect why it failed via an error payload `E` (e.g. `File::open(\"path\")` returns `Err(io::Error)`).\nYou can convert an `Option` to a `Result` using `.ok_or(err)`, and a `Result` to an `Option` using `.ok()`.",
  },
  {
    id: 'rust_struct_7',
    round: 7,
    roundTitle: 'Round 7 — Structs, Enums & Pattern Matching',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'How do you define methods on a struct in Rust?',
    expectedKeypoints: [
      'Defined inside an impl StructName block',
      'Methods take &self, &mut self, or self as their first parameter',
      'Associated functions (constructors) do not take self and are called with StructName::new()',
    ],
    modelAnswer:
      "Methods are defined inside an `impl` block for that struct:\n```rust\nstruct Rectangle {\n    width: u32,\n    height: u32,\n}\n\nimpl Rectangle {\n    // Associated function (constructor): no self\n    fn new(w: u32, h: u32) -> Self {\n        Self { width: w, height: h }\n    }\n\n    // Method: borrows self immutably\n    fn area(&self) -> u32 {\n        self.width * self.height\n    }\n}\n\nlet rect = Rectangle::new(10, 20);\nprintln!(\"Area: {}\", rect.area());\n```",
  },

  // ==========================================
  // ROUND 8: Traits & Generics (8 Questions)
  // ==========================================
  {
    id: 'rust_trait_1',
    round: 8,
    roundTitle: 'Round 8 — Traits & Generics ⭐⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a trait in Rust?',
    expectedKeypoints: [
      'Defines shared behavior that types can implement (similar to interfaces in Java/C#)',
      'Contains method signatures and can provide default method implementations',
      'Implemented using impl TraitName for TypeName { ... }',
    ],
    modelAnswer:
      "A trait tells the Rust compiler about functionality a particular type has and can share with other types. It is similar to an `interface` in other languages. A trait defines a set of method signatures that types implementing the trait must provide:\n```rust\ntrait Summary {\n    fn summarize(&self) -> String;\n}\n\nimpl Summary for Article {\n    fn summarize(&self) -> String {\n        format!(\"{} by {}\", self.headline, self.author)\n    }\n}\n```",
  },
  {
    id: 'rust_trait_2',
    round: 8,
    roundTitle: 'Round 8 — Traits & Generics ⭐⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are generics in Rust?',
    expectedKeypoints: [
      'Language feature that lets you write code over abstract types rather than concrete types',
      'Can be applied to functions, structs, enums, and method implementations',
      'Monomorphized at compile-time for zero runtime performance overhead',
    ],
    modelAnswer:
      "Generics enable you to write reusable code for multiple data types without duplicating logic:\n```rust\nfn largest<T: PartialOrd>(list: &[T]) -> &T {\n    let mut largest = &list[0];\n    for item in list {\n        if item > largest { largest = item; }\n    }\n    largest\n}\n```\nGenerics have zero runtime overhead in Rust because of monomorphization: during compilation, rustc generates dedicated machine code copies for each concrete type used.",
  },
  {
    id: 'rust_trait_3',
    round: 8,
    roundTitle: 'Round 8 — Traits & Generics ⭐⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a trait bound in Rust?',
    expectedKeypoints: [
      'Restricts a generic type parameter so it only accepts types implementing specific traits',
      'Syntax: fn print<T: Display>(item: T) or using where clauses for complex bounds',
      'Allows generic functions to invoke methods defined on those traits safely',
    ],
    modelAnswer:
      "A trait bound constrains a generic type parameter to only accept types that implement specified traits:\n```rust\nfn notify<T: Summary + Display>(item: &T) {\n    println!(\"Display: {}\", item);\n    println!(\"Summary: {}\", item.summarize());\n}\n```\nFor cleaner signatures with multiple bounds, you can use the `where` clause:\n```rust\nfn complex_func<T, U>(t: &T, u: &U) -> i32\nwhere\n    T: Display + Clone,\n    U: Clone + Debug,\n{\n    // ...\n}\n```",
  },
  {
    id: 'rust_trait_4',
    round: 8,
    roundTitle: 'Round 8 — Traits & Generics ⭐⭐',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'Difference between static dispatch and dynamic dispatch in Rust.',
    expectedKeypoints: [
      'Static Dispatch (impl Trait / Generics): Monomorphization at compile time, inlines calls, zero runtime overhead, larger binary size',
      'Dynamic Dispatch (dyn Trait): Uses fat pointers and virtual method tables (vtables) at runtime, allows heterogeneous collections, slight indirection cost',
    ],
    modelAnswer:
      "- Static Dispatch (Compile-Time): Used by default with generics and `impl Trait`. The compiler generates specialized machine code for each concrete type (monomorphization). Function calls are inlined with zero runtime overhead.\n- Dynamic Dispatch (Runtime): Used with `dyn Trait` (e.g. `&dyn Drawable` or `Box<dyn Drawable>`). Rust creates a 'fat pointer' containing a pointer to the data and a pointer to a `vtable` (virtual method table). Calls look up methods through the vtable at runtime, allowing heterogeneous collections (like a `Vec<Box<dyn Widget>>`) at a minor cost of pointer indirection.",
  },
  {
    id: 'rust_trait_5',
    round: 8,
    roundTitle: 'Round 8 — Traits & Generics ⭐⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is the impl Trait syntax?',
    expectedKeypoints: [
      'Syntactic sugar for straightforward generic trait bounds in function parameters: fn notify(item: &impl Summary)',
      'Can also be used in return position: fn make_summarizer() -> impl Summary',
      'Hides concrete types behind their trait interface (useful for closures and iterators)',
    ],
    modelAnswer:
      "`impl Trait` can be used in two positions:\n1. Parameter Position: Cleaner syntactic sugar for generic trait bounds: `fn notify(item: &impl Summary)` is equivalent to `fn notify<T: Summary>(item: &T)`.\n2. Return Position: Allows a function to return a type that implements a trait without naming the concrete type: `fn create_iter() -> impl Iterator<Item = i32>`. This is crucial for returning closures or complex nested iterator chains whose concrete types are unnameable.",
  },
  {
    id: 'rust_trait_6',
    round: 8,
    roundTitle: 'Round 8 — Traits & Generics ⭐⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are common standard library traits in Rust (Debug, Display, Clone, Copy, Default)?',
    expectedKeypoints: [
      'Debug: Formats for programmers using {:?}',
      'Display: Formats for end users using {}',
      'Clone: Explicit deep duplicate via .clone()',
      'Copy: Implicit shallow stack copy',
      'Default: Provides sensible default values via Type::default()',
    ],
    modelAnswer:
      "Core standard library traits include:\n- `Debug`: Enables programmer-facing output using `{:?}` (can be auto-derived with `#[derive(Debug)]`).\n- `Display`: Formats values for end-user facing output using `{}` (must be manually implemented).\n- `Clone`: Provides `.clone()` for duplicating values on the heap.\n- `Copy`: Marker trait enabling automatic bitwise copying on the stack.\n- `Default`: Provides a standard fallback value (`Default::default()`).\n- `PartialEq` / `Eq`: Enables equality comparisons (`==` and `!=`).\n- `PartialOrd` / `Ord`: Enables ordering comparisons (`<`, `>`, `<=`, `>=`).",
  },
  {
    id: 'rust_trait_7',
    round: 8,
    roundTitle: 'Round 8 — Traits & Generics ⭐⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are derive macros in Rust?',
    expectedKeypoints: [
      'Attributes that instruct the compiler to automatically implement standard traits: #[derive(Debug, Clone, PartialEq)]',
      'Eliminates boilerplate code for common behaviors',
      'Custom derive macros can be written using procedural macros',
    ],
    modelAnswer:
      "Derive macros are attributes placed above struct or enum declarations that instruct the compiler to automatically generate trait implementations:\n```rust\n#[derive(Debug, Clone, PartialEq, Eq, Default)]\nstruct Point {\n    x: i32,\n    y: i32,\n}\n```\nThis eliminates hundreds of lines of repetitive boilerplate code. You can also write your own custom derive procedural macros to generate serialization, validation, or database mappings.",
  },
  {
    id: 'rust_trait_8',
    round: 8,
    roundTitle: 'Round 8 — Traits & Generics ⭐⭐',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'What is the orphan rule in Rust?',
    expectedKeypoints: [
      'Rule governing trait implementations to ensure coherence across crates',
      'You can implement a trait on a type ONLY IF either the trait OR the type is local to your crate',
      'Prevents conflicting trait implementations when linking third-party crates',
    ],
    modelAnswer:
      "The orphan rule states that you can implement a trait for a given type if and only if AT LEAST ONE of them (the trait OR the type) was defined in your current crate. You cannot implement an external trait for an external type (e.g. you cannot implement `Display` from `std` for `Vec<T>` from `std`). This coherence rule ensures that two independent libraries cannot define conflicting implementations of the same trait for the same type, which would break the entire type system.",
  },

  // ==========================================
  // ROUND 9: Error Handling & Collections (10 Questions)
  // ==========================================
  {
    id: 'rust_err_1',
    round: 9,
    roundTitle: 'Round 9 — Error Handling & Collections',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is the difference between panic! and Result in Rust?',
    expectedKeypoints: [
      'panic! is for unrecoverable errors (bugs, out of bounds, contract violations) and unwinds or aborts the process',
      'Result<T, E> is for recoverable errors (file not found, network timeout, user input error)',
      'Idiomatic Rust uses Result for expected failure states and reserves panic! for true program invariants',
    ],
    modelAnswer:
      "- `panic!`: Used for unrecoverable errors that represent bugs in the software—such as indexing beyond an array's bounds or violating an assertion. Calling `panic!` prints a failure message, unwinds the stack (cleaning up memory), and terminates the thread.\n- `Result<T, E>`: Used for recoverable errors where failure is a normal, expected possibility (such as opening a non-existent file or parsing invalid JSON). Idiomatic Rust functions return `Result` so callers can handle the condition gracefully.",
  },
  {
    id: 'rust_err_2',
    round: 9,
    roundTitle: 'Round 9 — Error Handling & Collections',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is the ? (question mark) operator in Rust?',
    expectedKeypoints: [
      'Shorthand operator for propagating errors up the call stack',
      'If Ok(val), unpacks val; if Err(e), immediately returns from the enclosing function with Err(From::from(e))',
      'Can only be used inside functions that return Result or Option',
    ],
    modelAnswer:
      "The `?` operator is Rust's ergonomic syntax for error propagation. When placed after an expression that returns `Result` or `Option`, it unwraps the value if it is `Ok` or `Some`. If the expression evaluates to `Err` (or `None`), it immediately returns that error from the current enclosing function:\n```rust\nfn read_username() -> Result<String, io::Error> {\n    let mut file = File::open(\"username.txt\")?;\n    let mut username = String::new();\n    file.read_to_string(&mut username)?;\n    Ok(username)\n}\n```\nUnder the hood, `?` automatically calls `From::from()` on the error, allowing transparent conversion into the caller's error type.",
  },
  {
    id: 'rust_err_3',
    round: 9,
    roundTitle: 'Round 9 — Error Handling & Collections',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is unwrap() and expect() in Rust?',
    expectedKeypoints: [
      'unwrap(): Extracts value inside Some/Ok; panics if None/Err with a generic message',
      'expect(\"msg\"): Extracts value; panics with a custom descriptive error message if None/Err',
      'expect() is preferred in prototypes and tests because it provides debugging context',
    ],
    modelAnswer:
      "- `unwrap()` extracts the value contained in `Some(T)` or `Ok(T)`. If the variant is `None` or `Err`, it triggers a `panic!` with a generic standard library message.\n- `expect(msg)` does the exact same extraction, but if it fails, it panics with the custom message you provided, giving crucial context in logs:\n```rust\nlet file = File::open(\"config.json\").expect(\"Failed to open config.json during startup\");\n```\nIn production code, avoid both in favor of `?`, pattern matching, or `unwrap_or_default()`.",
  },
  {
    id: 'rust_err_4',
    round: 9,
    roundTitle: 'Round 9 — Error Handling & Collections',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is the difference between String and &str in Rust?',
    expectedKeypoints: [
      'String: Growable, heap-allocated, owned, UTF-8 encoded string buffer',
      '&str: String slice, borrowed reference to a sequence of UTF-8 bytes stored elsewhere (heap, stack, or binary rodata)',
      '&str is lightweight (pointer + length); String has ownership and manages allocation (pointer + length + capacity)',
    ],
    modelAnswer:
      "- `String`: An owned, growable, mutable, heap-allocated string buffer. It owns its memory, and its size can change dynamically via `push_str()`. Consists of a pointer, length, and capacity on the stack.\n- `&str` (string slice): An immutable borrowed view into a sequence of UTF-8 encoded bytes located somewhere else in memory—such as inside a `String`, a static literal in the binary (`&'static str`), or a stack slice. Consists only of a pointer and a length.\nIdiomatic functions that only need to read text should accept `&str` because it can accept both `&String` (via deref coercion) and string literals directly.",
  },
  {
    id: 'rust_err_5',
    round: 9,
    roundTitle: 'Round 9 — Error Handling & Collections',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a vector (Vec<T>) in Rust?',
    expectedKeypoints: [
      'A resizable array allocated on the heap containing elements of the same type',
      'Supports O(1) amortized push and pop operations',
      'Index access is bounds-checked to guarantee safety',
    ],
    modelAnswer:
      "`Vec<T>` is a resizable, contiguous array type stored on the heap. It is the most commonly used collection in Rust:\n```rust\nlet mut numbers = Vec::new();\nnumbers.push(10);\nnumbers.push(20);\n\n// Or using the vec! macro:\nlet scores = vec![95, 88, 72];\n```\nVectors reallocate their heap buffer automatically when their capacity is exceeded.",
  },
  {
    id: 'rust_err_6',
    round: 9,
    roundTitle: 'Round 9 — Error Handling & Collections',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'How do you add, remove, and iterate elements in a vector?',
    expectedKeypoints: [
      'Add: push(elem), insert(index, elem), extend(iterable)',
      'Remove: pop(), remove(index), retain(predicate)',
      'Iterate: for x in &vec (immutable borrow), for x in &mut vec (mutable borrow), for x in vec (consumes ownership)',
    ],
    modelAnswer:
      "Vector operations in Rust:\n```rust\nlet mut v = vec![1, 2, 3];\n\n// Add\nv.push(4); // [1, 2, 3, 4]\nv.insert(0, 0); // [0, 1, 2, 3, 4]\n\n// Remove\nlet last = v.pop(); // Some(4)\nv.remove(0); // Removes 0, shifts remaining elements\n\n// Iterating\nfor val in &v { println!(\"{}\", val); } // Borrow elements\nfor val in &mut v { *val *= 2; } // Mutate in-place\n```",
  },
  {
    id: 'rust_err_7',
    round: 9,
    roundTitle: 'Round 9 — Error Handling & Collections',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a HashMap in Rust?',
    expectedKeypoints: [
      'Hash table storing key-value pairs (HashMap<K, V>) in std::collections::HashMap',
      'Keys must implement Eq and Hash traits',
      'Uses SipHash by default for resistance against HashDoS attacks',
    ],
    modelAnswer:
      "`HashMap<K, V>` stores a mapping of keys of type `K` to values of type `V` using a hash function. It provides average O(1) insertions and lookups:\n```rust\nuse std::collections::HashMap;\n\nlet mut scores = HashMap::new();\nscores.insert(String::from(\"Blue\"), 10);\nscores.insert(String::from(\"Yellow\"), 50);\n\nlet team = String::from(\"Blue\");\nif let Some(score) = scores.get(&team) {\n    println!(\"Score: {}\", score);\n}\n```",
  },
  {
    id: 'rust_err_8',
    round: 9,
    roundTitle: 'Round 9 — Error Handling & Collections',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'What is the Entry API in HashMap?',
    expectedKeypoints: [
      'A powerful, ergonomic API to inspect and mutate map entries in a single hash lookup',
      'map.entry(key).or_insert(default_val) inserts default if missing and returns a mutable reference',
      'Eliminates duplicate lookups and borrow checker friction',
    ],
    modelAnswer:
      "The `entry` API allows you to check for the existence of a key and update or insert it in a single operation, avoiding multiple hash lookups:\n```rust\nuse std::collections::HashMap;\n\nlet text = \"hello world wonderful world\";\nlet mut word_count = HashMap::new();\n\nfor word in text.split_whitespace() {\n    let count = word_count.entry(word).or_insert(0);\n    *count += 1;\n}\n```\nHere, `or_insert(0)` returns a mutable reference (`&mut V`) to the value for the key if it exists, or inserts `0` and returns a reference to that new value.",
  },
  {
    id: 'rust_err_9',
    round: 9,
    roundTitle: 'Round 9 — Error Handling & Collections',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a HashSet in Rust?',
    expectedKeypoints: [
      'A set of unique elements implemented as a wrapper around HashMap<T, ()>',
      'Values must implement Eq and Hash',
      'Provides O(1) membership testing and mathematical set operations (union, intersection, difference)',
    ],
    modelAnswer:
      "`HashSet<T>` is a collection of unique elements with no duplicates, implemented as a `HashMap<T, ()>` internally:\n```rust\nuse std::collections::HashSet;\n\nlet mut set = HashSet::new();\nset.insert(1);\nset.insert(2);\nset.insert(1); // Duplicate: ignored, returns false\n\nassert!(set.contains(&2));\n```\nIt supports set algebra like `.union()`, `.intersection()`, and `.difference()`.",
  },
  {
    id: 'rust_err_10',
    round: 9,
    roundTitle: 'Round 9 — Error Handling & Collections',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'How do iterators work in Rust (iter, iter_mut, into_iter)?',
    expectedKeypoints: [
      'iter() borrows each element immutably (&T)',
      'iter_mut() borrows each element mutably (&mut T)',
      'into_iter() consumes the collection, yielding owned values (T)',
      'Iterators are lazy: they do nothing until a consuming adapter like collect() or sum() is called',
    ],
    modelAnswer:
      "Rust iterators produce a sequence of values lazily and implement the `Iterator` trait with a `next()` method:\n1. `v.iter()`: Borrows each element immutably (`&T`). The original collection remains unchanged.\n2. `v.iter_mut()`: Borrows each element mutably (`&mut T`), allowing modifications to elements in place.\n3. `v.into_iter()`: Consumes the collection by taking ownership and yields owned items (`T`).\nIterators are zero-cost abstractions: chains like `.iter().filter(...).map(...).collect()` compile into efficient loops matching or outperforming manual C loops.",
  },

  // ==========================================
  // ROUND 10: Concurrency & Advanced Rust (10 Questions)
  // ==========================================
  {
    id: 'rust_conc_1',
    round: 10,
    roundTitle: 'Round 10 — Concurrency & Advanced Rust ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'How do you create threads in Rust?',
    expectedKeypoints: [
      'Created using std::thread::spawn(move || { ... })',
      'Returns a JoinHandle<T> which can be waited on using handle.join()',
      'move closures transfer ownership of variables into the thread safely',
    ],
    modelAnswer:
      "Threads are created using `std::thread::spawn`:\n```rust\nuse std::thread;\nuse std::time::Duration;\n\nlet handle = thread::spawn(|| {\n    for i in 1..5 {\n        println!(\"Thread count: {}\", i);\n        thread::sleep(Duration::from_millis(10));\n    }\n    \"Success\"\n});\n\nlet result = handle.join().unwrap(); // Waits for thread to finish and gets return value\n```\nIf the thread needs to use data from the creating scope, you prefix the closure with `move` so ownership is transferred into the thread.",
  },
  {
    id: 'rust_conc_2',
    round: 10,
    roundTitle: 'Round 10 — Concurrency & Advanced Rust ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are channels in Rust?',
    expectedKeypoints: [
      'Message passing concurrency abstraction in std::sync::mpsc (Multiple Producer, Single Consumer)',
      'mpsc::channel() returns a tuple of (Sender, Receiver)',
      'Sender can be cloned to support multiple producers; Receiver receives messages sequentially',
    ],
    modelAnswer:
      "Channels in Rust allow threads to communicate by sending messages to one another, following the philosophy 'Do not communicate by sharing memory; instead, share memory by communicating'. The standard library provides `mpsc` (Multiple Producer, Single Consumer):\n```rust\nuse std::sync::mpsc;\nuse std::thread;\n\nlet (tx, rx) = mpsc::channel();\n\nthread::spawn(move || {\n    tx.send(\"Message from thread\").unwrap();\n});\n\nlet received = rx.recv().unwrap(); // Blocks until message arrives\n```\nThe transmitter `tx` can be cloned (`tx.clone()`) and passed to multiple worker threads.",
  },
  {
    id: 'rust_conc_3',
    round: 10,
    roundTitle: 'Round 10 — Concurrency & Advanced Rust ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a Mutex in Rust?',
    expectedKeypoints: [
      'Mutual exclusion primitive (std::sync::Mutex) allowing only one thread to access data at a time',
      'Data is wrapped inside the Mutex: Mutex<T>',
      'lock() acquires the lock, returning a MutexGuard smart pointer that automatically unlocks when dropped (RAII)',
    ],
    modelAnswer:
      "A `Mutex<T>` (Mutual Exclusion) safeguards shared data in concurrent environments. In Rust, you don't create a standalone lock; the data itself is wrapped inside the mutex (`Mutex<T>`). To access the data, you must call `.lock()`, which blocks until the lock is acquired and returns a `MutexGuard<T>`:\n```rust\nuse std::sync::Mutex;\n\nlet m = Mutex::new(5);\n{\n    let mut num = m.lock().unwrap();\n    *num = 6;\n} // num is dropped here, automatically releasing the lock!\n```\nBecause `MutexGuard` implements `Deref` and `Drop`, unlocking is guaranteed even if a panic occurs, preventing forgotten unlocks.",
  },
  {
    id: 'rust_conc_4',
    round: 10,
    roundTitle: 'Round 10 — Concurrency & Advanced Rust ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is Arc in Rust and why is it needed with Mutex?',
    expectedKeypoints: [
      'Arc stands for Atomically Reference Counted (std::sync::Arc)',
      'Provides shared thread-safe ownership of heap data across multiple threads',
      'Rc is not thread-safe; Arc uses atomic operations so reference counting is safe across threads',
      'Arc<Mutex<T>> is the standard pattern for shared mutable state across threads',
    ],
    modelAnswer:
      "`Arc<T>` stands for Atomically Reference Counted pointer. By default, a value can only have one owner in Rust. `Arc<T>` enables multiple threads to share ownership of the same heap-allocated data safely by incrementing an atomic reference count on `.clone()` and decrementing it on `drop`.\n\nBecause `Mutex<T>` provides safe mutability but cannot be shared across multiple threads on its own (single ownership), the canonical Rust pattern for shared mutable concurrent state is wrapping the mutex in an Arc: `Arc<Mutex<T>>`.",
  },
  {
    id: 'rust_conc_5',
    round: 10,
    roundTitle: 'Round 10 — Concurrency & Advanced Rust ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'What are the Send and Sync traits?',
    expectedKeypoints: [
      'Send: Marker trait indicating that ownership of the type can be transferred across thread boundaries',
      'Sync: Marker trait indicating that it is safe for multiple threads to access &T simultaneously (T is Sync if &T is Send)',
      'Automatically implemented by the compiler for types composed entirely of Send and Sync types',
      'Rc is neither Send nor Sync; Arc is both Send and Sync',
    ],
    modelAnswer:
      "`Send` and `Sync` are built-in marker traits that form the bedrock of Rust's fearless concurrency:\n1. `Send`: Indicates that ownership of a value of this type can be transferred across thread boundaries safely. Almost all Rust primitives are `Send`, except types like raw pointers and `Rc<T>`.\n2. `Sync`: Indicates that it is safe to share references to this type across threads (`&T`). In other words, type `T` is `Sync` if and only if `&T` is `Send`.\n`Mutex<T>` turns an inner type that is `Send` into a type that is `Sync`. These traits are automatically derived by the compiler for composite types.",
  },
  {
    id: 'rust_conc_6',
    round: 10,
    roundTitle: 'Round 10 — Concurrency & Advanced Rust ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'How does Rust prevent data races at compile time?',
    expectedKeypoints: [
      'A data race occurs when 2+ pointers access the same memory concurrently, at least one is a write, and there is no synchronization',
      'The borrow checker enforces Aliasing XOR Mutability (&T vs &mut T)',
      'The Send and Sync traits prevent non-thread-safe types from crossing thread boundaries',
    ],
    modelAnswer:
      "Rust prevents data races at compile time through two cooperating systems:\n1. The Ownership and Borrowing Rules: At any point, you can have either one mutable reference (`&mut T`) OR any number of immutable references (`&T`), never both. Since data cannot be simultaneously aliased and mutated, a data race cannot occur.\n2. The `Send` and `Sync` Type System: The compiler checks whether types passed into `thread::spawn` implement `Send` and `Sync`. If you try to pass an `Rc<T>` or a raw reference that isn't thread-safe, rustc refuses to compile with an error.",
  },
  {
    id: 'rust_conc_7',
    round: 10,
    roundTitle: 'Round 10 — Concurrency & Advanced Rust ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'What is Unsafe Rust?',
    expectedKeypoints: [
      'A superpower block (unsafe { ... }) that turns off some compiler safety checks',
      'Allows 5 specific superpowers: dereferencing raw pointers, calling unsafe functions/FFI, implementing unsafe traits, mutating mutable statics, accessing union fields',
      'Used for low-level systems programming, operating system kernels, and hardware interfacing while wrapping them in safe APIs',
    ],
    modelAnswer:
      "Unsafe Rust is an opt-in block (`unsafe { ... }`) that gives developers low-level control by bypassing some of the compiler's strict safety checks. It grants five specific superpowers:\n1. Dereferencing raw pointers (`*const T` and `*mut T`).\n2. Calling unsafe functions or external Foreign Function Interface (FFI) code (e.g. C libraries).\n3. Implementing unsafe traits (like `Send` and `Sync`).\n4. Mutating mutable static variables.\n5. Accessing fields of `union`s.\nUnsafe Rust does not turn off the borrow checker or type system. The idiomatic Rust approach is to encapsulate small unsafe blocks inside safe, bulletproof public API abstractions (which is how `Vec` and `String` are implemented in `std`).",
  },
  {
    id: 'rust_conc_8',
    round: 10,
    roundTitle: 'Round 10 — Concurrency & Advanced Rust ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is Box<T> and when do you use it?',
    expectedKeypoints: [
      'Smart pointer for allocating values on the heap instead of the stack',
      'Used when you have a type whose exact size cannot be known at compile time (recursive types like Cons lists)',
      'Used when transferring ownership of large amounts of data without copying stack bytes',
      'Used for trait objects (Box<dyn Trait>)',
    ],
    modelAnswer:
      "`Box<T>` is the simplest smart pointer in Rust: it allocates data on the heap and keeps a pointer to it on the stack. When the `Box` goes out of scope, both the stack pointer and heap data are deallocated.\nCommon use cases:\n1. Recursive data structures: Rust needs to know the exact size of types at compile time; recursive types like linked lists or binary trees have infinite size unless wrapped in a `Box<T>`.\n2. Trait objects: Returning or storing values by their trait rather than concrete type: `Box<dyn Error>`.\n3. Large stack allocations: Moving a massive struct without copying hundreds of kilobytes across stack frames.",
  },
  {
    id: 'rust_conc_9',
    round: 10,
    roundTitle: 'Round 10 — Concurrency & Advanced Rust ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'Difference between Rc<T> and Arc<T>.',
    expectedKeypoints: [
      'Rc<T> uses non-atomic reference counting (single-threaded only, faster)',
      'Arc<T> uses atomic operations (fetch_add/sub) to coordinate reference counts across threads (thread-safe, minor atomic overhead)',
      'Attempting to send Rc<T> to another thread causes a compile-time error because Rc does not implement Send',
    ],
    modelAnswer:
      "- `Rc<T>` (Reference Counted): Provides shared ownership for single-threaded code. It increments and decrements a regular integer counter, making it very fast. It does NOT implement `Send`, so if you attempt to move an `Rc<T>` to another thread, rustc will reject it at compile time.\n- `Arc<T>` (Atomic Reference Counted): Provides shared ownership across multiple threads. It uses atomic CPU instructions for counter manipulation, which carries a small performance overhead compared to regular integers but guarantees thread safety.",
  },
  {
    id: 'rust_conc_10',
    round: 10,
    roundTitle: 'Round 10 — Concurrency & Advanced Rust ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'What is Interior Mutability (RefCell<T> vs Mutex<T>)?',
    expectedKeypoints: [
      'Design pattern that allows mutating data even when there are immutable references to that data',
      'RefCell<T> enforces borrowing rules at runtime rather than compile time (panics on violation, single-threaded)',
      'Mutex<T> provides interior mutability safely across multiple threads by blocking/locking',
    ],
    modelAnswer:
      "Interior Mutability is a design pattern in Rust that lets you mutate data even when you only hold an immutable reference (`&T`) to that data, safely using `unsafe` under the hood.\n- `RefCell<T>`: Moves borrowing rules from compile time to runtime. You can call `.borrow()` and `.borrow_mut()`. If you violate the borrowing rules at runtime (e.g. creating two active mutable borrows simultaneously), the program panics. It is single-threaded only.\n- `Mutex<T>`: Provides thread-safe interior mutability across threads by acquiring operating system locks.",
  },

  // ==========================================
  // ROUND 11: Practical Coding & Idiomatic Rust Implementations (30 Questions)
  // ==========================================
  {
    id: "rust_mock_code_1",
    round: 11,
    roundTitle: "Round 11 — Practical Coding & Idiomatic Rust Implementations",
    category: "Technical",
    difficulty: "Beginner",
    question: "Print a Welcome Message: Write a program that prints Welcome to Rust Programming!.",
    expectedKeypoints: [
      "Use println!().",
      "Expected Output: Welcome to Rust Programming!",
      "The println!() macro prints formatted text to the console, followed by a newline."
    ],
    modelAnswer: `\`\`\`rust\nfn main() {
    println!("Welcome to Rust Programming!");
}\n\`\`\``
  },
  {
    id: "rust_mock_code_2",
    round: 11,
    roundTitle: "Round 11 — Practical Coding & Idiomatic Rust Implementations",
    category: "Technical",
    difficulty: "Beginner",
    question: "Calculate Simple Interest: Calculate simple interest using principal, rate, and time.",
    expectedKeypoints: [
      "Formula: (principal * rate * time) / 100.",
      "Expected Output: Simple Interest = 500",
      "Floating-point arithmetic in Rust requires consistent types like f64. The {} placeholder formats the calculated value."
    ],
    modelAnswer: `\`\`\`rust\nfn main() {
    let principal = 5000.0;
    let rate = 5.0;
    let time = 2.0;

    let interest = principal * rate * time / 100.0;
    println!("Simple Interest = {}", interest);
}\n\`\`\``
  },
  {
    id: "rust_mock_code_3",
    round: 11,
    roundTitle: "Round 11 — Practical Coding & Idiomatic Rust Implementations",
    category: "Technical",
    difficulty: "Beginner",
    question: "Convert Celsius to Fahrenheit: Convert a temperature from Celsius to Fahrenheit.",
    expectedKeypoints: [
      "Fahrenheit = Celsius × 9/5 + 32.",
      "Expected Output: Fahrenheit = 86",
      "Using floating point literals like 9.0 / 5.0 ensures high precision division without truncation."
    ],
    modelAnswer: `\`\`\`rust\nfn main() {
    let celsius = 30.0;
    let fahrenheit = celsius * 9.0 / 5.0 + 32.0;

    println!("Fahrenheit = {}", fahrenheit);
}\n\`\`\``
  },
  {
    id: "rust_mock_code_4",
    round: 11,
    roundTitle: "Round 11 — Practical Coding & Idiomatic Rust Implementations",
    category: "Technical",
    difficulty: "Beginner",
    question: "Check Positive, Negative, or Zero: Determine whether a number is positive, negative, or zero.",
    expectedKeypoints: [
      "Use an if-else chain.",
      "Expected Output: Negative",
      "In Rust, if-else expressions check conditions sequentially and execute the matching branch."
    ],
    modelAnswer: `\`\`\`rust\nfn main() {
    let number = -8;

    if number > 0 {
        println!("Positive");
    } else if number < 0 {
        println!("Negative");
    } else {
        println!("Zero");
    }
}\n\`\`\``
  },
  {
    id: "rust_mock_code_5",
    round: 11,
    roundTitle: "Round 11 — Practical Coding & Idiomatic Rust Implementations",
    category: "Technical",
    difficulty: "Beginner",
    question: "Find the Sum of Digits: Calculate the sum of the digits of a positive integer. Example: 456 → 15.",
    expectedKeypoints: [
      "Use % 10 and / 10.",
      "Expected Output: Sum of digits = 15",
      "Variables modified inside a loop must be declared with `mut`. number % 10 gives the last digit, while number /= 10 removes it."
    ],
    modelAnswer: `\`\`\`rust\nfn main() {
    let mut number = 456;
    let mut sum = 0;

    while number > 0 {
        sum += number % 10;
        number /= 10;
    }

    println!("Sum of digits = {}", sum);
}\n\`\`\``
  },
  {
    id: "rust_mock_code_6",
    round: 11,
    roundTitle: "Round 11 — Practical Coding & Idiomatic Rust Implementations",
    category: "Technical",
    difficulty: "Beginner",
    question: "Print a Number Pattern: Print the following pattern using loops: 1 12 123 1234 12345",
    expectedKeypoints: [
      "Use nested for loops.",
      "Expected Output: 1 12 123 1234 12345",
      "print!() outputs characters without a newline, while println!() moves to the next line after each row."
    ],
    modelAnswer: `\`\`\`rust\nfn main() {
    for i in 1..=5 {
        for j in 1..=i {
            print!("{}", j);
        }
        println!();
    }
}\n\`\`\``
  },
  {
    id: "rust_mock_code_7",
    round: 11,
    roundTitle: "Round 11 — Practical Coding & Idiomatic Rust Implementations",
    category: "Technical",
    difficulty: "Beginner",
    question: "Find the GCD of Two Numbers: Find the greatest common divisor of two positive integers.",
    expectedKeypoints: [
      "Use the Euclidean algorithm.",
      "Expected Output: GCD = 6",
      "The Euclidean algorithm repeatedly replaces `a` with `b` and `b` with `a % b` until `b` becomes 0."
    ],
    modelAnswer: `\`\`\`rust\nfn main() {
    let mut a = 48;
    let mut b = 18;

    while b != 0 {
        let remainder = a % b;
        a = b;
        b = remainder;
    }

    println!("GCD = {}", a);
}\n\`\`\``
  },
  {
    id: "rust_mock_code_8",
    round: 11,
    roundTitle: "Round 11 — Practical Coding & Idiomatic Rust Implementations",
    category: "Technical",
    difficulty: "Beginner",
    question: "Check an Armstrong Number: Check whether a three-digit number equals the sum of the cubes of its digits. Example: 153 = 1³ + 5³ + 3³.",
    expectedKeypoints: [
      "Extract each digit and calculate its cube.",
      "Expected Output: Armstrong number",
      "In Rust, `if-else` is an expression that yields a value directly inside `println!()`."
    ],
    modelAnswer: `\`\`\`rust\nfn main() {
    let number = 153;
    let mut temp = number;
    let mut sum = 0;

    while temp > 0 {
        let digit = temp % 10;
        sum += digit * digit * digit;
        temp /= 10;
    }

    println!("{}", if sum == number {
        "Armstrong number"
    } else {
        "Not an Armstrong number"
    });
}\n\`\`\``
  },
  {
    id: "rust_mock_code_9",
    round: 11,
    roundTitle: "Round 11 — Practical Coding & Idiomatic Rust Implementations",
    category: "Technical",
    difficulty: "Beginner",
    question: "Find the LCM of Two Numbers: Calculate the least common multiple of two positive integers.",
    expectedKeypoints: [
      "Use LCM = (a / GCD) * b.",
      "Expected Output: LCM = 36",
      "The relation LCM(a, b) = (a * b) / GCD(a, b) can be computed cleanly as (a / GCD(a, b)) * b to prevent overflow."
    ],
    modelAnswer: `\`\`\`rust\nfn gcd(mut a: u32, mut b: u32) -> u32 {
    while b != 0 {
        let remainder = a % b;
        a = b;
        b = remainder;
    }
    a
}

fn main() {
    let a = 12;
    let b = 18;
    let result = (a / gcd(a, b)) * b;

    println!("LCM = {}", result);
}\n\`\`\``
  },
  {
    id: "rust_mock_code_10",
    round: 11,
    roundTitle: "Round 11 — Practical Coding & Idiomatic Rust Implementations",
    category: "Technical",
    difficulty: "Beginner",
    question: "Count the Digits of a Number: Count how many digits an integer contains.",
    expectedKeypoints: [
      "Repeatedly divide the number by 10. Handle zero separately.",
      "Expected Output: Digit count = 5",
      "Rust supports type suffixes such as `12345_i64` for clarity. Division by 10 counts each place value."
    ],
    modelAnswer: `\`\`\`rust\nfn main() {
    let mut number = 12345_i64;
    let mut count = 0;

    if number == 0 {
        count = 1;
    } else {
        while number != 0 {
            number /= 10;
            count += 1;
        }
    }

    println!("Digit count = {}", count);
}\n\`\`\``
  },
  {
    id: "rust_mock_code_11",
    round: 11,
    roundTitle: "Round 11 — Practical Coding & Idiomatic Rust Implementations",
    category: "Technical",
    difficulty: "Intermediate",
    question: "Find the Minimum and Maximum in a Vector: Find the smallest and largest elements in a vector.",
    expectedKeypoints: [
      "Use .iter().min() and .iter().max().",
      "Expected Output: Minimum: Some(7) Maximum: Some(89)",
      ".iter().min() and .iter().max() return Option<&T> to handle empty collections safely without panicking."
    ],
    modelAnswer: `\`\`\`rust\nfn main() {
    let numbers = vec![32, 7, 89, 14, 50];

    println!("Minimum: {:?}", numbers.iter().min());
    println!("Maximum: {:?}", numbers.iter().max());
}\n\`\`\``
  },
  {
    id: "rust_mock_code_12",
    round: 11,
    roundTitle: "Round 11 — Practical Coding & Idiomatic Rust Implementations",
    category: "Technical",
    difficulty: "Intermediate",
    question: "Rotate a Vector to the Left: Rotate [1, 2, 3, 4, 5] left by two positions to get [3, 4, 5, 1, 2].",
    expectedKeypoints: [
      "Use rotate_left().",
      "Expected Output: [3, 4, 5, 1, 2]",
      "`rotate_left(k)` rotates the slice in-place such that the first `k` elements move to the end."
    ],
    modelAnswer: `\`\`\`rust\nfn main() {
    let mut numbers = vec![1, 2, 3, 4, 5];
    numbers.rotate_left(2);

    println!("{:?}", numbers);
}\n\`\`\``
  },
  {
    id: "rust_mock_code_13",
    round: 11,
    roundTitle: "Round 11 — Practical Coding & Idiomatic Rust Implementations",
    category: "Technical",
    difficulty: "Intermediate",
    question: "Find Common Elements: Find the unique elements present in both vectors.",
    expectedKeypoints: [
      "Use a HashSet for membership checks.",
      "Expected Output: [3, 4]",
      "HashSet provides O(1) membership lookups. .filter() retains elements matching the predicate."
    ],
    modelAnswer: `\`\`\`rust\nuse std::collections::HashSet;

fn main() {
    let a = vec![1, 2, 3, 4];
    let b = vec![3, 4, 5, 6];
    let set: HashSet<_> = b.into_iter().collect();

    let common: Vec<_> = a.into_iter()
        .filter(|n| set.contains(n))
        .collect();

    println!("{:?}", common);
}\n\`\`\``
  },
  {
    id: "rust_mock_code_14",
    round: 11,
    roundTitle: "Round 11 — Practical Coding & Idiomatic Rust Implementations",
    category: "Technical",
    difficulty: "Intermediate",
    question: "Find the Missing Number: A vector contains distinct numbers from 1 to n, with one missing. Find the missing number.",
    expectedKeypoints: [
      "Subtract the vector's sum from the expected sum.",
      "Expected Output: Missing number = 3",
      "Gauss' formula n*(n+1)/2 gives the total sum of 1 through n in O(1) time."
    ],
    modelAnswer: `\`\`\`rust\nfn main() {
    let numbers = vec![1, 2, 4, 5];
    let n = 5;

    let expected = n * (n + 1) / 2;
    let actual: usize = numbers.iter().sum();

    println!("Missing number = {}", expected - actual);
}\n\`\`\``
  },
  {
    id: "rust_mock_code_15",
    round: 11,
    roundTitle: "Round 11 — Practical Coding & Idiomatic Rust Implementations",
    category: "Technical",
    difficulty: "Intermediate",
    question: "Check Whether a String Is a Pangram: Check whether a sentence contains every letter of the English alphabet.",
    expectedKeypoints: [
      "Use a Boolean array with 26 positions.",
      "Expected Output: Pangram: true",
      "`text.to_ascii_lowercase().bytes()` processes ASCII characters without UTF-8 decode overhead."
    ],
    modelAnswer: `\`\`\`rust\nfn main() {
    let text = "The quick brown fox jumps over the lazy dog";
    let mut found = [false; 26];

    for ch in text.to_ascii_lowercase().bytes() {
        if ch.is_ascii_lowercase() {
            found[(ch - b'a') as usize] = true;
        }
    }

    println!("Pangram: {}", found.iter().all(|&x| x));
}\n\`\`\``
  },
  {
    id: "rust_mock_code_16",
    round: 11,
    roundTitle: "Round 11 — Practical Coding & Idiomatic Rust Implementations",
    category: "Technical",
    difficulty: "Intermediate",
    question: "Find the First Non-Repeating Character: Find the first character that appears only once in a string.",
    expectedKeypoints: [
      "Count characters with a HashMap, then inspect the original string in order.",
      "Expected Output: First unique character: Some('w')",
      "`entry().or_insert(0)` provides idiomatic and safe frequency counting in Rust."
    ],
    modelAnswer: `\`\`\`rust\nuse std::collections::HashMap;

fn main() {
    let text = "swiss";
    let mut counts = HashMap::new();

    for ch in text.chars() {
        *counts.entry(ch).or_insert(0) += 1;
    }

    let result = text.chars()
        .find(|ch| counts[ch] == 1);

    println!("First unique character: {:?}", result);
}\n\`\`\``
  },
  {
    id: "rust_mock_code_17",
    round: 11,
    roundTitle: "Round 11 — Practical Coding & Idiomatic Rust Implementations",
    category: "Technical",
    difficulty: "Intermediate",
    question: "Validate Balanced Parentheses: Check whether brackets in a string are correctly matched, such as ({[]}).",
    expectedKeypoints: [
      "Push opening brackets onto a stack and pop when a closing bracket appears.",
      "Expected Output: Balanced: true",
      "Using `Vec` as a LIFO stack allows matching bracket pairs in linear O(n) time."
    ],
    modelAnswer: `\`\`\`rust\nfn main() {
    let text = "({[]})";
    let mut stack = Vec::new();
    let mut valid = true;

    for ch in text.chars() {
        match ch {
            '(' | '[' | '{' => stack.push(ch),
            ')' | ']' | '}' => {
                let expected = match ch {
                    ')' => '(',
                    ']' => '[',
                    _ => '{',
                };

                if stack.pop() != Some(expected) {
                    valid = false;
                    break;
                }
            }
            _ => {}
        }
    }

    println!("Balanced: {}", valid && stack.is_empty());
}\n\`\`\``
  },
  {
    id: "rust_mock_code_18",
    round: 11,
    roundTitle: "Round 11 — Practical Coding & Idiomatic Rust Implementations",
    category: "Technical",
    difficulty: "Intermediate",
    question: "Implement Binary Search: Search for a target number in a sorted vector and return its index.",
    expectedKeypoints: [
      "Compare the target with the middle element.",
      "Expected Output: Some(3)",
      "Binary search halves the search space at each iteration, achieving O(log n) time complexity."
    ],
    modelAnswer: `\`\`\`rust\nfn binary_search(numbers: &[i32], target: i32) -> Option<usize> {
    let mut left = 0;
    let mut right = numbers.len();

    while left < right {
        let mid = left + (right - left) / 2;

        if numbers[mid] == target {
            return Some(mid);
        } else if numbers[mid] < target {
            left = mid + 1;
        } else {
            right = mid;
        }
    }

    None
}

fn main() {
    let numbers = [2, 5, 8, 12, 16, 23];
    println!("{:?}", binary_search(&numbers, 12));
}\n\`\`\``
  },
  {
    id: "rust_mock_code_19",
    round: 11,
    roundTitle: "Round 11 — Practical Coding & Idiomatic Rust Implementations",
    category: "Technical",
    difficulty: "Intermediate",
    question: "Implement a Queue: Create a queue that supports adding elements and removing the oldest element.",
    expectedKeypoints: [
      "Use VecDeque.",
      "Expected Output: Removed: Some(10) Queue: [20, 30]",
      "`VecDeque` is a double-ended ring buffer queue that provides O(1) push and pop on both ends."
    ],
    modelAnswer: `\`\`\`rust\nuse std::collections::VecDeque;

fn main() {
    let mut queue = VecDeque::new();

    queue.push_back(10);
    queue.push_back(20);
    queue.push_back(30);

    println!("Removed: {:?}", queue.pop_front());
    println!("Queue: {:?}", queue);
}\n\`\`\``
  },
  {
    id: "rust_mock_code_20",
    round: 11,
    roundTitle: "Round 11 — Practical Coding & Idiomatic Rust Implementations",
    category: "Technical",
    difficulty: "Intermediate",
    question: "Group Words by Their Length: Group words according to their character count.",
    expectedKeypoints: [
      "Use a HashMap<usize, Vec<&str>>.",
      "Expected Output: {3: [\"cat\", \"dog\"], 4: [\"book\"], 5: [\"apple\"], 6: [\"banana\"]}",
      "`groups.entry(key).or_default()` cleanly initializes an empty `Vec` if the key does not yet exist."
    ],
    modelAnswer: `\`\`\`rust\nuse std::collections::HashMap;

fn main() {
    let words = ["cat", "apple", "dog", "banana", "book"];
    let mut groups: HashMap<usize, Vec<&str>> = HashMap::new();

    for word in words {
        groups.entry(word.len()).or_default().push(word);
    }

    println!("{:?}", groups);
}\n\`\`\``
  },
  {
    id: "rust_mock_code_21",
    round: 11,
    roundTitle: "Round 11 — Practical Coding & Idiomatic Rust Implementations",
    category: "Technical",
    difficulty: "Advanced",
    question: "Implement a Custom Iterator: Create an iterator that produces numbers from zero up to a specified limit.",
    expectedKeypoints: [
      "Implement the Iterator trait and its next() method.",
      "Expected Output: 0 1 2 3 4 ",
      "Implementing Rust's `Iterator` trait requires defining the associated `Item` type and the `next(&mut self)` method."
    ],
    modelAnswer: `\`\`\`rust\nstruct Counter {
    current: u32,
    limit: u32,
}

impl Iterator for Counter {
    type Item = u32;

    fn next(&mut self) -> Option<Self::Item> {
        if self.current < self.limit {
            let value = self.current;
            self.current += 1;
            Some(value)
        } else {
            None
        }
    }
}

fn main() {
    for number in (Counter { current: 0, limit: 5 }) {
        print!("{} ", number);
    }
}\n\`\`\``
  },
  {
    id: "rust_mock_code_22",
    round: 11,
    roundTitle: "Round 11 — Practical Coding & Idiomatic Rust Implementations",
    category: "Technical",
    difficulty: "Advanced",
    question: "Create a Generic Pair Struct: Create a reusable structure that stores two values of potentially different types.",
    expectedKeypoints: [
      "Define two generic parameters, T and U.",
      "Expected Output: Score: 95",
      "Generics `Pair<T, U>` allow zero-cost abstractions with monomorphization at compile time."
    ],
    modelAnswer: `\`\`\`rust\nstruct Pair<T, U> {
    first: T,
    second: U,
}

fn main() {
    let pair = Pair {
        first: String::from("Score"),
        second: 95,
    };

    println!("{}: {}", pair.first, pair.second);
}\n\`\`\``
  },
  {
    id: "rust_mock_code_23",
    round: 11,
    roundTitle: "Round 11 — Practical Coding & Idiomatic Rust Implementations",
    category: "Technical",
    difficulty: "Advanced",
    question: "Use an Enum for Payment Methods: Represent payment types such as cash, card, and UPI using an enum.",
    expectedKeypoints: [
      "Use match to handle each variant.",
      "Expected Output: UPI payment: student@upi",
      "Rust enums can hold data within variants, and pattern matching with `match` enforces exhaustive checking."
    ],
    modelAnswer: `\`\`\`rust\nenum Payment {
    Cash,
    Card(String),
    Upi(String),
}

fn describe(payment: Payment) {
    match payment {
        Payment::Cash => println!("Cash payment"),
        Payment::Card(last_four) => {
            println!("Card ending in {}", last_four);
        }
        Payment::Upi(id) => println!("UPI payment: {}", id),
    }
}

fn main() {
    describe(Payment::Upi(String::from("student@upi")));
}\n\`\`\``
  },
  {
    id: "rust_mock_code_24",
    round: 11,
    roundTitle: "Round 11 — Practical Coding & Idiomatic Rust Implementations",
    category: "Technical",
    difficulty: "Advanced",
    question: "Build a Library Book Manager: Store books, add new books, and search for a book by title.",
    expectedKeypoints: [
      "Create a Book struct and use a vector.",
      "Expected Output: Found: Learning Rust by Ravi",
      "`books.iter().find(...)` searches linearly and yields an `Option<&Book>` reference without taking ownership."
    ],
    modelAnswer: `\`\`\`rust\nstruct Book {
    title: String,
    author: String,
}

fn main() {
    let mut books = vec![
        Book {
            title: String::from("Rust Basics"),
            author: String::from("Anu"),
        }
    ];

    books.push(Book {
        title: String::from("Learning Rust"),
        author: String::from("Ravi"),
    });

    let search = "Learning Rust";

    match books.iter().find(|book| book.title == search) {
        Some(book) => println!("Found: {} by {}", book.title, book.author),
        None => println!("Book not found"),
    }
}\n\`\`\``
  },
  {
    id: "rust_mock_code_25",
    round: 11,
    roundTitle: "Round 11 — Practical Coding & Idiomatic Rust Implementations",
    category: "Technical",
    difficulty: "Advanced",
    question: "Implement a Custom Error Type: Create a function that validates an age and returns a custom error if the age is invalid.",
    expectedKeypoints: [
      "Define an enum and implement std::fmt::Display.",
      "Expected Output: Age must be at least 18",
      "Implementing `fmt::Display` allows custom error types to be printed cleanly using the `{}` format specifier."
    ],
    modelAnswer: `\`\`\`rust\nuse std::fmt;

#[derive(Debug)]
enum AgeError {
    TooYoung,
    InvalidAge,
}

impl fmt::Display for AgeError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            AgeError::TooYoung => write!(f, "Age must be at least 18"),
            AgeError::InvalidAge => write!(f, "Age cannot be negative"),
        }
    }
}

fn validate_age(age: i32) -> Result<(), AgeError> {
    if age < 0 {
        Err(AgeError::InvalidAge)
    } else if age < 18 {
        Err(AgeError::TooYoung)
    } else {
        Ok(())
    }
}

fn main() {
    match validate_age(16) {
        Ok(()) => println!("Eligible"),
        Err(error) => println!("{}", error),
    }
}\n\`\`\``
  },
  {
    id: "rust_mock_code_26",
    round: 11,
    roundTitle: "Round 11 — Practical Coding & Idiomatic Rust Implementations",
    category: "Technical",
    difficulty: "Advanced",
    question: "Implement a Thread-Safe Counter: Let several threads update the same counter safely.",
    expectedKeypoints: [
      "Use Arc<Mutex<i32>>.",
      "Expected Output: Final counter: 10",
      "`Arc` (Atomically Reference Counted) shares ownership across threads, while `Mutex` guarantees mutual exclusion."
    ],
    modelAnswer: `\`\`\`rust\nuse std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let counter = Arc::new(Mutex::new(0));
    let mut handles = vec![];

    for _ in 0..10 {
        let shared = Arc::clone(&counter);

        handles.push(thread::spawn(move || {
            *shared.lock().unwrap() += 1;
        }));
    }

    for handle in handles {
        handle.join().unwrap();
    }

    println!("Final counter: {}", *counter.lock().unwrap());
}\n\`\`\``
  },
  {
    id: "rust_mock_code_27",
    round: 11,
    roundTitle: "Round 11 — Practical Coding & Idiomatic Rust Implementations",
    category: "Technical",
    difficulty: "Advanced",
    question: "Process Numbers in Parallel: Split a collection into chunks, calculate each chunk's sum in a separate thread, and combine the results.",
    expectedKeypoints: [
      "Use thread::spawn() and join each thread.",
      "Expected Output: Total sum: 5050",
      "Splitting work across worker threads and joining results demonstrates divide-and-conquer parallel computing in Rust."
    ],
    modelAnswer: `\`\`\`rust\nuse std::thread;

fn main() {
    let numbers: Vec<i32> = (1..=100).collect();

    let handles: Vec<_> = numbers
        .chunks(25)
        .map(|chunk| {
            let data = chunk.to_vec();
            thread::spawn(move || data.iter().sum::<i32>())
        })
        .collect();

    let total: i32 = handles
        .into_iter()
        .map(|handle| handle.join().unwrap())
        .sum();

    println!("Total sum: {}", total);
}\n\`\`\``
  },
  {
    id: "rust_mock_code_28",
    round: 11,
    roundTitle: "Round 11 — Practical Coding & Idiomatic Rust Implementations",
    category: "Technical",
    difficulty: "Advanced",
    question: "Serialize a Struct to JSON: Convert a Rust struct into JSON and print the result. Add dependencies to Cargo.toml: serde = { version = \"1\", features = [\"derive\"] } serde_json = \"1\"",
    expectedKeypoints: [
      "Use the serde and serde_json crates with #[derive(Serialize)].",
      "Expected Output: {\"name\":\"Kavya\",\"marks\":92}",
      "Serde uses procedural macros to generate zero-cost serialization code without runtime reflection."
    ],
    modelAnswer: `\`\`\`rust\nuse serde::Serialize;

#[derive(Serialize)]
struct Student {
    name: String,
    marks: u32,
}

fn main() {
    let student = Student {
        name: String::from("Kavya"),
        marks: 92,
    };

    let json = serde_json::to_string(&student).unwrap();
    println!("{}", json);
}\n\`\`\``
  },
  {
    id: "rust_mock_code_29",
    round: 11,
    roundTitle: "Round 11 — Practical Coding & Idiomatic Rust Implementations",
    category: "Technical",
    difficulty: "Advanced",
    question: "Build a Simple HTTP Server: Create a server that responds with a welcome message when a browser visits the root URL. Add dependencies to Cargo.toml: axum = \"0.8\" tokio = { version = \"1\", features = [\"full\"] }",
    expectedKeypoints: [
      "Use the axum web framework and Tokio.",
      "Expected Output: Server running at http://127.0.0.1:3000",
      "Axum is a ergonomic, modular web framework built on top of Tokio and Tower for high-throughput network services."
    ],
    modelAnswer: `\`\`\`rust\nuse axum::{routing::get, Router};

async fn home() -> &'static str {
    "Welcome to my Rust server!"
}

#[tokio::main]
async fn main() {
    let app = Router::new().route("/", get(home));
    let listener = tokio::net::TcpListener::bind("127.0.0.1:3000")
        .await
        .unwrap();

    println!("Server running at http://127.0.0.1:3000");

    axum::serve(listener, app).await.unwrap();
}\n\`\`\``
  },
  {
    id: "rust_mock_code_30",
    round: 11,
    roundTitle: "Round 11 — Practical Coding & Idiomatic Rust Implementations",
    category: "Technical",
    difficulty: "Advanced",
    question: "Build a Mini Expense Tracker: Store expense names and amounts, then calculate the total expense.",
    expectedKeypoints: [
      "Use a struct and iterator methods.",
      "Expected Output: Food: ₹250.00 Travel: ₹100.00 Books: ₹350.00 Total expenses: ₹700.00",
      "`.iter().map(|e| e.amount).sum()` provides a functional and declarative way to accumulate numeric totals."
    ],
    modelAnswer: `\`\`\`rust\nstruct Expense {
    name: String,
    amount: f64,
}

fn main() {
    let expenses = vec![
        Expense { name: String::from("Food"), amount: 250.0 },
        Expense { name: String::from("Travel"), amount: 100.0 },
        Expense { name: String::from("Books"), amount: 350.0 },
    ];

    for expense in &expenses {
        println!("{}: ₹{:.2}", expense.name, expense.amount);
    }

    let total: f64 = expenses.iter().map(|e| e.amount).sum();
    println!("Total expenses: ₹{:.2}", total);
}\n\`\`\``
  }
];
