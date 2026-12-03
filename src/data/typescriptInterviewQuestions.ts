export interface TypeScriptInterviewQuestion {
  id: string;
  round: number;
  roundTitle: string;
  category: 'Technical' | 'HR / Behavioral';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  question: string;
  expectedKeypoints: string[];
  modelAnswer: string;
}

export interface TypeScriptRoundMeta {
  round: number;
  title: string;
  shortTitle: string;
  category: 'Technical' | 'HR / Behavioral';
  description: string;
}

export const TYPESCRIPT_INTERVIEW_ROUNDS: TypeScriptRoundMeta[] = [
  {
    round: 1,
    title: 'Round 1 — HR & Behavioral Questions',
    shortTitle: 'Round 1: HR & Intro',
    category: 'HR / Behavioral',
    description: 'Self-introduction, strengths, motivation, culture fit, and 5-year career goals.',
  },
  {
    round: 2,
    title: 'Round 2 — TypeScript Basics & Type System ⭐⭐⭐',
    shortTitle: 'Round 2: TS Basics & Types',
    category: 'Technical',
    description: 'TypeScript core concept, advantages, JS comparison, basic types, inference, annotation, any, unknown, never, void, and type casting.',
  },
  {
    round: 3,
    title: 'Round 3 — Variables & Functions ⭐',
    shortTitle: 'Round 3: Variables & Functions',
    category: 'Technical',
    description: 'let vs const vs var, function definitions, return types, optional/default/rest parameters, and function overloads.',
  },
  {
    round: 4,
    title: 'Round 4 — Interfaces & Type Aliases ⭐',
    shortTitle: 'Round 4: Interfaces & Types',
    category: 'Technical',
    description: 'Interfaces, type aliases, interface vs type comparison, optional properties, readonly, and interface/type inheritance.',
  },
  {
    round: 5,
    title: 'Round 5 — Enums, Tuples, Generics & OOP ⭐⭐⭐',
    shortTitle: 'Round 5: Generics, Enums & OOP',
    category: 'Technical',
    description: 'Enums, generics, generic constraints, tuples vs arrays, and access modifiers (public, private, protected).',
  },
  {
    round: 6,
    title: 'Round 6 — Advanced Types & Type Narrowing ⭐⭐⭐',
    shortTitle: 'Round 6: Advanced Types',
    category: 'Technical',
    description: 'Union & intersection types, literal types, type narrowing, type guards, keyof, typeof, and utility types (Partial, Required, Pick, Omit).',
  },
];

