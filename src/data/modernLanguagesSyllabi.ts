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
      practiceQuestion: `Hands-on exercise covering ${d.topics[0]}, ${d.topics[1]}, and ${d.topics[2]}`,
      completed: false,
      topics,
      tasks: [d.topics[0], d.topics[1], d.topics[2]],
    };
  });
}

// ============================================================================
// 1. PHP: 30-Day Placement Syllabus (Exact Topics from User Request)
// ============================================================================
export const PHP_30_DAYS: Array<{
  day: number;
  title: string;
  topics: [string, string, string];
  descriptions: [string, string, string];
}> = [
  {
    day: 1,
    title: 'PHP Introduction & Setup',
    topics: ['Introduction to PHP', 'Features & Uses', 'PHP Setup'],
    descriptions: [
      'Overview of PHP as a server-side scripting language and web execution model.',
      'Key features of PHP, open-source ecosystem, and widespread web applications.',
      'Installing PHP, local web server environment (XAMPP/MAMP/Docker), and verifying PHP CLI/CGI.',
    ],
  },
  {
    day: 2,
    title: 'PHP Syntax, Variables & Constants',
    topics: ['PHP Syntax', 'Variables', 'Constants'],
    descriptions: [
      'PHP script tags (<?php ?>), embedding in HTML, semicolons, and code structure.',
      'Variable declaration with $, naming conventions, dynamic typing, and variable variables.',
      'Defining constants with define() and const keyword, and predefined/magic constants.',
    ],
  },
  {
    day: 3,
    title: 'Data Types, Casting & Type Checking',
    topics: ['Data Types', 'Type Casting', 'Type Checking'],
    descriptions: [
      'Scalar types (int, float, string, bool), compound types (array, object), and special types.',
      'Explicit and implicit type conversion in PHP and casting operators ((int), (string)).',
      'Using is_int(), is_string(), is_array(), and gettype() for runtime validation.',
    ],
  },
  {
    day: 4,
    title: 'Operators & Logical Flow',
    topics: ['Operators', 'Comparison Operators', 'Logical Operators'],
    descriptions: [
      'Arithmetic, assignment, increment/decrement, and string concatenation (.) operators.',
      'Equal (==), identical (===), spaceship (<=>), and comparison nuances.',
      'Boolean operators (&&, ||, !, and/or), short-circuit evaluation, and operator precedence.',
    ],
  },
  {
    day: 5,
    title: 'Strings & Text Processing',
    topics: ['Strings', 'String Functions', 'String Formatting'],
    descriptions: [
      'Single vs double quotes, variable parsing in strings, and heredoc/nowdoc syntax.',
      'Essential functions: strlen(), strpos(), substr(), str_replace(), and trim().',
      'Formatting with sprintf(), printf(), number_format(), and multibyte string handling (mb_*).',
    ],
  },
  {
    day: 6,
    title: 'Arrays: Indexed & Associative',
    topics: ['Arrays', 'Indexed Arrays', 'Associative Arrays'],
    descriptions: [
      'PHP array fundamentals: ordered map structure and dynamic resizing.',
      'Zero-indexed sequential arrays, push/pop operations, and counting elements.',
      'Key-value pairs, accessing associative elements, and dictionary patterns.',
    ],
  },
  {
    day: 7,
    title: 'Multidimensional Arrays & Iteration',
    topics: ['Multidimensional Arrays', 'Array Functions', 'Array Iteration'],
    descriptions: [
      'Nested arrays, accessing multi-level values, and matrix structures.',
      'Built-in utilities: array_merge(), array_slice(), in_array(), array_keys(), and array_values().',
      'Iterating collections with foreach ($arr as $key => $val) and array pointer functions.',
    ],
  },
  {
    day: 8,
    title: 'Conditionals & Branching',
    topics: ['if-else', 'switch', 'Ternary Operator'],
    descriptions: [
      'if, else, and elseif control structures for conditional program flow.',
      'switch-case statement with break, default clauses, and match expressions (PHP 8).',
      'Ternary operator (? :) and null coalescing operator (??) for concise logic.',
    ],
  },
  {
    day: 9,
    title: 'Loop Structures',
    topics: ['for Loop', 'while Loop', 'do-while Loop'],
    descriptions: [
      'Count-controlled for loop iteration, step increments, and loop counter patterns.',
      'Condition-controlled while loop execution and infinite loop prevention.',
      'do-while loop guaranteeing at least one execution pass before evaluation.',
    ],
  },
  {
    day: 10,
    title: 'Functions & Return Values',
    topics: ['Functions', 'Parameters', 'Return Values'],
    descriptions: [
      'Declaring reusable function blocks, naming rules, and global vs local variable scope.',
      'Passing arguments by value vs by reference (&), and type declaration in parameters.',
      'Returning values, return type declarations, and early return patterns.',
    ],
  },
  {
    day: 11,
    title: 'Advanced Functions & Closures',
    topics: ['Default Parameters', 'Variable Arguments', 'Anonymous Functions'],
    descriptions: [
      'Optional function parameters with default values and named arguments in PHP 8.',
      'Variadic functions using splat operator (...$args) and func_get_args().',
      'Closures, anonymous functions, arrow functions (fn() =>), and use keyword for lexical scope.',
    ],
  },
  {
    day: 12,
    title: 'Web Forms & HTTP Methods',
    topics: ['Forms', 'GET', 'POST'],
    descriptions: [
      'HTML form elements, action and method attributes, and PHP form handling pipeline.',
      'Superglobal $_GET, URL query parameters, visibility, and cacheable idempotent requests.',
      'Superglobal $_POST, request body payload handling, and handling sensitive user submissions.',
    ],
  },
  {
    day: 13,
    title: 'Form Validation, Sanitization & File Uploads',
    topics: ['Form Validation', 'Sanitization', 'File Upload'],
    descriptions: [
      'Validating required fields, emails, numeric bounds, and displaying error feedback.',
      'Sanitizing user input with filter_var(), htmlspecialchars(), and preventing XSS.',
      'Managing file uploads via enctype="multipart/form-data", $_FILES array, and move_uploaded_file().',
    ],
  },
  {
    day: 14,
    title: 'State Management & Session Security',
    topics: ['Cookies', 'Sessions', 'Session Security'],
    descriptions: [
      'Setting and reading client-side cookies with setcookie(), expiration, and $_COOKIE.',
      'Managing server sessions with session_start(), $_SESSION superglobal, and session destruction.',
      'Hardening sessions against hijacking and fixation: session_regenerate_id() and HttpOnly/Secure flags.',
    ],
  },
  {
    day: 15,
    title: 'File Inclusions & Modular Architecture',
    topics: ['Include', 'Require', 'PHP Modules'],
    descriptions: [
      'include vs include_once statements and non-fatal warning handling on missing files.',
      'require vs require_once statements and fatal error termination for mission-critical templates.',
      'Architecting reusable header/footer layouts, config files, and modular script organization.',
    ],
  },
  {
    day: 16,
    title: 'Object-Oriented PHP Fundamentals',
    topics: ['OOP Introduction', 'Classes', 'Objects'],
    descriptions: [
      'OOP paradigm advantages in enterprise applications and modular code organization.',
      'Defining classes, properties, methods, and encapsulation principles in PHP.',
      'Instantiating objects using new keyword, object references, and method invocation (->).',
    ],
  },
  {
    day: 17,
    title: 'Constructors, Destructors & $this',
    topics: ['Constructors', 'Destructors', '$this'],
    descriptions: [
      '__construct() magic method, constructor property promotion (PHP 8), and object initialization.',
      '__destruct() lifecycle cleanup, closing resources, and garbage collection behavior.',
      'Using the $this pseudo-variable to reference the calling instance and instance properties.',
    ],
  },
  {
    day: 18,
    title: 'Inheritance & Method Overriding',
    topics: ['Inheritance', 'Method Overriding', 'parent'],
    descriptions: [
      'Class inheritance using extends keyword and DRY class hierarchy design.',
      'Overriding parent class methods in child classes and final keyword restrictions.',
      'Calling superclass methods and constructors using parent::__construct() and parent::method().',
    ],
  },
  {
    day: 19,
    title: 'Encapsulation & Access Modifiers',
    topics: ['Encapsulation', 'Access Modifiers', 'Getters & Setters'],
    descriptions: [
      'Data hiding principles and preventing external direct state mutation.',
      'public, private, and protected visibility modifiers for class members.',
      'Writing getter and setter methods with validation logic and type safety.',
    ],
  },
  {
    day: 20,
    title: 'Abstract Classes, Interfaces & Traits',
    topics: ['Abstract Classes', 'Interfaces', 'Traits'],
    descriptions: [
      'abstract classes and abstract methods enforcing structural blueprints for child classes.',
      'interface keyword, implements, and achieving multiple interface polymorphism.',
      'Traits for horizontal code reuse across independent class hierarchies and conflict resolution.',
    ],
  },
  {
    day: 21,
    title: 'Exception & Error Handling',
    topics: ['Exception Handling', 'try-catch', 'Custom Exceptions'],
    descriptions: [
      'PHP error reporting levels, Error vs Exception hierarchy in PHP 7/8.',
      'try, catch, and finally blocks for intercepting and handling runtime exceptions gracefully.',
      'Extending the base Exception class to create domain-specific custom application exceptions.',
    ],
  },
  {
    day: 22,
    title: 'File System Operations',
    topics: ['File Handling', 'Reading Files', 'Writing Files'],
    descriptions: [
      'Working with the file system: file_exists(), filesize(), unlink(), and file permissions.',
      'Reading files using file_get_contents(), fopen(), fread(), fgets(), and fclose().',
      'Writing and appending data using file_put_contents(), fwrite(), and lock flags (LOCK_EX).',
    ],
  },
  {
    day: 23,
    title: 'MySQL & Database Connectivity',
    topics: ['MySQL', 'Database Connection', 'CRUD'],
    descriptions: [
      'Relational database concepts with MySQL and establishing a connection using mysqli.',
      'Handling connection errors, character sets, and connection pooling best practices.',
      'Executing basic CRUD operations (Create, Read, Update, Delete) via SQL queries.',
    ],
  },
  {
    day: 24,
    title: 'PDO & SQL Injection Prevention',
    topics: ['PDO', 'Prepared Statements', 'SQL Injection Prevention'],
    descriptions: [
      'PHP Data Objects (PDO) abstraction layer, DSN connection string, and error mode settings.',
      'Prepared statements with PDO: prepare(), bindParam(), bindValue(), and execute().',
      'Protecting databases against SQL injection vulnerabilities and input sanitization.',
    ],
  },
  {
    day: 25,
    title: 'JSON & Web APIs',
    topics: ['JSON', 'APIs', 'HTTP Requests'],
    descriptions: [
      'Encoding and decoding JSON data using json_encode() and json_decode() with associative flag.',
      'Creating RESTful API endpoints in PHP and setting Content-Type: application/json headers.',
      'Making external HTTP requests using cURL extension and stream context options.',
    ],
  },
  {
    day: 26,
    title: 'Composer, Packages & Autoloading',
    topics: ['Composer', 'Packages', 'Autoloading'],
    descriptions: [
      'Introduction to Composer dependency manager and composer.json project manifest.',
      'Installing and managing third-party vendor packages from Packagist repository.',
      'PSR-4 autoloading standard and automatic class resolution via vendor/autoload.php.',
    ],
  },
  {
    day: 27,
    title: 'MVC Architecture & Routing',
    topics: ['MVC Architecture', 'Routing', 'Controllers'],
    descriptions: [
      'Model-View-Controller design pattern and separation of business logic from UI presentation.',
      'Front controller pattern, htaccess rewrite rules, and building a lightweight custom router.',
      'Controller classes, handling request actions, and passing data to views.',
    ],
  },
  {
    day: 28,
    title: 'Laravel Introduction & Routing',
    topics: ['Laravel Introduction', 'Laravel Routing', 'Laravel Controllers'],
    descriptions: [
      'Overview of the Laravel modern PHP ecosystem, directory structure, and Artisan CLI.',
      'Defining web and API routes in routes/web.php, route parameters, named routes, and route groups.',
      'Generating controllers with artisan make:controller and resource controllers.',
    ],
  },
  {
    day: 29,
    title: 'Laravel Eloquent ORM & Migrations',
    topics: ['Laravel Models', 'Migrations', 'Eloquent ORM'],
    descriptions: [
      'Creating Eloquent models, table conventions, and fillable attributes.',
      'Database migrations: creating schema tables, rollbacks, and database seeders.',
      'ActiveRecord query syntax in Eloquent, relationships (hasMany, belongsTo), and eager loading.',
    ],
  },
  {
    day: 30,
    title: 'Authentication, REST APIs & PHP Best Practices',
    topics: ['Authentication', 'REST APIs', 'PHP Best Practices'],
    descriptions: [
      'Implementing user authentication, password hashing with password_hash(), and session guards.',
      'Building secure RESTful JSON APIs with proper HTTP status codes, middleware, and rate limiting.',
      'PSR coding standards, strict types (declare(strict_types=1)), OPcache tuning, and production hardening.',
    ],
  },
];

