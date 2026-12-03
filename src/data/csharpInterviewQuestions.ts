export interface CSharpQuestion {
  id: string;
  round: number;
  roundTitle: string;
  category: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  question: string;
  expectedKeypoints: string[];
  modelAnswer: string;
}

export interface CSharpRoundMeta {
  round: number;
  title: string;
  shortTitle: string;
  category: 'Technical' | 'HR / Behavioral';
  description: string;
}

export const CSHARP_INTERVIEW_ROUNDS: CSharpRoundMeta[] = [
  {
    round: 1,
    title: 'Round 1 — HR & Behavioral Questions',
    shortTitle: 'Round 1: HR & Behavioral',
    category: 'HR / Behavioral',
    description: 'Tell me about yourself, why hire you, strengths/weaknesses, company motivation, and 5-year career vision.',
  },
  {
    round: 2,
    title: 'Round 2 — C# Basics & .NET Architecture',
    shortTitle: 'Round 2: C# Basics & .NET',
    category: 'Technical',
    description: 'C# vs .NET, CLR, CTS, CLS, managed vs unmanaged code, namespaces, and assemblies.',
  },
  {
    round: 3,
    title: 'Round 3 — OOPs Concepts (Very Important ⭐⭐⭐)',
    shortTitle: 'Round 3: OOPs Concepts',
    category: 'Technical',
    description: 'Four pillars of OOP, classes vs objects, overloading vs overriding, abstract classes vs interfaces, constructors, destructors, and static classes.',
  },
  {
    round: 4,
    title: 'Round 4 — C# Data Types & Variables ⭐',
    shortTitle: 'Round 4: Types & Variables',
    category: 'Technical',
    description: 'Value vs reference types, boxing/unboxing, nullable types, var vs dynamic vs object, const vs readonly, structs vs classes, and enums.',
  },
  {
    round: 5,
    title: 'Round 5 — Collections & Generics ⭐',
    shortTitle: 'Round 5: Collections & Generics',
    category: 'Technical',
    description: 'Array vs List, List vs ArrayList, Dictionary vs HashTable, IEnumerable vs ICollection vs IList, and Generics.',
  },
  {
    round: 6,
    title: 'Round 6 — Advanced C# Concepts ⭐',
    shortTitle: 'Round 6: Advanced C# & LINQ',
    category: 'Technical',
    description: 'LINQ, delegates, events, Func/Action/Predicate, lambdas, extension methods, async/await, Task vs Thread, Garbage Collection, and IDisposable.',
  },
  {
    round: 7,
    title: 'Round 7 — ASP.NET Core & Web API ⭐',
    shortTitle: 'Round 7: ASP.NET Core & Web API',
    category: 'Technical',
    description: 'ASP.NET Core advantages, Dependency Injection lifetimes, Middleware, MVC vs Web API, appsettings.json, configuration, auth, and JWT.',
  },
];

