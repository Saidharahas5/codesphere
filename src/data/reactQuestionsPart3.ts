import { ReactInterviewQuestion } from './reactInterviewQuestions';

export const REACT_QUESTIONS_PART_3: ReactInterviewQuestion[] = [
  // ==========================================
  // ROUND 8: Lists, Keys & Conditional Rendering (8 Questions)
  // ==========================================
  {
    id: 'react_list_1',
    round: 8,
    roundTitle: 'Round 8 — Lists, Keys & Conditional Rendering',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'How do you render lists in React?',
    expectedKeypoints: [
      'Using the JavaScript array .map() method inside JSX',
      'Returning a JSX element for each array item',
      'Always assigning a unique key prop to the top-level element returned by map',
    ],
    modelAnswer:
      'You render lists in React by iterating over an array using JavaScript’s `.map()` method inside JSX curly braces and returning a JSX element for each item:\n```jsx\n<ul>\n  {users.map((user) => (\n    <li key={user.id}>{user.name}</li>\n  ))}\n</ul>\n```\nEach top-level element returned by the map callback must have a unique `key` prop.',
  },
  {
    id: 'react_list_2',
    round: 8,
    roundTitle: 'Round 8 — Lists, Keys & Conditional Rendering',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Why is key prop needed in lists?',
    expectedKeypoints: [
      'Gives React a stable identity for each list item across renders',
      'Enables the reconciliation diffing algorithm to determine which items were added, removed, or reordered',
      'Optimizes DOM operations by re-ordering existing DOM nodes instead of recreating them from scratch',
    ],
    modelAnswer:
      'The `key` prop provides a unique, stable identity for elements in a list across render cycles. When list items change, React uses these keys during reconciliation to determine exactly which elements have been inserted, reordered, or removed. This prevents unnecessary DOM mutations and preserves local component state.',
  },
  {
    id: 'react_list_3',
    round: 8,
    roundTitle: 'Round 8 — Lists, Keys & Conditional Rendering',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What happens if you don’t use key?',
    expectedKeypoints: [
      'React issues a console warning: "Each child in a list should have a unique key prop"',
      'React falls back to using the array index as the default key',
      'Can lead to severe rendering glitches, lost focus, or corrupted form input states when items are inserted or removed',
    ],
    modelAnswer:
      'If you omit the `key` prop, React issues a console warning and defaults to using the item’s array index as its key. This degrades reconciliation efficiency and can cause critical UI bugs—such as uncontrolled inputs displaying values from previous items when a row is removed or reordered.',
  },
  {
    id: 'react_list_4',
    round: 8,
    roundTitle: 'Round 8 — Lists, Keys & Conditional Rendering',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Can we use index as key?',
    expectedKeypoints: [
      'Yes, React technically permits it and falls back to it if no key is provided',
      'Only safe if the list is static (never filtered, sorted, added to, or deleted)',
      'Considered an anti-pattern for dynamic lists',
    ],
    modelAnswer:
      'Technically yes, you can pass `key={index}`, and React will accept it. However, it is only acceptable for strictly static lists that will never be reordered, sorted, filtered, or mutated. For dynamic lists, using array index is considered an anti-pattern.',
  },
  {
    id: 'react_list_5',
    round: 8,
    roundTitle: 'Round 8 — Lists, Keys & Conditional Rendering',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Why should we avoid index as key?',
    expectedKeypoints: [
      'Indices change whenever items are inserted, deleted, or sorted',
      'Causes React to mismatch old and new items during reconciliation',
      'Can lead to state bugs in child components (e.g. checkbox stays checked on wrong item)',
      'Substantially degrades rendering performance',
    ],
    modelAnswer:
      'You should avoid using array indices as keys because an item’s index changes whenever an item is inserted, removed, or sorted. Because React identifies items by their key, it will mistakenly associate the state of an existing DOM node with a completely different item. This causes severe bugs like checkboxes or input states remaining attached to the wrong rows.',
  },
  {
    id: 'react_list_6',
    round: 8,
    roundTitle: 'Round 8 — Lists, Keys & Conditional Rendering',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is conditional rendering?',
    expectedKeypoints: [
      'Displaying different UI elements or components based on specific conditions or state',
      'Leverages standard JavaScript conditional syntax within React components',
    ],
    modelAnswer:
      'Conditional rendering is the practice of rendering different UI markup or components depending on whether certain conditions (state, props, or user permissions) are met. For instance, showing a loading spinner while fetching data, or displaying a login button versus a user avatar.',
  },
  {
    id: 'react_list_7',
    round: 8,
    roundTitle: 'Round 8 — Lists, Keys & Conditional Rendering',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Ways to achieve conditional rendering?',
    expectedKeypoints: [
      '1. if/else statements outside JSX before the return statement',
      '2. Ternary operator (condition ? <TrueComp /> : <FalseComp />)',
      '3. Logical AND operator (condition && <Comp />)',
      '4. Switch statements or lookup dictionary objects',
      '5. Returning null to prevent rendering',
    ],
    modelAnswer:
      'There are several ways to achieve conditional rendering in React:\n1. **Early Return with `if`**: Check condition before the main return statement.\n2. **Ternary Operator**: `{isLoggedIn ? <Dashboard /> : <LoginForm />}`.\n3. **Logical AND (`&&`)**: `{hasNotifications && <Badge count={count} />}`.\n4. **Lookup Object / Switch**: Select component from a mapped object by key.\n5. **Returning `null`**: Returning `null` hides the component completely.',
  },
  {
    id: 'react_list_8',
    round: 8,
    roundTitle: 'Round 8 — Lists, Keys & Conditional Rendering',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Ternary operator vs logical &&?',
    expectedKeypoints: [
      'Ternary (a ? b : c) is for two-way branching (either/or)',
      'Logical && (a && b) is for one-way rendering (render b if a is true, else nothing)',
      'Pitfall of &&: If a is the number 0, JavaScript evaluates 0 && <Comp /> as 0, which renders a literal "0" on screen! Prefer !!count && <Comp /> or count > 0',
    ],
    modelAnswer:
      '1. **Use Case**: Use ternary (`condition ? <A /> : <B />`) when you have two distinct alternate states (e.g. Loading vs Loaded). Use logical AND (`condition && <A />`) when you want to render an element only if a condition is true, and nothing otherwise.\n2. **The "0" Gotcha**: With `&&`, if the condition evaluates to `0` (such as `items.length && <List />`), JavaScript short-circuits and prints the number `0` to the screen. To prevent this, use `items.length > 0 && <List />` or Boolean casting.',
  },

  // ==========================================
  // ROUND 9: Forms & Controlled Components (7 Questions)
  // ==========================================
  {
    id: 'react_form_1',
    round: 9,
    roundTitle: 'Round 9 — Forms & Controlled vs Uncontrolled Components',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is a controlled component?',
    expectedKeypoints: [
      'Form input whose value is controlled by React state',
      'Value is bound via the value prop: value={text}',
      'Changes are handled via the onChange event handler: onChange={e => setText(e.target.value)}',
      'React state is the "single source of truth"',
    ],
    modelAnswer:
      'A controlled component is a form input whose value is completely managed and driven by React state. The input’s displayed value is bound to state (`value={name}`), and every keystroke triggers an `onChange` handler that updates state (`setName(e.target.value)`). React state serves as the single source of truth.',
  },
  {
    id: 'react_form_2',
    round: 9,
    roundTitle: 'Round 9 — Forms & Controlled vs Uncontrolled Components',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is an uncontrolled component?',
    expectedKeypoints: [
      'Form input that stores its own state internally in the browser DOM',
      'Values are accessed on-demand using a React ref (useRef)',
      'Can set initial default value using defaultValue instead of value',
    ],
    modelAnswer:
      'An uncontrolled component is a form element where the input’s value is maintained internally by the browser DOM itself, rather than by React state. To read its value (e.g., upon form submission), you use a `ref` (`inputRef.current.value`). Initial values are supplied using `defaultValue`.',
  },
  {
    id: 'react_form_3',
    round: 9,
    roundTitle: 'Round 9 — Forms & Controlled vs Uncontrolled Components',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Difference between controlled and uncontrolled?',
    expectedKeypoints: [
      'State ownership: Controlled is owned by React state; Uncontrolled is owned by DOM',
      'Real-time validation: Controlled enables instant validation and conditional disabling; Uncontrolled retrieves value at submit time',
      'Re-renders: Controlled re-renders on keystroke; Uncontrolled does not re-render on input',
      'Use case: Controlled is preferred for complex forms; Uncontrolled is great for file inputs or quick scripts',
    ],
    modelAnswer:
      'The key differences are:\n1. **Data Source**: Controlled inputs use React state as the single source of truth; uncontrolled inputs rely on the browser DOM.\n2. **Validation**: Controlled inputs allow instantaneous validation, masked formatting, and disabling submit buttons dynamically. Uncontrolled inputs read values only when submitted.\n3. **Special Inputs**: File inputs (`<input type="file" />`) in React are always uncontrolled because file data is read-only in the DOM.',
  },
  {
    id: 'react_form_4',
    round: 9,
    roundTitle: 'Round 9 — Forms & Controlled vs Uncontrolled Components',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'How do you handle input fields in React?',
    expectedKeypoints: [
      'Create state with useState for the input value',
      'Bind value={formData.fieldName}',
      'Attach onChange handler updating state with e.target.value',
      'For multiple inputs, use a shared handler with [e.target.name]: e.target.value',
    ],
    modelAnswer:
      'You handle input fields by creating a state variable and pairing `value` with `onChange`:\n```jsx\nconst [email, setEmail] = useState("");\n<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />\n```\nFor multiple inputs, you can manage an object and use dynamic property keys:\n```jsx\nconst handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });\n```',
  },
  {
    id: 'react_form_5',
    round: 9,
    roundTitle: 'Round 9 — Forms & Controlled vs Uncontrolled Components',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'How do you handle form submission?',
    expectedKeypoints: [
      'Attach onSubmit event handler to the <form> element',
      'Call e.preventDefault() to stop default browser page reload',
      'Validate data and trigger API requests or state actions',
    ],
    modelAnswer:
      'Form submission is handled by adding an `onSubmit` handler to the `<form>` element:\n```jsx\nconst handleSubmit = (e) => {\n  e.preventDefault();\n  // Perform validation or send API request\n  submitData(formData);\n};\nreturn <form onSubmit={handleSubmit}>...</form>;\n```\nCalling `e.preventDefault()` is essential to stop the browser from refreshing the page.',
  },
  {
    id: 'react_form_6',
    round: 9,
    roundTitle: 'Round 9 — Forms & Controlled vs Uncontrolled Components',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is event.preventDefault()?',
    expectedKeypoints: [
      'Standard DOM method that stops the browser’s default behavior for an event',
      'In forms, prevents the browser from submitting an HTTP POST/GET request and reloading the page',
      'In links, prevents browser navigation',
    ],
    modelAnswer:
      '`event.preventDefault()` is a method on the event object that prevents the browser from executing its default native action. In React forms, the browser’s default action is to reload the entire web page and submit a GET/POST request. Calling `e.preventDefault()` lets React handle the submission asynchronously via JavaScript without interrupting the SPA lifecycle.',
  },
  {
    id: 'react_form_7',
    round: 9,
    roundTitle: 'Round 9 — Forms & Controlled vs Uncontrolled Components',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is useRef in forms?',
    expectedKeypoints: [
      'Creates a reference to a DOM input element: const inputRef = useRef(null)',
      'Enables uncontrolled input reading: inputRef.current.value',
      'Used for auto-focusing on mount (inputRef.current.focus()) and handling file inputs (<input type="file" />)',
    ],
    modelAnswer:
      '`useRef` in forms is used to access native DOM input elements directly without re-rendering the component on every keystroke. It is used to:\n1. Read values from uncontrolled inputs on submit (`nameRef.current.value`).\n2. Read uploaded files from `<input type="file" ref={fileRef} />`.\n3. Programmatically manage focus: `useEffect(() => { emailRef.current?.focus(); }, [])`.',
  },

  // ==========================================
  // ROUND 10: Routing & Navigation (React Router) (10 Questions)
  // ==========================================
  {
    id: 'react_route_1',
    round: 10,
    roundTitle: 'Round 10 — Routing & Navigation (React Router)',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is React Router?',
    expectedKeypoints: [
      'Standard routing library for React web applications',
      'Enables client-side routing and navigation without refreshing the page',
      'Synchronizes the UI with the browser URL and history stack',
    ],
    modelAnswer:
      'React Router is the standard declarative routing library for React. It enables client-side routing, allowing users to navigate between different views in a single-page application while keeping the UI synchronized with the browser address bar and history stack without triggering full page reloads.',
  },
  {
    id: 'react_route_2',
    round: 10,
    roundTitle: 'Round 10 — Routing & Navigation (React Router)',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Why do we need React Router?',
    expectedKeypoints: [
      'React core does not include built-in routing mechanisms',
      'Allows bookmarking, direct URL sharing, and back/forward browser button navigation in SPAs',
      'Provides nested layouts, route loaders, and protected route patterns',
    ],
    modelAnswer:
      'React is strictly a view library and has no built-in routing. We need React Router to provide traditional web navigation semantics—such as shareable URLs, bookmarking, browser back/forward history support, and multi-page layouts—while maintaining the snappy responsiveness of a Single Page Application.',
  },
  {
    id: 'react_route_3',
    round: 10,
    roundTitle: 'Round 10 — Routing & Navigation (React Router)',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is BrowserRouter?',
    expectedKeypoints: [
      'Top-level router component utilizing HTML5 History API (pushState, replaceState, popstate)',
      'Wraps the entire React component tree to provide routing context',
      'Ensures clean URLs without hash (#) symbols',
    ],
    modelAnswer:
      '`BrowserRouter` is the router component from `react-router-dom` that uses the HTML5 History API (`pushState`, `replaceState`, and the `popstate` event) to keep your UI in sync with the URL. It is wrapped around your root component tree to supply routing context and enable clean, modern URLs (e.g. `/profile/settings` instead of `/#/profile`).',
  },
  {
    id: 'react_route_4',
    round: 10,
    roundTitle: 'Round 10 — Routing & Navigation (React Router)',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is Routes and Route?',
    expectedKeypoints: [
      '<Routes> is the parent container that examines all child <Route> elements and picks the best matching one',
      '<Route path="/url" element={<Component />} /> defines a mapping between a URL path and a component',
      'Replaced the older Switch component in React Router v6',
    ],
    modelAnswer:
      'In React Router v6+:\n- `<Routes>` is the parent container component that matches the current browser location against its child routes and renders the most specific match.\n- `<Route>` specifies the mapping between a specific URL path and the component element to display, using `path` and `element` props (e.g., `<Route path="/about" element={<AboutPage />} />`).',
  },
  {
    id: 'react_route_5',
    round: 10,
    roundTitle: 'Round 10 — Routing & Navigation (React Router)',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Difference between Link and <a> tag?',
    expectedKeypoints: [
      '<a> tag causes a full browser page refresh, re-downloading HTML/JS bundles and resetting React state',
      '<Link to="/path"> intercepts click events and updates the browser history via client-side routing without reloading',
      'Link preserves React application state and provides seamless instant navigation',
    ],
    modelAnswer:
      'The difference is critical:\n1. An standard HTML `<a>` tag triggers a full browser reload, fetching a new HTML document and discarding all active React memory and state.\n2. React Router’s `<Link to="/path">` prevents the default browser reload, calls `history.pushState()`, and swaps components in-place, keeping client state intact and providing instant navigation.',
  },
  {
    id: 'react_route_6',
    round: 10,
    roundTitle: 'Round 10 — Routing & Navigation (React Router)',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is useNavigate()?',
    expectedKeypoints: [
      'Hook that returns a navigation function to programmatically redirect users',
      'Syntax: const navigate = useNavigate(); navigate("/dashboard")',
      'Supports delta navigation: navigate(-1) goes back one page in history',
      'Replaced useHistory in React Router v6',
    ],
    modelAnswer:
      '`useNavigate()` is a React Router hook that returns an imperative navigation function, allowing programmatic redirection (for example, navigating to `/dashboard` after a successful login or form submission). You can also navigate through history steps: `navigate(-1)` to go back, or `navigate("/home", { replace: true })` to replace history.',
  },
  {
    id: 'react_route_7',
    round: 10,
    roundTitle: 'Round 10 — Routing & Navigation (React Router)',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is useParams()?',
    expectedKeypoints: [
      'Hook that returns an object of key/value pairs of URL dynamic parameters',
      'Extracted from route paths defined with colons like /users/:id',
      'Usage: const { id } = useParams()',
    ],
    modelAnswer:
      '`useParams()` is a React Router hook that retrieves dynamic parameters defined in the current route URL. For example, if a route is defined as `<Route path="/product/:productId" element={<ProductDetail />} />`, calling `const { productId } = useParams()` extracts the dynamic value from `/product/123`.',
  },
  {
    id: 'react_route_8',
    round: 10,
    roundTitle: 'Round 10 — Routing & Navigation (React Router)',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is dynamic routing?',
    expectedKeypoints: [
      'Routing where paths match dynamic segments using colon prefixes (:param)',
      'Allows handling variable content (user IDs, blog slugs, product SKUs) with a single reusable component',
      'Routes match at runtime rather than requiring hardcoded paths',
    ],
    modelAnswer:
      'Dynamic routing allows defining URL patterns with variable route parameters rather than static paths. For example, `/users/:userId` matches any user path (`/users/1`, `/users/42`) dynamically at runtime, allowing a single component to fetch and display the appropriate data based on the extracted URL segment.',
  },
  {
    id: 'react_route_9',
    round: 10,
    roundTitle: 'Round 10 — Routing & Navigation (React Router)',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'How do you protect routes?',
    expectedKeypoints: [
      'Create an Auth Guard wrapper component (ProtectedRoute)',
      'Check user authentication status (from context or state)',
      'Render children if authenticated; redirect to login using <Navigate to="/login" replace /> if not',
    ],
    modelAnswer:
      'You protect routes by wrapping them in a custom Route Guard component:\n```jsx\nfunction ProtectedRoute({ children }) {\n  const { isAuthenticated } = useAuth();\n  if (!isAuthenticated) {\n    return <Navigate to="/login" replace />;\n  }\n  return children;\n}\n\n// Usage in router:\n<Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />\n```\nIf unauthorized, it redirects the user to the login screen.',
  },
  {
    id: 'react_route_10',
    round: 10,
    roundTitle: 'Round 10 — Routing & Navigation (React Router)',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'How do you redirect after login?',
    expectedKeypoints: [
      'Using useNavigate(): navigate("/dashboard")',
      'Passing state from location to preserve original target route: navigate(location.state?.from || "/dashboard")',
      'Using declarative <Navigate to="/dashboard" replace />',
    ],
    modelAnswer:
      'You redirect after login programmatically using `useNavigate()`:\n```jsx\nconst navigate = useNavigate();\nconst location = useLocation();\n\nconst handleLogin = async () => {\n  await authService.login(credentials);\n  const origin = location.state?.from?.pathname || "/dashboard";\n  navigate(origin, { replace: true });\n};\n```\nThis routes the user either to their intended page or back to the main dashboard.',
  },

  // ==========================================
  // ROUND 11: API Calls, Asynchronous React & Architecture / Performance (16 Questions)
  // ==========================================
  {
    id: 'react_perf_1',
    round: 11,
    roundTitle: 'Round 11 — API Calls, Asynchronous React & Architecture / Performance',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'How do you fetch data in React?',
    expectedKeypoints: [
      'Using native fetch() API or third-party libraries like Axios inside a useEffect hook',
      'Modern applications use data-fetching libraries like TanStack Query (React Query) or SWR for caching and deduplication',
      'Async/await patterns paired with state management for data, loading, and error states',
    ],
    modelAnswer:
      'You fetch data in React either by calling `fetch()` or `axios` inside a `useEffect` hook, or preferably by using specialized data-fetching libraries like TanStack Query (React Query) or SWR. State hooks (`data`, `isLoading`, `error`) manage the lifecycle of the response in the component.',
  },
  {
    id: 'react_perf_2',
    round: 11,
    roundTitle: 'Round 11 — API Calls, Asynchronous React & Architecture / Performance',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Where should API calls be made?',
    expectedKeypoints: [
      'Inside the useEffect hook in functional components',
      'In dedicated custom hooks (e.g. useUserData()) or service modules',
      'In route loaders (React Router v6.4+) or server components in Next.js',
      'Never directly in the component render body (causes infinite render loops)',
    ],
    modelAnswer:
      'API calls should be made inside `useEffect` hooks, custom hooks, route loaders (in React Router 6.4+), or server-side functions (in Next.js/RSC). They must NEVER be placed directly in the body of a component function because executing asynchronous side effects during rendering causes uncontrolled loops and breaks pure rendering.',
  },
  {
    id: 'react_perf_3',
    round: 11,
    roundTitle: 'Round 11 — API Calls, Asynchronous React & Architecture / Performance',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Why API calls in useEffect?',
    expectedKeypoints: [
      'Keeps component rendering pure and predictable',
      'Runs asynchronously AFTER the initial UI has been rendered and committed to DOM',
      'Allows handling cleanup (AbortController) to cancel in-flight requests on unmount',
    ],
    modelAnswer:
      'API calls belong in `useEffect` because data fetching is an asynchronous side effect. React rendering functions must remain pure functions of props and state. `useEffect` runs after the component has committed its markup to the screen, ensuring the UI remains responsive and allowing network cancellations via `AbortController` when the component unmounts.',
  },
  {
    id: 'react_perf_4',
    round: 11,
    roundTitle: 'Round 11 — API Calls, Asynchronous React & Architecture / Performance',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'How do you handle loading state?',
    expectedKeypoints: [
      'Declare a boolean state: const [loading, setLoading] = useState(true)',
      'Set to true before initiating request; set to false in finally block',
      'Conditionally render spinners, skeletons, or placeholder UI when loading is true',
    ],
    modelAnswer:
      'You handle loading states with a dedicated boolean state variable:\n```jsx\nconst [loading, setLoading] = useState(true);\n\nuseEffect(() => {\n  setLoading(true);\n  fetchUsers()\n    .then(setUsers)\n    .catch(setError)\n    .finally(() => setLoading(false));\n}, []);\n\nif (loading) return <Spinner />;\n```',
  },
  {
    id: 'react_perf_5',
    round: 11,
    roundTitle: 'Round 11 — API Calls, Asynchronous React & Architecture / Performance',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'How do you handle error state?',
    expectedKeypoints: [
      'Declare an error state: const [error, setError] = useState(null)',
      'Catch errors using try/catch or .catch() and update error state',
      'Render user-friendly error banners or retry buttons',
      'Use React Error Boundaries for catching unhandled rendering crashes',
    ],
    modelAnswer:
      'You manage error state by storing error messages or error objects in state:\n```jsx\nconst [error, setError] = useState(null);\n\ntry {\n  const res = await api.get("/data");\n} catch (err) {\n  setError(err.message || "Failed to load");\n}\n\nif (error) return <ErrorMessage message={error} onRetry={refetch} />;\n```\nFor unhandled component crashes, wrap parts of the tree in React Error Boundaries.',
  },
  {
    id: 'react_perf_6',
    round: 11,
    roundTitle: 'Round 11 — API Calls, Asynchronous React & Architecture / Performance',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is axios?',
    expectedKeypoints: [
      'Popular promise-based HTTP client library for the browser and Node.js',
      'Supports automatic JSON transformation, request/response interceptors, and request cancellations',
      'Better default error handling (rejects promises on 4xx/5xx HTTP codes)',
    ],
    modelAnswer:
      'Axios is a popular, promise-based HTTP client library. It simplifies network requests by automatically transforming JSON data, supporting global request and response interceptors, enabling request cancellation with cancel tokens / AbortController, and automatically throwing errors on 4xx/5xx HTTP status codes.',
  },
  {
    id: 'react_perf_7',
    round: 11,
    roundTitle: 'Round 11 — API Calls, Asynchronous React & Architecture / Performance',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'fetch vs axios?',
    expectedKeypoints: [
      'Built-in vs library: fetch is native to modern browsers; axios requires npm package',
      'JSON parsing: fetch requires manual res.json(); axios transforms data automatically into res.data',
      'Error handling: fetch only rejects on network failure (200 and 404/500 both resolve); axios automatically rejects HTTP errors outside 2xx',
      'Interceptors: axios has built-in interceptors for auth tokens; fetch requires manual wrappers',
    ],
    modelAnswer:
      '1. **Installation**: `fetch` is native to browsers; `axios` is an external dependency.\n2. **JSON Parsing**: `fetch` requires two steps (`const res = await fetch(); const data = await res.json()`), whereas Axios automatically parses JSON into `res.data`.\n3. **HTTP Errors**: `fetch` does not reject on 404 or 500 error responses (you must check `res.ok`); Axios rejects automatically on any non-2xx status code.\n4. **Interceptors**: Axios natively provides request/response interceptors for attaching auth headers.',
  },
  {
    id: 'react_perf_8',
    round: 11,
    roundTitle: 'Round 11 — API Calls, Asynchronous React & Architecture / Performance',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'How to handle async/await in useEffect?',
    expectedKeypoints: [
      'Never make the useEffect callback itself async: useEffect(async () => ...) is invalid because effects must return a cleanup function, not a Promise',
      'Declare an inner async function and invoke it immediately, or use an IIFE',
      'Include cleanup logic using an AbortController or isMounted flag',
    ],
    modelAnswer:
      'You cannot make the `useEffect` callback function directly `async` because React expects `useEffect` to either return nothing or return a synchronous cleanup function (not a Promise). Instead, declare an async function inside and invoke it:\n```jsx\nuseEffect(() => {\n  const controller = new AbortController();\n  const loadData = async () => {\n    try {\n      const res = await fetch("/api/items", { signal: controller.signal });\n      const json = await res.json();\n      setData(json);\n    } catch (err) {\n      if (err.name !== "AbortError") setError(err);\n    }\n  };\n  loadData();\n  return () => controller.abort();\n}, []);\n```',
  },
  {
    id: 'react_perf_9',
    round: 11,
    roundTitle: 'Round 11 — API Calls, Asynchronous React & Architecture / Performance',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is Virtual DOM?',
    expectedKeypoints: [
      'Lightweight, in-memory JavaScript representation of the actual DOM tree',
      'Maintained by React to compute UI changes without touching the slow real browser DOM directly',
    ],
    modelAnswer:
      'The Virtual DOM (VDOM) is a lightweight, in-memory JavaScript object representation of the real DOM. When state changes, React updates the Virtual DOM first, which is extremely fast because it does not involve browser repaints or reflows. React then compares the updated Virtual DOM with the previous snapshot to update only what changed in the real DOM.',
  },
  {
    id: 'react_perf_10',
    round: 11,
    roundTitle: 'Round 11 — API Calls, Asynchronous React & Architecture / Performance',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'How does Virtual DOM work?',
    expectedKeypoints: [
      '1. Render: Component state changes, generating a new Virtual DOM tree',
      '2. Diffing: React compares the new VDOM tree with the previous VDOM tree',
      '3. Reconciliation: Minimal set of differences (diffs) is calculated',
      '4. Batch update: Real DOM is updated with the exact mutations in a single batch pass',
    ],
    modelAnswer:
      'The Virtual DOM works in three stages:\n1. **Generation**: When state or props change, React re-renders components and creates a new Virtual DOM tree representation.\n2. **Diffing**: React compares this new tree with the previous tree snapshot using its heuristic O(n) diffing algorithm.\n3. **Reconciliation & Batching**: React computes the exact set of changed nodes and applies those mutations to the real browser DOM in a batch, avoiding expensive layout thrashing.',
  },
  {
    id: 'react_perf_11',
    round: 11,
    roundTitle: 'Round 11 — API Calls, Asynchronous React & Architecture / Performance',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is Reconciliation / Diffing algorithm?',
    expectedKeypoints: [
      'The algorithm React uses to diff two Virtual DOM trees to determine minimal operations',
      'Heuristic rules: Elements of different types produce entirely different trees',
      'Key prop: Elements with stable keys are matched across renders even when order changes',
      'Optimizes tree diffing complexity from O(n³) down to O(n)',
    ],
    modelAnswer:
      'Reconciliation is the process by which React updates the real DOM based on Virtual DOM diffs. Its diffing algorithm runs in linear O(n) time using two key heuristics:\n1. **Different Element Types**: If two elements have different types (e.g. `<div>` replaced with `<span>`), React tears down the old tree completely and builds the new one.\n2. **Keys in Lists**: React uses `key` props to identify which children in a list remain identical across renders, enabling it to reorder or preserve existing DOM nodes rather than recreating them.',
  },
  {
    id: 'react_perf_12',
    round: 11,
    roundTitle: 'Round 11 — API Calls, Asynchronous React & Architecture / Performance',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is Server-side rendering?',
    expectedKeypoints: [
      'Rendering React components into static HTML strings on the web server on each request',
      'Sending ready-to-view HTML directly to the browser for instant First Contentful Paint (FCP)',
      'Client then hydrates the HTML with JavaScript event listeners',
    ],
    modelAnswer:
      'Server-Side Rendering (SSR) is the process where a web server executes React components upon each incoming HTTP request, generates full HTML markup, and sends it directly to the browser. The user sees a fully rendered page immediately, and client-side JavaScript then "hydrates" the markup to attach event handlers and interactive state.',
  },
  {
    id: 'react_perf_13',
    round: 11,
    roundTitle: 'Round 11 — API Calls, Asynchronous React & Architecture / Performance',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'CSR vs SSR?',
    expectedKeypoints: [
      'CSR (Client-Side Rendering): Browser downloads empty HTML + large JS bundle; browser builds DOM; slower initial paint, faster subsequent navigation',
      'SSR (Server-Side Rendering): Server renders HTML on demand; faster initial paint, superior SEO; higher server compute load',
      'Framework examples: Vite/CRA for CSR; Next.js/Remix for SSR',
    ],
    modelAnswer:
      'The key differences are:\n1. **Initial Load & FCP**: SSR sends fully populated HTML immediately, giving faster First Contentful Paint. CSR sends a blank HTML shell and waits for client JS to download and execute.\n2. **SEO**: SSR provides crawlers with fully populated HTML content instantly, making it optimal for search engines. CSR can struggle with search engines that do not execute client JS.\n3. **Server Load**: CSR offloads rendering computation to the client’s device; SSR requires server CPU resources on every page request.',
  },
  {
    id: 'react_perf_14',
    round: 11,
    roundTitle: 'Round 11 — API Calls, Asynchronous React & Architecture / Performance',
    category: 'Technical',
    difficulty: 'Hard',
    question: 'What is React Server Components?',
    expectedKeypoints: [
      'Modern paradigm introduced in React 18/19 where components execute strictly on the server',
      'Send zero JavaScript bundle code to the client',
      'Direct server-side access to databases, filesystems, and internal microservices',
      'Interleave seamlessly with interactive Client Components ("use client")',
    ],
    modelAnswer:
      'React Server Components (RSC) are components that render exclusively on the server and send zero JavaScript to the client browser bundle. Unlike traditional SSR which sends HTML that must be hydrated with client JS, RSC sends a serialized UI stream. They can query databases and backend services directly, radically decreasing client bundle sizes and eliminating client-side API waterfall delays.',
  },
  {
    id: 'react_perf_15',
    round: 11,
    roundTitle: 'Round 11 — API Calls, Asynchronous React & Architecture / Performance',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'How do you optimize React performance?',
    expectedKeypoints: [
      '1. Code splitting using React.lazy and Suspense to minimize initial bundle size',
      '2. Memoization using React.memo, useMemo, and useCallback',
      '3. Windowing/virtualization for long lists (react-window / tanstack-virtual)',
      '4. Keeping state localized to prevent wide parent re-renders',
      '5. Optimizing asset sizes and utilizing production builds',
    ],
    modelAnswer:
      'You optimize React performance through several techniques:\n1. **Code Splitting**: Dynamically import routes and heavy dialogs using `React.lazy()` and `<Suspense>`.\n2. **Memoization**: Wrap costly leaf components in `React.memo` and expensive calculations in `useMemo`.\n3. **List Virtualization**: Render only visible items for large lists using `react-window`.\n4. **State Colocation**: Keep state as close to where it is used as possible to limit re-render scope.\n5. **Image & Bundle Optimization**: Use modern image formats and tree-shakable packages.',
  },
  {
    id: 'react_perf_16',
    round: 11,
    roundTitle: 'Round 11 — API Calls, Asynchronous React & Architecture / Performance',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'How do you reduce unnecessary re-renders?',
    expectedKeypoints: [
      '1. Wrap functional components in React.memo with stable props',
      '2. Memoize callbacks using useCallback and expensive derived data using useMemo',
      '3. Lift state down (state colocation) instead of storing everything in top-level state',
      '4. Pass components as children to leverage composition and isolate re-renders',
      '5. Split large context providers into separate contexts to prevent consumer re-render spam',
    ],
    modelAnswer:
      'To reduce unnecessary re-renders:\n1. **Component Memoization**: Use `React.memo` so child components only re-render when their props change.\n2. **Stable References**: Use `useCallback` for function props and `useMemo` for object/array props passed to memoized children.\n3. **State Colocation**: Move state down into the lowest component that actually needs it.\n4. **Component Composition**: Pass children as JSX (`<Container><Child /></Container>`), so `Container` re-rendering does not re-execute `Child`.\n5. **Context Splitting**: Separate frequently changing context values from static ones so consumers only subscribe to what they use.',
  },
];
