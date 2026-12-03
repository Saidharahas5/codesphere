import { JavaScriptInterviewQuestion } from './javascriptInterviewQuestions';

export const JS_QUESTIONS_PART_4: JavaScriptInterviewQuestion[] = [
  // ==========================================
  // ROUND 9: Advanced JavaScript Concepts (19 Questions)
  // ==========================================
  {
    id: 'js-adv-88',
    round: 9,
    roundTitle: 'Round 9 — Advanced JavaScript Concepts ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: "What is 'this' keyword in JavaScript?",
    expectedKeypoints: [
      'Refers to the context/object executing the current function',
      'Determined dynamically by how a function is called (invocation context)',
      '4 binding rules: Default (global or undefined in strict mode), Implicit (obj.method()), Explicit (call/apply/bind), and new binding',
      'Arrow functions use lexical this binding',
    ],
    modelAnswer:
      'In JavaScript, `this` is a keyword that references the execution context (the object) associated with the currently executing code. Unlike languages like Java where `this` always points to an instance, in standard JavaScript functions `this` is determined dynamically by *how* the function is invoked:\n1. Default Binding: Free function calls bind to `global` (`window` in browser) or `undefined` in strict mode.\n2. Implicit Binding: Calling `obj.method()` sets `this` to `obj`.\n3. Explicit Binding: Using `call()`, `apply()`, or `bind()` explicitly sets `this`.\n4. `new` Binding: Inside a constructor called with `new`, `this` references the newly created instance.',
  },
  {
    id: 'js-adv-89',
    round: 9,
    roundTitle: 'Round 9 — Advanced JavaScript Concepts ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: "How does 'this' behave in arrow functions?",
    expectedKeypoints: [
      'Arrow functions do not bind their own this',
      'Lexical this: captures this value of enclosing scope at definition time',
      'call(), apply(), and bind() cannot override this inside arrow functions',
      'Should not be used as object methods when access to object properties via this is needed',
    ],
    modelAnswer:
      'Arrow functions do not have their own `this` binding. Instead, they capture the `this` value of their enclosing lexical execution context at the moment they are created. This behavior makes arrow functions ideal for callbacks (such as inside `setTimeout` or event handlers where you want to preserve the outer class or object reference). Note: Because arrow functions have lexical `this`, calling `.call()`, `.apply()`, or `.bind()` on an arrow function will not change its `this`.',
  },
  {
    id: 'js-adv-90',
    round: 9,
    roundTitle: 'Round 9 — Advanced JavaScript Concepts ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is call, apply, and bind?',
    expectedKeypoints: [
      'Built-in Function prototype methods used to explicitly set this context',
      'call(thisArg, arg1, arg2, ...): Invokes function immediately with comma-separated arguments',
      'apply(thisArg, [arg1, arg2, ...]): Invokes function immediately with arguments as an array',
      'bind(thisArg, arg1, ...): Does NOT invoke immediately; returns a new bound function with preset this',
    ],
    modelAnswer:
      '`call`, `apply`, and `bind` are methods on `Function.prototype` used to explicitly control what `this` refers to during function execution:\n- `fn.call(context, a, b)`: Executes `fn` immediately with `this` set to `context`, accepting arguments individually.\n- `fn.apply(context, [a, b])`: Executes `fn` immediately with `this` set to `context`, accepting arguments as an array.\n- `fn.bind(context, a)`: Returns a *new function* permanently bound to `context` (and optionally pre-filled arguments) without executing it immediately.',
  },
  {
    id: 'js-adv-91',
    round: 9,
    roundTitle: 'Round 9 — Advanced JavaScript Concepts ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Difference between call, apply, and bind.',
    expectedKeypoints: [
      'Execution timing: call and apply execute immediately; bind returns a new function for later execution',
      'Argument passing: call takes comma-separated list; apply takes an array',
      'Return value: call and apply return function result; bind returns new bound function',
      'Memory / partial application: bind is useful for currying and event listeners',
    ],
    modelAnswer:
      '| Method | Executes Immediately? | Argument Format | Return Value |\n|---|---|---|---|\n| `call()` | Yes | Comma-separated: `fn.call(ctx, arg1, arg2)` | Return value of `fn` |\n| `apply()` | Yes | Array: `fn.apply(ctx, [arg1, arg2])` | Return value of `fn` |\n| `bind()` | No | Comma-separated preset args | Brand-new function with bound `this` |\n\nUse `call`/`apply` when you want immediate execution with borrowed methods. Use `bind` when passing callbacks into React event handlers or timers where `this` must remain attached to the component.',
  },
  {
    id: 'js-adv-92',
    round: 9,
    roundTitle: 'Round 9 — Advanced JavaScript Concepts ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Hard',
    question: 'What is prototype in JavaScript?',
    expectedKeypoints: [
      'Every JavaScript object has an internal hidden prototype property ([[Prototype]] or __proto__)',
      'Functions have a .prototype property that becomes the [[Prototype]] of instances created with new',
      'Mechanism by which JavaScript objects inherit features and methods from one another',
      'Memory efficiency: methods shared across all instances without duplication',
    ],
    modelAnswer:
      'In JavaScript, a prototype is an internal mechanism by which objects inherit features and methods from one another. Every JavaScript function has a `.prototype` property by default. When an object is instantiated using `new Constructor()`, its internal prototype reference (`[[Prototype]]`, accessible via `Object.getPrototypeOf()` or `__proto__`) is linked to `Constructor.prototype`. This enables shared methods (like `Array.prototype.push`) to exist once in memory rather than being duplicated across every instance.',
  },
  {
    id: 'js-adv-93',
    round: 9,
    roundTitle: 'Round 9 — Advanced JavaScript Concepts ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Hard',
    question: 'What is prototype chaining?',
    expectedKeypoints: [
      'Lookup mechanism where property access checks the object itself, then its prototype, then prototype\'s prototype',
      'Continues up the chain until the property is found or null is reached',
      'Terminates at Object.prototype whose prototype is null',
      'Returns undefined if property does not exist anywhere on the chain',
    ],
    modelAnswer:
      'Prototype chaining is the lookup delegation process in JavaScript. When attempting to access a property or method on an object (`obj.prop`), JavaScript first checks if `prop` exists directly on `obj`. If not, it inspects `obj`\'s prototype (`[[Prototype]]`), then that prototype\'s prototype, and so on. The chain ends at `Object.prototype`, whose prototype is `null`. If the property is not found anywhere along the chain, the expression resolves to `undefined`.',
  },
  {
    id: 'js-adv-94',
    round: 9,
    roundTitle: 'Round 9 — Advanced JavaScript Concepts ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Hard',
    question: 'What is prototypical inheritance?',
    expectedKeypoints: [
      'Inheritance model where objects inherit directly from other objects without classical classes',
      'Object.create(proto) creates an object with a specified prototype',
      'Contrast with classical inheritance (blueprint classes vs live object delegation)',
      'Underpins ES6 class syntax (which is syntactic sugar over prototype chains)',
    ],
    modelAnswer:
      'Prototypal inheritance is the inheritance model of JavaScript where objects inherit directly from other live objects, rather than through classes instantiated from rigid blueprints. When an object fails to find a requested method locally, it delegates the lookup up its prototype link. It can be implemented using `Object.create()`, constructor functions with `.prototype`, or ES6 `class ... extends` (which is syntactic sugar over prototypal inheritance).',
  },
  {
    id: 'js-adv-95',
    round: 9,
    roundTitle: 'Round 9 — Advanced JavaScript Concepts ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What are classes in JavaScript?',
    expectedKeypoints: [
      'Introduced in ES6 as syntactical sugar over prototypal inheritance',
      'Includes constructor, methods, static methods, getters, and setters',
      'Supports inheritance via extends and super keywords',
      'Always execute in strict mode and are not hoisted like function declarations',
    ],
    modelAnswer:
      'Introduced in ES6, classes in JavaScript are syntactical sugar over existing prototype-based inheritance. They provide a cleaner, more familiar syntax for creating objects and managing inheritance:\n```javascript\nclass Animal {\n  constructor(name) {\n    this.name = name;\n  }\n  speak() {\n    return `${this.name} makes a noise.`;\n  }\n}\nclass Dog extends Animal {\n  speak() {\n    return `${this.name} barks.`;\n  }\n}\n```\nClasses must be invoked with `new`, are not hoisted, and their body is automatically in strict mode.',
  },
  {
    id: 'js-adv-96',
    round: 9,
    roundTitle: 'Round 9 — Advanced JavaScript Concepts ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is strict mode ("use strict")?',
    expectedKeypoints: [
      'Opt-in restricted variant of JavaScript enabled via "use strict"; directive',
      'Converts silent errors into thrown runtime exceptions (e.g. assigning to undeclared variables)',
      'Prevents accidental creation of global variables (e.g. x = 10 without let/var/const)',
      'Disables dangerous features: disables with statement, prevents duplicate parameter names, sets this to undefined in plain functions',
      'Enabled automatically inside ES6 modules and classes',
    ],
    modelAnswer:
      'Strict Mode is an opt-in restricted variant of JavaScript enabled by placing `"use strict";` at the top of a file or function. It hardens code by:\n1. Throwing runtime errors for undeclared variable assignments (`x = 5` throws `ReferenceError` instead of creating a global variable).\n2. Setting `this` to `undefined` in free function calls instead of the `window` object.\n3. Disallowing duplicate parameter names (`function foo(a, a)` throws).\n4. Eliminating silent failures when assigning to non-writable properties.\nNote: ES6 classes and ES modules operate in strict mode automatically.',
  },
  {
    id: 'js-adv-97',
    round: 9,
    roundTitle: 'Round 9 — Advanced JavaScript Concepts ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is JSON?',
    expectedKeypoints: [
      'JavaScript Object Notation: lightweight, text-based, language-independent data interchange format',
      'Based on a subset of JavaScript object literal syntax',
      'Rules: keys must be double-quoted strings, values cannot be functions, undefined, or symbols',
      'Universal format for client-server HTTP API payloads',
    ],
    modelAnswer:
      'JSON (JavaScript Object Notation) is a lightweight, text-based, language-agnostic data interchange format. While derived from JavaScript object syntax, it is strictly formatted:\n- Keys must always be enclosed in double quotes (`"key": "value"`).\n- Supported types: string, number, boolean, array, object, null.\n- Does NOT support functions, methods, `undefined`, `NaN`, `Infinity`, or Symbols.\nIt is the global standard for transmitting structured data across REST APIs and configuration files.',
  },
  {
    id: 'js-adv-98',
    round: 9,
    roundTitle: 'Round 9 — Advanced JavaScript Concepts ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'JSON.stringify() vs JSON.parse().',
    expectedKeypoints: [
      'JSON.stringify(obj, replacer, space): Converts JavaScript object/value into a JSON string',
      'JSON.parse(text, reviver): Parses a valid JSON string and constructs the corresponding JavaScript object/value',
      'Throws SyntaxError if JSON.parse receives invalid JSON syntax',
      'Handling undefined and functions (omitted by JSON.stringify in plain objects)',
    ],
    modelAnswer:
      '- `JSON.stringify(value)`: Serializes a JavaScript object, array, or primitive into a standard JSON string. Properties with values of `undefined`, functions, or Symbols are omitted when serializing plain objects, or converted to `null` in arrays.\n- `JSON.parse(jsonString)`: Deserializes a valid JSON string back into native JavaScript objects, arrays, or values. If the string contains invalid JSON syntax, it throws a fatal `SyntaxError`.',
  },
  {
    id: 'js-adv-99',
    round: 9,
    roundTitle: 'Round 9 — Advanced JavaScript Concepts ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is localStorage and sessionStorage?',
    expectedKeypoints: [
      'Web Storage API mechanisms for storing key-value string pairs in browser client-side',
      'localStorage: Persists indefinitely across browser restarts until explicitly cleared by user or script (~5MB-10MB limit)',
      'sessionStorage: Scoped to active browser tab/session; wiped automatically when tab/window is closed (~5MB limit)',
      'Synchronous API (getItem, setItem, removeItem, clear)',
    ],
    modelAnswer:
      'Both are parts of the Web Storage API that store key-value string pairs locally in the user\'s browser:\n- `localStorage`: Data persists indefinitely with no expiration time. It remains intact across browser restarts and tab closings until programmatically cleared via `localStorage.removeItem()` or user browser cleanup. (Capacity: ~5-10MB).\n- `sessionStorage`: Data persists only for the lifetime of the active page tab session. Closing the tab immediately deletes the stored data. (Capacity: ~5MB).',
  },
  {
    id: 'js-adv-100',
    round: 9,
    roundTitle: 'Round 9 — Advanced JavaScript Concepts ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Difference between localStorage, sessionStorage, and cookies.',
    expectedKeypoints: [
      'Capacity: Cookies (~4KB) vs localStorage (~5-10MB) vs sessionStorage (~5MB)',
      'Server communication: Cookies sent automatically in every HTTP request header; Web storage is client-only',
      'Lifetime: Cookies configurable expiration (Max-Age); localStorage indefinite; sessionStorage tab close',
      'Security flags: Cookies support HttpOnly, Secure, SameSite flags against XSS/CSRF',
    ],
    modelAnswer:
      '| Feature | `localStorage` | `sessionStorage` | Cookies (`document.cookie`) |\n|---|---|---|---|\n| Capacity | ~5–10 MB | ~5 MB | ~4 KB |\n| Expiration | Permanent | On tab close | Manually set via `Expires` or `Max-Age` |\n| Network | Client-only (never sent to server) | Client-only | Automatically sent with every HTTP request header |\n| Security | Vulnerable to XSS | Vulnerable to XSS | Supports `HttpOnly` (blocks JS access) & `SameSite` |',
  },
  {
    id: 'js-adv-101',
    round: 9,
    roundTitle: 'Round 9 — Advanced JavaScript Concepts ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is shallow copy vs deep copy?',
    expectedKeypoints: [
      'Shallow copy: Copies top-level properties; nested objects/arrays are copied by reference',
      'Deep copy: Recursively duplicates all nested objects/arrays; mutations in deep copy never affect original',
      'Methods for shallow copy: Object.assign({}, obj), spread operator {...obj}, [..arr]',
      'Dangers of shallow copying when mutating nested structures',
    ],
    modelAnswer:
      '- Shallow Copy: Duplicates only the top-level properties of an object or array. Any nested objects or arrays inside are copied *by reference*. Modifying a nested property on the shallow copy inadvertently mutates the original object:\n```javascript\nconst orig = { a: 1, nested: { b: 2 } };\nconst copy = { ...orig };\ncopy.nested.b = 99; // orig.nested.b is now also 99!\n```\n- Deep Copy: Recursively clones all nested objects and arrays so that the copy shares zero memory references with the original.',
  },
  {
    id: 'js-adv-102',
    round: 9,
    roundTitle: 'Round 9 — Advanced JavaScript Concepts ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Hard',
    question: 'How to create a deep copy?',
    expectedKeypoints: [
      'structuredClone(obj): Modern native browser & Node.js 17+ API (handles Dates, RegExps, circular references, Maps, Sets)',
      'JSON.parse(JSON.stringify(obj)): Common historical approach (fails on Dates, undefined, functions, circular refs)',
      'Custom recursive cloning function checking typeof object',
      'Third-party libraries like Lodash cloneDeep',
    ],
    modelAnswer:
      'There are three primary ways:\n1. `structuredClone(obj)` (Best Modern Practice): Native standard in modern browsers and Node 17+. Correctly clones circular references, `Date`, `RegExp`, `Map`, `Set`, and typed arrays.\n2. `JSON.parse(JSON.stringify(obj))`: Simple for plain JSON data, but converts `Date` objects to strings, drops `undefined`, functions, and `Symbol`s, and throws error on circular references.\n3. Custom Recursive Function: Recursively traverses object keys and allocates fresh copies for each nested object/array.',
  },
  {
    id: 'js-adv-103',
    round: 9,
    roundTitle: 'Round 9 — Advanced JavaScript Concepts ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Hard',
    question: 'What is currying?',
    expectedKeypoints: [
      'Technique of transforming a function taking multiple arguments f(a, b, c) into a sequence of functions each taking a single argument f(a)(b)(c)',
      'Enabled by higher-order functions and closures',
      'Facilitates partial application and reusable specialized functions',
      'Implementation example in JavaScript',
    ],
    modelAnswer:
      'Currying is a functional programming technique where a function with multiple arguments `f(a, b, c)` is transformed into a chain of unary (single-argument) nested functions `f(a)(b)(c)`:\n```javascript\n// Normal function\nconst add = (a, b) => a + b;\n\n// Curried function\nconst curriedAdd = (a) => (b) => a + b;\nconst addFive = curriedAdd(5); // partial application\nconsole.log(addFive(10)); // 15\n```\nIt allows easy function reusability and parameter pre-configuration.',
  },
  {
    id: 'js-adv-104',
    round: 9,
    roundTitle: 'Round 9 — Advanced JavaScript Concepts ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Hard',
    question: 'What is debouncing?',
    expectedKeypoints: [
      'Limits rate of function execution by waiting until a specified pause in triggers occurs',
      'Postpones execution by delay ms; resets the timer if another event fires before delay passes',
      'Ideal for search input autocompletes, window resize recalculations, form auto-saves',
      'Implementation uses setTimeout and clearTimeout',
    ],
    modelAnswer:
      'Debouncing is a performance optimization pattern that guarantees a function will not be executed until a certain amount of time has elapsed since the *last* time it was invoked. If the event fires repeatedly, the timer is cleared and reset each time:\n```javascript\nfunction debounce(fn, delay) {\n  let timer;\n  return function(...args) {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn.apply(this, args), delay);\n  };\n}\n```\nPrime use case: search bar typeahead APIs (waits until user stops typing for 300ms before making network call).',
  },
  {
    id: 'js-adv-105',
    round: 9,
    roundTitle: 'Round 9 — Advanced JavaScript Concepts ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Hard',
    question: 'What is throttling?',
    expectedKeypoints: [
      'Limits function execution to at most once per specified time interval (e.g. once every 200ms)',
      'Guarantees regular execution during continuous events without skipping the timeframe entirely',
      'Ideal for scroll listeners, infinite scroll loading, mousemove animations, game loops',
      'Implementation uses timestamps (Date.now()) or boolean timeout lock',
    ],
    modelAnswer:
      'Throttling enforces a maximum frequency of execution: it guarantees that a function will be called at most once within a given time interval, no matter how many times the user fires the event:\n```javascript\nfunction throttle(fn, limit) {\n  let inThrottle = false;\n  return function(...args) {\n    if (!inThrottle) {\n      fn.apply(this, args);\n      inThrottle = true;\n      setTimeout(() => inThrottle = false, limit);\n    }\n  };\n}\n```\nPrime use case: monitoring window scroll position for infinite loading or progress bars.',
  },
  {
    id: 'js-adv-106',
    round: 9,
    roundTitle: 'Round 9 — Advanced JavaScript Concepts ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Hard',
    question: 'Difference between debouncing and throttling.',
    expectedKeypoints: [
      'Debounce: Groups multiple events into a single execution at the end of the burst (waits for silence)',
      'Throttle: Enforces maximum execution rate at fixed intervals throughout continuous activity (guarantees regular ticks)',
      'Use case comparison: Search box input (debounce) vs Scroll event tracker (throttle)',
      'Analogy: Elevator waiting for last passenger to enter (debounce) vs Subways departing every 5 minutes (throttle)',
    ],
    modelAnswer:
      '- Debounce: Bundles multiple sequential triggers into one single execution after activity has stopped for `N` milliseconds. (Analogy: An elevator waits for 5 seconds of silence before closing its doors; every new person resets the timer).\n  *Use Case*: Search autocomplete inputs, window resize.\n- Throttle: Ensures a function executes at a steady regular pace, at most once every `N` milliseconds during continuous activity. (Analogy: A train departs every 15 minutes regardless of how many people arrive).\n  *Use Case*: Scroll progress bars, mouse movement trackers, drag-and-drop animations.',
  },

  // ==========================================
  // ROUND 10: Coding & Problem Solving (12 Questions)
  // ==========================================
  {
    id: 'js-code-107',
    round: 10,
    roundTitle: 'Round 10 — JavaScript Coding & Problem Solving ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Reverse a string.',
    expectedKeypoints: [
      'Method 1: Built-in methods: str.split("").reverse().join("")',
      'Method 2: Iterative loop decrementing from str.length - 1 down to 0',
      'Handling Unicode / surrogate pairs (using Array.from(str) or spread [...str])',
      'Time complexity O(n), Space complexity O(n)',
    ],
    modelAnswer:
      '```javascript\n// Approach 1: Built-in methods\nfunction reverseString(str) {\n  return [...str].reverse().join("");\n}\n\n// Approach 2: For loop (avoids intermediate array allocation)\nfunction reverseStringIterative(str) {\n  let reversed = "";\n  for (let i = str.length - 1; i >= 0; i--) {\n    reversed += str[i];\n  }\n  return reversed;\n}\n\nconsole.log(reverseString("javascript")); // "tpircsavaj"\n```',
  },
  {
    id: 'js-code-108',
    round: 10,
    roundTitle: 'Round 10 — JavaScript Coding & Problem Solving ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Check if a string is palindrome.',
    expectedKeypoints: [
      'String reads the same forward and backwards',
      'Approach 1: Reverse string and compare with original (str === [...str].reverse().join(""))',
      'Approach 2: Two-pointer technique comparing left and right characters (O(1) auxiliary space)',
      'Sanitizing non-alphanumeric characters and lowercase normalization',
    ],
    modelAnswer:
      '```javascript\n// Two-pointer approach (O(n) time, O(1) space)\nfunction isPalindrome(str) {\n  const clean = str.toLowerCase().replace(/[^a-z0-9]/g, "");\n  let left = 0;\n  let right = clean.length - 1;\n  while (left < right) {\n    if (clean[left] !== clean[right]) return false;\n    left++;\n    right--;\n  }\n  return true;\n}\n\nconsole.log(isPalindrome("A man, a plan, a canal: Panama")); // true\nconsole.log(isPalindrome("race a car")); // false\n```',
  },
  {
    id: 'js-code-109',
    round: 10,
    roundTitle: 'Round 10 — JavaScript Coding & Problem Solving ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Find largest number in an array.',
    expectedKeypoints: [
      'Method 1: Math.max(...arr) (simple, but can exceed stack limit for very large arrays)',
      'Method 2: arr.reduce((max, curr) => curr > max ? curr : max, arr[0])',
      'Method 3: Iterative loop maintaining max variable initialized to arr[0]',
      'Handling empty array edge cases',
    ],
    modelAnswer:
      '```javascript\n// Approach 1: Reduce (clean and safe)\nfunction findLargest(arr) {\n  if (!arr.length) return null;\n  return arr.reduce((max, num) => (num > max ? num : max), arr[0]);\n}\n\n// Approach 2: Math.max with spread\nconst maxNum = (arr) => Math.max(...arr);\n\nconsole.log(findLargest([12, 45, 7, 89, 23])); // 89\n```',
  },
  {
    id: 'js-code-110',
    round: 10,
    roundTitle: 'Round 10 — JavaScript Coding & Problem Solving ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Remove duplicates from an array.',
    expectedKeypoints: [
      'Approach 1: Set data structure: [...new Set(arr)] (O(n) time, idiomatic)',
      'Approach 2: filter with indexOf: arr.filter((item, idx) => arr.indexOf(item) === idx) (O(n^2))',
      'Approach 3: Hash Map / Object lookup',
      'Preserving element order and handling object reference uniqueness',
    ],
    modelAnswer:
      '```javascript\n// Approach 1: Modern Set (O(n) time, O(n) space)\nfunction removeDuplicates(arr) {\n  return [...new Set(arr)];\n}\n\n// Approach 2: Filter with indexOf\nfunction removeDuplicatesFilter(arr) {\n  return arr.filter((item, index) => arr.indexOf(item) === index);\n}\n\nconsole.log(removeDuplicates([1, 2, 2, 3, 4, 4, 5])); // [1, 2, 3, 4, 5]\n```',
  },
  {
    id: 'js-code-111',
    round: 10,
    roundTitle: 'Round 10 — JavaScript Coding & Problem Solving ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Count vowels in a string.',
    expectedKeypoints: [
      'Vowels: a, e, i, o, u (both lowercase and uppercase)',
      'Approach 1: Regex match: (str.match(/[aeiou]/gi) || []).length',
      'Approach 2: Iterative loop checking set of vowels',
      'Handling edge cases like strings without vowels or null inputs',
    ],
    modelAnswer:
      '```javascript\n// Approach 1: Regular Expression\nfunction countVowelsRegex(str) {\n  const matches = str.match(/[aeiou]/gi);\n  return matches ? matches.length : 0;\n}\n\n// Approach 2: Set lookup loop\nfunction countVowels(str) {\n  const vowels = new Set(["a", "e", "i", "o", "u"]);\n  let count = 0;\n  for (const char of str.toLowerCase()) {\n    if (vowels.has(char)) count++;\n  }\n  return count;\n}\n\nconsole.log(countVowels("JavaScript Frontend")); // 5\n```',
  },
  {
    id: 'js-code-112',
    round: 10,
    roundTitle: 'Round 10 — JavaScript Coding & Problem Solving ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Find factorial of a number.',
    expectedKeypoints: [
      'Factorial n! = n * (n-1) * ... * 1, with 0! = 1',
      'Approach 1: Iterative for loop (O(n) time, O(1) space, no stack overflow risk)',
      'Approach 2: Recursive function (base case: if (n <= 1) return 1)',
      'Handling negative numbers (throw error or return null)',
    ],
    modelAnswer:
      '```javascript\n// Iterative (O(n) time, O(1) space)\nfunction factorial(n) {\n  if (n < 0) throw new Error("Factorial not defined for negative numbers");\n  let result = 1;\n  for (let i = 2; i <= n; i++) {\n    result *= i;\n  }\n  return result;\n}\n\n// Recursive\nfunction factorialRecursive(n) {\n  if (n < 0) return null;\n  if (n === 0 || n === 1) return 1;\n  return n * factorialRecursive(n - 1);\n}\n\nconsole.log(factorial(5)); // 120\n```',
  },
  {
    id: 'js-code-113',
    round: 10,
    roundTitle: 'Round 10 — JavaScript Coding & Problem Solving ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Check if a number is prime.',
    expectedKeypoints: [
      'A number greater than 1 with exactly two distinct positive divisors: 1 and itself',
      'Numbers <= 1 are not prime; 2 and 3 are prime',
      'Optimization: check divisibility up to Math.sqrt(n) in steps of 6 (6k +/- 1)',
      'Time complexity O(sqrt(n))',
    ],
    modelAnswer:
      '```javascript\nfunction isPrime(num) {\n  if (num <= 1) return false;\n  if (num <= 3) return true;\n  if (num % 2 === 0 || num % 3 === 0) return false;\n\n  // Check factors up to square root\n  for (let i = 5; i * i <= num; i += 6) {\n    if (num % i === 0 || num % (i + 2) === 0) return false;\n  }\n  return true;\n}\n\nconsole.log(isPrime(17)); // true\nconsole.log(isPrime(24)); // false\n```',
  },
  {
    id: 'js-code-114',
    round: 10,
    roundTitle: 'Round 10 — JavaScript Coding & Problem Solving ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Find Fibonacci series up to n terms.',
    expectedKeypoints: [
      'Series where each number is sum of preceding two: 0, 1, 1, 2, 3, 5, 8, 13, ...',
      'Iterative approach generating array up to n terms (O(n) time, O(n) space)',
      'Handling base cases (n <= 0, n === 1, n === 2)',
      'Avoiding naive recursion without memoization (O(2^n))',
    ],
    modelAnswer:
      '```javascript\nfunction generateFibonacci(n) {\n  if (n <= 0) return [];\n  if (n === 1) return [0];\n  const fib = [0, 1];\n  while (fib.length < n) {\n    const next = fib[fib.length - 1] + fib[fib.length - 2];\n    fib.push(next);\n  }\n  return fib;\n}\n\nconsole.log(generateFibonacci(8)); // [0, 1, 1, 2, 3, 5, 8, 13]\n```',
  },
  {
    id: 'js-code-115',
    round: 10,
    roundTitle: 'Round 10 — JavaScript Coding & Problem Solving ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Find the missing number in an array.',
    expectedKeypoints: [
      'Array contains n distinct numbers taken from 0 to n (or 1 to n)',
      'Approach 1: Mathematical sum formula: n * (n + 1) / 2 minus array sum (O(n) time, O(1) space)',
      'Approach 2: Bitwise XOR operation (a ^ b ^ a = b) avoiding integer overflow',
      'Time complexity O(n), Space complexity O(1)',
    ],
    modelAnswer:
      '```javascript\n// Mathematical Sum Approach for numbers 1 to n\nfunction findMissingNumber(arr, n) {\n  const expectedSum = (n * (n + 1)) / 2;\n  const actualSum = arr.reduce((acc, curr) => acc + curr, 0);\n  return expectedSum - actualSum;\n}\n\n// XOR Approach\nfunction findMissingXOR(arr, n) {\n  let xor = 0;\n  for (let i = 1; i <= n; i++) xor ^= i;\n  for (const num of arr) xor ^= num;\n  return xor;\n}\n\nconsole.log(findMissingNumber([1, 2, 4, 5, 6], 6)); // 3\n```',
  },
  {
    id: 'js-code-116',
    round: 10,
    roundTitle: 'Round 10 — JavaScript Coding & Problem Solving ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Swap two numbers.',
    expectedKeypoints: [
      'Method 1: ES6 array destructuring: [a, b] = [b, a] (idiomatic and cleanest)',
      'Method 2: Temporary variable (traditional)',
      'Method 3: Arithmetic addition and subtraction without temporary variable (a = a + b; b = a - b; a = a - b)',
      'Method 4: Bitwise XOR operator (a ^= b; b ^= a; a ^= b)',
    ],
    modelAnswer:
      '```javascript\n// Method 1: ES6 Destructuring (Best Practice)\nlet a = 10, b = 20;\n[a, b] = [b, a];\nconsole.log(a, b); // 20, 10\n\n// Method 2: Arithmetic (without temp)\nlet x = 5, y = 15;\nx = x + y; // 20\ny = x - y; // 5\nx = x - y; // 15\nconsole.log(x, y); // 15, 5\n```',
  },
  {
    id: 'js-code-117',
    round: 10,
    roundTitle: 'Round 10 — JavaScript Coding & Problem Solving ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Find even and odd numbers in an array.',
    expectedKeypoints: [
      'Check parity using modulo operator % 2 === 0',
      'Filter into separate arrays using arr.filter()',
      'Single-pass partition using arr.reduce()',
      'Time complexity O(n)',
    ],
    modelAnswer:
      '```javascript\n// Single pass using reduce\nfunction partitionEvenOdd(arr) {\n  return arr.reduce(\n    (acc, num) => {\n      if (num % 2 === 0) acc.evens.push(num);\n      else acc.odds.push(num);\n      return acc;\n    },\n    { evens: [], odds: [] }\n  );\n}\n\nconst numbers = [1, 2, 3, 4, 5, 6, 7, 8];\nconsole.log(partitionEvenOdd(numbers));\n// { evens: [2, 4, 6, 8], odds: [1, 3, 5, 7] }\n```',
  },
  {
    id: 'js-code-118',
    round: 10,
    roundTitle: 'Round 10 — JavaScript Coding & Problem Solving ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Use map(), filter(), and reduce() to solve problems.',
    expectedKeypoints: [
      'Chaining functional array methods for declarative data processing pipelines',
      'Example problem: Calculate total salary of engineers with seniority above threshold',
      'Demonstrates filtering items, transforming properties, and aggregating to a single summary',
      'Immutability: avoids mutating original data',
    ],
    modelAnswer:
      '```javascript\nconst employees = [\n  { id: 1, name: "Alice", role: "Developer", salary: 90000, active: true },\n  { id: 2, name: "Bob", role: "Designer", salary: 65000, active: true },\n  { id: 3, name: "Charlie", role: "Developer", salary: 110000, active: false },\n  { id: 4, name: "Diana", role: "Developer", salary: 95000, active: true },\n];\n\n// Pipeline: Filter active developers -> map 10% bonus -> calculate total budget\nconst totalDevBonusBudget = employees\n  .filter((emp) => emp.active && emp.role === "Developer") // filter\n  .map((dev) => dev.salary * 0.10)                        // map bonus\n  .reduce((sum, bonus) => sum + bonus, 0);                // reduce to total\n\nconsole.log(totalDevBonusBudget); // 9000 + 9500 = 18500\n```',
  },
];
