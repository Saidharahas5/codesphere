import { CInterviewQuestion } from './cInterviewQuestions';

export const C_QUESTIONS_PART_1: CInterviewQuestion[] = [
  // ==========================================
  // ROUND 1: HR & Behavioral Questions (10 Questions)
  // ==========================================
  {
    id: 'c-hr-1',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Easy',
    question: 'Tell me about yourself.',
    expectedKeypoints: [
      'Present-Past-Future structure: education, core technical skill set (C/C++, systems, algorithms), and projects.',
      'Highlight passion for low-level systems programming, problem-solving, and efficient memory management.',
      'Connect relevant experience to why you are excited about this engineering role.',
    ],
    modelAnswer:
      'I am a software engineer with a strong foundation in low-level programming, data structures, and computer architecture. I have focused heavily on C programming, understanding memory management, pointers, and optimizing algorithms for performance. In my recent projects, I developed system utilities and algorithm implementations where resource constraints and execution speed were critical. I am excited to apply my problem-solving abilities and disciplined coding practices to your team’s engineering challenges.',
  },
  {
    id: 'c-hr-2',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Easy',
    question: 'Introduce yourself.',
    expectedKeypoints: [
      'Concise professional summary: academic credentials, technical expertise, and personal drive.',
      'Mention practical experience with C, debugging with GDB, and building performant modules.',
      'Show communication skills and enthusiasm for building reliable software.',
    ],
    modelAnswer:
      'Hello, thank you for having me today. I hold a background in Computer Science where I specialized in systems-level engineering and core computational theory. I have hands-on experience building multi-module applications in C, debugging memory vulnerabilities with Valgrind and GDB, and writing clean, portable code. Outside of writing code, I enjoy exploring operating systems internals and contributing to open-source algorithmic tools.',
  },
  {
    id: 'c-hr-3',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Easy',
    question: 'Walk me through your resume.',
    expectedKeypoints: [
      'Chronological progression through education, key milestones, and notable projects.',
      'Emphasize tangible accomplishments, problem solving, and low-level development.',
      'Explain how each step prepared you for this role.',
    ],
    modelAnswer:
      'Starting with my academic coursework, I immersed myself in Data Structures, Operating Systems, and Compiler Design. In my projects, I implemented custom memory allocators and embedded protocol parsers in C, which taught me the importance of pointer arithmetic, cache locality, and edge-case handling. I subsequently honed my team collaboration and Git version control practices, leading to the current stage where I am ready to contribute robust, production-quality code to your software stack.',
  },
  {
    id: 'c-hr-4',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Easy',
    question: 'What are your strengths?',
    expectedKeypoints: [
      'Analytical problem solving and attention to low-level implementation details (pointer safety, boundary checks).',
      'Disciplined debugging approach (GDB, Valgrind, sanitizers).',
      'Persistence, eagerness to learn, and strong work ethic.',
    ],
    modelAnswer:
      'My primary technical strength is my rigorous attention to detail when writing and analyzing code. Working in C forces you to understand every byte of memory allocated, every buffer boundary, and every pointer dereference. My non-technical strength is relentless troubleshooting: when confronted with complex bugs like race conditions or memory leaks, I systematically isolate variables using debuggers rather than guessing.',
  },
  {
    id: 'c-hr-5',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Medium',
    question: 'What are your weaknesses?',
    expectedKeypoints: [
      'Genuine professional weakness with active mitigation steps.',
      'Avoid cliché answers like "I work too hard".',
      'Show self-awareness and measurable progress.',
    ],
    modelAnswer:
      'In the past, I sometimes spent excessive time fine-tuning low-level micro-optimizations before verifying whether that segment was actually a performance bottleneck. I learned to adopt profiling tools first (like gprof and perf) to identify true hot paths before optimizing. This ensures I prioritize shipping high-value features on schedule while maintaining clean, maintainable architecture.',
  },
  {
    id: 'c-hr-6',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Easy',
    question: 'Why should we hire you?',
    expectedKeypoints: [
      'Overlap between candidate strengths and company requirements.',
      'Strong fundamentals in C, memory management, algorithms, and debugging.',
      'Readiness to ramp up quickly, be accountable, and deliver high-reliability code.',
    ],
    modelAnswer:
      'You should hire me because I combine solid computer science fundamentals with practical hands-on proficiency in C programming. I understand how high-level logic maps to assembly and system memory, which enables me to write fast, secure, and resource-conscious applications. Furthermore, I bring curiosity, adaptability, and a proactive mindset to collaborate smoothly with your senior engineers.',
  },
  {
    id: 'c-hr-7',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Easy',
    question: 'Why do you want to join our company?',
    expectedKeypoints: [
      'Specific knowledge of the company’s engineering domain and mission.',
      'Desire to solve impactful technical problems at scale with talented peers.',
      'Cultural and career alignment.',
    ],
    modelAnswer:
      'I have closely followed your organization’s engineering accomplishments and reputation for high-reliability software. Working here gives me the opportunity to tackle challenging low-level engineering problems at scale alongside seasoned mentors. The engineering culture of quality, performance, and continuous learning strongly resonates with my personal career trajectory.',
  },
  {
    id: 'c-hr-8',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Easy',
    question: 'What do you know about our company?',
    expectedKeypoints: [
      'Demonstrate company research: core products, tech stack, industry position, recent milestones.',
      'Explain what excites you about the company’s trajectory.',
    ],
    modelAnswer:
      'I know that your company is an industry leader in building mission-critical software solutions with a focus on speed, reliability, and security. Your team prioritizes strong engineering standards, rigorous code reviews, and low-latency systems. That dedication to engineering excellence is precisely the environment where I want to build my career.',
  },
  {
    id: 'c-hr-9',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Easy',
    question: 'What are your short-term and long-term goals?',
    expectedKeypoints: [
      'Short-term: Master codebase, deliver reliable contributions, understand deployment and tooling.',
      'Long-term: Grow into a system architect or tech lead, mentoring juniors and architecting scalable components.',
    ],
    modelAnswer:
      'In the short term (first 1–2 years), my goal is to deeply master your codebase, deliver zero-defect features, and become a reliable team contributor who can troubleshoot complex production issues. In the long term (3–5 years), I aim to take technical ownership of key subsystems, guide architectural decisions, and mentor junior engineers.',
  },
  {
    id: 'c-hr-10',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Easy',
    question: 'Where do you see yourself in 5 years?',
    expectedKeypoints: [
      'Demonstrate loyalty, ambition, continuous learning, and leadership potential.',
      'Focus on technical depth and expanding team impact.',
    ],
    modelAnswer:
      'In five years, I see myself as a Senior Systems Engineer with deep domain expertise in our core infrastructure. I want to be someone the team relies on for architecting mission-critical, high-performance modules and conducting thorough code reviews. I also hope to contribute to tech leadership by onboarding and mentoring new team members.',
  },

  // ==========================================
  // ROUND 2: C Basics & Program Structure (18 Questions)
  // ==========================================
  {
    id: 'c-basic-1',
    round: 2,
    roundTitle: 'Round 2 — C Basics & Program Structure ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is C?',
    expectedKeypoints: [
      'General-purpose, procedural, middle-level programming language.',
      'Developed by Dennis Ritchie in 1972 at Bell Labs.',
      'Direct memory access via pointers, minimal runtime overhead, highly portable.',
    ],
    modelAnswer:
      'C is a general-purpose, procedural programming language developed in 1972 by Dennis Ritchie at Bell Laboratories. It provides structured programming with lexical variable scope and recursion, along with low-level access to memory through pointers. C is considered the mother of modern languages, as languages like C++, Java, and C# borrow syntax directly from it.',
  },
  {
    id: 'c-basic-2',
    round: 2,
    roundTitle: 'Round 2 — C Basics & Program Structure ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Who developed C and why?',
    expectedKeypoints: [
      'Dennis Ritchie at AT&T Bell Laboratories in 1972.',
      'Developed to rewrite the UNIX operating system.',
      'Evolution from B and BCPL languages to combine hardware efficiency with portability.',
    ],
    modelAnswer:
      'C was developed by Dennis Ritchie at AT&T Bell Laboratories in 1972. It was created specifically to re-implement the UNIX operating system, replacing assembly language. C evolved from the B language (by Ken Thompson), which in turn descended from BCPL. The goal was to provide high efficiency close to assembly while maintaining cross-hardware portability.',
  },
  {
    id: 'c-basic-3',
    round: 2,
    roundTitle: 'Round 2 — C Basics & Program Structure ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Why is C called a procedural programming language?',
    expectedKeypoints: [
      'Code is structured around procedures, routines, or functions.',
      'Execution follows a top-to-bottom step-by-step sequence of instructions.',
      'Focuses on functions and actions over data encapsulation or objects.',
    ],
    modelAnswer:
      'C is called a procedural programming language because programs are organized into procedures (functions or subroutines). Execution follows a step-by-step sequence where a program specifies what actions to perform in order. Unlike Object-Oriented languages that bundle state and behavior inside objects, C focuses on the sequence of functions operating on data.',
  },
  {
    id: 'c-basic-4',
    round: 2,
    roundTitle: 'Round 2 — C Basics & Program Structure ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What are the main features of C?',
    expectedKeypoints: [
      'Simplicity and compact standard library.',
      'Speed and execution efficiency.',
      'Direct memory manipulation via pointers.',
      'Portability across different CPU architectures.',
      'Structured programming and modular design with functions.',
    ],
    modelAnswer:
      'Key features of C include:\n1. **Speed & Efficiency**: Compiles directly to machine code with minimal runtime overhead.\n2. **Low-Level Memory Access**: Uses pointers and dynamic memory management.\n3. **Portability**: Code can run on different platforms with minor recompilation.\n4. **Modularity**: Functions and separate compilation units promote clean code organization.\n5. **Extensibility**: Easily interfaces with assembly and high-level languages.',
  },
  {
    id: 'c-basic-5',
    round: 2,
    roundTitle: 'Round 2 — C Basics & Program Structure ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What are the advantages of C?',
    expectedKeypoints: [
      'Blazing execution speed close to assembly.',
      'Fine-grained memory control.',
      'Universal hardware and OS support.',
      'Foundation for OS development (Linux, Windows, macOS kernels).',
    ],
    modelAnswer:
      'The advantages of C include exceptional execution speed, minimal memory footprint, direct access to hardware registers and memory addresses, and unparalleled cross-platform compiler availability. C serves as the foundation for modern operating systems, embedded microcontrollers, and graphics engines.',
  },
  {
    id: 'c-basic-6',
    round: 2,
    roundTitle: 'Round 2 — C Basics & Program Structure ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What are the limitations of C?',
    expectedKeypoints: [
      'No built-in Object-Oriented features (no classes, inheritance, polymorphism).',
      'No automated garbage collection (manual malloc/free leads to leaks & dangling pointers).',
      'Lack of exception handling (must check return values manually).',
      'No runtime array bounds checking (leads to buffer overflow vulnerabilities).',
      'No namespace support (risk of symbol collisions in large codebases).',
    ],
    modelAnswer:
      'Limitations of C include:\n1. **No OOP**: Does not natively support encapsulation, inheritance, or polymorphism.\n2. **Manual Memory Management**: Prone to memory leaks, double frees, and buffer overflows.\n3. **No Exception Handling**: Error propagation relies on return codes and `errno`.\n4. **No Bounds Checking**: Arrays do not check boundaries, making code vulnerable to memory corruption.\n5. **No Namespaces**: Global symbols can easily collide in large projects.',
  },
  {
    id: 'c-basic-7',
    round: 2,
    roundTitle: 'Round 2 — C Basics & Program Structure ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Why is C called a middle-level language?',
    expectedKeypoints: [
      'Bridges high-level readability with low-level hardware control.',
      'Supports high-level constructs: data types, functions, control flow.',
      'Supports low-level features: pointer arithmetic, bitwise operations, memory addresses, inline assembly.',
    ],
    modelAnswer:
      'C is called a middle-level language because it combines the user-friendly constructs of high-level languages (such as data types, functions, loops, and structured syntax) with the power of low-level languages (like direct memory addressing, pointer arithmetic, bit manipulation, and inline assembly).',
  },
  {
    id: 'c-basic-8',
    round: 2,
    roundTitle: 'Round 2 — C Basics & Program Structure ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is source code vs machine code vs bytecode?',
    expectedKeypoints: [
      'Source code: Human-readable high-level code written by programmers (.c files).',
      'Machine code: Binary instructions (0s and 1s) executed directly by the CPU.',
      'Bytecode: Intermediate instruction set for a virtual machine (e.g. JVM, Python bytecode), not directly used in standard C.',
    ],
    modelAnswer:
      'Source code is the human-readable text written in C that programmers write and maintain. Machine code consists of raw binary instructions (opcodes and operands in 0s and 1s) directly understood and executed by CPU hardware. Bytecode is an intermediate representation executed by a software virtual machine (like Java bytecode on JVM); C compiles directly to native machine code without bytecode.',
  },
  {
    id: 'c-basic-9',
    round: 2,
    roundTitle: 'Round 2 — C Basics & Program Structure ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is a compiler, a linker, and an interpreter? Compare compiler vs interpreter.',
    expectedKeypoints: [
      'Compiler: Translates entire source code into object code all at once before execution.',
      'Linker: Combines object files and libraries into a single final executable.',
      'Interpreter: Translates and executes source code line-by-line at runtime.',
      'Compiler yields faster runtime; Interpreter allows rapid prototyping and easier debugging.',
    ],
    modelAnswer:
      'A **compiler** translates the entire C source code into machine/object code at once, detecting syntax errors ahead of time. A **linker** resolves external references and combines object files with standard library archives into an executable binary. An **interpreter** executes source code line by line at runtime without producing an independent binary. C is a compiled language, yielding significantly faster runtime execution than interpreted languages.',
  },
  {
    id: 'c-basic-10',
    round: 2,
    roundTitle: 'Round 2 — C Basics & Program Structure ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Explain the 4 stages of C compilation (Preprocess, Compile, Assemble, Link).',
    expectedKeypoints: [
      '1. Preprocessing (gcc -E): Macro expansion (#define), file inclusion (#include), conditional compilation (#ifdef), comment removal.',
      '2. Compilation (gcc -S): Syntactic & semantic analysis, translation of preprocessed C to assembly language (.s).',
      '3. Assembly (gcc -c): Translates assembly instructions to machine object code (.o / .obj).',
      '4. Linking (gcc): Combines object files with runtime libraries to create the final executable.',
    ],
    modelAnswer:
      'The compilation process in C consists of 4 distinct phases:\n1. **Preprocessing (`gcc -E`)**: Expands macros, replaces `#include` directives with header file contents, strips comments, and produces `.i` file.\n2. **Compilation proper (`gcc -S`)**: Parses syntax, performs optimization, and translates C code into target assembly instructions (`.s`).\n3. **Assembly (`gcc -c`)**: Converts assembly code into relocatable machine instructions/object file (`.o`).\n4. **Linking**: Links unresolved symbols, external functions, and C runtime start-up code (like `crt0.o`) into the final executable binary.',
  },
  {
    id: 'c-basic-11',
    round: 2,
    roundTitle: 'Round 2 — C Basics & Program Structure ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is the standard structure of a C program?',
    expectedKeypoints: [
      'Documentation section (comments).',
      'Link / Preprocessor section (#include).',
      'Definition section (#define macros).',
      'Global declaration section (global variables, function prototypes).',
      'main() function (entry point).',
      'Subprogram / User-defined function definitions.',
    ],
    modelAnswer:
      'The structure of a C program consists of:\n1. **Documentation Section**: Author, date, and description comments.\n2. **Preprocessor Directives**: `#include <stdio.h>`, `#define MAX 100`.\n3. **Global Declarations**: Function prototypes and global variables.\n4. **`main()` Function**: Mandatory starting point returning an exit code (`int main()`).\n5. **Function Definitions**: Implementations of user-defined functions.',
  },
  {
    id: 'c-basic-12',
    round: 2,
    roundTitle: 'Round 2 — C Basics & Program Structure ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is main() and why does a C program start from main()?',
    expectedKeypoints: [
      'Mandatory entry point for program execution in standard hosted environments.',
      'Operating system invokes runtime loader which sets up stack/heap and jumps to main().',
      'Can return exit code: 0 for success, non-zero for error.',
      'Signature: `int main(void)` or `int main(int argc, char *argv[])`.',
    ],
    modelAnswer:
      '`main()` is the standard entry point function of any hosted C program. When an executable is launched, the operating system kernel and C runtime library initialize the stack, heap, and static memory, and then call `main()`. The return value of `main()` (conventionally `0` for success and non-zero for failure) is returned to the operating system as an exit status code.',
  },
  {
    id: 'c-basic-13',
    round: 2,
    roundTitle: 'Round 2 — C Basics & Program Structure ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is a header file and what is #include?',
    expectedKeypoints: [
      'Header file (.h) contains function declarations, macro definitions, and type definitions.',
      '#include is a preprocessor directive that replaces itself with the entire content of the specified file.',
      'Angle brackets `<file.h>` search system standard library paths; double quotes `"file.h"` search current directory first.',
    ],
    modelAnswer:
      'A header file (ending in `.h`) contains function prototypes, constant definitions, structs, and macro definitions. `#include` is a preprocessor directive instructing the preprocessor to paste the entire contents of the header file into the source file before compilation. Angle brackets (`<stdio.h>`) search system include directories, while double quotes (`"myheader.h"`) search the local project directory first.',
  },
  {
    id: 'c-basic-14',
    round: 2,
    roundTitle: 'Round 2 — C Basics & Program Structure ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What are stdio.h and stdlib.h?',
    expectedKeypoints: [
      'stdio.h: Standard Input/Output library (printf, scanf, fopen, fclose, getchar).',
      'stdlib.h: Standard General Utilities library (malloc, calloc, realloc, free, exit, rand, atoi).',
    ],
    modelAnswer:
      '`stdio.h` stands for Standard Input/Output and provides functions and types for console and file I/O operations such as `printf()`, `scanf()`, `fopen()`, `fclose()`, and `fgets()`. `stdlib.h` stands for Standard Library and provides utility functions for dynamic memory allocation (`malloc`, `free`), program termination (`exit`), random numbers (`rand`), and string conversions (`atoi`, `strtol`).',
  },
  {
    id: 'c-basic-15',
    round: 2,
    roundTitle: 'Round 2 — C Basics & Program Structure ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is the difference between declaration and definition in C?',
    expectedKeypoints: [
      'Declaration introduces an identifier name and type to the compiler without allocating storage.',
      'Definition specifies implementation or allocates memory for the identifier.',
      'Variables can be declared multiple times with `extern`, but defined only once.',
      'Functions are declared via prototypes (`int sum(int, int);`) and defined with a body `{ ... }`.',
    ],
    modelAnswer:
      'A **declaration** informs the compiler about the name and type of a variable or function without allocating memory (e.g., `extern int count;` or `int add(int a, int b);`). A **definition** actually allocates memory for a variable (e.g., `int count = 5;`) or provides the executable body for a function (`int add(int a, int b) { return a + b; }`). In C, an entity can be declared multiple times, but defined only once (One Definition Rule).',
  },
  {
    id: 'c-basic-16',
    round: 2,
    roundTitle: 'Round 2 — C Basics & Program Structure ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is the difference between syntax error, runtime error, and logical error?',
    expectedKeypoints: [
      'Syntax error: Violates grammar rules of C; caught at compile time (missing semicolon, mismatched braces).',
      'Runtime error: Occurs during execution; causes crash (division by zero, segmentation fault, out of bounds memory).',
      'Logical error: Program compiles and runs but gives incorrect results (wrong formula, off-by-one loop bug).',
    ],
    modelAnswer:
      '- **Syntax Error**: Violates language grammar rules (e.g., missing semicolon or typo in keyword). The compiler detects it and prevents compilation.\n- **Runtime Error**: The program compiles successfully but crashes during execution due to illegal actions (e.g., dereferencing a NULL pointer, dividing by zero, or stack overflow).\n- **Logical Error**: The program compiles and executes without crashing, but produces incorrect outputs due to flawed programmer logic (e.g., off-by-one loop condition or incorrect math formula).',
  },
  {
    id: 'c-basic-17',
    round: 2,
    roundTitle: 'Round 2 — C Basics & Program Structure ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is the use of printf() and scanf()?',
    expectedKeypoints: [
      'printf(): Formatted output function in stdio.h, prints data to standard output (stdout).',
      'scanf(): Formatted input function in stdio.h, reads formatted input from standard input (stdin).',
      'Use format specifiers like %d, %f, %c, %s, %p.',
      'scanf() requires memory addresses of variables using address-of operator (&) except for strings/arrays.',
    ],
    modelAnswer:
      '`printf()` writes formatted text to the standard output stream (`stdout`). `scanf()` reads formatted input from the standard input stream (`stdin`). Both use format specifiers like `%d` (integers), `%f` (floating points), `%c` (characters), and `%s` (strings). `scanf()` requires pointers/addresses to destination variables (e.g., `scanf("%d", &age);`) so it can directly store input into their memory locations.',
  },
  {
    id: 'c-basic-18',
    round: 2,
    roundTitle: 'Round 2 — C Basics & Program Structure ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What are keywords, identifiers, constants, and comments in C?',
    expectedKeypoints: [
      'Keywords: Reserved words with predefined meaning (32 in C89, e.g., int, return, if, while).',
      'Identifiers: Names chosen by programmers for variables, functions, and arrays.',
      'Constants: Fixed values that cannot be altered during execution (literals or const variables).',
      'Comments: Non-executable notes for readability (/* multi-line */ and // single-line in C99+).',
    ],
    modelAnswer:
      '- **Keywords**: 32 reserved words in standard C89 (such as `int`, `return`, `for`, `void`) that cannot be used as identifier names.\n- **Identifiers**: User-defined names for variables, functions, structs, and arrays; must begin with a letter or underscore.\n- **Constants**: Fixed values that remain immutable during execution, declared via `const` or `#define`.\n- **Comments**: Informational text ignored by the compiler, written as `// single-line` (C99+) or `/* multi-line */`.',
  },
];
