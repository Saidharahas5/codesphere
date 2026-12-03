import { RoadmapTask, SyllabusDayTopic } from '../types';

// Helper to construct RoadmapTask objects with exactly 3 topics per day
function createStructured30Days(
  prefix: string,
  resource: string,
  days: Array<{
    day: number;
    title: string;
    topics: [string, string, string];
    descriptions: [string, string, string];
  }>
): RoadmapTask[] {
  return days.map((d) => {
    const level: 'Beginner' | 'Intermediate' | 'Advanced' =
      d.day <= 10 ? 'Beginner' : d.day <= 20 ? 'Intermediate' : 'Advanced';
    const topics: [SyllabusDayTopic, SyllabusDayTopic, SyllabusDayTopic] = [
      { title: d.topics[0], description: d.descriptions[0] },
      { title: d.topics[1], description: d.descriptions[1] },
      { title: d.topics[2], description: d.descriptions[2] },
    ];
    return {
      id: `${prefix}_day_${d.day}`,
      day: `Day ${d.day}`,
      topic: `Day ${d.day} — ${d.title}`,
      level,
      hours: d.day > 20 ? 4 : d.day > 10 ? 3.5 : 3,
      resourceType: resource,
      practiceQuestion: `Hands-on coding exercise covering ${d.topics[0]}, ${d.topics[1]}, and ${d.topics[2]}`,
      completed: false,
      topics,
      tasks: [d.topics[0], d.topics[1], d.topics[2]],
    };
  });
}