// ============================================================================
// 2. RUBY: 30-Day Placement Syllabus (Exact Topics from User Request)
// ============================================================================
export const RUBY_30_DAYS: Array<{
  day: number;
  title: string;
  topics: [string, string, string];
  descriptions: [string, string, string];
}> = [
  {
    day: 1,
    title: 'Ruby Introduction & Setup',
    topics: ['Introduction to Ruby', 'Features', 'Installation'],
    descriptions: [
      'Overview of Ruby as a dynamic, purely object-oriented, human-centric programming language.',
      'Core philosophy: developer happiness, everything is an object, and elegant expressive syntax.',
      'Installing Ruby via rbenv/rvm, running scripts, and exploring the interactive IRB shell.',
    ],
  },
  {
    day: 2,
    title: 'Syntax, Variables & Constants',
    topics: ['Syntax', 'Variables', 'Constants'],
    descriptions: [
      'Ruby indentation conventions, lack of semicolons, and code structure.',
      'Local variables, variable naming rules, dynamic typing, and parallel assignment.',
      'Constants starting with uppercase letters, constant reassignment warnings, and namespaces.',
    ],
  },
  {
    day: 3,
    title: 'Data Types, Conversions & Operators',
    topics: ['Data Types', 'Type Conversion', 'Operators'],
    descriptions: [
      'Core types: Integer, Float, String, Symbol, Boolean, NilClass, and Array.',
      'Explicit conversion methods: to_i, to_s, to_f, to_a, and truthy/falsy rules (only nil and false are falsy).',
      'Arithmetic, comparison, logical, and spaceship (<=>) comparison operators.',
    ],
  },
  {
    day: 4,
    title: 'Strings & String Processing',
    topics: ['Strings', 'String Methods', 'String Interpolation'],
    descriptions: [
      'Single-quoted vs double-quoted strings, mutable strings, and frozen string literals.',
      'Essential methods: length, upcase, downcase, strip, split, sub, gsub, and reverse.',
      'String interpolation using #{expr} and heredoc multiline syntax.',
    ],
  },
  {
    day: 5,
    title: 'Arrays & Array Operations',
    topics: ['Arrays', 'Array Methods', 'Array Iteration'],
    descriptions: [
      'Ordered collections, mixed data types, negative indexing, and range indexing.',
      'push, pop, shift, unshift, concat, include?, and flattening arrays.',
      'Iterating arrays using each, each_with_index, and transforming arrays.',
    ],
  },
  {
    day: 6,
    title: 'Hashes & Key-Value Dictionaries',
    topics: ['Hashes', 'Hash Methods', 'Nested Hashes'],
    descriptions: [
      'Key-value pairs, hash rocket (=>) syntax vs modern JSON-style syntax (key: value).',
      'keys, values, has_key?, fetch with default values, and merge.',
      'Deep nested hashes, digging values using dig, and multidimensional dictionaries.',
    ],
  },
  {
    day: 7,
    title: 'Ranges, Symbols & Numbers',
    topics: ['Ranges', 'Symbols', 'Numbers'],
    descriptions: [
      'Inclusive (..) and exclusive (...) ranges, range methods, and converting ranges to arrays.',
      'Symbols (:name) as immutable, unique identifiers, memory efficiency vs strings.',
      'Numeric hierarchy: Integer, Float, Rational, Complex, and number methods (round, abs).',
    ],
  },
  {
    day: 8,
    title: 'Conditions & Control Flow',
    topics: ['Conditions', 'if/unless', 'case'],
    descriptions: [
      'Conditional branching with if, elsif, else, and inline modifier statements.',
      'unless statements for negative conditions and clear idiom expressions.',
      'case / when statements with triple equals (===) pattern matching behavior.',
    ],
  },
  {
    day: 9,
    title: 'Loops & Iteration Primitives',
    topics: ['Loops', 'while/until', 'for'],
    descriptions: [
      'Infinite loop with break/next keywords and loop construct.',
      'while condition loops and idiomatic until condition loops.',
      'for loops in Ruby, times iterator, and loop scope considerations.',
    ],
  },
  {
    day: 10,
    title: 'Methods, Parameters & Returns',
    topics: ['Methods', 'Parameters', 'Return Values'],
    descriptions: [
      'Defining methods with def keyword, naming conventions (predicate methods with ? and destructive with !).',
      'Positional parameters, default arguments, and keyword arguments.',
      'Implicit return of the last evaluated expression vs explicit return.',
    ],
  },
  {
    day: 11,
    title: 'Blocks, Yield & Procs',
    topics: ['Blocks', 'yield', 'Procs'],
    descriptions: [
      'Ruby blocks with do..end and {..}, passing blocks to methods.',
      'The yield keyword, checking block presence with block_given?, and passing block arguments.',
      'Proc objects, converting blocks to Procs (&block), and calling Procs with call.',
    ],
  },
  {
    day: 12,
    title: 'Lambdas, Closures & Higher-Order Functions',
    topics: ['Lambdas', 'Closures', 'Higher-Order Functions'],
    descriptions: [
      'Creating lambdas (lambda {} or ->(){}), arity checking differences between Procs and Lambdas.',
      'Closures capturing lexical binding scope and variable persistence.',
      'Passing functions as arguments and returning callable functions.',
    ],
  },
  {
    day: 13,
    title: 'Object-Oriented Ruby: Classes & Objects',
    topics: ['Classes', 'Objects', 'Constructors'],
    descriptions: [
      'Defining classes with class keyword and naming conventions.',
      'Instantiating objects with ClassName.new and object identity (object_id).',
      'The initialize method as the object constructor and initializing instance state.',
    ],
  },
  {
    day: 14,
    title: 'Variables & Scope in Classes',
    topics: ['Instance Variables', 'Class Variables', 'Class Methods'],
    descriptions: [
      'Instance variables (@var), encapsulation, and accessor helpers (attr_reader, attr_writer, attr_accessor).',
      'Class variables (@@var), class hierarchy sharing, and class instance variables (@var on class).',
      'Defining class methods with def self.method_name and factory patterns.',
    ],
  },
  {
    day: 15,
    title: 'Inheritance, Overriding & Modules',
    topics: ['Inheritance', 'Method Overriding', 'Modules'],
    descriptions: [
      'Single inheritance hierarchy using < operator and Object/BasicObject ancestor chain.',
      'Overriding parent methods and invoking the parent method using super keyword.',
      'Defining modules with module keyword for namespacing and constant groupings.',
    ],
  },
  {
    day: 16,
    title: 'Mixins, Encapsulation & Polymorphism',
    topics: ['Mixins', 'Encapsulation', 'Polymorphism'],
    descriptions: [
      'include vs prepend vs extend for mixing module behavior into classes.',
      'Access control in Ruby: public, private, and protected method visibility.',
      'Duck typing and polymorphism in Ruby: "If it walks like a duck and quacks like a duck".',
    ],
  },
  {
    day: 17,
    title: 'Exception Handling in Ruby',
    topics: ['Exception Handling', 'begin/rescue', 'Custom Exceptions'],
    descriptions: [
      'Ruby exception hierarchy: StandardError vs Exception and error propagation.',
      'begin, rescue, ensure, else, and retry blocks for robust error recovery.',
      'Defining custom exception classes inheriting from StandardError with custom messages.',
    ],
  },
  {
    day: 18,
    title: 'File System Operations',
    topics: ['File Handling', 'Reading Files', 'Writing Files'],
    descriptions: [
      'The File class, file permissions, File.exist?, and path utilities (File.join).',
      'Reading entire files with File.read or line-by-line reading with File.foreach.',
      'Writing to files with File.open and block ensuring automatic descriptor closure.',
    ],
  },
  {
    day: 19,
    title: 'Regular Expressions & Pattern Matching',
    topics: ['Regular Expressions', 'Pattern Matching', 'String Processing'],
    descriptions: [
      'Regexp literals (/pattern/), character classes, quantifiers, and regex flags.',
      'Match operator (=~), MatchData object, and modern pattern matching (in / case-in).',
      'Extracting and sanitizing data using scan, match, and capturing groups.',
    ],
  },
  {
    day: 20,
    title: 'Iterators & Enumerable Fundamentals',
    topics: ['Iterators', 'each', 'map/select'],
    descriptions: [
      'The Enumerable module and its central role in Ruby collections.',
      'Iterating with each, reverse_each, and step iterators.',
      'Transforming collections with map/collect and filtering with select/reject/find.',
    ],
  },
  {
    day: 21,
    title: 'Gems, Bundler & Ecosystem',
    topics: ['Gems', 'Bundler', 'RubyGems'],
    descriptions: [
      'RubyGems package management system and searching community gems.',
      'Gemfile, Gemfile.lock, and dependency resolution using Bundler.',
      'bundle install, bundle exec, and managing development vs production gems.',
    ],
  },
  {
    day: 22,
    title: 'JSON, Serialization & APIs',
    topics: ['JSON', 'Serialization', 'APIs'],
    descriptions: [
      'Working with the json gem: JSON.generate, JSON.parse, and symbol conversion.',
      'Serializing objects to YAML and Marshal formats.',
      'Making HTTP calls using Net::HTTP, Faraday, and parsing RESTful responses.',
    ],
  },
  {
    day: 23,
    title: 'Testing with RSpec & Debugging',
    topics: ['Testing', 'RSpec', 'Debugging'],
    descriptions: [
      'Principles of Test-Driven Development (TDD) in Ruby and unit testing concepts.',
      'RSpec syntax: describe, context, it blocks, and expect(...).to matchers.',
      'Debugging Ruby applications with debug gem (binding.b / binding.pry) and stack traces.',
    ],
  },
  {
    day: 24,
    title: 'Database Basics & SQL in Ruby',
    topics: ['Database Basics', 'SQL with Ruby', 'Database Connection'],
    descriptions: [
      'Connecting to relational databases (PostgreSQL/SQLite) using database adapter gems.',
      'Executing raw SQL queries, parameterized queries, and record handling.',
      'Connection management, error handling, and transaction safety in Ruby scripts.',
    ],
  },
  {
    day: 25,
    title: 'Advanced Blocks, Enumerable & Functional Ruby',
    topics: ['Ruby Blocks Advanced', 'Enumerable', 'Functional Programming'],
    descriptions: [
      'Symbol-to-proc shorthand (&:method_name) and currying functions.',
      'Advanced Enumerable utilities: reduce/inject, group_by, partition, any?, all?, and lazy enumerators.',
      'Immutability, pure functions, and functional programming idioms in Ruby.',
    ],
  },
  {
    day: 26,
    title: 'Metaprogramming & Dynamic Ruby',
    topics: ['Metaprogramming', 'Reflection', 'Dynamic Methods'],
    descriptions: [
      'Code that writes code: opening existing classes, monkey patching, and self evaluation.',
      'Object reflection: class, is_a?, respond_to?, and instance_variables inspection.',
      'Dynamic dispatch using send and dynamic method definition using define_method and method_missing.',
    ],
  },
  {
    day: 27,
    title: 'Ruby on Rails Introduction & Routing',
    topics: ['Rails Introduction', 'MVC', 'Routing'],
    descriptions: [
      'The Ruby on Rails philosophy: Convention over Configuration (CoC) and Don\'t Repeat Yourself (DRY).',
      'The MVC (Model-View-Controller) architecture in Rails and request lifecycle.',
      'Defining RESTful routes in config/routes.rb, resources helper, and route helpers.',
    ],
  },
  {
    day: 28,
    title: 'Rails Controllers, Views & Models',
    topics: ['Rails Controllers', 'Views', 'Models'],
    descriptions: [
      'ActionController actions, strong parameters (params.require.permit), and flash messages.',
      'ERB templates, partials, view helpers, and layout rendering.',
      'Introduction to ApplicationRecord models and data validations.',
    ],
  },
  {
    day: 29,
    title: 'ActiveRecord, Migrations & REST APIs',
    topics: ['ActiveRecord', 'Migrations', 'REST APIs'],
    descriptions: [
      'ActiveRecord ORM queries (where, order, limit, joins), associations (has_many, belongs_to).',
      'Database migrations: rails g migration, up/down changes, and db:migrate.',
      'Building API controllers with render json: and jbuilder serializers.',
    ],
  },
  {
    day: 30,
    title: 'Authentication, Deployment & Ruby Best Practices',
    topics: ['Authentication', 'Deployment', 'Ruby Best Practices'],
    descriptions: [
      'User authentication patterns: has_secure_password with bcrypt and Devise gem overview.',
      'Production deployment (Puma server, environment variables, asset pipeline, Docker).',
      'Ruby Style Guide (RuboCop), performance profiling, and senior engineer placement tips.',
    ],
  },
];

