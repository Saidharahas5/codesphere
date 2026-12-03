export interface PhpInterviewQuestion {
  id: string;
  round: number;
  roundTitle: string;
  category: 'Technical' | 'HR / Behavioral';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  question: string;
  expectedKeypoints: string[];
  modelAnswer: string;
  codeSnippet?: string;
}

export interface PhpInterviewRoundMeta {
  round: number;
  title: string;
  shortTitle: string;
  category: 'Technical' | 'HR / Behavioral';
  description: string;
}

export const PHP_INTERVIEW_ROUNDS: PhpInterviewRoundMeta[] = [
  {
    round: 1,
    title: 'Round 1 — HR & Behavioral Interview',
    shortTitle: 'HR & Behavioral',
    category: 'HR / Behavioral',
    description: 'Foundational recruiter and behavioral questions tailored for backend PHP and full-stack software engineers.',
  },
  {
    round: 2,
    title: 'Round 2 — PHP Basics & Web Architecture',
    shortTitle: 'PHP Basics',
    category: 'Technical',
    description: 'PHP execution lifecycle, server-side processing, HTML vs PHP, JavaScript vs PHP, and PHP 8.x modern release features.',
  },
  {
    round: 3,
    title: 'Round 3 — Variables, Data Types & Superglobals',
    shortTitle: 'Variables & Superglobals',
    category: 'Technical',
    description: 'Data types, type casting, NULL, const vs define(), and superglobals ($_GET, $_POST, $GLOBALS, $_SERVER, $_SESSION).',
  },
  {
    round: 4,
    title: 'Round 4 — Operators & Control Statements',
    shortTitle: 'Operators & Control Flow',
    category: 'Technical',
    description: 'Arithmetic/comparison/logical operators, spaceship (<=>) & null-coalescing (??), if-elseif-else, switch, and loops (for, while, do-while, foreach).',
  },
  {
    round: 5,
    title: 'Round 5 — Functions, Closures & Scope',
    shortTitle: 'Functions & Scope',
    category: 'Technical',
    description: 'Custom functions, parameters, return types, recursion, anonymous/arrow functions (fn()), and variable scoping (local, global, static).',
  },
  {
    round: 6,
    title: 'Round 6 — Arrays & String Manipulation',
    shortTitle: 'Arrays & Strings',
    category: 'Technical',
    description: 'Indexed, associative, and multidimensional arrays, array functions (map, filter, reduce, merge, in_array), and string utilities.',
  },
  {
    round: 7,
    title: 'Round 7 — Object-Oriented Programming (OOP) in PHP',
    shortTitle: 'OOP in PHP',
    category: 'Technical',
    description: 'Classes, objects, constructor/destructor, encapsulation, inheritance, polymorphism, abstraction, interfaces, traits, and access modifiers.',
  },
  {
    round: 8,
    title: 'Round 8 — Database, MySQL, MySQLi & PDO',
    shortTitle: 'Database & PDO',
    category: 'Technical',
    description: 'MySQL connections, MySQLi vs PDO, prepared statements, parameterized queries, and preventing SQL injection.',
  },
  {
    round: 9,
    title: 'Round 9 — Forms, Sessions, Cookies & Web Security',
    shortTitle: 'Security & State',
    category: 'Technical',
    description: 'Form processing & validation, GET vs POST, sessions vs cookies, password hashing (password_hash/verify), and XSS/CSRF mitigation.',
  },
  {
    round: 10,
    title: 'Round 10 — High-Frequency Coding & Problem Solving',
    shortTitle: 'Coding Challenges',
    category: 'Technical',
    description: 'Crucial algorithmic and practical PHP challenges (palindrome, string reversal, anagrams, prime check, array deduplication, CRUD).',
  },
];

