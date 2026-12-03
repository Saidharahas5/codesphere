import { JavaScriptInterviewQuestion } from './javascriptInterviewQuestions';

export const JS_QUESTIONS_PART_1: JavaScriptInterviewQuestion[] = [
  // ==========================================
  // ROUND 1: HR & Behavioral Questions (5 Questions)
  // ==========================================
  {
    id: 'js-hr-01',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Easy',
    question: 'Tell me about yourself.',
    expectedKeypoints: [
      'Present-Past-Future professional storytelling structure',
      'Educational background and core software engineering focus',
      'Experience building interactive web apps using modern JavaScript / web technologies',
      'Excitement for this engineering opportunity',
    ],
    modelAnswer:
      'I am a software engineer focused on developing responsive, performant web applications with JavaScript, TypeScript, and modern frontend/full-stack ecosystems. Over my academic and project experiences, I have engineered client-side interfaces and backend APIs, mastering asynchronous data flow, state management, and DOM optimization. I focus on writing maintainable, modular clean code and am excited to bring my problem-solving skills and passion for high-quality software engineering to your team.',
  },
  {
    id: 'js-hr-02',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Easy',
    question: 'Why should we hire you?',
    expectedKeypoints: [
      'Strong JavaScript fundamentals (event loop, closures, async programming)',
      'Proven ability to translate business requirements into working software',
      'Fast learner and proactive problem solver with clean code discipline',
      'Commitment to continuous growth and immediate team contribution',
    ],
    modelAnswer:
      'You should hire me because I offer a strong foundation in modern JavaScript, combined with real hands-on experience building practical applications. Beyond writing clean, bug-free code, I understand underlying runtime mechanisms like event loops, closures, and promises, allowing me to debug complex asynchronous behaviors quickly. I am proactive, adapt rapidly to new tools, and take pride in delivering maintainable code on schedule.',
  },
  {
    id: 'js-hr-03',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Easy',
    question: 'What are your strengths and weaknesses?',
    expectedKeypoints: [
      'Strengths: Rapid technical troubleshooting, clean architecture, perseverance in debugging',
      'Weaknesses: Over-optimizing code too early or difficulty stepping away before solving a bug',
      'Concrete active steps taken to improve weakness (timeboxing, modular design)',
    ],
    modelAnswer:
      'My greatest strengths are rapid debugging, structured analytical thinking, and deep curiosity for understanding how libraries work under the hood rather than treating them as black boxes. For a weakness, I historically tended to over-engineer early abstractions. I have learned to practice YAGNI (You Aren\'t Gonna Need It) and timeboxing—delivering the simplest working MVP first, writing tests, and refactoring iteratively based on concrete feedback.',
  },
  {
    id: 'js-hr-04',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Easy',
    question: 'Why do you want to join our company?',
    expectedKeypoints: [
      'Clear knowledge of company product, engineering culture, and domain impact',
      'Alignment of engineering values (scalable systems, high craft)',
      'Mutual growth: contributing technical value while learning from senior peers',
    ],
    modelAnswer:
      'I want to join your company because your team solves real-world challenges with high engineering standards and user-centric architecture. I admire how your product delivers frictionless performance at scale. Joining your engineering team gives me the opportunity to contribute directly to impactful features, collaborate with experienced engineers, and grow within a high-velocity, quality-driven culture.',
  },
  {
    id: 'js-hr-05',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Easy',
    question: 'Where do you see yourself in 5 years?',
    expectedKeypoints: [
      'Technical growth: Senior / Lead engineer mastering full-stack architecture',
      'Mentorship, system design ownership, and driving engineering best practices',
      'Sustained loyalty and compounding domain impact within the company',
    ],
    modelAnswer:
      'In five years, I see myself as a Senior Software Engineer recognized as a technical subject matter expert and trusted owner of key system modules. I aim to design resilient full-stack systems, guide architectural decisions, mentor junior engineers, and bridge engineering goals with business objectives to create meaningful product impact.',
  },

  // ==========================================
  // ROUND 2: JavaScript Basics & Data Types (16 Questions)
  // ==========================================
  {
    id: 'js-tech-06',
    round: 2,
    roundTitle: 'Round 2 — JavaScript Basics & Data Types ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is JavaScript?',
    expectedKeypoints: [
      'High-level, interpreted (or JIT-compiled), multi-paradigm programming language',
      'Single-threaded, non-blocking asynchronous concurrency model via event loop',
      'Standardized by ECMA International (ECMAScript specification)',
      'Powers interactive web pages and server-side runtimes (Node.js, Deno, Bun)',
    ],
    modelAnswer:
      'JavaScript is a lightweight, high-level, interpreted or Just-In-Time (JIT) compiled, single-threaded programming language with first-class functions. It is best known as the scripting language for web pages, but is also widely used in non-browser environments like Node.js, Deno, and Apache CouchDB. It adheres to the ECMAScript specification and supports object-oriented, imperative, and functional programming paradigms.',
  },
  {
    id: 'js-tech-07',
    round: 2,
    roundTitle: 'Round 2 — JavaScript Basics & Data Types ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What are the features of JavaScript?',
    expectedKeypoints: [
      'Lightweight and cross-platform',
      'Dynamic typing and prototype-based object model',
      'First-class functions (can be passed as arguments, returned, assigned)',
      'Event-driven, non-blocking I/O with Event Loop',
      'Rich ecosystem (npm) and universal browser runtime support',
    ],
    modelAnswer:
      'Key features of JavaScript include:\n1. Dynamic Typing: Variables do not have strict compile-time types.\n2. First-Class Functions: Functions can be assigned to variables, passed into other functions, and returned from functions.\n3. Prototype-based OOP: Inheritance is achieved through prototype chains rather than classical classes.\n4. Asynchronous & Event-Driven: Non-blocking event loop handles I/O seamlessly without multi-threaded locks.\n5. Universal Runtime: Runs natively across every major web browser, server backends, mobile apps (React Native), and desktop apps (Electron).',
  },
  {
    id: 'js-tech-08',
    round: 2,
    roundTitle: 'Round 2 — JavaScript Basics & Data Types ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is the difference between JavaScript and Java?',
    expectedKeypoints: [
      'Java: Statically typed, compiled to bytecode (.class), runs on JVM, class-based OOP',
      'JavaScript: Dynamically typed, JIT interpreted, runs in browser/Node.js, prototype-based OOP',
      'Memory management and concurrency models (Java threads vs JS event loop)',
      'Historical naming: Named JavaScript for marketing by Netscape, completely distinct languages',
    ],
    modelAnswer:
      'Despite the similar name, Java and JavaScript are fundamentally different languages:\n- Typing: Java is statically typed (type checked at compile time); JavaScript is dynamically typed (types determined at runtime).\n- Execution: Java is compiled into bytecode executed by the JVM; JavaScript is interpreted/JIT compiled by JavaScript engines (V8, SpiderMonkey, JavaScriptCore).\n- Concurrency: Java utilizes multi-threading; JavaScript uses a single-threaded event loop with asynchronous callbacks/microtasks.\n- OOP Model: Java uses classical class-based inheritance; JavaScript uses prototypal inheritance.',
  },
  {
    id: 'js-tech-09',
    round: 2,
    roundTitle: 'Round 2 — JavaScript Basics & Data Types ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Where is JavaScript used?',
    expectedKeypoints: [
      'Client-side web development (DOM manipulation, SPAs, animations)',
      'Server-side development (Node.js, Express, NestJS, Next.js)',
      'Mobile app development (React Native, Ionic)',
      'Desktop software (Electron, Tauri)',
      'IoT, cloud serverless functions (AWS Lambda, Cloudflare Workers), and game dev',
    ],
    modelAnswer:
      'JavaScript is ubiquitous across modern computing:\n1. Frontend Web Development: Powers client-side user interfaces, interactivity, and frameworks like React, Vue, and Angular.\n2. Backend Services: Powers scalable HTTP servers and microservices via Node.js, Deno, and Bun.\n3. Mobile Applications: Cross-platform native apps via React Native and NativeScript.\n4. Desktop Applications: Slack, VS Code, Discord are built on Electron.\n5. Cloud & Edge Computing: Powers serverless edge computing (Cloudflare Workers, Vercel Edge Functions, AWS Lambda).',
  },
  {
    id: 'js-tech-10',
    round: 2,
    roundTitle: 'Round 2 — JavaScript Basics & Data Types ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'How do you include JavaScript in HTML?',
    expectedKeypoints: [
      'Inline scripts using the <script> tag in <head> or <body>',
      'External script files via <script src="app.js"></script>',
      'Script loading attributes: async and defer',
      'Inline HTML event handler attributes (e.g. onclick="handleClick()") - legacy practice',
    ],
    modelAnswer:
      'JavaScript can be included in HTML through three main ways:\n1. External file: `<script src="app.js"></script>` (best practice for caching and maintainability).\n2. Inline script tag: `<script> console.log("Hello"); </script>` placed inside the `<head>` or before `</body>`.\n3. Modern attributes:\n   - `defer`: Downloads script in parallel, executes strictly after HTML parsing completes in order.\n   - `async`: Downloads script in parallel, executes immediately when ready (pausing HTML parsing).',
  },
  {
    id: 'js-tech-11',
    round: 2,
    roundTitle: 'Round 2 — JavaScript Basics & Data Types ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What are variables in JavaScript?',
    expectedKeypoints: [
      'Named containers/storage locations for holding data values',
      'Declared using var, let, or const keywords',
      'Variables hold values or references depending on the data type',
      'Dynamic nature allows reassigning values to different types (unless const)',
    ],
    modelAnswer:
      'Variables in JavaScript are symbolic named containers used to store data in memory for later access and manipulation. A variable holds either a primitive value directly or a memory reference to an object. In modern JavaScript, variables are declared using `let` (mutable), `const` (immutable binding), or the legacy `var` keyword.',
  },
  {
    id: 'js-tech-12',
    round: 2,
    roundTitle: 'Round 2 — JavaScript Basics & Data Types ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is the difference between var, let, and const?',
    expectedKeypoints: [
      'Scope: var is function-scoped; let and const are block-scoped ({})',
      'Hoisting: var is hoisted and initialized with undefined; let & const are hoisted into Temporal Dead Zone (TDZ)',
      'Re-declaration: var can be re-declared in the same scope; let & const cannot',
      'Reassignment: var & let can be reassigned; const cannot be reassigned (though object properties can mutate)',
    ],
    modelAnswer:
      'The differences are:\n- `var`: Function-scoped, can be re-declared and reassigned, hoisted with initial value `undefined`, and creates properties on the global `window` object in browsers.\n- `let`: Block-scoped (bounded by `{}`), cannot be re-declared in the same scope, can be reassigned, hoisted into the Temporal Dead Zone (TDZ).\n- `const`: Block-scoped, cannot be re-declared or reassigned, must be initialized at declaration time, also subject to the TDZ. Note: for objects declared with `const`, properties can be mutated, but the reference itself cannot be changed.',
  },
  {
    id: 'js-tech-13',
    round: 2,
    roundTitle: 'Round 2 — JavaScript Basics & Data Types ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What are data types in JavaScript?',
    expectedKeypoints: [
      '7 Primitive types: string, number, bigint, boolean, undefined, symbol, null',
      '1 Non-Primitive (Reference) type: Object (includes Array, Function, Date, RegExp, Map, Set)',
      'Primitives are immutable and compared by value; Objects are mutable and compared by memory reference',
      'typeof operator behavior (e.g. typeof null === "object")',
    ],
    modelAnswer:
      'JavaScript has 8 total data types:\n1. 7 Primitive Types: `string`, `number`, `bigint`, `boolean`, `undefined`, `symbol`, and `null`.\n2. Non-Primitive (Reference) Type: `object` (functions, arrays, dates, and plain objects all inherit from `Object`).\nPrimitives are stored directly on the stack and compared by value, whereas non-primitives are stored on the heap and accessed via reference.',
  },
  {
    id: 'js-tech-14',
    round: 2,
    roundTitle: 'Round 2 — JavaScript Basics & Data Types ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is dynamic typing?',
    expectedKeypoints: [
      'Type checking occurs at runtime rather than compile-time',
      'Variables are not bound to a specific data type; values have types, not variables',
      'Same variable can hold a number, then later hold a string or object',
      'Provides agility but requires defensive coding or TypeScript to prevent runtime errors',
    ],
    modelAnswer:
      'Dynamic typing means that variable types are resolved at runtime rather than at compile time. In JavaScript, variables do not have static type annotations; instead, the values assigned to them have types. Consequently, a variable can be initialized with a number and later reassigned to a string or object:\n```javascript\nlet x = 42;        // typeof x === "number"\nx = "hello";       // typeof x === "string"\n```',
  },
  {
    id: 'js-tech-15',
    round: 2,
    roundTitle: 'Round 2 — JavaScript Basics & Data Types ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is the difference between primitive and non-primitive data types?',
    expectedKeypoints: [
      'Storage: Primitives stored directly in stack memory; Non-primitives stored in heap with stack pointer',
      'Mutability: Primitives are immutable; Non-primitives are mutable',
      'Comparison: Primitives compared by value (===); Non-primitives compared by reference identity',
      'Pass by value vs pass by sharing/reference in function arguments',
    ],
    modelAnswer:
      '1. Mutability: Primitives cannot be altered once created (strings, numbers). Non-primitives (objects, arrays) can have their properties/elements mutated.\n2. Memory: Primitives have fixed size and are stored directly on the call stack. Non-primitives have variable size and are allocated on the memory heap.\n3. Comparison: Two distinct primitives with the same value are strictly equal (`"cat" === "cat"` is true). Two distinct objects with identical properties are NOT equal (`{a: 1} === {a: 1}` is false) because they reference distinct heap addresses.',
  },
  {
    id: 'js-tech-16',
    round: 2,
    roundTitle: 'Round 2 — JavaScript Basics & Data Types ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is undefined?',
    expectedKeypoints: [
      'Primitive value automatically assigned to declared variables that have not been initialized',
      'Default return value of functions that do not explicitly return anything',
      'Value of non-existent object properties or array indices',
      'typeof undefined is "undefined"',
    ],
    modelAnswer:
      '`undefined` is a primitive value in JavaScript that indicates the total absence of an assigned value. JavaScript automatically assigns `undefined` when:\n- A variable is declared without initialization (`let a;`).\n- A function finishes without an explicit `return` statement.\n- You access a non-existent property on an object (`obj.foo`).\n- A function argument is omitted during invocation.',
  },
  {
    id: 'js-tech-17',
    round: 2,
    roundTitle: 'Round 2 — JavaScript Basics & Data Types ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is null?',
    expectedKeypoints: [
      'Primitive value representing intentional absence of any object value',
      'Assigned programmatically by developers to indicate an empty or cleared reference',
      'Historical bug: typeof null === "object" due to binary type tag 000 in first JS engine',
      'Evaluates to false in boolean contexts, and coerces to 0 in numeric operations',
    ],
    modelAnswer:
      '`null` is a primitive value that represents the intentional absence of any object value. Developers explicitly assign `null` to indicate "nothing", "empty", or "value unknown". While `null` is a primitive, `typeof null` returns `"object"` due to a legacy bug in the original 1995 JavaScript implementation where the type tag for objects was 000, which matched the NULL pointer representation.',
  },
  {
    id: 'js-tech-18',
    round: 2,
    roundTitle: 'Round 2 — JavaScript Basics & Data Types ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Difference between null and undefined.',
    expectedKeypoints: [
      'undefined: Default uninitialized state assigned automatically by JavaScript engine',
      'null: Intentional absence explicitly set by the programmer',
      'typeof check: typeof undefined === "undefined"; typeof null === "object"',
      'Loose vs strict equality: null == undefined is true; null === undefined is false',
      'Numeric coercion: Number(null) is 0; Number(undefined) is NaN',
    ],
    modelAnswer:
      '- Nature: `undefined` means a variable has been declared but not defined yet (system default). `null` means an empty, non-existent value assigned intentionally by code.\n- Types: `typeof undefined === "undefined"` vs `typeof null === "object"`.\n- Equality: `null == undefined` evaluates to `true` (loose equality treats them as empty), but `null === undefined` is `false` (strict equality checks type).\n- Arithmetic coercion: `Number(null)` evaluates to `0`, whereas `Number(undefined)` evaluates to `NaN`.',
  },
  {
    id: 'js-tech-19',
    round: 2,
    roundTitle: 'Round 2 — JavaScript Basics & Data Types ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is NaN?',
    expectedKeypoints: [
      '"Not-a-Number", but its data type is actually "number" (typeof NaN === "number")',
      'Results from invalid mathematical calculations (e.g. 0 / 0, Math.sqrt(-1), "abc" * 2)',
      'NaN is unique because it is not equal to anything, including itself (NaN === NaN is false)',
      'Checking: Number.isNaN(x) (strict, best practice) vs isNaN(x) (coerces to number first)',
    ],
    modelAnswer:
      '`NaN` stands for "Not-a-Number", representing a computational failure of an operation whose result cannot be represented as a valid number. Despite its name, `typeof NaN` is `"number"`. Crucially, `NaN` is the only value in JavaScript that does not equal itself (`NaN === NaN` is `false`). To reliably test for it, use `Number.isNaN(val)` rather than global `isNaN(val)` (which coerces values first, falsely reporting `isNaN("hello")` as true).',
  },
  {
    id: 'js-tech-20',
    round: 2,
    roundTitle: 'Round 2 — JavaScript Basics & Data Types ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is type conversion?',
    expectedKeypoints: [
      'Explicit conversion (type casting) performed deliberately by the developer',
      'Using built-in wrapper functions: Number(), String(), Boolean()',
      'Parsing methods: parseInt(), parseFloat()',
      'Predictable, intentional, and readable compared to implicit coercion',
    ],
    modelAnswer:
      'Type conversion (also known as explicit type casting) occurs when a developer deliberately transforms a value from one data type to another using explicit code. Examples include:\n- `String(123)` or `(123).toString()` -> `"123"`\n- `Number("42")` or `parseInt("42px", 10)` -> `42`\n- `Boolean(0)` -> `false`\nIt is predictable and avoids unexpected coercion bugs.',
  },
  {
    id: 'js-tech-21',
    round: 2,
    roundTitle: 'Round 2 — JavaScript Basics & Data Types ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is type coercion?',
    expectedKeypoints: [
      'Implicit conversion automatically performed by JavaScript during operations',
      '+ operator with string triggers string concatenation ("5" + 2 === "52")',
      '-, *, / operators trigger numeric coercion ("5" - 2 === 3)',
      'Truthy/Falsy coercion in if conditions and logical operators',
    ],
    modelAnswer:
      'Type coercion is the automatic or implicit conversion of values from one data type to another performed by the JavaScript engine behind the scenes during operations. For example:\n- `\"5\" + 3` results in `\"53\"` (number coerced to string due to binary `+`)\n- `\"5\" - 3` results in `2` (string coerced to number because `-` is strictly mathematical)\n- `if (1)` treats 1 as truthy boolean `true`\nUnderstanding coercion rules is critical to avoiding subtle bugs.',
  },

  // ==========================================
  // ROUND 3: Operators & Conditions (8 Questions)
  // ==========================================
  {
    id: 'js-tech-22',
    round: 3,
    roundTitle: 'Round 3 — Operators & Conditions ⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Difference between == and ===.',
    expectedKeypoints: [
      '== is loose (abstract) equality: performs type coercion before comparison',
      '=== is strict equality: checks both value and data type without coercion',
      'Examples: 5 == "5" is true; 5 === "5" is false',
      'Always prefer === in modern codebases for predictable behavior',
    ],
    modelAnswer:
      '- `==` (Loose Equality): Compares two values for equality after converting both values to a common type via coercion. E.g., `5 == "5"` is `true`, `0 == false` is `true`, and `null == undefined` is `true`.\n- `===` (Strict Equality): Compares both value and type without performing type coercion. If types differ, it immediately returns `false`. E.g., `5 === "5"` is `false`. Modern engineering standards strictly mandate `===` to prevent subtle bugs.',
  },
  {
    id: 'js-tech-23',
    round: 3,
    roundTitle: 'Round 3 — Operators & Conditions ⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Difference between != and !==.',
    expectedKeypoints: [
      '!= is loose inequality with type coercion',
      '!== is strict inequality comparing both value and data type',
      'Examples: 5 != "5" is false (coerced to equal); 5 !== "5" is true (types differ)',
      'Prefer !== in modern codebases',
    ],
    modelAnswer:
      '- `!=` (Loose Inequality): Returns `true` if operands are not equal after applying implicit type coercion. E.g., `5 != "5"` evaluates to `false` because both coerce to the same numeric value.\n- `!==` (Strict Inequality): Returns `true` if operands have different values OR different types without coercion. E.g., `5 !== "5"` evaluates to `true` because number !== string. Always use `!==` in production code.',
  },
  {
    id: 'js-tech-24',
    round: 3,
    roundTitle: 'Round 3 — Operators & Conditions ⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What are logical operators?',
    expectedKeypoints: [
      '&& (Logical AND), || (Logical OR), ! (Logical NOT)',
      'Short-circuit evaluation behavior of && and ||',
      'Return value: In JavaScript, && and || return the actual operand value, not just a boolean',
      'Truthy and Falsy concept in logical decisions',
    ],
    modelAnswer:
      'JavaScript provides three primary logical operators:\n1. `&&` (Logical AND): Evaluates expressions left-to-right. Returns the first falsy value encountered, or the last value if all are truthy (`"a" && "b"` returns `"b"`).\n2. `||` (Logical OR): Returns the first truthy value encountered, or the last value if all are falsy (`"" || "default"` returns `"default"`).\n3. `!` (Logical NOT): Inverts boolean truthiness (`!true` is `false`, `!0` is `true`).\nThey utilize short-circuit evaluation, skipping evaluation of the right operand when the outcome is already determined.',
  },
  {
    id: 'js-tech-25',
    round: 3,
    roundTitle: 'Round 3 — Operators & Conditions ⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is the ternary operator?',
    expectedKeypoints: [
      'Only JavaScript operator taking three operands: condition ? exprIfTrue : exprIfFalse',
      'Concise inline expression alternative to an if-else statement',
      'Returns a value directly, allowing assignment to a variable or inline JSX rendering',
      'Best kept simple; nested ternaries reduce readability and should be avoided',
    ],
    modelAnswer:
      'The ternary operator is a concise conditional expression taking three operands: `condition ? exprIfTrue : exprIfFalse`. Unlike an `if-else` statement (which is a control flow statement), the ternary operator is an expression that yields a value. For example:\n```javascript\nconst status = score >= 50 ? "Pass" : "Fail";\n```\nIt is heavily used in React for conditional rendering, though nesting multiple ternaries is discouraged.',
  },
  {
    id: 'js-tech-26',
    round: 3,
    roundTitle: 'Round 3 — Operators & Conditions ⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is the spread operator?',
    expectedKeypoints: [
      'Syntax: ...iterable (three consecutive dots)',
      'Expands an array or iterable into individual elements, or copies object properties',
      'Used for shallow copying arrays/objects: [...arr], {...obj}',
      'Used for merging collections: [...arr1, ...arr2], {...obj1, ...obj2}',
      'Passing array elements as function arguments: Math.max(...nums)',
    ],
    modelAnswer:
      'The spread operator (`...`) unpacks elements of an iterable (like an array or string) or copies enumerable properties of an object into a new container. Key use cases:\n- Merging arrays: `const combined = [...arr1, ...arr2];`\n- Shallow copying: `const copy = [...items]; const clone = { ...user };`\n- Passing arguments: `Math.max(...[10, 20, 5]); // 20`\nNote that spread only performs a shallow copy—nested objects/arrays remain shared by reference.',
  },
  {
    id: 'js-tech-27',
    round: 3,
    roundTitle: 'Round 3 — Operators & Conditions ⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is the rest operator?',
    expectedKeypoints: [
      'Syntax: ...identifier in function parameters or destructuring patterns',
      'Collects multiple elements or remaining properties into a single array or object',
      'Must be the last element in parameter list: function(a, b, ...rest)',
      'Replaces the legacy, non-array arguments object in functions',
    ],
    modelAnswer:
      'The rest operator uses the exact same syntax (`...`) as spread, but performs the inverse operation: it condenses multiple elements into a single array or object.\n- In function parameters: collects remaining arguments into a real array:\n```javascript\nfunction sum(first, ...others) {\n  return first + others.reduce((a, b) => a + b, 0);\n}\n```\n- In destructuring: `const [head, ...tail] = [1, 2, 3]; // tail is [2, 3]`.\nThe rest parameter must always be the final parameter in the signature.',
  },
  {
    id: 'js-tech-28',
    round: 3,
    roundTitle: 'Round 3 — Operators & Conditions ⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is optional chaining (?.)?',
    expectedKeypoints: [
      'Enables safe reading of nested properties without throwing TypeError: Cannot read property of undefined',
      'Short-circuits to undefined if reference before ?. is null or undefined',
      'Works with properties (user?.address?.city), methods (obj.getData?.()), and array index (arr?.[0])',
      'Introduced in ES2020 (ECMAScript 2020)',
    ],
    modelAnswer:
      'Optional chaining (`?.`) allows developers to safely access deep object properties, array indices, or call methods without having to explicitly check each intermediate reference for `null` or `undefined`. If any property before the `?.` evaluates to `null` or `undefined`, the expression short-circuits and immediately returns `undefined` instead of throwing an unhandled `TypeError`:\n```javascript\nconst city = user?.address?.city;\nconst first = list?.[0];\nconst res = obj.fetchData?.();\n```',
  },
  {
    id: 'js-tech-29',
    round: 3,
    roundTitle: 'Round 3 — Operators & Conditions ⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is the nullish coalescing operator (??)?',
    expectedKeypoints: [
      'Syntax: a ?? b',
      'Returns the right-hand operand only if the left-hand operand is null or undefined (nullish)',
      'Difference from ||: || considers false, 0, "", NaN as falsy and falls back',
      'Crucial for preserving valid zero (0), empty string (""), or boolean false values',
    ],
    modelAnswer:
      'The nullish coalescing operator (`??`) is a logical operator that returns its right-hand side operand when its left-hand side operand is strictly `null` or `undefined`. Unlike the logical OR (`||`) operator, `??` does not fall back on other falsy values such as `0`, `\"\"`, `false`, or `NaN`:\n```javascript\nconst count = 0 || 10;   // 10 (because 0 is falsy)\nconst count2 = 0 ?? 10;  // 0 (because 0 is defined and not nullish)\n```',
  },
];