// ============================================================================
// 3. DART: 30-Day Placement Syllabus (Exact Topics from User Request)
// ============================================================================
export const DART_30_DAYS: Array<{
  day: number;
  title: string;
  topics: [string, string, string];
  descriptions: [string, string, string];
}> = [
  {
    day: 1,
    title: 'Dart Introduction & Setup',
    topics: ['Introduction to Dart', 'Features', 'Dart Setup'],
    descriptions: [
      'Overview of Dart as an optimized, client-first, multi-platform language developed by Google.',
      'JIT (Just-In-Time) compilation for rapid dev cycle and AOT (Ahead-Of-Time) for machine performance.',
      'Installing Dart SDK, running dart run, and exploring the online DartPad playground.',
    ],
  },
  {
    day: 2,
    title: 'Syntax, Variables & Constants',
    topics: ['Syntax', 'Variables', 'Constants'],
    descriptions: [
      'Dart entry point (void main()), statement termination with semicolons, and curly braces.',
      'Variable declaration with var, explicit type annotations, and default null safety.',
      'Compile-time constants with const vs runtime immutable variables with final.',
    ],
  },
  {
    day: 3,
    title: 'Data Types, Type Inference & Conversions',
    topics: ['Data Types', 'Type Inference', 'Type Conversion'],
    descriptions: [
      'Core primitive types: int, double, num, String, bool, and dynamic/Object.',
      'Type inference with var and type checks using is and is! operators.',
      'Parsing strings with int.parse(), double.parse(), and toString() conversion.',
    ],
  },
  {
    day: 4,
    title: 'Operators & Logical Flow',
    topics: ['Operators', 'Comparison', 'Logical Operators'],
    descriptions: [
      'Arithmetic operators, integer division (~/), and compound assignments.',
      'Relational equality (==), inequality (!=), and numeric comparisons (<, >).',
      'Logical AND (&&), logical OR (||), negation (!), and short-circuit evaluation.',
    ],
  },
  {
    day: 5,
    title: 'Strings & String Interpolation',
    topics: ['Strings', 'String Methods', 'String Interpolation'],
    descriptions: [
      'Single vs double quotes, multiline triple-quoted strings, and raw strings (r"...").',
      'Methods: length, toUpperCase, toLowerCase, contains, split, trim, and substring.',
      'String interpolation using $variable and ${expression} syntax.',
    ],
  },
  {
    day: 6,
    title: 'Lists & List Operations',
    topics: ['Lists', 'List Methods', 'List Operations'],
    descriptions: [
      'Dart List<E> as ordered collections, fixed-length vs growable lists.',
      'Essential methods: add, addAll, insert, remove, indexOf, and contains.',
      'Spread operator (... and ...?), collection if, and collection for in list literals.',
    ],
  },
  {
    day: 7,
    title: 'Sets & Unique Collections',
    topics: ['Sets', 'Set Methods', 'Set Operations'],
    descriptions: [
      'Unordered collections of unique items using Set<E> and <String>{} syntax.',
      'Set manipulation: add, remove, contains, and toList() conversion.',
      'Mathematical set operations: union, intersection, and difference.',
    ],
  },
  {
    day: 8,
    title: 'Maps & Key-Value Pairs',
    topics: ['Maps', 'Map Methods', 'Nested Collections'],
    descriptions: [
      'Key-value dictionaries with Map<K, V> and literal map syntax.',
      'keys, values, containsKey, remove, putIfAbsent, and forEach.',
      'Nested collections, maps of lists, and deep data structure navigation.',
    ],
  },
  {
    day: 9,
    title: 'Conditionals & Expressions',
    topics: ['if-else', 'switch', 'Conditional Expressions'],
    descriptions: [
      'if, else if, and else branching logic with boolean guard conditions.',
      'switch statements, case labels, break keyword, and modern pattern matching in Dart 3.',
      'Ternary operator (? :) and conditional assignment operators.',
    ],
  },
  {
    day: 10,
    title: 'Loops & Iterations',
    topics: ['for', 'while', 'do-while'],
    descriptions: [
      'Standard for loop, for-in loop over collections, and break/continue control.',
      'Condition-driven while loop and loop counter tracking.',
      'do-while loop structure ensuring at least one mandatory pass.',
    ],
  },
  {
    day: 11,
    title: 'Functions & Return Types',
    topics: ['Functions', 'Parameters', 'Return Types'],
    descriptions: [
      'Declaring functions in Dart, top-level functions, and lexical scope.',
      'Positional parameters, type declarations, and required arguments.',
      'Explicit return types, void for no return, and early exit patterns.',
    ],
  },
  {
    day: 12,
    title: 'Optional Parameters & Arrow Syntax',
    topics: ['Optional Parameters', 'Named Parameters', 'Arrow Functions'],
    descriptions: [
      'Optional positional parameters enclosed in square brackets [int? count = 1].',
      'Named parameters enclosed in curly braces {required String name, int age = 18}.',
      'Fat arrow (=>) syntax for single-expression functions and concise methods.',
    ],
  },
  {
    day: 13,
    title: 'Higher-Order Functions & Closures',
    topics: ['Anonymous Functions', 'Higher-Order Functions', 'Closures'],
    descriptions: [
      'Lambdas and nameless functions passed inline as event handlers.',
      'Functions taking other functions as arguments or returning functions.',
      'Lexical closures maintaining access to enclosing environment variables.',
    ],
  },
  {
    day: 14,
    title: 'Sound Null Safety in Dart',
    topics: ['Null Safety', 'Nullable Types', 'Null-Aware Operators'],
    descriptions: [
      'Sound null safety guarantees: variables cannot be null unless explicitly stated.',
      'Nullable types (Type? vs non-nullable Type), compiler static verification.',
      'Null-aware operators: ?, ??, ??=, ?., and null assertion operator (!).',
    ],
  },
  {
    day: 15,
    title: 'Classes, Objects & Constructors',
    topics: ['Classes', 'Objects', 'Constructors'],
    descriptions: [
      'Class definition, member variables, and methods in Dart.',
      'Instantiating objects with or without the new keyword (optional in modern Dart).',
      'Generative constructors, initializing formals (ClassName(this.name)), and initializer lists.',
    ],
  },
  {
    day: 16,
    title: 'Advanced Constructors & Static Members',
    topics: ['Named Constructors', 'Factory Constructors', 'Static Members'],
    descriptions: [
      'Named constructors (ClassName.fromJson()) for clear alternative initialization paths.',
      'factory constructors that can return cached instances or subtypes instead of new objects.',
      'static variables and static methods belonging to the class rather than instances.',
    ],
  },
  {
    day: 17,
    title: 'Encapsulation & Access Modifiers',
    topics: ['Encapsulation', 'Getters', 'Setters'],
    descriptions: [
      'Library-level privacy: prefixing identifiers with underscore (_privateMember) for encapsulation.',
      'Custom getters with get keyword providing computed properties.',
      'Custom setters with set keyword validating values before updating internal state.',
    ],
  },
  {
    day: 18,
    title: 'Inheritance & super Keyword',
    topics: ['Inheritance', 'Method Overriding', 'super'],
    descriptions: [
      'Single class inheritance using extends keyword and base class members.',
      'Method overriding with @override annotation and customizing behavior in subclasses.',
      'Calling superclass methods and constructors via super and super() parameters.',
    ],
  },
  {
    day: 19,
    title: 'Abstract Classes, Interfaces & Mixins',
    topics: ['Abstract Classes', 'Interfaces', 'Mixins'],
    descriptions: [
      'abstract class and abstract methods defining blueprint contracts without implementation.',
      'Implicit interfaces: every class can be implemented using implements keyword.',
      'Mixins using mixin and with keywords for code reuse across multiple class hierarchies.',
    ],
  },
  {
    day: 20,
    title: 'Exception Handling in Dart',
    topics: ['Exception Handling', 'try-catch', 'Custom Exceptions'],
    descriptions: [
      'Dart Exception and Error classes and runtime error flow.',
      'try, on Type catch(e, s), and finally blocks for structured error recovery and stack traces.',
      'Throwing exceptions with throw and defining custom exception classes implementing Exception.',
    ],
  },
  {
    day: 21,
    title: 'Generics in Dart',
    topics: ['Generics', 'Generic Classes', 'Generic Functions'],
    descriptions: [
      'Type safety with generics (<T>), avoiding runtime type errors, and reified generics.',
      'Creating generic classes with type parameters (class Box<T> { T value; }).',
      'Generic methods and constraining type arguments with extends (T extends num).',
    ],
  },
  {
    day: 22,
    title: 'Iterable & Collection Methods',
    topics: ['Collections', 'Iterable', 'Collection Methods'],
    descriptions: [
      'The Iterable<E> interface and lazy sequence evaluation.',
      'Functional collection transformations: map, where, expand, and take/skip.',
      'Reduction and testing: reduce, fold, any, every, and toList()/toSet().',
    ],
  },
  {
    day: 23,
    title: 'Asynchronous Programming with Futures',
    topics: ['Futures', 'async/await', 'Asynchronous Programming'],
    descriptions: [
      'The Dart single-threaded event loop, microtask queue, and event queue.',
      'Future<T> representing values available in the future, then(), and catchError().',
      'Modern async and await syntax for writing clean synchronous-looking asynchronous code.',
    ],
  },
  {
    day: 24,
    title: 'Streams & Reactive Data',
    topics: ['Streams', 'Stream Controllers', 'Stream Operations'],
    descriptions: [
      'Stream<T> representing a sequence of asynchronous events and listen() subscriptions.',
      'StreamController, sink, and broadcast streams vs single-subscription streams.',
      'Transforming streams with async*, yield, stream filters, and managing cancellations.',
    ],
  },
  {
    day: 25,
    title: 'JSON & Network Requests',
    topics: ['JSON', 'Serialization', 'API Requests'],
    descriptions: [
      'Converting JSON using dart:convert library: jsonDecode and jsonEncode.',
      'Serializing model classes using factory fromJson and toJson methods.',
      'Making HTTP GET and POST requests using the http package and handling responses.',
    ],
  },
  {
    day: 26,
    title: 'Dart Packages & Pub Ecosystem',
    topics: ['Packages', 'pubspec.yaml', 'Dart Packages'],
    descriptions: [
      'Exploring pub.dev official package repository and dependency management.',
      'Configuring pubspec.yaml: dependencies, dev_dependencies, SDK constraints, and assets.',
      'Running dart pub get, dart pub upgrade, and publishing packages.',
    ],
  },
  {
    day: 27,
    title: 'Flutter Introduction & Widgets',
    topics: ['Flutter Introduction', 'Widgets', 'StatelessWidget'],
    descriptions: [
      'Introduction to Flutter cross-platform framework and "Everything is a Widget" architecture.',
      'Widget tree, Element tree, and Render tree concepts.',
      'Building immutable UI with StatelessWidget and the build(BuildContext) method.',
    ],
  },
  {
    day: 28,
    title: 'StatefulWidget, State & Navigation',
    topics: ['StatefulWidget', 'State Management', 'Navigation'],
    descriptions: [
      'StatefulWidget lifecycle: initState, build, didUpdateWidget, and dispose.',
      'Triggering UI updates via setState() and ephemeral vs app state overview.',
      'Navigator 2.0, push/pop routing, and passing arguments between screens.',
    ],
  },
  {
    day: 29,
    title: 'Forms, Validation & REST Integration',
    topics: ['Forms', 'Validation', 'REST API Integration'],
    descriptions: [
      'Form widget, GlobalKey<FormState>, and TextFormField widgets.',
      'Input validation logic, regex checks, and displaying user error feedback.',
      'Connecting Flutter UI to backend REST APIs with loading states and error handling.',
    ],
  },
  {
    day: 30,
    title: 'Local Storage, Testing & Best Practices',
    topics: ['Local Storage', 'Testing', 'Flutter/Dart Best Practices'],
    descriptions: [
      'Persisting data locally with shared_preferences, Hive, or SQLite.',
      'Unit testing, widget testing with test package, and mock objects.',
      'Linter rules (flutter_lints), memory leak prevention, and placement interview tips.',
    ],
  },
];