export const PHP_MOCK_INTERVIEW_QUESTIONS: PhpInterviewQuestion[] = [
  // ==========================================
  // ROUND 1: HR & BEHAVIORAL (Questions 1 - 5)
  // ==========================================
  {
    id: 'php-hr-1',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Interview',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'Tell me about yourself.',
    expectedKeypoints: [
      'Concise professional summary emphasizing backend web development and PHP ecosystem experience (e.g. PHP 8.x, Laravel, Symfony, or WordPress/WooCommerce).',
      'Mention strong engineering capabilities in relational database design (MySQL/PostgreSQL), RESTful API development, and secure web architectures.',
      'Highlight concrete performance and business impact (e.g., query optimization, caching with Redis, reducing latency).',
      'Express motivation for joining the specific organization and tackling their scale.',
    ],
    modelAnswer:
      'I am a Backend Software Engineer with a deep focus on PHP and modern web architectures. Over the past few years, I have engineered scalable web applications, RESTful microservices, and high-traffic database backends using PHP 8.x, modern MVC frameworks like Laravel, and MySQL. My day-to-day focus centers around writing clean, testable, object-oriented code, designing secure data access layers with PDO and prepared statements, and optimizing database performance with indexing and caching strategies. In my last role, I refactored an asynchronous payment and notification subsystem, reducing checkout response times by 38% and eliminating redundant queries. I am enthusiastic about this opportunity because your company values robust software engineering, scalable infrastructure, and customer-first digital products.',
  },
  {
    id: 'php-hr-2',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Interview',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'Why should we hire you?',
    expectedKeypoints: [
      'Blend of deep core PHP expertise and solid grasp of modern software principles (SOLID, design patterns, clean code).',
      'Strong security mindset: proactive prevention of SQL Injection, XSS, CSRF, and timing attacks.',
      'Demonstrated track record of delivering reliable features on schedule while maintaining high code quality.',
      'Collaborative team player who communicates clearly across cross-functional engineering and product teams.',
    ],
    modelAnswer:
      'You should hire me because I combine rigorous core PHP knowledge with modern software engineering standards. While many developers know basic PHP syntax, I focus on building maintainable, secure, and performant backends. I have extensive hands-on experience designing normalized relational schemas, implementing robust authentication with bcrypt/Argon2id, preventing vulnerabilities like SQL injection and XSS, and designing clean APIs following SOLID principles. Furthermore, I thrive in collaborative agile teams, actively conduct constructive code reviews, and consistently focus on delivering business value with reliability and speed.',
  },
  {
    id: 'php-hr-3',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Interview',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'What are your strengths and weaknesses?',
    expectedKeypoints: [
      'Strengths: Robust database optimization, clean OOP architecture, defensive security practices, rapid debugging and profiling.',
      'Weakness: Tendency to spend too much time refactoring legacy modules into pure modern design patterns before validating immediate scope.',
      'Growth / Solution: Practicing strict timeboxing, scoping MVP milestones, and aligning refactoring efforts with business priority.',
    ],
    modelAnswer:
      'My key technical strengths are deep knowledge of PHP internals, defensive security practices, and database optimization. I excel at diagnosing slow queries, refactoring monolithic controllers into clean service layers, and securing authentication flows. On the behavioral side, I communicate proactively and take pride in mentoring colleagues. As for a weakness, I sometimes have an inclination to over-refactor legacy legacy code when fixing a localized bug. To address this, I now practice strict scoping and timeboxing: I ensure the immediate bug or feature meets all unit tests first, log tech debt items into Jira with quantifiable impact, and schedule dedicated refactoring sprints in agreement with the product team.',
  },
  {
    id: 'php-hr-4',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Interview',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'Why do you want to join our company?',
    expectedKeypoints: [
      'Specific appreciation for the company’s domain, web architecture, tech stack, and user base.',
      'Alignment with their engineering culture (test-driven development, continuous delivery, high uptime).',
      'Desire to solve complex technical scalability problems that match your PHP background.',
    ],
    modelAnswer:
      'I want to join your team because your company has built an exceptional reputation for delivering mission-critical, high-availability web services. I follow your engineering team’s work and admire how you handle high traffic spikes while maintaining seamless user experiences. The opportunity to contribute to your core backend systems using modern PHP, contribute to architectural decisions, and collaborate with a talented engineering team directly aligns with where I want to take my career. I am eager to apply my background in scalable APIs, query optimization, and defensive security to help accelerate your roadmap.',
  },
  {
    id: 'php-hr-5',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Interview',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'Where do you see yourself in 5 years?',
    expectedKeypoints: [
      'Progression from Senior Backend Engineer toward Lead Engineer or Technical Architect.',
      'Deep mastery in high-throughput distributed systems, microservices, cloud-native deployments, and container orchestration.',
      'Guiding architectural roadmaps, establishing engineering standards, and mentoring junior to mid-level engineers.',
    ],
    modelAnswer:
      'In five years, I see myself as a Lead Backend Architect or Engineering Manager, driving foundational architecture decisions for high-throughput distributed systems. On the technical side, I want to deepen my expertise in cloud-native infrastructure, asynchronous event streaming (such as Kafka or RabbitMQ), and microservice boundaries around PHP and other server-side services. On the leadership side, I want to foster a culture of engineering excellence, champion automated testing and CI/CD pipelines, and mentor the next generation of engineers.',
  },

  // ==========================================
  // ROUND 2: PHP BASICS & ARCHITECTURE (Questions 6 - 15)
  // ==========================================
  {
    id: 'php-basics-6',
    round: 2,
    roundTitle: 'Round 2 — PHP Basics & Web Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is PHP?',
    expectedKeypoints: [
      'PHP stands for "PHP: Hypertext Preprocessor" (a recursive acronym).',
      'Open-source, server-side scripting language primarily designed for web development.',
      'Can be embedded directly into HTML files.',
      'Executes on the server, generates dynamic HTML/JSON, and sends the response back to the client browser.',
    ],
    modelAnswer:
      'PHP is a widely-used, open-source server-side scripting language specially tailored for web development. Created by Rasmus Lerdorf in 1994, it stands recursively for "PHP: Hypertext Preprocessor". When a client requests a `.php` file, the web server (Apache/Nginx via PHP-FPM) parses and executes the PHP code on the server, interacts with databases, and delivers rendered HTML or JSON payloads back to the client browser without exposing the server-side source code.',
    codeSnippet: '<?php\n  // Basic PHP script outputting dynamic content\n  $greeting = "Welcome to Modern PHP!";\n  echo $greeting;\n?>',
  },
  {
    id: 'php-basics-7',
    round: 2,
    roundTitle: 'Round 2 — PHP Basics & Web Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What does PHP stand for?',
    expectedKeypoints: [
      'Originally stood for "Personal Home Page" tools when created in 1994.',
      'Now formally stands for "PHP: Hypertext Preprocessor" (recursive acronym).',
      'Reflects its evolved purpose as a full-fledged enterprise server-side language.',
    ],
    modelAnswer:
      'Historically, PHP stood for "Personal Home Page" when it was first created in 1994 as a set of Common Gateway Interface (CGI) binaries. However, as it evolved into an enterprise programming language, its meaning was changed to the recursive acronym "PHP: Hypertext Preprocessor".',
  },
  {
    id: 'php-basics-8',
    round: 2,
    roundTitle: 'Round 2 — PHP Basics & Web Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are the main features of PHP?',
    expectedKeypoints: [
      'Server-side execution: Code runs entirely on the host server.',
      'Platform independent: Runs on Linux, Windows, macOS, Unix with Apache, Nginx, or Caddy.',
      'Database integration: Native support for MySQL, PostgreSQL, SQLite, Oracle, and MongoDB.',
      'Open source and zero licensing cost.',
      'High performance in modern versions (Zend Engine 4 with JIT compiler in PHP 8).',
      'Rich ecosystem: Composer package manager, Packagist, and robust frameworks (Laravel, Symfony).',
    ],
    modelAnswer:
      'The core features of PHP include:\n1. Server-Side Execution: Securely processes business logic and data on the server before transmitting results to the client.\n2. Cross-Platform Portability: Runs seamlessly on Linux, Windows, and macOS, compatible with Apache, Nginx, and IIS.\n3. Native Database Connectivity: First-class drivers via PDO and MySQLi for virtually all relational and NoSQL engines.\n4. Modern OOP & Typing: Robust typing system with union types, intersection types, enums, attributes, and traits.\n5. High Speed & JIT: PHP 7/8 brought 3x performance gains and a Just-In-Time (JIT) compiler.\n6. Thriving Ecosystem: Composer dependency manager and industry-standard frameworks like Laravel and Symfony.',
  },
  {
    id: 'php-basics-9',
    round: 2,
    roundTitle: 'Round 2 — PHP Basics & Web Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Why is PHP used for web development?',
    expectedKeypoints: [
      'Powers ~75% of websites with known server-side languages (including WordPress, Wikipedia, Slack backends).',
      'Low barrier to entry with high ceiling for enterprise scale.',
      'Fast development velocity and seamless database integration.',
      'Massive ecosystem of battle-tested open-source packages and frameworks.',
      'Cost-effective hosting on standard shared, VPS, containerized, and serverless architectures.',
    ],
    modelAnswer:
      'PHP is ubiquitous in web development because it was purpose-built for the web. It handles request lifecycles, HTTP headers, cookies, sessions, form payloads, and database connectivity natively without needing third-party libraries for basic web tasks. It powers nearly three-quarters of the web due to popular Content Management Systems like WordPress, Drupal, and Magento, as well as enterprise applications running on Laravel and Symfony. Its combination of rapid development turnaround, cost-effective hosting, and extensive community support makes it ideal for web solutions.',
  },
  {
    id: 'php-basics-10',
    round: 2,
    roundTitle: 'Round 2 — PHP Basics & Web Architecture',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are the advantages and disadvantages of PHP?',
    expectedKeypoints: [
      'Advantages: Free & open source, vast community, rapid prototyping, built-in session/cookie handling, Composer ecosystem, continuous performance improvements (PHP 8.x).',
      'Disadvantages: Historical legacy baggage (inconsistent function naming e.g., strlen vs str_replace vs in_array), synchronous shared-nothing execution model by default (though FrankenPHP/Swoole change this), dynamically typed origins can allow bugs if strict types are not enforced.',
    ],
    modelAnswer:
      'Advantages of PHP:\n- Cost & Ecosystem: Completely free with thousands of packages on Packagist via Composer.\n- Database & Web Native: Built-in handling of requests, sessions, and database connections.\n- Performance: PHP 8 introduced JIT compilation and significantly reduced memory usage.\n- Fast Time-to-Market: Rapid feature turnaround compared to heavier compiled enterprise stacks.\n\nDisadvantages of PHP:\n- Legacy Inconsistencies: Function naming and argument ordering in standard library can be inconsistent (e.g., `in_array($needle, $haystack)` vs `strpos($haystack, $needle)`).\n- Shared-Nothing Architecture: Every HTTP request re-boots the application from scratch by default (unless using persistent application runtimes like FrankenPHP, Octane, or RoadRunner).\n- Historical Reputation: Poorly structured legacy PHP 4/5 code in older codebases created negative stereotypes, though modern PHP 8 is strictly typed and clean.',
  },
  {
    id: 'php-basics-11',
    round: 2,
    roundTitle: 'Round 2 — PHP Basics & Web Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Is PHP frontend or backend?',
    expectedKeypoints: [
      'PHP is strictly a backend (server-side) programming language.',
      'It executes entirely on the web server before the response reaches the client.',
      'The browser never sees or executes PHP code; it only receives the resulting HTML, CSS, JavaScript, or JSON.',
    ],
    modelAnswer:
      'PHP is strictly a backend (server-side) language. It executes exclusively on the web server. When a user navigates to a PHP page, the PHP engine processes database queries, evaluates authorization logic, and renders an output (typically HTML or JSON). That rendered output is sent over HTTP to the client. The web browser only receives and executes the frontend assets (HTML, CSS, JavaScript); it never sees or runs the underlying PHP code.',
  },
  {
    id: 'php-basics-12',
    round: 2,
    roundTitle: 'Round 2 — PHP Basics & Web Architecture',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'How does PHP work behind the scenes?',
    expectedKeypoints: [
      'Client initiates an HTTP request (browser -> Nginx/Apache).',
      'Web server passes the request to PHP FastCGI Process Manager (PHP-FPM) via FastCGI protocol.',
      'Zend Engine lexes (tokenizes), parses (AST), and compiles the PHP script into Opcodes.',
      'Opcache stores compiled opcodes in shared memory so subsequent requests skip compilation.',
      'Zend Virtual Machine executes the opcodes, interacts with databases, and returns the output stream.',
      'Web server sends the generated HTTP response back to the client, and worker memory is recycled.',
    ],
    modelAnswer:
      'When a user requests a PHP web page:\n1. The web server (e.g., Nginx or Apache) intercepts the HTTP request.\n2. Nginx forwards the request to PHP-FPM (FastCGI Process Manager) over a Unix socket or TCP port.\n3. The Zend Engine processes the script: Lexical analysis generates tokens, syntax parsing creates an Abstract Syntax Tree (AST), and the compiler generates Opcodes.\n4. If OPcache is enabled, compiled opcodes are cached in shared RAM, skipping the compilation phase for subsequent requests.\n5. The Zend VM executes the opcodes, running business logic and querying databases.\n6. The generated response (HTML or JSON) is streamed back through Nginx to the browser, and PHP tears down the request context.',
  },
  {
    id: 'php-basics-13',
    round: 2,
    roundTitle: 'Round 2 — PHP Basics & Web Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is the difference between PHP and HTML?',
    expectedKeypoints: [
      'HTML is a client-side markup language used to structure content on a webpage.',
      'PHP is a server-side programming language used to execute dynamic business logic.',
      'HTML is static and interpreted by the browser; PHP is dynamic and executed on the web server.',
      'PHP can dynamically generate and embed HTML markup.',
    ],
    modelAnswer:
      'HTML is a static, client-side markup language that defines the structure and presentation of web pages directly in the user’s browser. It has no logic, loops, or database capabilities.\nPHP is a dynamic, server-side programming language capable of executing conditional statements, loops, database transactions, and cryptographic operations. PHP code runs on the server to dynamically generate and customize HTML content before it ever reaches the user’s browser.',
    codeSnippet: '<!-- HTML with embedded dynamic PHP -->\n<h1>Welcome to our Store</h1>\n<p>Today is: <?php echo date("l, F j, Y"); ?></p>',
  },
  {
    id: 'php-basics-14',
    round: 2,
    roundTitle: 'Round 2 — PHP Basics & Web Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is the difference between PHP and JavaScript?',
    expectedKeypoints: [
      'Execution environment: PHP executes on the server; JavaScript traditionally executes in the browser (though Node.js runs on server too).',
      'PHP handles database connections, filesystem access, sessions, and secure server credentials.',
      'JavaScript handles client-side DOM manipulation, user interactions, animations, and SPA rendering.',
      'Concurrency model: PHP uses synchronous process/worker architecture by default; JS uses an asynchronous event loop.',
    ],
    modelAnswer:
      'The primary difference lies in their operational domains:\n1. Execution: PHP runs on the server (backend) before a page loads; JavaScript primarily runs inside the client browser (frontend) to handle interactive UI changes and animations.\n2. Access & Security: PHP has direct access to the server’s local filesystem, protected database credentials, and server environment variables. Client-side JavaScript has zero access to the server’s private files.\n3. Concurrency: PHP traditionally uses a multi-process/thread shared-nothing model per request; JavaScript uses a single-threaded asynchronous non-blocking event loop.',
  },
  {
    id: 'php-basics-15',
    round: 2,
    roundTitle: 'Round 2 — PHP Basics & Web Architecture',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is the latest version of PHP, and what are its major features?',
    expectedKeypoints: [
      'Current modern major release line is PHP 8.x (PHP 8.2 and 8.3 / 8.4).',
      'PHP 8.0+: Just-In-Time (JIT) compilation, Named Arguments, Match Expression, Nullsafe operator (?->), Union Types, Constructor Property Promotion.',
      'PHP 8.1+: Enums, Readonly properties, Fibers (lightweight concurrency), First-class callable syntax.',
      'PHP 8.2+: Readonly classes, Disjunctive Normal Form (DNF) types, null/false/true as standalone types.',
      'PHP 8.3+: Typed class constants, dynamic class constant fetch, json_validate() function.',
    ],
    modelAnswer:
      'The modern standard for PHP is the **PHP 8.x** series (currently PHP 8.2, 8.3, and 8.4). PHP 8 introduced transformative features:\n- JIT (Just-In-Time) Compiler: Dramatic performance boosts for compute-heavy tasks.\n- Constructor Property Promotion: Eliminates boilerplate constructor assignments.\n- Match Expression: A stricter, expression-based upgrade to `switch`.\n- Nullsafe Operator (`?->`): Safe method/property access without nested null checks.\n- Enums & Readonly Classes: Strict data modeling without external libraries.\n- Fibers: Core support for non-blocking asynchronous concurrency.\n- Built-in utilities like `json_validate()` for memory-efficient JSON checks.',
    codeSnippet: '<?php\n// Modern PHP 8.2/8.3 syntax\nreadonly class UserDTO {\n    public function __construct(\n        public int $id,\n        public string $name,\n        public string|null $email = null // Union type\n    ) {}\n}\n\n$user = new UserDTO(1, "Alex");\necho $user?->name; // Nullsafe operator\n?>',
  },

  // ==========================================
  // ROUND 3: VARIABLES, DATA TYPES & SUPERGLOBALS (Questions 16 - 25)
  // ==========================================
  {
    id: 'php-types-16',
    round: 3,
    roundTitle: 'Round 3 — Variables, Data Types & Superglobals',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do you declare a variable in PHP?',
    expectedKeypoints: [
      'Variables start with a dollar sign ($) followed by the variable name.',
      'Must begin with a letter or an underscore (_), never a number.',
      'Can only contain alphanumeric characters and underscores ($var1, $_user).',
      'Variable names are case-sensitive ($age is different from $Age).',
      'PHP is dynamically typed by default (no explicit type prefix required for variables).',
    ],
    modelAnswer:
      'In PHP, a variable is declared using a dollar sign (`$`) followed by the variable name, such as `$userName = "Alice";`. Variable names must start with a letter or an underscore, followed by any combination of alphanumeric characters and underscores. They cannot start with a digit. Variable names are case-sensitive (`$name` and `$Name` are distinct). Because PHP is dynamically typed, the variable automatically takes on the type of the value assigned to it.',
    codeSnippet: '<?php\n$userName = "John Doe"; // string\n$userAge = 29;          // integer\n$_isAdmin = true;       // boolean\n$price = 49.99;         // float\n?>',
  },
  {
    id: 'php-types-17',
    round: 3,
    roundTitle: 'Round 3 — Variables, Data Types & Superglobals',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are the data types in PHP?',
    expectedKeypoints: [
      'Scalar types: int, float (double), string, bool.',
      'Compound types: array, object, callable, iterable.',
      'Special types: resource (external handle like file or DB connection), NULL.',
      'Inspect types with gettype(), var_dump(), and is_*() functions.',
    ],
    modelAnswer:
      'PHP supports ten data types grouped into three categories:\n1. Scalar (Primitive) Types:\n   - `int`: Whole numbers (`42`, `-5`).\n   - `float` (double): Fractional numbers (`3.14`).\n   - `string`: Text sequences (`"Hello"`).\n   - `bool`: Booleans (`true` or `false`).\n2. Compound Types:\n   - `array`: Ordered maps of key-value pairs.\n   - `object`: Instances of defined classes.\n   - `callable`: Functions that can be called dynamically.\n   - `iterable`: Any array or object implementing Traversable.\n3. Special Types:\n   - `resource`: Holds references to external resources (e.g., file pointers `fopen()` or database streams).\n   - `null`: A variable with no value assigned.',
    codeSnippet: '<?php\n$age = 25;\n$pi = 3.14159;\n$name = "Sarah";\n$active = true;\n$hobbies = ["reading", "coding"];\n$emptyVal = null;\n\nvar_dump($age, $pi, $name, $active, $hobbies, $emptyVal);\n?>',
  },
  {
    id: 'php-types-18',
    round: 3,
    roundTitle: 'Round 3 — Variables, Data Types & Superglobals',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is the difference between == and === in PHP?',
    expectedKeypoints: [
      '== is loose (equality) comparison: converts types before comparing (type coercion).',
      '=== is strict (identical) comparison: compares BOTH value and data type without coercion.',
      'Examples: "10" == 10 is TRUE; "10" === 10 is FALSE.',
      '0 == false is TRUE; 0 === false is FALSE.',
      'Always prefer === in modern PHP to prevent security pitfalls and unexpected edge cases.',
    ],
    modelAnswer:
      'The difference lies in type checking:\n- `==` (Loose Equality): Checks if two values are equal after performing type coercion. If the operands have different types, PHP automatically converts them (e.g., `"10" == 10` evaluates to `true`).\n- `===` (Strict Identical): Checks if both the value AND the data type are identical. No type conversion occurs (e.g., `"10" === 10` evaluates to `false`).\nIn modern PHP development, `===` is strongly recommended to prevent bugs and security vulnerabilities (such as loose comparison bypasses in authentication or hash checks).',
    codeSnippet: '<?php\n$strVal = "5";\n$intVal = 5;\n\nvar_dump($strVal == $intVal);  // bool(true) - loose equality\nvar_dump($strVal === $intVal); // bool(false) - different types\n\nvar_dump(0 == "hello");        // In PHP 8+, this is bool(false)!\nvar_dump(0 === false);         // bool(false)\n?>',
  },
  {
    id: 'php-types-19',
    round: 3,
    roundTitle: 'Round 3 — Variables, Data Types & Superglobals',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is type casting in PHP?',
    expectedKeypoints: [
      'Explicit conversion of a variable from one data type to another.',
      'Syntax: Place target type in parentheses before the variable (e.g., (int)$var, (string)$var).',
      'Available cast operators: (int)/(integer), (bool)/(boolean), (float)/(double), (string), (array), (object), (unset).',
      'Functions settype() and intval(), floatval(), strval() provide alternative programmatic casting.',
    ],
    modelAnswer:
      'Type casting in PHP is the explicit conversion of a variable from its current data type to another type. It is performed by prefixing the variable with the desired data type enclosed in parentheses:\n- `(int)` or `(integer)`: Casts to integer.\n- `(string)`: Casts to string.\n- `(float)`: Casts to floating-point.\n- `(bool)` or `(boolean)`: Casts to boolean.\n- `(array)`: Casts to array.\n- `(object)`: Casts to stdClass object.',
    codeSnippet: '<?php\n$numericStr = "105.75";\n$integerVal = (int)$numericStr;   // 105 (truncated)\n$floatVal   = (float)$numericStr; // 105.75\n\n$zeroVal = 0;\n$boolVal = (bool)$zeroVal;        // false\n\n$single = "Admin";\n$arrVal = (array)$single;         // ["Admin"]\n?>',
  },
  {
    id: 'php-types-20',
    round: 3,
    roundTitle: 'Round 3 — Variables, Data Types & Superglobals',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is NULL in PHP?',
    expectedKeypoints: [
      'NULL is a special data type that can have only one value: NULL (case-insensitive).',
      'Represents a variable with no value or uninitialized state.',
      'A variable is NULL if: assigned the constant NULL, unset using unset(), or not yet defined.',
      'Check using is_null($var) or $var === null.',
    ],
    modelAnswer:
      '`NULL` is a special data type in PHP representing a variable with no value. It is case-insensitive (`null`, `NULL`, `Null`). A variable evaluates to `NULL` if it has been explicitly assigned `null`, has not yet been assigned any value, or has been destroyed using `unset()`. You can test for `NULL` using `is_null($var)` or the strict identity operator `$var === null`.',
    codeSnippet: '<?php\n$val = null;\nvar_dump(is_null($val)); // bool(true)\n\n$active = "yes";\nunset($active);\nvar_dump($active === null); // bool(true) with warning\n?>',
  },
  {
    id: 'php-types-21',
    round: 3,
    roundTitle: 'Round 3 — Variables, Data Types & Superglobals',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a constant in PHP?',
    expectedKeypoints: [
      'An identifier for a simple value that CANNOT be changed or redefined during script execution.',
      'Constants do not use a leading dollar sign ($).',
      'By convention, constant names are written in UPPERCASE.',
      'Globally accessible throughout the entire script without needing the global keyword.',
    ],
    modelAnswer:
      'A constant in PHP is an identifier representing a value that cannot be altered or redefined once set during script execution. Unlike variables, constants do not begin with a dollar sign (`$`). By convention, constant names are written in all uppercase with underscores (e.g., `APP_VERSION`). Constants have global scope by default, meaning they can be accessed anywhere inside functions and classes without needing the `global` keyword.',
    codeSnippet: '<?php\ndefine("SITE_URL", "https://example.com");\nconst APP_NAME = "Enterprise Portal";\n\necho SITE_URL . " - " . APP_NAME;\n// SITE_URL = "https://new.com"; // Error: Cannot reassign constants\n?>',
  },
  {
    id: 'php-types-22',
    round: 3,
    roundTitle: 'Round 3 — Variables, Data Types & Superglobals',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between const and define() in PHP.',
    expectedKeypoints: [
      'const is a language construct evaluated at compile time; define() is a function evaluated at runtime.',
      'const can be used inside class definitions (class constants); define() cannot be used inside class definitions.',
      'define() can be called inside conditional statements (if blocks) or loops; const cannot be inside conditional blocks at global scope.',
      'define() accepts dynamic expressions for constant names; const requires a static literal identifier.',
    ],
    modelAnswer:
      'Key differences between `const` and `define()`:\n1. Execution Timing: `const` is evaluated at compile time, whereas `define()` is evaluated at runtime.\n2. Class Scope: `const` can be declared inside classes (`public const MAX = 100;`), whereas `define()` cannot be used inside class definitions.\n3. Conditional Declarations: `define()` can be defined dynamically inside `if` statements (e.g., `if (!defined("ENV")) define("ENV", "prod");`), whereas `const` cannot be declared inside conditional blocks in global scope.\n4. Dynamic Names: `define()` allows dynamic constant names created via string concatenation; `const` requires a static token.',
    codeSnippet: '<?php\n// Runtime conditional definition\nif ($isDev) {\n    define("API_ENDPOINT", "https://dev.api.local");\n}\n\n// Compile-time class constant\nclass Config {\n    public const TIMEOUT = 30; // Supported by const\n}\necho Config::TIMEOUT;\n?>',
  },
  {
    id: 'php-types-23',
    round: 3,
    roundTitle: 'Round 3 — Variables, Data Types & Superglobals',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are superglobal variables in PHP?',
    expectedKeypoints: [
      'Predefined, built-in global associative arrays available in all scopes throughout a PHP script without needing global $var.',
      'The 9 superglobals: $GLOBALS, $_SERVER, $_GET, $_POST, $_FILES, $_COOKIE, $_SESSION, $_REQUEST, $_ENV.',
      'Provide access to client request data, server environments, file uploads, and session stores.',
    ],
    modelAnswer:
      'Superglobals in PHP are predefined associative arrays provided by the PHP runtime that are always accessible in all scopes (globally, inside functions, methods, and classes) without requiring the `global` keyword. The nine superglobals are:\n1. `$GLOBALS`: References all global variables.\n2. `$_SERVER`: Headers, paths, script locations, and host details.\n3. `$_GET`: Variables passed via URL query strings.\n4. `$_POST`: Variables passed via HTTP POST request bodies.\n5. `$_FILES`: File uploads metadata.\n6. `$_COOKIE`: HTTP cookie variables.\n7. `$_SESSION`: Session variables stored on the server.\n8. `$_REQUEST`: Combined contents of `$_GET`, `$_POST`, and `$_COOKIE`.\n9. `$_ENV`: Server environment variables.',
  },
  {
    id: 'php-types-24',
    round: 3,
    roundTitle: 'Round 3 — Variables, Data Types & Superglobals',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is $GLOBALS in PHP?',
    expectedKeypoints: [
      'An associative array containing references to all variables currently defined in the global scope of the script.',
      'Variable names are the keys of the array ($GLOBALS[\'x\']).',
      'Allows inspecting or modifying global variables from within functions without declaring global $x.',
      'PHP 8.1 made $GLOBALS a read-only copy of global symbols for specific direct-assignment operations to prevent symbol table corruption.',
    ],
    modelAnswer:
      '`$GLOBALS` is a superglobal array that contains references to all variables defined in the global scope of the executing script. The variable names serve as the array keys (e.g., `$x` is accessed as `$GLOBALS[\'x\']`). It provides an alternative to using the `global $var;` keyword inside function scopes to read and mutate variables from the outer script.',
    codeSnippet: '<?php\n$counter = 10;\n\nfunction incrementCounter() {\n    // Access global variable without the "global" keyword\n    $GLOBALS[\'counter\'] += 5;\n}\n\nincrementCounter();\necho $counter; // 15\n?>',
  },
  {
    id: 'php-types-25',
    round: 3,
    roundTitle: 'Round 3 — Variables, Data Types & Superglobals',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are $_GET and $_POST in PHP?',
    expectedKeypoints: [
      '$_GET: Superglobal array collecting data sent in the URL query string (e.g., page.php?id=10). Visible in address bar, cached by browsers, character limit (~2048 chars), used for idempotent data retrieval.',
      '$_POST: Superglobal array collecting data sent via the HTTP POST request body. Invisible in URL, no strict length limit, used for state-changing operations (form submissions, logins, file uploads).',
      'Never trust raw $_GET or $_POST data without input validation and sanitization.',
    ],
    modelAnswer:
      '- `$_GET`: Collects variables passed in the URL query string (e.g., `script.php?category=books&page=2`). Data is visible in the browser address bar, bookmarked, cached, and has length constraints. It should be used exclusively for idempotent requests that retrieve data without modifying server state.\n- `$_POST`: Collects variables passed within the HTTP POST request body (e.g., HTML forms submitted with `method="POST"`). Data is not exposed in the URL, supports large payloads and file uploads, and is used for operations that create or alter data (such as user registration or payments). Both arrays must always be sanitized and validated before use.',
    codeSnippet: '<?php\n// Accessing GET parameter safely with null-coalescing\n$page = $_GET[\'page\'] ?? 1;\n\n// Accessing POST data safely\nif ($_SERVER[\'REQUEST_METHOD\'] === \'POST\') {\n    $email = filter_input(INPUT_POST, \'email\', FILTER_VALIDATE_EMAIL);\n}\n?>',
  },

  // ==========================================
  // ROUND 4: OPERATORS & CONTROL STATEMENTS (Questions 26 - 35)
  // ==========================================
  {
    id: 'php-ops-26',
    round: 4,
    roundTitle: 'Round 4 — Operators & Control Statements',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are arithmetic operators in PHP?',
    expectedKeypoints: [
      'Addition (+), Subtraction (-), Multiplication (*), Division (/).',
      'Modulus (%) returns remainder after integer division.',
      'Exponentiation (**) raises a number to the power of an exponent.',
      'Negation (-$a) and identity (+$a).',
    ],
    modelAnswer:
      'Arithmetic operators perform mathematical calculations in PHP:\n- `+`: Addition (`$a + $b`)\n- `-`: Subtraction (`$a - $b`)\n- `*`: Multiplication (`$a * $b`)\n- `/`: Division (`$a / $b`)\n- `%`: Modulus / remainder (`$a % $b`)\n- `**`: Exponentiation (`$a ** $b`, introduced in PHP 5.6)',
    codeSnippet: '<?php\n$a = 10;\n$b = 3;\n\necho $a + $b;  // 13\necho $a / $b;  // 3.3333333333333\necho $a % $b;  // 1\necho $a ** $b; // 1000 (10^3)\n?>',
  },
  {
    id: 'php-ops-27',
    round: 4,
    roundTitle: 'Round 4 — Operators & Control Statements',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are comparison operators in PHP, and what is the spaceship operator (<=>)?',
    expectedKeypoints: [
      'Equality: == (loose), === (strict identical), != or <> (loose unequal), !== (strict not identical).',
      'Relational: <, >, <=, >=.',
      'Null coalescing: ?? and null coalescing assignment (??=).',
      'Spaceship operator (<=>): Combined comparison operator introduced in PHP 7. Returns -1 if left < right, 0 if left == right, 1 if left > right. Ideal for usort() callback comparisons.',
    ],
    modelAnswer:
      'Comparison operators compare two values and return a boolean or integer:\n- Equality: `==`, `===`, `!=`, `!==`\n- Relational: `<`, `>`, `<=`, `>=`\n- Spaceship Operator (`<=>`): Introduced in PHP 7, it performs three-way comparison:\n  - Returns `-1` if the left operand is less than the right operand.\n  - Returns `0` if both operands are equal.\n  - Returns `1` if the left operand is greater than the right operand.\nIt is widely used to write concise sorting callbacks for `usort()`.',
    codeSnippet: '<?php\necho 1 <=> 2; // -1 (1 is less than 2)\necho 2 <=> 2; //  0 (both are equal)\necho 3 <=> 2; //  1 (3 is greater than 2)\n\n// Clean array sorting with spaceship operator\n$numbers = [4, 2, 8, 1];\nusort($numbers, fn($a, $b) => $a <=> $b);\n// Result: [1, 2, 4, 8]\n?>',
  },
  {
    id: 'php-ops-28',
    round: 4,
    roundTitle: 'Round 4 — Operators & Control Statements',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are logical operators in PHP, and what is the difference between && and and, || and or?',
    expectedKeypoints: [
      'AND (&& / and), OR (|| / or), NOT (!), XOR (xor).',
      'Key difference between && and `and`: Operator precedence.',
      '&& has higher precedence than assignment (=); `and` has lower precedence than assignment (=).',
      'Example: $x = true and false sets $x to true because assignment binds first.',
    ],
    modelAnswer:
      'Logical operators evaluate boolean conditions:\n- `&&` and `and`: Logical AND (true if both operands are true).\n- `||` and `or`: Logical OR (true if at least one operand is true).\n- `!`: Logical NOT (inverts truth value).\n- `xor`: Exclusive OR (true if either operand is true, but NOT both).\n\nThe difference between `&&` and `and` (or `||` and `or`) is operator precedence. `&&` has higher precedence than assignment (`=`), whereas `and` has lower precedence than `=`. Because of this precedence subtlety, using `and`/`or` for boolean conditions can lead to subtle bugs; modern standards mandate using `&&` and `||`.',
    codeSnippet: '<?php\n// Precedence trap with "and"\n$result1 = true && false;\nvar_dump($result1); // bool(false) - evaluated first\n\n$result2 = true and false;\nvar_dump($result2); // bool(true) - ($result2 = true) executes first!\n?>',
  },
  {
    id: 'php-ops-29',
    round: 4,
    roundTitle: 'Round 4 — Operators & Control Statements',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is the difference between if, else, and elseif in PHP?',
    expectedKeypoints: [
      'if: Executes block only if test condition evaluates to TRUE.',
      'elseif: Evaluates an alternative condition if preceding if/elseif evaluated to FALSE.',
      'else: Fallback block executed if all preceding conditions evaluate to FALSE.',
      'Note: In PHP, "elseif" (one word) is preferred; "else if" (two words) is also valid with braces, but invalid with colon syntax (if: ... endif;).',
    ],
    modelAnswer:
      '- `if`: Tests an initial condition. If `true`, its block executes.\n- `elseif`: Evaluates a subsequent condition only if all prior `if` and `elseif` conditions evaluated to `false`.\n- `else`: Catch-all default block that runs when none of the preceding conditions evaluate to `true`.\nIn PHP, `elseif` is written as a single word or two words (`else if`). However, when using alternative syntax for templates (`if (...): ... endif;`), `elseif` must be written as a single word.',
    codeSnippet: '<?php\n$score = 88;\n\nif ($score >= 90) {\n    $grade = "A";\n} elseif ($score >= 80) {\n    $grade = "B";\n} elseif ($score >= 70) {\n    $grade = "C";\n} else {\n    $grade = "F";\n}\necho "Grade: $grade";\n?>',
  },
  {
    id: 'php-ops-30',
    round: 4,
    roundTitle: 'Round 4 — Operators & Control Statements',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a switch statement, and how does PHP 8 match expression compare?',
    expectedKeypoints: [
      'switch: Evaluates an expression against multiple case labels using loose comparison (==) by default, requiring break statements to prevent fallthrough.',
      'match expression (PHP 8.0+): Modern alternative. Uses strict comparison (===), returns a value directly, does not fall through (no break needed), and supports multiple comma-separated keys.',
    ],
    modelAnswer:
      '`switch` evaluates an expression against multiple `case` statements. Crucially, traditional `switch` uses loose equality (`==`), which can cause type coercion surprises, and requires explicit `break;` statements to prevent fall-through into following cases.\nIn PHP 8.0, the `match` expression was introduced as a superior alternative:\n1. It uses strict comparison (`===`).\n2. It returns a value directly (it is an expression, not just a statement).\n3. It does not require `break;` statements and never falls through.\n4. It throws an `UnhandledMatchError` if no case matches and no `default` is provided.',
    codeSnippet: '<?php\n$status = 200;\n\n// Modern PHP 8 match expression\n$message = match($status) {\n    200, 201 => "Success",\n    400 => "Bad Request",\n    404 => "Not Found",\n    500 => "Internal Server Error",\n    default => "Unknown Status",\n};\n\necho $message; // Success\n?>',
  },
  {
    id: 'php-ops-31',
    round: 4,
    roundTitle: 'Round 4 — Operators & Control Statements',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are loops in PHP?',
    expectedKeypoints: [
      'Loops execute a block of code repeatedly as long as a condition holds true.',
      'Four main loops in PHP: for, while, do-while, foreach.',
      'for: Used when iteration count is known in advance.',
      'while: Repeats while condition remains true (pre-condition check).',
      'do-while: Guaranteed to execute at least once (post-condition check).',
      'foreach: Iterates over arrays and iterable objects.',
    ],
    modelAnswer:
      'Loops in PHP allow executing a block of code repeatedly while a specified condition is met. PHP provides four primary loop structures:\n1. `for`: Counter-based iteration with initialization, condition, and increment.\n2. `while`: Tests a condition at the start of each iteration; runs as long as it remains true.\n3. `do-while`: Tests the condition at the end; guarantees the block runs at least once.\n4. `foreach`: Specifically designed for iterating over array elements and iterable objects.',
  },
  {
    id: 'php-ops-32',
    round: 4,
    roundTitle: 'Round 4 — Operators & Control Statements',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Difference between for, while, and do-while loops in PHP.',
    expectedKeypoints: [
      'for: Initializes counter, tests condition, and updates counter in a single header line. Best when number of iterations is known.',
      'while: Evaluates condition before each iteration. If condition is false initially, the loop body NEVER runs.',
      'do-while: Evaluates condition after the loop body executes. Guaranteed to execute AT LEAST ONCE even if condition is initially false.',
    ],
    modelAnswer:
      '- `for`: Best when the number of cycles is predetermined. The initialization, condition test, and increment/decrement step are all declared together in the loop declaration.\n- `while`: Evaluates the test condition before entering the loop. If the condition is false initially, the loop body will never execute.\n- `do-while`: Executes the loop body first, then evaluates the condition at the end. As a result, a `do-while` loop is guaranteed to execute at least once regardless of the condition state.',
    codeSnippet: '<?php\n// for loop\nfor ($i = 0; $i < 3; $i++) echo "$i "; // 0 1 2\n\n// while loop (pre-check)\n$w = 5;\nwhile ($w < 5) { echo "Never runs"; }\n\n// do-while loop (post-check: runs at least once)\n$d = 10;\ndo {\n    echo "Runs once! ";\n} while ($d < 5);\n?>',
  },
  {
    id: 'php-ops-33',
    round: 4,
    roundTitle: 'Round 4 — Operators & Control Statements',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are break and continue statements in PHP?',
    expectedKeypoints: [
      'break: Immediately exits the enclosing loop or switch statement.',
      'continue: Skips the rest of the current iteration and jumps to the next cycle.',
      'Numeric argument: In PHP, break and continue accept an optional integer argument specifying how many nested enclosing loops to break/skip (e.g., break 2;).',
    ],
    modelAnswer:
      '- `break`: Terminates the execution of the current loop (`for`, `foreach`, `while`, `do-while`) or `switch` structure immediately, transferring control to the code directly following the loop.\n- `continue`: Skips the remainder of the current loop iteration and immediately starts the next iteration.\nIn PHP, both statements accept an optional numeric parameter indicating how many nested loop levels to break out of (e.g., `break 2;` exits two nested loops).',
    codeSnippet: '<?php\nfor ($i = 1; $i <= 5; $i++) {\n    if ($i === 2) continue; // Skip number 2\n    if ($i === 4) break;    // Stop completely at 4\n    echo "$i ";\n}\n// Output: 1 3\n?>',
  },
  {
    id: 'php-ops-34',
    round: 4,
    roundTitle: 'Round 4 — Operators & Control Statements',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a foreach loop, and how does by-reference iteration work?',
    expectedKeypoints: [
      'foreach is the idiomatic loop for iterating over arrays and Traversable objects.',
      'Syntax: foreach ($array as $value) or foreach ($array as $key => $value).',
      'By default, iterates over copies of array values.',
      'By-reference (&): foreach ($array as &$value) allows directly mutating array elements in place. Must unset($value) afterwards to prevent unintended overwriting.',
    ],
    modelAnswer:
      '`foreach` is specifically designed for iterating over arrays and objects without needing manual index counters. By default, it operates on a copy of the elements. If you prefix the value variable with an ampersand (`&$val`), it iterates by reference, allowing you to modify array items in place. When modifying by reference, you must always call `unset($val)` immediately after the loop to destroy the reference pointer; otherwise, any subsequent use of `$val` will mutate the final array element.',
    codeSnippet: '<?php\n$prices = [10, 20, 30];\n\n// Modify by reference\nforeach ($prices as &$price) {\n    $price *= 1.10; // Apply 10% tax\n}\nunset($price); // Crucial clean up!\n\nprint_r($prices); // [11, 22, 33]\n?>',
  },
  {
    id: 'php-ops-35',
    round: 4,
    roundTitle: 'Round 4 — Operators & Control Statements',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is the null coalescing operator (??) vs ternary operator (?:)?',
    expectedKeypoints: [
      'Ternary operator ($condition ? $a : $b): Evaluates truthiness of condition. Shorthand ($a ?: $b) returns $a if truthy, else $b.',
      'Null coalescing operator ($a ?? $b): Checks if $a is SET and not NULL (isset($a)). Does NOT throw an undefined index/variable notice.',
      'Null coalescing assignment (??=): $a ??= $b assigns $b to $a only if $a is null or undefined.',
    ],
    modelAnswer:
      '- Ternary Operator (`$condition ? $a : $b`): Tests if the expression is truthy. The Elvis shorthand `$a ?: $b` returns `$a` if `$a` is truthy, otherwise `$b`. However, if `$a` is an undefined variable or missing array key, it triggers an "Undefined variable" warning.\n- Null Coalescing Operator (`$a ?? $b`): Specifically checks if `$a` exists and is not `null` (`isset($a)`). It suppresses undefined variable notices, making it ideal for checking request inputs and optional array configurations.\n- `??=` (Null coalescing assignment): Assigns a value only if the left operand is null or unset.',
    codeSnippet: '<?php\n// Null coalescing safe access\n$theme = $_GET[\'theme\'] ?? \'dark\';\n\n// Null coalescing assignment\n$config[\'retries\'] ??= 3;\n\n// Ternary difference\n$items = 0;\necho ($items ?: 5); // Outputs 5 (0 is falsy)\necho ($items ?? 5); // Outputs 0 (0 is not null!)\n?>',
  },

  // ==========================================
  // ROUND 5: FUNCTIONS, CLOSURES & SCOPE (Questions 36 - 45)
  // ==========================================
  {
    id: 'php-func-36',
    round: 5,
    roundTitle: 'Round 5 — Functions, Closures & Scope',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a function in PHP, and how do you create one?',
    expectedKeypoints: [
      'A function is a reusable block of statements that performs a specific task.',
      'Declared with the function keyword: function name($params) { ... }.',
      'Function names are case-insensitive in PHP, but standard practice is camelCase or snake_case.',
      'Modern PHP supports strict type declarations: function add(int $a, int $b): int.',
    ],
    modelAnswer:
      'A function in PHP is a named, reusable block of code that executes when called. It helps modularize code, adhere to DRY (Don’t Repeat Yourself) principles, and improve testability. You define a function using the `function` keyword followed by its name, parameter list, and body. Modern PHP enables parameter type hints and return type declarations for type safety.',
    codeSnippet: '<?php\ndeclare(strict_types=1);\n\nfunction calculateArea(float $width, float $height): float {\n    return $width * $height;\n}\n\necho calculateArea(5.5, 4.0); // 22.0\n?>',
  },
  {
    id: 'php-func-37',
    round: 5,
    roundTitle: 'Round 5 — Functions, Closures & Scope',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are function parameters and arguments?',
    expectedKeypoints: [
      'Parameters are the variable placeholders listed in the function definition signature.',
      'Arguments are the actual real values passed into the function when it is called.',
      'Pass-by-value (default) passes a copy; pass-by-reference (&) passes a pointer to the original variable.',
      'Named arguments (PHP 8.0+) allow passing values based on parameter name rather than position.',
    ],
    modelAnswer:
      '- Parameters: The variables defined in the function declaration header (e.g., in `function add($x, $y)`, `$x` and `$y` are parameters).\n- Arguments: The actual values or variables provided to the function when invoked (e.g., in `add(5, 10)`, `5` and `10` are arguments).\nBy default, arguments are passed by value (a copy). Prefixing a parameter with an ampersand (`&$var`) passes it by reference. In PHP 8+, Named Arguments allow passing values by name (e.g., `add(y: 10, x: 5)`), skipping optional defaults.',
    codeSnippet: '<?php\n// Named arguments in PHP 8\nfunction formatText(string $text, bool $uppercase = false, string $prefix = ""): string {\n    $out = $prefix . $text;\n    return $uppercase ? strtoupper($out) : $out;\n}\n\n// Pass by name, skipping $uppercase default\necho formatText("server ready", prefix: "[LOG]: ");\n?>',
  },
  {
    id: 'php-func-38',
    round: 5,
    roundTitle: 'Round 5 — Functions, Closures & Scope',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a return statement in PHP?',
    expectedKeypoints: [
      'Immediately terminates execution of the function and sends a value back to the caller.',
      'If return is omitted or has no argument, the function returns NULL by default.',
      'Can return any type: scalar, array, object, closure, or void.',
    ],
    modelAnswer:
      'The `return` statement immediately terminates function execution and passes control and a value back to the caller. If a function completes without hitting an explicit `return`, it implicitly returns `null`. Functions declared with the `void` return type cannot return any value.',
    codeSnippet: '<?php\nfunction checkAccess(int $age): string {\n    if ($age < 18) {\n        return "Denied"; // Early return\n    }\n    return "Granted";\n}\n?>',
  },
  {
    id: 'php-func-39',
    round: 5,
    roundTitle: 'Round 5 — Functions, Closures & Scope',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are default arguments in PHP?',
    expectedKeypoints: [
      'Arguments initialized with a fallback value in the function definition: function greet($name = "Guest").',
      'If the caller omits the argument, the default value is used.',
      'Parameters with default values should be placed after parameters without default values.',
    ],
    modelAnswer:
      'A default argument is a parameter that has a pre-assigned fallback value in the function signature. If the caller does not supply an argument for that position, PHP automatically uses the default. In modern PHP, parameters with default values should follow mandatory parameters without defaults to avoid deprecation notices and ensure clarity.',
    codeSnippet: '<?php\nfunction connectDB(string $host, int $port = 3306, string $charset = "utf8mb4"): void {\n    echo "Connecting to $host:$port ($charset)\\n";\n}\n\nconnectDB("localhost"); // Uses port 3306 and utf8mb4\nconnectDB("remote.db", 3307); // Overrides port\n?>',
  },
  {
    id: 'php-func-40',
    round: 5,
    roundTitle: 'Round 5 — Functions, Closures & Scope',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a recursive function in PHP?',
    expectedKeypoints: [
      'A function that calls itself during its execution.',
      'Must contain a terminating base case to stop recursion and avoid an infinite loop or stack overflow.',
      'Useful for mathematical factorials, Fibonacci sequences, directory scanning, and nested tree/menu rendering.',
    ],
    modelAnswer:
      'A recursive function is a function that calls itself to solve smaller instances of the same problem. A recursive function must always have a clearly defined base case that stops further recursive calls; otherwise, the function will call itself indefinitely and exhaust the PHP call stack memory limit.',
    codeSnippet: '<?php\nfunction factorial(int $n): int {\n    // Base case\n    if ($n <= 1) {\n        return 1;\n    }\n    // Recursive call\n    return $n * factorial($n - 1);\n}\n\necho factorial(5); // 120 (5 * 4 * 3 * 2 * 1)\n?>',
  },
  {
    id: 'php-func-41',
    round: 5,
    roundTitle: 'Round 5 — Functions, Closures & Scope',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are anonymous functions (closures) in PHP?',
    expectedKeypoints: [
      'Functions without a specified name, often assigned to variables or passed as callbacks.',
      'Implemented via the Closure class in PHP.',
      'Inheriting parent scope variables: Must explicitly use the `use` keyword ($outerVar).',
      'Commonly used with array_map(), array_filter(), and framework routing.',
    ],
    modelAnswer:
      'Anonymous functions, also known as closures, are functions defined without a bound identifier. They are instances of the internal `Closure` class. In PHP, anonymous functions do not automatically inherit outer scope variables; to access a variable from the surrounding lexical scope, you must explicitly import it using the `use ($var)` clause.',
    codeSnippet: '<?php\n$discount = 0.15;\n\n// Anonymous function importing outer variable via "use"\n$applyDiscount = function(float $price) use ($discount): float {\n    return $price * (1 - $discount);\n};\n\necho $applyDiscount(100.0); // 85.0\n?>',
  },
  {
    id: 'php-func-42',
    round: 5,
    roundTitle: 'Round 5 — Functions, Closures & Scope',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is an arrow function in PHP, and how does it differ from an anonymous function?',
    expectedKeypoints: [
      'Introduced in PHP 7.4 with syntax: fn($params) => expression.',
      'Automatic by-value capture: Outer scope variables are captured automatically without the `use` keyword.',
      'Single expression only: Cannot contain multiple statements or a return keyword; the evaluated expression is automatically returned.',
      'Cleaner and more concise for array callbacks and functional pipelines.',
    ],
    modelAnswer:
      'Arrow functions were introduced in PHP 7.4 as a more concise syntax for simple one-line anonymous functions. The syntax is `fn($args) => $expression`.\nKey differences:\n1. Automatic Scope Capture: Arrow functions capture variables from the parent scope by value automatically—there is no need for `use ($var)`.\n2. Single Expression: Arrow functions can only contain a single expression and no curly braces; the result of that expression is returned automatically.',
    codeSnippet: '<?php\n$multiplier = 3;\n$numbers = [1, 2, 3, 4];\n\n// Arrow function automatically captures $multiplier\n$tripled = array_map(fn($n) => $n * $multiplier, $numbers);\n\nprint_r($tripled); // [3, 6, 9, 12]\n?>',
  },
  {
    id: 'php-func-43',
    round: 5,
    roundTitle: 'Round 5 — Functions, Closures & Scope',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is variable scope in PHP?',
    expectedKeypoints: [
      'The context within which a variable is defined and accessible.',
      'Local scope: Variables declared inside a function exist only inside that function.',
      'Global scope: Variables declared outside functions exist in the global script scope, but are NOT automatically accessible inside functions without global or $GLOBALS.',
      'Static scope: Variables inside a function that retain their value across multiple function calls.',
    ],
    modelAnswer:
      'Variable scope defines the boundary where a variable is accessible. In PHP:\n- Unlike JavaScript or C, variables declared in the global script scope are NOT automatically accessible inside function bodies. To use them, you must explicitly declare `global $var;` or access `$GLOBALS[\'var\']`.\n- Variables declared inside a function have local scope and are destroyed when the function finishes execution.\n- Variables declared with the `static` keyword inside a function maintain their state between function invocations.',
  },
  {
    id: 'php-func-44',
    round: 5,
    roundTitle: 'Round 5 — Functions, Closures & Scope',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between local, global, and static variables in PHP.',
    expectedKeypoints: [
      'Local variables: Declared inside a function, created when function is called, destroyed when function ends.',
      'Global variables: Declared outside any function, available throughout the script, brought into functions via `global` keyword.',
      'Static variables: Declared inside a function with the `static` keyword. Retain their values across multiple calls to that function; initialized only once.',
    ],
    modelAnswer:
      '- Local Variable: Declared inside a function. It is created upon function invocation and destroyed when the function terminates. It cannot be accessed from outside.\n- Global Variable: Declared in the main script body outside of functions. It can be accessed inside functions only by declaring `global $variableName;` or referencing `$GLOBALS[\'variableName\']`.\n- Static Variable: Declared inside a function using `static $var = 0;`. It does NOT get destroyed when the function finishes; it retains its modified value across subsequent calls. It is initialized only once during the first invocation.',
    codeSnippet: '<?php\nfunction hitCounter(): int {\n    static $count = 0; // Static variable retains value\n    $count++;\n    return $count;\n}\n\necho hitCounter(); // 1\necho hitCounter(); // 2\necho hitCounter(); // 3\n?>',
  },
  {
    id: 'php-func-45',
    round: 5,
    roundTitle: 'Round 5 — Functions, Closures & Scope',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'What is strict typing in PHP, and how do you enable it?',
    expectedKeypoints: [
      'By default, PHP coerces mismatched types when possible (weak typing).',
      'Enabled per-file using: declare(strict_types=1); at the very top of the script.',
      'Enforces exact type matching for function parameter typehints and return types; throws a TypeError on mismatch.',
      'Applies to function calls made from the file in which it is declared.',
    ],
    modelAnswer:
      'By default, PHP operates under weak typing, meaning it attempts to coerce arguments into the typehinted type (e.g., passing `"42"` to an `int` parameter succeeds). Strict typing enforces exact type adherence without implicit coercion. It is enabled on a per-file basis by placing `declare(strict_types=1);` as the first statement in the PHP file. If a function receives an argument that does not strictly match the declared type, PHP throws a fatal `TypeError` (with the exception of widening `int` to `float`).',
    codeSnippet: '<?php\ndeclare(strict_types=1);\n\nfunction sum(int $a, int $b): int {\n    return $a + $b;\n}\n\n// sum("5", 10); // Fatal Error: TypeError! string given, int expected\necho sum(5, 10); // 15\n?>',
  },

  // ==========================================
  // ROUND 6: ARRAYS & STRINGS (Questions 46 - 55)
  // ==========================================
  {
    id: 'php-arr-46',
    round: 6,
    roundTitle: 'Round 6 — Arrays & String Manipulation',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is an array in PHP, and what are the three types of arrays?',
    expectedKeypoints: [
      'In PHP, an array is an ordered map that associates values with keys.',
      'Indexed arrays: Numeric indices starting at 0.',
      'Associative arrays: Named string keys mapping to values.',
      'Multidimensional arrays: Arrays containing one or more nested arrays.',
      'Constructed with array() or square brackets [].',
    ],
    modelAnswer:
      'In PHP, an array is an ordered map that associates values to keys. Unlike arrays in C or Java, PHP arrays are dynamic, heterogeneous (can store mixed types), and serve as arrays, lists, hashes, stacks, and queues simultaneously. The three types are:\n1. Indexed Arrays: Elements are indexed with numeric integers starting from 0.\n2. Associative Arrays: Elements are paired with custom named string keys.\n3. Multidimensional Arrays: Arrays containing other arrays as their elements.',
    codeSnippet: '<?php\n// 1. Indexed\n$colors = ["red", "green", "blue"];\n\n// 2. Associative\n$user = ["id" => 1, "name" => "Sarah", "role" => "Admin"];\n\n// 3. Multidimensional\n$matrix = [\n    [1, 2, 3],\n    [4, 5, 6]\n];\n?>',
  },
  {
    id: 'php-arr-47',
    round: 6,
    roundTitle: 'Round 6 — Arrays & String Manipulation',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Difference between indexed and associative arrays in PHP.',
    expectedKeypoints: [
      'Indexed: Keys are automatically assigned consecutive integers (0, 1, 2, ...). Access by number: $arr[0].',
      'Associative: Keys are developer-defined strings (descriptive identifiers). Access by string key: $arr[\'email\'].',
      'Under the hood, PHP uses the same hash table structure (Zend HashTable) for both.',
    ],
    modelAnswer:
      'The difference lies in how elements are keyed:\n- Indexed arrays use zero-based sequential integer indices (`0, 1, 2...`). They are used for ordered lists of similar items.\n- Associative arrays use meaningful string keys to store data as key-value pairs (like dictionaries in Python or objects/maps in JS). Under the hood in the Zend Engine, both are implemented as ordered hash tables.',
  },
  {
    id: 'php-arr-48',
    round: 6,
    roundTitle: 'Round 6 — Arrays & String Manipulation',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do you add and remove elements from an array in PHP?',
    expectedKeypoints: [
      'Add element to end: $arr[] = $val or array_push($arr, $val).',
      'Add element to beginning: array_unshift($arr, $val).',
      'Remove from end: array_pop($arr).',
      'Remove from beginning: array_shift($arr).',
      'Remove specific key: unset($arr[$key]).',
    ],
    modelAnswer:
      'In PHP, array elements can be added and removed using:\n- Adding to end: `$arr[] = $val` (fastest) or `array_push($arr, $val)`.\n- Adding to start: `array_unshift($arr, $val)`.\n- Removing from end: `array_pop($arr)` (returns the removed item).\n- Removing from start: `array_shift($arr)` (re-indexes numeric keys).\n- Removing by key: `unset($arr[\'key\'])` or `unset($arr[2])`.\n- Splicing: `array_splice($arr, $offset, $length)` removes and replaces slices.',
    codeSnippet: '<?php\n$stack = ["a", "b"];\n\n$stack[] = "c";         // Push to end: ["a", "b", "c"]\n$last = array_pop($stack); // Removes "c"\n\narray_unshift($stack, "z"); // Prepends "z": ["z", "a", "b"]\n$first = array_shift($stack); // Removes "z"\n\nunset($stack[0]);       // Drops index 0\n?>',
  },
  {
    id: 'php-arr-49',
    round: 6,
    roundTitle: 'Round 6 — Arrays & String Manipulation',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are count(), array_merge(), and in_array() in PHP?',
    expectedKeypoints: [
      'count($arr): Returns the number of elements in an array.',
      'array_merge($arr1, $arr2): Merges elements of one or more arrays into one. Numeric keys are re-indexed; matching string keys overwrite previous values.',
      'in_array($needle, $haystack, $strict = true): Checks if a value exists in an array. Always pass $strict = true for strict type comparison.',
    ],
    modelAnswer:
      '- `count($array)`: Returns the total number of elements in the array (or `sizeof()`).\n- `array_merge($arr1, $arr2)`: Combines arrays. Appends numeric elements and re-indexes them from 0; if string keys conflict, later values overwrite earlier ones. (The array union operator `$arr1 + $arr2` preserves keys and does not overwrite existing keys).\n- `in_array($needle, $haystack, bool $strict = false)`: Searches for a value in an array. Best practice is to always pass `true` as the third argument to enforce strict (`===`) comparison and avoid type coercion bugs.',
    codeSnippet: '<?php\n$tags = ["php", "laravel", "backend"];\necho count($tags); // 3\n\nvar_dump(in_array("php", $tags, true)); // bool(true)\n\n$a = ["color" => "red", 0 => "one"];\n$b = ["color" => "blue", 0 => "two"];\n$merged = array_merge($a, $b);\n// $merged[\'color\'] becomes "blue", numeric keys become [0 => "one", 1 => "two"]\n?>',
  },
  {
    id: 'php-arr-50',
    round: 6,
    roundTitle: 'Round 6 — Arrays & String Manipulation',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is array_map() in PHP?',
    expectedKeypoints: [
      'Applies a callback function to each element of one or more arrays and returns a new array.',
      'Syntax: array_map(callable $callback, array $array, array ...$arrays).',
      'Does not modify the original array in place; returns a new transformed array.',
      'Note argument order: Callback comes FIRST in array_map, unlike array_filter and array_reduce.',
    ],
    modelAnswer:
      '`array_map()` applies a callback function to every element of one or more arrays and returns a new array containing the transformed elements. Unlike other array functions, `array_map()` takes the callback function as its first argument and the array as the second argument.',
    codeSnippet: '<?php\n$prices = [10, 20, 30];\n$formatted = array_map(fn($p) => "$" . number_format($p, 2), $prices);\n\nprint_r($formatted); // ["$10.00", "$20.00", "$30.00"]\n?>',
  },
  {
    id: 'php-arr-51',
    round: 6,
    roundTitle: 'Round 6 — Arrays & String Manipulation',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is array_filter() in PHP?',
    expectedKeypoints: [
      'Filters elements of an array using a callback function.',
      'Syntax: array_filter(array $array, ?callable $callback = null, int $mode = 0).',
      'If callback returns TRUE, the element is retained; if FALSE, it is dropped.',
      'If callback is omitted, all falsy values (0, false, null, \'\') are filtered out.',
      'Preserves original array keys (use array_values() to reset index keys).',
    ],
    modelAnswer:
      '`array_filter()` iterates over each value in an array, passing it to a callback function. If the callback returns `true`, the element is included in the returned array; otherwise, it is omitted. If no callback is provided, PHP filters out all falsy values (`false`, `null`, `0`, `""`, `[]`). Importantly, `array_filter()` preserves existing array keys; use `array_values()` if you need re-indexed sequential keys.',
    codeSnippet: '<?php\n$numbers = [1, 2, 3, 4, 5, 6];\n$evens = array_filter($numbers, fn($n) => $n % 2 === 0);\n\nprint_r($evens); // [1 => 2, 3 => 4, 5 => 6] (keys preserved)\nprint_r(array_values($evens)); // [2, 4, 6] (re-indexed)\n?>',
  },
  {
    id: 'php-arr-52',
    round: 6,
    roundTitle: 'Round 6 — Arrays & String Manipulation',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is array_reduce() in PHP?',
    expectedKeypoints: [
      'Iteratively reduces an array to a single cumulative value using a callback function.',
      'Syntax: array_reduce(array $array, callable $callback, mixed $initial = null).',
      'Callback takes two parameters: ($carry, $item).',
      'Commonly used for calculating sums, products, flattening structures, or building composite strings.',
    ],
    modelAnswer:
      '`array_reduce()` iteratively processes each element of an array to reduce it to a single cumulative value using a callback function. The callback accepts an accumulator (the "carry" value) and the current item. An optional third argument provides the initial value for the accumulator.',
    codeSnippet: '<?php\n$cart = [\n    [\'item\' => \'Book\', \'price\' => 15],\n    [\'item\' => \'Pen\',  \'price\' => 5],\n    [\'item\' => \'Desk\', \'price\' => 100],\n];\n\n$total = array_reduce($cart, fn($carry, $row) => $carry + $row[\'price\'], 0);\necho $total; // 120\n?>',
  },
  {
    id: 'php-arr-53',
    round: 6,
    roundTitle: 'Round 6 — Arrays & String Manipulation',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do you reverse a string in PHP?',
    expectedKeypoints: [
      'Built-in function: strrev($string).',
      'For multibyte UTF-8 characters (e.g. emojis or non-ASCII scripts): use custom mb_str_split() and array_reverse() because strrev() corrupts multibyte byte sequences.',
    ],
    modelAnswer:
      'In PHP, you reverse a standard ASCII string using the built-in `strrev($string)` function. For multibyte/UTF-8 strings containing accents or emojis, `strrev()` breaks byte sequences; you should split into characters using `mb_str_split()`, reverse the array with `array_reverse()`, and join with `implode()`.',
    codeSnippet: '<?php\n// Standard ASCII reversal\n$str = "Enterprise";\necho strrev($str); // "esirpretnE"\n\n// UTF-8 Multibyte safe reversal\nfunction mb_strrev(string $str): string {\n    return implode("", array_reverse(mb_str_split($str)));\n}\necho mb_strrev("café 🚀"); // "🚀 éfac"\n?>',
  },
  {
    id: 'php-arr-54',
    round: 6,
    roundTitle: 'Round 6 — Arrays & String Manipulation',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are strlen(), str_replace(), and strpos() in PHP?',
    expectedKeypoints: [
      'strlen($str): Returns length of string in bytes (mb_strlen for UTF-8 character count).',
      'str_replace($search, $replace, $subject): Replaces all occurrences of search string with replacement. Case-sensitive (str_ireplace for case-insensitive).',
      'strpos($haystack, $needle, $offset = 0): Finds position of first occurrence of needle. Returns integer index or FALSE if not found. Must check with strict !== false.',
    ],
    modelAnswer:
      '- `strlen($str)`: Returns the string length in bytes (`mb_strlen()` is used for multibyte characters).\n- `str_replace($search, $replace, $subject)`: Replaces all occurrences of `$search` with `$replace` in `$subject`. Can take arrays for batch replacements.\n- `strpos($haystack, $needle)`: Returns the 0-based integer position of the first occurrence of `$needle`. If not found, it returns `false`. You must always check the return value using strict comparison (`=== false` or `!== false`) because position `0` (start of string) is falsy.',
    codeSnippet: '<?php\n$text = "PHP is fast and PHP is flexible";\n\necho strlen($text); // 32\n\necho str_replace("PHP", "Modern PHP", $text);\n\n// Strict check with strpos\n$pos = strpos($text, "PHP");\nif ($pos !== false) {\n    echo "Found at position $pos"; // Found at position 0\n}\n\n// Modern PHP 8 helper alternative: str_contains()\nif (str_contains($text, "fast")) {\n    echo "Contains fast!";\n}\n?>',
  },
  {
    id: 'php-arr-55',
    round: 6,
    roundTitle: 'Round 6 — Arrays & String Manipulation',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What modern string helper functions were added in PHP 8.0?',
    expectedKeypoints: [
      'str_contains($haystack, $needle): Checks if substring exists (replaces strpos !== false).',
      'str_starts_with($haystack, $needle): Checks if string begins with prefix.',
      'str_ends_with($haystack, $needle): Checks if string ends with suffix.',
    ],
    modelAnswer:
      'PHP 8.0 introduced three long-awaited string helper functions that return booleans directly, eliminating awkward `strpos($h, $n) !== false` checks:\n1. `str_contains(string $haystack, string $needle): bool`\n2. `str_starts_with(string $haystack, string $needle): bool`\n3. `str_ends_with(string $haystack, string $needle): bool`',
    codeSnippet: '<?php\n$url = "https://api.domain.com/v1/users.json";\n\nvar_dump(str_starts_with($url, "https://")); // bool(true)\nvar_dump(str_ends_with($url, ".json"));      // bool(true)\nvar_dump(str_contains($url, "/users"));      // bool(true)\n?>',
  },

  // ==========================================
  // ROUND 7: OBJECT-ORIENTED PROGRAMMING (OOP) (Questions 56 - 70)
  // ==========================================
  {
    id: 'php-oop-56',
    round: 7,
    roundTitle: 'Round 7 — Object-Oriented Programming (OOP) in PHP',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is OOP, and what are its four core pillars?',
    expectedKeypoints: [
      'Object-Oriented Programming is a software paradigm based on the concept of "objects" containing data (properties) and code (methods).',
      'Encapsulation: Bundling data and methods together and hiding internal object state using access modifiers.',
      'Inheritance: Deriving child classes from a parent class to reuse and extend behavior.',
      'Polymorphism: Objects of different classes responding to the same interface or method call.',
      'Abstraction: Hiding complex implementation details and exposing only essential interfaces (abstract classes and interfaces).',
    ],
    modelAnswer:
      'Object-Oriented Programming (OOP) is a programming paradigm that organizes software design around data objects rather than functions and logic. An object represents a specific instance of a class containing attributes (properties) and behaviors (methods).\nThe four core pillars are:\n1. Encapsulation: Bundling state and behavior together and restricting direct access to internal components using access modifiers (`private`, `protected`, `public`).\n2. Abstraction: Hiding internal complexity and exposing only necessary operations via abstract classes and interfaces.\n3. Inheritance: Enabling a class to inherit properties and methods from a parent class (`extends`) to encourage reusability.\n4. Polymorphism: Allowing different classes to implement the same method in unique ways through interfaces and method overriding.',
  },
  {
    id: 'php-oop-57',
    round: 7,
    roundTitle: 'Round 7 — Object-Oriented Programming (OOP) in PHP',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a class and an object in PHP?',
    expectedKeypoints: [
      'Class: A blueprint, template, or prototype defining the properties and methods common to all objects of that type.',
      'Object: A concrete, instantiated runtime instance of a class created using the `new` keyword.',
      'Access properties/methods on an instance using the arrow operator (->).',
    ],
    modelAnswer:
      '- Class: A blueprint or user-defined data type that defines the properties (variables) and methods (functions) that the instances will possess.\n- Object: A concrete instance of that class created in memory using the `new` operator. For example, `Car` is a class, while `$myTesla = new Car("Model 3")` is an object.',
    codeSnippet: '<?php\nclass Car {\n    public string $brand;\n    \n    public function drive(): string {\n        return "Driving $this->brand";\n    }\n}\n\n$car = new Car();\n$car->brand = "Tesla";\necho $car->drive(); // Driving Tesla\n?>',
  },
  {
    id: 'php-oop-58',
    round: 7,
    roundTitle: 'Round 7 — Object-Oriented Programming (OOP) in PHP',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a constructor and a destructor in PHP?',
    expectedKeypoints: [
      'Constructor (__construct): Magic method invoked automatically when an object is instantiated with `new`. Used for dependency injection and initial property setup.',
      'Destructor (__destruct): Magic method invoked automatically when an object has no remaining references or when the script terminates. Used to clean up resources (close file handles, database connections).',
      'PHP 8 Constructor Property Promotion reduces boilerplate.',
    ],
    modelAnswer:
      '- Constructor (`__construct()`): A magic method automatically executed when a new object instance is created via `new ClassName()`. It is used to initialize properties and inject dependencies.\n- Destructor (`__destruct()`): A magic method automatically called when an object has no active references left or when the script completes execution. It is used to release external resources, flush output buffers, or close open file streams.',
    codeSnippet: '<?php\nclass FileLogger {\n    private $handle;\n\n    public function __construct(string $filename) {\n        $this->handle = fopen($filename, "a");\n        echo "Log opened\\n";\n    }\n\n    public function __destruct() {\n        if ($this->handle) {\n            fclose($this->handle);\n            echo "Log closed\\n";\n        }\n    }\n}\n\n$logger = new FileLogger("app.log");\n// File automatically closed when $logger goes out of scope\n?>',
  },
  {
    id: 'php-oop-59',
    round: 7,
    roundTitle: 'Round 7 — Object-Oriented Programming (OOP) in PHP',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is inheritance in PHP?',
    expectedKeypoints: [
      'Allows a child class to inherit properties and methods from a parent class using the `extends` keyword.',
      'PHP supports SINGLE class inheritance (a class can only extend ONE parent class).',
      'Multiple inheritance behavior is achieved using Traits and Interfaces.',
      'Call parent constructor/method using parent::__construct() or parent::methodName().',
    ],
    modelAnswer:
      'Inheritance allows a child class to inherit public and protected properties and methods from a parent class using the `extends` keyword, facilitating code reuse. PHP supports single inheritance only—a class can directly extend only one parent class. To invoke overridden parent functionality, use the `parent::` scope resolution operator. Multiple inheritance is achieved via Traits.',
    codeSnippet: '<?php\nclass Animal {\n    public function __construct(protected string $name) {}\n    \n    public function speak(): string {\n        return "$this->name makes a sound";\n    }\n}\n\nclass Dog extends Animal {\n    public function speak(): string {\n        return "$this->name barks!"; // Overriding parent method\n    }\n}\n\n$dog = new Dog("Buddy");\necho $dog->speak(); // Buddy barks!\n?>',
  },
  {
    id: 'php-oop-60',
    round: 7,
    roundTitle: 'Round 7 — Object-Oriented Programming (OOP) in PHP',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is polymorphism in PHP?',
    expectedKeypoints: [
      'Ability of different classes to respond to the same method call with class-specific behavior.',
      'Implemented through method overriding in subclasses or through common interfaces.',
      'Enables writing client code that depends on abstract interfaces rather than concrete implementations (Dependency Inversion principle).',
    ],
    modelAnswer:
      'Polymorphism ("many forms") is the OOP principle where different classes can implement the same method signature with class-specific behaviors. Client code can interact with any object that adheres to a shared interface or abstract class without needing to know the concrete implementation class at compile time.',
    codeSnippet: '<?php\ninterface PaymentGateway {\n    public function charge(float $amount): bool;\n}\n\nclass StripeGateway implements PaymentGateway {\n    public function charge(float $amount): bool { return true; }\n}\n\nclass PayPalGateway implements PaymentGateway {\n    public function charge(float $amount): bool { return true; }\n}\n\nfunction processCheckout(PaymentGateway $gateway, float $total) {\n    $gateway->charge($total); // Polymorphic execution\n}\n?>',
  },
  {
    id: 'php-oop-61',
    round: 7,
    roundTitle: 'Round 7 — Object-Oriented Programming (OOP) in PHP',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is encapsulation in PHP?',
    expectedKeypoints: [
      'Hiding internal object state and implementation details from outside modification.',
      'Achieved by declaring class properties as private or protected.',
      'Access and mutation are controlled through public getter and setter methods.',
      'Protects object invariants and guarantees internal data validity.',
    ],
    modelAnswer:
      'Encapsulation is the mechanism of bundling data (properties) and the methods operating on that data within a class while restricting direct external access to internal state. In PHP, properties are marked `private` or `protected`, and external access is mediated through public getter and setter methods. This prevents unauthorized mutations and ensures data validation rules remain intact.',
    codeSnippet: '<?php\nclass BankAccount {\n    private float $balance = 0.0;\n\n    public function deposit(float $amount): void {\n        if ($amount <= 0) throw new InvalidArgumentException("Must be positive");\n        $this->balance += $amount;\n    }\n\n    public function getBalance(): float {\n        return $this->balance;\n    }\n}\n?>',
  },
  {
    id: 'php-oop-62',
    round: 7,
    roundTitle: 'Round 7 — Object-Oriented Programming (OOP) in PHP',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is abstraction in PHP?',
    expectedKeypoints: [
      'Hiding complex internal workings and showing only the essential public interface.',
      'Implemented using abstract classes and interfaces.',
      'An abstract class is declared with the `abstract` keyword and cannot be instantiated directly.',
      'Abstract methods define signatures without bodies that subclasses MUST implement.',
    ],
    modelAnswer:
      'Abstraction is the principle of exposing only essential interface details to callers while hiding the underlying implementation complexity. In PHP, abstraction is achieved using `abstract` classes and `interface` contracts. An abstract class cannot be instantiated directly; it serves as a foundation for subclasses, defining abstract method signatures that child classes must implement.',
    codeSnippet: '<?php\nabstract class Notification {\n    abstract public function send(string $message): bool;\n}\n\nclass EmailNotification extends Notification {\n    public function send(string $message): bool {\n        // Concrete email sending logic\n        return true;\n    }\n}\n?>',
  },
  {
    id: 'php-oop-63',
    round: 7,
    roundTitle: 'Round 7 — Object-Oriented Programming (OOP) in PHP',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is an interface in PHP?',
    expectedKeypoints: [
      'A formal contract that specifies what methods a class must implement without providing implementation code.',
      'Declared with `interface` keyword; implemented by classes using `implements`.',
      'All methods in an interface MUST be public and have no body.',
      'A single class can implement MULTIPLE interfaces (e.g. class User implements Authenticatable, CanResetPassword).',
      'Can include public constants.',
    ],
    modelAnswer:
      'An interface is a formal contract that defines which public methods a class must implement, without providing any method body. Declared with the `interface` keyword, classes adhere to it using `implements`. All interface methods must be `public`. While PHP does not support multiple class inheritance, a class can implement multiple interfaces, enabling powerful decoupled architectures.',
    codeSnippet: '<?php\ninterface Loggable {\n    public function log(string $msg): void;\n}\n\ninterface Serializable {\n    public function serialize(): string;\n}\n\n// Multiple interface implementation\nclass AuditReport implements Loggable, Serializable {\n    public function log(string $msg): void { echo $msg; }\n    public function serialize(): string { return json_encode(["status" => "ok"]); }\n}\n?>',
  },
  {
    id: 'php-oop-64',
    round: 7,
    roundTitle: 'Round 7 — Object-Oriented Programming (OOP) in PHP',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between an abstract class and an interface in PHP.',
    expectedKeypoints: [
      'Inheritance: A class can extend only ONE abstract class; a class can implement MULTIPLE interfaces.',
      'Method implementation: Abstract classes can have concrete methods with bodies and abstract methods; interfaces cannot have concrete method bodies.',
      'Properties: Abstract classes can have instance variables/properties (private, protected, public); interfaces can only have constants (no instance properties).',
      'Access modifiers: Abstract class methods can be protected or public; interface methods must be public.',
    ],
    modelAnswer:
      'Key differences:\n1. Multiple Implementation: A class can implement multiple interfaces, but can extend only one abstract class.\n2. Concrete Code: Abstract classes can provide concrete method implementations and shared internal state (properties); interfaces cannot contain any method bodies or instance properties.\n3. Visibility: Interface methods must always be `public`; abstract classes can declare `protected` methods.\n4. Purpose: Abstract classes provide a shared base for closely related classes (`is-a` relationship); interfaces define common capabilities for unrelated classes (`can-do` contract).',
  },
  {
    id: 'php-oop-65',
    round: 7,
    roundTitle: 'Round 7 — Object-Oriented Programming (OOP) in PHP',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are access modifiers in PHP, and what is the difference between public, private, and protected?',
    expectedKeypoints: [
      'Keywords controlling the visibility and accessibility of class properties and methods.',
      'public: Accessible from anywhere (inside the class, in subclasses, and from external caller code).',
      'protected: Accessible ONLY from within the class itself and its child/inherited subclasses.',
      'private: Accessible ONLY from within the exact class where it was declared. Subclasses cannot access private members.',
    ],
    modelAnswer:
      'Access modifiers determine the visibility and scope of class members:\n- `public`: Accessible from anywhere—inside the class, child classes, and external object callers (`$obj->prop`).\n- `protected`: Accessible only from within the defining class itself and any subclasses that extend it. Inaccessible to external callers.\n- `private`: Accessible strictly within the exact class that defines it. Even child classes cannot read or mutate private parent members directly.',
    codeSnippet: '<?php\nclass ParentClass {\n    public string $publicVar = "Visible everywhere";\n    protected string $protectedVar = "Visible in class and subclass";\n    private string $privateVar = "Visible only in ParentClass";\n}\n\nclass ChildClass extends ParentClass {\n    public function test(): void {\n        echo $this->publicVar;    // OK\n        echo $this->protectedVar; // OK\n        // echo $this->privateVar; // Fatal Error!\n    }\n}\n?>',
  },
  {
    id: 'php-oop-66',
    round: 7,
    roundTitle: 'Round 7 — Object-Oriented Programming (OOP) in PHP',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is method overloading and overriding in PHP?',
    expectedKeypoints: [
      'Method Overriding: A subclass provides its own specific implementation of a method already defined in its parent class (polymorphism).',
      'Method Overloading: In languages like Java/C++, having multiple methods with the same name but different parameter signatures. PHP does NOT support traditional compile-time method overloading.',
      'PHP overloading: Implemented dynamically at runtime via magic methods (__call, __callStatic, __get, __set).',
    ],
    modelAnswer:
      '- Method Overriding: When a child class redefines a method from its parent class with the same signature to modify or specialize its behavior.\n- Method Overloading: In compiled languages like Java or C++, overloading means declaring multiple methods with the same name but different parameter counts or types. PHP does NOT support traditional signature-based method overloading. Instead, PHP achieves dynamic overloading at runtime using magic methods like `__call()` (for instance methods) and `__callStatic()` (for static methods).',
  },
  {
    id: 'php-oop-67',
    round: 7,
    roundTitle: 'Round 7 — Object-Oriented Programming (OOP) in PHP',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is the static keyword in PHP?',
    expectedKeypoints: [
      'Used to declare properties and methods that belong to the class itself rather than to object instances.',
      'Accessed using the Scope Resolution Operator (::), e.g. ClassName::$prop or ClassName::method().',
      'Inside static methods, $this is NOT available because no object instance exists.',
      'self:: refers to the class where the keyword is written; static:: refers to the runtime called class (Late Static Binding).',
    ],
    modelAnswer:
      'The `static` keyword defines properties and methods that belong to the class itself rather than to any specific instantiated object. Static members are accessed using the scope resolution operator `::` (e.g., `Math::PI` or `DB::connect()`). Inside static methods, `$this` does not exist. PHP also uses `static::` for Late Static Binding, which resolves references to the class called at runtime rather than where the method was originally declared.',
    codeSnippet: '<?php\nclass Counter {\n    public static int $count = 0;\n    \n    public static function increment(): void {\n        self::$count++;\n    }\n}\n\nCounter::increment();\necho Counter::$count; // 1 (Accessed without instantiating)\n?>',
  },
  {
    id: 'php-oop-68',
    round: 7,
    roundTitle: 'Round 7 — Object-Oriented Programming (OOP) in PHP',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is the final keyword in PHP?',
    expectedKeypoints: [
      'Prevents child classes from overriding a specific method: final public function test().',
      'Prevents a class from being extended at all: final class Service {}.',
      'Useful for safeguarding critical business logic and immutability.',
    ],
    modelAnswer:
      'The `final` keyword prevents inheritance and overriding:\n1. When applied to a method (`final public function execute()`), it prevents any subclass from overriding that method.\n2. When applied to a class (`final class SecurityToken`), it prevents any class from extending it entirely. This guarantees that internal behaviors cannot be altered through subclassing.',
    codeSnippet: '<?php\nfinal class ImmutableConfig {\n    // Cannot be extended by any class\n}\n\n// class CustomConfig extends ImmutableConfig {} // Fatal Error!\n?>',
  },
  {
    id: 'php-oop-69',
    round: 7,
    roundTitle: 'Round 7 — Object-Oriented Programming (OOP) in PHP',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are traits in PHP?',
    expectedKeypoints: [
      'A mechanism for code reuse in single inheritance languages.',
      'Allows horizontal composition of behavior across unrelated classes without inheritance hierarchies.',
      'Declared with `trait` keyword; included in classes using `use TraitName;`.',
      'Can define methods, properties, and abstract method requirements.',
      'Conflict resolution: `insteadof` and `as` keywords resolve method name clashes.',
    ],
    modelAnswer:
      'Traits are a mechanism for code reuse designed to reduce the limitations of PHP’s single inheritance model. A trait allows developers to horizontally share methods and properties across completely independent class hierarchies. You declare a trait using `trait TraitName` and include it into classes with `use TraitName;`. If multiple traits define a method with the same name, PHP requires resolving the collision explicitly using the `insteadof` operator.',
    codeSnippet: '<?php\ntrait Timestampable {\n    public function getCreatedAt(): string {\n        return date("Y-m-d H:i:s");\n    }\n}\n\nclass User {\n    use Timestampable; // Horizontally injects method\n}\n\nclass Order {\n    use Timestampable;\n}\n\n$user = new User();\necho $user->getCreatedAt();\n?>',
  },
  {
    id: 'php-oop-70',
    round: 7,
    roundTitle: 'Round 7 — Object-Oriented Programming (OOP) in PHP',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'What is Constructor Property Promotion in modern PHP?',
    expectedKeypoints: [
      'Introduced in PHP 8.0 to eliminate repetitive boilerplate code.',
      'Declaring an access modifier (public, protected, private) directly inside __construct parameters causes PHP to automatically declare and assign the property.',
    ],
    modelAnswer:
      'Constructor Property Promotion, introduced in PHP 8.0, dramatically reduces boilerplate code in class definitions. By prefixing constructor arguments with an access modifier (`public`, `protected`, or `private`), PHP automatically defines the property on the class and assigns the passed argument to it upon instantiation.',
    codeSnippet: '<?php\n// Modern PHP 8.0+ Constructor Property Promotion\nclass Customer {\n    public function __construct(\n        public int $id,\n        public string $name,\n        private string $secretKey = ""\n    ) {}\n}\n\n$c = new Customer(1, "Alex", "sec_123");\necho $c->name; // "Alex"\n?>',
  },

  // ==========================================
  // ROUND 8: DATABASE & MYSQL (Questions 71 - 82)
  // ==========================================
  {
    id: 'php-db-71',
    round: 8,
    roundTitle: 'Round 8 — Database, MySQL, MySQLi & PDO',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do you connect PHP with MySQL?',
    expectedKeypoints: [
      'PHP connects to MySQL using two official drivers: PDO (PHP Data Objects) or MySQLi (MySQL Improved).',
      'The legacy mysql_* extension was deprecated in PHP 5.5 and removed in PHP 7.0.',
      'PDO is the industry standard due to database abstraction, prepared statement security, and named parameters.',
    ],
    modelAnswer:
      'In modern PHP, you connect to MySQL using either:\n1. PDO (PHP Data Objects): The recommended industry standard. It provides a consistent data-access abstraction layer supporting 12+ database engines with robust prepared statements.\n2. MySQLi (MySQL Improved): A MySQL-specific driver offering both procedural and object-oriented interfaces.\nThe outdated legacy `mysql_*` functions (`mysql_connect`) were permanently removed in PHP 7.0 due to severe security and performance issues.',
    codeSnippet: '<?php\n// Connecting using PDO\n$dsn = "mysql:host=localhost;dbname=shop;charset=utf8mb4";\n$options = [\n    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,\n    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,\n    PDO::ATTR_EMULATE_PREPARES   => false,\n];\n\ntry {\n    $pdo = new PDO($dsn, "db_user", "db_password", $options);\n} catch (PDOException $e) {\n    throw new PDOException($e->getMessage(), (int)$e->getCode());\n}\n?>',
  },
  {
    id: 'php-db-72',
    round: 8,
    roundTitle: 'Round 8 — Database, MySQL, MySQLi & PDO',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is MySQLi in PHP?',
    expectedKeypoints: [
      'MySQL Improved extension specifically built for MySQL databases.',
      'Supports dual programming paradigms: Object-Oriented and Procedural.',
      'Supports prepared statements, transactions, multiple statements, and connection pooling.',
      'Only works with MySQL databases (no database portability).',
    ],
    modelAnswer:
      'MySQLi (MySQL Improved) is an official database extension designed specifically for MySQL and MariaDB databases. It introduced prepared statements, transactional support, and enhanced debugging over the legacy `mysql` driver. It supports both an Object-Oriented interface (`$mysqli = new mysqli(...)`) and a procedural interface (`mysqli_connect(...)`). Its main limitation is that it works exclusively with MySQL.',
    codeSnippet: '<?php\n// Object-Oriented MySQLi connection\n$mysqli = new mysqli("localhost", "user", "pass", "store");\n\nif ($mysqli->connect_error) {\n    die("Connection failed: " . $mysqli->connect_error);\n}\n?>',
  },
  {
    id: 'php-db-73',
    round: 8,
    roundTitle: 'Round 8 — Database, MySQL, MySQLi & PDO',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is PDO in PHP?',
    expectedKeypoints: [
      'PHP Data Objects: A consistent, lightweight data-access abstraction layer.',
      'Database agnostic: Works with MySQL, PostgreSQL, SQLite, Oracle, SQL Server, and more.',
      'First-class prepared statements with positional (?) and named (:name) placeholders.',
      'Robust error handling via PDOException.',
      'Object-oriented API exclusively.',
    ],
    modelAnswer:
      'PDO (PHP Data Objects) is a database abstraction layer that provides a uniform, object-oriented API for interacting with databases in PHP. By using PDO, your application code remains largely identical whether talking to MySQL, PostgreSQL, SQLite, or Oracle—only the DSN connection string changes. It supports named placeholders (`:email`), comprehensive error handling with exceptions (`PDO::ERRMODE_EXCEPTION`), and robust protection against SQL injection through prepared statements.',
  },
  {
    id: 'php-db-74',
    round: 8,
    roundTitle: 'Round 8 — Database, MySQL, MySQLi & PDO',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between MySQLi and PDO.',
    expectedKeypoints: [
      'Database support: PDO supports 12 different database drivers; MySQLi supports ONLY MySQL/MariaDB.',
      'Named parameters: PDO supports both named (:id) and positional (?) parameters; MySQLi supports ONLY positional (?) parameters.',
      'API style: PDO is strictly Object-Oriented; MySQLi provides both Procedural and Object-Oriented APIs.',
      'Industry preference: PDO is the enterprise standard across modern frameworks (Laravel, Symfony).',
    ],
    modelAnswer:
      'Key differences:\n1. Database Portability: PDO supports 12+ database engines; MySQLi supports only MySQL.\n2. Parameter Binding: PDO supports clean named parameters (`:username`, `:email`) as well as positional parameters (`?`); MySQLi only supports positional markers (`?`) and requires typing strings like `"sii"` in `bind_param()`.\n3. API Paradigm: PDO is strictly Object-Oriented; MySQLi allows both procedural and OO styles.\n4. Adoption: PDO is universally adopted by modern PHP frameworks and ORMs (Doctrine, Eloquent).',
  },
  {
    id: 'php-db-75',
    round: 8,
    roundTitle: 'Round 8 — Database, MySQL, MySQLi & PDO',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a prepared statement, and why are they used?',
    expectedKeypoints: [
      'A feature used to execute the same SQL statement repeatedly with high efficiency and security.',
      'Two-step process: 1. Prepare: SQL template is compiled on database server; 2. Execute: Parameters are sent separately.',
      'Separates SQL code from user-supplied data, making SQL injection impossible.',
      'Performance benefit: Pre-compilation speeds up multiple executions with different parameters.',
    ],
    modelAnswer:
      'A prepared statement is a database feature where the SQL query structure is sent to the database engine and compiled beforehand, with placeholders (`?` or `:name`) marking where dynamic values will go. The user-supplied parameters are then transmitted separately during execution.\nThey are essential for two reasons:\n1. 100% Protection from SQL Injection: Because the SQL syntax is already parsed and compiled before the data arrives, user input can never alter query logic or execute arbitrary commands.\n2. Query Optimization: If executed repeatedly in a loop, the database server caches the query execution plan, improving performance.',
    codeSnippet: '<?php\n// Prepared statement in PDO\n$stmt = $pdo->prepare("SELECT id, name FROM users WHERE email = :email");\n$stmt->execute([\'email\' => $userInputEmail]);\n$user = $stmt->fetch();\n?>',
  },
  {
    id: 'php-db-76',
    round: 8,
    roundTitle: 'Round 8 — Database, MySQL, MySQLi & PDO',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is SQL Injection, and how can you prevent it in PHP?',
    expectedKeypoints: [
      'A security vulnerability where an attacker injects malicious SQL commands into data inputs to manipulate database execution.',
      'Occurs when user input is concatenated directly into SQL queries.',
      'Consequences: Data theft, authentication bypass, data destruction, database takeover.',
      'Prevention: ALWAYS use parameterized queries with Prepared Statements (PDO or MySQLi).',
      'Never concatenate raw $_GET/$_POST variables into SQL strings.',
    ],
    modelAnswer:
      'SQL Injection (SQLi) is a critical security vulnerability where an attacker crafts input containing SQL tokens (e.g., `\' OR 1=1 --`) that gets concatenated directly into an SQL string, altering the query’s structure and execution. This allows attackers to bypass login forms, dump entire databases, or delete tables.\nHow to prevent it in PHP:\n1. Always use Prepared Statements with bound parameters (PDO or MySQLi).\n2. Turn off emulated prepared statements (`PDO::ATTR_EMULATE_PREPARES => false`) to ensure the database engine handles parameter binding natively.\n3. Validate and whitelist dynamic table/column names that cannot be parameterized.\n4. Use the principle of least privilege for database user permissions.',
    codeSnippet: '<?php\n// VULNERABLE TO SQL INJECTION (DO NOT DO THIS!):\n// $pdo->query("SELECT * FROM users WHERE email = \'" . $_POST[\'email\'] . "\'");\n\n// 100% SECURE VIA PDO PREPARED STATEMENT:\n$stmt = $pdo->prepare("SELECT id, password_hash FROM users WHERE email = :email");\n$stmt->execute([\'email\' => $_POST[\'email\']]);\n$user = $stmt->fetch();\n?>',
  },
  {
    id: 'php-db-77',
    round: 8,
    roundTitle: 'Round 8 — Database, MySQL, MySQLi & PDO',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do you insert data into a database using PHP PDO?',
    expectedKeypoints: [
      'Use prepare() with INSERT statement and placeholders.',
      'Execute with parameter array: execute([\'col\' => $val]).',
      'Retrieve generated auto-increment primary key with $pdo->lastInsertId().',
    ],
    modelAnswer:
      'To insert data securely using PDO, prepare an `INSERT INTO` query with named placeholders and execute it with an associative array containing the values. Retrieve the generated primary key using `$pdo->lastInsertId()`.',
    codeSnippet: '<?php\n$sql = "INSERT INTO products (name, price, stock) VALUES (:name, :price, :stock)";\n$stmt = $pdo->prepare($sql);\n\n$stmt->execute([\n    \'name\'  => \'Mechanical Keyboard\',\n    \'price\' => 89.99,\n    \'stock\' => 50,\n]);\n\n$newId = $pdo->lastInsertId();\necho "Product inserted with ID: $newId";\n?>',
  },
  {
    id: 'php-db-78',
    round: 8,
    roundTitle: 'Round 8 — Database, MySQL, MySQLi & PDO',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do you retrieve data from MySQL using PHP PDO?',
    expectedKeypoints: [
      'Use prepare() and execute().',
      'fetch() retrieves a single row.',
      'fetchAll() retrieves all matching rows into an array.',
      'Fetch modes: PDO::FETCH_ASSOC (associative array), PDO::FETCH_OBJ (stdClass object), PDO::FETCH_CLASS (custom class instance).',
    ],
    modelAnswer:
      'To retrieve data, execute a prepared `SELECT` query and use `fetch()` (for a single row) or `fetchAll()` (for all rows). Setting `PDO::FETCH_ASSOC` returns clean associative arrays matching column names without redundant numeric keys.',
    codeSnippet: '<?php\n$stmt = $pdo->prepare("SELECT id, name, price FROM products WHERE price > :min_price");\n$stmt->execute([\'min_price\' => 50]);\n\n// Retrieve all matching records\n$products = $stmt->fetchAll(PDO::FETCH_ASSOC);\n\nforeach ($products as $p) {\n    echo "{$p[\'name\']} - \${$p[\'price\']}<br>";\n}\n?>',
  },
  {
    id: 'php-db-79',
    round: 8,
    roundTitle: 'Round 8 — Database, MySQL, MySQLi & PDO',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do you update and delete records in MySQL using PHP?',
    expectedKeypoints: [
      'UPDATE table SET col = :val WHERE id = :id.',
      'DELETE FROM table WHERE id = :id.',
      'Inspect modified rows using $stmt->rowCount().',
    ],
    modelAnswer:
      'Updates and deletions follow the prepared statement pattern with parameterized `WHERE` clauses. The number of affected rows can be verified using `$stmt->rowCount()`.',
    codeSnippet: '<?php\n// UPDATE\n$updateStmt = $pdo->prepare("UPDATE products SET price = :price WHERE id = :id");\n$updateStmt->execute([\'price\' => 79.99, \'id\' => 1]);\necho "Updated rows: " . $updateStmt->rowCount();\n\n// DELETE\n$deleteStmt = $pdo->prepare("DELETE FROM products WHERE id = :id");\n$deleteStmt->execute([\'id\' => 5]);\necho "Deleted rows: " . $deleteStmt->rowCount();\n?>',
  },
  {
    id: 'php-db-80',
    round: 8,
    roundTitle: 'Round 8 — Database, MySQL, MySQLi & PDO',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are database transactions, and how do you manage them in PHP PDO?',
    expectedKeypoints: [
      'ACID compliance: Grouping multiple SQL queries into a single atomic unit of work.',
      '$pdo->beginTransaction() starts the transaction.',
      '$pdo->commit() saves all changes if all queries succeed.',
      '$pdo->rollBack() reverses all changes inside a catch block if any query fails.',
    ],
    modelAnswer:
      'A database transaction groups multiple SQL operations into an atomic unit: either all succeed (`commit`), or if any failure occurs, the database reverts to its original state (`rollBack`). In PDO, you manage transactions using `$pdo->beginTransaction()`, `$pdo->commit()`, and `$pdo->rollBack()` inside a `try...catch` block.',
    codeSnippet: '<?php\ntry {\n    $pdo->beginTransaction();\n\n    // Deduct from account A\n    $stmt1 = $pdo->prepare("UPDATE accounts SET balance = balance - :amt WHERE id = :id");\n    $stmt1->execute([\'amt\' => 100, \'id\' => 1]);\n\n    // Credit to account B\n    $stmt2 = $pdo->prepare("UPDATE accounts SET balance = balance + :amt WHERE id = :id");\n    $stmt2->execute([\'amt\' => 100, \'id\' => 2]);\n\n    $pdo->commit();\n} catch (Exception $e) {\n    $pdo->rollBack();\n    echo "Transaction failed: " . $e->getMessage();\n}\n?>',
  },

  // ==========================================
  // ROUND 9: FORMS, SESSIONS & SECURITY (Questions 81 - 90)
  // ==========================================
  {
    id: 'php-sec-81',
    round: 9,
    roundTitle: 'Round 9 — Forms, Sessions, Cookies & Web Security',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do you handle HTML forms in PHP, and what is form validation?',
    expectedKeypoints: [
      'HTML form specifies method (GET or POST) and action script.',
      'PHP captures input via $_POST or $_GET.',
      'Form validation verifies that inputs conform to required rules (required fields, valid email, minimum length, numeric ranges) before processing.',
      'Use filter_input() or filter_var() for built-in sanitization and validation.',
    ],
    modelAnswer:
      'HTML forms send user input to a PHP script using either the `GET` or `POST` HTTP method. In PHP, inputs are read from `$_POST` or `$_GET`. Form validation is the critical process of validating that incoming data adheres to business constraints (e.g., non-empty strings, valid email formats, numeric ages) before executing business logic. In PHP, `filter_input()` and `filter_var()` provide standardized validation filters.',
    codeSnippet: '<?php\n$errors = [];\nif ($_SERVER[\'REQUEST_METHOD\'] === \'POST\') {\n    $email = filter_input(INPUT_POST, \'email\', FILTER_VALIDATE_EMAIL);\n    $age = filter_input(INPUT_POST, \'age\', FILTER_VALIDATE_INT);\n\n    if (!$email) $errors[] = "Valid email is required";\n    if (!$age || $age < 18) $errors[] = "Must be 18 or older";\n\n    if (empty($errors)) {\n        // Process verified data\n    }\n}\n?>',
  },
  {
    id: 'php-sec-82',
    round: 9,
    roundTitle: 'Round 9 — Forms, Sessions, Cookies & Web Security',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a session vs a cookie in PHP?',
    expectedKeypoints: [
      'Storage: Sessions store data on the SERVER; Cookies store data on the CLIENT browser.',
      'Security: Sessions are secure from tampering (only a session ID cookie is stored on client); Cookies can be viewed and manipulated by the user.',
      'Capacity: Cookies have a ~4KB size limit per domain; Sessions can store larger objects in server memory or file stores.',
      'Lifecycle: Cookies persist until an expiration timestamp; Sessions expire when the browser closes or after server inactivity.',
    ],
    modelAnswer:
      '- Cookie: A small text file (up to 4KB) stored on the client’s browser via the `Set-Cookie` HTTP response header. Cookies can persist across browser restarts until an expiration timestamp. Because users can inspect or tamper with cookies in their browser, sensitive data (like passwords or privileges) must never be stored in plain cookies.\n- Session: A server-side state mechanism. Session data is stored on the web server (in files, Redis, or Memcached). The client browser only holds a temporary cookie containing an encrypted unique session identifier (`PHPSESSID`). Sessions are vastly more secure for authentication state.',
  },
  {
    id: 'php-sec-83',
    round: 9,
    roundTitle: 'Round 9 — Forms, Sessions, Cookies & Web Security',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do you start, use, and destroy a session in PHP?',
    expectedKeypoints: [
      'session_start(): Must be called at the very beginning of the script before sending any HTML or output.',
      'Store data in $_SESSION array: $_SESSION[\'user_id\'] = 42.',
      'Destroying session completely: $_SESSION = [], delete cookie with setcookie(), and session_destroy().',
      'session_regenerate_id(true) prevents session fixation attacks upon login.',
    ],
    modelAnswer:
      'To manage sessions in PHP:\n1. Start Session: Call `session_start()` before any output (headers or HTML) is sent.\n2. Store / Read Data: Access the superglobal `$_SESSION` array (e.g., `$_SESSION[\'user\'] = $user;`).\n3. Security: Call `session_regenerate_id(true)` upon successful user authentication to prevent session fixation attacks.\n4. Complete Destruction: Empty `$_SESSION = []`, expire the session cookie via `setcookie()`, and call `session_destroy()`.',
    codeSnippet: '<?php\nsession_start();\n\n// Login\n$_SESSION[\'user_id\'] = 101;\nsession_regenerate_id(true); // Protect against session fixation\n\n// Logout & complete destruction\nfunction logout() {\n    $_SESSION = [];\n    if (ini_get("session.use_cookies")) {\n        $params = session_get_cookie_params();\n        setcookie(session_name(), \'\', time() - 42000, $params["path"]);\n    }\n    session_destroy();\n}\n?>',
  },
  {
    id: 'php-sec-84',
    round: 9,
    roundTitle: 'Round 9 — Forms, Sessions, Cookies & Web Security',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between authentication and authorization.',
    expectedKeypoints: [
      'Authentication (AuthN): Verifying identity ("Who are you?"). E.g. verifying email and password hash.',
      'Authorization (AuthZ): Verifying permissions ("What are you allowed to do?"). E.g. checking if a logged-in user has role Admin to delete records.',
      'Authentication always precedes authorization.',
    ],
    modelAnswer:
      '- Authentication (AuthN): The process of verifying who a user is (identity confirmation). Examples include validating username and password, 2FA codes, or biometric scans.\n- Authorization (AuthZ): The process of verifying what resources or actions an authenticated user is permitted to access (permission validation). Examples include checking if an authenticated user has an `admin` role before allowing access to user deletion endpoints.',
  },
  {
    id: 'php-sec-85',
    round: 9,
    roundTitle: 'Round 9 — Forms, Sessions, Cookies & Web Security',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'How do you hash passwords in PHP using password_hash() and password_verify()?',
    expectedKeypoints: [
      'Never store plain text passwords or use outdated hash algorithms (md5, sha1, sha256).',
      'password_hash($password, PASSWORD_BCRYPT or PASSWORD_ARGON2ID): Automatically generates a cryptographically secure salt and computes a slow hash.',
      'password_verify($password, $hash): Safely verifies password against the stored hash in constant time to prevent timing attacks.',
      'password_needs_rehash() checks if cost or algorithm needs updating.',
    ],
    modelAnswer:
      'In PHP, passwords must never be stored in plain text or hashed with obsolete, fast algorithms like MD5 or SHA-256. Modern PHP provides a secure native password hashing API:\n- `password_hash($password, PASSWORD_DEFAULT)`: Automatically generates a cryptographically secure random salt and computes a slow, salted hash using bcrypt or Argon2id.\n- `password_verify($password, $hash)`: Extracts the algorithm, cost, and salt embedded inside the hash string and securely verifies whether the candidate password matches in constant time, preventing timing attacks.',
    codeSnippet: '<?php\n// 1. Registration - Hashing\n$plainPassword = "SecurePassword!123";\n$hashedPassword = password_hash($plainPassword, PASSWORD_DEFAULT);\n\n// 2. Login - Verification\nif (password_verify($plainPassword, $hashedPassword)) {\n    echo "Login successful!";\n} else {\n    echo "Invalid credentials.";\n}\n?>',
  },
  {
    id: 'php-sec-86',
    round: 9,
    roundTitle: 'Round 9 — Forms, Sessions, Cookies & Web Security',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is Cross-Site Scripting (XSS), and how do you prevent it in PHP?',
    expectedKeypoints: [
      'XSS occurs when malicious JavaScript code is injected into web pages viewed by other users.',
      'Stored XSS (saved in database) and Reflected XSS (reflected via URL query parameters).',
      'Consequences: Session cookie theft, redirecting to malicious phishing sites, unauthorized actions.',
      'Prevention: Context-aware output escaping using htmlspecialchars($str, ENT_QUOTES, "UTF-8").',
      'Set session cookies with HttpOnly and Secure flags so JS cannot read document.cookie.',
      'Implement Content Security Policy (CSP) headers.',
    ],
    modelAnswer:
      'Cross-Site Scripting (XSS) is a vulnerability where an attacker injects executable client-side JavaScript into a web application, which then executes in the browsers of victim users. Attackers use XSS to hijack session cookies, deface sites, or redirect users to malicious domains.\nHow to prevent XSS in PHP:\n1. Context-aware output escaping: Always wrap dynamic output in `htmlspecialchars($data, ENT_QUOTES, \'UTF-8\')`.\n2. Mark session cookies as `HttpOnly` and `Secure` (`session.cookie_httponly = 1`), preventing JavaScript from accessing `document.cookie`.\n3. Send Content Security Policy (CSP) headers restricting where scripts can execute from.\n4. Modern templating engines (Blade, Twig) escape variables by default (`{{ $var }}`).',
    codeSnippet: '<?php\n// VULNERABLE TO XSS:\n// echo "Hello, " . $_GET[\'name\'];\n\n// SECURE WITH htmlspecialchars:\necho "Hello, " . htmlspecialchars($_GET[\'name\'] ?? \'\', ENT_QUOTES, \'UTF-8\');\n?>',
  },
  {
    id: 'php-sec-87',
    round: 9,
    roundTitle: 'Round 9 — Forms, Sessions, Cookies & Web Security',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is Cross-Site Request Forgery (CSRF), and how is it prevented in PHP?',
    expectedKeypoints: [
      'CSRF tricks an authenticated user’s browser into sending unauthorized commands to a web application where they are logged in.',
      'Exploits the fact that the browser automatically includes authentication cookies with every cross-site request.',
      'Prevention: Anti-CSRF synchronization tokens generated in session and validated on POST requests.',
      'Set SameSite=Lax or SameSite=Strict on session cookies.',
    ],
    modelAnswer:
      'Cross-Site Request Forgery (CSRF) is an attack where a malicious third-party site tricks a victim’s browser into submitting unauthorized requests to a web application where the victim is currently authenticated (e.g., submitting a hidden form that triggers a password change or bank transfer).\nHow to prevent CSRF in PHP:\n1. CSRF Tokens: Generate a cryptographically secure random token (`bin2hex(random_bytes(32))`) stored in the user’s session, render it inside forms as a hidden field, and verify it on every state-changing POST/PUT/DELETE request using `hash_equals()`.\n2. SameSite Cookie Attribute: Configure session cookies with `SameSite=Lax` or `SameSite=Strict` so the browser does not transmit session cookies on cross-site requests.',
    codeSnippet: '<?php\nsession_start();\n\n// Generate CSRF token if not set\n$_SESSION[\'csrf_token\'] ??= bin2hex(random_bytes(32));\n\n// Verification on POST\nif ($_SERVER[\'REQUEST_METHOD\'] === \'POST\') {\n    $token = $_POST[\'csrf_token\'] ?? \'\';\n    if (!hash_equals($_SESSION[\'csrf_token\'], $token)) {\n        http_response_code(403);\n        die("CSRF Token Verification Failed");\n    }\n}\n?>',
  },

  // ==========================================
  // ROUND 10: CODING CHALLENGES (Questions 88 - 95)
  // ==========================================
  {
    id: 'php-code-88',
    round: 10,
    roundTitle: 'Round 10 — High-Frequency Coding & Problem Solving',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Write a PHP function to check whether a string is a palindrome.',
    expectedKeypoints: [
      'A palindrome reads the same backwards as forwards (e.g. "racecar", "madam").',
      'Normalize the string: remove non-alphanumeric characters and convert to lowercase.',
      'Compare original string with its reversed version using strrev().',
    ],
    modelAnswer:
      'To determine whether a string is a palindrome, normalize the text by stripping whitespace and punctuation with `preg_replace()`, convert it to lowercase with `strtolower()`, and check if the resulting string matches its reversed counterpart created with `strrev()`.',
    codeSnippet: '<?php\nfunction isPalindrome(string $str): bool {\n    $clean = strtolower(preg_replace("/[^a-zA-Z0-9]/", "", $str));\n    return $clean === strrev($clean);\n}\n\nvar_dump(isPalindrome("A man, a plan, a canal: Panama")); // bool(true)\nvar_dump(isPalindrome("hello")); // bool(false)\n?>',
  },
  {
    id: 'php-code-89',
    round: 10,
    roundTitle: 'Round 10 — High-Frequency Coding & Problem Solving',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Write a PHP script to generate the Fibonacci series up to N terms.',
    expectedKeypoints: [
      'Series starts with 0 and 1, and each subsequent number is the sum of the two preceding numbers.',
      'Iterative approach with an array or tracking two variables (O(N) time, O(1) extra space).',
    ],
    modelAnswer:
      'The Fibonacci series can be generated iteratively by maintaining an array initialized with `[0, 1]` and appending the sum of the last two items in a loop.',
    codeSnippet: '<?php\nfunction generateFibonacci(int $n): array {\n    if ($n <= 0) return [];\n    if ($n === 1) return [0];\n    \n    $fib = [0, 1];\n    for ($i = 2; $i < $n; $i++) {\n        $fib[] = $fib[$i - 1] + $fib[$i - 2];\n    }\n    return $fib;\n}\n\nprint_r(generateFibonacci(8)); // [0, 1, 1, 2, 3, 5, 8, 13]\n?>',
  },
  {
    id: 'php-code-90',
    round: 10,
    roundTitle: 'Round 10 — High-Frequency Coding & Problem Solving',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Write a PHP function to check whether a number is prime.',
    expectedKeypoints: [
      'A prime number is greater than 1 and has no positive divisors other than 1 and itself.',
      'Numbers <= 1 are not prime. 2 is prime.',
      'Optimization: Only check divisibility up to sqrt(N) with step 2 (skip even numbers).',
    ],
    modelAnswer:
      'A number is prime if it is greater than 1 and divisible only by 1 and itself. We optimize the test by checking divisibility only up to the square root of $n$.',
    codeSnippet: '<?php\nfunction isPrime(int $n): bool {\n    if ($n <= 1) return false;\n    if ($n === 2) return true;\n    if ($n % 2 === 0) return false;\n    \n    $limit = (int)sqrt($n);\n    for ($i = 3; $i <= $limit; $i += 2) {\n        if ($n % $i === 0) return false;\n    }\n    return true;\n}\n\nvar_dump(isPrime(29)); // bool(true)\nvar_dump(isPrime(15)); // bool(false)\n?>',
  },
  {
    id: 'php-code-91',
    round: 10,
    roundTitle: 'Round 10 — High-Frequency Coding & Problem Solving',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Write a PHP function to find the second-largest number in an array without sorting.',
    expectedKeypoints: [
      'Single pass algorithm running in O(N) time without using sort() or rsort().',
      'Track $max and $secondMax initialized to PHP_INT_MIN.',
      'Handles arrays with duplicates properly.',
    ],
    modelAnswer:
      'We can find the second-largest number in a single $O(N)$ pass by tracking two variables, `$max` and `$secondMax`, initialized to `PHP_INT_MIN`. If a number exceeds `$max`, `$secondMax` takes the old `$max`, and `$max` updates to the current number.',
    codeSnippet: '<?php\nfunction findSecondLargest(array $nums): ?int {\n    if (count($nums) < 2) return null;\n    \n    $max = PHP_INT_MIN;\n    $second = PHP_INT_MIN;\n    \n    foreach ($nums as $val) {\n        if ($val > $max) {\n            $second = $max;\n            $max = $val;\n        } elseif ($val > $second && $val < $max) {\n            $second = $val;\n        }\n    }\n    \n    return $second === PHP_INT_MIN ? null : $second;\n}\n\necho findSecondLargest([12, 35, 1, 10, 34, 1]); // 34\n?>',
  },
  {
    id: 'php-code-92',
    round: 10,
    roundTitle: 'Round 10 — High-Frequency Coding & Problem Solving',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do you remove duplicate values from an array in PHP?',
    expectedKeypoints: [
      'Built-in function: array_unique($array).',
      'Preserves original keys of the first encountered items (use array_values to reset keys).',
      'Flag options: SORT_REGULAR, SORT_NUMERIC, SORT_STRING.',
    ],
    modelAnswer:
      'You remove duplicate values using `array_unique($array)`. Because `array_unique()` retains the original array keys, use `array_values()` to reset the array to a continuous sequential zero-indexed list.',
    codeSnippet: '<?php\n$items = [1, 2, 2, 3, 4, 4, 5];\n$unique = array_values(array_unique($items));\nprint_r($unique); // [1, 2, 3, 4, 5]\n?>',
  },
  {
    id: 'php-code-93',
    round: 10,
    roundTitle: 'Round 10 — High-Frequency Coding & Problem Solving',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Write a PHP function to count vowels in a string.',
    expectedKeypoints: [
      'Vowels: a, e, i, o, u (case-insensitive).',
      'Approach 1: Regular expression preg_match_all("/[aeiou]/i", $str, $matches).',
      'Approach 2: Character loop checking against an array/lookup set.',
    ],
    modelAnswer:
      'You can count vowels using `preg_match_all()` with a case-insensitive pattern `/[aeiou]/i` or by iterating through characters and checking membership in an array of vowels.',
    codeSnippet: '<?php\nfunction countVowels(string $str): int {\n    return preg_match_all("/[aeiou]/i", $str);\n}\n\necho countVowels("Full Stack PHP Engineer"); // 7\n?>',
  },
  {
    id: 'php-code-94',
    round: 10,
    roundTitle: 'Round 10 — High-Frequency Coding & Problem Solving',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Write a PHP function to check whether two strings are anagrams.',
    expectedKeypoints: [
      'Two strings are anagrams if they contain the exact same characters in the exact same frequency, but in a different order.',
      'Approach 1: Sort characters and compare: count_chars($str1, 1) === count_chars($str2, 1).',
      'Approach 2: str_split(), sort(), and implode().',
    ],
    modelAnswer:
      'Two strings are anagrams if they contain the identical set of characters with identical frequencies. In PHP, this can be computed using `count_chars($str, 1)`, which returns an array of character byte counts.',
    codeSnippet: '<?php\nfunction isAnagram(string $a, string $b): bool {\n    $cleanA = strtolower(preg_replace("/[^a-z]/", "", $a));\n    $cleanB = strtolower(preg_replace("/[^a-z]/", "", $b));\n    \n    return count_chars($cleanA, 1) === count_chars($cleanB, 1);\n}\n\nvar_dump(isAnagram("listen", "silent")); // bool(true)\nvar_dump(isAnagram("triangle", "integral")); // bool(true)\n?>',
  },
  {
    id: 'php-code-95',
    round: 10,
    roundTitle: 'Round 10 — High-Frequency Coding & Problem Solving',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'How do you perform a complete MySQL CRUD operation using PHP PDO?',
    expectedKeypoints: [
      'Create (INSERT), Read (SELECT), Update (UPDATE), Delete (DELETE).',
      'All statements must use prepared statements with parameter binding.',
    ],
    modelAnswer:
      'A complete CRUD (Create, Read, Update, Delete) implementation in PHP using PDO consists of prepared statements for each operation.',
    codeSnippet: '<?php\n// 1. CREATE\n$insert = $pdo->prepare("INSERT INTO users (name, email) VALUES (:name, :email)");\n$insert->execute([\'name\' => \'Alice\', \'email\' => \'alice@example.com\']);\n$userId = $pdo->lastInsertId();\n\n// 2. READ\n$select = $pdo->prepare("SELECT * FROM users WHERE id = :id");\n$select->execute([\'id\' => $userId]);\n$user = $select->fetch(PDO::FETCH_ASSOC);\n\n// 3. UPDATE\n$update = $pdo->prepare("UPDATE users SET name = :name WHERE id = :id");\n$update->execute([\'name\' => \'Alice Smith\', \'id\' => $userId]);\n\n// 4. DELETE\n$delete = $pdo->prepare("DELETE FROM users WHERE id = :id");\n$delete->execute([\'id\' => $userId]);\n?>',
  },
];
