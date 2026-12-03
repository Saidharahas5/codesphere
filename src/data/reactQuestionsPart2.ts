import { ReactInterviewQuestion } from './reactInterviewQuestions';

export const REACT_QUESTIONS_PART_2: ReactInterviewQuestion[] = [
  // ==========================================
  // ROUND 4: Components & Props (13 Questions)
  // ==========================================
  {
    id: 'react_comp_1',
    round: 4,
    roundTitle: 'Round 4 — Components & Props',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is a component?',
    expectedKeypoints: [
      'Self-contained, reusable building block of UI',
      'Encapsulates structure (JSX), styling, and stateful logic',
      'Can be nested and composed into complex application trees',
    ],
    modelAnswer:
      'A component is an isolated, reusable unit of code that defines a portion of the user interface. It accepts inputs called props, maintains internal state, and returns JSX describing what should be rendered. Components allow developers to break complex UIs down into smaller, manageable, and testable pieces.',
  },
  {
    id: 'react_comp_2',
    round: 4,
    roundTitle: 'Round 4 — Components & Props',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is a functional component?',
    expectedKeypoints: [
      'JavaScript function that accepts props and returns React elements (JSX)',
      'Uses React Hooks to manage state and side effects',
      'The modern standard for building React interfaces',
    ],
    modelAnswer:
      'A functional component is a JavaScript function that takes an optional `props` argument and returns JSX. Following the release of React Hooks in React 16.8, functional components can manage local state, execute lifecycle effects, access context, and interact with DOM refs without needing ES6 class syntax.',
  },
  {
    id: 'react_comp_3',
    round: 4,
    roundTitle: 'Round 4 — Components & Props',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What are props?',
    expectedKeypoints: [
      'Short for properties; data passed from parent component to child component',
      'Unidirectional data flow (top-down)',
      'Read-only and immutable within the receiving component',
    ],
    modelAnswer:
      'Props (short for properties) are read-only inputs passed from a parent component down to a child component. They allow data and behavior (such as callback functions) to flow down the component hierarchy, adhering to React’s unidirectional data flow architecture.',
  },
  {
    id: 'react_comp_4',
    round: 4,
    roundTitle: 'Round 4 — Components & Props',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'How do you pass props?',
    expectedKeypoints: [
      'Passed as attributes on the JSX tag: <UserProfile name="Alex" age={28} isAdmin={true} />',
      'Can pass strings, numbers, booleans, objects, arrays, and functions',
      'Can use JSX spread operator: <UserProfile {...userData} />',
    ],
    modelAnswer:
      'Props are passed to components just like HTML attributes in JSX:\n```jsx\n<Greeting name="Sarah" age={25} isOnline={true} onLogout={handleLogout} />\n```\nYou can pass any JavaScript data type, including primitive types, objects, arrays, and callback functions, or spread an entire object using `<Greeting {...userProps} />`.',
  },
  {
    id: 'react_comp_5',
    round: 4,
    roundTitle: 'Round 4 — Components & Props',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'How do you receive props?',
    expectedKeypoints: [
      'Received as the first parameter of a functional component: function MyComp(props) { ... }',
      'Commonly destructured directly in parameter list: function MyComp({ name, age }) { ... }',
    ],
    modelAnswer:
      'In a functional component, props are received as the first argument. They are commonly destructured directly in the function signature for clarity:\n```jsx\nfunction Greeting({ name, age = 18 }) {\n  return <h2>Hello, {name} (Age: {age})</h2>;\n}\n```',
  },
  {
    id: 'react_comp_6',
    round: 4,
    roundTitle: 'Round 4 — Components & Props',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Can a child component modify its props?',
    expectedKeypoints: [
      'No, props are strictly read-only and immutable',
      'Violating this rule breaks React’s pure function guarantee',
      'To change data, child must invoke a parent callback function to update parent state',
    ],
    modelAnswer:
      'No. A child component must never modify its received props. Props are strictly immutable. If a child component needs to trigger a change in the data it displays, the parent should pass a callback function prop that updates the parent’s state upon invocation.',
  },
  {
    id: 'react_comp_7',
    round: 4,
    roundTitle: 'Round 4 — Components & Props',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Why are props read-only?',
    expectedKeypoints: [
      'Enforces pure functions and predictable rendering (same props = same output)',
      'Preserves unidirectional data flow: data flows down, events flow up',
      'Avoids side-effects and bugs where multiple children mutate shared parent references',
    ],
    modelAnswer:
      'Props are read-only to preserve React’s unidirectional data flow and predictability. React components must act as pure functions with respect to their props: given the exact same props, a component should always return the exact same JSX. Mutating props directly would produce subtle race conditions and unpredictable state desynchronization across the component tree.',
  },
  {
    id: 'react_comp_8',
    round: 4,
    roundTitle: 'Round 4 — Components & Props',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is prop drilling?',
    expectedKeypoints: [
      'Passing props through several intermediate components that do not need the data themselves',
      'Done merely to transport the data down to a deeply nested descendant component',
      'Makes code tightly coupled and refactoring cumbersome',
    ],
    modelAnswer:
      'Prop drilling refers to the process of passing props down through multiple layers of intermediate components that have no direct use for that data, solely to deliver it to a deeply nested child component. It clutters component signatures and tightly couples intermediate components to data they don’t need.',
  },
  {
    id: 'react_comp_9',
    round: 4,
    roundTitle: 'Round 4 — Components & Props',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'How do you avoid prop drilling?',
    expectedKeypoints: [
      '1. React Context API (createContext / useContext) for global/shared state',
      '2. Component composition (passing components as children or slots)',
      '3. External state management libraries (Redux Toolkit, Zustand, Jotai)',
      '4. Custom hooks combining API logic',
    ],
    modelAnswer:
      'You can avoid prop drilling using several techniques:\n1. **React Context API**: Provide values high up in the tree and consume them directly via `useContext`.\n2. **Component Composition**: Pass fully formed elements or JSX via `children` or custom slot props instead of raw data values.\n3. **Global State Management**: Use lightweight state libraries like Zustand or Redux Toolkit for widespread application state.',
  },
  {
    id: 'react_comp_10',
    round: 4,
    roundTitle: 'Round 4 — Components & Props',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What are default props?',
    expectedKeypoints: [
      'Fallback values used when a prop is not provided or undefined',
      'Modern approach uses ES6 default parameters in destructuring: ({ title = "Default" })',
      'Component.defaultProps is legacy and deprecated in React 18/19 for functional components',
    ],
    modelAnswer:
      'Default props provide fallback values when a parent component does not pass a specific prop. In modern React, the standard way to declare default props is using standard ES6 default parameter syntax:\n```jsx\nfunction Button({ variant = "primary", label = "Submit" }) {\n  return <button className={`btn-${variant}`}>{label}</button>;\n}\n```',
  },
  {
    id: 'react_comp_11',
    round: 4,
    roundTitle: 'Round 4 — Components & Props',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is children prop?',
    expectedKeypoints: [
      'Special built-in prop (props.children) representing whatever is placed between opening and closing JSX tags',
      'Key mechanism for component composition and layout wrappers (Card, Modal, Layout)',
    ],
    modelAnswer:
      '`props.children` is a special built-in prop passed to components. It captures any content—text, HTML elements, or other components—placed between the opening and closing tags of a component:\n```jsx\nfunction Card({ children }) {\n  return <div className="card-box">{children}</div>;\n}\n// Usage:\n<Card><p>Content goes here</p></Card>\n```',
  },
  {
    id: 'react_comp_12',
    round: 4,
    roundTitle: 'Round 4 — Components & Props',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'How do you pass a function as a prop?',
    expectedKeypoints: [
      'Pass function reference as an attribute: <Child onAction={handleAction} />',
      'Child invokes the function inside its event handler: onClick={() => onAction(data)}',
      'Enables inverse data flow (lifting state up and sending data from child to parent)',
    ],
    modelAnswer:
      'You pass a function as a prop by providing the function reference as a prop attribute:\n```jsx\nfunction Parent() {\n  const handleDelete = (id) => console.log("Deleted", id);\n  return <ChildItem onDelete={handleDelete} />;\n}\n\nfunction ChildItem({ onDelete }) {\n  return <button onClick={() => onDelete(42)}>Delete Item</button>;\n}\n```\nThis enables child components to communicate events and data back up to parent components.',
  },
  {
    id: 'react_comp_13',
    round: 4,
    roundTitle: 'Round 4 — Components & Props',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Difference between props and state?',
    expectedKeypoints: [
      'Origin: Props are external (passed from parent); State is internal (created & managed inside component)',
      'Mutability: Props are read-only/immutable; State can be changed via setter function',
      'Purpose: Props configure a component; State holds dynamic data that changes over time and triggers re-renders',
    ],
    modelAnswer:
      'The core differences are:\n1. **Ownership**: Props are passed from a parent component; State is privately owned and maintained inside the component itself.\n2. **Mutability**: Props are read-only and immutable by the recipient; State can be updated using `setState` or `useState`.\n3. **Re-rendering**: Changes to either props or state cause a component to re-render, but state changes originate from within.',
  },

  // ==========================================
  // ROUND 5: State & Events (12 Questions)
  // ==========================================
  {
    id: 'react_state_1',
    round: 5,
    roundTitle: 'Round 5 — State & Synthetic Events',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is state in React?',
    expectedKeypoints: [
      'A built-in React object/variable used to contain dynamic data about the component',
      'Changes over time due to user interactions, API responses, or timers',
      'Updating state causes React to re-render the component and update the DOM',
    ],
    modelAnswer:
      'State is a built-in React feature that allows components to store and manage dynamic data that can change over time. When state values are updated via state setter functions, React automatically triggers a re-render of the component to update the UI with the latest state values.',
  },
  {
    id: 'react_state_2',
    round: 5,
    roundTitle: 'Round 5 — State & Synthetic Events',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Why do we need state?',
    expectedKeypoints: [
      'To make interfaces interactive and reactive',
      'To hold data that changes based on user input, network calls, or time',
      'Standard local JavaScript variables do not trigger UI re-renders when modified',
    ],
    modelAnswer:
      'We need state to build interactive, dynamic applications. Standard local JavaScript variables get re-initialized on every render and modifying them does not notify React to re-draw the DOM. State provides persistent storage across renders and triggers React’s reactivity engine to update the view.',
  },
  {
    id: 'react_state_3',
    round: 5,
    roundTitle: 'Round 5 — State & Synthetic Events',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Difference between state and variables?',
    expectedKeypoints: [
      'Persistence: Local variables reset every render; State values persist between renders',
      'Re-rendering: Changing a local variable does not re-render the UI; State setter triggers component re-render',
      'Lifecycle: State is tracked by React fiber node internal memory',
    ],
    modelAnswer:
      '1. **Persistence**: Regular local variables inside a component function are re-declared and reset on every render execution. State is preserved by React across renders.\n2. **UI Updates**: Mutating a regular variable never triggers a component re-render. Calling a state setter signals React to schedule a reconciliation and re-render.',
  },
  {
    id: 'react_state_4',
    round: 5,
    roundTitle: 'Round 5 — State & Synthetic Events',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Can we update state directly?',
    expectedKeypoints: [
      'No! You must never do state = newValue or state.count++',
      'Direct mutations bypass React’s scheduling engine and do not trigger re-renders',
      'Always use the updater function returned by useState (e.g. setCount(newValue))',
    ],
    modelAnswer:
      'No, you should never mutate state directly (e.g. `user.name = "John"` or `count = 5`). Direct mutations do not trigger a component re-render and corrupt React’s internal change detection. Always use the state setter function returned by `useState` (e.g., `setName("John")` or `setCount((prev) => prev + 1)`).',
  },
  {
    id: 'react_state_5',
    round: 5,
    roundTitle: 'Round 5 — State & Synthetic Events',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Why should state be immutable?',
    expectedKeypoints: [
      'React relies on Object.is reference equality checks to determine if state changed',
      'Mutating objects in-place preserves the same memory reference, causing React to skip re-renders',
      'Immutability simplifies debugging, undo/redo features, and pure component memoization (React.memo)',
    ],
    modelAnswer:
      'State must be treated as immutable because React relies on shallow reference comparison (`Object.is`) to detect changes. If you mutate an object or array in place, its memory reference remains identical, so React assumes nothing changed and skips re-rendering. Creating new copies (via spread operator `{ ...obj }` or `[...arr]`) ensures React detects the update.',
  },
  {
    id: 'react_state_6',
    round: 5,
    roundTitle: 'Round 5 — State & Synthetic Events',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What happens when state changes?',
    expectedKeypoints: [
      'React schedules a re-render of the component',
      'The component function re-executes with the newly updated state value',
      'A new Virtual DOM tree is constructed and diffed with the previous tree',
      'React commits only the minimal required DOM updates to the browser',
    ],
    modelAnswer:
      'When state changes via a setter function:\n1. React schedules a re-render.\n2. The component function runs again with the updated state values.\n3. React computes a new Virtual DOM representation.\n4. The reconciliation algorithm compares the new tree with the previous one.\n5. Only the specific DOM nodes that actually changed are committed to the real browser DOM.',
  },
  {
    id: 'react_state_7',
    round: 5,
    roundTitle: 'Round 5 — State & Synthetic Events',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'How does React re-render?',
    expectedKeypoints: [
      'Triggered by state updates, prop updates, parent re-renders, or context changes',
      'Render phase: Component executes and produces JSX/React elements (pure, no DOM changes yet)',
      'Commit phase: React updates DOM nodes and runs useLayoutEffect/useEffect',
    ],
    modelAnswer:
      'React re-renders in two primary phases:\n1. **Render Phase**: React calls the component function to generate the new Virtual DOM tree and diffs it against the previous one (identifying additions, deletions, or attribute modifications).\n2. **Commit Phase**: React applies only the minimal identified diffs to the real browser DOM and executes layout/effect hooks.',
  },
  {
    id: 'react_state_8',
    round: 5,
    roundTitle: 'Round 5 — State & Synthetic Events',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is an event in React?',
    expectedKeypoints: [
      'A user action or browser interaction (click, keypress, submit, change, hover)',
      'Captured and processed through React’s synthetic event wrapper system',
    ],
    modelAnswer:
      'An event in React is an interaction with the application triggered by the user or the browser—such as clicking a button (`onClick`), typing into an input (`onChange`), or submitting a form (`onSubmit`). React provides an abstracted synthetic event system to handle these interactions reliably across all browsers.',
  },
  {
    id: 'react_state_9',
    round: 5,
    roundTitle: 'Round 5 — State & Synthetic Events',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'How do you handle events in React?',
    expectedKeypoints: [
      'Pass event handler function reference to JSX attribute in camelCase: onClick={handleClick}',
      'Do not invoke immediately: onClick={handleClick()} is incorrect',
      'Access the event object (SyntheticEvent) as the first parameter of the handler',
    ],
    modelAnswer:
      'You handle events in React by passing a function reference to camelCase event attributes in JSX:\n```jsx\nfunction ActionButton() {\n  const handleClick = (e) => {\n    console.log("Clicked!", e.target);\n  };\n  return <button onClick={handleClick}>Click Me</button>;\n}\n```\nYou pass the function reference (`handleClick`), rather than calling it immediately (`handleClick()`).',
  },
  {
    id: 'react_state_10',
    round: 5,
    roundTitle: 'Round 5 — State & Synthetic Events',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Difference between HTML and React events?',
    expectedKeypoints: [
      'Naming convention: camelCase in React (onClick, onKeyDown) vs lowercase in HTML (onclick, onkeydown)',
      'Handler format: React takes a function reference ({handleClick}); HTML takes a string ("handleClick()") ',
      'Default behavior: React requires explicit e.preventDefault(); HTML allowed returning false',
      'Event system: React uses a single SyntheticEvent delegator on the root container',
    ],
    modelAnswer:
      'Key differences include:\n1. **Syntax**: React uses camelCase (`onClick`, `onSubmit`) whereas HTML uses lowercase (`onclick`, `onsubmit`).\n2. **Handler**: React passes function references (`onClick={handleClick}`), while HTML uses executable strings (`onclick="handleClick()"`).\n3. **Preventing Default**: In React, you must call `e.preventDefault()` explicitly; you cannot just `return false;`.\n4. **Delegation**: React wraps events in a cross-browser `SyntheticEvent` and delegates listeners at the root DOM node.',
  },
  {
    id: 'react_state_11',
    round: 5,
    roundTitle: 'Round 5 — State & Synthetic Events',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'How do you pass arguments to event handlers?',
    expectedKeypoints: [
      '1. Using an arrow function wrapper: onClick={() => handleDelete(item.id)}',
      '2. Using Function.prototype.bind: onClick={handleDelete.bind(this, item.id)}',
      '3. Arrow function pattern is the modern preferred practice',
    ],
    modelAnswer:
      'You pass arguments using an inline arrow function wrapper that calls your handler with the desired arguments:\n```jsx\n<button onClick={(e) => handleDelete(item.id, e)}>Delete</button>\n```\nThis ensures the handler is only invoked when the click occurs, not when the component renders.',
  },
  {
    id: 'react_state_12',
    round: 5,
    roundTitle: 'Round 5 — State & Synthetic Events',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is synthetic event?',
    expectedKeypoints: [
      'Cross-browser wrapper around the browser’s native DOM event',
      'Provides the exact same interface (stopPropagation, preventDefault) consistently across all browsers',
      'Implements event delegation at the root container for high memory efficiency',
    ],
    modelAnswer:
      'A SyntheticEvent is React’s cross-browser wrapper around the native browser DOM event. It mirrors the native event interface (`e.target`, `e.preventDefault()`, `e.stopPropagation()`) while smoothing out inconsistencies across different browsers. Furthermore, React delegates all events at the application root container (`#root`), maximizing memory performance.',
  },

  // ==========================================
  // ROUND 6: React Hooks Fundamentals (useState & useEffect) (19 Questions)
  // ==========================================
  {
    id: 'react_hooks_1',
    round: 6,
    roundTitle: 'Round 6 — React Hooks Fundamentals (useState & useEffect)',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What are hooks in React?',
    expectedKeypoints: [
      'Functions introduced in React 16.8 starting with "use" prefix',
      'Allow functional components to "hook into" React state and lifecycle features',
      'Eliminated the necessity of ES6 class components',
    ],
    modelAnswer:
      'Hooks are special functions introduced in React 16.8 that allow functional components to "hook into" React state and lifecycle capabilities. Examples include `useState`, `useEffect`, and `useRef`. They allow writing entire production applications with functional components without classes.',
  },
  {
    id: 'react_hooks_2',
    round: 6,
    roundTitle: 'Round 6 — React Hooks Fundamentals (useState & useEffect)',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Why were hooks introduced?',
    expectedKeypoints: [
      'Difficulty of reusing stateful logic between class components (render props and HOCs caused wrapper hell)',
      'Complex lifecycle methods mixing unrelated logic (e.g. data fetching and event listeners in componentDidMount)',
      'Confusing "this" binding issues and verbose class boilerplate',
    ],
    modelAnswer:
      'Hooks were introduced to solve three major pain points in class components:\n1. **Logic Reuse**: Sharing stateful logic previously required complex Higher-Order Components or Render Props ("wrapper hell"); custom hooks solve this cleanly.\n2. **Code Cohesion**: Lifecycle methods mixed unrelated logic (e.g., subscriptions and fetching both inside `componentDidMount`). Hooks let you group related logic together.\n3. **Classes & `this`**: ES6 classes required understanding JavaScript `this` binding and introduced heavy boilerplate.',
  },
  {
    id: 'react_hooks_3',
    round: 6,
    roundTitle: 'Round 6 — React Hooks Fundamentals (useState & useEffect)',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Can hooks be used in class components?',
    expectedKeypoints: [
      'No, hooks cannot be invoked inside class components',
      'Hooks work exclusively inside functional components or custom hooks',
    ],
    modelAnswer:
      'No. Hooks cannot be used inside class components. They rely on the execution order of functional components and work exclusively inside functional components or custom hooks.',
  },
  {
    id: 'react_hooks_4',
    round: 6,
    roundTitle: 'Round 6 — React Hooks Fundamentals (useState & useEffect)',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What are the rules of hooks?',
    expectedKeypoints: [
      '1. Only call hooks at the top level (never inside loops, conditions, or nested functions)',
      '2. Only call hooks from React function components or custom hooks',
      '3. Enforced automatically by the eslint-plugin-react-hooks linter',
    ],
    modelAnswer:
      'The two core Rules of Hooks are:\n1. **Only Call Hooks at the Top Level**: Do not call hooks inside loops, conditions, or nested functions. This ensures hooks execute in the exact same order on every render.\n2. **Only Call Hooks from React Functions**: Call hooks only from React functional components or custom hooks, never from regular JavaScript functions.',
  },
  {
    id: 'react_hooks_5',
    round: 6,
    roundTitle: 'Round 6 — React Hooks Fundamentals (useState & useEffect)',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Why should hooks only be called at top level?',
    expectedKeypoints: [
      'React tracks hook state internally using an ordered linked list / array on the Fiber node',
      'Calling hooks conditionally would change their execution index across renders',
      'State values would become misaligned with the wrong hooks, corrupting data',
    ],
    modelAnswer:
      'React tracks hook state internally using an ordered linked list attached to the component’s Fiber node. React relies on the exact invocation order of hooks on every render to associate each hook call with its preserved internal state. If a hook were called conditionally or inside a loop, the order would shift, misaligning states with subsequent hook calls and corrupting data.',
  },
  {
    id: 'react_hooks_6',
    round: 6,
    roundTitle: 'Round 6 — React Hooks Fundamentals (useState & useEffect)',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is useState?',
    expectedKeypoints: [
      'Primary React hook for adding local state to functional components',
      'Takes initial state as argument and returns an array with two elements: [stateValue, stateSetter]',
    ],
    modelAnswer:
      '`useState` is a built-in React hook that enables functional components to maintain local reactive state. It takes an initial state value as an argument and returns a tuple containing the current state value and a state updater function: `const [count, setCount] = useState(0)`.',
  },
  {
    id: 'react_hooks_7',
    round: 6,
    roundTitle: 'Round 6 — React Hooks Fundamentals (useState & useEffect)',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'How do you declare state using useState?',
    expectedKeypoints: [
      'Using array destructuring: const [state, setState] = useState(initialValue)',
      'Can also accept a lazy initialization function: useState(() => computeInitial())',
    ],
    modelAnswer:
      'You declare state using array destructuring:\n```jsx\nconst [theme, setTheme] = useState("dark");\n```\nFor computationally heavy initial values, you can pass an initializer function: `useState(() => expensiveComputation())`, which only runs once on initial mount.',
  },
  {
    id: 'react_hooks_8',
    round: 6,
    roundTitle: 'Round 6 — React Hooks Fundamentals (useState & useEffect)',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Can useState hold objects and arrays?',
    expectedKeypoints: [
      'Yes, useState can hold any data type (objects, arrays, strings, booleans, numbers)',
      'Unlike class this.setState, useState does not automatically merge object properties; you must manually spread existing state: setUser(prev => ({ ...prev, name: "Alice" }))',
    ],
    modelAnswer:
      'Yes, `useState` can hold objects and arrays. However, unlike `this.setState` in class components, `useState` does not automatically shallow-merge objects. You must explicitly preserve existing properties using the object/array spread operator:\n```jsx\nsetUser((prev) => ({ ...prev, email: "new@example.com" }));\n```',
  },
  {
    id: 'react_hooks_9',
    round: 6,
    roundTitle: 'Round 6 — React Hooks Fundamentals (useState & useEffect)',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'How do you update state with previous state?',
    expectedKeypoints: [
      'Pass an updater callback function to setter: setCount(prevCount => prevCount + 1)',
      'Prevents stale closure bugs when multiple state updates are queued or batched',
    ],
    modelAnswer:
      'You update state using an updater function that takes the latest previous state as its argument:\n```jsx\nsetCount((prevCount) => prevCount + 1);\n```\nThis ensures you are always working with the freshest state value, even when multiple updates are batched together.',
  },
  {
    id: 'react_hooks_10',
    round: 6,
    roundTitle: 'Round 6 — React Hooks Fundamentals (useState & useEffect)',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Why is setState asynchronous?',
    expectedKeypoints: [
      'Batching optimization: React groups multiple state updates together into a single re-render to prevent layout thrashing',
      'React 18 automatic batching extends this to promises, timeouts, and native event handlers',
      'Consistent state across parent and child components during render cycles',
    ],
    modelAnswer:
      'State updates are asynchronous because React batches multiple state setter calls into a single re-render pass to prevent performance degradation and layout thrashing. In React 18, automatic batching applies across all event handlers, promises, and timeouts, ensuring optimal rendering efficiency.',
  },
  {
    id: 'react_hooks_11',
    round: 6,
    roundTitle: 'Round 6 — React Hooks Fundamentals (useState & useEffect)',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is useEffect?',
    expectedKeypoints: [
      'Hook used to perform side effects in functional components',
      'Covers data fetching, subscriptions, DOM mutations, and timers',
      'Runs after React has committed updates to the screen (asynchronously)',
    ],
    modelAnswer:
      '`useEffect` is a React hook that allows you to perform side effects in functional components. Side effects include data fetching, setting up event listeners or web socket subscriptions, manually manipulating the DOM, and setting timers. It executes after the component renders and the screen is updated.',
  },
  {
    id: 'react_hooks_12',
    round: 6,
    roundTitle: 'Round 6 — React Hooks Fundamentals (useState & useEffect)',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Why is useEffect used?',
    expectedKeypoints: [
      'Keeps the component rendering pure and decoupled from external side effects',
      'Replaces componentDidMount, componentDidUpdate, and componentWillUnmount lifecycle methods',
    ],
    modelAnswer:
      '`useEffect` is used to synchronize the component with external systems (APIs, browser DOM, timers, websockets) while keeping the render function pure. It unifies the responsibilities of class lifecycles (`componentDidMount`, `componentDidUpdate`, and `componentWillUnmount`) into a single declarative API.',
  },
  {
    id: 'react_hooks_13',
    round: 6,
    roundTitle: 'Round 6 — React Hooks Fundamentals (useState & useEffect)',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is a dependency array?',
    expectedKeypoints: [
      'Second argument passed to useEffect: useEffect(effectCallback, [dep1, dep2])',
      'List of reactive values (props, state, variables) that the effect depends on',
      'React compares each dependency with its value from the previous render using Object.is',
    ],
    modelAnswer:
      'The dependency array is the second argument passed to `useEffect`. It is an array of reactive values (props, state, or functions) that the effect relies on. React checks this array between renders: if any value has changed since the previous render, the effect re-executes; if all values are unchanged, the effect is skipped.',
  },
  {
    id: 'react_hooks_14',
    round: 6,
    roundTitle: 'Round 6 — React Hooks Fundamentals (useState & useEffect)',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What happens if dependency array is empty []?',
    expectedKeypoints: [
      'The effect runs only once after the initial component mount',
      'Cleanup function (if returned) runs only when the component unmounts',
      'Equivalent to componentDidMount and componentWillUnmount',
    ],
    modelAnswer:
      'When the dependency array is empty `[]`, the effect runs exactly once after the initial render (mount). The cleanup function (if returned) will only run once when the component is unmounted from the DOM. This is ideal for one-time initialization like initial API fetching or global event subscription.',
  },
  {
    id: 'react_hooks_15',
    round: 6,
    roundTitle: 'Round 6 — React Hooks Fundamentals (useState & useEffect)',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What happens if dependency array is missing?',
    expectedKeypoints: [
      'The effect runs after EVERY single render of the component',
      'Can lead to performance bottlenecks or infinite loops if state is updated inside the effect',
    ],
    modelAnswer:
      'If the dependency array is omitted entirely, the effect function runs after every single render of the component. If the effect updates state, it will trigger another render, leading to an immediate infinite loop and application freeze.',
  },
  {
    id: 'react_hooks_16',
    round: 6,
    roundTitle: 'Round 6 — React Hooks Fundamentals (useState & useEffect)',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What happens when dependency changes?',
    expectedKeypoints: [
      '1. React runs the cleanup function from the previous effect execution',
      '2. React executes the effect function with the new dependency values',
    ],
    modelAnswer:
      'When any value in the dependency array changes between renders:\n1. React first runs the cleanup function returned from the previous effect run.\n2. React then executes the new effect function with the freshly updated dependency values.',
  },
  {
    id: 'react_hooks_17',
    round: 6,
    roundTitle: 'Round 6 — React Hooks Fundamentals (useState & useEffect)',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is a cleanup function?',
    expectedKeypoints: [
      'A function returned from the useEffect callback: return () => { ... }',
      'Cleans up subscriptions, aborts network requests (AbortController), clears intervals/timeouts',
      'Prevents memory leaks and duplicate handlers',
    ],
    modelAnswer:
      'A cleanup function is an optional function returned by the `useEffect` callback. Its role is to tear down resources created by the effect—such as clearing intervals, removing event listeners, disconnecting websockets, or canceling pending fetch requests via `AbortController`—to prevent memory leaks.',
  },
  {
    id: 'react_hooks_18',
    round: 6,
    roundTitle: 'Round 6 — React Hooks Fundamentals (useState & useEffect)',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'When does cleanup function run?',
    expectedKeypoints: [
      '1. Right before the effect re-runs due to changed dependencies',
      '2. When the component unmounts from the DOM',
    ],
    modelAnswer:
      'The cleanup function runs in two scenarios:\n1. Before the effect re-runs when one of its dependencies changes (cleaning up the previous execution before starting the new one).\n2. When the component unmounts from the DOM.',
  },
  {
    id: 'react_hooks_19',
    round: 6,
    roundTitle: 'Round 6 — React Hooks Fundamentals (useState & useEffect)',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'How to prevent infinite loops in useEffect?',
    expectedKeypoints: [
      '1. Specify accurate dependency arrays; do not omit dependencies',
      '2. Avoid updating state variables that are listed in the dependency array without conditional guards',
      '3. Use functional state updates setCount(prev => prev + 1) to remove count from dependencies',
      '4. Wrap object/function dependencies in useMemo or useCallback to avoid referential instability',
    ],
    modelAnswer:
      'To prevent infinite loops in `useEffect`:\n1. **Provide a dependency array**: Never omit the dependency array if the effect updates state.\n2. **Avoid circular triggers**: Do not update a state variable that triggers the same effect without an exit condition.\n3. **Use updater functions**: Use `setCount(prev => prev + 1)` instead of `setCount(count + 1)`, removing `count` from dependencies.\n4. **Stable references**: Memoize functions or objects passed into dependencies with `useCallback` or `useMemo`.',
  },

  // ==========================================
  // ROUND 7: Advanced Hooks (9 Questions)
  // ==========================================
  {
    id: 'react_adv_hooks_1',
    round: 7,
    roundTitle: 'Round 7 — Advanced Hooks (useRef, useMemo, useCallback, useContext, useReducer)',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is useRef?',
    expectedKeypoints: [
      'Built-in hook that returns a mutable ref object with a .current property: { current: initialValue }',
      'Persists across renders without causing a re-render when mutated',
      'Commonly used to directly access DOM nodes or store timers/instance variables',
    ],
    modelAnswer:
      '`useRef` is a built-in React hook that returns a persistent, mutable object with a `.current` property (`{ current: initialValue }`). Mutating `.current` does not cause the component to re-render. It is most commonly used to directly reference DOM elements or keep mutable values across renders.',
  },
  {
    id: 'react_adv_hooks_2',
    round: 7,
    roundTitle: 'Round 7 — Advanced Hooks (useRef, useMemo, useCallback, useContext, useReducer)',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Difference between useState and useRef?',
    expectedKeypoints: [
      'Re-rendering: Updating useState triggers a component re-render; mutating useRef.current does NOT trigger a re-render',
      'Purpose: useState is for reactive UI data; useRef is for DOM access and mutable non-visual values (timers, prev values)',
      'Synchronous mutation: ref.current updates immediately and synchronously',
    ],
    modelAnswer:
      'The core differences are:\n1. **Re-rendering**: Updating state via `useState` schedules a component re-render so the UI reflects the change. Mutating `useRef.current` does not trigger any re-render.\n2. **Use Case**: Use `useState` for data that directly influences the rendered JSX. Use `useRef` for values behind the scenes (e.g. interval IDs, cached previous values, or direct DOM elements).',
  },
  {
    id: 'react_adv_hooks_3',
    round: 7,
    roundTitle: 'Round 7 — Advanced Hooks (useRef, useMemo, useCallback, useContext, useReducer)',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'When to use useRef?',
    expectedKeypoints: [
      '1. Accessing and interacting with DOM nodes directly (focus, scroll, measurements)',
      '2. Storing mutable values across renders without re-rendering (timer IDs, animation frames)',
      '3. Storing previous state or prop values for comparison',
    ],
    modelAnswer:
      'Use `useRef` when:\n1. Managing DOM interactions: Focusing an input (`inputRef.current.focus()`), scrolling to a view, or measuring element dimensions.\n2. Storing mutable instance variables: Holding `setInterval` or `setTimeout` IDs.\n3. Storing previous values across renders without triggering additional re-render cycles.',
  },
  {
    id: 'react_adv_hooks_4',
    round: 7,
    roundTitle: 'Round 7 — Advanced Hooks (useRef, useMemo, useCallback, useContext, useReducer)',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is useMemo?',
    expectedKeypoints: [
      'Hook that caches (memoizes) the calculated RESULT of an expensive function',
      'Syntax: const memoizedValue = useMemo(() => computeExpensiveValue(a, b), [a, b])',
      'Only recalculates when dependencies change',
    ],
    modelAnswer:
      '`useMemo` is a hook that caches the result of an expensive calculation between renders. It takes a factory function and a dependency array: `const total = useMemo(() => computeHeavySum(items), [items])`. It only re-evaluates when one of its dependencies changes, preventing redundant computations during unrelated re-renders.',
  },
  {
    id: 'react_adv_hooks_5',
    round: 7,
    roundTitle: 'Round 7 — Advanced Hooks (useRef, useMemo, useCallback, useContext, useReducer)',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is useCallback?',
    expectedKeypoints: [
      'Hook that memoizes a FUNCTION DEFINITION between renders',
      'Preserves referential equality of callbacks passed to memoized child components (React.memo)',
      'Syntax: const memoizedFn = useCallback(() => { ... }, [dependencies])',
    ],
    modelAnswer:
      '`useCallback` is a hook that memoizes a function definition across renders. In JavaScript, every function created inside a component gets a new memory reference on each render. `useCallback` preserves the same function reference unless its dependencies change, preventing unnecessary re-renders of memoized child components (`React.memo`) that receive the callback as a prop.',
  },
  {
    id: 'react_adv_hooks_6',
    round: 7,
    roundTitle: 'Round 7 — Advanced Hooks (useRef, useMemo, useCallback, useContext, useReducer)',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Difference between useMemo and useCallback?',
    expectedKeypoints: [
      'useMemo memoizes the RESULT (return value) of a function',
      'useCallback memoizes the FUNCTION ITSELF (its reference)',
      'useCallback(fn, deps) is syntactically equivalent to useMemo(() => fn, deps)',
    ],
    modelAnswer:
      '`useMemo` caches the **return value** of a function call (e.g. filtered data or calculation results), whereas `useCallback` caches the **function instance itself**. In fact, `useCallback(fn, deps)` is syntactic sugar for `useMemo(() => fn, deps)`.',
  },
  {
    id: 'react_adv_hooks_7',
    round: 7,
    roundTitle: 'Round 7 — Advanced Hooks (useRef, useMemo, useCallback, useContext, useReducer)',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is useContext?',
    expectedKeypoints: [
      'Hook used to consume values from a React Context without wrapping in <Context.Consumer>',
      'Syntax: const value = useContext(MyContext)',
      'Subscribes the component to context changes, triggering re-renders whenever the Provider value updates',
    ],
    modelAnswer:
      '`useContext` is a hook that allows functional components to read and subscribe to values from a React Context. By writing `const theme = useContext(ThemeContext)`, the component accesses the current context value provided by the nearest `<ThemeContext.Provider>` up the tree, avoiding the need for prop drilling.',
  },
  {
    id: 'react_adv_hooks_8',
    round: 7,
    roundTitle: 'Round 7 — Advanced Hooks (useRef, useMemo, useCallback, useContext, useReducer)',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is useReducer?',
    expectedKeypoints: [
      'Hook for managing complex state transitions following the Redux pattern',
      'Syntax: const [state, dispatch] = useReducer(reducer, initialState)',
      'Reducer function receives (state, action) and returns next state',
    ],
    modelAnswer:
      '`useReducer` is an alternative hook to `useState` for managing complex state logic. It accepts a reducer function `(state, action) => newState` and an initial state, returning the current state and a `dispatch` function. It provides predictable, centralized state transitions especially when multiple sub-values depend on each other.',
  },
  {
    id: 'react_adv_hooks_9',
    round: 7,
    roundTitle: 'Round 7 — Advanced Hooks (useRef, useMemo, useCallback, useContext, useReducer)',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'useState vs useReducer?',
    expectedKeypoints: [
      'Complexity: useState is ideal for independent, simple primitive states; useReducer is best for complex objects with multiple sub-values or interdependent updates',
      'Separation of concerns: useReducer separates "what happened" (actions) from "how state updates" (reducer function)',
      'Testing: Reducer functions are pure functions and easily unit tested in isolation without React',
    ],
    modelAnswer:
      '1. **Simple vs Complex**: Use `useState` for primitive or independent state variables (toggles, inputs). Use `useReducer` for complex state objects or when multiple actions cause coordinated state mutations.\n2. **Architecture**: `useReducer` decouples action dispatching from state transition logic, making workflows predictable.\n3. **Testability**: The reducer function is a pure JavaScript function that can be unit-tested without rendering components.',
  },
];