// ============================================================================
// 4. SCALA: 30-Day Placement Syllabus (Exact Topics from User Request)
// ============================================================================
export const SCALA_30_DAYS: Array<{
  day: number;
  title: string;
  topics: [string, string, string];
  descriptions: [string, string, string];
}> = [
  {
    day: 1,
    title: 'Scala Introduction & Setup',
    topics: ['Introduction to Scala', 'Features', 'Scala Setup'],
    descriptions: [
      'Overview of Scala unifying Object-Oriented and Functional Programming on the JVM.',
      'Key features: expressive syntax, strong static typing, immutability, and concurrency.',
      'Setting up Scala 3 SDK, JVM environment, sbt build tool, and Scala REPL.',
    ],
  },
  {
    day: 2,
    title: 'Syntax, Variables & Immutability',
    topics: ['Syntax', 'Variables', 'val & var'],
    descriptions: [
      'Scala 3 significant indentation syntax vs braces, main methods (@main), and semicolons.',
      'Variable declarations and type declarations in Scala.',
      'Immutable val (recommended by default) vs mutable var, and immutability advantages.',
    ],
  },
  {
    day: 3,
    title: 'Data Types, Type Inference & Conversions',
    topics: ['Data Types', 'Type Inference', 'Type Conversion'],
    descriptions: [
      'Scala type hierarchy: Any, AnyVal (Int, Double, Boolean, Char), AnyRef, Null, and Nothing.',
      'Local type inference and compiler type propagation.',
      'Explicit type conversion methods (toInt, toDouble, toString) and widening conversions.',
    ],
  },
  {
    day: 4,
    title: 'Operators, Expressions & Interpolation',
    topics: ['Operators', 'Expressions', 'String Interpolation'],
    descriptions: [
      'Operators as methods: a + b translates to a.+(b), infix notation, and precedence.',
      'Everything is an expression returning a value (if-else expressions, block expressions).',
      'String interpolation: s"Hello $name", f"Formatted $price%1.2f", and raw strings.',
    ],
  },
  {
    day: 5,
    title: 'Strings & Text Formatting',
    topics: ['Strings', 'String Methods', 'Formatting'],
    descriptions: [
      'Java String compatibility on JVM and Scala StringOps enriched wrappers.',
      'Methods: length, substring, split, capitalize, stripMargin, and multiline """ strings.',
      'String formatting, padding, and regular expression conversions with .r.',
    ],
  },
  {
    day: 6,
    title: 'Arrays & Array Operations',
    topics: ['Arrays', 'Array Operations', 'Array Methods'],
    descriptions: [
      'Fixed-size mutable Array[T] mapping directly to Java native primitive arrays.',
      'Array indexing using parentheses (arr(0)), updating elements (arr(0) = 42).',
      'Methods: length, map, filter, sortWith, and ArrayBuffer for resizable arrays.',
    ],
  },
  {
    day: 7,
    title: 'Lists & Immutable Collections',
    topics: ['Lists', 'List Methods', 'Immutable Collections'],
    descriptions: [
      'Immutable linked list List[T], head, tail, and Nil empty list terminator.',
      'Cons operator (::) for prepending in O(1) time and concatenating lists (:::).',
      'Core methods: take, drop, contains, reverse, and immutability benefits.',
    ],
  },
  {
    day: 8,
    title: 'Sets, Maps & Tuples',
    topics: ['Sets', 'Maps', 'Tuples'],
    descriptions: [
      'Immutable Set collection containing unique elements and set arithmetic.',
      'Immutable Map[K, V] key-value pairs created with -> operator and accessing keys.',
      'Tuples holding heterogeneous values (Tuple2, Tuple3, (a, b)), and element access.',
    ],
  },
  {
    day: 9,
    title: 'Conditionals & Pattern Matching Introduction',
    topics: ['if-else', 'match', 'Pattern Matching'],
    descriptions: [
      'if-else expressions returning values and replacing ternary operators.',
      'The match expression replacing switch statements with comprehensive matching.',
      'Pattern matching on values, wildcards (_), and guard conditions with if clauses.',
    ],
  },
  {
    day: 10,
    title: 'Loop Constructs & Comprehensions',
    topics: ['for', 'while', 'do-while'],
    descriptions: [
      'for loops, for comprehensions with yield producing new collections, and generators.',
      'Condition-driven while loop and mutable state control.',
      'do-while loop execution and functional alternatives to imperative loops.',
    ],
  },
  {
    day: 11,
    title: 'Functions & Return Types',
    topics: ['Functions', 'Parameters', 'Return Types'],
    descriptions: [
      'Defining methods with def keyword, naming conventions, and parameter lists.',
      'Named parameters, default arguments, and varargs (args: String*).',
      'Return types, avoiding return keyword, and Unit type for side-effecting methods.',
    ],
  },
  {
    day: 12,
    title: 'Higher-Order Functions & Closures',
    topics: ['Anonymous Functions', 'Higher-Order Functions', 'Closures'],
    descriptions: [
      'Anonymous functions / lambda literals ((x: Int) => x * 2) and underscore placeholder syntax (_ * 2).',
      'Higher-order functions taking functions as parameters or returning functions.',
      'Lexical closures capturing and closing over environment variables.',
    ],
  },
  {
    day: 13,
    title: 'Classes, Objects & Constructors',
    topics: ['Classes', 'Objects', 'Constructors'],
    descriptions: [
      'Class definition, primary constructor parameters in class signature.',
      'Auxiliary constructors defined using def this(...) and singleton objects.',
      'Field visibility, val vs var constructor parameters, and instantiation with new.',
    ],
  },
  {
    day: 14,
    title: 'Companion Objects, Case Classes & OOP',
    topics: ['Companion Objects', 'Case Classes', 'Object-Oriented Scala'],
    descriptions: [
      'Companion objects sharing names with classes, companion private access, and apply factory methods.',
      'case class: automatic equals, hashCode, toString, copy, and pattern matching support.',
      'OOP architecture in Scala blending with functional state principles.',
    ],
  },
  {
    day: 15,
    title: 'Inheritance, Traits & Abstract Classes',
    topics: ['Inheritance', 'Traits', 'Abstract Classes'],
    descriptions: [
      'Class inheritance using extends, overriding members with override keyword.',
      'trait keyword as modular interfaces supporting concrete implementations and mixins.',
      'abstract class usage when constructor parameters are required before trait mixin.',
    ],
  },
  {
    day: 16,
    title: 'Polymorphism & Access Control',
    topics: ['Polymorphism', 'Method Overriding', 'Access Modifiers'],
    descriptions: [
      'Subtype polymorphism and dynamic method dispatch.',
      'Overriding methods, final keyword preventing overrides, and super invocations.',
      'Access modifiers: private, protected, and package-scoped access qualifiers (private[pkg]).',
    ],
  },
  {
    day: 17,
    title: 'Null Safety with Option, Some & None',
    topics: ['Options', 'Some', 'None'],
    descriptions: [
      'Eliminating NullPointerExceptions using the Option[T] monad.',
      'Some(value) representing present values and None representing absence.',
      'Handling Options via pattern matching, getOrElse, map, and flatMap.',
    ],
  },
  {
    day: 18,
    title: 'Functional Error Handling',
    topics: ['Exceptions', 'Try', 'Either'],
    descriptions: [
      'Traditional try-catch-finally blocks with pattern matching on exception types.',
      'scala.util.Try, Success, and Failure for safe recovery without thrown exceptions.',
      'Either[Left, Right] convention where Left holds error and Right holds successful result.',
    ],
  },
  {
    day: 19,
    title: 'Functional Transformations: map & filter',
    topics: ['Collections', 'map', 'filter'],
    descriptions: [
      'Overview of the Scala collections framework hierarchy and immutable designs.',
      'map transformation: applying functions to each element and returning a new collection.',
      'filter and filterNot for predicate-based filtering and partition.',
    ],
  },
  {
    day: 20,
    title: 'Reductions & Monadic Combinators',
    topics: ['reduce', 'fold', 'flatMap'],
    descriptions: [
      'reduceLeft, reduceRight, and handling empty collection errors with reduceOption.',
      'foldLeft and foldRight with initial accumulator values and type flexibility.',
      'flatMap combining mapping with flattening, and relation to for-comprehensions.',
    ],
  },
  {
    day: 21,
    title: 'Advanced Pattern Matching & Extractors',
    topics: ['Pattern Matching', 'Extractors', 'Advanced Matching'],
    descriptions: [
      'Deep pattern matching on case classes and nested object trees.',
      'Extractor objects and the unapply method for custom object deconstruction.',
      'Type patterns, binding variables with @, and sealed traits ensuring exhaustive matches.',
    ],
  },
  {
    day: 22,
    title: 'Generics & Type Variance',
    topics: ['Generics', 'Type Parameters', 'Type Bounds'],
    descriptions: [
      'Parametric polymorphism with generic classes and methods ([T]).',
      'Upper type bounds (T <: Super) and lower type bounds (T >: Sub).',
      'Variance annotations: Covariance (+T), Contravariance (-T), and Invariance.',
    ],
  },
  {
    day: 23,
    title: 'Contextual Abstractions & Implicits / Givens',
    topics: ['Implicits/Givens', 'Extension Methods', 'Type Classes'],
    descriptions: [
      'Contextual abstractions: Scala 2 implicits vs Scala 3 given instances and using clauses.',
      'Extension methods in Scala 3 adding methods to existing types without subclassing.',
      'Type class pattern for ad-hoc polymorphism and clean separation of data and behavior.',
    ],
  },
  {
    day: 24,
    title: 'Asynchronous Programming with Futures',
    topics: ['Futures', 'Promises', 'Async Programming'],
    descriptions: [
      'scala.concurrent.Future for non-blocking concurrent asynchronous computation on ExecutionContext.',
      'Promises for manual completion of futures and callback chaining (onComplete).',
      'Composing futures using for-comprehensions and recovering from failures with recover.',
    ],
  },
  {
    day: 25,
    title: 'File I/O, JSON & Serialization',
    topics: ['File Handling', 'JSON', 'Serialization'],
    descriptions: [
      'Reading files using scala.io.Source and writing with Java NIO/Files interop.',
      'Working with JSON libraries (Circe / Play-JSON / uPickle) and automatic case class codecs.',
      'Serialization, binary formats, and streaming data processing.',
    ],
  },
  {
    day: 26,
    title: 'Testing with ScalaTest & Debugging',
    topics: ['ScalaTest', 'Unit Testing', 'Debugging'],
    descriptions: [
      'Testing frameworks in Scala and writing expressive specifications with ScalaTest.',
      'AnyFlatSpec, AnyWordSpec, and assertions with shouldBe / equal.',
      'Debugging JVM stack traces, profiling memory, and property-based testing with ScalaCheck.',
    ],
  },
  {
    day: 27,
    title: 'SBT Build Tool & Project Structure',
    topics: ['SBT', 'Dependencies', 'Project Structure'],
    descriptions: [
      'Simple Build Tool (sbt) architecture, build.sbt file, and project layout.',
      'Managing library dependencies via libraryDependencies += "group" %% "artifact" % "version".',
      'sbt commands: compile, test, run, assembly (fat jar), and multi-module builds.',
    ],
  },
  {
    day: 28,
    title: 'Database Connectivity & JDBC',
    topics: ['Database Connectivity', 'SQL', 'JDBC'],
    descriptions: [
      'Connecting Scala applications to SQL databases via JDBC drivers.',
      'Executing queries, mapping ResultSets to case classes, and connection pooling with HikariCP.',
      'Functional database access libraries: Doobie, Slick, or Quill overview.',
    ],
  },
  {
    day: 29,
    title: 'Akka / Apache Pekko & Actor Concurrency',
    topics: ['Akka Basics', 'Actors', 'Concurrent Programming'],
    descriptions: [
      'Actor model fundamentals: isolated state, asynchronous message passing, and thread-safety.',
      'Actor hierarchy, ActorSystem, and defining behavior with receive / Behaviors.receive.',
      'Supervision strategies ("let it crash"), fault tolerance, and distributed actors.',
    ],
  },
  {
    day: 30,
    title: 'Functional Architecture & Best Practices',
    topics: ['Functional Programming', 'Scala Best Practices', 'Real-World Applications'],
    descriptions: [
      'Pure functional programming principles: referential transparency and total functions.',
      'Coding conventions, linters (WartRemover/Scalafix), and clean project modularization.',
      'Real-world enterprise applications in big data (Apache Spark), distributed backends, and placement tips.',
    ],
  },
];

