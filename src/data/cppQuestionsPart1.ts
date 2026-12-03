import { CppInterviewQuestion } from './cppInterviewQuestions';

export const CPP_QUESTIONS_PART_1: CppInterviewQuestion[] = [
  // ==========================================
  // ROUND 1: HR & Behavioral Questions (14 Questions)
  // ==========================================
  {
    id: 'cpp-hr-1',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Easy',
    question: 'Tell me about yourself.',
    expectedKeypoints: [
      'Elevator pitch covering educational background, core technical focus in C++, systems, or software development.',
      'Key projects built, competitive programming or real-world systems experience.',
      'Enthusiasm for high-performance software engineering, low-latency, and software architecture.',
    ],
    modelAnswer:
      "Hello, I am a passionate software engineer with a strong foundation in computer science and C++ systems programming. During my degree and personal engineering projects, I focused heavily on data structures, algorithms, object-oriented design, and memory management. I have developed projects involving multi-threaded network servers, game loops, and data processing engines where deterministic performance and low memory footprints were critical. I love diving into how code executes at the machine level, writing clean modern C++, and I am eager to contribute to high-impact systems here.",
  },
  {
    id: 'cpp-hr-2',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Easy',
    question: 'Walk me through your resume.',
    expectedKeypoints: [
      'Chronological journey: education, key technical achievements, internships/projects, and current skill set.',
      'Highlight concrete outcomes, technologies used (C++17/20, STL, CMake, Git), and problem-solving impact.',
    ],
    modelAnswer:
      "Starting with my academic background in Computer Science, I built strong fundamentals in operating systems, computer architecture, and algorithms. In my projects, I prioritized C++ because of its balance between high-level abstractions and bare-metal control. I designed a custom memory pool allocator and a real-time analytics pipeline using C++ STL and POSIX threads. Alongside academic coursework, I solved over 400 algorithmic problems in C++ to master performance optimization. My resume reflects a progression toward low-latency, robust, and maintainable software engineering.",
  },
  {
    id: 'cpp-hr-3',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Easy',
    question: 'What are your strengths?',
    expectedKeypoints: [
      'Analytical problem solving and deep understanding of memory, pointers, and CPU cache efficiency.',
      'Clean code discipline (RAII, modern C++ guidelines, const correctness).',
      'Continuous learner eager to master modern C++ standards (C++17, C++20) and system design.',
    ],
    modelAnswer:
      "My key technical strength is an innate curiosity about what happens under the hood—understanding memory layouts, cache locality, and how compilers optimize code. In terms of engineering discipline, I strictly adhere to modern C++ idioms like RAII, smart pointers, and const correctness to eliminate memory leaks and dangling references. Interpersonally, I communicate complex technical tradeoffs clearly and love collaborating with cross-functional teams to resolve thorny production bugs.",
  },
  {
    id: 'cpp-hr-4',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Easy',
    question: 'What is your weakness?',
    expectedKeypoints: [
      'Honest, self-aware weakness that does not undermine core competence.',
      'Concrete remediation steps already being actively practiced (e.g., balancing premature micro-optimization with shipping velocity).',
    ],
    modelAnswer:
      "Early on, I had a tendency toward premature optimization—spending excessive time profiling and micro-optimizing code paths before verifying whether they were on the critical execution path. To overcome this, I adopted a strict benchmark-driven approach: I now write clean, idiomatic code first, measure bottlenecks using profilers like Valgrind or perf, and only optimize where empirical data warrants it. This has substantially boosted my development velocity without sacrificing runtime performance.",
  },
  {
    id: 'cpp-hr-5',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Easy',
    question: 'Why did you choose this career?',
    expectedKeypoints: [
      'Genuine passion for problem-solving, computing systems, and creating tangible value through software.',
      'Fascination with building high-performance, deterministic systems that impact millions.',
    ],
    modelAnswer:
      "I chose software engineering because I find the blend of creative problem-solving and mathematical precision deeply rewarding. Building systems in C++ gives me the rare satisfaction of orchestrating hardware resources directly—controlling memory, threading, and latency while crafting clean abstractions. Seeing a complex algorithm or high-throughput service execute reliably at microsecond scale is what drives my enthusiasm every day.",
  },
  {
    id: 'cpp-hr-6',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Easy',
    question: 'Why are you interested in this role?',
    expectedKeypoints: [
      'Specific alignment with the team’s technical stack (C++, systems, performance engineering, STL).',
      'Opportunity to solve real engineering bottlenecks, scale architectures, and grow as a software engineer.',
    ],
    modelAnswer:
      "This role aligns directly with my core competencies and career aspirations. Your team tackles challenging engineering problems where performance, deterministic execution, and architectural reliability matter immensely. I want to work on a codebase where every allocation, cache miss, and architectural decision is deliberate, and where I can contribute high-quality, testable C++ code alongside experienced engineers.",
  },
  {
    id: 'cpp-hr-7',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Easy',
    question: 'Why do you want to join our company?',
    expectedKeypoints: [
      'Knowledge of company mission, engineering culture, and products.',
      'Excitement to contribute to industry-leading solutions and learn from seasoned architects.',
    ],
    modelAnswer:
      "Your company has an outstanding reputation for engineering excellence, pushing the boundaries of reliability and scale. Whether it is processing high volumes of transactions or delivering responsive real-time applications, the engineering culture values technical rigor, clean design, and continuous innovation. I want to build systems that people depend on every day, surrounded by engineers who hold themselves to the highest coding standards.",
  },
  {
    id: 'cpp-hr-8',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Easy',
    question: 'What do you know about our company?',
    expectedKeypoints: [
      'Understanding of company core products, technical reputation, industry domain, and recent milestones.',
      'Ability to connect company goals with the engineering role.',
    ],
    modelAnswer:
      "I know that your company is an industry leader in delivering scalable enterprise solutions and mission-critical software. You emphasize low-latency infrastructure, high throughput, and rock-solid system reliability. Your engineering blogs and open-source contributions highlight an engineering-first culture that values performance profiling, robust automated testing, and developer ownership.",
  },
  {
    id: 'cpp-hr-9',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Easy',
    question: 'Why should we hire you?',
    expectedKeypoints: [
      'Intersection of strong core C++ foundations, algorithmic problem solving, and modern development practices.',
      'Strong work ethic, fast ramp-up time, and cultural alignment with team velocity and code quality.',
    ],
    modelAnswer:
      "You should hire me because I combine strong conceptual foundations in C++—including memory management, concurrency, OOP, and modern STL idioms—with a relentless drive to deliver clean, production-ready code. I don't just write code that compiles; I write defensive code that prevents memory leaks, data races, and undefined behavior. I ramp up rapidly, take ownership of tasks, and actively collaborate to make the team succeed.",
  },
  {
    id: 'cpp-hr-10',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Easy',
    question: 'Why should we select you over other candidates?',
    expectedKeypoints: [
      'Differentiating qualities: deep systems comprehension, disciplined adherence to modern C++ standards, and proactive grit.',
      'Humility combined with a strong track record of building and debugging complex code.',
    ],
    modelAnswer:
      "While many candidates understand basic C++ syntax, I understand the runtime model: memory layout, virtual method tables (vtables), cache-friendly data structures, and the subtleties of move semantics and smart pointers. Furthermore, I bring a proactive problem-solving mindset—when a segfault or race condition occurs, I methodically isolate the root cause using debuggers and sanitizers. I will deliver dependable, high-performance code from day one.",
  },
  {
    id: 'cpp-hr-11',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Medium',
    question: 'Tell me about your project.',
    expectedKeypoints: [
      'STAR format: Situation, Task, Action, and Result.',
      'Architecture details: C++ standards used, data structures, multithreading, or memory layout decisions.',
      'Quantifiable outcome or benchmark improvements.',
    ],
    modelAnswer:
      "In one of my standout projects, I built a Multi-threaded In-Memory Key-Value Store in C++17. The goal was to achieve sub-millisecond read/write latency with thread safety. I implemented a striped hash table to minimize lock contention across worker threads, utilizing std::shared_mutex to allow concurrent readers while serializing writes. I also designed a custom memory arena allocator to reduce OS heap allocation overhead. In synthetic benchmarks, it handled over 180,000 requests per second with zero memory leaks, verified through AddressSanitizer and Valgrind.",
  },
  {
    id: 'cpp-hr-12',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Medium',
    question: 'What challenges did you face in your project?',
    expectedKeypoints: [
      'Specific technical hurdle (e.g., deadlock, race condition, memory leak, or throughput bottleneck).',
      'Systematic debugging approach (thread sanitizers, GDB, profiling).',
      'Resolution and key lessons learned.',
    ],
    modelAnswer:
      "During stress testing of the multi-threaded key-value store, I encountered an elusive race condition causing occasional iterator invalidation during concurrent re-hashing. Traditional logging wasn't catching it because the I/O altered thread scheduling. I turned to ThreadSanitizer (TSan) and GDB, which pinpointed an unprotected read during bucket reallocation. I resolved it by implementing double-checked locking with read-write locks and granular bucket-level mutexes. This taught me never to guess in concurrency bugs and to always rely on deterministic sanitizers and stress suites.",
  },
  {
    id: 'cpp-hr-13',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Easy',
    question: 'Where do you see yourself in 5 years?',
    expectedKeypoints: [
      'Growth into a Senior Software Engineer / Technical Lead.',
      'Architectural leadership, mentoring junior engineers, and driving system design decisions.',
    ],
    modelAnswer:
      "In five years, I see myself as a Senior Systems Engineer and technical lead who designs resilient, large-scale architectures and guides complex technical decisions. I want to be the go-to engineer for performance optimization, high-availability architecture, and modern C++ best practices. In addition to technical execution, I look forward to mentoring junior developers, conducting insightful code reviews, and contributing to engineering roadmaps.",
  },
  {
    id: 'cpp-hr-14',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Easy',
    question: 'What are your short-term and long-term goals?',
    expectedKeypoints: [
      'Short-term: Quickly onboard, master team codebase, ship production-quality features, and build strong trust.',
      'Long-term: Deepen domain mastery, lead architectural initiatives, and champion engineering excellence.',
    ],
    modelAnswer:
      "My short-term goal is to quickly onboard into the team's codebase, understand the deployment pipeline and coding standards, and start delivering reliable, well-tested C++ features within my first month. My long-term goal is to deepen my mastery of distributed systems and low-latency architecture, take ownership of critical service components, and help shape our engineering standards as a technical leader.",
  },

  // ==========================================
  // ROUND 2: C++ Basics & Fundamentals (22 Questions)
  // ==========================================
  {
    id: 'cpp-basics-1',
    round: 2,
    roundTitle: 'Round 2 — C++ Basics & Fundamentals',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is C++?',
    expectedKeypoints: [
      'Cross-platform, general-purpose, statically typed, compiled programming language developed by Bjarne Stroustrup in 1979 at Bell Labs.',
      'Extension of C (“C with Classes”) offering both high-level abstractions (OOP, templates, generic programming) and low-level hardware control.',
      'Zero-overhead principle: “What you don’t use, you don’t pay for”.',
    ],
    modelAnswer:
      "C++ is a high-performance, general-purpose, compiled programming language developed by Bjarne Stroustrup in 1979 as an extension of C. It supports multiple programming paradigms—procedural, object-oriented, functional, and generic programming. C++ is renowned for its 'zero-overhead principle', giving developers direct access to hardware memory and registers while simultaneously providing rich zero-cost abstractions such as templates, classes, and RAII.",
  },
  {
    id: 'cpp-basics-2',
    round: 2,
    roundTitle: 'Round 2 — C++ Basics & Fundamentals',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Why is C++ called an object-oriented language?',
    expectedKeypoints: [
      'Supports the 4 pillars of OOP: Encapsulation, Abstraction, Inheritance, and Polymorphism.',
      'Uses classes and objects to model real-world entities and bundle state with behavior.',
      'Note: C++ is a multi-paradigm language, not purely OOP like Smalltalk.',
    ],
    modelAnswer:
      "C++ is called an object-oriented language because it natively supports all core OOP concepts: encapsulation (bundling data and methods with access specifiers), data abstraction, inheritance (including single, multiple, and hierarchical), and polymorphism (both compile-time and runtime via virtual functions). However, unlike pure OOP languages, C++ is multi-paradigm—you can write procedural code without classes or generic template code without class hierarchies.",
  },
  {
    id: 'cpp-basics-3',
    round: 2,
    roundTitle: 'Round 2 — C++ Basics & Fundamentals',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What are the features of C++?',
    expectedKeypoints: [
      'Mid-level language combining low-level pointer arithmetic with high-level abstractions.',
      'Speed and efficiency with direct machine compilation.',
      'Rich Standard Template Library (STL), exception handling, and operator overloading.',
      'Extensible memory management (pointers, references, RAII, custom allocators).',
    ],
    modelAnswer:
      "Key features of C++ include:\n1. Multi-paradigm support (Procedural, OOP, Generic/Templates, and Functional).\n2. Exceptional runtime performance with direct compilation to native CPU machine code.\n3. Zero-overhead abstractions and manual/RAII-driven deterministic memory management.\n4. Standard Template Library (STL) offering robust containers, iterators, and algorithms.\n5. Strong static typing with type deduction (auto, decltype).\n6. Portability across almost every operating system and embedded hardware architecture.",
  },
  {
    id: 'cpp-basics-4',
    round: 2,
    roundTitle: 'Round 2 — C++ Basics & Fundamentals',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What are the advantages of C++?',
    expectedKeypoints: [
      'Blazing execution speed and minimal runtime memory overhead (no garbage collection pauses).',
      'Deterministic resource management via RAII and destructors.',
      'Direct hardware interaction, memory mapping, and inline assembly support.',
      'Massive ecosystem, backwards compatibility with C, and active ISO standard evolution (C++11, 14, 17, 20, 23).',
    ],
    modelAnswer:
      "The primary advantages of C++ are:\n- Performance & Low Latency: Compiles directly to native machine code without virtual machine interpretation or non-deterministic garbage collection pauses.\n- Control over Resources: Precise control over heap and stack memory allocation, cache locality, and hardware peripherals.\n- Deterministic Destruction (RAII): Resources (files, sockets, mutexes) are automatically freed as soon as objects leave scope.\n- Rich Ecosystem & Longevity: Immense industry adoption in gaming, operating systems, finance/HFT, embedded systems, and machine learning runtimes (e.g., PyTorch, TensorFlow).",
  },
  {
    id: 'cpp-basics-5',
    round: 2,
    roundTitle: 'Round 2 — C++ Basics & Fundamentals',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Difference between C and C++?',
    expectedKeypoints: [
      'C is procedural only; C++ supports procedural, OOP, and generic programming.',
      'C uses malloc/free; C++ uses type-safe new/delete and RAII/smart pointers.',
      'C lacks function overloading, references, namespaces, templates, and exception handling; C++ supports all of them.',
      'C has 32 keywords; C++ has over 80+ keywords.',
    ],
    modelAnswer:
      "Key differences between C and C++:\n1. Paradigm: C is purely procedural structured programming, whereas C++ is multi-paradigm with classes, objects, and generic templates.\n2. Memory Management: C uses malloc() and free(), which don't invoke constructors/destructors. C++ uses type-safe new and delete along with RAII.\n3. Function Features: C does not support function overloading, operator overloading, or default arguments, while C++ supports all three.\n4. Type Safety & References: C++ introduces reference variables (&), strict type checking, and namespaces to prevent symbol collisions.\n5. Error Handling: C relies on return codes and errno; C++ provides structured try/catch/throw exception handling.",
  },
  {
    id: 'cpp-basics-6',
    round: 2,
    roundTitle: 'Round 2 — C++ Basics & Fundamentals',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Difference between C++ and Java?',
    expectedKeypoints: [
      'Platform Dependency: C++ compiles to native machine code (platform-dependent executable); Java compiles to bytecode run on the JVM.',
      'Memory Management: C++ gives manual/RAII control with destructors; Java uses an automatic Garbage Collector.',
      'Pointers & Multiple Inheritance: C++ has raw pointers, pointer arithmetic, and multiple class inheritance; Java restricts raw pointers and uses interfaces.',
      'Speed: C++ delivers raw bare-metal execution speed without GC latency spikes.',
    ],
    modelAnswer:
      "Major differences between C++ and Java:\n- Compilation & Execution: C++ compiles directly to CPU machine code specific to the OS/architecture. Java compiles to bytecode executed inside the Java Virtual Machine (JVM).\n- Memory Management: C++ relies on RAII, stack allocation, and explicit smart pointers with deterministic destruction. Java uses a managed garbage collector which introduces non-deterministic pauses.\n- Multiple Inheritance: C++ supports multiple class inheritance (using virtual inheritance to resolve the diamond problem); Java only allows single class inheritance and multiple interface implementation.\n- Pointers: C++ has explicit pointer arithmetic and direct memory manipulation; Java abstracts pointers into object references for security and memory safety.",
  },
  {
    id: 'cpp-basics-7',
    round: 2,
    roundTitle: 'Round 2 — C++ Basics & Fundamentals',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is a compiler?',
    expectedKeypoints: [
      'A specialized program that translates high-level source code into low-level machine code or object code.',
      'Phases: Preprocessing -> Lexical Analysis -> Syntax/Semantic Analysis -> Optimization -> Code Generation.',
      'Popular C++ compilers: GCC (g++), Clang (clang++), and MSVC (cl.exe).',
    ],
    modelAnswer:
      "A compiler is a translation program that converts high-level human-readable source code (.cpp files) into low-level machine code (object files/binary executable) that the CPU can execute directly. In C++, popular compilers include GCC (g++), LLVM/Clang, and Microsoft Visual C++ (MSVC). The compiler checks syntax, performs type checking, optimizes machine instructions, and emits object code for the linker.",
  },
  {
    id: 'cpp-basics-8',
    round: 2,
    roundTitle: 'Round 2 — C++ Basics & Fundamentals',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is source code?',
    expectedKeypoints: [
      'Human-readable text written in a programming language (e.g., .cpp, .hpp, .h).',
      'Contains statements, class definitions, algorithms, and logic before translation.',
    ],
    modelAnswer:
      "Source code is the original human-readable code written by a developer using a programming language such as C++. In C++, source code resides in text files typically with extensions like `.cpp`, `.cxx`, `.cc`, and header files with `.h` or `.hpp`. It must be processed by the preprocessor and compiler before the computer's CPU can execute it.",
  },
  {
    id: 'cpp-basics-9',
    round: 2,
    roundTitle: 'Round 2 — C++ Basics & Fundamentals',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is an executable file?',
    expectedKeypoints: [
      'Final binary file produced after compilation and linking containing native machine instructions.',
      'Can be loaded directly into memory and executed by the operating system (e.g., .exe on Windows, ELF binary on Linux/macOS).',
    ],
    modelAnswer:
      "An executable file is the final binary file produced by the linker after combining compiled object files (.o or .obj) and library dependencies. It contains machine-level CPU instructions, initialized data segments, and runtime metadata that the operating system loader can map directly into memory to run as an active process (.exe on Windows, executable ELF binary on Linux).",
  },
  {
    id: 'cpp-basics-10',
    round: 2,
    roundTitle: 'Round 2 — C++ Basics & Fundamentals',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is a header file?',
    expectedKeypoints: [
      'Files (.h or .hpp) containing function declarations, class definitions, macros, and template implementations.',
      'Separates interface from implementation; included via #include.',
      'Guarded against multiple inclusions with #ifndef/#define or #pragma once.',
    ],
    modelAnswer:
      "A header file (commonly ending in `.h` or `.hpp`) is a file containing forward declarations of functions, classes, templates, type aliases, and constants. Header files separate the interface of a component from its implementation (which lives in `.cpp` files), allowing multiple translation units to share definitions. They are protected against duplicate compilation errors using include guards (`#ifndef...#define`) or `#pragma once`.",
  },
  {
    id: 'cpp-basics-11',
    round: 2,
    roundTitle: 'Round 2 — C++ Basics & Fundamentals',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is #include?',
    expectedKeypoints: [
      'Preprocessor directive that copies and pastes the entire contents of the specified file before compilation.',
      'Syntax: `#include <filename>` for standard/system libraries and `#include "filename"` for user-defined local headers.',
    ],
    modelAnswer:
      "The `#include` preprocessor directive instructs the C++ preprocessor to literally paste the entire content of the specified header file into the current source file at that exact line before compilation begins. Angled brackets `#include <iostream>` search standard system library include paths, while double quotes `#include \"my_class.h\"` search the local project directory first before falling back to system paths.",
  },
  {
    id: 'cpp-basics-12',
    round: 2,
    roundTitle: 'Round 2 — C++ Basics & Fundamentals',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is iostream?',
    expectedKeypoints: [
      'Standard C++ header defining objects and classes for stream-based input and output.',
      'Provides cin (standard input), cout (standard output), cerr (unbuffered error), and clog (buffered log).',
    ],
    modelAnswer:
      "`<iostream>` is a standard C++ library header file that defines classes and stream objects for input and output operations. It provides four fundamental stream instances:\n1. `std::cin`: standard input stream (keyboard).\n2. `std::cout`: standard buffered output stream (console).\n3. `std::cerr`: standard unbuffered error stream.\n4. `std::clog`: standard buffered logging stream.",
  },
  {
    id: 'cpp-basics-13',
    round: 2,
    roundTitle: 'Round 2 — C++ Basics & Fundamentals',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is using namespace std?',
    expectedKeypoints: [
      'Brings all symbols from the standard namespace (std) into the current scope so you can write cout instead of std::cout.',
      'Why it is discouraged in production/headers: pollution of the global namespace and potential symbol name collisions.',
    ],
    modelAnswer:
      "`using namespace std;` is a directive that imports all identifiers defined inside the `std` (standard) namespace directly into the current scope, allowing developers to write `cout`, `cin`, and `vector` instead of `std::cout`, `std::cin`, and `std::vector`. While common in competitive programming or small demo scripts, it is strongly discouraged in header files or large production projects because it causes namespace pollution and creates ambiguity if a custom function shares a name with a standard library symbol.",
  },
  {
    id: 'cpp-basics-14',
    round: 2,
    roundTitle: 'Round 2 — C++ Basics & Fundamentals',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is std?',
    expectedKeypoints: [
      'The abbreviation for \"standard\"; it is the primary namespace encompassing the entire C++ Standard Library.',
      'Groups STL containers, algorithms, I/O streams, smart pointers, and utilities under a single scope.',
    ],
    modelAnswer:
      "`std` is the standard namespace in C++. In C++, namespaces are used to group related identifiers to avoid name collisions. Almost all types, functions, templates, and objects provided by the ISO C++ Standard Library—such as `std::string`, `std::vector`, `std::cout`, `std::sort`, and `std::unique_ptr`—are defined within the `std` namespace.",
  },
  {
    id: 'cpp-basics-15',
    round: 2,
    roundTitle: 'Round 2 — C++ Basics & Fundamentals',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is the main() function?',
    expectedKeypoints: [
      'The designated entry point of any standalone C++ program.',
      'Returns an integer exit code to the operating system (0 indicating successful execution).',
      'Signatures: `int main()` or `int main(int argc, char* argv[])` for command-line arguments.',
    ],
    modelAnswer:
      "`main()` is the mandatory entry point of any executable C++ application. When the operating system launches the binary, program execution begins inside `main()`. It must return an integer (`int`). Returning `0` (or `EXIT_SUCCESS`) signifies that the program terminated successfully without errors, while non-zero values communicate error codes to the operating system shell. It can accept parameters `int argc, char* argv[]` to parse command-line arguments.",
  },
  {
    id: 'cpp-basics-16',
    round: 2,
    roundTitle: 'Round 2 — C++ Basics & Fundamentals',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What are comments in C++?',
    expectedKeypoints: [
      'Non-executable human-readable annotations ignored by the compiler.',
      'Single-line comments start with `//`.',
      'Multi-line comments are enclosed within `/* ... */`.',
    ],
    modelAnswer:
      "Comments in C++ are text annotations used to document code, explain complex logic, or temporarily disable statements. They are completely stripped out during the preprocessor/compiler phase and do not generate any machine code. C++ supports:\n1. Single-line comments: `// this is a single line comment`\n2. Multi-line block comments: `/* this is a multi-line comment */`",
  },
  {
    id: 'cpp-basics-17',
    round: 2,
    roundTitle: 'Round 2 — C++ Basics & Fundamentals',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What are tokens in C++?',
    expectedKeypoints: [
      'The smallest individual meaningful units of a C++ source code recognized by the compiler during lexical analysis.',
      'Types of tokens: Keywords, Identifiers, Constants/Literals, Strings, Special Symbols, and Operators.',
    ],
    modelAnswer:
      "A token is the smallest lexical element in a C++ program recognized by the compiler during the lexical analysis phase. The compiler breaks source code into tokens. In C++, tokens are categorized into six groups:\n1. Keywords (`int`, `class`, `return`)\n2. Identifiers (`myVar`, `calculateSum`)\n3. Constants / Literals (`42`, `3.1415`, `'A'`)\n4. String Literals (`\"Hello, World!\"`)\n5. Operators (`+`, `-`, `*`, `->`, `::`)\n6. Punctuators / Special Symbols (`;`, `{`, `}`, `(`, `)`)",
  },
  {
    id: 'cpp-basics-18',
    round: 2,
    roundTitle: 'Round 2 — C++ Basics & Fundamentals',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What are keywords?',
    expectedKeypoints: [
      'Reserved predefined words with fixed meaning and syntax defined by the C++ language specification.',
      'Cannot be used as identifiers (variable names, function names, class names).',
      'Examples: `int`, `return`, `virtual`, `const`, `constexpr`, `class`, `public`, `template`.',
    ],
    modelAnswer:
      "Keywords are reserved words predefined in the C++ language grammar that possess a specific, immutable semantic meaning to the compiler. Because they are reserved, they cannot be used as names for variables, functions, or classes. Modern C++ has nearly 90 keywords, including `int`, `double`, `bool`, `class`, `struct`, `virtual`, `override`, `constexpr`, `const`, `nullptr`, and `template`.",
  },
  {
    id: 'cpp-basics-19',
    round: 2,
    roundTitle: 'Round 2 — C++ Basics & Fundamentals',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What are identifiers?',
    expectedKeypoints: [
      'User-defined names assigned to variables, functions, arrays, classes, structures, and namespaces.',
      'Rules: Must begin with a letter or underscore (`_`), cannot start with a digit, case-sensitive, and cannot match reserved keywords.',
    ],
    modelAnswer:
      "An identifier is a user-defined name given to program elements such as variables, functions, classes, structs, unions, or namespaces. In C++, identifier rules stipulate:\n1. Must begin with an alphabetical character (A-Z, a-z) or an underscore (`_`).\n2. Subsequent characters may include letters, digits (0-9), or underscores.\n3. Identifiers are case-sensitive (`myValue` is distinct from `myvalue`).\n4. Keywords cannot be used as identifiers.",
  },
  {
    id: 'cpp-basics-20',
    round: 2,
    roundTitle: 'Round 2 — C++ Basics & Fundamentals',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What are variables?',
    expectedKeypoints: [
      'Named storage locations in memory holding data that can change during execution.',
      'Must have an explicit or deduced data type, defining size, layout, and operations allowed.',
    ],
    modelAnswer:
      "A variable is a named memory location reserved in RAM that stores a value which can be inspected or modified during program execution. Each variable has a type that tells the compiler how many bytes to allocate and how to interpret the binary bits stored within (e.g., `int counter = 0;`). Variables have scope (local, global, namespace) and storage duration (automatic/stack, static, dynamic/heap).",
  },
  {
    id: 'cpp-basics-21',
    round: 2,
    roundTitle: 'Round 2 — C++ Basics & Fundamentals',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What are constants?',
    expectedKeypoints: [
      'Fixed values or read-only variables that cannot be altered after initialization.',
      'Created using `const` keyword or compile-time evaluation using `constexpr` (C++11/14/20).',
      "Distinction between literal constants (e.g. `100`, `'c'`) and typed named constants (`const int MAX = 100;`).",
    ],
    modelAnswer:
      "Constants are values or variables whose data cannot be altered after initialization. In C++, constants can be defined using:\n1. Literal constants: Raw values in code like `10`, `3.14f`, or `\"text\"`.\n2. `const` variables: Read-only variables whose value is set at runtime or compile-time (e.g., `const int MAX_USERS = 100;`).\n3. `constexpr` / `consteval`: Guarantees compile-time evaluation and constant folding in modern C++ (e.g., `constexpr double PI = 3.14159265;`).",
  },
  {
    id: 'cpp-basics-22',
    round: 2,
    roundTitle: 'Round 2 — C++ Basics & Fundamentals',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What are data types in C++?',
    expectedKeypoints: [
      'Primitive / Built-in types: `int`, `char`, `float`, `double`, `bool`, `void`, `wchar_t`.',
      'Derived types: Arrays, Pointers, References, Functions.',
      'User-Defined types: `class`, `struct`, `union`, `enum`, `typedef`/`using`.',
      'Modifiers: `signed`, `unsigned`, `short`, `long`.',
    ],
    modelAnswer:
      "Data types in C++ define the type of data a variable can store and how much memory it occupies. They are broadly divided into three categories:\n1. Primitive / Fundamental Types: `bool` (1 byte), `char` (1 byte), `int` (usually 4 bytes), `float` (4 bytes), `double` (8 bytes), and `void` (valueless).\n2. Derived Types: Built upon fundamental types—including Pointers (`int*`), References (`int&`), Arrays (`int[]`), and Functions.\n3. User-Defined Types: Custom abstractions created by the developer—`class`, `struct`, `union`, `enum`, and `enum class`.",
  },
];