// ============================================================================
// TYPESCRIPT: 30-Day Complete Placement Syllabus (Exact Topics from User Request)
// ============================================================================
export const TYPESCRIPT_30_DAYS: Array<{
  day: number;
  title: string;
  topics: [string, string, string];
  descriptions: [string, string, string];
}> = [
  {
    day: 1,
    title: 'Introduction & Setup',
    topics: ['Introduction', 'TypeScript vs JavaScript', 'installation'],
    descriptions: [
      'What TypeScript is and why it was created as a typed superset of JavaScript.',
      'Core differences between dynamic runtime typing in JS and static compile-time checking in TS.',
      'Installing TypeScript globally and locally via npm install -D typescript.',
    ],
  },
  {
    day: 2,
    title: 'Compiler & First Program',
    topics: ['Compiler', 'tsc', 'first program'],
    descriptions: [
      'The TypeScript compiler architecture and transpilation into standard JavaScript.',
      'Running the TypeScript CLI compiler with tsc and managing build outputs.',
      'Writing, compiling, and executing your first typed Hello World program in Node.js/browser.',
    ],
  },
  {
    day: 3,
    title: 'Type Annotations & Safety',
    topics: ['Type annotations', 'inference', 'type safety'],
    descriptions: [
      'Declaring explicit types with colon syntax (: string, : number) on variables and constants.',
      'How the TypeScript compiler automatically infers types based on initial assigned values.',
      'Preventing type mismatch errors at compile-time to maintain type safety across codebases.',
    ],
  },
  {
    day: 4,
    title: 'Basic Primitive Types',
    topics: ['String', 'number', 'boolean types'],
    descriptions: [
      'Working with string primitives, single/double quotes, and template string literals.',
      'Handling integers, floating-point decimals, hex, binary, and BigInt under number.',
      'Working with boolean flags, logical truthiness, and conditional branch validation.',
    ],
  },
  {
    day: 5,
    title: 'Arrays & Tuples',
    topics: ['Arrays', 'tuples', 'readonly arrays'],
    descriptions: [
      'Typing arrays with number[] and generic Array<string> syntax.',
      'Fixed-length arrays with strictly ordered, typed elements ([string, number]).',
      'Preventing mutations, push, and pop using readonly number[] and ReadonlyArray<T>.',
    ],
  },
  {
    day: 6,
    title: 'Top & Bottom Types',
    topics: ['any', 'unknown', 'never'],
    descriptions: [
      'Disabling type checking with any and why it should be avoided in production.',
      'Type-safe counterpart to any that requires type narrowing before performing operations.',
      'Representing values that never occur, infinite loops, and functions that always throw errors.',
    ],
  },
  {
    day: 7,
    title: 'Absence of Value & Void',
    topics: ['null', 'undefined', 'void'],
    descriptions: [
      'Handling intentional absence of value with null and strictNullChecks compiler rules.',
      'Uninitialized variables and undefined property handling in TypeScript.',
      'Using void for functions that perform side effects without returning values.',
    ],
  },
  {
    day: 8,
    title: 'Union & Literal Types',
    topics: ['Union', 'intersection', 'literal types'],
    descriptions: [
      'Allowing a variable to be one of several types using pipe syntax (string | number).',
      'Combining multiple types into one using ampersand syntax (Person & Employee).',
      'Restricting values to exact specific strings, numbers, or booleans ("success" | "error").',
    ],
  },
  {
    day: 9,
    title: 'Object Types & Properties',
    topics: ['Objects', 'optional properties', 'readonly properties'],
    descriptions: [
      'Defining structure, shape, and key-value types of JavaScript objects.',
      'Marking object fields as optional using the question mark syntax (email?: string).',
      'Preventing field reassignment using the readonly modifier on object properties.',
    ],
  },
  {
    day: 10,
    title: 'Interfaces & Aliases',
    topics: ['Interfaces', 'interface properties', 'type aliases'],
    descriptions: [
      'Declaring custom object contracts using the interface keyword.',
      'Defining typed properties and method signatures inside interfaces.',
      'Creating reusable custom type definitions using the type keyword (type UserId = string).',
    ],
  },
  {
    day: 11,
    title: 'Interface Extensions',
    topics: ['Interface extension', 'multiple interfaces', 'interface vs type'],
    descriptions: [
      'Inheriting properties from other interfaces using the extends keyword.',
      'Extending multiple interfaces simultaneously (interface C extends A, B).',
      'Comparing interface declaration merging vs type unions and primitives to choose the right construct.',
    ],
  },
  {
    day: 12,
    title: 'Functions & Return Types',
    topics: ['Functions', 'parameters', 'return types'],
    descriptions: [
      'Typing standard function declarations and arrow functions.',
      'Enforcing strict types on function arguments and preventing missing or extra parameters.',
      'Explicitly declaring the returned type of a function or letting TypeScript infer it.',
    ],
  },
  {
    day: 13,
    title: 'Function Parameters',
    topics: ['Optional', 'default', 'rest parameters'],
    descriptions: [
      'Defining optional arguments with ? and handling undefined fallbacks in function bodies.',
      'Providing default values (param: string = "default") with automatic type inference.',
      'Typing variable-length argument lists using rest syntax (...nums: number[]).',
    ],
  },
  {
    day: 14,
    title: 'Function Signatures & Overloads',
    topics: ['Function types', 'callbacks', 'overloads'],
    descriptions: [
      'Defining callable signatures as standalone types: type MathOp = (a: number, b: number) => number.',
      'Typing higher-order callback functions accurately for asynchronous flows.',
      'Writing multiple function signatures for different argument configurations followed by an implementation signature.',
    ],
  },
  {
    day: 15,
    title: 'Enums & Type Assertions',
    topics: ['Enums', 'assertions', 'as'],
    descriptions: [
      'Grouping named sets of numeric or string constants together using the enum keyword.',
      'Overriding TypeScript default type inference when you know more about a value than the compiler.',
      'Using the as syntax for casting values safely (document.getElementById("app") as HTMLDivElement).',
    ],
  },
  {
    day: 16,
    title: 'Classes & Access Modifiers',
    topics: ['Classes', 'constructors', 'access modifiers'],
    descriptions: [
      'Writing strongly-typed ES6 classes with typed field declarations.',
      'Class constructor functions, argument typing, and parameter property shortcuts.',
      'Controlling visibility and encapsulation with public, private, and protected modifiers.',
    ],
  },
  {
    day: 17,
    title: 'Encapsulation & Accessors',
    topics: ['Encapsulation', 'getters', 'setters'],
    descriptions: [
      'Hiding internal class details and protecting invariants through private fields.',
      'Writing get accessors to compute or return property values with read access.',
      'Writing set accessors to validate and mutate private fields cleanly.',
    ],
  },
  {
    day: 18,
    title: 'Class Inheritance & Super',
    topics: ['Inheritance', 'overriding', 'super'],
    descriptions: [
      'Extending base classes using the extends keyword to reuse and expand functionality.',
      'Redefining base class methods in derived classes with matching or narrower signatures.',
      'Calling parent constructors (super()) and base methods (super.method()) from derived classes.',
    ],
  },
  {
    day: 19,
    title: 'Abstract Classes & Polymorphism',
    topics: ['Abstract classes', 'abstract methods', 'polymorphism'],
    descriptions: [
      'Defining incomplete base classes with abstract class that cannot be directly instantiated.',
      'Declaring abstract method signatures that child classes must implement.',
      'Treating different child classes uniformly through base abstract references.',
    ],
  },
  {
    day: 20,
    title: 'Generics Foundations',
    topics: ['Generics', 'generic functions', 'generic interfaces'],
    descriptions: [
      'Creating flexible, reusable components that work with multiple types while maintaining type safety.',
      'Writing functions with type variables: function identity<T>(arg: T): T.',
      'Designing generic interfaces that hold varying payload types (interface ApiResponse<T>).',
    ],
  },
  {
    day: 21,
    title: 'Generic Classes & Constraints',
    topics: ['Generic classes', 'constraints', 'multiple parameters'],
    descriptions: [
      'Building generic classes such as Queue<T> or KeyValuePair<K, V>.',
      'Restricting generic types using extends keyword (<T extends { length: number }>).',
      'Working with multiple generic arguments simultaneously (<T, U, V>).',
    ],
  },
  {
    day: 22,
    title: 'Key Operators: keyof, typeof, in',
    topics: ['keyof', 'typeof', 'in'],
    descriptions: [
      'Extracting union of known property keys from an object type (keyof User).',
      'Capturing the type of a JavaScript variable or object in type position (type Config = typeof defaultConfig).',
      'Checking property existence at runtime and iterating keys in mapped types with in.',
    ],
  },
  {
    day: 23,
    title: 'Utility Types: Partial & Required',
    topics: ['Utility types', 'Partial', 'Required'],
    descriptions: [
      'Built-in global type transformations for common state manipulations.',
      'Partial<T> makes all properties optional for patch updates and drafts.',
      'Required<T> removes optionality and makes all properties mandatory.',
    ],
  },
  {
    day: 24,
    title: 'Utility Types: Readonly, Pick, Omit',
    topics: ['Readonly', 'Pick', 'Omit'],
    descriptions: [
      'Readonly<T> freezes all properties from mutation.',
      'Pick<T, K> constructs a type by picking specific keys K from type T.',
      'Omit<T, K> constructs a type with all properties of T except specified keys K.',
    ],
  },
  {
    day: 25,
    title: 'Utility Types: Record, Exclude, Extract',
    topics: ['Record', 'Exclude', 'Extract'],
    descriptions: [
      'Record<K, T> constructs an object type with property keys K and value type T.',
      'Exclude<T, U> removes types from T that exist in U.',
      'Extract<T, U> picks overlapping types present in both T and U.',
    ],
  },
  {
    day: 26,
    title: 'Type Narrowing & Guards',
    topics: ['Type narrowing', 'type guards', 'discriminated unions'],
    descriptions: [
      'Refining a broader type to a more specific type using control flow analysis.',
      'Runtime expressions that guarantee a type in a specific execution scope (typeof, instanceof).',
      'Pattern matching on object unions using a common literal discriminator property (kind / type).',
    ],
  },
  {
    day: 27,
    title: 'Modules: Imports & Exports',
    topics: ['Modules', 'imports', 'exports'],
    descriptions: [
      'Structuring large codebases using standard ECMAScript modules in TypeScript.',
      'Importing components, utilities, and types with import and import type syntax.',
      'Exporting named constants, functions, classes, and default module exports.',
    ],
  },
  {
    day: 28,
    title: 'tsconfig & Project Configuration',
    topics: ['tsconfig.json', 'compiler options', 'project configuration'],
    descriptions: [
      'Configuring project compilation settings with tsconfig.json and npx tsc --init.',
      'Essential compiler flags: target, module, strict, noImplicitAny, strictNullChecks, and outDir.',
      'Managing path aliases, rootDir, include/exclude glob patterns, and project references.',
    ],
  },
  {
    day: 29,
    title: 'TypeScript with Node.js & APIs',
    topics: ['TypeScript with Node.js', 'APIs', 'error handling'],
    descriptions: [
      'Setting up TypeScript with Node.js, tsx, ts-node, and @types/node packages.',
      'Typing REST API request payloads, query parameters, and Zod response validation.',
      'Strongly typed error handling, custom Error classes, and async/await try/catch blocks.',
    ],
  },
  {
    day: 30,
    title: 'TypeScript with React & Best Practices',
    topics: ['TypeScript with React', 'best practices', 'project structure'],
    descriptions: [
      'Typing React functional components (React.FC), Props, useState, useRef, and event handlers.',
      'Production best practices: avoiding any, preferring strict null checks, and immutable data patterns.',
      'Enterprise scalable folder structures, module organization, and technical interview preparation.',
    ],
  },
];

