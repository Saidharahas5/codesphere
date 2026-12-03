export interface SwiftInterviewQuestion {
  id: string;
  round: number;
  roundTitle: string;
  category: 'Technical' | 'HR / Behavioral';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  question: string;
  expectedKeypoints: string[];
  modelAnswer: string;
}

export interface SwiftRoundMeta {
  round: number;
  title: string;
  shortTitle: string;
  category: 'Technical' | 'HR / Behavioral';
  description: string;
}

export const SWIFT_INTERVIEW_ROUNDS: SwiftRoundMeta[] = [
  {
    round: 1,
    title: 'Round 1 — HR & Behavioral Questions',
    shortTitle: 'Round 1: HR & Intro',
    category: 'HR / Behavioral',
    description: 'Introduction, engineering motivation, strengths/weaknesses, iOS ecosystem enthusiasm, and 5-year career vision.',
  },
  {
    round: 2,
    title: 'Round 2 — Swift Basics & Apple Ecosystem',
    shortTitle: 'Round 2: Swift Basics',
    category: 'Technical',
    description: 'Core Swift characteristics, Objective-C vs Swift, Xcode, Playgrounds, and type inference.',
  },
  {
    round: 3,
    title: 'Round 3 — Variables, Data Types & Optionals Core ⭐',
    shortTitle: 'Round 3: Types & Optionals',
    category: 'Technical',
    description: 'let vs var, primitive scalar types, type inference vs casting, introduction to Optionals, ?, !, and ??.',
  },
  {
    round: 4,
    title: 'Round 4 — Functions & Closures Deep Dive ⭐',
    shortTitle: 'Round 4: Functions & Closures',
    category: 'Technical',
    description: 'Parameters, default/named arguments, return types, closures vs functions, @escaping, trailing syntax, and @autoclosure.',
  },
  {
    round: 5,
    title: 'Round 5 — Collections & Tuples ⭐',
    shortTitle: 'Round 5: Collections',
    category: 'Technical',
    description: 'Arrays, Sets, Dictionaries, iteration mechanisms, value semantics, and lightweight Tuples.',
  },
  {
    round: 6,
    title: 'Round 6 — OOP & Structs vs Classes ⭐',
    shortTitle: 'Round 6: OOP & Struct vs Class',
    category: 'Technical',
    description: 'Class vs struct, value vs reference semantics, single inheritance, polymorphism, encapsulation, init and deinit.',
  },
  {
    round: 7,
    title: 'Round 7 — Optionals & Safety Mastery 🔥 Very Important',
    shortTitle: 'Round 7: Optionals Safety',
    category: 'Technical',
    description: 'Optional unwrapping patterns: if let, guard let, nil-coalescing, optional chaining, and why force unwrapping (!) is risky.',
  },
  {
    round: 8,
    title: 'Round 8 — Protocols, Extensions & POP ⭐',
    shortTitle: 'Round 8: Protocols & POP',
    category: 'Technical',
    description: 'Protocols, struct conformance, protocol inheritance, extensions, and Protocol-Oriented Programming (POP).',
  },
  {
    round: 9,
    title: 'Round 9 — Memory Management (ARC) ⭐',
    shortTitle: 'Round 9: Memory & ARC',
    category: 'Technical',
    description: 'Automatic Reference Counting, retain cycles, strong vs weak vs unowned references, and closure capture lists [weak self].',
  },
  {
    round: 10,
    title: 'Round 10 — Error Handling & Control Flow ⭐',
    shortTitle: 'Round 10: Error Handling',
    category: 'Technical',
    description: 'The Error protocol, throws/rethrows, do-catch, try vs try? vs try!, and defer cleanup blocks.',
  },
  {
    round: 11,
    title: 'Round 11 — Advanced Swift Mechanics ⭐',
    shortTitle: 'Round 11: Advanced Swift',
    category: 'Technical',
    description: 'Generics, access control (open, public, internal, fileprivate, private), lazy var, willSet/didSet, computed properties, static vs class, and Copy-on-Write (COW).',
  },
  {
    round: 12,
    title: 'Round 12 — SwiftUI & iOS Architecture Basics (Bonus) ⭐',
    shortTitle: 'Round 12: SwiftUI & iOS',
    category: 'Technical',
    description: 'SwiftUI declarative paradigm vs imperative UIKit, View protocol, @State, @Binding, @ObservedObject, @StateObject, @EnvironmentObject, and iOS app lifecycle.',
  },
  {
    round: 13,
    title: 'Round 13 — Swift Coding & Practical Problems ⭐',
    shortTitle: 'Round 13: Coding & Exercises',
    category: 'Technical',
    description: 'String reversal, prime checks, maximum element, array deduplication, map/filter/reduce, struct modeling, protocol conformance, and safe optional handling.',
  },
];

