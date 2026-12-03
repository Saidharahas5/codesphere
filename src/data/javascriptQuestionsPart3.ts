import { JavaScriptInterviewQuestion } from './javascriptInterviewQuestions';

export const JS_QUESTIONS_PART_3: JavaScriptInterviewQuestion[] = [
  // ==========================================
  // ROUND 7: DOM & Event Handling (10 Questions)
  // ==========================================
  {
    id: 'js-dom-65',
    round: 7,
    roundTitle: 'Round 7 — DOM & Event Handling ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is the DOM?',
    expectedKeypoints: [
      'Document Object Model: tree-like programming interface for HTML and XML documents',
      'Nodes represent documents, elements, attributes, text, and comments',
      'Allows languages like JavaScript to programmatically read, traverse, and modify HTML structure, styling, and content',
      'Live representation rendered in the browser window',
    ],
    modelAnswer:
      'The Document Object Model (DOM) is an application programming interface (API) for HTML and XML documents. It represents the web page as an inverted hierarchical tree of nodes and objects. Through the DOM, JavaScript can dynamically query elements, manipulate structure, update text content and attributes, modify CSS styling, and attach event listeners to handle user interactions.',
  },
  {
    id: 'js-dom-66',
    round: 7,
    roundTitle: 'Round 7 — DOM & Event Handling ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'How do you select elements in the DOM?',
    expectedKeypoints: [
      'Modern selectors: document.querySelector() and document.querySelectorAll()',
      'Legacy selectors: document.getElementById(), getElementsByClassName(), getElementsByTagName()',
      'Difference between NodeList (static for querySelectorAll) and HTMLCollection (live)',
    ],
    modelAnswer:
      'Elements can be selected using:\n1. Modern CSS Selectors:\n   - `document.querySelector(".btn-submit")`: Returns the first matching Element or `null`.\n   - `document.querySelectorAll("div.card")`: Returns a static `NodeList` of all matching elements.\n2. Traditional Methods:\n   - `document.getElementById("nav")`: Fast lookup by unique ID.\n   - `document.getElementsByClassName("active")`: Returns a live `HTMLCollection`.\n   - `document.getElementsByTagName("p")`: Returns a live `HTMLCollection`.',
  },
  {
    id: 'js-dom-67',
    round: 7,
    roundTitle: 'Round 7 — DOM & Event Handling ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Difference between getElementById and querySelector.',
    expectedKeypoints: [
      'Syntax: getElementById takes ID string without #; querySelector takes full CSS selector (#id, .class, [attr])',
      'Performance: getElementById is slightly faster because it uses direct ID hash table lookup',
      'Versatility: querySelector supports compound selectors, pseudo-classes, descendant paths',
      'Return: Both return a single element or null',
    ],
    modelAnswer:
      '- `document.getElementById("btn")`: Strictly searches by element ID (does not take `#`). It is extremely fast because browser engines optimize ID lookups with direct internal hash maps.\n- `document.querySelector("#btn")`: Accepts any arbitrary valid CSS selector (classes, IDs, attributes, descendant combinators like `div.container > ul li:first-child`). It offers far greater versatility at a minuscule performance tradeoff.',
  },
  {
    id: 'js-dom-68',
    round: 7,
    roundTitle: 'Round 7 — DOM & Event Handling ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is event listener?',
    expectedKeypoints: [
      'Function or object that waits for and handles an event on a DOM node',
      'Triggered when specified event occurs (click, mouseenter, keydown, submit, scroll)',
      'Receives an Event object containing details (target, type, key, clientX, etc.)',
      'Enables reactive, asynchronous UI programming in browsers',
    ],
    modelAnswer:
      'An event listener is a procedure or callback function that monitors a target DOM node and triggers execution when a specific user or browser event occurs (e.g., `click`, `keydown`, `scroll`, `input`, or `submit`). When invoked, it automatically receives an `Event` object containing metadata about the interaction, such as `event.target`, coordinates, timestamp, and pressed keys.',
  },
  {
    id: 'js-dom-69',
    round: 7,
    roundTitle: 'Round 7 — DOM & Event Handling ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is addEventListener()?',
    expectedKeypoints: [
      'Standard method for registering event handlers on DOM EventTarget',
      'Syntax: target.addEventListener(event, callback, optionsOrCapture)',
      'Supports attaching multiple independent listeners to the same event on a single element',
      'Pairs with removeEventListener(event, callback) for cleanup to prevent memory leaks',
    ],
    modelAnswer:
      '`addEventListener()` is the standard modern DOM method used to attach an event handler to an element:\n```javascript\nbutton.addEventListener("click", handleClick, { once: false, capture: false });\n```\nAdvantages over old `button.onclick = fn` properties:\n1. Allows attaching multiple independent listeners for the same event without overwriting existing ones.\n2. Provides configuration options (`capture`, `once`, `passive`).\n3. Can be cleanly deregistered via `removeEventListener()`.',
  },
  {
    id: 'js-dom-70',
    round: 7,
    roundTitle: 'Round 7 — DOM & Event Handling ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is event bubbling?',
    expectedKeypoints: [
      'Event propagation phase where event triggers on target element and then bubbles up through its ancestors',
      'Travels up the DOM hierarchy from target -> parent -> document -> window',
      'Default behavior for almost all standard DOM events',
      'Can be stopped using event.stopPropagation()',
    ],
    modelAnswer:
      'Event bubbling is the phase in the DOM event propagation model where an event, after triggering on the deepest target element (e.g., a button inside a card), bubbles upwards through all parent ancestor elements in order (card -> section -> body -> html -> document -> window). It allows ancestor elements to catch events triggered by their descendants.',
  },
  {
    id: 'js-dom-71',
    round: 7,
    roundTitle: 'Round 7 — DOM & Event Handling ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is event capturing?',
    expectedKeypoints: [
      'First phase of DOM event flow (also known as trickling)',
      'Event travels down from window -> document -> body -> parent -> target element before reaching target',
      'Enabled by passing { capture: true } or true as third parameter in addEventListener',
      'Precedes the bubbling phase in the W3C event standard',
    ],
    modelAnswer:
      'Event capturing (also called event trickling) is the first phase in DOM event propagation. Before the event reaches the target element, it starts at the topmost ancestor (`window`) and propagates downward through the DOM hierarchy toward the target element. You can intercept events during this phase by passing `{ capture: true }` to `addEventListener`. After capturing reaches the target, the bubbling phase begins in reverse.',
  },
  {
    id: 'js-dom-72',
    round: 7,
    roundTitle: 'Round 7 — DOM & Event Handling ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Hard',
    question: 'What is event delegation?',
    expectedKeypoints: [
      'Pattern where a single event listener is attached to a parent element rather than many child elements',
      'Leverages event bubbling: child clicks bubble up to the parent',
      'Uses event.target or event.target.closest() to identify which child triggered the action',
      'Benefits: Huge memory savings, automatically works for dynamically added children without re-attaching listeners',
    ],
    modelAnswer:
      'Event delegation is an architectural pattern where, instead of attaching individual event listeners to multiple child elements (e.g. 100 `<li>` items in a list), you attach a single listener to their common parent container. Because events bubble up, the parent intercepts clicks from any child:\n```javascript\nlist.addEventListener("click", (e) => {\n  const item = e.target.closest(".list-item");\n  if (item) {\n    handleItemClick(item.dataset.id);\n  }\n});\n```\nBenefits: dramatically lower memory consumption and seamless handling of dynamically added elements.',
  },
  {
    id: 'js-dom-73',
    round: 7,
    roundTitle: 'Round 7 — DOM & Event Handling ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is event.preventDefault()?',
    expectedKeypoints: [
      'Cancels the browser\'s default native action associated with the event',
      'Does not prevent event propagation (bubbling still continues)',
      'Common use cases: preventing form page refresh on submit, stopping link navigation <a>, blocking keyboard shortcuts',
      'Only works if event.cancelable is true',
    ],
    modelAnswer:
      '`event.preventDefault()` cancels the browser\'s default built-in behavior associated with an event, provided the event is cancelable. Common examples include:\n- Preventing a `<form>` from performing a full page reload upon submission (`e.preventDefault()`).\n- Preventing an `<a>` tag from navigating to its `href` link.\n- Preventing key presses in custom text inputs.\nNote: `preventDefault()` does NOT halt event bubbling—the event will still propagate up the DOM tree.',
  },
  {
    id: 'js-dom-74',
    round: 7,
    roundTitle: 'Round 7 — DOM & Event Handling ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is event.stopPropagation()?',
    expectedKeypoints: [
      'Halts the propagation of an event further through capturing and bubbling phases',
      'Ancestors will not receive the event',
      'Contrast with event.stopImmediatePropagation() which also halts other listeners on the same element',
      'Does not stop default browser action (contrast with preventDefault)',
    ],
    modelAnswer:
      '`event.stopPropagation()` stops the event from propagating further up or down the DOM hierarchy. Once called, parent ancestor elements will not receive the bubbling event. It prevents unexpected ancestor triggers (e.g., clicking a button inside a modal card without triggering the modal background click).\nNote: To also prevent other listeners registered on the *same* element from running, use `event.stopImmediatePropagation()`.',
  },

  // ==========================================
  // ROUND 8: Asynchronous JavaScript & Event Loop (13 Questions)
  // ==========================================
  {
    id: 'js-async-75',
    round: 8,
    roundTitle: 'Round 8 — Asynchronous JavaScript & Event Loop ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Is JavaScript synchronous or asynchronous?',
    expectedKeypoints: [
      'JavaScript engine itself is single-threaded and synchronous (one call stack, one statement at a time)',
      'Asynchronous behavior is achieved via browser / runtime APIs (Web APIs, Node.js libuv)',
      'Non-blocking concurrency handled by Event Loop, Task Queue, and Microtask Queue',
    ],
    modelAnswer:
      'JavaScript as a language runtime is strictly single-threaded and synchronous: it has a single call stack and executes one command at a time in top-to-bottom order. However, asynchronous operations (network requests, timers, file reads) are made non-blocking by offloading them to browser Web APIs or Node.js C++ runtime bindings (libuv). When async operations finish, their callbacks are pushed onto queues and coordinated by the Event Loop.',
  },
  {
    id: 'js-async-76',
    round: 8,
    roundTitle: 'Round 8 — Asynchronous JavaScript & Event Loop ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Hard',
    question: 'What is the event loop?',
    expectedKeypoints: [
      'Continuous runtime mechanism coordinating Call Stack, Microtask Queue, and Callback (Macrotask) Queue',
      'Monitors if Call Stack is empty; if empty, it dequeues tasks and pushes them to Call Stack for execution',
      'Prioritizes Microtasks (Promise handlers, queueMicrotask) before Macrotasks (setTimeout, setInterval, I/O)',
      'Ensures JavaScript remains responsive without multi-threaded deadlocks',
    ],
    modelAnswer:
      'The Event Loop is the scheduling mechanism that enables JavaScript\'s non-blocking concurrency model. It continuously checks whether the Call Stack is empty:\n1. If the Call Stack is executing code, the loop waits.\n2. Once the Call Stack is completely clear, the Event Loop first drains ALL jobs in the Microtask Queue (e.g., Promise callbacks, `queueMicrotask`).\n3. Then, it picks the oldest task from the Macrotask/Task Queue (e.g., `setTimeout`, `setInterval`, I/O), pushes it to the Call Stack to execute, and repeats the cycle.',
  },
  {
    id: 'js-async-77',
    round: 8,
    roundTitle: 'Round 8 — Asynchronous JavaScript & Event Loop ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is call stack?',
    expectedKeypoints: [
      'LIFO (Last-In, First-Out) data structure that tracks active execution contexts',
      'When a function is called, its stack frame is pushed; when it returns, it is popped',
      'Single call stack in JavaScript engine (single-threaded execution)',
      'Exceeding maximum stack size causes "Maximum call stack size exceeded" (Stack Overflow)',
    ],
    modelAnswer:
      'The Call Stack is a Last-In, First-Out (LIFO) data structure used by the JavaScript engine to record where in the program execution is currently taking place. When a function is invoked, an execution frame is pushed onto the top of the stack. When the function returns, its frame is popped off. If recursive calls occur without a base terminating condition, the stack fills up, throwing a `RangeError: Maximum call stack size exceeded`.',
  },
  {
    id: 'js-async-78',
    round: 8,
    roundTitle: 'Round 8 — Asynchronous JavaScript & Event Loop ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Hard',
    question: 'What is task queue / microtask queue?',
    expectedKeypoints: [
      'Microtask Queue: Holds high-priority jobs (.then(), .catch(), .finally(), queueMicrotask(), process.nextTick)',
      'Task (Macrotask) Queue: Holds standard asynchronous jobs (setTimeout, setInterval, setImmediate, DOM events, I/O)',
      'Execution order: All pending microtasks execute immediately after the current stack empties, BEFORE any macrotask',
      'Microtasks starvation risk if microtasks continuously enqueue more microtasks',
    ],
    modelAnswer:
      'Both are queues used by the Event Loop to store pending callbacks, but with different priority:\n- Microtask Queue: Stores high-priority callbacks like `Promise.then()`, `catch()`, `finally()`, and `queueMicrotask()`. The engine drains the ENTIRE microtask queue before moving to the next macrotask or rendering.\n- Task (Macrotask) Queue: Stores scheduled tasks like `setTimeout`, `setInterval`, network I/O, and UI events. The event loop processes only ONE macrotask per tick, then re-checks the microtask queue and UI render pipeline.',
  },
  {
    id: 'js-async-79',
    round: 8,
    roundTitle: 'Round 8 — Asynchronous JavaScript & Event Loop ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is setTimeout()?',
    expectedKeypoints: [
      'Schedules a callback to be executed once after a minimum delay in milliseconds',
      'Syntax: const timerId = setTimeout(callback, delay, ...args)',
      'Returns a timer ID that can be cancelled via clearTimeout(timerId)',
      'Delay is a minimum guaranteed delay, not an exact execution time, due to call stack blocking',
    ],
    modelAnswer:
      '`setTimeout()` is a host environment timer function that schedules a callback function to run after a minimum delay specified in milliseconds:\n```javascript\nconst timerId = setTimeout(() => {\n  console.log("Executed after 2 seconds");\n}, 2000);\n```\nTo cancel a pending timer before it runs, call `clearTimeout(timerId)`. Note that the specified delay represents the *minimum* time before the callback is placed in the task queue—it will not execute until the call stack is free.',
  },
  {
    id: 'js-async-80',
    round: 8,
    roundTitle: 'Round 8 — Asynchronous JavaScript & Event Loop ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is setInterval()?',
    expectedKeypoints: [
      'Repeatedly invokes a callback at specified millisecond intervals',
      'Syntax: const intervalId = setInterval(callback, delay, ...args)',
      'Cancelled using clearInterval(intervalId)',
      'Risk of stacking/overlapping if callback execution duration exceeds the delay (recursive setTimeout is safer for heavy tasks)',
    ],
    modelAnswer:
      '`setInterval()` repeatedly executes a given callback function at fixed millisecond intervals until cancelled:\n```javascript\nconst intervalId = setInterval(() => {\n  console.log("Tick every 1 second");\n}, 1000);\n```\nTo stop the interval, call `clearInterval(intervalId)`. If an interval callback takes longer to run than the delay period, executions can pile up; for heavy asynchronous operations, recursive `setTimeout()` is often preferred.',
  },
  {
    id: 'js-async-81',
    round: 8,
    roundTitle: 'Round 8 — Asynchronous JavaScript & Event Loop ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is a Promise?',
    expectedKeypoints: [
      'An object representing the eventual completion (or failure) of an asynchronous operation and its resulting value',
      'Escapes callback hell through chainable .then(), .catch(), and .finally() methods',
      'Constructed with new Promise((resolve, reject) => { ... })',
      'Immutable once settled (cannot change state once resolved or rejected)',
    ],
    modelAnswer:
      'A Promise is a JavaScript object that acts as a proxy/placeholder for a value that is not necessarily known when the promise is created. It represents the eventual completion or failure of an asynchronous operation. Promises provide chainable methods (`.then()` for success, `.catch()` for errors, and `.finally()` for cleanup) and guarantee that callbacks are never called before completion of current turn of the event loop.',
  },
  {
    id: 'js-async-82',
    round: 8,
    roundTitle: 'Round 8 — Asynchronous JavaScript & Event Loop ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What are the states of a Promise?',
    expectedKeypoints: [
      'Pending: Initial state; neither fulfilled nor rejected',
      'Fulfilled: Operation completed successfully; has a resolved result value',
      'Rejected: Operation failed; has a reason/error object',
      'Settled: Promise has transitioned to either Fulfilled or Rejected (state is permanent)',
    ],
    modelAnswer:
      'A Promise is always in one of three mutually exclusive states:\n1. `pending`: Initial state; the asynchronous operation is still executing.\n2. `fulfilled`: The operation succeeded, and `resolve(value)` was called with a result.\n3. `rejected`: The operation failed, and `reject(error)` was called with a reason.\nOnce a promise transitions from `pending` to either `fulfilled` or `rejected`, it is considered "settled" and its state and value become permanently immutable.',
  },
  {
    id: 'js-async-83',
    round: 8,
    roundTitle: 'Round 8 — Asynchronous JavaScript & Event Loop ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Hard',
    question: 'What is Promise.all()?',
    expectedKeypoints: [
      'Takes an iterable of promises and returns a single Promise resolving to an array of all results',
      'Runs promises concurrently',
      'Fail-fast behavior: if any single promise rejects, the entire returned Promise immediately rejects with that error',
      'All or nothing: all must resolve for success',
    ],
    modelAnswer:
      '`Promise.all(iterable)` is a static method that takes an array of promises and runs them concurrently, returning a single promise that resolves to an array of all fulfilled values in corresponding order. However, it exhibits "fail-fast" behavior: if even one promise in the array rejects, `Promise.all()` immediately rejects with that first rejection reason, discarding the rest.',
  },
  {
    id: 'js-async-84',
    round: 8,
    roundTitle: 'Round 8 — Asynchronous JavaScript & Event Loop ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Hard',
    question: 'What is Promise.race()?',
    expectedKeypoints: [
      'Takes an iterable of promises and returns a single Promise that settles as soon as the first promise settles',
      'Settles with the value or reason of whichever promise resolves OR rejects first',
      'Common use case: creating request timeouts (racing a fetch against a setTimeout rejection)',
    ],
    modelAnswer:
      '`Promise.race(iterable)` returns a promise that settles (fulfills or rejects) as soon as ANY of the input promises settles, adopting that winning promise\'s value or rejection reason. A classic application is implementing network request timeouts:\n```javascript\nPromise.race([\n  fetch("/api/data"),\n  new Promise((_, reject) => setTimeout(() => reject("Timeout!"), 5000))\n]);\n```',
  },
  {
    id: 'js-async-85',
    round: 8,
    roundTitle: 'Round 8 — Asynchronous JavaScript & Event Loop ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is async / await?',
    expectedKeypoints: [
      'Syntactic sugar built on top of ES6 Promises and generators introduced in ES2017 (ES8)',
      'async keyword marks a function as asynchronous, ensuring it always returns a Promise',
      'await pauses execution inside the async function until the awaited Promise resolves or rejects',
      'Enables writing asynchronous code that looks and behaves like synchronous sequential code',
      'Error handling handled via familiar try...catch blocks',
    ],
    modelAnswer:
      '`async` and `await` are syntactic features that make working with Promises cleaner and more readable:\n- The `async` keyword placed before a function declaration marks it as asynchronous, automatically wrapping its return value in a Promise.\n- The `await` keyword pauses execution inside the async function until the awaited Promise settles. If the Promise resolves, it returns the value; if it rejects, it throws an error that can be caught using standard `try...catch` blocks:\n```javascript\nasync function loadUser(id) {\n  try {\n    const res = await fetch(`/users/${id}`);\n    const data = await res.json();\n    return data;\n  } catch (err) {\n    console.error("Fetch failed:", err);\n  }\n}\n```',
  },
  {
    id: 'js-async-86',
    round: 8,
    roundTitle: 'Round 8 — Asynchronous JavaScript & Event Loop ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Difference between Promise and async/await.',
    expectedKeypoints: [
      'Promises use chaining with .then(), .catch(), and .finally()',
      'async/await is built on Promises, but uses synchronous-looking linear syntax with try/catch',
      'Error handling: Promises handle errors in .catch(); async/await handles errors in try-catch',
      'Debugging: async/await provides cleaner stack traces and easier step-by-step breakpoint debugging',
    ],
    modelAnswer:
      '- Syntax: Promises use chained `.then()` callbacks, which can still lead to nesting with complex dependencies. `async`/`await` flattens code into synchronous-looking linear statements.\n- Error Handling: Promises rely on chained `.catch()` handlers. `async`/`await` uses standard `try...catch` blocks, making unified synchronous and asynchronous error handling straightforward.\n- Debugging: Setting breakpoints and stepping through `await` statements is much clearer in browser devtools than stepping into nested Promise reaction handlers.',
  },
  {
    id: 'js-async-87',
    round: 8,
    roundTitle: 'Round 8 — Asynchronous JavaScript & Event Loop ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is fetch API?',
    expectedKeypoints: [
      'Modern, promise-based browser API for making HTTP network requests',
      'Replaces legacy XMLHttpRequest (XHR)',
      'Returns a Promise resolving to a Response object (requires res.json() or res.text() to read payload)',
      'Important caveat: Does NOT reject on HTTP 404 or 500 error status codes; only rejects on network failures or blocked requests (check res.ok)',
    ],
    modelAnswer:
      'The Fetch API provides a native, promise-based interface for making HTTP requests across the network. It replaces the older `XMLHttpRequest`.\n```javascript\nconst response = await fetch("https://api.example.com/users", {\n  method: "POST",\n  headers: { "Content-Type": "application/json" },\n  body: JSON.stringify({ name: "Bob" })\n});\nif (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);\nconst data = await response.json();\n```\nCrucially, `fetch()` only rejects if there is a network error or CORS failure—it will NOT reject on HTTP 404 or 500 error status codes (you must manually verify `response.ok`).',
  },
];