// ============================================================================
// JAVASCRIPT: 30-Day Complete Placement Syllabus (Exact Topics from User Request)
// ============================================================================
export const JAVASCRIPT_30_DAYS: Array<{
  day: number;
  title: string;
  topics: [string, string, string];
  descriptions: [string, string, string];
}> = [
  {
    day: 1,
    title: 'JavaScript Introduction',
    topics: ['Introduction to JavaScript', 'JavaScript Features', 'JavaScript vs HTML & CSS'],
    descriptions: [
      'What JavaScript is, its history, ECMAScript standards, and role in modern web applications.',
      'Core language characteristics: interpreted/JIT-compiled, dynamically typed, multi-paradigm, single-threaded.',
      'The web triad: HTML for structure, CSS for styling, and JavaScript for interactivity and behavior.',
    ],
  },
  {
    day: 2,
    title: 'Setup & Embedding',
    topics: ['JavaScript Setup', '<script> Tag', 'Internal & External JavaScript'],
    descriptions: [
      'Setting up browser developer tools, Node.js runtime, and the console environment.',
      'Using the HTML <script> tag, placement in <head> vs before </body>, and async/defer attributes.',
      'Embedding inline script blocks vs linking external .js files and browser caching benefits.',
    ],
  },
  {
    day: 3,
    title: 'Variables & Declarations',
    topics: ['Variables', 'var, let, const', 'Naming Rules'],
    descriptions: [
      'Storing data in memory, variable declarations, initialization, and re-assignment.',
      'Differences in scope (function vs block), re-declaration, and reassignment rules between var, let, and const.',
      'Identifier naming rules, camelCase conventions, reserved keywords, and case sensitivity.',
    ],
  },
  {
    day: 4,
    title: 'Data Types',
    topics: ['Data Types', 'Primitive Types', 'Reference Types'],
    descriptions: [
      'Understanding how JavaScript categorizes values and dynamically checks types at runtime.',
      'The 7 primitive types: string, number, bigint, boolean, undefined, symbol, null (stored by value on the stack).',
      'Objects, Arrays, and Functions (stored by reference on the heap), mutability, and memory pointers.',
    ],
  },
  {
    day: 5,
    title: 'Operators & Logic',
    topics: ['Operators', 'Arithmetic & Assignment Operators', 'Comparison & Logical Operators'],
    descriptions: [
      'Overview of operators, operands, expressions, operator precedence, and associativity.',
      'Addition, subtraction, multiplication, division, modulus (%), exponentiation (**), and shorthand assignments (+=, *=).',
      'Equality (== vs ===), relational (<, >, <=, >=), and logical operators (&&, ||, !) with short-circuit evaluation.',
    ],
  },
  {
    day: 6,
    title: 'Strings & Text Manipulation',
    topics: ['Strings', 'String Methods', 'Template Literals'],
    descriptions: [
      'String primitives, quotes, escaping characters, and string immutability.',
      'Built-in methods: length, toUpperCase(), toLowerCase(), slice(), substring(), replace(), split(), trim(), includes().',
      'ES6 template literals with backticks (`), expression interpolation (${expr}), and multiline strings.',
    ],
  },
  {
    day: 7,
    title: 'Numbers & Type Conversion',
    topics: ['Numbers', 'Math Methods', 'Type Conversion'],
    descriptions: [
      '64-bit floating point number representation, NaN (Not a Number), and Infinity.',
      'Standard Math object: Math.round(), Math.floor(), Math.ceil(), Math.random(), Math.max(), Math.min(), Math.sqrt().',
      'Explicit conversion (Number(), String(), Boolean()) vs implicit type coercion rules.',
    ],
  },
  {
    day: 8,
    title: 'Booleans & Truthiness',
    topics: ['Booleans', 'Truthy & Falsy Values', 'null & undefined'],
    descriptions: [
      'Boolean data type, boolean expressions, and logical evaluations in control flow.',
      'The falsy values (false, 0, -0, "", null, undefined, NaN) and why all other values evaluate to truthy.',
      'Difference between undefined (variable declared but not assigned) and null (intentional absence of value).',
    ],
  },
  {
    day: 9,
    title: 'Conditionals & Branching',
    topics: ['Conditional Statements', 'if, else, else if', 'switch Statement'],
    descriptions: [
      'Directing program execution based on conditions and boolean checks.',
      'Writing multi-branch decision trees with if, else if, and else blocks.',
      'Multi-case matching with switch, break statements, fallthrough, and default clause.',
    ],
  },
  {
    day: 10,
    title: 'Loops & Iteration',
    topics: ['Loops', 'for Loop', 'while & do...while'],
    descriptions: [
      'Automating repeated tasks, loop conditions, and preventing infinite loops.',
      'Standard for loop syntax (initialization; condition; increment), nested loops, and loop counters.',
      'Entry-controlled while loop vs exit-controlled do...while loop that executes at least once.',
    ],
  },
  {
    day: 11,
    title: 'Functions Basics',
    topics: ['Functions', 'Function Declaration', 'Function Parameters & Return'],
    descriptions: [
      'Reusability, modularity, abstraction, and function invocation mechanics.',
      'Traditional function declaration syntax, function hoisting, and name properties.',
      'Passing parameters by value/reference, default behavior of missing arguments, and the return statement.',
    ],
  },
  {
    day: 12,
    title: 'Modern Function Expressions',
    topics: ['Function Expressions', 'Arrow Functions', 'Default Parameters'],
    descriptions: [
      'Anonymous and named function expressions assigned to variables and not hoisted.',
      'ES6 arrow function syntax (=>), implicit return for one-liners, and lexical this binding.',
      'Setting default values for function parameters to prevent undefined bugs.',
    ],
  },
  {
    day: 13,
    title: 'Arrays & Transformations',
    topics: ['Arrays', 'Array Methods', 'Array Destructuring'],
    descriptions: [
      'Ordered collections, 0-indexed elements, dynamic sizing, and array length property.',
      'Core methods: push(), pop(), shift(), unshift(), concat(), slice(), splice(), reverse(), join().',
      'Unpacking array elements into distinct variables using ES6 array destructuring syntax ([a, b, ...rest]).',
    ],
  },
  {
    day: 14,
    title: 'Objects & Properties',
    topics: ['Objects', 'Object Properties & Methods', 'Object Destructuring'],
    descriptions: [
      'Key-value pairs, object literals, dot notation vs bracket notation for property access.',
      'Adding methods to objects, this inside object methods, and Object.keys(), values(), entries().',
      'Extracting object properties into variables with renaming and default values ({ name, age = 20 }).',
    ],
  },
  {
    day: 15,
    title: 'Spread, Rest & Copying',
    topics: ['Spread Operator', 'Rest Operator', 'Object & Array Copying'],
    descriptions: [
      'Expanding iterables into elements or object properties using three dots (...).',
      'Collecting multiple function arguments or remaining destructuring elements into an array.',
      'Shallow copy vs deep copy (Object.assign, spread, structuredClone(), JSON parse/stringify).',
    ],
  },
  {
    day: 16,
    title: 'Scope & Hoisting',
    topics: ['Scope', 'Global & Local Scope', 'Hoisting'],
    descriptions: [
      'Accessibility of variables across different parts of the code and lexical scoping rules.',
      'Global scope vs function scope vs block scope (let and const) and scope chain resolution.',
      'How variable declarations and function declarations are moved to the top of their scope during creation phase.',
    ],
  },
  {
    day: 17,
    title: 'Execution Context & Closures',
    topics: ['Execution Context', 'Call Stack', 'Closures'],
    descriptions: [
      'Global Execution Context, Function Execution Context, creation phase (variable/lexical environment), and execution phase.',
      'Single-threaded LIFO call stack tracking active function frames and stack overflow errors.',
      'Inner functions retaining access to outer enclosing function variables even after the outer function has returned.',
    ],
  },
  {
    day: 18,
    title: 'Higher-Order Functions I',
    topics: ['Higher-Order Functions', 'map()', 'filter() & reduce()'],
    descriptions: [
      'Functions that accept other functions as arguments or return functions.',
      'Transforming array elements into a new array of the same length without mutating the original.',
      'Filtering elements based on a predicate function and accumulating arrays down to single values with reduce().',
    ],
  },
  {
    day: 19,
    title: 'Higher-Order Functions II',
    topics: ['forEach()', 'find() & findIndex()', 'some() & every()'],
    descriptions: [
      'Iterating through arrays for side effects and comparison with for...of loops.',
      'Locating the first element or index satisfying a condition vs indexOf().',
      'Testing if at least one (some) or all (every) elements pass a test condition.',
    ],
  },
  {
    day: 20,
    title: 'Dates, Regex & Errors',
    topics: ['Date & Time', 'Regular Expressions', 'Error Handling'],
    descriptions: [
      'Working with the Date object, timestamps, epoch time, getters/setters, and formatting.',
      'Pattern matching in strings with RegExp, literal syntax (/pattern/), test(), and match().',
      'Handling runtime exceptions gracefully with try, catch, finally, and the Error class.',
    ],
  },
  {
    day: 21,
    title: 'DOM Manipulation',
    topics: ['DOM Introduction', 'Selecting HTML Elements', 'Changing HTML & CSS'],
    descriptions: [
      'The Document Object Model tree structure connecting HTML to JavaScript.',
      'Selecting nodes with getElementById, getElementsByClassName, querySelector, and querySelectorAll.',
      'Modifying textContent, innerHTML, element attributes, style properties, and classList (add, remove, toggle).',
    ],
  },
  {
    day: 22,
    title: 'DOM Events',
    topics: ['DOM Events', 'Event Listeners', 'Event Object'],
    descriptions: [
      'User interactions triggering events (click, change, submit, keydown, scroll).',
      'Attaching events with addEventListener(), removing listeners, and event bubbling vs capturing.',
      'Accessing event metadata via the Event object (e.target, e.preventDefault(), e.stopPropagation()).',
    ],
  },
  {
    day: 23,
    title: 'Form Handling & Inputs',
    topics: ['Forms', 'Form Validation', 'Keyboard & Mouse Events'],
    descriptions: [
      'Accessing form fields, handling submit events, and reading input values.',
      'Client-side validation, checking required fields, regex patterns, and displaying custom error messages.',
      'Handling keyboard events (keydown, keyup, e.key) and mouse events (mouseenter, mouseleave, mousemove).',
    ],
  },
  {
    day: 24,
    title: 'Browser Objects & Storage',
    topics: ['Browser Objects', 'window & location', 'localStorage & sessionStorage'],
    descriptions: [
      'The Browser Object Model (BOM) representing browser components outside the document.',
      'The global window object, window.location for navigation/redirects, and navigator object.',
      'Client-side persistent key-value storage with localStorage vs session-scoped sessionStorage.',
    ],
  },
  {
    day: 25,
    title: 'JSON & Modules',
    topics: ['JSON', 'JSON Methods', 'JavaScript Modules'],
    descriptions: [
      'JavaScript Object Notation format for data exchange across networks and APIs.',
      'Converting objects to strings with JSON.stringify() and parsing text with JSON.parse().',
      'Modular code organization with ES6 import and export statements (default vs named).',
    ],
  },
  {
    day: 26,
    title: 'Asynchronous Foundations',
    topics: ['Asynchronous JavaScript', 'Callbacks', 'Promises'],
    descriptions: [
      'Synchronous blocking execution vs asynchronous non-blocking event-driven execution in web engines.',
      'Callback functions for async tasks, inversion of control, and callback hell.',
      'The Promise object, states (pending, fulfilled, rejected), .then(), .catch(), and .finally() chaining.',
    ],
  },
  {
    day: 27,
    title: 'Async/Await & Fetch API',
    topics: ['async/await', 'try/catch with Async Code', 'Fetch API'],
    descriptions: [
      'Syntactic sugar over Promises for writing synchronous-looking asynchronous code.',
      'Handling network errors and rejected promises cleanly using try/catch blocks.',
      'Making HTTP requests to REST APIs using fetch(), handling Response objects, and parsing JSON.',
    ],
  },
  {
    day: 28,
    title: 'Classes & OOP',
    topics: ['Classes', 'Constructor & Methods', 'Inheritance'],
    descriptions: [
      'ES6 class syntax as cleaner syntax over JavaScript prototypal inheritance.',
      'Class constructor initialization, instance methods, and static utility methods.',
      'Subclassing with extends, calling parent constructor with super(), and method overriding.',
    ],
  },
  {
    day: 29,
    title: 'Prototypes & Event Loop',
    topics: ['Prototypes', 'this Keyword', 'Event Loop'],
    descriptions: [
      'Prototype chain, Object.prototype, __proto__, and how methods are shared across instances.',
      'Rules of this: default binding, implicit binding, explicit binding (call/apply/bind), and lexical arrow binding.',
      'How the JavaScript runtime executes code with Call Stack, Web APIs, Task Queue (Macrotasks), and Microtask Queue.',
    ],
  },
  {
    day: 30,
    title: 'ES6+ & Modern JavaScript',
    topics: ['ES6+ Features', 'JavaScript Best Practices', 'JavaScript with APIs'],
    descriptions: [
      'Modern syntax: optional chaining (?.), nullish coalescing (??), logical assignment (??=, ||=), BigInt, Symbol.',
      'Clean code, avoiding global variables, immutable state practices, and memory leak prevention.',
      'Integrating third-party RESTful APIs, authentication headers, error boundaries, and placement interview questions.',
    ],
  },
];

// Factory functions
export function getTypescript30Days(): RoadmapTask[] {
  return createStructured30Days('ts', 'TypeScript Compiler & Type Playground', TYPESCRIPT_30_DAYS);
}

export function getJavascript30Days(): RoadmapTask[] {
  return createStructured30Days('js', 'JavaScript Engine & Browser Sandbox', JAVASCRIPT_30_DAYS);
}