export const SWIFT_MOCK_INTERVIEW_QUESTIONS: SwiftInterviewQuestion[] = [
  // ==========================================
  // ROUND 1: HR & BEHAVIORAL
  // ==========================================
  {
    id: 'swift-hr-1',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'Tell me about yourself.',
    expectedKeypoints: [
      'Concise professional background in software engineering and iOS/mobile development',
      'Experience with Swift, iOS SDKs, modern architectures (MVVM, Clean, SwiftUI/UIKit)',
      'Highlight passion for delightful user experiences, clean code, and performance optimization',
      'Brief mention of notable projects shipped or open-source work and enthusiasm for the position',
    ],
    modelAnswer:
      "Hello! I am an iOS and software engineer with a strong foundation in modern Swift, Apple platform SDKs, and mobile architecture. Over my engineering journey, I have developed and maintained iOS applications, architecting clean, maintainable systems with MVVM and protocol-oriented programming. I love Swift's emphasis on type safety, expressive syntax, and robust memory management via ARC. Beyond writing clean code and crafting fluid UI interactions with SwiftUI and UIKit, I am passionate about app performance, responsive networking, and battery efficiency. I am excited to apply my problem-solving skills and iOS expertise to contribute to your engineering team.",
  },
  {
    id: 'swift-hr-2',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'Why should we hire you?',
    expectedKeypoints: [
      'Strong grasp of Swift language features, memory management (ARC), and UI design',
      'Focus on writing maintainable, tested, crash-free mobile software',
      'Ability to collaborate with designers, backend engineers, and product managers',
      'Agile mindset and dedication to staying current with WWDC updates and Apple technologies',
    ],
    modelAnswer:
      "You should hire me because I combine rigorous Swift technical proficiency with a user-first mindset. I don't just build features; I ensure they are crash-resistant by leveraging Swift's strict type safety and optional handling, architecturally decoupled using protocols and dependency injection, and thoroughly optimized against memory leaks and retain cycles. I am adaptable, proactive in cross-functional collaboration with backend and design teams, and committed to upholding high code standards through code reviews and automated testing.",
  },
  {
    id: 'swift-hr-3',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'What are your strengths and weaknesses?',
    expectedKeypoints: [
      'Strengths: Deep attention to UX polish, analytical debugging with Instruments/LLDB, proactive communication',
      'Weakness: Tendency to over-optimize early or delve too deep into edge cases before establishing MVP',
      'Action taken: Time-boxing explorations and balancing engineering perfection with iterative delivery',
    ],
    modelAnswer:
      "My greatest strengths include analytical problem-solving, meticulous attention to UX fluidity and animation fidelity, and strong debugging capabilities using Xcode Instruments to profile memory and CPU workloads. As for an area of improvement, I previously had a tendency to optimize architecture or refactor code too early in the ideation phase. To address this, I now adopt a disciplined MVP-first approach: I write clean, modular baseline code, validate the user flow with the team, and iterate with profiling data rather than premature assumptions.",
  },
  {
    id: 'swift-hr-4',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'Why do you want to join our company?',
    expectedKeypoints: [
      'Genuine connection to the company’s product, mission, and scale',
      'Excitement for solving challenging mobile engineering challenges',
      'Culture of continuous learning, engineering excellence, and customer impact',
    ],
    modelAnswer:
      "I have followed your product and admire how your mobile experience combines intuitive design with seamless real-time functionality. Building mobile experiences at your scale requires high resilience, efficient client-side caching, and top-tier UI responsiveness. Your engineering culture aligns directly with my values—focusing on quality, thoughtful architecture, and customer impact. I want to contribute to an engineering organization where I can learn from talented peers while actively elevating the iOS user experience.",
  },
  {
    id: 'swift-hr-5',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'Where do you see yourself in 5 years?',
    expectedKeypoints: [
      'Advancing from skilled developer to Senior or Lead iOS / Mobile Architect',
      'Guiding architecture decisions, mentoring junior developers, driving tech roadmaps',
      'Deep mastery across modern Swift concurrency (async/await, Actors) and system design',
    ],
    modelAnswer:
      "In five years, I envision myself as a Senior iOS Engineer or Mobile Architect. I aim to take ownership of complex cross-platform architecture, drive core platform capabilities like offline synchronization and design systems, and mentor junior and mid-level developers. I also want to stay at the cutting edge of the Apple ecosystem—mastering Swift Concurrency, modern UI paradigms, and modular multi-package architectures—while delivering high-impact business outcomes.",
  },

  // ==========================================
  // ROUND 2: SWIFT BASICS
  // ==========================================
  {
    id: 'swift-basics-1',
    round: 2,
    roundTitle: 'Round 2 — Swift Basics & Apple Ecosystem',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is Swift?',
    expectedKeypoints: [
      'Modern, powerful, open-source general-purpose programming language developed by Apple',
      'Designed to replace Objective-C for iOS, macOS, watchOS, tvOS, and visionOS',
      'Focuses on three core tenets: Safe, Fast, and Expressive',
      'Uses Automatic Reference Counting (ARC) and LLVM compiler infrastructure',
    ],
    modelAnswer:
      "Swift is a modern, general-purpose, multi-paradigm compiled programming language introduced by Apple in 2014 (and made open-source in 2015). Built using the LLVM compiler toolchain, Swift was engineered to replace Objective-C. Its core philosophy revolves around three pillars: Safety (eliminating entire classes of bugs through optionals and type checking), Speed (performance comparable to C++), and Expressiveness (clean, modern syntax inspired by functional and scripting languages).",
  },
  {
    id: 'swift-basics-2',
    round: 2,
    roundTitle: 'Round 2 — Swift Basics & Apple Ecosystem',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are the main features of Swift?',
    expectedKeypoints: [
      'Type safety and type inference',
      'Optionals to eliminate null pointer exceptions',
      'Value types as first-class citizens (structs and enums with methods)',
      'Protocol-Oriented Programming (POP) and extensions',
      'Automatic Reference Counting (ARC) for deterministic memory management',
      'Modern concurrency with async/await, actors, and structured tasks',
      'Generics, pattern matching, and closures with concise syntax',
    ],
    modelAnswer:
      "The main features of Swift include:\n1. Strict Type Safety & Type Inference: Minimizes type mismatches at compile time.\n2. Built-in Optionals: Explicitly differentiates between values that can be nil and those that cannot, eliminating null pointer exceptions.\n3. First-Class Value Types: Structs and enums are preferred over reference types, encouraging immutability and thread safety.\n4. Protocol-Oriented Programming: Extensions allow default implementations across protocols.\n5. Automatic Reference Counting (ARC): Manages memory without the overhead of a garbage collector.\n6. Clean Functional Concepts: Higher-order functions like map, filter, and reduce.\n7. Modern Concurrency: Built-in async/await, Task, and Actor models to prevent data races.",
  },
  {
    id: 'swift-basics-3',
    round: 2,
    roundTitle: 'Round 2 — Swift Basics & Apple Ecosystem',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Why is Swift used for iOS development?',
    expectedKeypoints: [
      'Official first-class language recommended and supported by Apple',
      'Direct access to Cocoa Touch, UIKit, SwiftUI, and native Apple platform APIs',
      'Compile-time safety drastically reduces runtime crashes in production',
      'High runtime performance, battery efficiency, and fast startup times',
    ],
    modelAnswer:
      "Swift is used for iOS development because it is Apple's flagship, tier-one programming language with comprehensive toolchain support in Xcode. It provides seamless interoperability with native system frameworks (UIKit, SwiftUI, CoreData, CoreML, Foundation). Because it compiles to native ARM machine code via LLVM without an interpreter or JVM overhead, it provides peak execution speed and battery efficiency. Moreover, its compile-time safety and nil-safety prevent crashes in consumer-facing mobile applications.",
  },
  {
    id: 'swift-basics-4',
    round: 2,
    roundTitle: 'Round 2 — Swift Basics & Apple Ecosystem',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are the advantages of Swift?',
    expectedKeypoints: [
      'Safer syntax reducing common programming errors (uninitialized memory, nil access)',
      'High execution speed comparable to C/C++',
      'Concise, expressive, human-readable syntax requiring fewer lines of code',
      'Elimination of header files (.h/.m split replaced by single .swift files)',
      'Interoperability with existing Objective-C codebases and C libraries',
      'Open-source with cross-platform support (Linux, Windows, Server-side Swift)',
    ],
    modelAnswer:
      "Key advantages of Swift include:\n• Safety: Optionals prevent crashes from unexpected nil references; array bounds are strictly checked.\n• Speed: Optimized through LLVM, outperforming Objective-C and competing with C++.\n• Conciseness: Clean syntax without semicolons, header files, or verbose bracket syntax.\n• Easy Memory Management: ARC takes care of heap allocation and deallocation without stop-the-world GC pauses.\n• Functional & Protocol-Oriented: Encourages composability over brittle inheritance hierarchies.",
  },
  {
    id: 'swift-basics-5',
    round: 2,
    roundTitle: 'Round 2 — Swift Basics & Apple Ecosystem',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between Swift and Objective-C.',
    expectedKeypoints: [
      'Syntax: Swift has clean, modern dot-syntax; Objective-C uses Smalltalk-style bracket messaging `[object message]`',
      'Type Safety: Swift is statically and strongly typed; Objective-C is dynamic with id and runtime message dispatch',
      'File Structure: Swift uses unified `.swift` files; Objective-C splits code into `.h` headers and `.m` implementations',
      'Value Types: Swift favors structs/enums with full method capabilities; Objective-C relies on heap-allocated objects',
      'Null Safety: Swift uses Optionals; Objective-C allows messaging nil with silent no-ops',
      'Namespaces: Swift has native module namespaces; Objective-C requires two/three-letter prefixes (e.g., NS, UI)',
    ],
    modelAnswer:
      "Comparison between Swift and Objective-C:\n• Type System: Swift is statically and strictly typed with compile-time checks, whereas Objective-C is dynamic and resolves method calls at runtime via objc_msgSend.\n• Safety: Swift introduces Optionals to enforce explicit nil handling. Objective-C sends messages to nil without throwing errors, which can mask bugs.\n• Syntax: Swift replaces verbose square-bracket messaging and pointer asterisks (*) with clean modern dot notation.\n• Architecture: Objective-C separates classes into header files (.h) and implementation files (.m), whereas Swift combines everything into a single .swift file.\n• Value Semantics: In Swift, structs and enums are powerful first-class value types with initializers and methods. Objective-C relies almost exclusively on reference types subclassing NSObject.\n• Namespaces: Swift uses module-based namespacing, eliminating the need for prefixes like 'NS' or 'UI'.",
  },
  {
    id: 'swift-basics-6',
    round: 2,
    roundTitle: 'Round 2 — Swift Basics & Apple Ecosystem',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is SwiftUI?',
    expectedKeypoints: [
      'Apple’s modern declarative UI framework introduced in iOS 13 (WWDC 2019)',
      'Builds user interfaces across all Apple platforms using Swift code',
      'Declarative state-driven UI where UI is a function of state (`UI = f(state)`)',
      'Features live Xcode Canvas previews and automated light/dark mode support',
    ],
    modelAnswer:
      "SwiftUI is Apple's modern, declarative framework for building user interfaces across iOS, macOS, watchOS, tvOS, and visionOS using Swift. Unlike UIKit's imperative approach (where developers manually configure views, add subviews, and manage layout constraints in code or Storyboards), SwiftUI allows developers to declare what the UI should look like based on current application state. When state changes, SwiftUI automatically computes view diffs and updates only the necessary components.",
  },
  {
    id: 'swift-basics-7',
    round: 2,
    roundTitle: 'Round 2 — Swift Basics & Apple Ecosystem',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is Xcode?',
    expectedKeypoints: [
      'Apple’s official Integrated Development Environment (IDE) for macOS',
      'Includes code editor, compiler (clang/swiftc), debugger (LLDB), simulators, and profilers (Instruments)',
      'Provides Interface Builder, asset catalogs, TestFlight distribution, and App Store submission tools',
    ],
    modelAnswer:
      "Xcode is Apple's official Integrated Development Environment (IDE) for developing software across Apple platforms. It contains everything required to write, debug, profile, test, and distribute applications, including the Swift compiler, the LLDB debugger, device simulators, Instruments (for tracking CPU, leaks, and energy consumption), Core Data modeling tools, Asset Catalogs, and native Git version control integration.",
  },
  {
    id: 'swift-basics-8',
    round: 2,
    roundTitle: 'Round 2 — Swift Basics & Apple Ecosystem',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is the difference between Swift and SwiftUI?',
    expectedKeypoints: [
      'Swift is the programming language itself',
      'SwiftUI is a UI framework and library built on top of Swift',
      'Swift provides language constructs; SwiftUI provides View components and property wrappers',
      'Analogous to JavaScript vs React or Kotlin vs Jetpack Compose',
    ],
    modelAnswer:
      "Swift is the underlying programming language (defining syntax, types, protocols, concurrency, and memory management), while SwiftUI is a user interface framework built using Swift. Just like JavaScript is the language and React is the UI library, Swift is the language and SwiftUI is Apple's declarative toolkit for building views, layouts, animations, and responding to user gestures.",
  },
  {
    id: 'swift-basics-9',
    round: 2,
    roundTitle: 'Round 2 — Swift Basics & Apple Ecosystem',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a Swift playground?',
    expectedKeypoints: [
      'Interactive development environment inside Xcode and iPad app',
      'Executes Swift code in real-time without building and deploying a full iOS app project',
      'Ideal for learning, algorithm prototyping, API testing, and UI experimentations',
    ],
    modelAnswer:
      "A Swift Playground is an interactive scratchpad environment integrated into Xcode (and available as a standalone iPad app). It allows developers to write Swift code and immediately view the results, console outputs, and visual UI elements in the sidebar without having to create, configure, build, and deploy an entire iOS application. It is widely used for rapid prototyping, algorithm exploration, and learning.",
  },
  {
    id: 'swift-basics-10',
    round: 2,
    roundTitle: 'Round 2 — Swift Basics & Apple Ecosystem',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is type inference in Swift?',
    expectedKeypoints: [
      'Compiler feature that automatically determines the data type of an expression at compile time',
      'Deduces type from the assigned initial value without requiring explicit type annotation',
      'Swift remains strictly statically typed even with type inference',
    ],
    modelAnswer:
      "Type inference is a compiler capability where Swift automatically deduces the data type of a variable or constant based on the initial value provided at initialization, without requiring explicit type annotation. For example:\n```swift\nlet age = 25          // Inferred as Int\nlet score = 98.5      // Inferred as Double\nlet name = \"Kavya\"    // Inferred as String\n```\nEven though the type is not explicitly written, the variable remains strictly typed at compile time.",
  },

  // ==========================================
  // ROUND 3: VARIABLES & DATA TYPES
  // ==========================================
  {
    id: 'swift-types-1',
    round: 3,
    roundTitle: 'Round 3 — Variables, Data Types & Optionals Core ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Difference between let and var.',
    expectedKeypoints: [
      'let declares an immutable constant (cannot be reassigned after initialization)',
      'var declares a mutable variable (value can be changed after assignment)',
      'Apple best practice: prefer `let` by default, use `var` only when mutation is necessary',
      'Immutability promotes thread safety and code predictability',
    ],
    modelAnswer:
      "In Swift:\n• `let` creates an immutable constant: once assigned, its value cannot be modified or reassigned.\n• `var` creates a mutable variable: its value can be modified at any point in its scope.\n\n```swift\nlet maximumRetries = 3\n// maximumRetries = 5 // Compile Error!\n\nvar currentAttempt = 1\ncurrentAttempt += 1 // Valid\n```\nApple strongly recommends declaring properties with `let` by default to ensure thread safety, code clarity, and compiler optimizations.",
  },
  {
    id: 'swift-types-2',
    round: 3,
    roundTitle: 'Round 3 — Variables, Data Types & Optionals Core ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are the basic data types in Swift?',
    expectedKeypoints: [
      'Int (platform-dependent 32 or 64-bit integer, plus Int8, Int16, Int32, Int64, UInt)',
      'Double (64-bit floating point, precision >= 15 decimal digits)',
      'Float (32-bit floating point, precision >= 6 decimal digits)',
      'Bool (true or false)',
      'String and Character (Unicode-compliant collections of grapheme clusters)',
      'Collections: Array, Dictionary, Set',
      'All basic types in Swift are implemented as structs (value types)',
    ],
    modelAnswer:
      "Swift's basic built-in data types are:\n• Int: Signed integer (64-bit on 64-bit systems, 32-bit on 32-bit systems).\n• Double: 64-bit floating-point number (preferred for high-precision calculations).\n• Float: 32-bit floating-point number.\n• Bool: Boolean values (`true` or `false`).\n• String & Character: Full Unicode-compliant text.\n\nAll basic types in Swift are implemented as structs, meaning they adhere to value semantics and possess rich standard library methods.",
  },
  {
    id: 'swift-types-3',
    round: 3,
    roundTitle: 'Round 3 — Variables, Data Types & Optionals Core ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is type casting?',
    expectedKeypoints: [
      'Checking and converting an instance to a different class, protocol, or superclass type',
      '`is` operator checks if an instance is of a particular subclass or type (returns Bool)',
      '`as?` conditional cast: returns an optional (nil if cast fails)',
      '`as!` forced downcast: forces cast and crashes at runtime if unsuccessful',
      '`as` upcast: guaranteed compile-time cast to supertype or protocol',
    ],
    modelAnswer:
      "Type casting in Swift is a way to check the type of an instance, or treat that instance as a different superclass or subclass from somewhere else in its hierarchy:\n1. `is` (Type Check): Verifies if an instance is of a certain type, returning a `Bool`.\n2. `as?` (Conditional Cast): Attempts downcasting and returns an Optional. If the cast fails, it returns `nil` safely without crashing.\n3. `as!` (Forced Cast): Forces downcasting. If the object cannot be cast, a runtime fatal error triggers.\n4. `as` (Compile-time Cast): Used for guaranteed upcasting (e.g., from subclass to superclass) or bridging (e.g., String to NSString).",
  },
  {
    id: 'swift-types-4',
    round: 3,
    roundTitle: 'Round 3 — Variables, Data Types & Optionals Core ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is an optional in Swift?',
    expectedKeypoints: [
      'A type that represents either a wrapped value or the absence of a value (nil)',
      'Defined under the hood as an enum `Optional<Wrapped>` with cases `.none` and `.some(Wrapped)`',
      'Denoted syntactically with a question mark, e.g., `String?` or `Int?`',
      'Non-optional variables can never be nil in Swift',
    ],
    modelAnswer:
      "An Optional in Swift is a type that can either hold a wrapped value or represent the absence of a value (`nil`). Unlike Objective-C where any pointer could be nil, Swift requires variables to be explicitly declared as optional to hold nil.\n\nUnder the hood, an optional is an enum defined in the Standard Library:\n```swift\nenum Optional<Wrapped> {\n    case none\n    case some(Wrapped)\n}\n```\nDeclaring `var name: String? = nil` is syntactic sugar for `var name: Optional<String> = .none`.",
  },
  {
    id: 'swift-types-5',
    round: 3,
    roundTitle: 'Round 3 — Variables, Data Types & Optionals Core ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Why are optionals used?',
    expectedKeypoints: [
      'To provide compile-time safety against null pointer exceptions (the "billion-dollar mistake")',
      'Forces developers to explicitly acknowledge and handle the absence of a value',
      'Makes API contracts transparent: a non-optional parameter is guaranteed to exist',
    ],
    modelAnswer:
      "Optionals are used in Swift to make code explicitly safe against null pointer exceptions (often called the 'billion-dollar mistake'). By enforcing at compile time whether a value can ever be absent or not, Swift eliminates surprise null crashes at runtime. When an API returns an optional, the compiler forces the developer to handle the case where no value exists before accessing its underlying properties or methods.",
  },
  {
    id: 'swift-types-6',
    round: 3,
    roundTitle: 'Round 3 — Variables, Data Types & Optionals Core ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is optional binding?',
    expectedKeypoints: [
      'A safe mechanism to check if an optional contains a value and unwrap it into a non-optional constant/variable',
      'Implemented using `if let` and `guard let` syntax',
      'Safely accesses the unwrapped value within a restricted scope without force unwrapping',
    ],
    modelAnswer:
      "Optional binding is the safe process of checking whether an optional contains a value, and if it does, extracting that value into a temporary non-optional constant or variable. It is implemented using `if let` or `guard let`:\n```swift\nlet username: String? = \"Alex\"\n\n// Optional Binding\nif let unwrappedName = username {\n    print(\"Hello, \\(unwrappedName)!\") // unwrappedName is a non-optional String\n} else {\n    print(\"Username is missing.\")\n}\n```",
  },
  {
    id: 'swift-types-7',
    round: 3,
    roundTitle: 'Round 3 — Variables, Data Types & Optionals Core ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is optional chaining?',
    expectedKeypoints: [
      'A process for querying and calling properties, methods, and subscripts on an optional that might be nil',
      'Uses the question mark (`?.`) syntax before the member access',
      'If the optional contains a value, the call succeeds; if nil, the entire chain evaluates to nil gracefully without crashing',
      'The result of an optional chaining call is always an optional',
    ],
    modelAnswer:
      "Optional chaining is a syntax feature (`?.`) that allows you to safely call properties, methods, or subscripts on an optional that might currently be `nil`. If any link in the chain is nil, the entire chain fails gracefully and evaluates to `nil`, rather than triggering a crash.\n```swift\nclass Address {\n    var street: String = \"Broadway\"\n}\nclass User {\n    var address: Address?\n}\n\nlet user: User? = User()\nlet streetName = user?.address?.street // Result type is String?\n```",
  },
  {
    id: 'swift-types-8',
    round: 3,
    roundTitle: 'Round 3 — Variables, Data Types & Optionals Core ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is the nil-coalescing operator (??)?',
    expectedKeypoints: [
      'Binary operator `??` that unwraps an optional if it has a value, or provides a fallback default value if it is nil',
      'Syntax: `optionalValue ?? defaultValue`',
      'Short-circuits: the default value expression is only evaluated if the optional is nil',
    ],
    modelAnswer:
      "The nil-coalescing operator (`??`) unwraps an optional if it contains a value, or returns a fallback default value if the optional is `nil`. It is written as `a ?? b`.\n```swift\nlet enteredPort: Int? = nil\nlet portNumber = enteredPort ?? 8080 // Evaluates to 8080\n```\nBecause of short-circuit evaluation, the default value on the right-hand side is only evaluated if the left-hand side is nil.",
  },
  {
    id: 'swift-types-9',
    round: 3,
    roundTitle: 'Round 3 — Variables, Data Types & Optionals Core ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is force unwrapping (!)?',
    expectedKeypoints: [
      'Appending an exclamation mark `!` to an optional to extract its underlying value directly',
      'Asserts to the compiler that the optional is guaranteed to not be nil',
      'Triggers a fatal runtime crash (SIGTRAP/EXC_BAD_INSTRUCTION) if the optional is nil',
      'Should generally be avoided in production unless guaranteed by precondition',
    ],
    modelAnswer:
      "Force unwrapping is the act of accessing the underlying value of an optional directly by placing an exclamation mark (`!`) after it:\n```swift\nlet input: String? = \"42\"\nlet value: String = input! // Force unwrapped\n```\nForce unwrapping asserts to the compiler: 'I guarantee this is not nil.' However, if the value happens to be `nil` at runtime, the application will immediately crash with a fatal runtime exception. For this reason, safe unwrapping (`guard let`, `if let`, or `??`) is strongly preferred.",
  },

  // ==========================================
  // ROUND 4: FUNCTIONS & CLOSURES
  // ==========================================
  {
    id: 'swift-func-1',
    round: 4,
    roundTitle: 'Round 4 — Functions & Closures Deep Dive ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a function in Swift?',
    expectedKeypoints: [
      'Self-contained chunk of code that performs a specific task, declared with `func` keyword',
      'Can accept parameters, return values, and throw errors',
      'First-class citizens in Swift: can be assigned to variables, passed as arguments, and returned from other functions',
    ],
    modelAnswer:
      "In Swift, a function is a self-contained block of code that performs a specific task. Functions are declared with the `func` keyword. In Swift, functions are first-class citizens: they have formal types (e.g., `(Int, Int) -> Int`), can be assigned to variables, passed as arguments into other functions, or returned from functions.",
  },
  {
    id: 'swift-func-2',
    round: 4,
    roundTitle: 'Round 4 — Functions & Closures Deep Dive ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are parameters and arguments?',
    expectedKeypoints: [
      'Parameter: The variable defined in the function signature declaration',
      'Argument: The actual value passed into the function when calling it',
      'Swift distinguishes between argument labels (used by caller) and parameter names (used inside function body)',
    ],
    modelAnswer:
      "• Parameter: The variable name and type specified in the function declaration (definition).\n• Argument: The concrete value passed to the function when invoked at the call site.\n\nIn Swift, functions also support distinct argument labels and parameter names:\n```swift\nfunc greet(to recipient: String) {\n    // 'to' is the argument label used outside\n    // 'recipient' is the parameter name used inside\n    print(\"Hello, \\(recipient)!\")\n}\ngreet(to: \"Kavya\")\n```",
  },
  {
    id: 'swift-func-3',
    round: 4,
    roundTitle: 'Round 4 — Functions & Closures Deep Dive ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are default parameters?',
    expectedKeypoints: [
      'Assigning a default value to a parameter in the function declaration',
      'Callers can omit that argument; Swift will use the default value',
      'Reduces boilerplate function overloads',
    ],
    modelAnswer:
      "A default parameter is a function parameter that has a default value assigned in the function definition. When calling the function, the caller can omit that parameter, and Swift will automatically substitute the default value:\n```swift\nfunc configureServer(host: String, port: Int = 8080) {\n    print(\"Connecting to \\(host):\\(port)\")\n}\n\nconfigureServer(host: \"localhost\")          // Uses default port 8080\nconfigureServer(host: \"localhost\", port: 443) // Overrides port\n```",
  },
  {
    id: 'swift-func-4',
    round: 4,
    roundTitle: 'Round 4 — Functions & Closures Deep Dive ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are named parameters?',
    expectedKeypoints: [
      'Swift requires argument labels at the call site by default for clarity and readability',
      'Developers can customize external argument labels or suppress them using underscore `_`',
    ],
    modelAnswer:
      "In Swift, parameters are named by default, meaning every argument must be labeled when the function is called. This improves code readability at call sites:\n```swift\nfunc calculateArea(width: Double, height: Double) -> Double {\n    return width * height\n}\nlet area = calculateArea(width: 10, height: 5)\n```\nIf an argument label is not desired at the call site, an underscore (`_`) can precede the parameter name in the declaration.",
  },
  {
    id: 'swift-func-5',
    round: 4,
    roundTitle: 'Round 4 — Functions & Closures Deep Dive ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a return type?',
    expectedKeypoints: [
      'The data type of the value a function sends back to its caller after execution',
      'Declared with `-> Type` following the parameter list',
      'If a function returns nothing, its return type is `Void` (or `()`), which can be omitted',
    ],
    modelAnswer:
      "The return type specifies what type of data the function sends back to the calling code upon completion. It is denoted by an arrow `->` followed by the type name:\n```swift\nfunc multiply(a: Int, b: Int) -> Int {\n    return a * b\n}\n```\nIf no return type is specified, the function implicitly returns `Void` (an empty tuple `()`).",
  },
  {
    id: 'swift-func-6',
    round: 4,
    roundTitle: 'Round 4 — Functions & Closures Deep Dive ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a closure?',
    expectedKeypoints: [
      'Self-contained block of functionality that can be passed around and used in code',
      'Can capture and store references to variables and constants from surrounding context',
      'Similar to lambdas, anonymous functions, or blocks in other languages',
      'Syntax: `{ (params) -> ReturnType in body }`',
    ],
    modelAnswer:
      "A closure in Swift is a self-contained block of executable functionality that can be passed around and invoked elsewhere in your code. Closures can capture and retain references to any constants or variables from the context in which they are defined (referred to as 'closing over' them).\n\nBasic syntax:\n```swift\nlet multiply = { (a: Int, b: Int) -> Int in\n    return a * b\n}\nprint(multiply(3, 4)) // Output: 12\n```",
  },
  {
    id: 'swift-func-7',
    round: 4,
    roundTitle: 'Round 4 — Functions & Closures Deep Dive ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between a function and a closure.',
    expectedKeypoints: [
      'Functions are named closures defined with `func`',
      'Closures are typically anonymous blocks of code enclosed in `{ ... }`',
      'Functions are a special case of closures (global and nested functions are closures)',
      'Closures have concise shorthand syntax ($0, $1, implicit returns)',
    ],
    modelAnswer:
      "In Swift, functions are actually special named forms of closures:\n1. Global functions: Have a name and cannot capture values.\n2. Nested functions: Have a name and can capture values from enclosing functions.\n3. Closure expressions: Anonymous blocks written in `{ ... }` that can capture values from surrounding scope, support inferred types, and use shorthand argument names like `$0`, `$1`.\n\nIn everyday terminology, 'functions' have an identifier declared with `func`, while 'closures' refer to inline anonymous code blocks passed as arguments.",
  },
  {
    id: 'swift-func-8',
    round: 4,
    roundTitle: 'Round 4 — Functions & Closures Deep Dive ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a trailing closure?',
    expectedKeypoints: [
      'Syntax sugar used when a function accepts a closure as its final parameter',
      'The closure expression can be written outside and after the function call parentheses `()`',
      'Extensively used in SwiftUI (e.g., `Button(\"Tap\") { print(\"Tapped\") }`) and standard library higher-order functions',
    ],
    modelAnswer:
      "A trailing closure is a syntactical convenience in Swift: if the last parameter of a function is a closure, you can write the closure body outside the function call's closing parentheses rather than inside them:\n```swift\n// Standard syntax:\nlet evens = numbers.filter({ (n) in n % 2 == 0 })\n\n// Trailing closure syntax:\nlet evens = numbers.filter { $0 % 2 == 0 }\n```\nThis syntax is fundamental in SwiftUI, where views like `VStack { ... }` or `Button(\"Submit\") { submitForm() }` use trailing closures.",
  },
  {
    id: 'swift-func-9',
    round: 4,
    roundTitle: 'Round 4 — Functions & Closures Deep Dive ⭐',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'What is an escaping closure (@escaping)?',
    expectedKeypoints: [
      'A closure passed as an argument to a function that is executed AFTER the function returns',
      'Marked with the `@escaping` attribute before the closure type',
      'Common in asynchronous operations (network completion handlers, dispatch queues)',
      'Escaping closures require explicit `self` reference to prevent accidental retain cycles',
    ],
    modelAnswer:
      "An escaping closure is a closure passed as an argument to a function that outlives the function execution and is called *after* the function has already returned. It must be explicitly annotated with `@escaping`:\n```swift\nfunc fetchData(completion: @escaping (Result<Data, Error>) -> Void) {\n    URLSession.shared.dataTask(with: url) { data, _, error in\n        // Invoked asynchronously long after fetchData returned!\n        completion(...)\n    }.resume()\n}\n```\nBecause escaping closures can hold references to memory outside their original lifecycle, Swift requires explicit reference to `self` inside them, prompting developers to use capture lists `[weak self]` to avoid retain cycles.",
  },
  {
    id: 'swift-func-10',
    round: 4,
    roundTitle: 'Round 4 — Functions & Closures Deep Dive ⭐',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'What is an autoclosure?',
    expectedKeypoints: [
      'A closure automatically created to wrap an expression passed as an argument',
      'Annotated with `@autoclosure`',
      'Enables delayed execution: the expression inside is evaluated only when the closure is actually invoked',
      'Used by `assert()` and the nil-coalescing operator `??`',
    ],
    modelAnswer:
      "An `@autoclosure` is an attribute that automatically wraps an expression passed to a function into a zero-argument closure without requiring curly braces `{}` at the call site. This allows delayed/lazy evaluation:\n```swift\nfunc logIfDebug(_ message: @autoclosure () -> String) {\n    #if DEBUG\n    print(message()) // Evaluated only if DEBUG flag is active\n    #endif\n}\n\nlogIfDebug(\"Complex expensive debug string computation: \\(compute())\")\n```\nThe standard library uses `@autoclosure` in `assert()` and the `??` operator.",
  },

  // ==========================================
  // ROUND 5: COLLECTIONS & TUPLES
  // ==========================================
  {
    id: 'swift-col-1',
    round: 5,
    roundTitle: 'Round 5 — Collections & Tuples ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are arrays in Swift?',
    expectedKeypoints: [
      'Ordered collection of values of the same type',
      'Zero-indexed, allows duplicate elements',
      'Value type (struct) with copy-on-write optimization',
      'Syntactic sugar `[Element]` for `Array<Element>`',
    ],
    modelAnswer:
      "An Array in Swift is an ordered collection that stores values of the same type. Arrays are zero-indexed, allow duplicate elements, and provide O(1) random index access. In Swift, Array is a value type (`struct Array<Element>`) with Copy-on-Write optimization:\n```swift\nvar fruits: [String] = [\"Apple\", \"Banana\", \"Orange\"]\nfruits.append(\"Mango\")\nprint(fruits[0]) // Apple\n```",
  },
  {
    id: 'swift-col-2',
    round: 5,
    roundTitle: 'Round 5 — Collections & Tuples ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are sets in Swift?',
    expectedKeypoints: [
      'Unordered collection of unique values of the same type',
      'Elements must conform to the `Hashable` protocol',
      'Provides O(1) fast membership lookups with `contains()`',
      'Supports mathematical set operations (union, intersection, subtracting)',
    ],
    modelAnswer:
      "A Set in Swift is an unordered collection of distinct, unique values of the same type. To be stored in a Set, elements must conform to the `Hashable` protocol. Sets offer average O(1) time complexity for insertions and lookups via `.contains()`:\n```swift\nvar ids: Set<Int> = [101, 102, 103, 101] // 101 only stored once\nids.contains(102) // true\n```\nSets also provide set algebra methods such as `union`, `intersection`, and `subtracting`.",
  },
  {
    id: 'swift-col-3',
    round: 5,
    roundTitle: 'Round 5 — Collections & Tuples ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are dictionaries in Swift?',
    expectedKeypoints: [
      'Unordered collection of key-value pairs',
      'Keys must be unique and conform to `Hashable`',
      'Values can be of any uniform type',
      'Accessing via key returns an Optional, as the key might not exist',
    ],
    modelAnswer:
      "A Dictionary in Swift is an unordered collection of key-value associations. Keys must be unique and conform to the `Hashable` protocol. Accessing a dictionary by key always returns an Optional because the key might not be present:\n```swift\nvar capitals: [String: String] = [\"USA\": \"Washington\", \"France\": \"Paris\"]\nlet city: String? = capitals[\"France\"] // Optional(\"Paris\")\n```",
  },
  {
    id: 'swift-col-4',
    round: 5,
    roundTitle: 'Round 5 — Collections & Tuples ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between array, set, and dictionary.',
    expectedKeypoints: [
      'Array: Ordered, permits duplicates, indexed by integers [0, 1, ...]',
      'Set: Unordered, strictly unique elements, requires Hashable, fast O(1) lookup',
      'Dictionary: Unordered key-value pairs, keys must be Hashable and unique, returns Optional on lookup',
      'All three are value types (structs) in Swift',
    ],
    modelAnswer:
      "Summary of differences:\n• Array: Ordered list, preserves insertion order, allows duplicate elements, accessed by integer index.\n• Set: Unordered collection, enforces strict uniqueness (no duplicates), requires elements to be `Hashable`, optimized for instant membership checks (`contains`).\n• Dictionary: Unordered store of key-value pairs where each key is unique and `Hashable`; subscript lookups return an Optional value.",
  },
  {
    id: 'swift-col-5',
    round: 5,
    roundTitle: 'Round 5 — Collections & Tuples ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do you iterate over an array in Swift?',
    expectedKeypoints: [
      'Standard `for-in` loop: `for item in array`',
      'With indices using `array.enumerated()`: `for (index, item) in array.enumerated()`',
      'Functional iteration using `array.forEach { item in ... }`',
    ],
    modelAnswer:
      "Ways to iterate over an array in Swift:\n```swift\nlet items = [\"A\", \"B\", \"C\"]\n\n// 1. Direct for-in loop:\nfor item in items {\n    print(item)\n}\n\n// 2. With index and value using enumerated():\nfor (index, item) in items.enumerated() {\n    print(\"\\(index): \\(item)\")\n}\n\n// 3. Using forEach closure:\nitems.forEach { print($0) }\n```",
  },
  {
    id: 'swift-col-6',
    round: 5,
    roundTitle: 'Round 5 — Collections & Tuples ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a tuple in Swift?',
    expectedKeypoints: [
      'Compound type grouping multiple values into a single compound value',
      'Values in a tuple can be of different types',
      'Can have named elements or accessed via index (.0, .1)',
      'Ideal for returning multiple values from a function without creating a full struct',
    ],
    modelAnswer:
      "A tuple in Swift is a lightweight compound type that groups multiple values into a single compound value. The elements can be of different types:\n```swift\nlet httpResponse = (statusCode: 404, message: \"Not Found\")\nprint(httpResponse.statusCode) // 404\nprint(httpResponse.message)    // \"Not Found\"\n```\nTuples are particularly useful for temporarily grouping related values or returning multiple values from a function without declaring a full `struct`.",
  },

  // ==========================================
  // ROUND 6: OOPS IN SWIFT
  // ==========================================
  {
    id: 'swift-oop-1',
    round: 6,
    roundTitle: 'Round 6 — OOP & Structs vs Classes ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are the OOP concepts in Swift?',
    expectedKeypoints: [
      'Classes and Objects: Blueprints and instances',
      'Encapsulation: Bundling data and methods, controlled with access control modifiers',
      'Inheritance: Subclassing allowing classes to inherit properties and methods from a superclass',
      'Polymorphism: Method overriding (`override`) and protocol conformance',
      'Abstraction: Hiding implementation details using protocols and abstract interfaces',
    ],
    modelAnswer:
      "Swift supports core Object-Oriented Programming principles:\n1. Encapsulation: Bundling state and behavior inside types, controlling visibility via access specifiers (`private`, `fileprivate`, `internal`, `public`, `open`).\n2. Inheritance: Subclasses can inherit methods and properties from a base class using `class Subclass: Superclass`.\n3. Polymorphism: Overriding methods with the `override` keyword, and dynamic dispatch via protocols.\n4. Abstraction: Defining contracts and hiding implementation details through Protocols.\nAdditionally, Swift emphasizes Protocol-Oriented Programming (POP) alongside OOP.",
  },
  {
    id: 'swift-oop-2',
    round: 6,
    roundTitle: 'Round 6 — OOP & Structs vs Classes ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a class?',
    expectedKeypoints: [
      'Reference type blueprint for creating objects',
      'Instances share state via heap memory pointers',
      'Supports inheritance, type casting, deinitializers (`deinit`), and reference counting via ARC',
    ],
    modelAnswer:
      "A `class` in Swift is a reference type blueprint used to define objects. When a class instance is assigned to a variable or passed to a function, a reference (pointer) to the shared heap-allocated instance is passed, not a copy. Classes support single inheritance, type casting, deinitializers (`deinit`), and are managed by ARC.",
  },
  {
    id: 'swift-oop-3',
    round: 6,
    roundTitle: 'Round 6 — OOP & Structs vs Classes ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a struct?',
    expectedKeypoints: [
      'Value type blueprint for encapsulating data and behavior',
      'Instances are copied when assigned to variables or passed to functions',
      'Automatically receives a memberwise initializer',
      'Stored directly on the stack (unless escaping or wrapped inside a class)',
      'Preferred by Apple for the vast majority of custom data models',
    ],
    modelAnswer:
      "A `struct` (structure) in Swift is a value type used to encapsulate properties and methods. When a struct instance is assigned to another variable or passed to a function, Swift copies its value rather than sharing a reference. Structs automatically receive a memberwise initializer from the compiler, cannot participate in class inheritance (though they can conform to protocols), and do not need a `deinit` method.",
  },
  {
    id: 'swift-oop-4',
    round: 6,
    roundTitle: 'Round 6 — OOP & Structs vs Classes ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between class and struct.',
    expectedKeypoints: [
      'Class is a Reference Type (Heap-allocated, shared pointer); Struct is a Value Type (Stack-allocated, copied on assignment)',
      'Inheritance: Classes support subclassing; Structs do not support inheritance (only protocols)',
      'Deinitializer: Classes have `deinit`; Structs do not',
      'Initializers: Structs get an automatic memberwise initializer; Classes do not',
      'Identity: Classes use `===` to test identity (same memory address); Structs compare values with `==` (Equatable)',
      'Mutating methods: Struct methods modifying self must be marked `mutating`; Class methods do not need this',
    ],
    modelAnswer:
      "Core differences between Class and Struct:\n• Type Semantics: Classes are Reference types (modifying one reference affects all references pointing to the instance). Structs are Value types (modifying an instance only affects that specific copy).\n• Memory Allocation: Classes allocate on the Heap with ARC overhead. Structs are generally allocated on the Stack, making them much faster.\n• Inheritance: Classes can inherit from a superclass. Structs cannot inherit from other structs (they use protocols for polymorphism).\n• Deinitialization: Classes can have a `deinit` block triggered when reference count reaches 0. Structs do not have deinitializers.\n• Default Initializer: Structs get an automatic memberwise initializer. Classes require explicit initializers unless all properties have defaults.\n• Apple Rule of Thumb: Use structs by default; use classes only when reference identity, inheritance, or Objective-C interoperability is required.",
  },
  {
    id: 'swift-oop-5',
    round: 6,
    roundTitle: 'Round 6 — OOP & Structs vs Classes ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is inheritance?',
    expectedKeypoints: [
      'OOP mechanism where a class adopts properties, methods, and subscripts from another class',
      'Base/Parent class passes functionality down to Subclasses/Child classes',
      'Subclasses can override superclass behavior using the `override` keyword',
      'Can be prevented by marking classes or members with the `final` keyword',
    ],
    modelAnswer:
      "Inheritance is an OOP mechanism where a subclass inherits characteristics (methods, properties, and subscripts) from a superclass. In Swift, inheritance is exclusive to classes (structs and enums do not support inheritance):\n```swift\nclass Vehicle {\n    var speed = 0\n    func makeNoise() {}\n}\n\nclass Car: Vehicle {\n    override func makeNoise() {\n        print(\"Vroom!\")\n    }\n}\n```\nTo prevent a class or method from being overridden, prepend the `final` keyword.",
  },
  {
    id: 'swift-oop-6',
    round: 6,
    roundTitle: 'Round 6 — OOP & Structs vs Classes ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Does Swift support multiple inheritance?',
    expectedKeypoints: [
      'No, Swift does not support multiple class inheritance (a class can only inherit from one superclass)',
      'Prevents the "Diamond Problem" of ambiguity',
      'Supports multiple protocol conformance to achieve multi-faceted composition',
    ],
    modelAnswer:
      "No, Swift does not support multiple class inheritance. A Swift class can only inherit from a single superclass, avoiding the classic 'Diamond Problem' of method resolution ambiguity. However, Swift achieves the benefits of multiple inheritance cleanly by allowing a class (or struct) to conform to any number of Protocols.",
  },
  {
    id: 'swift-oop-7',
    round: 6,
    roundTitle: 'Round 6 — OOP & Structs vs Classes ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is polymorphism?',
    expectedKeypoints: [
      'Ability of different types to respond to the same interface or method call in their own specific way',
      'Runtime polymorphism: Subclass overriding superclass methods via dynamic dispatch',
      'Compile-time/Protocol polymorphism: Types conforming to a protocol, or Generics',
    ],
    modelAnswer:
      "Polymorphism is the ability of different types to be treated through a uniform interface while executing type-specific implementations. Swift implements polymorphism in two main ways:\n1. Subclass Overriding: A child class overrides a parent class method using `override func`.\n2. Protocol-Based Polymorphism: Multiple unrelated types conform to the same protocol, allowing code to interact with them via that protocol without knowing their concrete types.",
  },
  {
    id: 'swift-oop-8',
    round: 6,
    roundTitle: 'Round 6 — OOP & Structs vs Classes ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is encapsulation?',
    expectedKeypoints: [
      'Bundling data (properties) and methods operating on that data inside a single unit (class/struct)',
      'Hiding internal implementation details and protecting state from unintended external modification',
      'Managed through access control modifiers: private, fileprivate, internal, public, open',
    ],
    modelAnswer:
      "Encapsulation is the principle of bundling state (stored properties) and behavior (methods) together into a single cohesive type, while restricting direct access to the internal state from the outside. In Swift, encapsulation is enforced using access modifiers (`private`, `fileprivate`, `internal`, `public`, `open`) and computed property getters/setters.",
  },
  {
    id: 'swift-oop-9',
    round: 6,
    roundTitle: 'Round 6 — OOP & Structs vs Classes ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is an initializer (init)?',
    expectedKeypoints: [
      'Special method called to prepare an instance of a class, struct, or enum for use',
      'Sets initial values for all stored properties and ensures initialization safety',
      'Designated initializers, convenience initializers, failable initializers (`init?`), and required initializers',
    ],
    modelAnswer:
      "An initializer (`init`) is a special method invoked to prepare an instance of a class, struct, or enum for use. Swift guarantees that all non-optional stored properties are fully initialized before an instance can be used.\nSwift features:\n• Designated Initializers: Primary initializers that fully initialize all properties.\n• Convenience Initializers: Secondary helper initializers in classes that must ultimately call a designated initializer (`convenience init`).\n• Failable Initializers (`init?`): Initializers that return `nil` if initialization requirements fail.",
  },
  {
    id: 'swift-oop-10',
    round: 6,
    roundTitle: 'Round 6 — OOP & Structs vs Classes ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a deinitializer (deinit)?',
    expectedKeypoints: [
      'Special method called immediately before a class instance is deallocated from memory',
      'Available only on classes (reference types)',
      'Cannot accept parameters or parentheses',
      'Used to release non-ARC resources (open files, network sockets, notifications, timer invalidations)',
    ],
    modelAnswer:
      "A deinitializer (`deinit`) is a method called automatically by the system right before a class instance is deallocated and its memory freed by ARC. Deinitializers are only available on classes:\n```swift\nclass FileHandler {\n    init() { print(\"File opened\") }\n    deinit {\n        print(\"File closed, memory freed\")\n    }\n}\n```\nIt is used to perform custom cleanup, such as invalidating timers, closing file handles, or removing notification observers.",
  },

  // ==========================================
  // ROUND 7: OPTIONALS & SAFETY
  // ==========================================
  {
    id: 'swift-opt-1',
    round: 7,
    roundTitle: 'Round 7 — Optionals & Safety Mastery 🔥 Very Important',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is an optional?',
    expectedKeypoints: [
      'A type indicating that a variable can either hold a wrapped value or contain nothing (nil)',
      'Declared with `?`, e.g., `var email: String?`',
      'Standard Library enum `Optional<Wrapped>`',
    ],
    modelAnswer:
      "An Optional is an explicit Swift type that indicates a variable or constant can either have a value of type `Wrapped` or have no value at all (`nil`). By making nullability explicit in the type system, Swift distinguishes between a guarantee of data and a possibility of data absence.",
  },
  {
    id: 'swift-opt-2',
    round: 7,
    roundTitle: 'Round 7 — Optionals & Safety Mastery 🔥 Very Important',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Why does Swift use optionals?',
    expectedKeypoints: [
      'To enforce null-safety at compile-time',
      'Eliminates unexpected runtime crashes caused by accessing null references',
      'Makes APIs expressive and unambiguous regarding whether a value is guaranteed to exist',
    ],
    modelAnswer:
      "Swift uses optionals to provide compile-time null safety. In languages without optionals, any pointer can unexpectedly be null, leading to runtime null-pointer crashes. Swift eliminates this by disallowing `nil` on normal types. When an operation can fail or yield no result (like looking up an item in a dictionary or parsing an integer from a string), returning an optional forces the caller to explicitly handle both outcomes.",
  },
  {
    id: 'swift-opt-3',
    round: 7,
    roundTitle: 'Round 7 — Optionals & Safety Mastery 🔥 Very Important',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is optional unwrapping?',
    expectedKeypoints: [
      'The process of extracting the underlying value from an Optional container',
      'Safe techniques: `if let`, `guard let`, nil-coalescing `??`, optional pattern matching (`switch`)',
      'Unsafe technique: force unwrapping (`!`)',
    ],
    modelAnswer:
      "Optional unwrapping is the process of retrieving the wrapped value from an optional container so it can be used as a regular, non-optional value. Because an optional is like a sealed box containing either a value or nothing, unwrapping opens the box. Swift provides safe unwrapping methods (`if let`, `guard let`, `??`) and unsafe unwrapping (`!`).",
  },
  {
    id: 'swift-opt-4',
    round: 7,
    roundTitle: 'Round 7 — Optionals & Safety Mastery 🔥 Very Important',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is if let?',
    expectedKeypoints: [
      'Conditional optional binding statement',
      'Extracts value into a constant if not nil and executes the block',
      'The unwrapped constant is only accessible inside the `if` block scope',
    ],
    modelAnswer:
      "`if let` is an optional binding construct that unwraps an optional if it contains a value and executes a block of code with the unwrapped value available inside that block's scope:\n```swift\nlet input: String? = \"Swift 6\"\nif let version = input {\n    print(\"Version is: \\(version)\") // version is String\n} else {\n    print(\"No version provided\")\n}\n```",
  },
  {
    id: 'swift-opt-5',
    round: 7,
    roundTitle: 'Round 7 — Optionals & Safety Mastery 🔥 Very Important',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is guard let?',
    expectedKeypoints: [
      'Early-exit optional binding construct',
      'Requires an `else` branch that MUST transfer control out of the scope (return, break, continue, throw)',
      'The unwrapped variable remains in scope for the rest of the function',
      'Prevents nested if-let "pyramids of doom"',
    ],
    modelAnswer:
      "`guard let` is an early-exit statement used to unwrap optionals. If the optional is nil, the `else` block executes and *must* exit the current function or loop scope using `return`, `throw`, `break`, or `fatalError`.\n```swift\nfunc processUser(id: String?) {\n    guard let userId = id else {\n        print(\"Invalid ID\")\n        return\n    }\n    // userId is a non-optional String available in the rest of this function!\n    print(\"Processing user: \\(userId)\")\n}\n```",
  },
  {
    id: 'swift-opt-6',
    round: 7,
    roundTitle: 'Round 7 — Optionals & Safety Mastery 🔥 Very Important',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between if let and guard let.',
    expectedKeypoints: [
      'Scope: `if let` keeps unwrapped variable scoped inside `{ ... }`; `guard let` keeps it in scope for the rest of the enclosing function',
      'Exit requirement: `guard` requires an early exit (`return`, `throw`, etc.) in the `else` block; `if let` does not',
      'Readability: `guard let` avoids nested indentation (the pyramid of doom), keeping the "happy path" un-indented',
    ],
    modelAnswer:
      "Key differences:\n1. Variable Scope: In `if let`, the unwrapped constant is only available inside the `if` body. In `guard let`, the unwrapped constant remains in scope throughout the rest of the surrounding block.\n2. Control Flow: `guard` requires an `else` block that must exit the current scope (using `return`, `throw`, `break`, or `continue`). `if let` allows normal sequential execution regardless of whether it succeeded.\n3. Code Clarity: `guard let` handles preconditions at the start of a function, keeping the main logic flat rather than deeply indented in nested `if-let` ladders.",
  },
  {
    id: 'swift-opt-7',
    round: 7,
    roundTitle: 'Round 7 — Optionals & Safety Mastery 🔥 Very Important',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is force unwrapping (!)?',
    expectedKeypoints: [
      'Directly extracting the value of an optional with `!` without checking if it is nil first',
      'Promises the compiler that the value definitely exists',
    ],
    modelAnswer:
      "Force unwrapping is using the exclamation point `!` after an optional variable to retrieve its value without safely checking if it is nil first. For example, `let text: String = optionalText!`. It forces the compiler to treat the value as non-optional.",
  },
  {
    id: 'swift-opt-8',
    round: 7,
    roundTitle: 'Round 7 — Optionals & Safety Mastery 🔥 Very Important',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Why is force unwrapping dangerous?',
    expectedKeypoints: [
      'Causes an instant, uncatchable runtime crash if the value is nil',
      'Bypasses Swift’s compile-time safety protections',
      'Common cause of app crashes in production',
    ],
    modelAnswer:
      "Force unwrapping is dangerous because if the optional happens to be `nil` at runtime, Swift throws a fatal error that cannot be caught by a `do-catch` block. The application will crash immediately on the user's device. It completely circumvents Swift's type-safety philosophy and is a primary source of production app crashes.",
  },
  {
    id: 'swift-opt-9',
    round: 7,
    roundTitle: 'Round 7 — Optionals & Safety Mastery 🔥 Very Important',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is the nil-coalescing operator (??)?',
    expectedKeypoints: [
      'Operator providing a default fallback value if an optional is nil',
      'Syntax: `optional ?? fallback`',
      'Guarantees a non-optional result without crashing',
    ],
    modelAnswer:
      "The nil-coalescing operator (`??`) unwraps an optional if it has a value, or provides a default fallback value if the optional is `nil`:\n```swift\nlet enteredNickname: String? = nil\nlet displayName = enteredNickname ?? \"Anonymous\"\n```\n`displayName` is guaranteed to be a non-optional `String`.",
  },
  {
    id: 'swift-opt-10',
    round: 7,
    roundTitle: 'Round 7 — Optionals & Safety Mastery 🔥 Very Important',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is optional chaining (?.)?',
    expectedKeypoints: [
      'Safely calling methods, properties, or subscripts on an optional value',
      'If any component is nil, the entire chain evaluates to nil without throwing a crash',
      'Always wraps the return value in an optional',
    ],
    modelAnswer:
      "Optional chaining (`?.`) allows you to safely drill into nested properties, methods, or subscripts on an optional. If the target is nil, the entire expression evaluates to nil gracefully instead of triggering a crash:\n```swift\nlet postalCode = employee?.department?.company?.address?.postalCode\n```\nIf any object along the path is nil, `postalCode` evaluates to `nil`.",
  },

  // ==========================================
  // ROUND 8: PROTOCOLS & EXTENSIONS
  // ==========================================
  {
    id: 'swift-proto-1',
    round: 8,
    roundTitle: 'Round 8 — Protocols, Extensions & POP ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a protocol in Swift?',
    expectedKeypoints: [
      'A blueprint of methods, properties, and other requirements that suit a particular task',
      'Similar to interfaces in Java/C# and traits in Rust',
      'Can be adopted by classes, structs, or enums',
      'Defines the "what" rather than the "how"',
    ],
    modelAnswer:
      "A protocol in Swift defines a blueprint of methods, properties, and other requirements. Any `class`, `struct`, or `enum` that satisfies those requirements is said to conform to the protocol:\n```swift\nprotocol Drivable {\n    var speed: Double { get set }\n    func drive()\n}\n```\nProtocols do not implement behavior themselves (unless given default implementations via protocol extensions); they specify a contract.",
  },
  {
    id: 'swift-proto-2',
    round: 8,
    roundTitle: 'Round 8 — Protocols, Extensions & POP ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Why are protocols used?',
    expectedKeypoints: [
      'Decouples interface from concrete implementation (Dependency Inversion)',
      'Enables unit testing and mocking',
      'Allows both value types (structs) and reference types (classes) to share common interfaces',
      'Core foundation of Protocol-Oriented Programming (POP)',
    ],
    modelAnswer:
      "Protocols are used to decouple code, define contracts between components, and enable flexible composition without rigid class hierarchies. They make dependency injection and unit testing seamless by allowing mock implementations. Furthermore, because structs cannot inherit from each other, protocols allow value types to achieve polymorphism and shared interfaces.",
  },
  {
    id: 'swift-proto-3',
    round: 8,
    roundTitle: 'Round 8 — Protocols, Extensions & POP ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Can a struct conform to a protocol?',
    expectedKeypoints: [
      'Yes, structs can conform to one or multiple protocols',
      'If protocol methods mutate properties, they must be marked `mutating`',
    ],
    modelAnswer:
      "Yes, structs can conform to one or multiple protocols. This is one of Swift's greatest strengths. If a protocol method needs to mutate the struct's stored properties, the protocol defines the method as `mutating func methodName()` so conforming structs can modify their state.",
  },
  {
    id: 'swift-proto-4',
    round: 8,
    roundTitle: 'Round 8 — Protocols, Extensions & POP ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is protocol inheritance?',
    expectedKeypoints: [
      'A protocol can inherit from one or more other protocols',
      'A conforming type must satisfy requirements of all inherited protocols',
      'Allows creating specialized protocols composed of smaller, focused protocols',
    ],
    modelAnswer:
      "Protocol inheritance occurs when a protocol inherits requirements from one or more other protocols:\n```swift\nprotocol Identifiable {\n    var id: String { get }\n}\n\nprotocol UserProfile: Identifiable {\n    var name: String { get }\n}\n```\nAny type conforming to `UserProfile` must implement both `name` and `id`.",
  },
  {
    id: 'swift-proto-5',
    round: 8,
    roundTitle: 'Round 8 — Protocols, Extensions & POP ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is an extension in Swift?',
    expectedKeypoints: [
      'Allows adding new functionality to an existing class, struct, enum, or protocol',
      'Can extend types even without access to original source code (e.g., standard library types)',
      'Organizes code into logical groupings and separates protocol conformance',
    ],
    modelAnswer:
      "An extension in Swift allows you to add new functionality (computed properties, methods, initializers, subscripts, or protocol conformances) to an existing `class`, `struct`, `enum`, or `protocol`, even if you do not own the original source code (such as extending `String` or `UIView`).\n```swift\nextension String {\n    func trimmed() -> String {\n        return self.trimmingCharacters(in: .whitespacesAndNewlines)\n    }\n}\n```",
  },
  {
    id: 'swift-proto-6',
    round: 8,
    roundTitle: 'Round 8 — Protocols, Extensions & POP ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What can you do with extensions?',
    expectedKeypoints: [
      'Add computed instance properties and computed type properties (cannot add stored properties)',
      'Define instance and type methods',
      'Provide new convenience initializers',
      'Make an existing type conform to a protocol',
      'Define nested types',
    ],
    modelAnswer:
      "With extensions in Swift, you can:\n1. Add computed instance and type properties (Note: extensions cannot add stored properties or property observers to existing properties).\n2. Add new instance and type methods.\n3. Add new convenience or custom initializers.\n4. Adopt and conform to protocols (clean architecture practice).\n5. Define subscripts and nested types.",
  },
  {
    id: 'swift-proto-7',
    round: 8,
    roundTitle: 'Round 8 — Protocols, Extensions & POP ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between inheritance and extension.',
    expectedKeypoints: [
      'Inheritance creates a new subclass; Extension modifies/enhances the existing type in place',
      'Inheritance applies ONLY to classes; Extensions apply to classes, structs, enums, and protocols',
      'Inheritance can override methods and add stored properties; Extensions cannot override existing methods or add stored properties',
    ],
    modelAnswer:
      "Comparison:\n• Scope: Inheritance creates a brand new derived class (`class Dog: Animal`). Extensions enrich the existing type directly without creating a new type.\n• Type Compatibility: Inheritance only works on classes. Extensions work on classes, structs, enums, and protocols.\n• Stored State: Subclasses can declare new stored properties. Extensions cannot add stored properties.\n• Overriding: Subclasses can override superclass methods. Extensions cannot override existing methods of the extended type.",
  },
  {
    id: 'swift-proto-8',
    round: 8,
    roundTitle: 'Round 8 — Protocols, Extensions & POP ⭐',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'What is protocol-oriented programming (POP)?',
    expectedKeypoints: [
      'Swift’s core design paradigm emphasizing composition via protocols over classical inheritance',
      'Default method implementations using protocol extensions',
      'Horizontal sharing of behavior across value types and reference types without inheritance trees',
      'Favors "what a type can do" rather than "what a type is"',
    ],
    modelAnswer:
      "Protocol-Oriented Programming (POP) is Swift's design philosophy introduced at WWDC 2015. Instead of relying on deep, rigid class inheritance hierarchies ('is-a' relationships), POP emphasizes small, composable protocols ('can-do' capabilities).\n\nBy leveraging Protocol Extensions, developers can provide default implementations for protocol requirements. Types can adopt multiple protocols and immediately inherit their behavior, allowing value types (structs and enums) to share polymorphic functionality without the overhead or fragility of OOP inheritance trees.",
  },

  // ==========================================
  // ROUND 9: MEMORY MANAGEMENT (ARC)
  // ==========================================
  {
    id: 'swift-arc-1',
    round: 9,
    roundTitle: 'Round 9 — Memory Management (ARC) ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is ARC (Automatic Reference Counting)?',
    expectedKeypoints: [
      'Swift’s compile-time memory management mechanism',
      'Tracks and manages memory usage by keeping count of strong references to class instances',
      'Deallocates memory automatically when an object’s reference count drops to zero',
      'Applies only to reference types (classes), not value types (structs/enums)',
    ],
    modelAnswer:
      "ARC (Automatic Reference Counting) is Swift's memory management system. It tracks the number of active strong references to each class instance in memory. When the count of strong references drops to zero, ARC immediately and deterministically frees that instance from heap memory. ARC works at compile-time by inserting retain and release calls into the binary, avoiding the pauses of a background garbage collector.",
  },
  {
    id: 'swift-arc-2',
    round: 9,
    roundTitle: 'Round 9 — Memory Management (ARC) ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'How does ARC work in Swift?',
    expectedKeypoints: [
      'Whenever a class instance is created, ARC allocates a chunk of heap memory and sets its reference count to 1',
      'Assigning the instance to another variable or property increments the reference count (retain)',
      'Setting a variable to nil or letting it go out of scope decrements the reference count (release)',
      'When reference count reaches 0, the deinitializer (`deinit`) is called and memory is deallocated',
    ],
    modelAnswer:
      "ARC works by tracking strong references:\n1. Allocation: When you instantiate a class, ARC allocates heap memory storing type metadata and property values, initializing the reference count to 1.\n2. Retain: Every time another property or variable holds a strong reference to that object, ARC increments the count.\n3. Release: When a reference is set to nil or goes out of scope, ARC decrements the count.\n4. Deallocation: As soon as the count reaches 0, ARC calls `deinit` and immediately reclaims the heap memory.",
  },
  {
    id: 'swift-arc-3',
    round: 9,
    roundTitle: 'Round 9 — Memory Management (ARC) ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a retain cycle?',
    expectedKeypoints: [
      'A condition where two or more objects hold strong references to each other',
      'Because each holds the other strongly, their reference counts can never reach zero',
      'Causes a memory leak: objects remain indefinitely allocated in memory',
      'Resolved using `weak` or `unowned` references',
    ],
    modelAnswer:
      "A retain cycle (strong reference cycle) occurs when two or more class instances hold strong references to each other, or when a closure strongly captures an instance that also retains the closure. Because both objects keep each other's reference count at 1 or higher, neither object can ever be deallocated, creating a memory leak. Retain cycles are broken using `weak` or `unowned` references.",
  },
  {
    id: 'swift-arc-4',
    round: 9,
    roundTitle: 'Round 9 — Memory Management (ARC) ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a strong reference?',
    expectedKeypoints: [
      'The default reference type in Swift',
      'Increments the reference count of the target instance',
      'Protects the object from being deallocated while the reference exists',
    ],
    modelAnswer:
      "A strong reference is the default reference type in Swift. Whenever you declare a property or variable without modifiers, it is strong. A strong reference increments the target instance's reference count, preventing ARC from deallocating the object as long as the strong reference remains active.",
  },
  {
    id: 'swift-arc-5',
    round: 9,
    roundTitle: 'Round 9 — Memory Management (ARC) ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a weak reference?',
    expectedKeypoints: [
      'A reference that does NOT increment the target’s reference count',
      'Always declared with the `weak` keyword as a mutable optional `var`',
      'Automatically set to `nil` by ARC when the referenced object is deallocated ("zeroing weak reference")',
    ],
    modelAnswer:
      "A `weak` reference is a reference that does not keep a strong hold on the instance it refers to, meaning it does not increment the reference count. When the referenced instance is deallocated, ARC automatically sets the weak reference to `nil`. Because it can become nil, a weak reference must always be declared as an optional variable (`weak var`). Common in delegate patterns: `weak var delegate: SomeDelegate?`.",
  },
  {
    id: 'swift-arc-6',
    round: 9,
    roundTitle: 'Round 9 — Memory Management (ARC) ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is an unowned reference?',
    expectedKeypoints: [
      'A reference that does not increment reference count, but assumes the referenced object will never be nil during its lifetime',
      'Declared with `unowned` keyword as a non-optional variable or constant',
      'Accessing an unowned reference after the object is deallocated causes a fatal runtime crash',
    ],
    modelAnswer:
      "An `unowned` reference does not increase the reference count of the referenced object, but unlike `weak`, it is expected to always have a value and is defined as a non-optional. You use `unowned` when the other instance has the same or longer lifetime. If you access an unowned reference after its target has been deallocated, your app will trigger a fatal runtime error.",
  },
  {
    id: 'swift-arc-7',
    round: 9,
    roundTitle: 'Round 9 — Memory Management (ARC) ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between weak and unowned.',
    expectedKeypoints: [
      'weak: Always an optional `var`, automatically zeroed (set to nil) upon deallocation; use when referenced object can have a shorter lifetime or become nil',
      'unowned: Non-optional, not zeroed; use when referenced object is guaranteed to have the same or longer lifetime',
      'Accessing a dangling weak reference returns nil; accessing a dangling unowned reference crashes',
    ],
    modelAnswer:
      "Key differences:\n• Nullability: `weak` must always be an optional `var` because it will become `nil` when the target is deallocated. `unowned` is typically non-optional.\n• Safety: When the target object is deallocated, ARC sets a `weak` reference to `nil`. An `unowned` reference does not get set to nil; attempting to access it after deallocation causes a runtime crash.\n• Lifetime Guideline: Use `weak` when the referenced object can be deallocated before the referencing object (e.g., delegates). Use `unowned` when both objects are created together and deallocated together (e.g., CreditCard and Customer).",
  },
  {
    id: 'swift-arc-8',
    round: 9,
    roundTitle: 'Round 9 — Memory Management (ARC) ⭐',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'How do you resolve retain cycles in closures?',
    expectedKeypoints: [
      'Define a closure capture list specifying `[weak self]` or `[unowned self]`',
      'Inside the closure, safely unwrap `self` via `guard let self = self else { return }`',
    ],
    modelAnswer:
      "Retain cycles in closures are resolved by defining a Capture List at the start of the closure parameters, capturing `self` weakly:\n```swift\nclass ViewModel {\n    var onDataLoaded: (() -> Void)?\n    \n    func start() {\n        onDataLoaded = { [weak self] in\n            guard let self = self else { return }\n            self.updateUI()\n        }\n    }\n}\n```\nBy declaring `[weak self]`, the closure retains only a weak reference to the enclosing instance, allowing ARC to deallocate the instance when appropriate.",
  },
  {
    id: 'swift-arc-9',
    round: 9,
    roundTitle: 'Round 9 — Memory Management (ARC) ⭐',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'What is a capture list in closures?',
    expectedKeypoints: [
      'A bracketed list `[weak self, unowned delegate]` placed before closure parameters',
      'Explicitly controls how variables and reference types from the surrounding scope are captured (by strong, weak, or unowned reference, or by value)',
    ],
    modelAnswer:
      "A capture list defines the rules for how a closure captures references and variables from the outer context. It is written in square brackets right after the opening brace of a closure:\n```swift\nlet closure = { [weak self, unowned parent] in\n    // self is captured weakly\n}\n```\nCapture lists can also capture value types by copy rather than by reference at the moment of closure definition (e.g., `[count] in`).",
  },

  // ==========================================
  // ROUND 10: ERROR HANDLING
  // ==========================================
  {
    id: 'swift-err-1',
    round: 10,
    roundTitle: 'Round 10 — Error Handling & Control Flow ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How is error handling done in Swift?',
    expectedKeypoints: [
      'Errors conform to the `Error` protocol (typically modeled using enums)',
      'Functions that can produce errors are marked with the `throws` keyword',
      'Errors are raised using `throw errorInstance`',
      'Calling throwing functions requires `try` and must be wrapped inside a `do-catch` block',
    ],
    modelAnswer:
      "Error handling in Swift is handled using four key steps:\n1. Defining Errors: Create an enum conforming to the `Error` protocol.\n2. Throwing: Mark functions with `throws` and emit errors using `throw`.\n3. Calling: Call throwing functions preceded by `try`, `try?`, or `try!`.\n4. Handling: Handle errors within a `do-catch` block to handle distinct failure cases gracefully.",
  },
  {
    id: 'swift-err-2',
    round: 10,
    roundTitle: 'Round 10 — Error Handling & Control Flow ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is the Error protocol?',
    expectedKeypoints: [
      'Empty marker protocol in the Swift Standard Library',
      'Types representing error conditions must conform to it',
      'Enums are ideal because their cases can model distinct error states and carry associated values',
    ],
    modelAnswer:
      "The `Error` protocol is an empty marker protocol provided by the Swift Standard Library. Any type that conforms to `Error` can be used in Swift's error handling system:\n```swift\nenum NetworkError: Error {\n    case badURL\n    case timeout(seconds: Int)\n    case serverError(code: Int)\n}\n```\nEnums with associated values are the idiomatic choice for modeling errors in Swift.",
  },
  {
    id: 'swift-err-3',
    round: 10,
    roundTitle: 'Round 10 — Error Handling & Control Flow ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is throws?',
    expectedKeypoints: [
      'Keyword added to a function declaration indicating that it can throw an error',
      'Placed before the return arrow `->` in the function signature',
      'Propagates errors up the call stack to the caller',
    ],
    modelAnswer:
      "`throws` is a keyword placed in a function or initializer signature to indicate that the function can throw an error during execution:\n```swift\nfunc parseJSON(from data: Data) throws -> [String: Any] {\n    // Can throw DecodingError\n}\n```\nAny caller of this function is required by the compiler to use `try`.",
  },
  {
    id: 'swift-err-4',
    round: 10,
    roundTitle: 'Round 10 — Error Handling & Control Flow ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is do-catch?',
    expectedKeypoints: [
      'Pattern used to catch and handle errors thrown by code',
      '`do` block contains code that might throw (preceded by `try`)',
      '`catch` block executes if an error occurs, providing an implicit `error` constant or pattern matching specific error cases',
    ],
    modelAnswer:
      "`do-catch` is Swift's mechanism for catching and handling errors:\n```swift\ndo {\n    let file = try readFile(named: \"config.json\")\n    print(file)\n} catch FileError.notFound {\n    print(\"File was not found!\")\n} catch {\n    print(\"An unexpected error occurred: \\(error.localizedDescription)\")\n}\n```\nInside a general `catch` block, Swift provides an implicit `error` constant.",
  },
  {
    id: 'swift-err-5',
    round: 10,
    roundTitle: 'Round 10 — Error Handling & Control Flow ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between try, try?, and try!.',
    expectedKeypoints: [
      '`try`: Standard call, must be inside `do-catch` or in a throwing function; propagates errors',
      '`try?`: Converts throwing call to an Optional; returns the value on success, or `nil` on error',
      '`try!`: Asserts the call will never fail; crashes with fatal error if an error is thrown',
    ],
    modelAnswer:
      "Differences:\n• `try`: Used inside a `do-catch` block or throwing function. If an error is thrown, execution transfers to the `catch` block or propagates upward.\n• `try?`: Converts the result of a throwing function into an Optional. If successful, it returns `Optional(value)`. If an error is thrown, it discards the error details and returns `nil`.\n• `try!`: Force-executes the throwing expression. If the function succeeds, you get the direct value. If it throws an error, the app crashes with a runtime error. Should only be used when failure is impossible (e.g., loading an asset guaranteed to be bundled in the app binary).",
  },
  {
    id: 'swift-err-6',
    round: 10,
    roundTitle: 'Round 10 — Error Handling & Control Flow ⭐',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'What is rethrows?',
    expectedKeypoints: [
      'Keyword indicating a function only throws an error if one of its closure arguments throws an error',
      'If caller passes a non-throwing closure, the function does NOT need to be called with `try`',
      'Used by standard library higher-order functions like `map`, `filter`, and `forEach`',
    ],
    modelAnswer:
      "A function marked with `rethrows` can only throw errors if one of its function/closure parameters throws an error:\n```swift\nfunc execute(action: () throws -> Void) rethrows {\n    try action()\n}\n```\nIf you pass a non-throwing closure to `execute`, you can call it without `try`. But if you pass a closure that can throw, the call to `execute` itself requires `try`.",
  },
  {
    id: 'swift-err-7',
    round: 10,
    roundTitle: 'Round 10 — Error Handling & Control Flow ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is defer?',
    expectedKeypoints: [
      'Executes a block of code right before exiting the current scope',
      'Executes regardless of how the scope is exited (normal return, break, or thrown error)',
      'Multiple defer blocks execute in reverse order (LIFO: Last In, First Out)',
      'Commonly used for cleanup (closing file descriptors, releasing locks)',
    ],
    modelAnswer:
      "`defer` is a statement used to execute a block of code just before the current execution scope is exited, regardless of how it exits (via a `return`, `throw`, `break`, etc.):\n```swift\nfunc processFile(filename: String) throws {\n    let file = openFile(filename)\n    defer {\n        closeFile(file) // Guaranteed to run on exit!\n    }\n    try writeData(to: file)\n}\n```\nIf multiple `defer` statements appear in the same scope, they execute in reverse order of appearance (Last In, First Out).",
  },

  // ==========================================
  // ROUND 11: ADVANCED SWIFT
  // ==========================================
  {
    id: 'swift-adv-1',
    round: 11,
    roundTitle: 'Round 11 — Advanced Swift Mechanics ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are generics in Swift?',
    expectedKeypoints: [
      'Enables writing flexible, reusable functions and types that can work with any type',
      'Maintains full type safety without type erasure or casting',
      'Uses type parameters (e.g., `<T>`, `<Element>`) with optional protocol constraints (e.g., `<T: Equatable>`)',
    ],
    modelAnswer:
      "Generics enable you to write flexible, reusable code that can work with any type while maintaining complete compile-time type safety. Instead of writing separate functions for `Int`, `String`, etc., you use a placeholder type parameter:\n```swift\nfunc swapValues<T>(_ a: inout T, _ b: inout T) {\n    let temp = a\n    a = b\n    b = temp\n}\n```\nSwift Collections (`Array<Element>`, `Dictionary<Key, Value>`) are built using generics.",
  },
  {
    id: 'swift-adv-2',
    round: 11,
    roundTitle: 'Round 11 — Advanced Swift Mechanics ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Why are generics used?',
    expectedKeypoints: [
      'Avoids code duplication across different data types',
      'Maintains strict type checking and eliminates runtime casting errors',
      'Allows expressive abstractions like data structures (Stacks, Queues, Result<T, E>)',
    ],
    modelAnswer:
      "Generics are used to eliminate code duplication while retaining strict type safety. Without generics, you would either have to duplicate logic for every data type or use loose typing (like `Any`), which sacrifices compile-time safety and requires error-prone downcasting.",
  },
  {
    id: 'swift-adv-3',
    round: 11,
    roundTitle: 'Round 11 — Advanced Swift Mechanics ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are access specifiers (open, public, internal, fileprivate, private)?',
    expectedKeypoints: [
      'open: Most permissive, accessible and subclassable/overridable outside the defining module',
      'public: Accessible outside defining module, but CANNOT be subclassed or overridden outside the module',
      'internal: Default access level, accessible anywhere within the defining module/target',
      'fileprivate: Accessible anywhere within the defining source file',
      'private: Accessible only within the enclosing declaration and extensions within the same file',
    ],
    modelAnswer:
      "Swift provides five levels of access control from least to most restrictive:\n1. `open`: Accessible from any module importing it; classes can be subclassed and methods overridden outside the module.\n2. `public`: Accessible from any module importing it, but CANNOT be subclassed or overridden outside its module.\n3. `internal` (Default): Accessible anywhere within the same module/target, but hidden outside.\n4. `fileprivate`: Accessible only within the single source file where it is declared.\n5. `private`: Accessible only within the enclosing type declaration (and its extensions in the same file).",
  },
  {
    id: 'swift-adv-4',
    round: 11,
    roundTitle: 'Round 11 — Advanced Swift Mechanics ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between open and public.',
    expectedKeypoints: [
      'Both allow entities to be accessed from outside the defining module',
      '`open` allows external modules to subclass the class and override its methods',
      '`public` restricts subclassing and method overriding to within the defining module only',
      '`open` applies only to classes and class members',
    ],
    modelAnswer:
      "The difference lies in subclassing and overriding across modules:\n• `public` allows code in another module to use the class or call the method, but prevents external modules from subclassing the class or overriding its methods.\n• `open` allows code in another module to both access the class AND subclass it or override its methods.\nApple uses `open` for framework classes designed to be subclassed (like `UIViewController`), and `public` when subclassing could break framework invariants.",
  },
  {
    id: 'swift-adv-5',
    round: 11,
    roundTitle: 'Round 11 — Advanced Swift Mechanics ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between fileprivate and private.',
    expectedKeypoints: [
      '`private`: Restricts access to the specific enclosing declaration scope and its extensions in that same file',
      '`fileprivate`: Allows access anywhere throughout the entire source file, across multiple separate types in that file',
    ],
    modelAnswer:
      "The difference:\n• `private` restricts access strictly to the enclosing declaration block (and extensions of that type in the same file). Other classes or structs defined in the same file cannot access it.\n• `fileprivate` makes the property or method accessible to any code, class, or struct defined anywhere within that same `.swift` file.",
  },
  {
    id: 'swift-adv-6',
    round: 11,
    roundTitle: 'Round 11 — Advanced Swift Mechanics ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is lazy loading (lazy var)?',
    expectedKeypoints: [
      'A property whose initial value is not calculated until the first time it is accessed',
      'Must always be declared with `lazy var` (cannot be `let` because its initial value is assigned after initialization)',
      'Useful when property initialization is computationally expensive or depends on external factors',
    ],
    modelAnswer:
      "A `lazy` stored property is a property whose initial value is not computed until the first time it is accessed in code. It must be declared as a `var` because its value is not set during instance initialization:\n```swift\nclass DataManager {\n    lazy var databaseConnection: DB = {\n        // Expensive setup performed only when databaseConnection is first accessed\n        return DB.connect()\n    }()\n}\n```\nLazy loading saves memory and computation time when the resource might not be needed immediately or at all.",
  },
  {
    id: 'swift-adv-7',
    round: 11,
    roundTitle: 'Round 11 — Advanced Swift Mechanics ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are property observers (willSet, didSet)?',
    expectedKeypoints: [
      'Observe and respond to changes in a property’s value',
      '`willSet`: Called immediately BEFORE the value is stored; provides `newValue`',
      '`didSet`: Called immediately AFTER the new value is stored; provides `oldValue`',
      'Commonly used in UIKit/AppKit for updating UI when model values change',
    ],
    modelAnswer:
      "Property observers monitor and respond to changes in a stored property's value:\n• `willSet`: Called immediately before the value is stored. It has access to the incoming value via the implicit parameter `newValue`.\n• `didSet`: Called immediately after the value has changed. It has access to the previous value via the implicit parameter `oldValue`.\n```swift\nvar score: Int = 0 {\n    willSet {\n        print(\"About to change score to \\(newValue)\")\n    }\n    didSet {\n        print(\"Score updated from \\(oldValue) to \\(score)\")\n        scoreLabel.text = \"Score: \\(score)\"\n    }\n}\n```",
  },
  {
    id: 'swift-adv-8',
    round: 11,
    roundTitle: 'Round 11 — Advanced Swift Mechanics ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are computed properties?',
    expectedKeypoints: [
      'Properties that do not store a value directly in memory',
      'Provide a getter (`get`) and an optional setter (`set`) to calculate a value indirectly',
      'Recomputed on every access',
    ],
    modelAnswer:
      "A computed property does not allocate storage in memory. Instead, it provides a getter (`get`) and optional setter (`set`) that dynamically compute its value whenever it is queried:\n```swift\nstruct Rectangle {\n    var width: Double\n    var height: Double\n    \n    var area: Double {\n        return width * height\n    }\n}\n```",
  },
  {
    id: 'swift-adv-9',
    round: 11,
    roundTitle: 'Round 11 — Advanced Swift Mechanics ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is static vs class keyword?',
    expectedKeypoints: [
      'Both define type-level properties or methods (called on the type itself, e.g., `Type.method()`)',
      '`static` methods/properties are final and CANNOT be overridden by subclasses',
      '`class` methods/properties CAN be overridden by subclasses (applies only to classes)',
    ],
    modelAnswer:
      "Both keywords define type-level methods and properties:\n• `static`: Associates the method or property with the type itself. It is implicitly `final`, meaning subclasses cannot override it. Works on structs, enums, and classes.\n• `class`: Also defines a type method or computed property on a class, but it CAN be overridden by subclasses.\nIn short: `static func` = non-overridable; `class func` = overridable in subclasses.",
  },
  {
    id: 'swift-adv-10',
    round: 11,
    roundTitle: 'Round 11 — Advanced Swift Mechanics ⭐',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'What is copy-on-write (COW)?',
    expectedKeypoints: [
      'An optimization strategy used by Swift standard library value types (Array, Dictionary, Set, String)',
      'Multiple variables share the same underlying memory buffer as long as they are only being read',
      'A true memory copy is created ONLY when one of the instances is modified (written to)',
      'Gives value semantics with the performance efficiency of reference types',
    ],
    modelAnswer:
      "Copy-on-Write (COW) is an optimization technique used in Swift's Standard Library collections (Array, Dictionary, Set, String). When you copy a value type (e.g., `var b = a`), Swift does not immediately duplicate the underlying memory buffer on the heap; both variables point to the same memory buffer.\n\nOnly when one of the instances is mutated (a write operation occurs) does Swift check if the buffer is uniquely referenced. If it is shared, Swift makes an actual copy of the memory before applying the mutation. This guarantees value semantics while eliminating unnecessary memory copies.",
  },

  // ==========================================
  // ROUND 12: SWIFTUI & IOS BASICS
  // ==========================================
  {
    id: 'swift-ui-1',
    round: 12,
    roundTitle: 'Round 12 — SwiftUI & iOS Architecture Basics (Bonus) ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is SwiftUI?',
    expectedKeypoints: [
      'Apple’s modern declarative UI framework across all Apple platforms',
      'Expresses UI as a function of state with reactive data bindings',
    ],
    modelAnswer:
      "SwiftUI is Apple's declarative framework for creating user interfaces across iOS, macOS, watchOS, tvOS, and visionOS. In SwiftUI, you declare what the user interface should look like and how it connects to your data models. When the data changes, SwiftUI automatically updates the views.",
  },
  {
    id: 'swift-ui-2',
    round: 12,
    roundTitle: 'Round 12 — SwiftUI & iOS Architecture Basics (Bonus) ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is UIKit?',
    expectedKeypoints: [
      'Apple’s traditional imperative UI framework for iOS since iOS 2.0',
      'Based on UIViewController, UIView, AutoLayout, Storyboards, and Target-Action pattern',
      'Uses reference types subclassing `UIView` and `UIViewController`',
    ],
    modelAnswer:
      "UIKit is the original, imperative UI framework introduced with the iOS SDK. In UIKit, views are reference types inheriting from `UIView`, managed by `UIViewController` instances. Developers imperatively manipulate the UI (e.g., `label.text = \"Hello\"`, adding subviews, setting AutoLayout constraints).",
  },
  {
    id: 'swift-ui-3',
    round: 12,
    roundTitle: 'Round 12 — SwiftUI & iOS Architecture Basics (Bonus) ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between SwiftUI and UIKit.',
    expectedKeypoints: [
      'Paradigm: SwiftUI is Declarative (`UI = f(State)`); UIKit is Imperative (event-driven object mutation)',
      'Type System: SwiftUI views are lightweight structs; UIKit views are reference-type classes (`UIView`)',
      'Layout: SwiftUI uses stacks (VStack, HStack) and modifiers; UIKit uses AutoLayout constraints and frames',
      'Platforms: SwiftUI is multi-platform (iOS, macOS, watchOS); UIKit is primarily iOS/tvOS',
      'Interoperability: Can be embedded together via `UIViewRepresentable` and `UIHostingController`',
    ],
    modelAnswer:
      "Comparison:\n• Declarative vs Imperative: SwiftUI declares state-driven view hierarchies. UIKit manually mutates view hierarchies step-by-step.\n• Structs vs Classes: SwiftUI views are lightweight structs created and discarded quickly; UIKit views are heavy heap-allocated classes.\n• Layout System: SwiftUI uses composable containers (`VStack`, `HStack`, `ZStack`) and view modifiers. UIKit uses AutoLayout constraints and frame math.\n• Interoperability: UIKit views can be used in SwiftUI via `UIViewRepresentable`, and SwiftUI views can be used in UIKit using `UIHostingController`.",
  },
  {
    id: 'swift-ui-4',
    round: 12,
    roundTitle: 'Round 12 — SwiftUI & iOS Architecture Basics (Bonus) ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is View in SwiftUI?',
    expectedKeypoints: [
      'A protocol representing a piece of UI',
      'Requires a computed property `var body: some View { get }`',
      'Conforming types are structs, not classes',
    ],
    modelAnswer:
      "In SwiftUI, `View` is a protocol that defines a piece of UI. Any custom view conforms to `View` and must implement a single requirement: a computed property named `body` that returns `some View`:\n```swift\nstruct GreetingView: View {\n    var body: some View {\n        Text(\"Hello, World!\")\n            .font(.headline)\n    }\n}\n```",
  },
  {
    id: 'swift-ui-5',
    round: 12,
    roundTitle: 'Round 12 — SwiftUI & iOS Architecture Basics (Bonus) ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is @State?',
    expectedKeypoints: [
      'Property wrapper for managing local, ephemeral state within a single View',
      'Owned and stored by SwiftUI outside the struct itself',
      'When the value changes, SwiftUI re-renders the view’s body',
      'Best practice: always mark `@State private var ...`',
    ],
    modelAnswer:
      "`@State` is a SwiftUI property wrapper used for managing local, private mutable state inside a single view. Because SwiftUI views are structs and immutable, `@State` delegates storage to SwiftUI's internal memory. When the `@State` property changes, SwiftUI invalidates and re-computes the view's `body`:\n```swift\nstruct CounterView: View {\n    @State private var count = 0\n    var body: some View {\n        Button(\"Count: \\(count)\") { count += 1 }\n    }\n}\n```",
  },
  {
    id: 'swift-ui-6',
    round: 12,
    roundTitle: 'Round 12 — SwiftUI & iOS Architecture Basics (Bonus) ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is @Binding?',
    expectedKeypoints: [
      'Property wrapper creating a two-way connection between a view and a source of truth owned elsewhere',
      'Allows a child view to read and write to state owned by a parent view without owning the data',
      'Passed using the `$` prefix from the parent view',
    ],
    modelAnswer:
      "`@Binding` is a property wrapper that creates a two-way connection between a view and data owned by a parent view or external source of truth. It allows a child view to read and mutate the state without owning it:\n```swift\nstruct ToggleView: View {\n    @Binding var isOn: Bool // Received from parent\n    var body: some View {\n        Toggle(\"Switch\", isOn: $isOn)\n    }\n}\n```",
  },
  {
    id: 'swift-ui-7',
    round: 12,
    roundTitle: 'Round 12 — SwiftUI & iOS Architecture Basics (Bonus) ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is @ObservedObject?',
    expectedKeypoints: [
      'Property wrapper used for observing external reference-type model objects conforming to `ObservableObject`',
      'Triggers view redraws whenever `@Published` properties on the observed object change',
      'Does NOT own the lifecycle of the object; can be recreated during view updates',
    ],
    modelAnswer:
      "`@ObservedObject` is used to bind a view to an external reference-type object conforming to `ObservableObject`. When any property marked `@Published` inside the object changes, SwiftUI re-renders the view. Note that `@ObservedObject` does not own the object's lifecycle, so the object should be created outside the view and passed into it.",
  },
  {
    id: 'swift-ui-8',
    round: 12,
    roundTitle: 'Round 12 — SwiftUI & iOS Architecture Basics (Bonus) ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is @StateObject?',
    expectedKeypoints: [
      'Property wrapper introduced in iOS 14 that creates and OWNS the lifecycle of an `ObservableObject`',
      'Guarantees the object is instantiated only once and preserved across view re-renders',
      'Rule of thumb: use `@StateObject` where the object is initialized; use `@ObservedObject` when passing it to child views',
    ],
    modelAnswer:
      "`@StateObject` is a property wrapper used to instantiate and own an `ObservableObject`. SwiftUI ensures that the object instance is initialized only once and preserved throughout the entire lifecycle of the view, even if the parent view re-evaluates its body.\n\nGuideline: Use `@StateObject` in the view that creates the model object; use `@ObservedObject` in child views that receive it as a parameter.",
  },
  {
    id: 'swift-ui-9',
    round: 12,
    roundTitle: 'Round 12 — SwiftUI & iOS Architecture Basics (Bonus) ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is @EnvironmentObject?',
    expectedKeypoints: [
      'Property wrapper for injecting shared data down an entire view hierarchy without passing it manually through every level',
      'Provided via `.environmentObject(myObject)` modifier at the root or ancestor level',
      'Crashes at runtime if the expected object is not provided in the environment hierarchy',
    ],
    modelAnswer:
      "`@EnvironmentObject` provides an application-wide dependency injection mechanism in SwiftUI. Instead of manually passing a view model down through multiple nested child views, you inject it once into the view hierarchy using `.environmentObject(viewModel)`. Any descendant view can then access it using `@EnvironmentObject var viewModel: ViewModel`.",
  },
  {
    id: 'swift-ui-10',
    round: 12,
    roundTitle: 'Round 12 — SwiftUI & iOS Architecture Basics (Bonus) ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is the App lifecycle in iOS?',
    expectedKeypoints: [
      'Not Running: App has not been launched or was terminated',
      'Inactive: App is running in the foreground but not receiving events (e.g., incoming phone call)',
      'Active: Normal foreground state, active and receiving touch/system events',
      'Background: App is running in the background executing code (e.g., audio, background fetch)',
      'Suspended: App is in background memory but not executing code; can be purged by OS if memory is needed',
      'Managed via `UIApplicationDelegate` (UIKit) or `scenePhase` / `WindowGroup` (SwiftUI)',
    ],
    modelAnswer:
      "The iOS Application Lifecycle consists of five states:\n1. Not Running: The app has not been launched, or was terminated by the user or OS.\n2. Inactive: The app is in the foreground but not receiving events (e.g., interrupted by a phone call or notification shade pull-down).\n3. Active: The normal foreground state where the app is visible and handling user events.\n4. Background: The app is off-screen but still executing brief background tasks (audio playback, location updates, background refresh).\n5. Suspended: The app is stored in RAM but paused. If system memory runs low, the OS can purge suspended apps without notice.\nIn SwiftUI, this is monitored using the `@Environment(\\.scenePhase)` environment property (`.active`, `.inactive`, `.background`).",
  },

  // ==========================================
  // ROUND 13: CODING / PRACTICAL QUESTIONS
  // ==========================================
  {
    id: 'swift-code-1',
    round: 13,
    roundTitle: 'Round 13 — Swift Coding & Practical Problems ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Write a program to reverse a string in Swift.',
    expectedKeypoints: [
      'Idiomatic solution using `String(str.reversed())`',
      'Alternative manual two-pointer loop on character array',
      'Awareness of Unicode extended grapheme clusters',
    ],
    modelAnswer:
      "Here are both the idiomatic Swift solution and an algorithmic two-pointer approach:\n\n```swift\n// 1. Idiomatic Swift Standard Library approach:\nfunc reverseString(_ str: String) -> String {\n    return String(str.reversed())\n}\n\n// 2. Manual in-place two-pointer algorithm:\nfunc reverseStringManual(_ str: String) -> String {\n    var chars = Array(str)\n    var left = 0\n    var right = chars.count - 1\n    \n    while left < right {\n        chars.swapAt(left, right)\n        left += 1\n        right -= 1\n    }\n    return String(chars)\n}\n\n// Test:\nprint(reverseString(\"SwiftUI\")) // Output: \"IUtfiwS\"\n```",
  },
  {
    id: 'swift-code-2',
    round: 13,
    roundTitle: 'Round 13 — Swift Coding & Practical Problems ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Check if a number is prime in Swift.',
    expectedKeypoints: [
      'Numbers <= 1 are not prime; 2 and 3 are prime',
      'Check divisibility up to square root of n: `stride(from: 3, through: Int(Double(n).squareRoot()), by: 2)`',
      'O(sqrt(n)) time complexity',
    ],
    modelAnswer:
      "An efficient O(√n) prime checker in Swift:\n\n```swift\nfunc isPrime(_ n: Int) -> Bool {\n    if n <= 1 { return false }\n    if n <= 3 { return true }\n    if n % 2 == 0 || n % 3 == 0 { return false }\n    \n    var i = 5\n    while i * i <= n {\n        if n % i == 0 || n % (i + 2) == 0 {\n            return false\n        }\n        i += 6\n    }\n    return true\n}\n\n// Test cases:\nprint(isPrime(2))  // true\nprint(isPrime(17)) // true\nprint(isPrime(24)) // false\n```",
  },
  {
    id: 'swift-code-3',
    round: 13,
    roundTitle: 'Round 13 — Swift Coding & Practical Problems ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Find the largest element in an array in Swift.',
    expectedKeypoints: [
      'Using `array.max()` which returns an optional (nil if array is empty)',
      'Manual iteration tracking `currentMax`',
      'Handling empty array edge case safely',
    ],
    modelAnswer:
      "```swift\n// 1. Using Standard Library max():\nfunc findLargest(_ nums: [Int]) -> Int? {\n    return nums.max()\n}\n\n// 2. Algorithmic manual loop:\nfunc findLargestManual(_ nums: [Int]) -> Int? {\n    guard let first = nums.first else { return nil }\n    var maxVal = first\n    for num in nums.dropFirst() {\n        if num > maxVal {\n            maxVal = num\n        }\n    }\n    return maxVal\n}\n\n// Test:\nlet values = [12, 45, 68, 2, 99, 31]\nprint(findLargest(values) ?? 0) // Output: 99\n```",
  },
  {
    id: 'swift-code-4',
    round: 13,
    roundTitle: 'Round 13 — Swift Coding & Practical Problems ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Remove duplicates from an array in Swift.',
    expectedKeypoints: [
      'Quick approach using `Array(Set(array))` (note: does NOT preserve original order)',
      'Order-preserving approach using a helper Set to track seen elements',
      'Time complexity O(n)',
    ],
    modelAnswer:
      "```swift\n// 1. Order-Preserving O(n) Deduplication (Best Practice):\nfunc removeDuplicatesPreservingOrder<T: Hashable>(_ array: [T]) -> [T] {\n    var seen = Set<T>()\n    return array.filter { seen.insert($0).inserted }\n}\n\n// 2. Quick Set conversion (Does NOT preserve order):\nfunc removeDuplicatesFast<T: Hashable>(_ array: [T]) -> [T] {\n    return Array(Set(array))\n}\n\n// Test:\nlet numbers = [1, 2, 2, 3, 4, 3, 5, 1]\nprint(removeDuplicatesPreservingOrder(numbers)) // Output: [1, 2, 3, 4, 5]\n```",
  },
  {
    id: 'swift-code-5',
    round: 13,
    roundTitle: 'Round 13 — Swift Coding & Practical Problems ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Demonstrate map(), filter(), and reduce() in Swift.',
    expectedKeypoints: [
      '`map`: Transforms every element in a collection',
      '`filter`: Selects elements satisfying a boolean condition',
      '`reduce`: Combines all elements into a single aggregate value',
      'Chaining functional operations together cleanly',
    ],
    modelAnswer:
      "```swift\nlet numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]\n\n// 1. map(): Double each number\nlet doubled = numbers.map { $0 * 2 }\n// [2, 4, 6, 8, 10, 12, 14, 16, 18, 20]\n\n// 2. filter(): Keep only even numbers\nlet evens = numbers.filter { $0 % 2 == 0 }\n// [2, 4, 6, 8, 10]\n\n// 3. reduce(): Sum all numbers\nlet sum = numbers.reduce(0) { $0 + $1 }\n// 55 (or shorthand: numbers.reduce(0, +))\n\n// Chained together:\nlet sumOfDoubledEvens = numbers\n    .filter { $0 % 2 == 0 }\n    .map { $0 * 2 }\n    .reduce(0, +)\nprint(sumOfDoubledEvens) // Output: 60\n```",
  },
  {
    id: 'swift-code-6',
    round: 13,
    roundTitle: 'Round 13 — Swift Coding & Practical Problems ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Create a struct with properties and methods in Swift.',
    expectedKeypoints: [
      'Declaring stored and computed properties',
      'Custom initializer or memberwise initializer',
      'Instance methods and `mutating` methods for state changes',
    ],
    modelAnswer:
      "```swift\nstruct BankAccount {\n    let accountNumber: String\n    let accountHolder: String\n    private(set) var balance: Double // Read-only externally\n    \n    // Computed property\n    var formattedBalance: String {\n        return String(format: \"$%.2f\", balance)\n    }\n    \n    // Mutating method because it modifies struct state\n    mutating func deposit(amount: Double) {\n        guard amount > 0 else { return }\n        balance += amount\n    }\n    \n    mutating func withdraw(amount: Double) -> Bool {\n        guard amount > 0 && balance >= amount else { return false }\n        balance -= amount\n        return true\n    }\n}\n\n// Usage:\nvar myAccount = BankAccount(accountNumber: \"ACC-998\", accountHolder: \"Kavya\", balance: 500.0)\nmyAccount.deposit(amount: 150.0)\nprint(myAccount.formattedBalance) // Output: \"$650.00\"\n```",
  },
  {
    id: 'swift-code-7',
    round: 13,
    roundTitle: 'Round 13 — Swift Coding & Practical Problems ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Create a protocol and implement it in Swift.',
    expectedKeypoints: [
      'Define protocol with property requirements and method signatures',
      'Conform to protocol in a struct, class, or extension',
      'Demonstrate polymorphism via protocol types',
    ],
    modelAnswer:
      "```swift\n// 1. Protocol Definition\nprotocol Payable {\n    var payeeName: String { get }\n    var amount: Double { get }\n    func processPayment() -> Bool\n}\n\n// 2. Conformance in a Struct\nstruct Invoice: Payable {\n    let invoiceId: String\n    let payeeName: String\n    let amount: Double\n    \n    func processPayment() -> Bool {\n        print(\"Processing payment of $\\(amount) to \\(payeeName) for Invoice #\\(invoiceId)\")\n        return true\n    }\n}\n\n// 3. Protocol as a Type (Polymorphism)\nfunc sendPayment(item: Payable) {\n    if item.processPayment() {\n        print(\"Payment success!\")\n    }\n}\n\nlet invoice = Invoice(invoiceId: \"INV-2026\", payeeName: \"Acme Corp\", amount: 1250.0)\nsendPayment(item: invoice)\n```",
  },
  {
    id: 'swift-code-8',
    round: 13,
    roundTitle: 'Round 13 — Swift Coding & Practical Problems ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Handle optional values safely in Swift.',
    expectedKeypoints: [
      'Demonstrate `if let` optional binding',
      'Demonstrate `guard let` with early exit',
      'Demonstrate nil-coalescing `??` fallback',
      'Demonstrate optional chaining `?.`',
    ],
    modelAnswer:
      "```swift\nstruct Profile {\n    var email: String?\n    var address: Address?\n}\nstruct Address {\n    var zipCode: String?\n}\n\nfunc displayUserProfile(profile: Profile?) {\n    // 1. guard let: Early exit if profile is missing\n    guard let profile = profile else {\n        print(\"No profile available\")\n        return\n    }\n    \n    // 2. if let: Optional binding for email\n    if let email = profile.email {\n        print(\"Email: \\(email)\")\n    } else {\n        print(\"Email: Not specified\")\n    }\n    \n    // 3. Optional Chaining + Nil-Coalescing:\n    let zip = profile.address?.zipCode ?? \"00000\"\n    print(\"Postal Code: \\(zip)\")\n}\n\nlet testUser = Profile(email: \"kavya@example.com\", address: Address(zipCode: \"94107\"))\ndisplayUserProfile(profile: testUser)\n```",
  },
];