// ============================================================================
// 5. KOTLIN: 30-Day Placement Syllabus (Exact Topics from User Request)
// ============================================================================
export const KOTLIN_30_DAYS: Array<{
  day: number;
  title: string;
  topics: [string, string, string];
  descriptions: [string, string, string];
}> = [
  {
    day: 1,
    title: 'Kotlin Introduction & Setup',
    topics: ['Introduction to Kotlin', 'Features', 'Kotlin Setup'],
    descriptions: [
      'Overview of Kotlin as a modern, concise, safe, multiplatform language running on the JVM.',
      '100% Java interoperability, null safety guarantees, and Google\'s official language for Android.',
      'Setting up Kotlin compiler, IntelliJ IDEA / Android Studio, and running Kotlin scripts.',
    ],
  },
  {
    day: 2,
    title: 'Syntax, Variables & Data Types',
    topics: ['Syntax', 'val & var', 'Data Types'],
    descriptions: [
      'Kotlin entry point (fun main()), statement structure without mandatory semicolons.',
      'Immutable val (read-only reference) vs mutable var, and best practices emphasizing val.',
      'Primitive representation as objects: Int, Double, Float, Long, Boolean, Char, and Byte.',
    ],
  },
  {
    day: 3,
    title: 'Type Inference, Conversions & Operators',
    topics: ['Type Inference', 'Type Conversion', 'Operators'],
    descriptions: [
      'Smart type inference by the Kotlin compiler and explicit type declarations.',
      'Explicit numeric type conversion methods: toInt(), toLong(), toDouble(), toByte().',
      'Arithmetic, augmented assignment, relational, and referential equality (=== vs ==).',
    ],
  },
  {
    day: 4,
    title: 'Strings & String Processing',
    topics: ['Strings', 'String Templates', 'String Methods'],
    descriptions: [
      'Escaped strings vs raw multiline strings ("""...""".trimIndent()).',
      'String templates using $variable and ${expression} for clean string interpolation.',
      'Methods: length, substring, split, replace, uppercase(), lowercase(), and character iteration.',
    ],
  },
  {
    day: 5,
    title: 'Arrays & Collection Basics',
    topics: ['Arrays', 'Array Operations', 'Collections'],
    descriptions: [
      'Array<T> class, arrayOf(), and primitive specialized arrays (IntArray, DoubleArray).',
      'Indexing, size property, updating elements, and array transformations.',
      'Read-only collections vs mutable collections in Kotlin standard library.',
    ],
  },
  {
    day: 6,
    title: 'Lists, Sets & Maps',
    topics: ['Lists', 'Sets', 'Maps'],
    descriptions: [
      'listOf() (immutable) vs mutableListOf(), accessing elements, and list operations.',
      'setOf() vs mutableSetOf() for storing unique elements and set operations.',
      'mapOf() vs mutableMapOf() using to pairs (key to value) and key lookups.',
    ],
  },
  {
    day: 7,
    title: 'Conditionals & when Expression',
    topics: ['Conditions', 'if', 'when'],
    descriptions: [
      'if statements as expressions returning values (val max = if (a > b) a else b).',
      'Using if-else ladders as value assignments without ternary operator.',
      'The when expression replacing switch with pattern matching, ranges, and type checks.',
    ],
  },
  {
    day: 8,
    title: 'Loops, Ranges & Iterations',
    topics: ['for', 'while', 'Ranges'],
    descriptions: [
      'for loops over ranges, collections, and step iterations.',
      'Condition-based while and do-while loops with break/continue control.',
      'Ranges: 1..10, 1 until 10, downTo, step, and in / !in range checking.',
    ],
  },
  {
    day: 9,
    title: 'Functions & Return Types',
    topics: ['Functions', 'Parameters', 'Return Types'],
    descriptions: [
      'Declaring functions with fun keyword, top-level functions, and package organization.',
      'Function parameters, read-only parameters (val by default), and type annotations.',
      'Explicit return types, Unit type for functions without returns, and early returns.',
    ],
  },
  {
    day: 10,
    title: 'Default, Named & Single-Expression Functions',
    topics: ['Default Parameters', 'Named Arguments', 'Single Expression Functions'],
    descriptions: [
      'Default parameter values eliminating the need for method overloading.',
      'Named arguments for clear caller readability and reordering arguments.',
      'Single-expression functions using = syntax (fun add(a: Int, b: Int) = a + b).',
    ],
  },
  {
    day: 11,
    title: 'Lambdas, Higher-Order Functions & Closures',
    topics: ['Lambda Functions', 'Higher-Order Functions', 'Closures'],
    descriptions: [
      'Lambda syntax ({ a, b -> a + b }), it implicit parameter for single-argument lambdas.',
      'Higher-order functions taking lambdas or returning functions, and trailing lambda syntax.',
      'Closures in Kotlin with mutable variable capture from the outer scope.',
    ],
  },
  {
    day: 12,
    title: 'Null Safety & Safe Calls',
    topics: ['Null Safety', 'Nullable Types', 'Safe Calls'],
    descriptions: [
      'Eliminating Billion-Dollar Mistake (NullPointerException) at compile-time.',
      'Non-nullable types (String) vs nullable types (String?) and compiler checks.',
      'Safe call operator (?.) chaining method calls without throwing NPE.',
    ],
  },
  {
    day: 13,
    title: 'Elvis Operator, Smart Casts & Assertions',
    topics: ['Elvis Operator', '!!', 'Smart Casts'],
    descriptions: [
      'The Elvis operator (?:) providing fallback default values when an expression is null.',
      'Not-null assertion operator (!!) forcing unwrap and when it should be avoided.',
      'Smart casts: compiler automatically casts types after is checks and null checks.',
    ],
  },
  {
    day: 14,
    title: 'Classes, Objects & Constructors',
    topics: ['Classes', 'Objects', 'Constructors'],
    descriptions: [
      'Class definition, member functions, and creating instances without new keyword.',
      'Anonymous objects, object expressions, and singleton objects.',
      'Primary constructor in class header, init blocks, and secondary constructors.',
    ],
  },
  {
    day: 15,
    title: 'Properties, Getters & Setters',
    topics: ['Properties', 'Getters', 'Setters'],
    descriptions: [
      'Declaring properties with val (generates getter) and var (generates getter & setter).',
      'Custom getters with get() providing computed property values.',
      'Custom setters with set(value) and backing fields using field identifier.',
    ],
  },
  {
    day: 16,
    title: 'Inheritance, open Keyword & Overriding',
    topics: ['Inheritance', 'open', 'Method Overriding'],
    descriptions: [
      'Classes are final by default; using open keyword to permit inheritance.',
      'Making methods and properties open for overriding in subclasses.',
      'Overriding members with mandatory override keyword and invoking super methods.',
    ],
  },
  {
    day: 17,
    title: 'Abstract Classes, Interfaces & Polymorphism',
    topics: ['Abstract Classes', 'Interfaces', 'Polymorphism'],
    descriptions: [
      'abstract classes with abstract members and instance state.',
      'interface keyword supporting abstract methods, default method implementations, and property contracts.',
      'Subtype polymorphism and implementing multiple interfaces.',
    ],
  },
  {
    day: 18,
    title: 'Data Classes, Enum Classes & Sealed Classes',
    topics: ['Data Classes', 'Enum Classes', 'Sealed Classes'],
    descriptions: [
      'data class automatically generating equals(), hashCode(), toString(), copy(), and componentN().',
      'enum class for type-safe enumerations with properties and methods.',
      'sealed class and sealed interface representing restricted class hierarchies for exhaustive when.',
    ],
  },
  {
    day: 19,
    title: 'Object Declarations & Singletons',
    topics: ['Object Declarations', 'Companion Objects', 'Singleton Pattern'],
    descriptions: [
      'object declaration providing thread-safe lazy singleton instances natively.',
      'companion object inside classes replacing static methods/properties from Java.',
      'Factory method pattern and implementing singleton patterns idiomatically.',
    ],
  },
  {
    day: 20,
    title: 'Extension Functions & Scope Functions',
    topics: ['Extension Functions', 'Scope Functions', 'let, run, apply'],
    descriptions: [
      'Extension functions and properties extending third-party classes without inheritance.',
      'Overview of Kotlin scope functions and object context (this vs it).',
      'Practical usage of let, run, with, apply, and also for concise expressive code.',
    ],
  },
  {
    day: 21,
    title: 'Exception Handling in Kotlin',
    topics: ['Exception Handling', 'try-catch', 'Custom Exceptions'],
    descriptions: [
      'Kotlin exceptions are unchecked (no checked exception boilerplate required).',
      'try-catch as an expression returning values and finally blocks for resource cleanup.',
      'Creating custom exception classes extending Exception and throw expressions.',
    ],
  },
  {
    day: 22,
    title: 'Generics in Kotlin',
    topics: ['Generics', 'Generic Functions', 'Generic Classes'],
    descriptions: [
      'Parametric polymorphism with generic type parameters (<T>).',
      'Generic functions with type bounds (fun <T : Number> sum(a: T, b: T)).',
      'Declaration-site variance: out (covariant / producer) and in (contravariant / consumer).',
    ],
  },
  {
    day: 23,
    title: 'Collection Transformations & Reductions',
    topics: ['Collections', 'map', 'filter & reduce'],
    descriptions: [
      'Collection processing pipelines in Kotlin standard library.',
      'map and mapNotNull transforming elements into new lists.',
      'filter, find, count, reduce, and fold with initial accumulator.',
    ],
  },
  {
    day: 24,
    title: 'Sequences & Functional Performance',
    topics: ['Sequences', 'Collection Performance', 'Functional Programming'],
    descriptions: [
      'Sequence<T> for lazy evaluation avoiding intermediate collection allocations.',
      'Comparing eager collections vs lazy sequences on large datasets.',
      'Functional programming idioms: immutability, pure functions, and flatMap.',
    ],
  },
  {
    day: 25,
    title: 'Coroutines & Asynchronous Programming',
    topics: ['Coroutines', 'launch', 'async/await'],
    descriptions: [
      'Lightweight threads: Coroutine basics, Dispatchers (Main, IO, Default), and CoroutineScope.',
      'launch builder for fire-and-forget jobs and managing Job lifecycle.',
      'async builder returning Deferred<T> and awaiting results with await().',
    ],
  },
  {
    day: 26,
    title: 'Flow, Channels & Cancellation',
    topics: ['Flow', 'Channels', 'Coroutine Cancellation'],
    descriptions: [
      'Kotlin Flow for reactive cold asynchronous streams emitting multiple values.',
      'Channels for hot communication between concurrent coroutines.',
      'Structured concurrency, cooperative cancellation with isActive, and timeout handling.',
    ],
  },
  {
    day: 27,
    title: 'File I/O, JSON & Serialization',
    topics: ['File Handling', 'JSON', 'Serialization'],
    descriptions: [
      'Reading and writing files with Kotlin extensions: readText(), writeText(), and use lines.',
      'kotlinx.serialization for multiplatform JSON encoding and decoding with @Serializable.',
      'Gson and Moshi integration for parsing JSON payloads into data classes.',
    ],
  },
  {
    day: 28,
    title: 'Android Basics & Activities',
    topics: ['Android Basics', 'Activities', 'Android UI'],
    descriptions: [
      'Android app architecture, AndroidManifest.xml, and Gradle build configurations.',
      'Activity lifecycle: onCreate, onStart, onResume, onPause, onStop, onDestroy.',
      'View binding and organizing layouts and event listeners.',
    ],
  },
  {
    day: 29,
    title: 'Jetpack Compose & State Management',
    topics: ['Jetpack Compose', 'State Management', 'Navigation'],
    descriptions: [
      'Declarative UI with Jetpack Compose using @Composable functions.',
      'State in Compose: remember, mutableStateOf, and unidirectional data flow.',
      'Navigation component in Compose and passing parameters between composable screens.',
    ],
  },
  {
    day: 30,
    title: 'API Integration, Testing & Best Practices',
    topics: ['API Integration', 'Testing', 'Kotlin Best Practices'],
    descriptions: [
      'Retrofit HTTP client integration with Kotlin Coroutines for backend REST API calls.',
      'Unit testing with JUnit 5, MockK for mocking, and coroutine testing with runTest.',
      'Clean Architecture, SOLID principles in Kotlin, and placement interview readiness.',
    ],
  },
];