export const CSHARP_MOCK_INTERVIEW_QUESTIONS: CSharpQuestion[] = [
  // ==========================================
  // ROUND 1: HR & BEHAVIORAL
  // ==========================================
  {
    id: 'csharp-hr-1',
    round: 1,
    roundTitle: 'Round 1: HR & Behavioral',
    category: 'HR & Behavioral',
    difficulty: 'Beginner',
    question: 'Tell me about yourself.',
    expectedKeypoints: [
      'Brief educational background and years of software engineering experience',
      'Core expertise in C#, .NET ecosystem, ASP.NET Core, and backend/cloud architecture',
      'Recent impact or projects built (APIs, microservices, enterprise systems)',
      'Why you are enthusiastic about this specific opportunity',
    ],
    modelAnswer:
      'I am a software engineer specializing in backend and enterprise development using C# and modern .NET. Over the past few years, I have engineered high-throughput REST APIs and scalable microservices using ASP.NET Core, Entity Framework Core, and SQL Server. In my recent role, I led the modernization of an internal processing service to .NET 8, improving throughput by 35% and reducing cloud computing latency. I am passionate about writing clean, maintainable code following SOLID principles and design patterns. I am excited about this opportunity because your team builds mission-critical distributed systems at scale.',
  },
  {
    id: 'csharp-hr-2',
    round: 1,
    roundTitle: 'Round 1: HR & Behavioral',
    category: 'HR & Behavioral',
    difficulty: 'Beginner',
    question: 'Why should we hire you?',
    expectedKeypoints: [
      'Alignment of your technical C# / .NET skill set with the company requirements',
      'Proven track record of delivering reliable, secure, and performant solutions',
      'Strong engineering discipline (unit testing, clean architecture, CI/CD, code reviews)',
      'Growth mindset and collaboration across cross-functional teams',
    ],
    modelAnswer:
      'You should hire me because I combine deep proficiency in C# and the modern .NET ecosystem with a pragmatic approach to building resilient business systems. I do not just write working code; I write clean, testable, and maintainable software using dependency injection, EF Core, and async programming best practices. Furthermore, I have practical experience identifying database query bottlenecks, implementing JWT authentication, and integrating microservices. I ramp up quickly, communicate clearly, and take genuine ownership of what I ship.',
  },
  {
    id: 'csharp-hr-3',
    round: 1,
    roundTitle: 'Round 1: HR & Behavioral',
    category: 'HR & Behavioral',
    difficulty: 'Beginner',
    question: 'What are your strengths and weaknesses?',
    expectedKeypoints: [
      'Specific technical and behavioral strengths (problem solving, debugging, SOLID principles)',
      'Genuine weakness that is non-fatal along with proactive self-improvement steps',
      'Self-awareness and accountability',
    ],
    modelAnswer:
      'My greatest strength is analytical debugging and system design in the .NET ecosystem. When issues like thread pool starvation, memory leaks, or slow database queries arise, I methodically diagnose them using profiling tools and logs. On the team side, I am an active peer reviewer who helps raise code quality.\n\nMy weakness has sometimes been getting overly focused on refactoring code to absolute architectural perfection before releasing a prototype. To address this, I now practice time-boxing and prioritize minimum viable implementations first, establishing metrics before doing deep optimization passes.',
  },
  {
    id: 'csharp-hr-4',
    round: 1,
    roundTitle: 'Round 1: HR & Behavioral',
    category: 'HR & Behavioral',
    difficulty: 'Beginner',
    question: 'Why do you want to join our company?',
    expectedKeypoints: [
      'Knowledge of the company domain, products, or technology stack',
      'Excitement for solving their engineering challenges at scale',
      'Cultural alignment and long-term career growth',
    ],
    modelAnswer:
      'I have been closely following your engineering team\'s work in building high-availability cloud platforms. Your technology stack—leveraging modern .NET Core, cloud microservices, and containerized architectures—aligns directly with my technical passions. I want to work with a team that values rigorous engineering standards and innovation, and where my contributions can directly impact thousands of active users.',
  },
  {
    id: 'csharp-hr-5',
    round: 1,
    roundTitle: 'Round 1: HR & Behavioral',
    category: 'HR & Behavioral',
    difficulty: 'Beginner',
    question: 'Where do you see yourself in 5 years?',
    expectedKeypoints: [
      'Continuous technical mastery in C#, .NET architecture, and distributed systems',
      'Taking on technical leadership, mentoring junior developers, and system design',
      'Delivering measurable business value within the organization',
    ],
    modelAnswer:
      'In five years, I see myself as a Senior or Lead Software Architect within the organization. Technically, I want to master high-scale distributed architectures, cloud-native .NET paradigms, and resiliency patterns like CQRS and event sourcing. Concurrently, I aim to mentor junior developers, drive engineering best practices, and collaborate closely with product leadership to design scalable software that powers key business goals.',
  },

  // ==========================================
  // ROUND 2: C# BASICS & .NET ARCHITECTURE
  // ==========================================
  {
    id: 'csharp-basic-1',
    round: 2,
    roundTitle: 'Round 2: C# Basics & .NET Architecture',
    category: 'C# Basics',
    difficulty: 'Beginner',
    question: 'What is C#?',
    expectedKeypoints: [
      'Modern, object-oriented, type-safe programming language developed by Microsoft',
      'Runs on the .NET platform and compiles to Intermediate Language (IL)',
      'Syntax derived from C/C++ and Java heritage with modern features (pattern matching, async/await, records)',
      'Used for web apps, desktop apps, cloud services, mobile (MAUI), and gaming (Unity)',
    ],
    modelAnswer:
      'C# (pronounced C-sharp) is a modern, object-oriented, and type-safe programming language developed by Microsoft and spearheaded by Anders Hejlsberg. It runs on the .NET platform and compiles source code into Common Intermediate Language (CIL/IL), which is then executed by the Common Language Runtime (CLR) via Just-In-Time (JIT) compilation. C# combines the power and elegance of C-family languages with high-level developer productivity features like automatic memory management (Garbage Collection), LINQ, async/await, and strong type safety.',
  },
  {
    id: 'csharp-basic-2',
    round: 2,
    roundTitle: 'Round 2: C# Basics & .NET Architecture',
    category: 'C# Basics',
    difficulty: 'Beginner',
    question: 'What is .NET?',
    expectedKeypoints: [
      'A free, cross-platform, open-source developer platform for building apps',
      'Consists of the Common Language Runtime (CLR), Base Class Library (BCL), and languages (C#, F#, VB.NET)',
      'Modern .NET (e.g. .NET 6/7/8) is unified and runs across Windows, Linux, and macOS',
      'Powers web (ASP.NET Core), mobile (.NET MAUI), desktop, cloud, IoT, and AI workloads',
    ],
    modelAnswer:
      '.NET is an open-source, cross-platform developer platform created by Microsoft for building many different types of applications. It provides a comprehensive runtime environment (the CLR/CoreCLR), standard libraries (Base Class Library / BCL), compilers, and developer tools. Originally introduced as the Windows-only .NET Framework in 2002, modern .NET (from .NET Core up to .NET 8+) is cross-platform, modular, and offers industry-leading performance across Windows, Linux, and macOS.',
  },
  {
    id: 'csharp-basic-3',
    round: 2,
    roundTitle: 'Round 2: C# Basics & .NET Architecture',
    category: 'C# Basics',
    difficulty: 'Beginner',
    question: 'What is the difference between C# and .NET?',
    expectedKeypoints: [
      'C# is the programming language (syntax, keywords, language specifications)',
      '.NET is the framework and runtime platform providing the runtime engine and standard libraries',
      'C# code is compiled into IL, which the .NET runtime (CLR) executes',
      'Multiple languages run on .NET (C#, F#, VB.NET)',
    ],
    modelAnswer:
      'The difference is between the language and the runtime platform:\n• C# is the programming language—it defines the grammar, keywords, typing rules, and syntax that developers write.\n• .NET is the runtime platform and framework—it provides the execution engine (CLR), garbage collector, standard class libraries (BCL like System.IO, System.Net), and build tools.\nIn short, you write instructions in the C# language, and the .NET runtime compiles and executes those instructions.',
  },
  {
    id: 'csharp-basic-4',
    round: 2,
    roundTitle: 'Round 2: C# Basics & .NET Architecture',
    category: 'C# Basics',
    difficulty: 'Beginner',
    question: 'What are the main features of C#?',
    expectedKeypoints: [
      'Object-Oriented, Component-Oriented, and strongly type-safe',
      'Automatic Garbage Collection and memory safety',
      'Language Integrated Query (LINQ) for querying collections and databases',
      'Async/await for asynchronous, non-blocking programming',
      'Modern features: Pattern matching, records (immutable data), nullable reference types, top-level statements, and generics',
    ],
    modelAnswer:
      'The main features of C# include:\n1. Strong Type Safety & OOP: Supports encapsulation, inheritance, polymorphism, and abstraction.\n2. Automatic Memory Management: Built-in Garbage Collector handles memory allocation and reclamation.\n3. LINQ (Language Integrated Query): Declarative querying over in-memory collections, databases (EF Core), and XML.\n4. Asynchronous Programming: First-class `async` and `await` keywords with `Task`-based asynchronous pattern (TAP).\n5. Generics: Strong type safety and zero boxing/unboxing overhead for reusable algorithms.\n6. Modern Language Features: Records for immutability, pattern matching, nullable reference types, and primary constructors.',
  },
  {
    id: 'csharp-basic-5',
    round: 2,
    roundTitle: 'Round 2: C# Basics & .NET Architecture',
    category: 'C# Basics',
    difficulty: 'Intermediate',
    question: 'What is CLR?',
    expectedKeypoints: [
      'Common Language Runtime: the virtual machine execution engine of .NET',
      'Performs Just-In-Time (JIT) compilation of Intermediate Language (IL) into native CPU machine code',
      'Manages memory via Garbage Collection (GC)',
      'Provides thread management, exception handling, type safety verification, and security',
    ],
    modelAnswer:
      'CLR stands for Common Language Runtime. It is the virtual machine and execution engine of the .NET framework. When C# source code is compiled, it produces Common Intermediate Language (CIL). The CLR takes this IL and uses its JIT (Just-In-Time) compiler to convert it into native CPU machine code at runtime.\n\nKey responsibilities of CLR include:\n1. Memory management & Garbage Collection (allocating and freeing heap memory)\n2. JIT compilation\n3. Exception handling across languages\n4. Type safety and code verification\n5. Thread and process management.',
  },
  {
    id: 'csharp-basic-6',
    round: 2,
    roundTitle: 'Round 2: C# Basics & .NET Architecture',
    category: 'C# Basics',
    difficulty: 'Intermediate',
    question: 'What is CTS?',
    expectedKeypoints: [
      'Common Type System in .NET',
      'Defines the standard set of data types and rules shared across all .NET languages',
      'Ensures cross-language interoperability (e.g. C# int and VB.NET Integer map to System.Int32)',
      'Categorizes types into Value Types and Reference Types',
    ],
    modelAnswer:
      'CTS stands for Common Type System. It is a fundamental specification in .NET that defines how types (data types, classes, interfaces, value types, and reference types) are declared, used, and managed in the runtime.\n\nCTS ensures cross-language interoperability: an integer in C# (`int`) and an integer in VB.NET (`Integer`) both map directly to the same underlying CTS type, `System.Int32`. This allows a C# program to call assemblies written in F# or VB.NET seamlessly.',
  },
  {
    id: 'csharp-basic-7',
    round: 2,
    roundTitle: 'Round 2: C# Basics & .NET Architecture',
    category: 'C# Basics',
    difficulty: 'Intermediate',
    question: 'What is CLS?',
    expectedKeypoints: [
      'Common Language Specification in .NET',
      'A subset of CTS rules that a language must follow to guarantee interoperability with other .NET languages',
      'Defines rules like case-insensitivity guidelines, unsigned types precautions, and method signature limits',
      'Code complying with CLS is CLS-compliant',
    ],
    modelAnswer:
      'CLS stands for Common Language Specification. It is a subset of the Common Type System (CTS) that defines a set of fundamental language features and rules that every .NET-compliant language must support to ensure seamless interoperability.\n\nFor example, while C# is case-sensitive and supports unsigned types like `uint`, some other .NET languages (like VB.NET) might not be case-sensitive. If you write public APIs intended for cross-language libraries, adhering to CLS rules ensures any .NET consumer can call your code without incompatibility.',
  },
  {
    id: 'csharp-basic-8',
    round: 2,
    roundTitle: 'Round 2: C# Basics & .NET Architecture',
    category: 'C# Basics',
    difficulty: 'Intermediate',
    question: 'What is managed code and unmanaged code?',
    expectedKeypoints: [
      'Managed code executes under the supervision of the CLR with automatic memory management (GC) and type safety',
      'Unmanaged code executes directly on the operating system without the CLR (e.g. C/C++, Win32 APIs, COM)',
      'Managed code requires no manual free/malloc, preventing dangling pointers and buffer overflows',
      'C# interacts with unmanaged code via P/Invoke (DllImport) or unsafe code blocks',
    ],
    modelAnswer:
      '• Managed Code: Code that is executed by the Common Language Runtime (CLR). It benefits from all CLR services such as automatic Garbage Collection, type verification, exception handling, and security checks. C#, VB.NET, and F# generate managed code.\n• Unmanaged Code: Code that compiles directly to native machine code and runs directly on the operating system outside the CLR runtime (such as C, C++, Win32 APIs, or COM components). In unmanaged code, the programmer must manually manage memory allocation and deallocation (malloc/free, new/delete).',
  },
  {
    id: 'csharp-basic-9',
    round: 2,
    roundTitle: 'Round 2: C# Basics & .NET Architecture',
    category: 'C# Basics',
    difficulty: 'Beginner',
    question: 'What is a namespace?',
    expectedKeypoints: [
      'A logical container used to organize classes, interfaces, enums, and other types',
      'Prevents naming conflicts between types (e.g. System.IO.Path vs System.Windows.Shapes.Path)',
      'Imported using the `using` directive (or file-scoped namespaces in C# 10+)',
    ],
    modelAnswer:
      'A namespace is a logical organizational container in C# designed to group related classes, structs, interfaces, and enums, and to avoid naming collisions across different libraries.\n\nFor example, you can have a class named `User` in `App.Models` and another class named `User` in `App.Authentication`. By declaring `namespace MyApp.Services;` and importing them with the `using` directive (e.g. `using System.Collections.Generic;`), C# maintains clean, unambiguous type resolution.',
  },
  {
    id: 'csharp-basic-10',
    round: 2,
    roundTitle: 'Round 2: C# Basics & .NET Architecture',
    category: 'C# Basics',
    difficulty: 'Intermediate',
    question: 'What is an assembly in .NET?',
    expectedKeypoints: [
      'The compiled unit of deployment, execution, versioning, and security in .NET',
      'Outputs as a `.dll` (Dynamic Link Library) or `.exe` (Executable)',
      'Contains Intermediate Language (IL) code, metadata, and the Assembly Manifest',
      'Can be private (local to application) or shared across applications',
    ],
    modelAnswer:
      'An assembly is the fundamental building block of .NET applications—it is the compiled unit of deployment, execution, versioning, and security. Assemblies are generated as `.dll` (class libraries or web apps) or `.exe` (executable console/desktop apps) files.\n\nAn assembly contains:\n1. Compiled Intermediate Language (IL) instructions\n2. Type Metadata describing all types, methods, and properties\n3. An Assembly Manifest containing assembly identity (name, version, culture), dependencies, and security permissions\n4. Optional embedded resources (images, XML, localization files).',
  },

  // ==========================================
  // ROUND 3: OOPS — VERY IMPORTANT
  // ==========================================
  {
    id: 'csharp-oop-1',
    round: 3,
    roundTitle: 'Round 3: OOPs Concepts (Very Important)',
    category: 'OOPs',
    difficulty: 'Beginner',
    question: 'What is OOP?',
    expectedKeypoints: [
      'Object-Oriented Programming paradigm centered around objects rather than actions or logic alone',
      'Objects bundle state (fields/properties) and behavior (methods)',
      'Promotes code modularity, reusability, extensibility, and maintainability',
      'Built upon four core pillars: Encapsulation, Inheritance, Polymorphism, and Abstraction',
    ],
    modelAnswer:
      'OOP (Object-Oriented Programming) is a software design paradigm organized around "objects" rather than purely functions and sequential logic. An object is a self-contained unit combining state (data in fields and properties) and behavior (functions/methods that operate on that data). OOP makes large systems easier to design, maintain, and scale by mirroring real-world entities and establishing clear modular boundaries.',
  },
  {
    id: 'csharp-oop-2',
    round: 3,
    roundTitle: 'Round 3: OOPs Concepts (Very Important)',
    category: 'OOPs',
    difficulty: 'Beginner',
    question: 'What are the four pillars of OOP?',
    expectedKeypoints: [
      'Encapsulation: Bundling data and methods, restricting direct access via access modifiers',
      'Inheritance: Deriving new classes from existing classes to reuse and extend behavior',
      'Polymorphism: Ability of different classes to respond to the same method call in their own way',
      'Abstraction: Hiding complex internal implementation details and exposing only essential interfaces',
    ],
    modelAnswer:
      'The four pillars of OOP are:\n1. Encapsulation: Bundling data and methods within a class and restricting direct external access using access modifiers (private, protected, public) and properties with getters/setters.\n2. Abstraction: Hiding internal complexities and exposing only relevant operational interfaces (using abstract classes and interfaces).\n3. Inheritance: Mechanism where a child class inherits properties and methods from a parent class to promote code reuse and establish "is-a" relationships.\n4. Polymorphism: The ability of entities to take on multiple forms—enabling a single interface or base class reference to trigger specific subclass behaviors at runtime.',
  },
  {
    id: 'csharp-oop-3',
    round: 3,
    roundTitle: 'Round 3: OOPs Concepts (Very Important)',
    category: 'OOPs',
    difficulty: 'Beginner',
    question: 'What is a class?',
    expectedKeypoints: [
      'A blueprint or template from which individual objects are instantiated',
      'Defines data fields, properties, constructors, methods, and events',
      'Is a Reference Type stored on the managed heap in C#',
    ],
    modelAnswer:
      'A class is a user-defined blueprint or prototype from which objects are created. It defines the state (fields and properties) and behavior (methods, constructors, events) that its instances will have. In C#, a class is a reference type; when an object of a class is instantiated using the `new` keyword, memory is allocated on the managed heap.',
  },
  {
    id: 'csharp-oop-4',
    round: 3,
    roundTitle: 'Round 3: OOPs Concepts (Very Important)',
    category: 'OOPs',
    difficulty: 'Beginner',
    question: 'What is an object?',
    expectedKeypoints: [
      'An instance of a class occupying physical memory at runtime',
      'Possesses specific state (property values) and executes behavior (methods)',
      'Created using the `new` operator in C#',
    ],
    modelAnswer:
      'An object is a concrete, runtime instance of a class. While a class is merely the abstract blueprint, an object has physical memory allocated on the heap and holds actual data. For example, if `Car` is a class, `Car myCar = new Car("Red", 2024);` creates an object with its own state.',
  },
  {
    id: 'csharp-oop-5',
    round: 3,
    roundTitle: 'Round 3: OOPs Concepts (Very Important)',
    category: 'OOPs',
    difficulty: 'Intermediate',
    question: 'What is encapsulation?',
    expectedKeypoints: [
      'Bundling of data and methods that operate on that data into a single unit (class)',
      'Data hiding: shielding internal state from unintended direct modification',
      'Implemented using access modifiers (private, public, protected, internal) and C# properties with get/set accessors',
    ],
    modelAnswer:
      'Encapsulation is the process of binding data (fields) and the code that manipulates it (methods) into a single logical unit, while restricting unauthorized direct access to the internal state. In C#, encapsulation is achieved through access modifiers and properties:\n\n```csharp\npublic class BankAccount {\n    private decimal _balance; // Hidden private field\n\n    public decimal Balance => _balance; // Read-only exposure\n\n    public void Deposit(decimal amount) {\n        if (amount > 0) _balance += amount; // Controlled mutation\n    }\n}\n```',
  },
  {
    id: 'csharp-oop-6',
    round: 3,
    roundTitle: 'Round 3: OOPs Concepts (Very Important)',
    category: 'OOPs',
    difficulty: 'Intermediate',
    question: 'What is inheritance?',
    expectedKeypoints: [
      'Mechanism where a derived (child) class inherits fields and methods from a base (parent) class',
      'Promotes code reusability and creates hierarchical relationships ("is-a")',
      'C# supports single class inheritance but multiple interface inheritance',
      'Uses the colon `:` syntax (e.g. `class Dog : Animal`)',
    ],
    modelAnswer:
      'Inheritance is an OOP mechanism where a derived class (child class) inherits the properties and methods of an existing base class (parent class), allowing for code reuse and hierarchical organization. In C#, inheritance uses the colon `:` syntax.\n\nImportant C# rules for inheritance:\n• C# supports single inheritance for classes (a class can only inherit from one base class) to avoid ambiguity issues like the Diamond Problem.\n• A class can implement multiple interfaces.\n• The `base` keyword is used to access base class constructors and members.',
  },
  {
    id: 'csharp-oop-7',
    round: 3,
    roundTitle: 'Round 3: OOPs Concepts (Very Important)',
    category: 'OOPs',
    difficulty: 'Intermediate',
    question: 'What is polymorphism?',
    expectedKeypoints: [
      'Meaning "many forms"—the ability to process objects differently based on their data type or class',
      'Compile-time polymorphism (Static): Method Overloading and Operator Overloading',
      'Runtime polymorphism (Dynamic): Method Overriding using `virtual` and `override` keywords',
    ],
    modelAnswer:
      'Polymorphism means "many forms" and allows objects of different derived classes to be treated as instances of their common base class while exhibiting specialized behavior.\n\nC# has two types of polymorphism:\n1. Compile-Time (Static) Polymorphism: Method Overloading (methods with the same name but different signatures) and operator overloading.\n2. Runtime (Dynamic) Polymorphism: Method Overriding, where a base class method marked `virtual` is overridden in a derived class using the `override` keyword. At runtime, the CLR invokes the derived class implementation even through a base-class reference.',
  },
  {
    id: 'csharp-oop-8',
    round: 3,
    roundTitle: 'Round 3: OOPs Concepts (Very Important)',
    category: 'OOPs',
    difficulty: 'Intermediate',
    question: 'What is abstraction?',
    expectedKeypoints: [
      'Hiding internal implementation details and showing only the essential features to the user',
      'Reduces complexity and decouples caller from internal mechanics',
      'Achieved in C# via Abstract Classes and Interfaces',
    ],
    modelAnswer:
      'Abstraction is the concept of exposing only the essential features of an object while hiding the background implementation details. It allows callers to interact with a system without needing to understand its inner workings. For instance, when driving a car, you use the accelerator pedal without knowing how fuel injection or spark ignition operate. In C#, abstraction is achieved through `abstract` classes and `interface` definitions.',
  },
  {
    id: 'csharp-oop-9',
    round: 3,
    roundTitle: 'Round 3: OOPs Concepts (Very Important)',
    category: 'OOPs',
    difficulty: 'Intermediate',
    question: 'What is the difference between method overloading and method overriding?',
    expectedKeypoints: [
      'Overloading is compile-time polymorphism within the same class; overriding is runtime polymorphism across base and derived classes',
      'Overloading requires different method signatures (parameter types, count, or order); overriding requires identical signatures',
      'Overriding requires `virtual`/`abstract` in the base class and `override` in the child class',
      'Return types alone cannot distinguish overloaded methods',
    ],
    modelAnswer:
      'Key differences:\n1. Definition: Method overloading involves multiple methods in the same class with the same name but different parameter lists. Method overriding involves a derived class providing a new implementation for a base class method.\n2. Binding Time: Overloading is resolved at compile-time (early binding). Overriding is resolved at runtime (late binding).\n3. Keywords: Overloading needs no special keywords. Overriding requires `virtual` or `abstract` in the base class and `override` in the child class.\n4. Signatures: Overloaded methods MUST have different parameter types/counts. Overridden methods MUST have the exact same signature.',
  },
  {
    id: 'csharp-oop-10',
    round: 3,
    roundTitle: 'Round 3: OOPs Concepts (Very Important)',
    category: 'OOPs',
    difficulty: 'Intermediate',
    question: 'What is an abstract class?',
    expectedKeypoints: [
      'A class declared with the `abstract` keyword that cannot be instantiated directly',
      'Acts as a base class meant to be inherited by derived classes',
      'Can contain both abstract members (no implementation) and non-abstract members (full implementation)',
      'Can have fields, constructors, and access modifiers',
    ],
    modelAnswer:
      'An abstract class is a restricted class defined with the `abstract` keyword that cannot be directly instantiated using `new`. It is designed to serve as a common base class for a family of derived classes.\n\nKey characteristics:\n• Can contain abstract methods (which have no body and must be overridden by non-abstract subclasses).\n• Can also contain concrete (fully implemented) methods, fields, properties, and constructors.\n• Useful when multiple related classes share common code and identity.',
  },
  {
    id: 'csharp-oop-11',
    round: 3,
    roundTitle: 'Round 3: OOPs Concepts (Very Important)',
    category: 'OOPs',
    difficulty: 'Intermediate',
    question: 'What is an interface?',
    expectedKeypoints: [
      'A contract defining member signatures (methods, properties, events, indexers) that implementing classes must fulfill',
      'Contains no instance state (fields)',
      'A class can implement multiple interfaces (achieving multiple inheritance of contract)',
      'Modern C# (C# 8+) allows Default Interface Methods (DIM)',
    ],
    modelAnswer:
      'An interface is a pure contract that defines a set of member declarations (methods, properties, events, and indexers) without maintaining instance fields. Any class or struct that implements the interface is obligated to provide implementations for those members.\n\nInterfaces enable loose coupling, testability (mocking with Moq/NSubstitute), and dependency injection. Unlike classes, a C# class can implement multiple interfaces: `class OrderService : IOrderService, IDisposable`.',
  },
  {
    id: 'csharp-oop-12',
    round: 3,
    roundTitle: 'Round 3: OOPs Concepts (Very Important)',
    category: 'OOPs',
    difficulty: 'Intermediate',
    question: 'Difference between an abstract class and an interface.',
    expectedKeypoints: [
      'Multiple Inheritance: A class can implement multiple interfaces, but can only inherit from one abstract class',
      'Fields & State: Abstract classes can have instance fields and state; interfaces cannot have instance fields',
      'Constructors: Abstract classes can have constructors; interfaces cannot',
      'Relationship: Abstract class represents "is-a"; Interface represents "can-do" or a capability contract',
      'Speed & Performance: Abstract classes are slightly faster than interface dispatch in micro-benchmarks',
    ],
    modelAnswer:
      'Key differences between Abstract Classes and Interfaces:\n1. Inheritance: A class can inherit from only ONE abstract class (single inheritance), but can implement MULTIPLE interfaces.\n2. Instance State: Abstract classes can have instance fields, constructors, and state. Interfaces cannot hold instance fields or constructors.\n3. Semantic Meaning: An abstract class defines identity ("is-a" relationship, e.g. `Dog is an Animal`). An interface defines capability or behavior ("can-do" contract, e.g. `IComparable`, `ILoggable`).\n4. Access Modifiers: Abstract class members can have any access modifier (`protected`, `internal`, `private`). Interface members are typically public contracts.',
  },
  {
    id: 'csharp-oop-13',
    round: 3,
    roundTitle: 'Round 3: OOPs Concepts (Very Important)',
    category: 'OOPs',
    difficulty: 'Beginner',
    question: 'What is a constructor?',
    expectedKeypoints: [
      'A special method in a class invoked automatically when an object is instantiated',
      'Has the exact same name as the class and has NO return type (not even void)',
      'Initializes member variables and sets up dependencies',
      'Types include: Default, Parameterized, Copy, Private, and Static constructors',
    ],
    modelAnswer:
      'A constructor is a special member method of a class that is automatically executed whenever an instance of that class is created with the `new` operator. Its primary role is to initialize object fields and ensure valid state upon creation.\n\nCharacteristics:\n• Shares the exact name of the class.\n• Has no return type.\n• Can be overloaded (default constructor, parameterized constructor).\n• Can be static (runs once before any instance is created or static member accessed).',
  },
  {
    id: 'csharp-oop-14',
    round: 3,
    roundTitle: 'Round 3: OOPs Concepts (Very Important)',
    category: 'OOPs',
    difficulty: 'Intermediate',
    question: 'What is a destructor?',
    expectedKeypoints: [
      'Also known as a finalizer, declared with a tilde `~ClassName()`',
      'Used to release unmanaged resources before the Garbage Collector destroys the object',
      'Cannot be called explicitly, cannot take parameters, and cannot have access modifiers',
      'In modern C#, the `IDisposable` pattern and `using` statements are preferred over destructors',
    ],
    modelAnswer:
      'A destructor (formally called a finalizer in C#) is a special method declared with a tilde prefix (`~MyClass()`) that the .NET runtime executes automatically before reclaiming the object’s memory through the Garbage Collector. It is primarily intended to clean up unmanaged resources (like raw OS handles, COM pointers).\n\nHowever, finalizers add GC overhead because objects with finalizers survive to the finalization queue (requiring two GC cycles to collect). In modern C#, implementing `IDisposable` and using `using` statements (`Dispose()`) is the standard best practice for deterministic resource cleanup.',
  },
  {
    id: 'csharp-oop-15',
    round: 3,
    roundTitle: 'Round 3: OOPs Concepts (Very Important)',
    category: 'OOPs',
    difficulty: 'Intermediate',
    question: 'What is a static class?',
    expectedKeypoints: [
      'A class marked with the `static` keyword that cannot be instantiated with `new`',
      'Cannot be inherited (it is implicitly `sealed`)',
      'Can only contain static members (static methods, static properties, static fields)',
      'Cannot have instance constructors (only a parameterless static constructor)',
      'Examples: `System.Math`, `System.Console`',
    ],
    modelAnswer:
      'A static class is declared using the `static` keyword. It serves as a container for utility or helper methods and constants that do not require object instances.\n\nKey rules:\n1. It cannot be instantiated using `new`.\n2. It cannot be inherited and is implicitly `sealed`.\n3. Every member inside it (methods, properties, fields) MUST be static.\n4. It cannot have an instance constructor; it can only have a single static constructor that executes once when the class is first loaded into memory.\nExamples include `System.Math`, `System.IO.File`, and `System.Console`.',
  },

  // ==========================================
  // ROUND 4: DATA TYPES, VARIABLES & METHODS
  // ==========================================
  {
    id: 'csharp-data-1',
    round: 4,
    roundTitle: 'Round 4: Data Types, Variables & Methods',
    category: 'Data Types & Variables',
    difficulty: 'Beginner',
    question: 'What are value types and reference types?',
    expectedKeypoints: [
      'Value types hold the actual data directly, usually allocated on the stack (or inline in objects)',
      'Reference types store a reference (memory address) to data stored on the managed heap',
      'Value types inherit from `System.ValueType` (structs, enums, int, double, bool)',
      'Reference types inherit from `System.Object` (classes, interfaces, strings, arrays, delegates)',
    ],
    modelAnswer:
      'In .NET, types are categorized based on how memory is stored and manipulated:\n• Value Types: Store their data directly in their own memory allocation. They are typically allocated on the stack (or inline inside heap objects) and inherit from `System.ValueType`. Examples include `int`, `float`, `bool`, `char`, `struct`, and `enum`.\n• Reference Types: Store a pointer/reference to memory allocated on the managed heap. Two reference variables can refer to the same object on the heap. Examples include `class`, `interface`, `string`, `array`, and `delegate`.',
  },
  {
    id: 'csharp-data-2',
    round: 4,
    roundTitle: 'Round 4: Data Types, Variables & Methods',
    category: 'Data Types & Variables',
    difficulty: 'Intermediate',
    question: 'Difference between value type and reference type.',
    expectedKeypoints: [
      'Memory Location: Stack vs Managed Heap',
      'Assignment Behavior: Copying values copies entire data; copying reference copies the pointer/address',
      'Default Values: Default numeric/boolean zero values vs `null`',
      'Inheritance: Value types cannot be inherited; reference classes can be inherited (unless sealed)',
      'Garbage Collection: Value types are deallocated when scope exits; reference types are collected by GC',
    ],
    modelAnswer:
      'Summary of differences:\n1. Storage: Value types are allocated on the Stack (or within the parent structure); Reference types allocate memory on the Managed Heap, with the pointer on the Stack.\n2. Assignment: Assigning a value type creates an independent copy of the data. Modifying the new copy does not affect the original. Assigning a reference type copies only the memory reference; both variables point to the same object.\n3. Default Values: Value types default to zero/false/empty struct. Reference types default to `null`.\n4. Deallocation: Value types are immediately reclaimed when they go out of execution scope. Reference types are cleaned up asynchronously by the Garbage Collector.',
  },
  {
    id: 'csharp-data-3',
    round: 4,
    roundTitle: 'Round 4: Data Types, Variables & Methods',
    category: 'Data Types & Variables',
    difficulty: 'Intermediate',
    question: 'What is boxing and unboxing?',
    expectedKeypoints: [
      'Boxing: Converting a value type to a reference type (`object` or interface) by allocating on the heap',
      'Unboxing: Explicitly extracting the value type from the object reference back to value type',
      'Performance impact: Boxing causes heap allocations and garbage collection overhead',
      'Avoided by using Generics (`List<int>` instead of `ArrayList`)',
    ],
    modelAnswer:
      'Boxing and unboxing bridge value types with reference types:\n• Boxing: The implicit conversion of a value type to type `object` or to any interface implemented by that value type. The CLR allocates an object on the managed heap and copies the value into it:\n```csharp\nint num = 100;\nobject boxed = num; // Boxing (heap allocation occurs)\n```\n• Unboxing: The explicit conversion of an `object` reference back to its underlying value type. The CLR verifies the type and copies the value out:\n```csharp\nint unboxed = (int)boxed; // Unboxing\n```\nBoxing incurs performance and memory overhead. Generics (`List<T>`) were introduced to eliminate boxing in collections.',
  },
  {
    id: 'csharp-data-4',
    round: 4,
    roundTitle: 'Round 4: Data Types, Variables & Methods',
    category: 'Data Types & Variables',
    difficulty: 'Intermediate',
    question: 'What is nullable type?',
    expectedKeypoints: [
      'Allows value types to represent an undefined or null state (e.g. database NULL columns)',
      'Syntax: `int?` or `Nullable<int>`',
      'Provides properties: `.HasValue` and `.Value`',
      'Null-coalescing operators: `??` and `??=`',
    ],
    modelAnswer:
      'Normally, value types cannot be assigned `null`. A Nullable type allows a value type to hold its normal values plus a `null` value, which is very common when dealing with optional database values or API payloads.\n\nSyntax:\n```csharp\nint? age = null; // Equivalent to Nullable<int> age = null;\nif (age.HasValue) {\n    Console.WriteLine(age.Value);\n}\nint finalAge = age ?? 18; // Null-coalescing operator\n```',
  },
  {
    id: 'csharp-data-5',
    round: 4,
    roundTitle: 'Round 4: Data Types, Variables & Methods',
    category: 'Data Types & Variables',
    difficulty: 'Intermediate',
    question: 'What is the difference between var, dynamic, and object?',
    expectedKeypoints: [
      'var: Statically typed at compile-time by type inference; no runtime performance penalty',
      'object: Base class of all types in .NET; requires explicit casting and boxing for value types',
      'dynamic: Bypasses compile-time checking; resolved at runtime via DLR (Dynamic Language Runtime)',
    ],
    modelAnswer:
      'Comparison:\n1. `var`: Statically typed at compile time. The compiler inspects the initialization expression and infers the exact type. It is strongly typed with full IntelliSense and zero runtime overhead (`var x = 10;` is strictly an `int`).\n2. `object`: The fundamental base class of all types in .NET. Any type can be assigned to `object`, but accessing underlying members requires explicit casting, and value types undergo boxing/unboxing.\n3. `dynamic`: Introduced in C# 4.0 using the Dynamic Language Runtime (DLR). Type checking is skipped at compile time and performed completely at runtime. Misspelled properties will compile without errors but throw `RuntimeBinderException` at runtime.',
  },
  {
    id: 'csharp-data-6',
    round: 4,
    roundTitle: 'Round 4: Data Types, Variables & Methods',
    category: 'Data Types & Variables',
    difficulty: 'Beginner',
    question: 'What is type casting?',
    expectedKeypoints: [
      'Converting a variable from one data type to another',
      'Implicit casting: Automatically done when no data loss occurs (e.g. `int` to `double`)',
      'Explicit casting: Done manually using parentheses `(type)` when precision might be lost',
      'C# safe casting operators: `as` and `is` (pattern matching)',
    ],
    modelAnswer:
      'Type casting is assigning a value of one type to a variable of another type. In C#, there are two main categories:\n1. Implicit Casting: Safe conversions performed automatically by the compiler where no data loss will occur (e.g., `int myInt = 9; double myDouble = myInt;`).\n2. Explicit Casting: Manual conversions required when there is potential data truncation or runtime type incompatibility (e.g., `double d = 9.78; int i = (int)d; // 9`).\nAdditionally, C# provides safe casting keywords:\n• `as`: Attempts cast; returns `null` instead of throwing an exception if invalid.\n• `is`: Checks if an object is of a specific type (supports pattern matching).',
  },
  {
    id: 'csharp-data-7',
    round: 4,
    roundTitle: 'Round 4: Data Types, Variables & Methods',
    category: 'Data Types & Variables',
    difficulty: 'Beginner',
    question: 'What is const?',
    expectedKeypoints: [
      'Compile-time constant declared with the `const` keyword',
      'Must be initialized at the time of declaration with a compile-time constant expression',
      'Cannot be modified anywhere in code; implicitly static',
      'Evaluated and embedded directly into IL at compile time',
    ],
    modelAnswer:
      '`const` is used to declare a compile-time constant variable whose value is determined when the code is compiled and cannot ever be modified.\n\nRules:\n• It must be initialized at declaration: `public const double Pi = 3.14159;`\n• Its value must be a compile-time literal expression.\n• It is implicitly `static` (accessed via `ClassName.ConstantName`).\n• The compiler burns the value directly into the consuming assembly’s IL.',
  },
  {
    id: 'csharp-data-8',
    round: 4,
    roundTitle: 'Round 4: Data Types, Variables & Methods',
    category: 'Data Types & Variables',
    difficulty: 'Intermediate',
    question: 'What is readonly?',
    expectedKeypoints: [
      'Runtime constant declared with the `readonly` keyword',
      'Can be initialized either at declaration or inside the constructor of the class',
      'Can be an instance field or static field',
      'Value can depend on runtime calculations or constructor arguments',
    ],
    modelAnswer:
      '`readonly` is a modifier for fields in C# indicating that assignment to the field can only occur either as part of the declaration or within a constructor of the same class.\n\nCharacteristics:\n• It is evaluated at runtime, allowing its value to be passed into a constructor or computed dynamically.\n• Can be either instance-level or static (`static readonly`).\n• Prevents accidental mutation after the object is instantiated.',
  },
  {
    id: 'csharp-data-9',
    round: 4,
    roundTitle: 'Round 4: Data Types, Variables & Methods',
    category: 'Data Types & Variables',
    difficulty: 'Intermediate',
    question: 'Difference between const and readonly.',
    expectedKeypoints: [
      'Evaluation Time: const is compile-time; readonly is runtime',
      'Initialization: const only at declaration; readonly at declaration or inside constructors',
      'Modifiers: const cannot be static (implicitly static); readonly can be instance or static',
      'Assembly Versioning: const embeds literal value into calling assemblies; readonly references field dynamically',
    ],
    modelAnswer:
      'Key Differences:\n1. Timing: `const` is a compile-time constant; `readonly` is a runtime constant.\n2. Initialization: `const` must be initialized at declaration. `readonly` can be initialized at declaration OR inside constructors.\n3. Scope: `const` is implicitly static. `readonly` can be either an instance field or a static field (`static readonly`).\n4. Permitted Values: `const` only supports compile-time literals (primitives, strings). `readonly` supports any complex object instantiated at runtime (e.g. `new HttpClient()`).\n5. Cross-Assembly Safety: Changing a `const` in a shared library requires recompiling all consumer assemblies, whereas `readonly` reads the current value at runtime.',
  },
  {
    id: 'csharp-method-1',
    round: 4,
    roundTitle: 'Round 4: Data Types, Variables & Methods',
    category: 'Methods & Keywords',
    difficulty: 'Beginner',
    question: 'What is a method?',
    expectedKeypoints: [
      'A code block containing a series of statements that performs a specific operation',
      'Provides code modularity, reusability, and readability',
      'Consists of access modifier, return type, method name, parameter list, and method body',
    ],
    modelAnswer:
      'A method is a reusable block of code within a class or struct that contains a series of statements to execute a specific task or calculation. Methods accept input data via parameters and can return a value (or `void` if no value is returned). They promote clean architecture by breaking complex logic into manageable, testable components.',
  },
  {
    id: 'csharp-method-2',
    round: 4,
    roundTitle: 'Round 4: Data Types, Variables & Methods',
    category: 'Methods & Keywords',
    difficulty: 'Beginner',
    question: 'What are method parameters?',
    expectedKeypoints: [
      'Variables listed in the method declaration that receive values (arguments) when invoked',
      'Can be passed by value (default) or by reference (`ref`, `out`, `in`)',
      'Support optional parameters (default values) and `params` array for variable argument counts',
    ],
    modelAnswer:
      'Method parameters are variables defined in the method signature that specify the data required for the method to perform its work. When the method is invoked, the caller provides "arguments" to those parameters.\n\nIn C#, parameters can be passed by value (default copy), by reference (`ref`, `out`, `in`), with default values (optional parameters), or as a variable-length list of items using the `params` keyword.',
  },
  {
    id: 'csharp-method-3',
    round: 4,
    roundTitle: 'Round 4: Data Types, Variables & Methods',
    category: 'Methods & Keywords',
    difficulty: 'Intermediate',
    question: 'Difference between ref, out, and in.',
    expectedKeypoints: [
      'ref: Two-way passing. Variable must be initialized before passing; can be read and modified by method',
      'out: One-way output passing. Variable does NOT need initialization before passing; method MUST assign a value before returning',
      'in: Pass-by-reference for read-only efficiency. Variable must be initialized; method CANNOT modify it',
    ],
    modelAnswer:
      'All three pass variables by reference, but have different initialization and modification rules:\n1. `ref`: Must be initialized before being passed into the method. The method can read and modify the variable. Used for two-way data passing.\n2. `out`: Does not need to be initialized before calling the method. The called method is strictly REQUIRED to assign a value to it before returning. Commonly used for returning multiple values (e.g. `int.TryParse(s, out int result)`).\n3. `in`: Must be initialized before passing. Passed by reference for performance (avoiding copying large structs), but the called method CANNOT modify its value (read-only reference).',
  },
  {
    id: 'csharp-method-4',
    round: 4,
    roundTitle: 'Round 4: Data Types, Variables & Methods',
    category: 'Methods & Keywords',
    difficulty: 'Beginner',
    question: 'What is the this keyword?',
    expectedKeypoints: [
      'Refers to the current instance of the class',
      'Used to resolve naming ambiguity between parameters and fields',
      'Used to pass the current instance to other methods or indexers',
      'Used to invoke extension methods and constructor chaining (`this(...)`)',
    ],
    modelAnswer:
      'The `this` keyword refers to the current instance of the class in which it appears. It is used to:\n1. Disambiguate between class fields and method parameters of the same name: `this.name = name;`.\n2. Chain constructors within the same class: `public Car(string model) : this(model, 2024) {}`.\n3. Pass the current object as an argument to another method: `helper.Process(this);`.\n4. Define extension methods by prefixing the first parameter (`public static void Log(this string message)`).',
  },
  {
    id: 'csharp-method-5',
    round: 4,
    roundTitle: 'Round 4: Data Types, Variables & Methods',
    category: 'Methods & Keywords',
    difficulty: 'Beginner',
    question: 'What is the base keyword?',
    expectedKeypoints: [
      'Used to access members (methods, properties) of the base class from within a derived class',
      'Used to call a base class constructor from a derived class constructor: `: base(...)` ',
      'Used to invoke the overridden base class method implementation: `base.DoWork()`',
    ],
    modelAnswer:
      'The `base` keyword is used within a derived class to access members of the parent (base) class.\n\nTwo primary uses:\n1. Constructor Chaining: Invoking the base class constructor when instantiating the child class:\n```csharp\npublic Dog(string name) : base(name) {}\n```\n2. Calling Overridden Base Methods: Invoking the original base method from an overridden method:\n```csharp\npublic override void Speak() {\n    base.Speak(); // Call base implementation\n    Console.WriteLine("Bark!");\n}\n```',
  },
  {
    id: 'csharp-method-6',
    round: 4,
    roundTitle: 'Round 4: Data Types, Variables & Methods',
    category: 'Methods & Keywords',
    difficulty: 'Beginner',
    question: 'What is the static keyword?',
    expectedKeypoints: [
      'Declares members that belong to the type itself rather than to a specific object instance',
      'Accessed directly via class name without instantiating an object (`Math.Sqrt`)',
      'Shared across all instances of a class; lives for the lifetime of the application domain',
      'Can be applied to classes, methods, fields, properties, constructors, and operators',
    ],
    modelAnswer:
      'The `static` keyword declares members that belong to the class type itself, rather than to any specific instance of that class. Static members are accessed directly via the class name (e.g. `Math.Sqrt(25)` or `DateTime.UtcNow`). Only one copy of a static member exists in memory, shared across all instances for the lifetime of the application domain.',
  },
  {
    id: 'csharp-method-7',
    round: 4,
    roundTitle: 'Round 4: Data Types, Variables & Methods',
    category: 'Methods & Keywords',
    difficulty: 'Intermediate',
    question: 'What is the virtual keyword?',
    expectedKeypoints: [
      'Declares a method, property, or indexer in a base class that CAN be overridden by derived classes',
      'Provides a default implementation that child classes can choose to replace or extend',
      'Enables runtime polymorphism',
    ],
    modelAnswer:
      'The `virtual` keyword is used in a base class method, property, or event declaration to indicate that it has a default implementation, but can be overridden by any derived class using the `override` keyword.\n\nIf a derived class does not override the virtual method, calling it invokes the base class implementation. It enables dynamic polymorphism.',
  },
  {
    id: 'csharp-method-8',
    round: 4,
    roundTitle: 'Round 4: Data Types, Variables & Methods',
    category: 'Methods & Keywords',
    difficulty: 'Intermediate',
    question: 'What is the override keyword?',
    expectedKeypoints: [
      'Extends or modifies the abstract or virtual implementation of an inherited method, property, or event',
      'Must have identical method signature and return type as the base member',
      'Enables dynamic method dispatch at runtime',
    ],
    modelAnswer:
      'The `override` modifier is required in a derived class to extend or replace the implementation of an inherited method, property, or indexer that was declared as `virtual` or `abstract` in the base class. At runtime, the CLR checks the actual object type and calls the overridden version even if invoked through a base class reference.',
  },
  {
    id: 'csharp-method-9',
    round: 4,
    roundTitle: 'Round 4: Data Types, Variables & Methods',
    category: 'Methods & Keywords',
    difficulty: 'Intermediate',
    question: 'What is the sealed keyword?',
    expectedKeypoints: [
      'When applied to a class: prevents other classes from inheriting from it',
      'When applied to an overridden method: prevents further derived classes from overriding it again',
      'Provides security, prevents architectural misuse, and can offer minor JIT devirtualization optimizations',
      'Example: `System.String` is a sealed class',
    ],
    modelAnswer:
      'The `sealed` keyword prevents inheritance or further overriding:\n1. Sealed Class: Applied to a class (`public sealed class PaymentProcessor`), it prevents any other class from inheriting from it. For example, `System.String` is sealed for security and immutability.\n2. Sealed Method: When applied to an overridden method in a derived class (`public sealed override void Process()`), it allows the class to override the method but blocks any subsequent subclasses from overriding it further.',
  },

  // ==========================================
  // ROUND 5: COLLECTIONS, GENERICS & EXCEPTIONS
  // ==========================================
  {
    id: 'csharp-col-1',
    round: 5,
    roundTitle: 'Round 5: Collections, Generics & Exceptions',
    category: 'Collections',
    difficulty: 'Beginner',
    question: 'What are collections in C#?',
    expectedKeypoints: [
      'Data structures designed to store, manage, and manipulate groups of related objects',
      'Non-generic collections (older, untyped in `System.Collections` like `ArrayList`, `Hashtable`)',
      'Generic collections (type-safe, performant in `System.Collections.Generic` like `List<T>`, `Dictionary<TKey, TValue>`)',
      'Concurrent collections for multi-threaded safety in `System.Collections.Concurrent`',
    ],
    modelAnswer:
      'Collections in C# are specialized data structures designed to store, organize, and manipulate groups of related objects dynamically. Unlike fixed-size arrays, most collections can dynamically grow and shrink.\n\nThey exist in three primary namespaces:\n1. `System.Collections.Generic` (Modern, recommended): Type-safe collections like `List<T>`, `Dictionary<TKey, TValue>`, `HashSet<T>`, `Queue<T>`, `Stack<T>`.\n2. `System.Collections` (Legacy non-generic): Stored everything as `object` (`ArrayList`, `Hashtable`), causing boxing overhead.\n3. `System.Collections.Concurrent`: Thread-safe collections like `ConcurrentDictionary<TKey, TValue>` and `ConcurrentQueue<T>`.',
  },
  {
    id: 'csharp-col-2',
    round: 5,
    roundTitle: 'Round 5: Collections, Generics & Exceptions',
    category: 'Collections',
    difficulty: 'Intermediate',
    question: 'Difference between Array and ArrayList.',
    expectedKeypoints: [
      'Type Safety: Array is strongly typed (`int[]`); ArrayList is non-generic and stores everything as `object`',
      'Sizing: Array has a fixed size defined at allocation; ArrayList dynamically resizes',
      'Performance: Array has no boxing overhead for value types; ArrayList causes boxing/unboxing overhead',
      'Namespace: Array is in `System`; ArrayList is in `System.Collections` (legacy)',
    ],
    modelAnswer:
      'Differences:\n1. Type Safety: An Array is strongly typed (`string[]` only accepts strings). An `ArrayList` stores items as `System.Object`, meaning it can accept mixed types, sacrificing compile-time type safety.\n2. Size: Arrays have a fixed size fixed upon initialization. An `ArrayList` dynamically expands its capacity as items are added.\n3. Performance: Arrays avoid boxing/unboxing for value types. `ArrayList` boxes every value type (like `int`), degrading performance and creating GC pressure.\nNote: `List<T>` has superseded `ArrayList` in modern C#.',
  },
  {
    id: 'csharp-col-3',
    round: 5,
    roundTitle: 'Round 5: Collections, Generics & Exceptions',
    category: 'Collections',
    difficulty: 'Intermediate',
    question: 'Difference between List<T> and Array.',
    expectedKeypoints: [
      'Sizing: Array is fixed-length; List<T> is dynamically resizable',
      'Underlying implementation: List<T> internally wraps an array that doubles in capacity when full',
      'Functionality: List<T> has rich built-in methods (Add, Remove, Insert, Find, Sort)',
      'Performance: Raw arrays have slightly lower memory overhead and are ideal when fixed bounds are known',
    ],
    modelAnswer:
      'Comparison:\n1. Length Flexibility: An Array (`T[]`) has a fixed length set at creation. `List<T>` is dynamically sized—you can call `.Add()`, `.Remove()`, etc., without worrying about bounds.\n2. Internal Mechanics: `List<T>` is built on top of an internal array. When the capacity is exceeded, it allocates a new array of double capacity and copies the elements over.\n3. Built-in Methods: `List<T>` provides convenient methods like `.AddRange()`, `.RemoveAt()`, `.IndexOf()`, and LINQ extensions.\n4. When to Use: Use arrays when working with fixed-size buffers or performance-critical raw memory; use `List<T>` for everyday application logic needing flexible collections.',
  },
  {
    id: 'csharp-col-4',
    round: 5,
    roundTitle: 'Round 5: Collections, Generics & Exceptions',
    category: 'Collections',
    difficulty: 'Intermediate',
    question: 'What is a Dictionary?',
    expectedKeypoints: [
      'A generic collection (`Dictionary<TKey, TValue>`) storing data as Key-Value pairs',
      'Keys must be unique and non-null; values can be duplicates',
      'Provides average O(1) time complexity for lookups, insertions, and deletions via hash table',
      'Located in `System.Collections.Generic`',
    ],
    modelAnswer:
      'A `Dictionary<TKey, TValue>` is a generic collection that stores associations of unique Keys and corresponding Values. It is implemented internally as a hash table, offering near O(1) constant time complexity for key lookups, insertions, and deletions.\n\nKey rules:\n• Every key must be unique; inserting a duplicate key with `.Add()` throws `ArgumentException` (use indexer `dict[key] = val` to overwrite).\n• Keys cannot be `null` for reference types.\n```csharp\nvar users = new Dictionary<int, string>();\nusers.Add(1, "Alice");\nstring name = users[1]; // O(1) lookup\n```',
  },
  {
    id: 'csharp-col-5',
    round: 5,
    roundTitle: 'Round 5: Collections, Generics & Exceptions',
    category: 'Collections',
    difficulty: 'Intermediate',
    question: 'Difference between List, Dictionary, HashSet, and Queue.',
    expectedKeypoints: [
      'List<T>: Ordered, index-based collection allowing duplicates; O(1) indexed lookup',
      'Dictionary<TKey, TValue>: Key-value pair collection with unique keys and fast O(1) lookup by key',
      'HashSet<T>: Unordered collection containing only UNIQUE elements; high performance set operations (Union, Intersect) and O(1) lookup',
      'Queue<T>: First-In-First-Out (FIFO) collection with Enqueue and Dequeue operations',
    ],
    modelAnswer:
      'Core distinctions:\n1. `List<T>`: Ordered, zero-indexed collection. Allows duplicates. Great for sequentially ordered items and index lookups (`list[0]`).\n2. `Dictionary<TKey, TValue>`: Stores Key-Value pairs with unique keys. Provides instantaneous O(1) lookups by key.\n3. `HashSet<T>`: Unordered collection that guarantees unique items (no duplicates). Provides O(1) lookup (`Contains`) and mathematical set operations (IntersectWith, UnionWith).\n4. `Queue<T>`: FIFO (First-In, First-Out) data structure. Items enter at the back via `Enqueue()` and exit at the front via `Dequeue()`. Ideal for task processing pipelines.',
  },
  {
    id: 'csharp-col-6',
    round: 5,
    roundTitle: 'Round 5: Collections, Generics & Exceptions',
    category: 'Collections',
    difficulty: 'Intermediate',
    question: 'What are generics?',
    expectedKeypoints: [
      'Language feature allowing classes, interfaces, and methods to be parameterized with a type placeholder `<T>`',
      'Introduced in C# 2.0 to provide type safety without code duplication',
      'Avoids boxing and unboxing of value types',
      'Allows generic constraints (`where T : class`, `where T : new()`)',
    ],
    modelAnswer:
      'Generics allow you to define classes, interfaces, methods, and delegates with type parameters (commonly `<T>`). The actual data type is specified when the class or method is instantiated or called by the client code.\n\nExample:\n```csharp\npublic class Repository<T> where T : class {\n    public T GetById(int id) { /* ... */ }\n}\n```',
  },
  {
    id: 'csharp-col-7',
    round: 5,
    roundTitle: 'Round 5: Collections, Generics & Exceptions',
    category: 'Collections',
    difficulty: 'Intermediate',
    question: 'Why are generics used?',
    expectedKeypoints: [
      'Compile-time Type Safety: Detect type mismatches during compilation instead of runtime InvalidCastException',
      'Performance: Eliminates costly boxing and unboxing operations for value types',
      'Code Reusability: Write an algorithm or data structure once and use it across any type',
      'Clean Code: Avoids ugly typecasting code throughout the application',
    ],
    modelAnswer:
      'Generics are used for three crucial reasons:\n1. Type Safety: Catches type mismatches at compile time rather than throwing runtime exceptions (`InvalidCastException`).\n2. Performance: Eliminates boxing/unboxing overhead when storing value types like integers or structs in collections.\n3. Code Reusability: You can author a single, robust data structure (like a cache, stack, or repository) and reuse it across diverse models (`Repository<Customer>`, `Repository<Order>`) without duplicating code.',
  },
  {
    id: 'csharp-exc-1',
    round: 5,
    roundTitle: 'Round 5: Collections, Generics & Exceptions',
    category: 'Exception Handling',
    difficulty: 'Beginner',
    question: 'What is exception handling?',
    expectedKeypoints: [
      'Mechanism to handle runtime errors or abnormal conditions gracefully without crashing the application',
      'Uses keywords: `try`, `catch`, `finally`, and `throw`',
      'Enables error logging, resource cleanup, and meaningful feedback to users',
    ],
    modelAnswer:
      'Exception handling is a structured programming mechanism designed to intercept and manage runtime errors or unexpected conditions gracefully, preventing abrupt application crashes. In C#, it is implemented using the `try`, `catch`, `finally`, and `throw` keywords. It allows systems to log diagnostic information, clean up unmanaged resources, and return user-friendly errors.',
  },
  {
    id: 'csharp-exc-2',
    round: 5,
    roundTitle: 'Round 5: Collections, Generics & Exceptions',
    category: 'Exception Handling',
    difficulty: 'Beginner',
    question: 'What are try, catch, and finally?',
    expectedKeypoints: [
      'try: Block containing code that might throw an exception',
      'catch: Block that handles the thrown exception; can catch specific types or filter with `when`',
      'finally: Block that ALWAYS executes regardless of whether an exception occurred or not (used for cleanup)',
    ],
    modelAnswer:
      'The three blocks work together:\n• `try`: Contains code that could potentially throw an exception during execution.\n• `catch`: Executes if an exception is thrown inside the `try` block. You can specify different catch blocks for specific exception types (e.g. `FileNotFoundException`, `SqlException`) or use exception filters (`catch (Exception ex) when (ex.HResult == ...)`) to handle specific conditions.\n• `finally`: Executes unconditionally—whether an exception was thrown, caught, or not thrown at all. It is primarily used to close file streams, database connections, and release unmanaged resources.',
  },
  {
    id: 'csharp-exc-3',
    round: 5,
    roundTitle: 'Round 5: Collections, Generics & Exceptions',
    category: 'Exception Handling',
    difficulty: 'Intermediate',
    question: 'What is the difference between throw and throw ex?',
    expectedKeypoints: [
      '`throw;` preserves the original stack trace of the exception',
      '`throw ex;` resets the stack trace to the current method, losing the original origin point of the bug',
      'Critical interview question: always use `throw;` when re-throwing',
    ],
    modelAnswer:
      'This is one of the most critical C# questions:\n• `throw;`: Re-throws the existing exception while PRESERVING the original stack trace. This allows developers to see the exact line of code where the error originally occurred.\n• `throw ex;`: Re-throws the exception but RESETS the stack trace to the current line where `throw ex` is executed. The original call stack is wiped out, making root-cause debugging significantly harder.\nAlways prefer `throw;` when re-throwing caught exceptions.',
  },
  {
    id: 'csharp-exc-4',
    round: 5,
    roundTitle: 'Round 5: Collections, Generics & Exceptions',
    category: 'Exception Handling',
    difficulty: 'Intermediate',
    question: 'What is a custom exception?',
    expectedKeypoints: [
      'User-defined exception class created by inheriting from `System.Exception`',
      'Used to represent domain-specific business rule violations (e.g. `InsufficientFundsException`)',
      'Standard practice: provide default, message, and inner-exception constructors',
    ],
    modelAnswer:
      'A custom exception is a user-defined exception class designed to represent domain-specific error conditions that standard .NET exceptions do not adequately describe. Custom exceptions should inherit from `System.Exception` and follow standard constructor conventions:\n\n```csharp\npublic class InsufficientFundsException : Exception {\n    public InsufficientFundsException() : base() {}\n    public InsufficientFundsException(string message) : base(message) {}\n    public InsufficientFundsException(string message, Exception inner) : base(message, inner) {}\n}\n```',
  },
  {
    id: 'csharp-exc-5',
    round: 5,
    roundTitle: 'Round 5: Collections, Generics & Exceptions',
    category: 'Exception Handling',
    difficulty: 'Beginner',
    question: 'What is the difference between compile-time and runtime errors?',
    expectedKeypoints: [
      'Compile-time errors: Syntax errors, type mismatches, missing semicolons detected by compiler preventing build',
      'Runtime errors: Occur while the application is running (e.g. NullReferenceException, DivideByZeroException, network failure)',
      'Compile-time errors prevent deployment; runtime errors require defensive coding and exception handling',
    ],
    modelAnswer:
      'Differences:\n1. Compile-Time Errors: Detected by the compiler before the program can run. They include syntax errors, type mismatches, missing braces, or referencing non-existent methods. The build fails and no executable is produced.\n2. Runtime Errors: Occur while the application is running after successful compilation. Examples include `NullReferenceException`, database connection timeouts, out-of-memory errors, and division by zero. They must be anticipated and handled with validation and `try-catch` blocks.',
  },

  // ==========================================
  // ROUND 6: LINQ — FREQUENTLY ASKED
  // ==========================================
  {
    id: 'csharp-linq-1',
    round: 6,
    roundTitle: 'Round 6: LINQ (Frequently Asked)',
    category: 'LINQ',
    difficulty: 'Beginner',
    question: 'What is LINQ?',
    expectedKeypoints: [
      'Language Integrated Query: native query capability built directly into C#',
      'Queries data from diverse sources using a unified, consistent syntax',
      'LINQ to Objects, LINQ to Entities (EF Core), LINQ to XML',
      'Supports Query Syntax (`from x in list where ... select x`) and Method/Fluent Syntax (`list.Where(...).Select(...)`)',
    ],
    modelAnswer:
      'LINQ (Language Integrated Query) is a powerful feature introduced in .NET 3.5 that brings native declarative query capabilities directly into C#. It allows developers to query, filter, sort, transform, and project data from diverse sources (in-memory collections, databases via EF Core, XML files, JSON) using a uniform syntax with full compile-time type checking and IntelliSense.',
  },
  {
    id: 'csharp-linq-2',
    round: 6,
    roundTitle: 'Round 6: LINQ (Frequently Asked)',
    category: 'LINQ',
    difficulty: 'Beginner',
    question: 'Why is LINQ used?',
    expectedKeypoints: [
      'Declarative code: Express what data you want rather than writing complex imperative loops',
      'Compile-time type checking and IDE IntelliSense support',
      'Uniform query syntax across memory, databases, and XML',
      'Massively improves readability and reduces boilerplate filtering/sorting loops',
    ],
    modelAnswer:
      'LINQ is widely used because:\n1. Readability & Brevity: Eliminates nested `foreach` loops and mutable state by expressing data transformations declaratively.\n2. Compile-Time Safety: Queries are checked by the C# compiler, catching typos in property names immediately.\n3. Consistency: You use the same query methods (`Where`, `Select`, `OrderBy`) whether querying an array in memory or querying millions of rows via Entity Framework Core.',
  },
  {
    id: 'csharp-linq-3',
    round: 6,
    roundTitle: 'Round 6: LINQ (Frequently Asked)',
    category: 'LINQ',
    difficulty: 'Intermediate',
    question: 'What is the difference between Where() and Select()?',
    expectedKeypoints: [
      'Where(): Filtering operator; returns elements that satisfy a boolean predicate',
      'Select(): Projection operator; transforms each element into a new shape, type, or value',
      'Where filters the count of elements; Select transforms the type/structure of elements',
    ],
    modelAnswer:
      'The difference lies between filtering and projection:\n• `Where()`: A filtering operator that evaluates each element against a boolean condition (predicate) and returns only elements matching that condition. It does not alter the shape of the elements.\n• `Select()`: A projection/transformation operator that transforms each element into a new form (e.g. extracting a single property or mapping an Entity to a DTO).\n\n```csharp\n// Filter users over 18, project to their emails\nvar adultEmails = users.Where(u => u.Age >= 18).Select(u => u.Email);\n```',
  },
  {
    id: 'csharp-linq-4',
    round: 6,
    roundTitle: 'Round 6: LINQ (Frequently Asked)',
    category: 'LINQ',
    difficulty: 'Intermediate',
    question: 'What is First() vs FirstOrDefault()?',
    expectedKeypoints: [
      'First(): Returns the first element matching condition; throws `InvalidOperationException` if sequence is empty or no match is found',
      'FirstOrDefault(): Returns the first matching element, or the default value of the type (e.g. `null` for objects, `0` for int) if no match is found',
      'Use FirstOrDefault() when the element might not exist to avoid application exceptions',
    ],
    modelAnswer:
      'Behavior comparison:\n• `First()`: Returns the first matching element. If no element matches (or the collection is completely empty), it throws an `InvalidOperationException`.\n• `FirstOrDefault()`: Returns the first matching element, but if no element is found, it returns the type\'s default value (`null` for reference types, `0` for numeric value types) without throwing an exception.\n\nUse `FirstOrDefault()` whenever it is possible for a matching item to not exist, followed by a null check.',
  },
  {
    id: 'csharp-linq-5',
    round: 6,
    roundTitle: 'Round 6: LINQ (Frequently Asked)',
    category: 'LINQ',
    difficulty: 'Intermediate',
    question: 'What is Single() vs SingleOrDefault()?',
    expectedKeypoints: [
      'Single(): Expects EXACTLY ONE element; throws if 0 elements or MORE than 1 element exists',
      'SingleOrDefault(): Returns the single element or default if 0 exist; throws if MORE than 1 element exists',
      'Performance: Both must enumerate the collection past the first element to verify uniqueness, unlike First()',
    ],
    modelAnswer:
      'Behavior comparison:\n• `Single()`: Returns the single element of a sequence. It throws an `InvalidOperationException` if there are ZERO elements OR if there are MULTIPLE (2+) elements matching the predicate.\n• `SingleOrDefault()`: Returns the single element or the default value (`null`) if ZERO elements match. However, it still THROWS an exception if MORE THAN ONE element matches.\n\nUnlike `First()`, both `Single()` and `SingleOrDefault()` must check beyond the first result to verify that no second matching item exists.',
  },
  {
    id: 'csharp-linq-6',
    round: 6,
    roundTitle: 'Round 6: LINQ (Frequently Asked)',
    category: 'LINQ',
    difficulty: 'Beginner',
    question: 'What is OrderBy()?',
    expectedKeypoints: [
      'LINQ sorting operator that sorts elements in ascending order based on a specified key',
      'Returns an `IOrderedEnumerable<T>`',
      'Accompanied by `OrderByDescending()`, and `ThenBy()` / `ThenByDescending()` for secondary sorting keys',
    ],
    modelAnswer:
      '`OrderBy()` is a LINQ operator that sorts the elements of a sequence in ascending order according to a designated key selector:\n\n```csharp\nvar sortedUsers = users.OrderBy(u => u.LastName).ThenBy(u => u.FirstName);\n```\nIt returns an `IOrderedEnumerable<T>`, which enables the chaining of `ThenBy()` or `ThenByDescending()` to perform multi-level sorting.',
  },
  {
    id: 'csharp-linq-7',
    round: 6,
    roundTitle: 'Round 6: LINQ (Frequently Asked)',
    category: 'LINQ',
    difficulty: 'Intermediate',
    question: 'What is GroupBy()?',
    expectedKeypoints: [
      'Groups elements of a sequence that share a common key into an `IEnumerable<IGrouping<TKey, TElement>>`',
      'Each grouping has a `.Key` property and contains an enumerable collection of matching items',
      'Equivalent to SQL `GROUP BY` clause',
    ],
    modelAnswer:
      '`GroupBy()` groups the elements of a collection that share a common key, returning an `IEnumerable<IGrouping<TKey, TElement>>`. Each group contains a `.Key` property and acts as an enumerable of items belonging to that key:\n\n```csharp\nvar employeesByDept = employees.GroupBy(e => e.Department);\nforeach (var group in employeesByDept) {\n    Console.WriteLine($"Department: {group.Key}, Count: {group.Count()}");\n}\n```',
  },
  {
    id: 'csharp-linq-8',
    round: 6,
    roundTitle: 'Round 6: LINQ (Frequently Asked)',
    category: 'LINQ',
    difficulty: 'Advanced',
    question: 'What is deferred execution in LINQ?',
    expectedKeypoints: [
      'Query definition is not evaluated when constructed; execution is delayed until the data is actually iterated',
      'Triggered by enumeration: `foreach`, `.ToList()`, `.ToArray()`, `.Count()`, `.First()`',
      'Allows queries to be composed modularly and reflect late changes to the underlying source data',
      'Risk of multiple execution: enumerating multiple times re-runs the query each time',
    ],
    modelAnswer:
      'Deferred execution means that declaring a LINQ query does NOT immediately execute the query or fetch data. Instead, the query expression is stored and execution is postponed until the sequence is actually enumerated.\n\nExecution triggers include:\n• Calling `.ToList()`, `.ToArray()`, `.ToDictionary()`\n• Calling aggregate methods like `.Count()`, `.Sum()`, `.First()`\n• Iterating via a `foreach` loop\n\nBenefit: Queries can be incrementally built and optimized.\nRisk: If you iterate the query multiple times without calling `.ToList()`, the entire query (and underlying database call) will execute repeatedly.',
  },

  // ==========================================
  // ROUND 7: .NET / ASP.NET CORE & WEB API
  // ==========================================
  {
    id: 'csharp-asp-1',
    round: 7,
    roundTitle: 'Round 7: .NET / ASP.NET Core & Web API',
    category: '.NET / ASP.NET Core',
    difficulty: 'Beginner',
    question: 'What is ASP.NET Core?',
    expectedKeypoints: [
      'Cross-platform, high-performance, open-source framework for building modern cloud-enabled web apps and APIs',
      'Successor to ASP.NET running on Windows, Linux, and macOS',
      'Features modular middleware pipeline, built-in Dependency Injection, asynchronous architecture, and Kestrel web server',
    ],
    modelAnswer:
      'ASP.NET Core is a modern, cross-platform, open-source, and high-performance framework created by Microsoft for building cloud-connected web applications, RESTful APIs, microservices, and real-time apps. It is a ground-up redesign of traditional ASP.NET that runs cross-platform (Linux, Windows, macOS), features built-in dependency injection, utilizes the lightning-fast Kestrel web server, and uses a composable middleware request pipeline.',
  },
  {
    id: 'csharp-asp-2',
    round: 7,
    roundTitle: 'Round 7: .NET / ASP.NET Core & Web API',
    category: '.NET / ASP.NET Core',
    difficulty: 'Intermediate',
    question: 'Difference between .NET Framework and .NET Core/.NET.',
    expectedKeypoints: [
      'Cross-Platform: .NET Framework is Windows-only; .NET Core/.NET is fully cross-platform (Windows, Linux, macOS)',
      'Performance: .NET Core/.NET is significantly faster with optimized runtime, memory footprint, and Span<T>',
      'Deployment: .NET Core supports side-by-side and self-contained deployments; .NET Framework is machine-wide',
      'Open Source: .NET Core/.NET is open-source on GitHub; .NET Framework is proprietary Windows component',
    ],
    modelAnswer:
      'Key differences:\n1. Platform Support: .NET Framework is Windows-only and tied to the Windows OS. .NET Core (and unified .NET 5/6/7/8) is cross-platform, running on Linux, macOS, and Docker containers.\n2. Performance & Architecture: Modern .NET is re-architected for modularity and high throughput, featuring memory optimizations like `Span<T>` and fast HTTP pipelines.\n3. Deployment Model: .NET Framework installs machine-wide. Modern .NET supports self-contained deployments where the runtime is bundled directly with the application.\n4. Open Source: Modern .NET is actively maintained as an open-source project by Microsoft and the community.',
  },
  {
    id: 'csharp-asp-3',
    round: 7,
    roundTitle: 'Round 7: .NET / ASP.NET Core & Web API',
    category: '.NET / ASP.NET Core',
    difficulty: 'Intermediate',
    question: 'What is middleware?',
    expectedKeypoints: [
      'Software components assembled into an application pipeline to handle HTTP requests and responses',
      'Each component chooses whether to pass the request to the next component using `next()` or short-circuit',
      'Common middleware: Authentication, Authorization, Routing, CORS, Exception Handling, Static Files',
      'Configured in `Program.cs` via `app.UseMiddleware<T>()`',
    ],
    modelAnswer:
      'Middleware in ASP.NET Core is software assembled into the application request processing pipeline to handle HTTP requests and responses. Each middleware component can:\n1. Execute logic before passing the request to the next component.\n2. Choose whether to invoke the next middleware component using `next()` or short-circuit the pipeline.\n3. Execute logic after the next component has returned (handling response).\n\nExamples configured in `Program.cs` include `app.UseExceptionHandler()`, `app.UseHttpsRedirection()`, `app.UseCors()`, `app.UseAuthentication()`, and `app.UseAuthorization()`.',
  },
  {
    id: 'csharp-asp-4',
    round: 7,
    roundTitle: 'Round 7: .NET / ASP.NET Core & Web API',
    category: '.NET / ASP.NET Core',
    difficulty: 'Intermediate',
    question: 'What is dependency injection?',
    expectedKeypoints: [
      'A software design pattern achieving Inversion of Control (IoC) between classes and their dependencies',
      'Objects receive their dependencies from an external container rather than creating them directly via `new`',
      'Promotes loose coupling, code maintainability, and testability (mocking)',
      'Built natively into ASP.NET Core via `IServiceCollection`',
    ],
    modelAnswer:
      'Dependency Injection (DI) is a software design pattern used to achieve Inversion of Control (IoC). Instead of a class directly instantiating its dependencies using `new` (tight coupling), dependencies are supplied ("injected") into the class from the outside, usually via its constructor.\n\nASP.NET Core has a built-in IoC container. DI decouples services, simplifies configuration, and makes unit testing effortless by allowing mock dependencies to be supplied in tests.',
  },
  {
    id: 'csharp-asp-5',
    round: 7,
    roundTitle: 'Round 7: .NET / ASP.NET Core & Web API',
    category: '.NET / ASP.NET Core',
    difficulty: 'Intermediate',
    question: 'What are the different types of dependency injection?',
    expectedKeypoints: [
      'Transient: New instance created every time it is requested (`services.AddTransient<T>()`)',
      'Scoped: New instance created once per client HTTP request (`services.AddScoped<T>()`)',
      'Singleton: Single instance created the first time requested and shared application-wide (`services.AddSingleton<T>()`)',
    ],
    modelAnswer:
      'ASP.NET Core provides three built-in service lifetimes:\n1. Transient (`AddTransient`): A new instance is created every single time it is requested from the service container. Best for lightweight, stateless services.\n2. Scoped (`AddScoped`): A single instance is created once per client HTTP request cycle and shared across that request. Essential for database contexts like `DbContext` to ensure all operations within a request share the same transaction.\n3. Singleton (`AddSingleton`): A single instance is created the first time it is requested and remains in memory for the entire application lifetime. Ideal for caching services or configuration singletons.',
  },
  {
    id: 'csharp-asp-6',
    round: 7,
    roundTitle: 'Round 7: .NET / ASP.NET Core & Web API',
    category: '.NET / ASP.NET Core',
    difficulty: 'Beginner',
    question: 'What is routing?',
    expectedKeypoints: [
      'The process of matching incoming HTTP request URLs and verbs to specific endpoint handlers or controller actions',
      'Conventional Routing: Routes defined by URL templates in `Program.cs`',
      'Attribute Routing: Routes defined directly on controllers/actions using attributes like `[Route("api/[controller]")]` and `[HttpGet("{id}")]`',
    ],
    modelAnswer:
      'Routing is the mechanism in ASP.NET Core that inspects incoming HTTP request URLs and HTTP methods (GET, POST, etc.) and dispatches them to the corresponding controller action or minimal API endpoint.\n\nTwo main types:\n• Attribute Routing (Preferred for APIs): Defined directly on controllers and actions using attributes: `[Route("api/[controller]")]` and `[HttpGet("{id}")]`.\n• Conventional Routing: Defined globally in `Program.cs` using templates like `{controller=Home}/{action=Index}/{id?}`.',
  },
  {
    id: 'csharp-asp-7',
    round: 7,
    roundTitle: 'Round 7: .NET / ASP.NET Core & Web API',
    category: '.NET / ASP.NET Core',
    difficulty: 'Beginner',
    question: 'What is Web API?',
    expectedKeypoints: [
      'A framework for building HTTP-based services accessible by browsers, mobile apps, and other services',
      'Returns raw structured data (typically JSON or XML) rather than rendering HTML views',
      'Uses controllers inheriting from `ControllerBase` or Minimal APIs',
    ],
    modelAnswer:
      'ASP.NET Core Web API is a framework for building HTTP services that transmit data rather than rendered HTML web pages. It communicates with clients (browsers, mobile applications, IoT devices, microservices) using standard HTTP protocols and returns formatted data payloads, predominantly JSON or XML. Controllers typically inherit from `ControllerBase` and are decorated with `[ApiController]`.',
  },
  {
    id: 'csharp-asp-8',
    round: 7,
    roundTitle: 'Round 7: .NET / ASP.NET Core & Web API',
    category: '.NET / ASP.NET Core',
    difficulty: 'Intermediate',
    question: 'What is REST API?',
    expectedKeypoints: [
      'Representational State Transfer architectural style for designing networked applications',
      'Stateless communication: each request contains all context needed to process it',
      'Resource-oriented with standard HTTP methods (GET, POST, PUT, DELETE)',
      'Uniform interface, client-server separation, and cacheability',
    ],
    modelAnswer:
      'A REST (Representational State Transfer) API is an architectural style for building distributed web services based on standard web standards. Core principles of REST include:\n1. Statelessness: Each request from client to server must contain all necessary information; the server stores no client session context.\n2. Resource-Based: Everything is treated as a resource identified by URIs (e.g., `/api/orders/123`).\n3. Standard HTTP Methods: Manipulates resources using standard HTTP verbs (GET, POST, PUT, PATCH, DELETE).\n4. Uniform Interface & Representations: Data is exchanged in standardized formats like JSON.',
  },
  {
    id: 'csharp-asp-9',
    round: 7,
    roundTitle: 'Round 7: .NET / ASP.NET Core & Web API',
    category: '.NET / ASP.NET Core',
    difficulty: 'Beginner',
    question: 'What are HTTP methods: GET, POST, PUT, PATCH, DELETE?',
    expectedKeypoints: [
      'GET: Retrieve a resource without modifying state (Safe and Idempotent)',
      'POST: Create a new resource on the server (Not Idempotent)',
      'PUT: Replace/update an entire resource completely (Idempotent)',
      'PATCH: Partially update specific fields of a resource',
      'DELETE: Remove a specified resource (Idempotent)',
    ],
    modelAnswer:
      'Summary of HTTP methods:\n• GET: Fetches data from the server. Safe and idempotent (never mutates server state).\n• POST: Submits data to create a new resource on the server.\n• PUT: Replaces an entire existing resource with the submitted payload (idempotent—calling it multiple times has the same outcome).\n• PATCH: Partially updates specified fields of an existing resource without replacing the entire entity.\n• DELETE: Removes the specified resource from the server (idempotent).',
  },
  {
    id: 'csharp-asp-10',
    round: 7,
    roundTitle: 'Round 7: .NET / ASP.NET Core & Web API',
    category: '.NET / ASP.NET Core',
    difficulty: 'Intermediate',
    question: 'What is Entity Framework Core?',
    expectedKeypoints: [
      'Modern, lightweight, cross-platform Object-Relational Mapper (ORM) for .NET',
      'Enables developers to interact with relational databases using strongly typed C# domain objects',
      'Translates LINQ queries into native SQL queries',
      'Supports database migrations, change tracking, and multiple database providers (SQL Server, PostgreSQL, SQLite)',
    ],
    modelAnswer:
      'Entity Framework Core (EF Core) is a lightweight, cross-platform, open-source Object-Relational Mapper (ORM) for .NET. It abstracts database interactions by mapping database tables to C# classes (`DbSet<T>`) and columns to properties.\n\nKey features:\n• Developers write LINQ queries which EF Core translates into optimized SQL.\n• Change Tracker automatically detects modifications to entities.\n• Migrations manage database schema evolution in code.\n• Supports providers like SQL Server, PostgreSQL, MySQL, and SQLite.',
  },
  {
    id: 'csharp-asp-11',
    round: 7,
    roundTitle: 'Round 7: .NET / ASP.NET Core & Web API',
    category: '.NET / ASP.NET Core',
    difficulty: 'Beginner',
    question: 'What is MVC?',
    expectedKeypoints: [
      'Model-View-Controller design pattern separating application concerns',
      'Model: Represents business data and business logic',
      'View: UI layer responsible for rendering HTML (Razor)',
      'Controller: Handles user requests, interacts with Model, and selects View to render',
    ],
    modelAnswer:
      'MVC stands for Model-View-Controller, an architectural design pattern that separates application concerns into three components:\n1. Model: Represents application state, domain data, and business rules.\n2. View: The presentation layer (Razor views in ASP.NET MVC) responsible for rendering HTML to the user.\n3. Controller: The coordinator that receives incoming browser requests, coordinates with models and services to retrieve or mutate data, and returns the appropriate view or redirect.',
  },
  {
    id: 'csharp-asp-12',
    round: 7,
    roundTitle: 'Round 7: .NET / ASP.NET Core & Web API',
    category: '.NET / ASP.NET Core',
    difficulty: 'Intermediate',
    question: 'Difference between MVC and Web API.',
    expectedKeypoints: [
      'Output: MVC returns full HTML views (Razor UI); Web API returns structured data (JSON/XML)',
      'Consumers: MVC is built for human browser interaction; Web API is built for client apps, mobile apps, and frontends (React, Angular)',
      'Controller Base: MVC controllers inherit from `Controller` (includes View support); Web API controllers inherit from `ControllerBase`',
    ],
    modelAnswer:
      'Differences:\n1. Primary Output: ASP.NET Core MVC renders HTML UI views (via Razor engine). Web API returns raw data payloads (typically JSON or XML).\n2. Target Clients: MVC is tailored for direct web browser interaction. Web API is designed to power single-page applications (React, Angular, Vue), mobile apps, and external service integrations.\n3. Controller Base Class: MVC controllers inherit from `Controller` (providing `View()` and `ViewBag` methods). Web API controllers inherit from `ControllerBase` and are decorated with `[ApiController]`.',
  },
  {
    id: 'csharp-asp-13',
    round: 7,
    roundTitle: 'Round 7: .NET / ASP.NET Core & Web API',
    category: '.NET / ASP.NET Core',
    difficulty: 'Beginner',
    question: 'What is appsettings.json?',
    expectedKeypoints: [
      'The standard JSON configuration file in ASP.NET Core applications',
      'Stores application settings, database connection strings, logging levels, and third-party API keys',
      'Supports environment-specific overrides like `appsettings.Development.json` and `appsettings.Production.json`',
    ],
    modelAnswer:
      '`appsettings.json` is the default JSON-based configuration file in ASP.NET Core. It stores application configurations such as database connection strings, logging configurations, third-party API endpoints, and feature flags.\n\nASP.NET Core supports hierarchical configuration layering: `appsettings.{Environment}.json` overrides values from `appsettings.json`, and environment variables or secrets manager take precedence in production.',
  },
  {
    id: 'csharp-asp-14',
    round: 7,
    roundTitle: 'Round 7: .NET / ASP.NET Core & Web API',
    category: '.NET / ASP.NET Core',
    difficulty: 'Intermediate',
    question: 'What is configuration in ASP.NET Core?',
    expectedKeypoints: [
      'Extensible configuration system based on key-value pairs from multiple providers',
      'Providers include appsettings.json, environment variables, command-line args, user secrets, and Azure Key Vault',
      'Accessed via `IConfiguration` or strongly typed via the Options pattern (`IOptions<T>`)',
    ],
    modelAnswer:
      'Configuration in ASP.NET Core is a unified, provider-based system that merges configuration data from multiple sources in a specified order of priority:\n1. `appsettings.json`\n2. `appsettings.{Environment}.json`\n3. Environment Variables\n4. Command-line arguments\n5. Secret Manager / Cloud vaults (Key Vault)\n\nIt is injected into classes via `IConfiguration` or bound to strongly typed C# classes using the Options Pattern (`IOptions<T>`, `IOptionsSnapshot<T>`), ensuring type safety.',
  },
  {
    id: 'csharp-asp-15',
    round: 7,
    roundTitle: 'Round 7: .NET / ASP.NET Core & Web API',
    category: '.NET / ASP.NET Core',
    difficulty: 'Intermediate',
    question: 'What is authentication?',
    expectedKeypoints: [
      'The process of verifying the identity of a user or client ("Who are you?")',
      'Validates credentials like username/password, API keys, or JWT tokens',
      'In ASP.NET Core, configured via `services.AddAuthentication()` and `app.UseAuthentication()`',
    ],
    modelAnswer:
      'Authentication is the security process of verifying the identity of a user or system—answering the fundamental question: "Who are you?". In ASP.NET Core, authentication is configured in the middleware pipeline using `services.AddAuthentication()` and `app.UseAuthentication()`. It validates credentials (such as username/password, JWT tokens, OAuth cookies) and populates the `HttpContext.User` with a `ClaimsPrincipal`.',
  },
  {
    id: 'csharp-asp-16',
    round: 7,
    roundTitle: 'Round 7: .NET / ASP.NET Core & Web API',
    category: '.NET / ASP.NET Core',
    difficulty: 'Intermediate',
    question: 'What is authorization?',
    expectedKeypoints: [
      'The process of determining whether an authenticated user has permission to perform an action or access a resource ("What are you allowed to do?")',
      'Enforced using the `[Authorize]` attribute',
      'Supports Role-based, Claim-based, and Policy-based authorization in ASP.NET Core',
    ],
    modelAnswer:
      'Authorization is the process of determining what permissions an authenticated user has—answering the question: "What are you allowed to do?". It occurs after authentication. In ASP.NET Core, it is applied using the `[Authorize]` attribute on controllers or endpoints. It supports:\n• Role-Based Authorization (`[Authorize(Roles = "Admin")]`)\n• Claims-Based Authorization\n• Policy-Based Authorization (`[Authorize(Policy = "AtLeast21")]`) for fine-grained business rules.',
  },
  {
    id: 'csharp-asp-17',
    round: 7,
    roundTitle: 'Round 7: .NET / ASP.NET Core & Web API',
    category: '.NET / ASP.NET Core',
    difficulty: 'Intermediate',
    question: 'What is JWT?',
    expectedKeypoints: [
      'JSON Web Token: an open standard (RFC 7519) for securely transmitting compact, self-contained claims between parties',
      'Consists of three parts separated by dots: Header, Payload (claims), and Cryptographic Signature',
      'Stateless: server validates signature without maintaining server-side session state',
      'Transmitted in the HTTP `Authorization: Bearer <token>` header',
    ],
    modelAnswer:
      'JWT (JSON Web Token) is an open standard (RFC 7519) defining a compact and self-contained format for securely transmitting information as a JSON object between client and server.\n\nA JWT consists of three parts separated by dots (`.`):\n1. Header: Algorithm (e.g. HS256, RS256) and token type.\n2. Payload: Claims including user ID, username, roles, and expiration timestamp (`exp`).\n3. Signature: Cryptographic hash verifying that the sender is genuine and the token was not tampered with.\n\nBecause the token is signed and self-contained, the server does not need to store session state in a database, making JWTs ideal for stateless microservices and APIs. It is passed in the request header as `Authorization: Bearer <token>`.',
  },
];