export const TYPESCRIPT_MOCK_INTERVIEW_QUESTIONS: TypeScriptInterviewQuestion[] = [
  // ==========================================
  // ROUND 1: HR & Behavioral Questions (5 Questions)
  // ==========================================
  {
    id: 'ts-hr-1',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Easy',
    question: 'Tell me about yourself.',
    expectedKeypoints: [
      'Brief elevator pitch highlighting engineering background and years of experience',
      'Core technology stack expertise (TypeScript, JavaScript, modern frameworks like React/Node)',
      'Key accomplishments, shipped projects, or architectural impact',
      'Enthusiasm for scalable code, type safety, and this specific position',
    ],
    modelAnswer:
      "Hello! I am a software engineer specializing in frontend and full-stack development with a deep focus on TypeScript and modern web architectures. Over the past few years, I've designed and delivered scalable web applications, migrating JavaScript codebases to strict TypeScript to eliminate runtime bugs and enhance developer productivity. I enjoy writing clean, type-safe, maintainable code, and I'm eager to bring my problem-solving skills and passion for robust engineering to this role.",
  },
  {
    id: 'ts-hr-2',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Easy',
    question: 'Why should we hire you?',
    expectedKeypoints: [
      'Alignment of TypeScript and software engineering skills with company needs',
      'Proven track record of high code quality, reliable testing, and fast debugging',
      'Strong team player, communicative, and enthusiastic about mentorship and code reviews',
      'Fast learner who proactively adopts engineering best practices',
    ],
    modelAnswer:
      "You should hire me because I combine strong technical expertise in TypeScript with a product-driven mindset. I don't just write types; I design resilient type models that prevent production errors, streamline API contracts, and empower team velocity. I have a proven record of shipping reliable features on schedule, mentoring peers through constructive code reviews, and adapting quickly to evolving business requirements.",
  },
  {
    id: 'ts-hr-3',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Easy',
    question: 'What are your strengths and weaknesses?',
    expectedKeypoints: [
      'Strength: Deep attention to architectural detail, strong analytical problem-solving, and clean code principles',
      'Strength: Proactive communication and rapid domain learning',
      'Genuine weakness with an actionable improvement strategy (e.g., over-engineering types early on)',
      'Demonstrated growth mindset and self-awareness',
    ],
    modelAnswer:
      "One of my greatest strengths is my analytical approach to software architecture and type safety. I make complex codebases easy to navigate and refactor with confidence. As for a weakness, earlier in my career I would occasionally spend too much time over-engineering generic type abstractions for hypothetical future requirements. I learned to balance perfectionism with pragmatism by adopting the YAGNI principle (You Aren't Gonna Need It) and focusing strictly on immediate product value first.",
  },
  {
    id: 'ts-hr-4',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Easy',
    question: 'Why do you want to join our company?',
    expectedKeypoints: [
      'Knowledge of company mission, domain, and technical challenges',
      'Excitement about company engineering culture and high-impact products',
      'Desire to contribute to complex technical problems and grow alongside talented peers',
    ],
    modelAnswer:
      "I've been following your company's growth and admire how your engineering team solves complex user problems at scale. Your commitment to high engineering standards, clean architecture, and user-centric software deeply aligns with my own values. I want to join an innovative team where my TypeScript skills can directly contribute to building resilient, fast, and delightful applications.",
  },
  {
    id: 'ts-hr-5',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Easy',
    question: 'Where do you see yourself in 5 years?',
    expectedKeypoints: [
      'Progression from strong individual contributor to technical lead or software architect',
      'Deep mastery of full-stack TypeScript systems, cloud infrastructure, and distributed architectures',
      'Mentoring junior engineers and driving team-wide technical decisions',
      'Commitment to continuous learning and long-term organizational value',
    ],
    modelAnswer:
      'In five years, I envision myself as a Senior Engineer or Tech Lead, driving architectural decisions for critical systems and mentoring other developers. I want to be someone the team relies on for complex architectural challenges—such as designing robust end-to-end type-safe APIs, performance optimizations, and developer tooling—while continuously contributing to business goals.',
  },

  // ==========================================
  // ROUND 2: TypeScript Basics & Type System (10 Questions)
  // ==========================================
  {
    id: 'ts-base-6',
    round: 2,
    roundTitle: 'Round 2 — TypeScript Basics & Type System ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is TypeScript?',
    expectedKeypoints: [
      'Open-source programming language developed and maintained by Microsoft',
      'Strict syntactical superset of JavaScript',
      'Adds optional static typing, type inference, and compile-time error checking',
      'Compiles (transpiles) down to standard, clean JavaScript that runs anywhere JS runs (browsers, Node.js)',
    ],
    modelAnswer:
      'TypeScript is an open-source language developed by Microsoft that acts as a typed superset of JavaScript. Every valid JavaScript program is valid TypeScript. It enhances JavaScript by introducing compile-time static type checking, type inference, interfaces, and advanced type tooling. Because browsers and Node.js cannot execute TypeScript directly, the TypeScript compiler (`tsc`) transpiles TypeScript files into standard vanilla JavaScript while discarding all type information.',
  },
  {
    id: 'ts-base-7',
    round: 2,
    roundTitle: 'Round 2 — TypeScript Basics & Type System ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What are the advantages of TypeScript?',
    expectedKeypoints: [
      'Early bug detection at compile-time rather than runtime (prevents "Cannot read property of undefined")',
      'Enhanced IDE experience with rich autocomplete, intelligent code navigation, and refactoring tools',
      'Self-documenting code via explicit type definitions and function signatures',
      'Easier maintenance and safer refactoring for large-scale enterprise applications',
      'Support for modern ECMAScript features with customizable downlevel compilation',
    ],
    modelAnswer:
      'The primary advantages of TypeScript include:\n1. Compile-Time Error Prevention: Catches common typos, null/undefined reference errors, and invalid argument types before code reaches production.\n2. Superior Developer Experience: Provides rich IDE autocompletion (IntelliSense), hover documentation, and automated safe renames.\n3. Self-Documenting Codebase: Types serve as living documentation that stays in sync with implementation.\n4. Scalability and Refactoring: Large teams can fearlessly refactor shared libraries and API contracts without fear of silent breaks.',
  },
  {
    id: 'ts-base-8',
    round: 2,
    roundTitle: 'Round 2 — TypeScript Basics & Type System ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Difference between TypeScript and JavaScript.',
    expectedKeypoints: [
      'Typing system: Dynamic & weakly typed (JS) vs Static & strongly typed (TS)',
      'Error checking: Runtime (JS) vs Compile-time (TS)',
      'Execution: Runs natively in browsers/Node (JS) vs Needs compilation/transpilation to JS (TS)',
      'Tooling: Basic editor hints (JS) vs Rich autocomplete, refactoring, and static analysis (TS)',
      'Superset relationship: TS is a superset of JS',
    ],
    modelAnswer:
      '| Feature | JavaScript | TypeScript |\n|---|---|---|\n| Type System | Dynamically typed (types determined at runtime) | Statically typed (types checked at compile time) |\n| Error Detection | Errors caught during runtime execution | Errors caught during compilation in the editor |\n| Execution | Executes directly in browser or Node.js | Must be transpiled into JavaScript via `tsc` or bundlers |\n| Tooling & IDE | Limited autocompletion and manual refactoring | Rich IntelliSense, symbol renaming, and deep type checks |\n| Learning Curve | Low barrier to entry | Requires learning type annotations and generic abstractions |',
  },
  {
    id: 'ts-base-9',
    round: 2,
    roundTitle: 'Round 2 — TypeScript Basics & Type System ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What are the basic data types in TypeScript?',
    expectedKeypoints: [
      'Primitives: boolean, number, string, null, undefined, symbol, bigint',
      'Object & Collection types: object, array (number[], Array<string>), tuple ([string, number])',
      'Special types: any, unknown, never, void',
      'Enumerations: enum',
    ],
    modelAnswer:
      'TypeScript inherits all JavaScript primitive types and introduces specialized type constructs:\n- Primitives: `string`, `number` (floats and integers), `boolean`, `bigint`, `symbol`, `null`, and `undefined`.\n- Collection types: `array` (e.g. `string[]` or `Array<number>`), `tuple` (fixed-length typed array e.g. `[string, number]`).\n- Special Types: `any` (disables type checking), `unknown` (type-safe counterpart of any), `never` (values that never occur), and `void` (absence of a return value).\n- User-defined types: `enum`, `interface`, and `type`.',
  },
  {
    id: 'ts-base-10',
    round: 2,
    roundTitle: 'Round 2 — TypeScript Basics & Type System ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is type inference?',
    expectedKeypoints: [
      'Ability of TypeScript compiler to automatically deduce the type of an expression without explicit annotation',
      'Infers types based on initial value assignment, default parameter values, and return values',
      'Reduces boilerplate while maintaining complete type safety',
      'Best common type calculation when assigning arrays with mixed values',
    ],
    modelAnswer:
      'Type inference is the TypeScript compiler\'s ability to automatically deduce the type of a variable or return value based on the assigned value or context, without requiring explicit type annotations.\n\n```typescript\n// Compiler infers age is number\nlet age = 25; \n// age = "twenty-five"; // Error: Type \'string\' is not assignable to type \'number\'\n\n// Compiler infers return type is string\nfunction greet(name: string) {\n  return `Hello, ${name}`;\n}\n```\nIt allows developers to write clean, concise code without sacrificing type security.',
  },
  {
    id: 'ts-base-11',
    round: 2,
    roundTitle: 'Round 2 — TypeScript Basics & Type System ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is type annotation?',
    expectedKeypoints: [
      'Explicitly specifying the type of a variable, function parameter, object property, or return value',
      'Uses colon syntax (: Type)',
      'Enforces contracts and guides compiler when type cannot be safely inferred',
      'Stripped away during transpilation, producing zero runtime overhead',
    ],
    modelAnswer:
      'A type annotation is an explicit syntax declaration using a colon (`: Type`) telling the TypeScript compiler what type of data a variable, parameter, or function return is allowed to hold:\n\n```typescript\nlet username: string = "Alice";\nlet score: number = 98;\nlet isCompleted: boolean = true;\n\nfunction calculateTax(amount: number, rate: number): number {\n  return amount * rate;\n}\n```\nType annotations guarantee adherence to contracts and guide other developers reading the code.',
  },
  {
    id: 'ts-base-12',
    round: 2,
    roundTitle: 'Round 2 — TypeScript Basics & Type System ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is the any type?',
    expectedKeypoints: [
      'Universal wildcard type that bypasses static type checking completely',
      'Allows assigning any value and calling any method or property without compiler errors',
      'Acts as an escape hatch when migrating legacy JavaScript or working with untyped 3rd-party libs',
      'Disables TypeScript\'s safety benefits and should be avoided or replaced with unknown',
    ],
    modelAnswer:
      '`any` is a wildcard type in TypeScript that turns off static type checking for that variable. When a variable is typed as `any`, TypeScript allows you to assign any value, access arbitrary properties, and call it as a function without compile-time errors:\n\n```typescript\nlet data: any = "hello";\ndata = 42; // Allowed\ndata.foo.bar(); // Allowed by compiler, but crashes at runtime!\n```\nWhile useful as an escape hatch during gradual migration of legacy JS, overuse of `any` completely defeats the purpose of using TypeScript.',
  },
  {
    id: 'ts-base-13',
    round: 2,
    roundTitle: 'Round 2 — TypeScript Basics & Type System ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Hard',
    question: 'Difference between any, unknown, and never.',
    expectedKeypoints: [
      'any: Turns off type checking; can be assigned to anything and anything can be assigned to it; unsafe',
      'unknown: Type-safe counterpart of any; can receive any value, but cannot be operated on or accessed without type narrowing/checking first',
      'never: Represents values that can NEVER occur (e.g. functions that throw an error, infinite loops, or exhaustive switch checks)',
      'Assignability comparison and best practices',
    ],
    modelAnswer:
      '- `any`: Complete opt-out of type checking. You can perform any operation on an `any` value without checks. Highly unsafe.\n- `unknown`: The top type. Represents any value, but TypeScript *forces* you to narrow or type-check the variable before performing operations on it (e.g., using `typeof`, `instanceof`, or type guards):\n```typescript\nlet u: unknown = "test";\n// u.toUpperCase(); // Error: Object is of type \'unknown\'\nif (typeof u === "string") {\n  console.log(u.toUpperCase()); // Safe and allowed!\n}\n```\n- `never`: The bottom type. Represents values that never exist. Returned by functions that always throw an exception or never return (infinite loop), and used for exhaustive checking in switch statements.',
  },
  {
    id: 'ts-base-14',
    round: 2,
    roundTitle: 'Round 2 — TypeScript Basics & Type System ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is the void type?',
    expectedKeypoints: [
      'Represents absence of having any type at all',
      'Commonly used as the return type of functions that do not return a value',
      'In JavaScript, functions without a return statement implicitly return undefined',
      'Assignability: Only undefined can be assigned to void (when strictNullChecks is enabled)',
    ],
    modelAnswer:
      '`void` is a type used primarily to indicate that a function does not return a value:\n\n```typescript\nfunction logMessage(message: string): void {\n  console.log(message);\n  // Does not return anything\n}\n```\nIn JavaScript, such functions return `undefined` at runtime. In TypeScript, declaring the return type as `void` explicitly informs the caller and compiler not to rely on any returned value.',
  },
  {
    id: 'ts-base-15',
    round: 2,
    roundTitle: 'Round 2 — TypeScript Basics & Type System ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is type casting in TypeScript?',
    expectedKeypoints: [
      'Mechanism to explicitly override the compiler\'s inferred type with a more specific type (Type Assertion)',
      'Syntax 1: "as" operator (e.g. value as TargetType) — preferred and JSX-compatible',
      'Syntax 2: Angle bracket syntax (e.g. <TargetType>value) — conflicts with JSX',
      'Does not perform runtime conversion or data transformation; purely a compile-time assertion',
    ],
    modelAnswer:
      'Type casting (more formally known as **Type Assertion** in TypeScript) informs the compiler that you know more about a value\'s type than it does, overriding its type inference without changing the runtime value:\n\n```typescript\n// 1. Using the "as" keyword (preferred, JSX-safe)\nconst inputElement = document.getElementById("search-input") as HTMLInputElement;\nconsole.log(inputElement.value);\n\n// 2. Using angle brackets (not supported in .tsx files)\nconst myScore = <number>someUnknownValue;\n```\nAssertion does not transform data at runtime; if your assertion is incorrect, runtime errors may still occur.',
  },

  // ==========================================
  // ROUND 3: Variables & Functions (7 Questions)
  // ==========================================
  {
    id: 'ts-var-16',
    round: 3,
    roundTitle: 'Round 3 — Variables & Functions ⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Difference between let, const, and var.',
    expectedKeypoints: [
      'Scope: var is function-scoped; let and const are block-scoped ({})',
      'Reassignment: var and let can be reassigned; const cannot be reassigned (immutable reference)',
      'Hoisting: var is hoisted and initialized to undefined; let and const are hoisted into the Temporal Dead Zone (TDZ)',
      'Redeclaration: var allows duplicate declarations in the same scope; let and const throw compile-time errors',
    ],
    modelAnswer:
      '| Feature | `var` | `let` | `const` |\n|---|---|---|---|\n| Scope | Function-scoped | Block-scoped (`{ ... }`) | Block-scoped (`{ ... }`) |\n| Reassignment | Allowed | Allowed | Disallowed (immutable binding) |\n| Redeclaration | Allowed | Disallowed | Disallowed |\n| Hoisting | Hoisted with `undefined` | Hoisted in Temporal Dead Zone (TDZ) | Hoisted in Temporal Dead Zone (TDZ) |\n| Best Practice | Legacy, avoid | Use when value changes | Default choice for all variables |',
  },
  {
    id: 'ts-var-17',
    round: 3,
    roundTitle: 'Round 3 — Variables & Functions ⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'How do you define a function in TypeScript?',
    expectedKeypoints: [
      'Function Declaration syntax with annotated parameters and return types',
      'Function Expression and Arrow Function syntax',
      'Type aliasing a function signature using callable type types or interfaces',
      'Code example demonstrating syntax options',
    ],
    modelAnswer:
      'Functions can be defined in multiple ways in TypeScript:\n\n```typescript\n// 1. Named Function Declaration\nfunction add(a: number, b: number): number {\n  return a + b;\n}\n\n// 2. Arrow Function\nconst multiply = (x: number, y: number): number => x * y;\n\n// 3. Function Type Alias\ntype MathOperation = (a: number, b: number) => number;\nconst subtract: MathOperation = (a, b) => a - b;\n```',
  },
  {
    id: 'ts-var-18',
    round: 3,
    roundTitle: 'Round 3 — Variables & Functions ⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'How do you specify the return type of a function?',
    expectedKeypoints: [
      'Add a colon followed by the return type after the parameter list (): ReturnType',
      'TypeScript can infer the return type if omitted, but explicit return types prevent unintended returns and serve as contracts',
      'Special return types: void (returns nothing), never (throws error/infinite loop), Promise<T> (async functions)',
    ],
    modelAnswer:
      'You specify a return type by appending a colon and the desired type immediately following the parameter parentheses:\n\n```typescript\nfunction getUserName(id: number): string {\n  return "John Doe";\n}\n\n// Async functions return a Promise<T>\nasync function fetchUserCount(): Promise<number> {\n  return 42;\n}\n```\nExplicit return types guarantee that refactoring the function body won\'t inadvertently change what callers receive.',
  },
  {
    id: 'ts-var-19',
    round: 3,
    roundTitle: 'Round 3 — Variables & Functions ⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What are optional parameters?',
    expectedKeypoints: [
      'Parameters marked with a question mark (?) after the parameter name',
      'Value becomes T | undefined when omitted by the caller',
      'Optional parameters must appear after required parameters in the parameter list',
      'Can be checked with nullish checks or default fallbacks',
    ],
    modelAnswer:
      'Optional parameters allow callers to omit certain arguments when calling a function. They are designated with a `?` after the parameter name and automatically have the union type `Type | undefined`:\n\n```typescript\nfunction greet(name: string, greeting?: string): string {\n  if (greeting) {\n    return `${greeting}, ${name}!`;\n  }\n  return `Hello, ${name}!`;\n}\n\ngreet("Alice"); // Valid: returns "Hello, Alice!"\ngreet("Bob", "Good morning"); // Valid: returns "Good morning, Bob!"\n```\nNote: Optional parameters must always be declared after required parameters.',
  },
  {
    id: 'ts-var-20',
    round: 3,
    roundTitle: 'Round 3 — Variables & Functions ⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What are default parameters?',
    expectedKeypoints: [
      'Parameters assigned a default fallback value using the = operator in the signature',
      'If caller passes undefined or omits the argument, the default value is used',
      'Type of the parameter is inferred from the default value if omitted',
      'Eliminates need for manual undefined checks inside the function body',
    ],
    modelAnswer:
      'Default parameters provide a fallback value when an argument is omitted or passed as `undefined`:\n\n```typescript\nfunction applyDiscount(price: number, discount: number = 0.1): number {\n  return price - price * discount;\n}\n\napplyDiscount(100); // Uses discount = 0.1 -> 90\napplyDiscount(100, 0.25); // Uses discount = 0.25 -> 75\n```\nTypeScript automatically infers the parameter type from its default value.',
  },
  {
    id: 'ts-var-21',
    round: 3,
    roundTitle: 'Round 3 — Variables & Functions ⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What are rest parameters?',
    expectedKeypoints: [
      'Allows a function to accept an indefinite number of arguments as a typed array',
      'Uses the rest syntax (...restName: ElementType[])',
      'Must be the last parameter in the function declaration',
      'Replaces the legacy, untyped arguments object in JavaScript',
    ],
    modelAnswer:
      'Rest parameters enable functions to accept any number of arguments collected into a strongly-typed array. They are written using ellipsis prefix (`...`) and must be placed last:\n\n```typescript\nfunction calculateSum(multiplier: number, ...numbers: number[]): number {\n  const total = numbers.reduce((sum, n) => sum + n, 0);\n  return total * multiplier;\n}\n\ncalculateSum(2, 10, 20, 30); // returns 120\n```\nTypeScript ensures that all elements passed into the rest parameter conform strictly to the specified element type.',
  },
  {
    id: 'ts-var-22',
    round: 3,
    roundTitle: 'Round 3 — Variables & Functions ⭐',
    category: 'Technical',
    difficulty: 'Hard',
    question: 'What are function overloads?',
    expectedKeypoints: [
      'Ability to define multiple function signatures (overload signatures) for a single implementation function',
      'Allows callers to invoke the function with distinct argument types and get accurately typed return values',
      'Overload signatures contain no body; the final implementation signature must be compatible with all overloads',
      'Only overload signatures are exposed to external consumers',
    ],
    modelAnswer:
      'Function overloads let a single function handle different combinations of parameter types and return corresponding types safely:\n\n```typescript\n// Overload signatures (contract exposed to callers)\nfunction combine(a: number, b: number): number;\nfunction combine(a: string, b: string): string;\n\n// Implementation signature (internal)\nfunction combine(a: any, b: any): any {\n  return a + b;\n}\n\nconst n = combine(10, 20); // Type inferred as number\nconst s = combine("Hello, ", "World"); // Type inferred as string\n// combine(10, "test"); // Compile Error! No overload matches this call\n```',
  },

  // ==========================================
  // ROUND 4: Interfaces & Types (7 Questions)
  // ==========================================
  {
    id: 'ts-int-23',
    round: 4,
    roundTitle: 'Round 4 — Interfaces & Type Aliases ⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is an interface?',
    expectedKeypoints: [
      'Fundamental TypeScript contract describing the shape of an object',
      'Defines properties, methods, and their corresponding types without implementation',
      'Supports declaration merging (multiple declarations with same name merge automatically)',
      'Can be extended using the extends keyword and implemented by classes via implements',
    ],
    modelAnswer:
      'An `interface` in TypeScript is a syntactical contract that defines the structure or shape of an object. It defines property names, their types, and method signatures without supplying the implementation:\n\n```typescript\ninterface User {\n  id: number;\n  name: string;\n  email: string;\n  login(): void;\n}\n\nconst user: User = {\n  id: 1,\n  name: "Alice",\n  email: "alice@example.com",\n  login() { console.log("Logged in"); }\n};\n```\nClasses can implement interfaces (`class Admin implements User`), and interfaces can be merged or extended.',
  },
  {
    id: 'ts-int-24',
    round: 4,
    roundTitle: 'Round 4 — Interfaces & Type Aliases ⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is a type alias?',
    expectedKeypoints: [
      'Keyword type used to give a new name to any type',
      'Can represent primitives, union types, intersection types, tuples, functions, or objects',
      'Does not create a new type; creates an alias/reference to an existing structure',
      'Does not support declaration merging',
    ],
    modelAnswer:
      'A type alias (`type Name = ...`) creates a custom name for any valid TypeScript type. Unlike interfaces (which primarily describe object shapes), type aliases can represent primitives, unions, intersections, tuples, and function signatures:\n\n```typescript\ntype ID = string | number;\ntype Status = "pending" | "approved" | "rejected";\ntype Point = { x: number; y: number };\ntype Callback = (data: string) => void;\n```',
  },
  {
    id: 'ts-int-25',
    round: 4,
    roundTitle: 'Round 4 — Interfaces & Type Aliases ⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Difference between interface and type.',
    expectedKeypoints: [
      'Declaration Merging: Interfaces with the same name merge; type aliases throw duplicate identifier errors',
      'Extensibility: Interfaces extend via extends; types extend via intersection (&)',
      'Scope of types: Types can represent primitives, unions (A | B), and tuples; interfaces describe object shapes',
      'Classes: Classes can implement interfaces; classes cannot implement complex union types',
      'Best practice: Use interface for OOP/public API models; use type for unions, tuples, and complex transformations',
    ],
    modelAnswer:
      '| Feature | `interface` | `type` alias |\n|---|---|---|\n| Purpose | Describes object shapes and contracts | Can represent any type (primitives, unions, tuples, objects) |\n| Declaration Merging | Supported (merges duplicate names) | Not allowed (causes duplicate identifier error) |\n| Extension Syntax | `interface Dog extends Animal` | `type Dog = Animal & { bark: () => void }` |\n| Union / Primitives | Cannot declare unions or primitive aliases | Supports `type StringOrNum = string \\| number;` |\n| Class `implements` | Direct support | Can only implement object types (not unions) |',
  },
  {
    id: 'ts-int-26',
    round: 4,
    roundTitle: 'Round 4 — Interfaces & Type Aliases ⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What are optional properties in an interface?',
    expectedKeypoints: [
      'Properties marked with ? indicating they do not need to be provided when instantiating the object',
      'Type evaluates to PropertyType | undefined',
      'Prevents compiler errors when dealing with optional configuration objects or partial API payloads',
    ],
    modelAnswer:
      'Optional properties in an interface are marked with a question mark (`?`) after the property key. Objects conforming to the interface do not have to provide these properties:\n\n```typescript\ninterface CarConfig {\n  color: string;\n  sunroof?: boolean; // Optional property\n  wheels: number;\n}\n\nconst basicCar: CarConfig = { color: "red", wheels: 4 }; // Valid!\nconst luxuryCar: CarConfig = { color: "black", sunroof: true, wheels: 4 }; // Valid!\n```',
  },
  {
    id: 'ts-int-27',
    round: 4,
    roundTitle: 'Round 4 — Interfaces & Type Aliases ⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is the readonly keyword?',
    expectedKeypoints: [
      'Modifier that prevents reassignment or mutation of a property after creation',
      'Enforced at compile-time by TypeScript (stripped out at runtime)',
      'Can be applied to interface/type properties or arrays (ReadonlyArray<T> / readonly T[])',
      'Helps maintain functional immutability in application state',
    ],
    modelAnswer:
      'The `readonly` keyword marks a property or array as immutable after initial creation. Any attempt to modify a `readonly` property results in a TypeScript compile error:\n\n```typescript\ninterface UserProfile {\n  readonly id: string;\n  name: string;\n}\n\nconst user: UserProfile = { id: "usr_101", name: "Alice" };\nuser.name = "Bob"; // Allowed\n// user.id = "usr_999"; // Error: Cannot assign to \'id\' because it is a read-only property.\n\nconst numbers: readonly number[] = [1, 2, 3];\n// numbers.push(4); // Error: Property \'push\' does not exist on \'readonly number[]\'\n```',
  },
  {
    id: 'ts-int-28',
    round: 4,
    roundTitle: 'Round 4 — Interfaces & Type Aliases ⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Can an interface extend another interface?',
    expectedKeypoints: [
      'Yes, using the extends keyword',
      'Supports single inheritance and multiple inheritance (extends InterfaceA, InterfaceB)',
      'Can also extend object type aliases',
      'Inherits all properties and methods while allowing addition of new ones',
    ],
    modelAnswer:
      'Yes! Interfaces can extend one or more other interfaces using the `extends` keyword, inheriting all member signatures:\n\n```typescript\ninterface Person {\n  name: string;\n}\n\ninterface Employee extends Person {\n  employeeId: number;\n}\n\n// Multiple inheritance\ninterface Manager extends Person, Employee {\n  directReports: number;\n}\n\nconst lead: Manager = {\n  name: "Sarah",\n  employeeId: 1042,\n  directReports: 8,\n};\n```',
  },
  {
    id: 'ts-int-29',
    round: 4,
    roundTitle: 'Round 4 — Interfaces & Type Aliases ⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Can a type extend another type?',
    expectedKeypoints: [
      'Yes, types extend other types using Intersection Types with the & operator',
      'Can combine multiple object types, primitives, or interfaces together',
      'Creates a compound type that includes all properties of both sides',
    ],
    modelAnswer:
      'Yes! While `type` aliases do not use the `extends` keyword, they achieve inheritance through **Intersection Types** using the ampersand (`&`) operator:\n\n```typescript\ntype Vehicle = {\n  speed: number;\n};\n\ntype Car = Vehicle & {\n  brand: string;\n};\n\nconst myCar: Car = {\n  speed: 120,\n  brand: "Toyota",\n};\n```\nA `type` can also intersect with an `interface` (`type SubType = BaseInterface & { extra: boolean }`).',
  },

  // ==========================================
  // ROUND 5: Generics, Enums & Tuples (7 Questions)
  // ==========================================
  {
    id: 'ts-gen-30',
    round: 5,
    roundTitle: 'Round 5 — Enums, Tuples, Generics & OOP ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What are union types?',
    expectedKeypoints: [
      'Types constructed using the pipe operator (|) allowing a value to be one of several types',
      'Example: string | number | boolean',
      'Operations are restricted to common properties of the union unless narrowed using type guards',
      'Enables modeling values that can legitimately take multiple shapes',
    ],
    modelAnswer:
      'A union type allows a variable or parameter to hold values of two or more distinct types, separated by the pipe (`|`) symbol:\n\n```typescript\nfunction printId(id: string | number) {\n  if (typeof id === "string") {\n    console.log(id.toUpperCase()); // Narrowed to string\n  } else {\n    console.log(id.toFixed(2)); // Narrowed to number\n  }\n}\n```\nUnion types are essential for handling polymorphic API responses and variable inputs.',
  },
  {
    id: 'ts-gen-31',
    round: 5,
    roundTitle: 'Round 5 — Enums, Tuples, Generics & OOP ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What are intersection types?',
    expectedKeypoints: [
      'Types constructed using the ampersand operator (&) combining multiple types into one',
      'Resulting type possesses all members and properties of all intersected types',
      'Useful for mixins, extending objects, and composing modular data shapes',
      'Conflicting primitive properties (e.g. string & number) resolve to never',
    ],
    modelAnswer:
      'An intersection type combines multiple types into one compound type using the `&` operator. An object of this type must satisfy the requirements of *all* combined types simultaneously:\n\n```typescript\ntype Identifiable = { id: string };\ntype Timestamps = { createdAt: Date; updatedAt: Date };\n\ntype Product = Identifiable & Timestamps & {\n  name: string;\n  price: number;\n};\n\nconst item: Product = {\n  id: "prod_01",\n  name: "Mechanical Keyboard",\n  price: 150,\n  createdAt: new Date(),\n  updatedAt: new Date(),\n};\n```',
  },
  {
    id: 'ts-gen-32',
    round: 5,
    roundTitle: 'Round 5 — Enums, Tuples, Generics & OOP ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What are literal types?',
    expectedKeypoints: [
      'Types representing an exact, specific primitive value rather than any string/number/boolean',
      'String literals: type Direction = "north" | "south" | "east" | "west"',
      'Numeric and Boolean literals (e.g. type Status = 200 | 404 | 500)',
      'Combined with union types to create discriminated unions and robust state machines',
    ],
    modelAnswer:
      'Literal types allow you to specify the exact value that a string, number, or boolean must have, rather than accepting any generic primitive:\n\n```typescript\ntype HttpMethod = "GET" | "POST" | "PUT" | "DELETE";\ntype DiceRoll = 1 | 2 | 3 | 4 | 5 | 6;\n\nfunction request(url: string, method: HttpMethod) {\n  // ...\n}\n\nrequest("/users", "GET"); // Valid\n// request("/users", "PATCH"); // Error: Argument not assignable to HttpMethod\n```',
  },
  {
    id: 'ts-gen-33',
    round: 5,
    roundTitle: 'Round 5 — Enums, Tuples, Generics & OOP ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What are enums?',
    expectedKeypoints: [
      'Feature allowing developers to define a set of named constants',
      'Numeric Enums: default auto-incrementing from 0 (e.g. enum Direction { Up, Down })',
      'String Enums: each member initialized with a string literal',
      'const enums: inlined at compile time for zero runtime overhead',
      'Generates runtime JavaScript objects (unlike interfaces and type aliases)',
    ],
    modelAnswer:
      'Enums allow you to define a collection of related named constants. TypeScript supports numeric and string enums:\n\n```typescript\n// Numeric enum (starts at 0)\nenum Direction {\n  Up,    // 0\n  Down,  // 1\n  Left,  // 2\n  Right  // 3\n}\n\n// String enum (preferred for readability and debugging)\nenum Role {\n  Admin = "ADMIN",\n  User = "USER",\n  Guest = "GUEST"\n}\n\nconst currentRole: Role = Role.Admin;\n```\nNote: Unlike interfaces, enums generate real JavaScript objects in output code unless declared as `const enum`.',
  },
  {
    id: 'ts-gen-34',
    round: 5,
    roundTitle: 'Round 5 — Enums, Tuples, Generics & OOP ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What are generics?',
    expectedKeypoints: [
      'Tool for creating reusable, flexible, type-safe components that work with a variety of types rather than a single one',
      'Uses type parameters (e.g. <T>) captured at invocation time',
      'Preserves type relationship between function arguments and return value (unlike any)',
      'Can be applied to functions, interfaces, type aliases, and classes',
    ],
    modelAnswer:
      'Generics are TypeScript\'s mechanism for parameterizing types. They allow you to write reusable functions, interfaces, and classes that work with any data type while preserving complete compile-time type safety:\n\n```typescript\nfunction identity<T>(arg: T): T {\n  return arg;\n}\n\nconst str = identity("hello"); // Type inferred as string\nconst num = identity(42);      // Type inferred as number\n```\nInstead of losing type information with `any`, generic type variable `<T>` captures the specific argument type.',
  },
  {
    id: 'ts-gen-35',
    round: 5,
    roundTitle: 'Round 5 — Enums, Tuples, Generics & OOP ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Why are generics used?',
    expectedKeypoints: [
      'Code reusability: write once, use with multiple data structures',
      'Type safety: preserves specific types without falling back to any',
      'Eliminates need for repetitive duplicate function definitions',
      'Powers standard collections: Array<T>, Promise<T>, Map<K, V>',
    ],
    modelAnswer:
      'Generics are used to build adaptable, reusable components without sacrificing static typing:\n1. Reusability: A single sorting, caching, or fetching function can work across users, products, or numbers.\n2. Preserving Type Information: Unlike `any`, which strips all checking, generics retain the caller\'s exact type.\n3. Eliminating Duplicate Boilerplate: You do not need to write `fetchUserData()`, `fetchOrderData()`, etc., when you can write `fetchData<T>(url: string): Promise<T>`.\n4. Standard Library Power: Ubiquitous collections like `Array<T>`, `Set<T>`, and `Promise<T>` rely on generics.',
  },
  {
    id: 'ts-gen-36',
    round: 5,
    roundTitle: 'Round 5 — Enums, Tuples, Generics & OOP ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Hard',
    question: 'What are generic constraints?',
    expectedKeypoints: [
      'Limiting the allowable types passed into a generic parameter using the extends keyword',
      'Syntax: <T extends ConstraintType>',
      'Ensures the generic type possesses required properties or methods (e.g. .length)',
      'Prevents invalid operations inside the generic implementation',
    ],
    modelAnswer:
      'Generic constraints restrict the types that can be provided to a generic type parameter by using the `extends` keyword:\n\n```typescript\ninterface HasLength {\n  length: number;\n}\n\n// Constraint: T MUST have a length property\nfunction logLength<T extends HasLength>(item: T): number {\n  console.log(`Length is: ${item.length}`);\n  return item.length;\n}\n\nlogLength("Hello World"); // Valid (string has length)\nlogLength([1, 2, 3, 4]);  // Valid (array has length)\n// logLength(12345);       // Error: number does not have length property\n```',
  },

  // ==========================================
  // ROUND 6: Advanced Types & Type Narrowing (9 Questions)
  // ==========================================
  {
    id: 'ts-adv-37',
    round: 6,
    roundTitle: 'Round 6 — Advanced Types & Type Narrowing ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is type narrowing?',
    expectedKeypoints: [
      'Process of refining a broad type (like string | number) to a more specific type within a conditional block',
      'Enables safe invocation of methods specific to that narrowed type',
      'Performed using control flow analysis',
      'Mechanisms: typeof, instanceof, in operator, truthiness checks, equality checks, and custom type predicates',
    ],
    modelAnswer:
      'Type narrowing is the process by which TypeScript\'s control flow analysis refines a broad type (e.g. `string | number | undefined`) into a more specific, narrow type within a given code branch:\n\n```typescript\nfunction processValue(val: string | number) {\n  if (typeof val === "string") {\n    // Here, val is narrowed strictly to string\n    console.log(val.toUpperCase());\n  } else {\n    // Here, val is narrowed strictly to number\n    console.log(val.toFixed(2));\n  }\n}\n```',
  },
  {
    id: 'ts-adv-38',
    round: 6,
    roundTitle: 'Round 6 — Advanced Types & Type Narrowing ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Hard',
    question: 'What are type guards?',
    expectedKeypoints: [
      'Expressions performing runtime checks that guarantee a type in a specific scope',
      'Built-in type guards: typeof (primitives), instanceof (class instances), and in (object property existence)',
      'Custom user-defined type guards with type predicates (parameter is Type)',
      'Discriminated unions with common literal tag property',
    ],
    modelAnswer:
      'Type guards are runtime checks that inform TypeScript to narrow a variable\'s type in a specific block:\n\n```typescript\n// 1. Built-in: in operator\nif ("swim" in pet) { pet.swim(); }\n\n// 2. Built-in: instanceof\nif (err instanceof Error) { console.error(err.message); }\n\n// 3. Custom User-Defined Type Guard (Type Predicate)\ninterface Fish { swim: () => void }\ninterface Bird { fly: () => void }\n\nfunction isFish(pet: Fish | Bird): pet is Fish {\n  return (pet as Fish).swim !== undefined;\n}\n\nif (isFish(animal)) {\n  animal.swim(); // Safely narrowed to Fish!\n}\n```',
  },
  {
    id: 'ts-adv-39',
    round: 6,
    roundTitle: 'Round 6 — Advanced Types & Type Narrowing ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Hard',
    question: 'What is keyof?',
    expectedKeypoints: [
      'Indexed type query operator',
      'Takes an object type and produces a string or numeric literal union of its keys',
      'keyof { name: string; age: number } results in "name" | "age"',
      'Frequently used in generic lookup functions to ensure property names are valid',
    ],
    modelAnswer:
      'The `keyof` operator queries an object type and returns a union of all its property keys as string or numeric literal types:\n\n```typescript\ninterface User {\n  id: number;\n  name: string;\n  email: string;\n}\n\ntype UserKeys = keyof User; // "id" | "name" | "email"\n\n// Safe property getter\nfunction getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {\n  return obj[key];\n}\n\nconst user: User = { id: 1, name: "Alice", email: "a@test.com" };\nconst email = getProperty(user, "email"); // Type string\n// getProperty(user, "password"); // Compile Error! "password" is not in keyof User\n```',
  },
  {
    id: 'ts-adv-40',
    round: 6,
    roundTitle: 'Round 6 — Advanced Types & Type Narrowing ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is typeof in TypeScript?',
    expectedKeypoints: [
      'In value context: Standard JavaScript runtime operator returning "string", "number", "object", etc.',
      'In type context: TypeScript operator that extracts the type from an existing variable, object, or function',
      'Avoids manually redefining types for existing constants or configurations',
    ],
    modelAnswer:
      'TypeScript overloads JavaScript\'s `typeof` operator with two uses:\n1. Runtime Type Guard: `if (typeof x === "string")` evaluates to a runtime string.\n2. Compile-Time Type Query: Captures the type of a variable or object to use as a type definition:\n\n```typescript\nconst appConfig = {\n  apiUrl: "https://api.example.com",\n  timeout: 5000,\n  retry: 3,\n};\n\n// Extract the type of the appConfig object automatically\ntype AppConfigType = typeof appConfig;\n// Inferred as: { apiUrl: string; timeout: number; retry: number }\n```',
  },
  {
    id: 'ts-adv-41',
    round: 6,
    roundTitle: 'Round 6 — Advanced Types & Type Narrowing ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What are utility types?',
    expectedKeypoints: [
      'Built-in global generic transformations provided by TypeScript',
      'Facilitate manipulating and creating derived types from existing interfaces without duplication',
      'Common examples: Partial<T>, Required<T>, Readonly<T>, Pick<T, K>, Omit<T, K>, Record<K, T>, ReturnType<T>',
    ],
    modelAnswer:
      'Utility types are built-in global generic helpers in TypeScript that transform existing types into new types without manual boilerplate:\n\n- `Partial<T>`: Makes all properties optional.\n- `Required<T>`: Makes all properties required.\n- `Readonly<T>`: Makes all properties immutable.\n- `Pick<T, K>`: Constructs a type by picking a subset of keys `K` from `T`.\n- `Omit<T, K>`: Constructs a type by dropping keys `K` from `T`.\n- `Record<K, T>`: Constructs an object type whose property keys are `K` and values are `T`.\n- `ReturnType<T>`: Extracts the return type of a function type.',
  },
  {
    id: 'ts-adv-42',
    round: 6,
    roundTitle: 'Round 6 — Advanced Types & Type Narrowing ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Hard',
    question: 'What are Partial, Required, Pick, and Omit?',
    expectedKeypoints: [
      'Partial<T>: Sets all properties to optional (?); ideal for PATCH update requests',
      'Required<T>: Removes optionality from all properties, ensuring none are undefined',
      'Pick<T, Keys>: Constructs a type with only the specified subset of keys from T',
      'Omit<T, Keys>: Constructs a type with all properties of T except the specified keys',
      'Code example demonstrating practical API/state usage',
    ],
    modelAnswer:
      '```typescript\ninterface User {\n  id: string;\n  name: string;\n  email: string;\n  avatarUrl?: string;\n}\n\n// 1. Partial: Great for update payloads\ntype UpdateUserDto = Partial<User>; // id?, name?, email?, avatarUrl?\n\n// 2. Required: Ensures every field is populated\ntype CompleteUser = Required<User>; // avatarUrl is now required string\n\n// 3. Pick: Cherry-pick fields for public profile\ntype PublicProfile = Pick<User, "name" | "avatarUrl">;\n\n// 4. Omit: Remove sensitive data\ntype UserWithoutId = Omit<User, "id">;\n```',
  },
  {
    id: 'ts-adv-43',
    round: 6,
    roundTitle: 'Round 6 — Advanced Types & Type Narrowing ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is a tuple?',
    expectedKeypoints: [
      'Typed array with a fixed number of elements whose types are known at specific index positions',
      'Example: [string, number] where index 0 must be string and index 1 must be number',
      'Supports optional tuple elements (e.g. [string, number?]) and named labels ([name: string, age: number])',
      'Commonly returned by React hooks (e.g. useState returns [state, setState])',
    ],
    modelAnswer:
      'A tuple is a specialized array with a fixed number of elements, where the type of each element at specific index positions is explicitly defined:\n\n```typescript\n// A tuple of [string, number]\nlet coordinate: [string, number] = ["Latitude", 37.7749];\n\ncoordinate[0] = "Longitude"; // Allowed\n// coordinate[0] = 122; // Error: Type \'number\' is not assignable to type \'string\'\n\n// Labeled Tuple (for self-documentation)\ntype HttpResponse = [statusCode: number, message: string];\nconst res: HttpResponse = [200, "OK"];\n```',
  },
  {
    id: 'ts-adv-44',
    round: 6,
    roundTitle: 'Round 6 — Advanced Types & Type Narrowing ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Difference between an array and a tuple.',
    expectedKeypoints: [
      'Array length: Variable/dynamic length vs Tuple fixed length (by contract)',
      'Element types: Arrays typically hold uniform types (e.g. number[]) vs Tuples hold distinct types at predefined indices ([string, number, boolean])',
      'Syntax: T[] or Array<T> vs [T1, T2, ...]',
      'Use case: Collections of homogenous items (arrays) vs Multi-value records/pairs like React hooks (tuples)',
    ],
    modelAnswer:
      '| Feature | Array | Tuple |\n|---|---|---|\n| Length | Dynamic / variable (can push/pop freely) | Fixed length with defined element positions |\n| Element Types | Usually homogenous (e.g. `number[]`) | Heterogeneous with strict index types (`[string, number]`) |\n| Syntax | `string[]` or `Array<string>` | `[string, number]` |\n| Use Case | Lists of similar items (e.g. list of products) | Fixed pairs/records (e.g. `[lat, lng]`, React `useState` return) |',
  },
  {
    id: 'ts-adv-45',
    round: 6,
    roundTitle: 'Round 6 — Advanced Types & Type Narrowing ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What are access modifiers: public, private, and protected?',
    expectedKeypoints: [
      'Keywords controlling visibility and accessibility of class properties and methods',
      'public: Accessible from anywhere (default visibility if omitted)',
      'private: Accessible ONLY within the defining class itself (cannot be accessed from child subclasses or instances)',
      'protected: Accessible within the defining class AND subclasses (child classes), but NOT from outside instances',
      'Compile-time check by TypeScript; transpiled into plain JavaScript properties unless using ECMAScript private fields (#)',
    ],
    modelAnswer:
      'TypeScript provides three access modifiers to control encapsulation in classes:\n\n- `public` (Default): Accessible from anywhere—inside the class, subclasses, and from external instances.\n- `private`: Accessible **only** within the class that defines it. Subclasses cannot access it.\n- `protected`: Accessible within the class itself **and any subclass** extending it, but not from outside instances.\n\n```typescript\nclass BankAccount {\n  public accountHolder: string;\n  protected balance: number;\n  private pinCode: number;\n\n  constructor(holder: string, balance: number, pin: number) {\n    this.accountHolder = holder;\n    this.balance = balance;\n    this.pinCode = pin;\n  }\n}\n\nclass SavingsAccount extends BankAccount {\n  checkBalance() {\n    return this.balance; // Allowed (protected)\n    // return this.pinCode; // Error: pinCode is private\n  }\n}\n\nconst acct = new BankAccount("Alice", 1000, 1234);\nacct.accountHolder; // Allowed (public)\n// acct.balance; // Error: balance is protected\n```',
  },
];
