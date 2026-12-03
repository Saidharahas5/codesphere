import { JavaInterviewQuestion } from './javaInterviewQuestions';

export const JAVA_QUESTIONS_PART_1: JavaInterviewQuestion[] = [
  // ==========================================
  // ROUND 1: HR & Personal Introduction (10 Questions)
  // ==========================================
  {
    id: 'java_hr_1',
    round: 1,
    roundTitle: 'Round 1 — HR & Personal Introduction',
    category: 'HR / Behavioral',
    difficulty: 'Easy',
    question: 'Tell me about yourself.',
    expectedKeypoints: [
      'Present role, current studies, or degree specialisation',
      'Core technical competencies in Java, OOP, and backend development',
      'Key academic or production projects built',
      'Career aspiration and alignment with this company',
    ],
    modelAnswer:
      'I am a software developer with a strong foundation in Computer Science and Java backend technologies. Throughout my academic and project work, I have focused on object-oriented software design, relational databases, and RESTful architectures. Recently, I developed full-stack Java applications demonstrating clean modular design and algorithmic efficiency. I am excited to join your team to apply my problem-solving skills to scalable production systems while continuously learning.',
  },
  {
    id: 'java_hr_2',
    round: 1,
    roundTitle: 'Round 1 — HR & Personal Introduction',
    category: 'HR / Behavioral',
    difficulty: 'Easy',
    question: 'Introduce yourself.',
    expectedKeypoints: [
      'Concise professional elevator pitch (60–90 seconds)',
      'Educational milestones and technical interests',
      'Hands-on Java programming experience',
      'Passion for software quality and continuous growth',
    ],
    modelAnswer:
      'Hello, my name is [Name], and I graduated with a degree in Computer Science. Over the past few years, I have honed my skills in Java, data structures, and enterprise programming principles. I enjoy building dependable software that solves practical problems, such as backend services with Spring Boot and database integrations. Beyond coding, I love collaborating with diverse teams, code reviews, and exploring modern developer tooling.',
  },
  {
    id: 'java_hr_3',
    round: 1,
    roundTitle: 'Round 1 — HR & Personal Introduction',
    category: 'HR / Behavioral',
    difficulty: 'Easy',
    question: 'Walk me through your resume.',
    expectedKeypoints: [
      'Chronological walkthrough from education to latest projects',
      'Emphasis on real impact, technologies used, and outcomes',
      'Key accomplishments, certifications, and problem solving',
      'Why this role represents the logical next step',
    ],
    modelAnswer:
      'Starting with my education, I completed my degree focusing on core CS fundamentals like operating systems, networking, and algorithms. In my projects section, you will see my primary backend system built in Java where I designed the database schema, handled authentication, and tuned queries. I have also practiced competitive programming and automated test writing. My resume reflects a dedicated trajectory toward robust backend engineering, which directly aligns with your open position.',
  },
  {
    id: 'java_hr_4',
    round: 1,
    roundTitle: 'Round 1 — HR & Personal Introduction',
    category: 'HR / Behavioral',
    difficulty: 'Easy',
    question: 'Tell me about your educational background.',
    expectedKeypoints: [
      'Degree, institution, and major fields of study',
      'Core computer science coursework relevant to software engineering',
      'Academic achievements, leadership, or technical clubs',
    ],
    modelAnswer:
      'I completed my Bachelor\'s in Computer Science. My coursework gave me a comprehensive theoretical grounding in Data Structures, Object-Oriented Analysis, Database Management Systems, Computer Networks, and Software Engineering methodologies. These courses provided the rigorous framework that guides my real-world Java development, especially when designing modular classes and optimizing data access.',
  },
  {
    id: 'java_hr_5',
    round: 1,
    roundTitle: 'Round 1 — HR & Personal Introduction',
    category: 'HR / Behavioral',
    difficulty: 'Easy',
    question: 'Tell me about your college.',
    expectedKeypoints: [
      'College environment and culture of technical learning',
      'Involvement in labs, hackathons, and collaborative projects',
      'How the academic journey shaped your work ethic',
    ],
    modelAnswer:
      'My college provided a vibrant and demanding academic environment that fostered practical innovation. In addition to rigorous laboratory sessions, I actively participated in coding competitions, technical symposiums, and peer-learning groups. The collaborative campus culture taught me how to deliver sprint deliverables on schedule and communicate technical concepts effectively across multidisciplinary teams.',
  },
  {
    id: 'java_hr_6',
    round: 1,
    roundTitle: 'Round 1 — HR & Personal Introduction',
    category: 'HR / Behavioral',
    difficulty: 'Easy',
    question: 'What are your strengths?',
    expectedKeypoints: [
      'Analytical problem-solving and structured debugging',
      'Strong grasp of OOP principles and code readability',
      'Fast learner and adaptable team player',
      'Concrete example backing up each strength',
    ],
    modelAnswer:
      'My greatest strength is structured analytical thinking. When approaching complex business logic or unexpected runtime errors, I systematically isolate variables, analyze stack traces, and formulate clean solutions. Additionally, I take great pride in writing readable, self-documenting code with OOP best practices, and I adapt quickly to new libraries and developer toolchains.',
  },
  {
    id: 'java_hr_7',
    round: 1,
    roundTitle: 'Round 1 — HR & Personal Introduction',
    category: 'HR / Behavioral',
    difficulty: 'Medium',
    question: 'What is your weakness?',
    expectedKeypoints: [
      'Genuine, self-aware weakness (avoid fake strengths like "perfectionism")',
      'Active steps being taken to improve and manage it',
      'Positive trajectory demonstrating coachability',
    ],
    modelAnswer:
      'Early on, I often hesitated to delegate tasks or reach out for senior guidance when tackling ambiguous technical edge cases, spending too long investigating alone. I recognized this bottleneck, so I now practice a time-boxed approach: if I encounter an unfamiliar blocker, I thoroughly research it for 30–45 minutes, formulate specific hypotheses, and proactively consult team members or mentors to unblock progress efficiently.',
  },
  {
    id: 'java_hr_8',
    round: 1,
    roundTitle: 'Round 1 — HR & Personal Introduction',
    category: 'HR / Behavioral',
    difficulty: 'Easy',
    question: 'How would you describe yourself?',
    expectedKeypoints: [
      '3-4 authentic traits (curious, detail-oriented, reliable, proactive)',
      'Professional demeanor and work attitude',
      'Connecting personal traits to software quality',
    ],
    modelAnswer:
      'I would describe myself as curious, disciplined, and solutions-oriented. I enjoy understanding how systems work under the hood—such as how the JVM manages memory or how indexing affects database lookups—rather than just copying templates. I am dependable under deadlines, communicate openly, and care deeply about code reliability and team velocity.',
  },
  {
    id: 'java_hr_9',
    round: 1,
    roundTitle: 'Round 1 — HR & Personal Introduction',
    category: 'HR / Behavioral',
    difficulty: 'Easy',
    question: 'What are your hobbies?',
    expectedKeypoints: [
      'Genuine hobbies outside work that demonstrate balance and discipline',
      'Any technical or creative interests (open-source, reading, chess, sports)',
      'Transferable qualities such as persistence, focus, or teamwork',
    ],
    modelAnswer:
      'Outside of programming, I enjoy playing strategy board games and chess, which sharpen my strategic foresight and pattern recognition. I also maintain an active fitness routine through running and badminton, which helps me stay energized, disciplined, and clear-headed during intensive development sprints.',
  },
  {
    id: 'java_hr_10',
    round: 1,
    roundTitle: 'Round 1 — HR & Personal Introduction',
    category: 'HR / Behavioral',
    difficulty: 'Easy',
    question: 'What motivates you?',
    expectedKeypoints: [
      'Intrinsic motivation to solve real problems and create tangible impact',
      'Mastery and intellectual growth in software craft',
      'Collaborating with talented peers and delivering value to users',
    ],
    modelAnswer:
      'What motivates me most is seeing code I wrote make a concrete positive difference for end users and the business. I am energized by continuous learning—mastering new design patterns, optimizing a slow transaction, or refactoring fragile code into an elegant module. Knowing that our software powers mission-critical everyday experiences keeps me dedicated every single day.',
  },

  // ==========================================
  // ROUND 2: Java Basics — Frequently Repeated (18 Questions)
  // ==========================================
  {
    id: 'java_basics_1',
    round: 2,
    roundTitle: 'Round 2 — Java Basics & Architecture',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is Java?',
    expectedKeypoints: [
      'High-level, class-based, object-oriented programming language',
      'Designed to have minimal implementation dependencies ("Write Once, Run Anywhere")',
      'Compiled to bytecode executed by Java Virtual Machine (JVM)',
      'Automatic memory management via garbage collection and strong type safety',
    ],
    modelAnswer:
      'Java is a popular, class-based, object-oriented, high-level programming language developed with the philosophy of "Write Once, Run Anywhere" (WORA). Java source code (.java) compiles into machine-independent bytecode (.class), which runs on any platform with an installed Java Virtual Machine (JVM). It offers automatic garbage collection, robust type safety, extensive standard libraries, and high concurrency support.',
  },
  {
    id: 'java_basics_2',
    round: 2,
    roundTitle: 'Round 2 — Java Basics & Architecture',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Who developed Java?',
    expectedKeypoints: [
      'James Gosling and his team ("Green Team") at Sun Microsystems',
      'Initially released in 1995 (originally named Oak)',
      'Acquired by Oracle Corporation in 2010',
    ],
    modelAnswer:
      'Java was developed by James Gosling, Mike Sheridan, and Patrick Naughton at Sun Microsystems in the early 1990s (originally called "Oak"). It was officially released to the public in 1995 as Java 1.0. Sun Microsystems was later acquired by Oracle Corporation in 2010, which continues to guide its specification and LTS releases alongside the OpenJDK community.',
  },
  {
    id: 'java_basics_3',
    round: 2,
    roundTitle: 'Round 2 — Java Basics & Architecture',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What makes Java different from other programming languages?',
    expectedKeypoints: [
      'Bytecode & JVM architecture providing platform independence',
      'No explicit pointers or manual pointer arithmetic (unlike C/C++)',
      'Automatic memory management through Garbage Collection',
      'Strict object-oriented model with strong static typing and security sandboxing',
      'Vast, backwards-compatible ecosystem and standard library',
    ],
    modelAnswer:
      'Unlike languages like C/C++ that compile directly to native machine code for a specific OS/CPU, Java compiles to universal bytecode executed by the JVM. Java eliminates manual pointer arithmetic to prevent memory corruption and segmentation faults, incorporates automatic Garbage Collection, and enforces rigorous compile-time type checking. Its strict backwards compatibility and cross-platform portability make it unique in enterprise scale.',
  },
  {
    id: 'java_basics_4',
    round: 2,
    roundTitle: 'Round 2 — Java Basics & Architecture',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What are the advantages of Java?',
    expectedKeypoints: [
      'Platform Independence (WORA)',
      'Object-Oriented modularity and reusability',
      'Robustness with compile-time and runtime error checking',
      'Built-in Multithreading and concurrency APIs',
      'High performance with JIT (Just-In-Time) compilation',
      'Vast open-source community, libraries, and frameworks (Spring, Hibernate)',
    ],
    modelAnswer:
      'The key advantages of Java are: 1) Platform Independence across OS environments; 2) Robustness through strong typing, automatic garbage collection, and structured exception handling; 3) Security through bytecode verification and the absence of raw memory pointers; 4) Built-in multithreading capabilities; 5) High runtime performance via the HotSpot JIT compiler; and 6) An unmatched enterprise ecosystem with frameworks like Spring Boot.',
  },
  {
    id: 'java_basics_5',
    round: 2,
    roundTitle: 'Round 2 — Java Basics & Architecture',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What are the features of Java?',
    expectedKeypoints: [
      'Simple, Object-Oriented, Platform-Independent',
      'Robust, Secure, Architecture-Neutral',
      'Portable, High Performance (JIT), Multithreaded',
      'Distributed and Dynamic',
    ],
    modelAnswer:
      'According to the Java Buzzwords specification, the primary features of Java are: 1) Simple (clean syntax without pointer complexity), 2) Object-Oriented, 3) Platform-Independent, 4) Secure (sandbox execution, bytecode verifier), 5) Robust (strict memory checking and exception handling), 6) Architecture-Neutral, 7) Portable, 8) High Performance via JIT, 9) Multithreaded, and 10) Dynamic and Distributed.',
  },
  {
    id: 'java_basics_6',
    round: 2,
    roundTitle: 'Round 2 — Java Basics & Architecture',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Why is Java called platform independent?',
    expectedKeypoints: [
      'Java code compiles to architecture-neutral bytecode (.class)',
      'Bytecode is not native CPU machine code',
      'Any operating system with an appropriate JVM can execute the bytecode',
      '"Write Once, Run Anywhere" (WORA)',
    ],
    modelAnswer:
      'Java is platform-independent because its source code (.java) does not compile directly to platform-specific machine binaries. Instead, the `javac` compiler translates it into intermediate, architecture-neutral bytecode (.class files). Any machine that has a Java Virtual Machine (JVM) installed can interpret and execute this bytecode without modifying or recompiling the original source code.',
  },
  {
    id: 'java_basics_7',
    round: 2,
    roundTitle: 'Round 2 — Java Basics & Architecture',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Why is Java not completely object-oriented?',
    expectedKeypoints: [
      'Presence of 8 primitive data types (int, float, double, char, byte, short, long, boolean)',
      'Primitives are stored directly as raw values, not as objects created from classes',
      'In a 100% pure OOP language (like Smalltalk), everything including numbers and booleans must be an object',
    ],
    modelAnswer:
      'Java is not considered 100% purely object-oriented because it retains 8 primitive data types: `byte`, `short`, `int`, `long`, `float`, `double`, `boolean`, and `char`. These primitives are allocated on the stack as raw values for runtime performance rather than being allocated as heap objects instantiated from classes. Even though Wrapper classes (like `Integer`) exist, the presence of raw primitives means it is not a pure OOP language.',
  },
  {
    id: 'java_basics_8',
    round: 2,
    roundTitle: 'Round 2 — Java Basics & Architecture',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is bytecode?',
    expectedKeypoints: [
      'Intermediate instruction set generated by `javac` compiler',
      'Stored in `.class` files',
      'Architecture-neutral binary instructions understood by the JVM',
      'Executed via JVM interpreter and JIT compiler',
    ],
    modelAnswer:
      'Bytecode is the intermediate, machine-independent binary instruction set produced by the Java compiler (`javac`) from source code. It is stored in `.class` files. Bytecode is not directly executable by physical computer hardware; instead, the Java Virtual Machine (JVM) interprets and Just-In-Time (JIT) compiles it into native machine code at runtime.',
  },
  {
    id: 'java_basics_9',
    round: 2,
    roundTitle: 'Round 2 — Java Basics & Architecture',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is the .class file?',
    expectedKeypoints: [
      'Binary file created after compiling a `.java` file with `javac`',
      'Contains compiled bytecode, constant pool, class definitions, and metadata',
      'Input file loaded by JVM ClassLoader subsystem',
    ],
    modelAnswer:
      'A `.class` file is the compiled output generated by `javac` when compiling a `.java` source file. It contains compiled bytecode, symbol references, class constants, field and method descriptors, and metadata. When you execute `java ClassName`, the JVM loads this `.class` file through its ClassLoader subsystem for execution.',
  },
  {
    id: 'java_basics_10',
    round: 2,
    roundTitle: 'Round 2 — Java Basics & Architecture',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is the role of JVM?',
    expectedKeypoints: [
      'Loads bytecode into memory via ClassLoader subsystem',
      'Verifies bytecode security via Bytecode Verifier',
      'Manages runtime data areas (Heap, Method Area/Metaspace, Stack, PC Registers, Native Stack)',
      'Executes bytecode using Interpreter and JIT compiler',
      'Performs automatic memory reclamation via Garbage Collector',
    ],
    modelAnswer:
      'The Java Virtual Machine (JVM) is an abstract computing machine that provides the runtime environment for Java bytecode. Its key roles include: 1) Class Loading (locating and loading `.class` binaries), 2) Bytecode Verification (guaranteeing memory security and avoiding buffer overflows), 3) Memory Management (allocating Stack, Heap, and Metaspace memory), 4) Code Execution (interpreting bytecode and JIT-compiling hotspots to native machine code), and 5) Garbage Collection.',
  },
  {
    id: 'java_basics_11',
    round: 2,
    roundTitle: 'Round 2 — Java Basics & Architecture',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is JDK?',
    expectedKeypoints: [
      'Java Development Kit',
      'Complete software development environment for developing and running Java programs',
      'Contains JRE + Development Tools (`javac`, `jar`, `javadoc`, `jdb`, etc.)',
    ],
    modelAnswer:
      'The Java Development Kit (JDK) is a full-featured software development environment used to build Java applications and applets. It contains the JRE (Java Runtime Environment) plus development tools such as the compiler (`javac`), archive packager (`jar`), documentation generator (`javadoc`), and debugger (`jdb`). Developers must install the JDK to write and compile Java code.',
  },
  {
    id: 'java_basics_12',
    round: 2,
    roundTitle: 'Round 2 — Java Basics & Architecture',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is JRE?',
    expectedKeypoints: [
      'Java Runtime Environment',
      'Software package required to RUN already compiled Java applications',
      'Contains JVM + Java Standard Class Libraries (rt.jar / modules) + supporting files',
      'Does not contain development tools like `javac`',
    ],
    modelAnswer:
      'The Java Runtime Environment (JRE) is the execution environment needed to run compiled Java programs. It bundles the Java Virtual Machine (JVM) along with core class libraries (such as `java.lang`, `java.util`, `java.io`) and configuration files. It provides everything necessary to execute bytecode, but lacks development tools like the compiler (`javac`).',
  },
  {
    id: 'java_basics_13',
    round: 2,
    roundTitle: 'Round 2 — Java Basics & Architecture',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'JDK vs JRE?',
    expectedKeypoints: [
      'JDK is for development (writing and compiling code)',
      'JRE is solely for execution (running pre-compiled bytecode)',
      'JDK = JRE + Developer Tools (`javac`, `jdb`, `jar`)',
      'JRE = JVM + Core Class Libraries',
    ],
    modelAnswer:
      'JDK vs JRE:\n1. Purpose: JDK is targeted at software developers to write and compile Java programs; JRE is targeted at end users and servers to execute already-compiled Java programs.\n2. Contents: JDK contains the JRE plus development tools like the `javac` compiler and `jdb` debugger. JRE contains the JVM and runtime class libraries.\n3. Relationship: Formulaically, JDK = JRE + Development Tools.',
  },
  {
    id: 'java_basics_14',
    round: 2,
    roundTitle: 'Round 2 — Java Basics & Architecture',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'JRE vs JVM?',
    expectedKeypoints: [
      'JVM is an abstract specification and execution engine that converts bytecode to machine instructions',
      'JRE is the concrete software bundle containing JVM plus standard runtime libraries',
      'JVM cannot run standalone without runtime libraries provided by JRE',
      'JRE = JVM + Class Libraries',
    ],
    modelAnswer:
      'JRE vs JVM:\n1. Definition: JVM is the virtual engine that executes bytecode line-by-line; JRE is the broader packaging that contains the JVM plus all standard runtime libraries.\n2. Scope: The JVM alone cannot run a program because it needs core class libraries (e.g. `java.lang.Object`, `String`). JRE provides those libraries alongside the JVM.',
  },
  {
    id: 'java_basics_15',
    round: 2,
    roundTitle: 'Round 2 — Java Basics & Architecture',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'JDK vs JVM?',
    expectedKeypoints: [
      'JDK is the comprehensive developer toolkit (includes compiler, tools, and JRE)',
      'JVM is the runtime engine executing bytecode inside the JRE',
      'JDK produces bytecode; JVM consumes and executes bytecode',
    ],
    modelAnswer:
      'JDK vs JVM:\n1. Hierarchy: JDK is the outermost package containing development tools and the runtime environment; JVM is the innermost execution engine.\n2. Functionality: JDK compiles human-readable `.java` code into `.class` bytecode via `javac`. JVM reads that bytecode and translates it into native machine code on target hardware.',
  },
  {
    id: 'java_basics_16',
    round: 2,
    roundTitle: 'Round 2 — Java Basics & Architecture',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is the Java compiler?',
    expectedKeypoints: [
      'Tool that translates Java source code into Java bytecode',
      'Performs lexical analysis, syntax parsing, semantic checks, and type validation',
      'Emits `.class` files if no compilation errors exist',
    ],
    modelAnswer:
      'The Java compiler is a software tool included in the JDK that translates human-readable Java source files (`.java`) into JVM-readable bytecode files (`.class`). It performs lexical, syntactic, and semantic validation, enforces strict type checking, and flags compilation errors prior to program execution.',
  },
  {
    id: 'java_basics_17',
    round: 2,
    roundTitle: 'Round 2 — Java Basics & Architecture',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is javac?',
    expectedKeypoints: [
      'Command-line executable for the primary Java compiler provided in the JDK',
      'Usage syntax: `javac MyProgram.java` produces `MyProgram.class`',
      'Supports compilation flags like `-cp` (classpath), `-d` (destination directory), and `-source`',
    ],
    modelAnswer:
      '`javac` is the primary command-line tool for the Java compiler provided inside the JDK\'s `bin` directory. Executing `javac FileName.java` checks syntax and compiles the source code into `FileName.class` bytecode. It supports numerous flags such as `-d` to specify the output directory for packages and `-cp` to define external classpaths.',
  },
  {
    id: 'java_basics_18',
    round: 2,
    roundTitle: 'Round 2 — Java Basics & Architecture',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is the Java Virtual Machine?',
    expectedKeypoints: [
      'Abstract virtual machine that executes Java bytecode',
      'Platform dependent (different JVM implementations for Windows, Linux, macOS)',
      'Subsystems: ClassLoader, Memory Areas (Heap, Stack, Metaspace), Execution Engine (JIT + Interpreter + GC), Native Interface (JNI)',
    ],
    modelAnswer:
      'The Java Virtual Machine (JVM) is a specification for a virtual computer responsible for loading, verifying, and executing Java bytecode. While Java bytecode is platform-independent, JVM implementations are platform-dependent (e.g. HotSpot JVM for Linux x64 vs Windows ARM). The JVM is composed of three main subsystems: the ClassLoader Subsystem, Runtime Data Areas (Method Area/Metaspace, Heap, Thread Stacks, PC Registers), and the Execution Engine (Interpreter, JIT Compiler, and Garbage Collector).',
  },
];