// ============================================================================
// 6. SWIFT: 30-Day Placement Syllabus (Exact Topics from User Request)
// ============================================================================
export const SWIFT_30_DAYS: Array<{
  day: number;
  title: string;
  topics: [string, string, string];
  descriptions: [string, string, string];
}> = [
  {
    day: 1,
    title: 'Swift Introduction & Setup',
    topics: ['Introduction to Swift', 'Features', 'Swift Setup'],
    descriptions: [
      'Overview of Swift as Apple\'s modern, fast, safe, and interactive programming language.',
      'Key design goals: type safety, memory safety, expressive syntax, and high performance.',
      'Setting up Xcode on macOS, swift CLI, and experimenting with Xcode Playgrounds.',
    ],
  },
  {
    day: 2,
    title: 'Syntax, Variables & Constants',
    topics: ['Syntax', 'Variables', 'Constants'],
    descriptions: [
      'Swift syntax conventions, comments, and lack of semicolons.',
      'Declaring mutable variables with var keyword and naming conventions.',
      'Declaring immutable constants with let keyword (preferred default in Swift).',
    ],
  },
  {
    day: 3,
    title: 'Data Types, Type Inference & Conversions',
    topics: ['Data Types', 'Type Inference', 'Type Conversion'],
    descriptions: [
      'Primitive types: Int, Double, Float, Bool, String, and Character.',
      'Static typing and automatic type inference by the Swift compiler.',
      'Explicit type conversion (e.g. Double(integerValue)) and type safety checks.',
    ],
  },
  {
    day: 4,
    title: 'Operators & Logical Flow',
    topics: ['Operators', 'Comparison', 'Logical Operators'],
    descriptions: [
      'Arithmetic operators, remainder (%), compound assignments, and closed range (...).',
      'Comparison operators: equal (==), not equal (!=), greater than (>), less than (<).',
      'Logical NOT (!), logical AND (&&), logical OR (||), and short-circuit evaluation.',
    ],
  },
  {
    day: 5,
    title: 'Strings & String Processing',
    topics: ['Strings', 'String Methods', 'String Interpolation'],
    descriptions: [
      'String literals, multiline strings with triple quotes ("""), and Unicode compliance.',
      'String properties and methods: count, isEmpty, hasPrefix, hasSuffix, and uppercased().',
      'String interpolation using \\(variable) syntax to embed expressions into strings.',
    ],
  },
  {
    day: 6,
    title: 'Arrays & Array Operations',
    topics: ['Arrays', 'Array Methods', 'Array Operations'],
    descriptions: [
      'Ordered collections of elements with Array<Element> or [Element] syntax.',
      'Common methods: append, insert, remove, contains, count, and isEmpty.',
      'Subscript indexing, slice operations, and array concatenation with +.',
    ],
  },
  {
    day: 7,
    title: 'Sets & Unordered Collections',
    topics: ['Sets', 'Set Operations', 'Set Methods'],
    descriptions: [
      'Unordered collections of unique values conforming to the Hashable protocol.',
      'Set operations: union, intersection, subtracting, and symmetricDifference.',
      'Membership testing: contains, insert, remove, and isSubset(of:).',
    ],
  },
  {
    day: 8,
    title: 'Dictionaries & Key-Value Pairs',
    topics: ['Dictionaries', 'Dictionary Methods', 'Nested Collections'],
    descriptions: [
      'Unordered key-value collections with [Key: Value] syntax where Key is Hashable.',
      'Accessing values via subscripts, updateValue, removeValue, keys, and values.',
      'Nested dictionaries and arrays for managing complex data trees.',
    ],
  },
  {
    day: 9,
    title: 'Conditionals & Branching',
    topics: ['if-else', 'switch', 'Ternary Operator'],
    descriptions: [
      'if, else if, and else statements for conditional execution.',
      'Exhaustive switch statements without implicit fallthrough, compound cases, and intervals.',
      'Ternary conditional operator (question ? answer1 : answer2) for compact expressions.',
    ],
  },
  {
    day: 10,
    title: 'Loops & Iterations',
    topics: ['for-in', 'while', 'repeat-while'],
    descriptions: [
      'for-in loop over ranges, arrays, dictionaries, and string characters.',
      'Condition-driven while loop and loop execution control.',
      'repeat-while loop executing at least once before checking condition.',
    ],
  },
  {
    day: 11,
    title: 'Functions & Return Values',
    topics: ['Functions', 'Parameters', 'Return Values'],
    descriptions: [
      'Declaring functions with func keyword, function signatures, and invocation.',
      'Parameter names, argument labels, and omitting argument labels with underscore (_).',
      'Return arrow (->) syntax, returning single values, tuples, or void.',
    ],
  },
  {
    day: 12,
    title: 'Advanced Parameters & inout Arguments',
    topics: ['Default Parameters', 'Variadic Parameters', 'In-Out Parameters'],
    descriptions: [
      'Default parameter values for flexible function call signatures.',
      'Variadic parameters (Type...) accepting zero or more values of a specific type.',
      'inout parameters allowing functions to modify values outside the function scope.',
    ],
  },
  {
    day: 13,
    title: 'Closures & Higher-Order Functions',
    topics: ['Closures', 'Higher-Order Functions', 'Trailing Closures'],
    descriptions: [
      'Self-contained blocks of functionality ({ (params) -> ReturnType in ... }).',
      'Passing closures to functions, capturing values, and shorthand argument names ($0, $1).',
      'Trailing closure syntax when a closure is the final argument of a function.',
    ],
  },
  {
    day: 14,
    title: 'Optionals & Nil-Coalescing',
    topics: ['Optionals', 'Optional Binding', 'Nil-Coalescing'],
    descriptions: [
      'Handling the absence of a value with Optional (Type?) and nil keyword.',
      'Safe unwrap with if let, guard let, and optional chaining (?.).',
      'The nil-coalescing operator (??) providing fallback values, and forced unwrap (!).',
    ],
  },
  {
    day: 15,
    title: 'Classes, Objects & Initializers',
    topics: ['Classes', 'Objects', 'Initializers'],
    descriptions: [
      'Class definitions, reference semantics, and instantiating class objects.',
      'Identity operator (===) vs equality operator (==) for reference types.',
      'Designated and convenience initializers (init), and deinitializers (deinit).',
    ],
  },
  {
    day: 16,
    title: 'Properties & Observers',
    topics: ['Properties', 'Computed Properties', 'Property Observers'],
    descriptions: [
      'Stored properties, lazy stored properties (lazy var), and memory allocation.',
      'Computed properties providing custom getters (get) and setters (set).',
      'Property observers (willSet and didSet) responding to property mutations.',
    ],
  },
  {
    day: 17,
    title: 'Structures & Value vs Reference Semantics',
    topics: ['Structures', 'Classes vs Structures', 'Value vs Reference Types'],
    descriptions: [
      'Defining struct types and automatic memberwise initializers.',
      'Comparing Classes (reference type, heap, inheritance) vs Structures (value type, stack, copy-on-write).',
      'Mutating methods (mutating keyword) on value types and architectural guidelines.',
    ],
  },
  {
    day: 18,
    title: 'Inheritance, Overriding & super',
    topics: ['Inheritance', 'Method Overriding', 'super'],
    descriptions: [
      'Class inheritance from superclass, base class features, and final class modifier.',
      'Overriding methods, properties, and subscripts with override keyword.',
      'Accessing superclass implementations with super.method() and super.init().',
    ],
  },
  {
    day: 19,
    title: 'Protocols & Protocol-Oriented Programming',
    topics: ['Protocols', 'Protocol Extensions', 'Protocol-Oriented Programming'],
    descriptions: [
      'Defining protocols (protocol) as blueprints of methods, properties, and requirements.',
      'Protocol extensions providing default implementations and protocol inheritance.',
      'Protocol-Oriented Programming (POP) paradigm in Swift over heavy class hierarchies.',
    ],
  },
  {
    day: 20,
    title: 'Enumerations & Associated Values',
    topics: ['Enumerations', 'Associated Values', 'Raw Values'],
    descriptions: [
      'enum in Swift as first-class types with computed properties and methods.',
      'Associated values storing custom typed payloads alongside enum cases.',
      'Raw values (String, Int, Character) and caseIterable protocol.',
    ],
  },
  {
    day: 21,
    title: 'Error Handling in Swift',
    topics: ['Error Handling', 'do-catch', 'Custom Errors'],
    descriptions: [
      'Representing errors conforming to the Error protocol and throwing with throw keyword.',
      'do-catch blocks, handling specific error cases, and try, try?, try! usage.',
      'Defining domain-specific enum errors and propagating errors via throws functions.',
    ],
  },
  {
    day: 22,
    title: 'Generics in Swift',
    topics: ['Generics', 'Generic Functions', 'Generic Types'],
    descriptions: [
      'Writing flexible, reusable code with generic type parameters (<T>).',
      'Generic functions with type constraints (where T: Equatable).',
      'Generic types (struct Stack<Element>) and associated types in protocols.',
    ],
  },
  {
    day: 23,
    title: 'Extensions & Access Control',
    topics: ['Extensions', 'Access Control', 'Type Extensions'],
    descriptions: [
      'Adding new functionality to existing types using extension keyword.',
      'Access levels: open, public, internal (default), fileprivate, and private.',
      'Conforming to protocols via extensions to achieve modular clean architecture.',
    ],
  },
  {
    day: 24,
    title: 'Collection Transformations: map, filter & reduce',
    topics: ['Collections', 'map', 'filter & reduce'],
    descriptions: [
      'Functional algorithms in Swift standard library collections.',
      'map and compactMap transforming arrays and stripping nil values.',
      'filter for condition checks and reduce for accumulating aggregate values.',
    ],
  },
  {
    day: 25,
    title: 'File I/O, JSON & Codable',
    topics: ['File Handling', 'JSON', 'Codable'],
    descriptions: [
      'Working with FileManager, URLs, and reading/writing data from documents directory.',
      'The Codable protocol (Encodable & Decodable) for type-safe model serialization.',
      'JSONEncoder and JSONDecoder with custom date formats and key encoding strategies.',
    ],
  },
  {
    day: 26,
    title: 'Modern Concurrency: Async/Await & Tasks',
    topics: ['Async/Await', 'Tasks', 'Concurrency'],
    descriptions: [
      'Swift modern structured concurrency: async functions, await keyword, and suspension points.',
      'Creating asynchronous units of work with Task and TaskGroup.',
      'Actors for protecting mutable state and preventing data races in concurrent apps.',
    ],
  },
  {
    day: 27,
    title: 'SwiftUI Introduction, Views & State',
    topics: ['SwiftUI Introduction', 'Views', 'State'],
    descriptions: [
      'Declarative UI framework for Apple platforms and the View protocol.',
      'Core UI primitives: Text, Image, VStack, HStack, ZStack, and view modifiers.',
      'Managing local component state with the @State property wrapper.',
    ],
  },
  {
    day: 28,
    title: 'Navigation, Forms & Lists in SwiftUI',
    topics: ['Navigation', 'Forms', 'Lists'],
    descriptions: [
      'NavigationStack and NavigationLink for screen transitions and deep linking.',
      'Dynamic List views rendering data collections and user selections.',
      'Form containers, Toggle, TextField, Picker, and user input validation.',
    ],
  },
  {
    day: 29,
    title: 'Networking & REST API Integration',
    topics: ['API Integration', 'Networking', 'JSON API'],
    descriptions: [
      'URLSession asynchronous data tasks for making HTTP GET and POST requests.',
      'Handling HTTPURLResponse status codes, networking errors, and decoding JSON into models.',
      'Publishing API data to SwiftUI views with @Observable / @StateObject.',
    ],
  },
  {
    day: 30,
    title: 'Testing, App Architecture & Swift Best Practices',
    topics: ['Testing', 'App Architecture', 'Swift Best Practices'],
    descriptions: [
      'Unit testing with XCTest framework and UI testing automated flows.',
      'MVVM (Model-View-ViewModel) architectural pattern for scalable iOS applications.',
      'Memory management with ARC (Automatic Reference Counting), weak/unowned references, and interview prep.',
    ],
  },
];

// Factory getters returning RoadmapTask[]
export function getPhp30Days(): RoadmapTask[] {
  return createStructured30Days('php', 'PHP Manual & Practical Scripting', PHP_30_DAYS);
}

export function getRuby30Days(): RoadmapTask[] {
  return createStructured30Days('ruby', 'Ruby Docs & Interactive IRB', RUBY_30_DAYS);
}

export function getDart30Days(): RoadmapTask[] {
  return createStructured30Days('dart', 'Dart SDK & Flutter Docs', DART_30_DAYS);
}

export function getScala30Days(): RoadmapTask[] {
  return createStructured30Days('scala', 'Scala 3 Docs & JVM Reference', SCALA_30_DAYS);
}

export function getKotlin30Days(): RoadmapTask[] {
  return createStructured30Days('kotlin', 'Kotlin Docs & Android Developers', KOTLIN_30_DAYS);
}

export function getSwift30Days(): RoadmapTask[] {
  return createStructured30Days('swift', 'Swift.org Docs & Apple Developer Guides', SWIFT_30_DAYS);
}
