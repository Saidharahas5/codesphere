import { JavaScriptInterviewQuestion } from './javascriptInterviewQuestions';

export const JS_QUESTIONS_PART_2: JavaScriptInterviewQuestion[] = [
  // ==========================================
  // ROUND 4: Functions & Functional Concepts (11 Questions)
  // ==========================================
  {
    id: 'js-func-30',
    round: 4,
    roundTitle: 'Round 4 — Functions & Functional Concepts ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is a function?',
    expectedKeypoints: [
      'Reusable block of code designed to perform a particular task',
      'First-class citizens in JavaScript (can be assigned to variables, passed as arguments, returned)',
      'Executed when invoked/called via () operator',
      'Can accept inputs (parameters) and optionally produce an output (return value)',
    ],
    modelAnswer:
      'A function in JavaScript is an isolated, reusable block of code designed to execute a specific task or calculate a value. In JavaScript, functions are first-class citizens (first-class objects), meaning they can be assigned to variables, passed into other functions as arguments, returned from other functions, and have properties just like regular objects.',
  },
  {
    id: 'js-func-31',
    round: 4,
    roundTitle: 'Round 4 — Functions & Functional Concepts ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What are function parameters and arguments?',
    expectedKeypoints: [
      'Parameters: Variables listed in the function definition/signature',
      'Arguments: Actual concrete values passed into the function upon invocation',
      'Default parameters (e.g. function greet(name = "Guest"))',
      'Handling extra or missing arguments (undefined default, rest params)',
    ],
    modelAnswer:
      '- Parameters: The named variables listed inside the parentheses in a function declaration or definition (e.g., in `function add(a, b)`, `a` and `b` are parameters).\n- Arguments: The actual concrete values passed into the function when it is invoked (e.g., in `add(5, 10)`, `5` and `10` are arguments). If fewer arguments are passed than parameters defined, the unsupplied parameters take the value `undefined` (or their default parameter values).',
  },
  {
    id: 'js-func-32',
    round: 4,
    roundTitle: 'Round 4 — Functions & Functional Concepts ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is a return statement?',
    expectedKeypoints: [
      'Terminates function execution immediately',
      'Specifies the value to be returned back to the function caller',
      'If omitted or without an expression, function evaluates to undefined',
      'Can return any primitive, object, array, or another function (closure/higher-order)',
    ],
    modelAnswer:
      'The `return` statement immediately halts execution of a function and passes a specified value back to the caller. Any code following `return` inside the function block will not be executed. If a function completes execution without encountering an explicit `return` statement or uses `return;` without a value, it implicitly returns `undefined`.',
  },
  {
    id: 'js-func-33',
    round: 4,
    roundTitle: 'Round 4 — Functions & Functional Concepts ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is a function expression?',
    expectedKeypoints: [
      'Function assigned to a variable: const greet = function() { ... };',
      'Can be anonymous or named (named is helpful for stack traces and recursion)',
      'Not hoisted in the same way as declarations (variable is hoisted, function body is not evaluated until reached)',
      'Cannot be invoked prior to its definition line',
    ],
    modelAnswer:
      'A function expression occurs when a function is created and assigned as a value to a variable:\n```javascript\nconst multiply = function(a, b) {\n  return a * b;\n};\n```\nUnlike function declarations, function expressions are not hoisted with their bodies—only the variable declaration is hoisted. Attempting to call a `let`/`const` function expression before its assignment results in a `ReferenceError` (TDZ).',
  },
  {
    id: 'js-func-34',
    round: 4,
    roundTitle: 'Round 4 — Functions & Functional Concepts ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is a function declaration?',
    expectedKeypoints: [
      'Declared with the function keyword: function greet() { ... }',
      'Hoisted completely to the top of its enclosing scope with its full implementation',
      'Can be safely called before the line where it is defined in source code',
      'Must have an explicit identifier name',
    ],
    modelAnswer:
      'A function declaration (or statement) defines a named function using the `function` keyword at the statement level:\n```javascript\nfunction add(a, b) {\n  return a + b;\n}\n```\nFunction declarations are hoisted completely to the top of their scope by the JavaScript engine during compilation. This allows them to be invoked anywhere in the enclosing scope, even before the code line where they appear.',
  },
  {
    id: 'js-func-35',
    round: 4,
    roundTitle: 'Round 4 — Functions & Functional Concepts ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is an arrow function?',
    expectedKeypoints: [
      'Introduced in ES6 (ECMAScript 2015) with syntax: () => { ... }',
      'Concise syntax with optional implicit return for single expressions: (a, b) => a + b',
      'Lexical this binding (inherits this from enclosing lexical scope, does not define its own this)',
      'No arguments object, cannot be used as constructors (no new keyword)',
    ],
    modelAnswer:
      'An arrow function is a compact syntax for writing function expressions introduced in ES6:\n```javascript\nconst double = (x) => x * 2;\n```\nKey features:\n1. Implicit return: if omitting curly braces `{}` and using a single expression, the expression result is returned automatically.\n2. Lexical `this`: arrow functions do not bind their own `this`; they inherit `this` from the enclosing scope.\n3. Cannot be invoked with `new` (lack `[[Construct]]` internal method and have no `.prototype`).\n4. Do not bind their own `arguments` object (use rest parameters `...args` instead).',
  },
  {
    id: 'js-func-36',
    round: 4,
    roundTitle: 'Round 4 — Functions & Functional Concepts ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Hard',
    question: 'Difference between normal function and arrow function.',
    expectedKeypoints: [
      'this binding: normal functions have dynamic this based on how they are called; arrow functions have lexical this',
      'arguments object: normal functions have arguments; arrow functions do not (use rest ...params)',
      'Constructor usage: normal functions can be used with new; arrow functions cannot and throw TypeError',
      'Methods vs callbacks: normal functions for object methods; arrow functions ideal for callbacks/handlers',
      'Duplicate named parameters: allowed in sloppy normal functions; syntax error in arrow functions',
    ],
    modelAnswer:
      '1. `this` Binding: Regular functions determine `this` dynamically at call-time based on the invoker. Arrow functions retain the lexical `this` of their surrounding scope at the time of creation.\n2. Constructor Capability: Regular functions have a `.prototype` and can be instantiated with `new`. Arrow functions lack a prototype and throw a `TypeError` if called with `new`.\n3. `arguments` Object: Regular functions expose the array-like `arguments` object. Arrow functions do not have `arguments` (developers use rest parameters `...args`).\n4. Syntax: Arrow functions offer concise one-line implicit returns.',
  },
  {
    id: 'js-func-37',
    round: 4,
    roundTitle: 'Round 4 — Functions & Functional Concepts ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is a callback function?',
    expectedKeypoints: [
      'A function passed as an argument into another function',
      'Intended to be executed ("called back") at a later point or after a task completes',
      'Synchronous callbacks (e.g. Array.prototype.map, forEach)',
      'Asynchronous callbacks (e.g. setTimeout, addEventListener, fs.readFile)',
      'Historical issue: "Callback Hell" or Pyramid of Doom, solved by Promises and async/await',
    ],
    modelAnswer:
      'A callback function is a function passed as an argument into another outer function, which is then invoked inside that outer function to complete a routine or respond to an event.\n- Synchronous: e.g., `[1, 2, 3].map(n => n * 2)` executes immediately for each item.\n- Asynchronous: e.g., `setTimeout(() => console.log("Done"), 1000)` executes after the timer fires.\nDeep nesting of callbacks historically led to unmaintainable "Callback Hell", which was resolved with Promises and `async`/`await`.',
  },
  {
    id: 'js-func-38',
    round: 4,
    roundTitle: 'Round 4 — Functions & Functional Concepts ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is a higher-order function?',
    expectedKeypoints: [
      'Function that takes one or more functions as arguments, OR returns a function as its result',
      'Enabled by first-class functions in JavaScript',
      'Built-in examples: map(), filter(), reduce(), sort(), addEventListener()',
      'Custom examples: function factories, currying functions, middleware, decorators',
    ],
    modelAnswer:
      'A Higher-Order Function (HOF) is a function that does at least one of the following:\n1. Accepts one or more functions as arguments (e.g., `Array.prototype.filter()`, `map()`, `reduce()`).\n2. Returns a new function as its result (e.g., function factories, currying, decorators).\nExample:\n```javascript\nfunction withLogging(fn) {\n  return function(...args) {\n    console.log("Calling with args:", args);\n    return fn(...args);\n  };\n}\n```',
  },
  {
    id: 'js-func-39',
    round: 4,
    roundTitle: 'Round 4 — Functions & Functional Concepts ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is an immediately invoked function expression (IIFE)?',
    expectedKeypoints: [
      'Function expression that runs as soon as it is defined: (function() { ... })();',
      'Creates a private local lexical scope, preventing variable leakage into global namespace',
      'Historically critical before ES6 let/const and ES modules to prevent global pollution',
      'Still useful in module patterns, isolated initialization scripts, and top-level async wrappers',
    ],
    modelAnswer:
      'An IIFE (Immediately Invoked Function Expression) is a JavaScript function that executes immediately upon creation:\n```javascript\n(function() {\n  const secret = 42;\n  console.log("Executed immediately!");\n})();\n```\nSurrounding the function in parentheses `(...)` turns it into an expression, and trailing `()` invokes it. Prior to ES6 block scoping and ES modules, IIFEs were the primary mechanism to create private scopes and avoid polluting the global namespace.',
  },
  {
    id: 'js-func-40',
    round: 4,
    roundTitle: 'Round 4 — Functions & Functional Concepts ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is a pure function?',
    expectedKeypoints: [
      'Deterministic: Given the exact same inputs, always returns the exact same output',
      'Side-effect free: Does not mutate external state, global variables, DOM, or perform I/O',
      'Immutability: Does not mutate input arguments',
      'Benefits: Highly predictable, trivially testable, cacheable (memoization), easy to refactor',
    ],
    modelAnswer:
      'A pure function satisfies two fundamental principles:\n1. Deterministic: Given the same set of arguments, it always returns the exact same result.\n2. No Side Effects: It does not alter any external state outside its scope (no DOM mutation, no database writes, no network requests, no changing global variables, and no mutating arguments passed by reference).\nExample:\n```javascript\n// Pure\nconst add = (a, b) => a + b;\n\n// Impure (mutates outer state)\nlet total = 0;\nconst addToTotal = (n) => { total += n; return total; };\n```',
  },

  // ==========================================
  // ROUND 5: Scope, Hoisting & Closures (10 Questions)
  // ==========================================
  {
    id: 'js-scope-41',
    round: 5,
    roundTitle: 'Round 5 — Scope, Hoisting & Closures ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is scope?',
    expectedKeypoints: [
      'The current context of execution determining the accessibility/visibility of variables and functions',
      'Defines where variables can be referenced or modified',
      'Hierarchy: Global, Module, Function, and Block scopes',
      'Enables data privacy and prevents naming collisions',
    ],
    modelAnswer:
      'Scope is the context or environment in which variables and expressions are visible and can be accessed or referenced. If a variable is not in the current scope or any parent enclosing scope on the scope chain, attempting to reference it throws a `ReferenceError`. JavaScript has global scope, module scope, function scope, and block scope.',
  },
  {
    id: 'js-scope-42',
    round: 5,
    roundTitle: 'Round 5 — Scope, Hoisting & Closures ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is global scope?',
    expectedKeypoints: [
      'Outermost scope accessible anywhere across the entire JavaScript program',
      'Variables declared outside of any function or block reside in global scope',
      'In browsers, global scope maps to window object; in Node.js, to global',
      'Polluting global scope leads to naming collisions and hard-to-trace bugs',
    ],
    modelAnswer:
      'Global scope is the outermost scope in a JavaScript application. Variables declared outside of any function, block, or module belong to the global scope and can be read or modified from anywhere in the codebase. In browser environments, variables declared with `var` or un-prefixed assignments attach directly to the `window` object. Best practice is to minimize global variables to prevent collisions.',
  },
  {
    id: 'js-scope-43',
    round: 5,
    roundTitle: 'Round 5 — Scope, Hoisting & Closures ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is local/function scope?',
    expectedKeypoints: [
      'Scope created whenever a function is declared',
      'Variables declared inside a function (with var, let, or const) are only accessible within that function',
      'Cannot be accessed from outside the function body',
      'Created fresh on every function invocation',
    ],
    modelAnswer:
      'Function scope (or local scope) means that variables declared inside a function are strictly accessible within that function body and any nested functions inside it. Once the function finishes execution, those local variables are garbage collected (unless preserved by a closure). Outside code cannot access or mutate them directly.',
  },
  {
    id: 'js-scope-44',
    round: 5,
    roundTitle: 'Round 5 — Scope, Hoisting & Closures ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is block scope?',
    expectedKeypoints: [
      'Scope bounded by curly braces {} (e.g. if blocks, for loops, switch statements)',
      'Variables declared with let and const are strictly block-scoped',
      'var does NOT respect block scope (leaks out to enclosing function/global scope)',
      'Introduced in ES6 to make variable lifecycles intuitive and prevent loop leaking',
    ],
    modelAnswer:
      'Block scope restricts variable accessibility to the nearest enclosing pair of curly braces `{}`. Introduced in ES6, variables declared with `let` and `const` adhere to block scope. In contrast, `var` ignores blocks entirely and leaks to the surrounding function or global scope:\n```javascript\n{\n  let x = 10;\n  var y = 20;\n}\nconsole.log(y); // 20 (accessible!)\nconsole.log(x); // ReferenceError: x is not defined\n```',
  },
  {
    id: 'js-scope-45',
    round: 5,
    roundTitle: 'Round 5 — Scope, Hoisting & Closures ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is lexical scope?',
    expectedKeypoints: [
      'Static scoping determined by where variables and blocks are authored in code, NOT where functions are called',
      'Inner functions have access to variables declared in their outer enclosing lexical environment',
      'The scope chain resolves identifiers by walking up lexical parent scopes to the global scope',
      'Forms the foundation of how closures operate in JavaScript',
    ],
    modelAnswer:
      'Lexical scope (static scope) means that the accessibility of variables is determined strictly by their physical location in the written source code during the compilation/parsing phase. An inner nested function always has access to the variables of its parent enclosing scope, regardless of when or where the inner function is actually executed. This lexical hierarchy creates the scope chain.',
  },
  {
    id: 'js-scope-46',
    round: 5,
    roundTitle: 'Round 5 — Scope, Hoisting & Closures ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is hoisting?',
    expectedKeypoints: [
      'JavaScript engine\'s behavior of allocating memory for declarations during compilation before executing code',
      'Function declarations are fully hoisted with their implementation',
      'var declarations are hoisted and initialized to undefined',
      'let and const are hoisted but remain in Temporal Dead Zone (TDZ) uninitialized',
    ],
    modelAnswer:
      'Hoisting is the mechanism where the JavaScript engine registers variable and function declarations in memory during the compilation phase before any code is executed line-by-line. \n- Function declarations are hoisted completely with their definitions, allowing them to be called before their definition.\n- `var` declarations are hoisted and initialized with `undefined`.\n- `let` and `const` are hoisted into memory but remain uninitialized in the Temporal Dead Zone (TDZ).',
  },
  {
    id: 'js-scope-47',
    round: 5,
    roundTitle: 'Round 5 — Scope, Hoisting & Closures ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Hard',
    question: 'Are let and const hoisted?',
    expectedKeypoints: [
      'Yes, let and const ARE hoisted to the top of their enclosing block',
      'Unlike var, they are not initialized with undefined',
      'They enter the Temporal Dead Zone (TDZ) from block start until declaration statement is evaluated',
      'Accessing them before declaration throws ReferenceError, proving they are hoisted and shadow outer variables',
    ],
    modelAnswer:
      'Yes, `let` and `const` ARE hoisted. The JavaScript engine detects them during the compilation phase and reserves their identifier in the lexical environment. However, unlike `var`, they are NOT initialized with `undefined`. Instead, they remain in an uninitialized state known as the Temporal Dead Zone (TDZ) from the beginning of the block until the declaration line is reached. Proof:\n```javascript\nlet a = 10;\n{\n  // If not hoisted, this would log 10. Instead, it throws ReferenceError!\n  console.log(a);\n  let a = 20;\n}\n```',
  },
  {
    id: 'js-scope-48',
    round: 5,
    roundTitle: 'Round 5 — Scope, Hoisting & Closures ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Hard',
    question: 'What is Temporal Dead Zone (TDZ)?',
    expectedKeypoints: [
      'The time window/region from start of a block until the let or const declaration is evaluated',
      'Attempting to read or write the variable inside TDZ throws ReferenceError',
      'Helps catch bugs early by enforcing declaration before usage',
      'Ends as soon as the variable declaration and initialization is executed',
    ],
    modelAnswer:
      'The Temporal Dead Zone (TDZ) is the specific zone/time interval within a block where a `let` or `const` variable exists in memory (due to hoisting) but cannot be accessed because it has not yet been initialized. Any access (read, write, or `typeof`) inside the TDZ throws an explicit `ReferenceError`. The TDZ is "temporal" (time-based) rather than purely spatial (line-based), meaning it ends the moment execution passes the initialization statement.',
  },
  {
    id: 'js-scope-49',
    round: 5,
    roundTitle: 'Round 5 — Scope, Hoisting & Closures ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Hard',
    question: 'What is a closure?',
    expectedKeypoints: [
      'Combination of a function bundled together with references to its surrounding lexical environment',
      'An inner function preserves access to its outer function\'s variables even after outer function has returned',
      'Retains references in heap memory, preventing garbage collection',
      'Classic example: counter function returning an incrementor',
    ],
    modelAnswer:
      'A closure is a function that remembers and retains access to variables from its outer lexical scope, even after that outer function has finished executing and returned. In JavaScript, every function forms a closure when created. Example:\n```javascript\nfunction createCounter() {\n  let count = 0; // enclosed variable\n  return function() {\n    count++;\n    return count;\n  };\n}\nconst counter = createCounter();\nconsole.log(counter()); // 1\nconsole.log(counter()); // 2\n```\nHere, the returned function maintains a live reference to `count` in heap memory.',
  },
  {
    id: 'js-scope-50',
    round: 5,
    roundTitle: 'Round 5 — Scope, Hoisting & Closures ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Why are closures useful?',
    expectedKeypoints: [
      'Data encapsulation / private variables (emulating private fields before ES2022 #)',
      'Stateful function factories (currying and partial application)',
      'Event handlers and asynchronous callbacks maintaining context',
      'Memoization and performance caching',
      'Module pattern architecture',
    ],
    modelAnswer:
      'Closures are useful because they allow:\n1. Data Privacy & Encapsulation: Creating private variables that cannot be accessed or altered from external code except through exposed methods.\n2. Stateful Function Factories: Creating customized functions with preset configurations (e.g., `createMultiplier(2)`).\n3. Event Handlers & Async Callbacks: Preserving state across asynchronous operations (e.g., tracking an index inside a setTimeout callback).\n4. Memoization: Storing a private cache dictionary inside a wrapper function.',
  },

  // ==========================================
  // ROUND 6: Arrays & Objects (14 Questions)
  // ==========================================
  {
    id: 'js-arr-51',
    round: 6,
    roundTitle: 'Round 6 — Arrays & Objects ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is an array?',
    expectedKeypoints: [
      'Ordered collection of values (elements) indexed numerically starting from 0',
      'Can store elements of mixed data types (numbers, strings, objects, functions)',
      'Dynamic size: grows and shrinks automatically',
      'Technically an Object with special numeric indices and a length property',
    ],
    modelAnswer:
      'An array in JavaScript is an ordered, zero-indexed collection of values. JavaScript arrays are dynamic (they can grow or shrink in size automatically) and can hold heterogeneous data types simultaneously (e.g. `[42, "hello", true, { id: 1 }]`). Under the hood, arrays are special objects with numeric string keys and an automatic `length` property.',
  },
  {
    id: 'js-arr-52',
    round: 6,
    roundTitle: 'Round 6 — Arrays & Objects ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'How do you declare an array?',
    expectedKeypoints: [
      'Array literal syntax (recommended): const arr = [1, 2, 3];',
      'Array constructor: const arr = new Array(1, 2, 3);',
      'Array.from() for creating from iterables/array-likes',
      'Array.of() for creating arrays avoiding single-number Array(5) constructor pitfalls',
    ],
    modelAnswer:
      'Arrays can be declared through:\n1. Array Literal (preferred best practice): `const arr = [1, 2, 3];`\n2. Array Constructor: `const arr = new Array(1, 2, 3);` (Note: `new Array(5)` creates an empty array of length 5, not an array with element 5).\n3. `Array.of(5)`: Creates `[5]` reliably.\n4. `Array.from(iterable)`: Creates an array from NodeLists, Sets, or strings.',
  },
  {
    id: 'js-arr-53',
    round: 6,
    roundTitle: 'Round 6 — Arrays & Objects ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What are array methods like push, pop, shift, unshift?',
    expectedKeypoints: [
      'push(...items): Appends to the end; returns new array length; mutates array',
      'pop(): Removes the last element; returns the removed element; mutates array',
      'shift(): Removes the first element (index 0); returns the removed element; mutates array (O(n))',
      'unshift(...items): Inserts at the beginning; returns new array length; mutates array (O(n))',
    ],
    modelAnswer:
      'These are mutating array methods:\n- `push(el)`: Adds one or more elements to the end of the array and returns the new length.\n- `pop()`: Removes and returns the last element from the array.\n- `shift()`: Removes and returns the first element, shifting subsequent indices down by 1 (O(n) complexity).\n- `unshift(el)`: Adds one or more elements to the beginning and returns the new length.',
  },
  {
    id: 'js-arr-54',
    round: 6,
    roundTitle: 'Round 6 — Arrays & Objects ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Difference between slice and splice.',
    expectedKeypoints: [
      'slice(start, end): Non-mutating; returns a shallow copy of a portion of the array; original array unchanged',
      'splice(start, deleteCount, ...items): Mutating; alters original array by removing/replacing/adding elements; returns array of deleted items',
      'Arguments and return values of both methods',
    ],
    modelAnswer:
      '- `slice(start, end)`: Non-destructive. Extracts a section of an array and returns a new array from index `start` up to (but not including) `end`. The original array remains completely untouched.\n- `splice(start, deleteCount, ...itemsToInsert)`: Destructive/Mutating. Modifies the original array directly by deleting `deleteCount` elements starting at `start` and optionally inserting new elements in their place. It returns an array containing the deleted elements.',
  },
  {
    id: 'js-arr-55',
    round: 6,
    roundTitle: 'Round 6 — Arrays & Objects ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is map()?',
    expectedKeypoints: [
      'Transforms every element in an array using a callback function',
      'Returns a brand new array of the exact same length',
      'Non-mutating: does not modify the original source array',
      'Callback receives (element, index, array)',
    ],
    modelAnswer:
      '`map()` is a higher-order array method that creates a new array populated with the results of calling a provided transformation function on every single element in the calling array. It does not alter the original array:\n```javascript\nconst nums = [1, 2, 3];\nconst doubled = nums.map(x => x * 2); // [2, 4, 6]\n```',
  },
  {
    id: 'js-arr-56',
    round: 6,
    roundTitle: 'Round 6 — Arrays & Objects ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is filter()?',
    expectedKeypoints: [
      'Filters array elements based on a predicate callback returning truthy/falsy',
      'Returns a new array containing only elements that satisfy the condition',
      'Non-mutating: does not change original array',
      'New array length is between 0 and original array length',
    ],
    modelAnswer:
      '`filter()` is an array method that produces a new array containing all elements of the original array that pass a truth test provided by a callback function:\n```javascript\nconst nums = [1, 2, 3, 4, 5];\nconst evens = nums.filter(n => n % 2 === 0); // [2, 4]\n```\nIf no elements match, it returns an empty array `[]`. It does not mutate the original array.',
  },
  {
    id: 'js-arr-57',
    round: 6,
    roundTitle: 'Round 6 — Arrays & Objects ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is reduce()?',
    expectedKeypoints: [
      'Executes a reducer function on each element, resulting in a single output accumulator value',
      'Parameters: (accumulator, currentValue, currentIndex, array), initialValue',
      'Can produce numbers, strings, objects, or arrays',
      'Critical best practice: always provide an initialValue to prevent empty-array TypeErrors',
    ],
    modelAnswer:
      '`reduce()` executes a reducer callback function on each element of the array, passing the return value from calculation on the preceding element. The final result is a single condensed value (e.g., a number, an object, or a grouped array):\n```javascript\nconst nums = [1, 2, 3, 4];\nconst sum = nums.reduce((acc, curr) => acc + curr, 0); // 10\n```\nAlways specify the second argument (`initialValue`) to avoid unexpected errors with empty arrays.',
  },
  {
    id: 'js-arr-58',
    round: 6,
    roundTitle: 'Round 6 — Arrays & Objects ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Difference between forEach() and map().',
    expectedKeypoints: [
      'Return value: forEach returns undefined; map returns a new transformed array',
      'Purpose: forEach is for executing side effects (logging, DB writes); map is for transforming data immutably',
      'Chainability: map can be chained with .filter().reduce(); forEach cannot be chained',
      'Both cannot be broken out of with break/continue (must throw or use for...of instead)',
    ],
    modelAnswer:
      '- `forEach()`: Iterates through each element executing a callback for its side-effects (e.g., logging or mutating external state). It always returns `undefined` and cannot be chained directly.\n- `map()`: Transforms each element into a new representation and returns a brand-new array containing the transformed results. Because it returns an array, it can be chained immediately (`.map().filter()`).\nRule of thumb: If you need to produce a transformed array, use `map()`. If you only need to trigger side-effects, use `forEach()` or `for...of`.',
  },
  {
    id: 'js-arr-59',
    round: 6,
    roundTitle: 'Round 6 — Arrays & Objects ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is an object?',
    expectedKeypoints: [
      'Non-primitive data structure storing unordered collections of key-value pairs',
      'Keys are strings or Symbols; values can be any data type (including functions/methods)',
      'Reference type stored on heap memory',
      'Forms the foundation of JavaScript\'s prototype-based inheritance',
    ],
    modelAnswer:
      'An object in JavaScript is a standalone collection of related key-value pairs (properties and methods). Keys (or property names) are either strings or symbols, while values can be any valid JavaScript data type, including primitive types, arrays, other nested objects, or functions. Objects are reference types allocated on heap memory.',
  },
  {
    id: 'js-arr-60',
    round: 6,
    roundTitle: 'Round 6 — Arrays & Objects ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'How do you access object properties?',
    expectedKeypoints: [
      'Dot notation: obj.key (cleaner, used when key is a known valid identifier)',
      'Bracket notation: obj["key"] (allows dynamic variable keys, spaces, hyphens, or numbers)',
      'Optional chaining: obj?.key for safe traversal',
      'Accessing non-existent properties evaluates to undefined',
    ],
    modelAnswer:
      'There are two ways to access object properties:\n1. Dot Notation: `user.name` — used when the property key is a valid static JavaScript identifier.\n2. Bracket Notation: `user[\"name\"]` or `user[dynamicVariable]` — required when property keys contain special characters, spaces (e.g. `user[\"first-name\"]`), start with digits, or when the property name is stored inside a variable.',
  },
  {
    id: 'js-arr-61',
    round: 6,
    roundTitle: 'Round 6 — Arrays & Objects ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is Object.keys()?',
    expectedKeypoints: [
      'Static method returning an array of an object\'s own enumerable string property names',
      'Does not include inherited properties from prototype chain',
      'Does not include Symbol keys (use Object.getOwnPropertySymbols() for Symbols)',
      'Useful for iterating, checking length, or validation',
    ],
    modelAnswer:
      '`Object.keys(obj)` is a built-in static method that takes an object and returns an array containing all of the object\'s own enumerable string property keys (in the same order as a normal loop):\n```javascript\nconst user = { name: "Alice", role: "admin" };\nconsole.log(Object.keys(user)); // ["name", "role"]\n```\nIt ignores inherited prototype properties.',
  },
  {
    id: 'js-arr-62',
    round: 6,
    roundTitle: 'Round 6 — Arrays & Objects ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is Object.values()?',
    expectedKeypoints: [
      'Static method returning an array of an object\'s own enumerable property values',
      'Pairs with Object.keys()',
      'Introduced in ES2017 (ES8)',
      'Ideal for summing, transforming, or checking property contents',
    ],
    modelAnswer:
      '`Object.values(obj)` returns an array containing the values of the object\'s own enumerable properties, corresponding to the order provided by `Object.keys()`:\n```javascript\nconst prices = { apple: 2, orange: 3, banana: 1 };\nconst total = Object.values(prices).reduce((a, b) => a + b, 0); // 6\n```',
  },
  {
    id: 'js-arr-63',
    round: 6,
    roundTitle: 'Round 6 — Arrays & Objects ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is Object.entries()?',
    expectedKeypoints: [
      'Returns an array of key-value pairs as [key, value] tuples',
      'Enables for...of iteration over objects with destructuring: for (const [k, v] of Object.entries(obj))',
      'Can be reversed using Object.fromEntries(entries)',
      'Useful for converting objects to Maps: new Map(Object.entries(obj))',
    ],
    modelAnswer:
      '`Object.entries(obj)` returns an array of an object\'s own enumerable key-value pairs formatted as 2-element `[key, value]` tuples:\n```javascript\nconst scores = { math: 90, english: 85 };\nfor (const [subject, score] of Object.entries(scores)) {\n  console.log(`${subject}: ${score}`);\n}\n```\nIt can be paired with `Object.fromEntries()` to filter or transform objects cleanly.',
  },
  {
    id: 'js-arr-64',
    round: 6,
    roundTitle: 'Round 6 — Arrays & Objects ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is destructuring in arrays and objects?',
    expectedKeypoints: [
      'Syntax unpacking values from arrays or properties from objects into distinct variables',
      'Object destructuring matches by key name: const { name, age } = user;',
      'Array destructuring matches by position/order: const [first, second] = list;',
      'Default values and renaming aliases (const { name: fullName = "Anonymous" } = user;)',
      'Rest pattern in destructuring: const [head, ...tail] = arr;',
    ],
    modelAnswer:
      'Destructuring assignment is an ES6 syntax feature that extracts values from arrays or properties from objects into separate variables in a single expression.\n- Object Destructuring:\n```javascript\nconst { name, age, role = "User" } = user;\nconst { id: userId } = user; // renaming\n```\n- Array Destructuring:\n```javascript\nconst [first, second, ...rest] = [10, 20, 30, 40];\n```\nIt significantly simplifies accessing nested data structures and function parameters.',
  },
];
