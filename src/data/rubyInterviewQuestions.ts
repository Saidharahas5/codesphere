export interface RubyInterviewQuestion {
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

export interface RubyInterviewRoundMeta {
  round: number;
  title: string;
  shortTitle: string;
  category: 'Technical' | 'HR / Behavioral';
  description: string;
}

export const RUBY_INTERVIEW_ROUNDS: RubyInterviewRoundMeta[] = [
  {
    round: 1,
    title: 'Round 1 — HR & Behavioral Interview',
    shortTitle: 'HR & Behavioral',
    category: 'HR / Behavioral',
    description: 'Foundational recruiter and culture-fit behavioral questions tailored for backend Ruby and full-stack software engineers.',
  },
  {
    round: 2,
    title: 'Round 2 — Ruby Basics & Ecosystem',
    shortTitle: 'Ruby Basics',
    category: 'Technical',
    description: 'Language genesis by Yukihiro Matsumoto (Matz), pure OOP philosophy, IRB interactive console, RubyGems, and Ruby vs Python.',
  },
  {
    round: 3,
    title: 'Round 3 — Variables, Data Types & Symbols',
    shortTitle: 'Variables & Types',
    category: 'Technical',
    description: 'Variable scoping ($global, @@class, @instance, local), nil vs false truthiness, symbols vs strings memory allocation, and type conversion.',
  },
  {
    round: 4,
    title: 'Round 4 — Strings, Arrays & Hashes',
    shortTitle: 'Strings, Arrays & Hashes',
    category: 'Technical',
    description: 'Collection manipulation, push/pop/shift/unshift, interpolation, quoting differences, and enumerable iterations (each vs map).',
  },
  {
    round: 5,
    title: 'Round 5 — Methods, Blocks, Procs & Lambdas',
    shortTitle: 'Methods & Closures',
    category: 'Technical',
    description: 'Implicit returns, multiple returns, yielding to blocks, Procs vs Lambdas arity and return control flow semantics.',
  },
  {
    round: 6,
    title: 'Round 6 — OOPs: Classes, Objects & Access Control',
    shortTitle: 'OOP & Encapsulation',
    category: 'Technical',
    description: 'Class instantiation, initialize constructor, attr_reader/writer/accessor metaprogrammed getters/setters, and public/private/protected visibility.',
  },
  {
    round: 7,
    title: 'Round 7 — OOPs: Modules, Mixins & Inheritance',
    shortTitle: 'Modules & Mixins',
    category: 'Technical',
    description: 'Single inheritance, mixin pattern solving multiple inheritance, include vs extend vs prepend, method overriding, and super keyword.',
  },
  {
    round: 8,
    title: 'Round 8 — Control Flow, Conditionals & Loops',
    shortTitle: 'Control Flow & Loops',
    category: 'Technical',
    description: 'if/elsif/else, guard clause unless, case/when expressions, while vs until loops, and loop jump controls (break, next, redo).',
  },
  {
    round: 9,
    title: 'Round 9 — Exception Handling & Error Management',
    shortTitle: 'Exception Handling',
    category: 'Technical',
    description: 'StandardError hierarchy, begin/rescue/ensure/retry control flow, raising exceptions, and raise vs fail convention.',
  },
  {
    round: 10,
    title: 'Round 10 — Advanced Ruby & Metaprogramming',
    shortTitle: 'Advanced & Metaprogramming',
    category: 'Technical',
    description: 'require vs load file loading, open classes and monkey patching, method_missing/send metaprogramming, and Ruby MRI garbage collection (GC).',
  },
];

export const RUBY_MOCK_INTERVIEW_QUESTIONS: RubyInterviewQuestion[] = [
  // ==========================================
  // ROUND 1: HR & Behavioral Interview
  // ==========================================
  {
    id: 'ruby-hr-1',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Interview',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'Tell me about yourself.',
    expectedKeypoints: [
      'Concise professional overview highlighting Ruby and backend web development experience',
      'Familiarity with Ruby ecosystem, Rails / Sinatra, REST APIs, and database design',
      'Notable achievements in building maintainable, readable, and scalable software',
      'Clear passion for developer happiness, clean architecture, and team collaboration',
    ],
    modelAnswer:
      "I am a backend software engineer specializing in Ruby, web application development, and database architecture. Over the past several years, I have built and maintained scalable web services, API platforms, and background job processing pipelines using Ruby and frameworks like Ruby on Rails. I admire Ruby's core philosophy—optimizing for developer joy and code expressiveness without sacrificing architectural discipline. In my recent roles, I have spearheaded test-driven development with RSpec, optimized database queries and caching, and built automated CI/CD workflows. I am eager to bring my strong understanding of object-oriented design, API development, and software reliability to your engineering team.",
  },
  {
    id: 'ruby-hr-2',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Interview',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'Why should we hire you?',
    expectedKeypoints: [
      'Strong technical grounding in idiomatic Ruby, clean code, and design patterns',
      'Track record of building robust, bug-free web applications with comprehensive testing',
      'Proactive problem solving, quick adaptability, and continuous learning',
      'Alignment with engineering best practices and positive team culture',
    ],
    modelAnswer:
      "You should hire me because I combine deep technical expertise in Ruby with a disciplined engineering mindset. I write idiomatic, elegant, and maintainable Ruby code that follows SOLID principles and convention-over-configuration paradigms. Beyond writing features, I take end-to-end ownership—writing automated unit and integration tests, diagnosing performance bottlenecks, and reviewing code rigorously to elevate team standards. I communicate proactively, ramp up rapidly on existing codebases, and consistently deliver predictable, high-quality results that directly serve user and business goals.",
  },
  {
    id: 'ruby-hr-3',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Interview',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'What are your strengths and weaknesses?',
    expectedKeypoints: [
      'Strengths: Rapid code comprehension, clean architectural modeling, test-driven craftsmanship, empathy',
      'Weakness: Tendency to over-engineer elegant abstractions early in rapid prototyping',
      'Actionable mitigation: Practicing iterative YAGNI (You Aren\'t Gonna Need It) and time-boxing design phases',
    ],
    modelAnswer:
      "My greatest strengths are rapid code comprehension, architectural modeling, and automated testing discipline. Ruby empowers developers to write very expressive code, and I leverage that to create clean domain models and declarative domain-specific logic that teams find easy to maintain. As for a weakness, earlier in my career I occasionally spent too much time perfecting domain abstractions or metaprogramming before business requirements fully stabilized. I addressed this by embracing the YAGNI principle: I now ship lean, explicit implementations first, collect real usage data, and only refactor into higher-level abstractions when the need is verified.",
  },
  {
    id: 'ruby-hr-4',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Interview',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'Why do you want to join our company?',
    expectedKeypoints: [
      'Demonstrated research into the company’s product, engineering mission, and technical challenges',
      'Enthusiasm for solving real customer problems at scale',
      'Alignment with team engineering standards, collaboration style, and growth opportunities',
    ],
    modelAnswer:
      "I want to join your company because your engineering team has demonstrated a genuine commitment to building resilient, customer-centric products with modern engineering standards. I have been following how your platform handles high throughput and seamless user experiences, and I am excited by the technical challenges you solve around data processing and API reliability. Furthermore, your engineering culture values clean code, pragmatic architecture, and cross-functional ownership—an environment where my Ruby backend skills and collaborative nature can make an immediate, meaningful impact.",
  },
  {
    id: 'ruby-hr-5',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Interview',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'Where do you see yourself in 5 years?',
    expectedKeypoints: [
      'Evolution from senior individual contributor toward technical lead / systems architect',
      'Deepening mastery in distributed systems, resilience, and software architecture',
      'Mentoring junior engineers and helping shape sound engineering roadmaps',
    ],
    modelAnswer:
      "In 5 years, I envision myself as a Staff Engineer or Technical Lead driving high-impact architectural decisions for mission-critical systems. Technically, I want to deepen my expertise in large-scale distributed architectures, event-driven systems, and platform performance. Culturally, I want to actively mentor junior and mid-level engineers, contribute to engineering guild practices, and bridge product strategy with sound, sustainable software engineering.",
  },

  // ==========================================
  // ROUND 2: Ruby Basics
  // ==========================================
  {
    id: 'ruby-basics-1',
    round: 2,
    roundTitle: 'Round 2 — Ruby Basics & Ecosystem',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is Ruby?',
    expectedKeypoints: [
      'High-level, dynamically typed, interpreted, pure object-oriented programming language',
      'Created in 1995 by Yukihiro "Matz" Matsumoto in Japan',
      'Designed for programmer productivity, fun, and human readability ("MINASWAN")',
      'Multi-paradigm supporting functional, procedural, and object-oriented paradigms',
    ],
    modelAnswer:
      "Ruby is an open-source, dynamic, reflective, general-purpose, interpreted, and purely object-oriented programming language. It was conceived in 1995 by Yukihiro Matsumoto ('Matz') in Japan. Matz's primary goal was to design a language that prioritizes programmer happiness and human-centric readability rather than raw machine mechanics, encapsulated in the community motto 'Matz is nice and so we are nice' (MINASWAN). In Ruby, literally everything is an object—even primitive numbers, booleans, and nil have class definitions and respond to methods.",
  },
  {
    id: 'ruby-basics-2',
    round: 2,
    roundTitle: 'Round 2 — Ruby Basics & Ecosystem',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are the main features of Ruby?',
    expectedKeypoints: [
      'Pure Object-Oriented: Everything is an object with methods and instance variables',
      'Dynamic Typing and Duck Typing: Type is determined at runtime based on behavior',
      'Rich Metaprogramming: Ability to modify classes and methods dynamically at runtime',
      'Blocks, Procs, and Lambdas: First-class closure and iterator support',
      'Automatic Garbage Collection: Automatic memory management without manual freeing',
      'Readable, expressive syntax with minimal boilerplate punctuation',
    ],
    modelAnswer:
      "The key features of Ruby include:\n1. Pure Object-Oriented Nature: Even integers and nil are objects that inherit from Object/BasicObject.\n2. Dynamic & Duck Typing: Variables hold references to objects without explicit static type annotations; if an object responds to a method, Ruby invokes it ('duck typing').\n3. Expressive Syntax: Clean, natural English-like syntax omitting mandatory semicolons and parentheses when unambiguous.\n4. Closures & Iterators: Native support for blocks (`do...end` / `{}`), Procs, and Lambdas for elegant higher-order functional programming.\n5. Metaprogramming & Reflection: Classes are mutable open classes at runtime, allowing dynamic method definitions (`define_method`, `method_missing`).\n6. Automatic Memory Management: Built-in generational mark-and-sweep garbage collection.\n7. Rich Standard Library & Gem Ecosystem: Managed through RubyGems and Bundler.",
  },
  {
    id: 'ruby-basics-3',
    round: 2,
    roundTitle: 'Round 2 — Ruby Basics & Ecosystem',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Why is Ruby used?',
    expectedKeypoints: [
      'Rapid application development and developer velocity',
      'Dominance in web development via frameworks like Ruby on Rails and Sinatra',
      'DevOps scripting, automation tools (Chef, Puppet, Vagrant, Homebrew, Fastlane)',
      'High maintainability and readability for agile development teams',
    ],
    modelAnswer:
      "Ruby is primarily used because it enables extraordinarily high developer productivity and fast time-to-market. Its most prominent use case is full-stack web development through Ruby on Rails, which powers major platforms like GitHub, Shopify, Airbnb, Basecamp, and GitLab. Beyond web development, Ruby is heavily utilized for automation and DevOps tooling—such as Homebrew (macOS package manager), Vagrant, Fastlane (iOS/Android deployment automation), and configuration management tools like Chef and Puppet. Teams choose Ruby because its readable syntax reduces cognitive load, speeds up feature development, and lowers maintenance costs.",
  },
  {
    id: 'ruby-basics-4',
    round: 2,
    roundTitle: 'Round 2 — Ruby Basics & Ecosystem',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are the advantages of Ruby?',
    expectedKeypoints: [
      'Human-readable, elegant syntax with very low boilerplate',
      'Rapid prototyping and quick product iteration',
      'Vibrant open-source community with rich library ecosystem (Gems)',
      'Strong convention-over-configuration philosophy in mainstream frameworks',
      'Excellent automated testing culture (RSpec, Minitest, Capybara)',
      'Cross-platform execution on Linux, macOS, and Windows',
    ],
    modelAnswer:
      "The major advantages of Ruby include:\n- Developer Happiness & Readability: Code reads like conversational English, making code reviews and maintenance significantly easier.\n- Rapid Prototyping: Developers can build full-featured production systems in days or weeks instead of months.\n- Battle-Tested Ecosystem: RubyGems hosts hundreds of thousands of open-source libraries for authentication, payment processing, background jobs, and more.\n- World-Class Testing Culture: Ruby pioneered modern behavioral-driven development (BDD) with RSpec and Minitest; test suites are integral to Ruby development.\n- Portability: Runs seamlessly across Linux, macOS, and Windows under the standard CRuby (MRI) or alternate runtimes like JRuby and TruffleRuby.",
  },
  {
    id: 'ruby-basics-5',
    round: 2,
    roundTitle: 'Round 2 — Ruby Basics & Ecosystem',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between Ruby and Python.',
    expectedKeypoints: [
      'Philosophy: Ruby believes in "There is more than one way to do it" (TIMTOWTDI) & programmer joy; Python adheres to "There should be one—and preferably only one—obvious way to do it"',
      'Pure OOP: In Ruby, literally everything is an object (e.g. `5.times`); Python has functions and primitives (`len("abc")` vs `"abc".length`)',
      'Syntax: Ruby uses `end` keyword blocks; Python uses significant whitespace/indentation',
      'Primary Domains: Ruby is heavily focused on Web Development (Rails) and DevOps tools; Python dominates Data Science, Machine Learning, AI, and General Scripting',
      'Blocks/Closures: Ruby has first-class multiline blocks (`do...end`); Python is limited to single-expression lambdas',
    ],
    modelAnswer:
      "While both Ruby and Python are interpreted, dynamically typed languages created in the 1990s, they differ substantially in philosophy and application:\n\n1. Design Philosophy:\n   - Python follows PEP 20 ('Zen of Python'): 'There should be one obvious way to do it.' It enforces consistency and strict readability.\n   - Ruby embraces 'There is more than one way to do it' (TIMTOWTDI) and emphasizes expressive freedom, allowing developers to craft domain-specific languages (DSLs).\n\n2. Object Model:\n   - Ruby is purely object-oriented: everything is an object method call (`5.times { ... }`, `'hello'.length`).\n   - Python combines OOP with procedural functions (`len('hello')`, `for i in range(5):`).\n\n3. Closures & Blocks:\n   - Ruby has powerful multi-line native blocks (`do...end`), `yield`, Procs, and Lambdas.\n   - Python has single-expression `lambda` functions and relies on list comprehensions.\n\n4. Syntax:\n   - Ruby uses keywords (`def`, `end`, `class`, `end`). Whitespace does not alter execution logic.\n   - Python enforces significant whitespace indentation for code blocks.\n\n5. Dominant Ecosystems:\n   - Ruby: Web development (Rails), DevOps automation (Chef, Vagrant, Homebrew).\n   - Python: AI, Machine Learning, Data Science, Scientific Computing, and Web (Django/FastAPI).",
    codeSnippet:
      "# Ruby style (method chained on object)\n[1, 2, 3].map { |n| n * 2 }\n\n# Python equivalent\n# list(map(lambda n: n * 2, [1, 2, 3]))",
  },
  {
    id: 'ruby-basics-6',
    round: 2,
    roundTitle: 'Round 2 — Ruby Basics & Ecosystem',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Is Ruby a purely object-oriented language?',
    expectedKeypoints: [
      'Yes, Ruby is one of the purest object-oriented languages in existence',
      'Everything is an object: numbers, strings, booleans, symbols, nil, classes, and methods',
      'No primitive non-object types exist in Ruby',
      'Even classes themselves are instances of the `Class` class',
    ],
    modelAnswer:
      "Yes, Ruby is a purely object-oriented language. Unlike Java or C++ which have primitive data types (like `int`, `boolean`, `char`), Ruby has no primitive types. In Ruby, literally every entity is an object that inherits from `Object` (and ultimately `BasicObject`). For example, `1` is an instance of `Integer`, `true` is an instance of `TrueClass`, `false` is an instance of `FalseClass`, and `nil` is an instance of `NilClass`. Even classes themselves are first-class objects (instances of the `Class` class). When you call `1 + 2`, Ruby is actually executing the method call `1.+(2)` on the object `1`.",
    codeSnippet:
      "# Everything is an object with methods and a class\n1.class        #=> Integer\n1.is_a?(Object) #=> true\nnil.class      #=> NilClass\n1.+(2)         #=> 3 (operator '+' is a method!)",
  },
  {
    id: 'ruby-basics-7',
    round: 2,
    roundTitle: 'Round 2 — Ruby Basics & Ecosystem',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is IRB in Ruby?',
    expectedKeypoints: [
      'IRB stands for Interactive Ruby Shell (REPL - Read-Eval-Print Loop)',
      'Launched from terminal by typing `irb`',
      'Executes Ruby expressions interactively with immediate feedback',
      'Crucial for testing snippets, inspecting objects, and debugging',
    ],
    modelAnswer:
      "IRB stands for Interactive Ruby. It is the built-in REPL (Read-Eval-Print Loop) for the Ruby programming language. By typing `irb` in the command terminal, developers enter an interactive command-line environment where they can type Ruby code line-by-line and see immediate execution results. It is widely used for prototyping logic, inspecting gem behavior, testing algorithms, and debugging. Ruby 3.x introduced enhanced IRB features like auto-completion, multi-line editing, and built-in syntax highlighting.",
  },
  {
    id: 'ruby-basics-8',
    round: 2,
    roundTitle: 'Round 2 — Ruby Basics & Ecosystem',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is RubyGems?',
    expectedKeypoints: [
      'Official package manager and distribution facility for the Ruby programming language',
      'Hosted at rubygems.org',
      'Provides the `gem` CLI tool to install, update, and publish packages',
      'Standardized format for packaging Ruby programs and reusable libraries',
    ],
    modelAnswer:
      "RubyGems is the official package management system for the Ruby language. It provides a standard format for packaging Ruby programs and libraries (called 'gems'), a command-line tool (`gem`) for installing and managing them, and a centralized public repository (rubygems.org) where developers publish and share open-source libraries. It ships standard with MRI Ruby. Developers typically pair RubyGems with Bundler (`bundle install`) to lock exact dependency versions in a project via a `Gemfile` and `Gemfile.lock`.",
  },
  {
    id: 'ruby-basics-9',
    round: 2,
    roundTitle: 'Round 2 — Ruby Basics & Ecosystem',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a gem?',
    expectedKeypoints: [
      'A packaged, reusable Ruby application or library',
      'Contains Ruby code, documentation, and a gemspec metadata specification',
      'Examples: rails, rspec, devise, puma, sidekiq, nokogiri',
      'Installed via `gem install <name>`',
    ],
    modelAnswer:
      "A 'gem' is a packaged Ruby library or application designed for distribution and reuse. A gem includes:\n1. Code: The source Ruby files (typically inside a `/lib` directory).\n2. Specification (`.gemspec`): Metadata about the gem (name, version, author, description, dependencies).\n3. Documentation & Tests: RDoc or YARD docs, along with test suites.\nExamples of famous gems include `rails`, `rspec`, `devise` (authentication), `sidekiq` (background processing), and `puma` (web server). Gems are installed globally using `gem install <gem_name>` or project-locally via Bundler.",
  },
  {
    id: 'ruby-basics-10',
    round: 2,
    roundTitle: 'Round 2 — Ruby Basics & Ecosystem',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a Ruby file extension?',
    expectedKeypoints: [
      'Standard Ruby source code file extension is `.rb`',
      'Embedded Ruby (templates) uses `.erb` or `.rhtml`',
      'Ruby configuration files include `Gemfile`, `Rakefile` (.rake), and `config.ru`',
    ],
    modelAnswer:
      "The standard file extension for Ruby source code files is `.rb` (e.g., `app.rb`, `user.rb`). Other common Ruby-related file extensions include:\n- `.erb` (or `.html.erb`): Embedded Ruby templates mixing HTML and Ruby logic.\n- `.rake`: Rake task files for build and task automation.\n- `.gemspec`: Specification manifest for building Ruby gems.\n- `.ru`: Rackup configuration file (e.g., `config.ru`) for starting Rack-compatible web servers.",
  },

  // ==========================================
  // ROUND 3: Variables & Data Types
  // ==========================================
  {
    id: 'ruby-var-1',
    round: 3,
    roundTitle: 'Round 3 — Variables, Data Types & Symbols',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are the data types in Ruby?',
    expectedKeypoints: [
      'Numeric: Integer, Float, Complex, Rational',
      'String: Sequence of characters mutable by default',
      'Symbol: Immutable, interned identifier prefixed with a colon (`:id`)',
      'Boolean: TrueClass (`true`) and FalseClass (`false`)',
      'NilClass: Represented by singleton `nil` (absence of value)',
      'Collections: Array (ordered index list), Hash (key-value dictionary), Set',
      'Ranges: Sequence of values (`1..5`, `1...5`)',
    ],
    modelAnswer:
      "Because Ruby is purely object-oriented, every data type is represented as a class:\n1. Numbers: `Integer` (arbitrary-precision integers) and `Float` (double-precision floating point).\n2. Strings (`String`): Mutable sequences of bytes/characters.\n3. Symbols (`Symbol`): Immutable, lightweight identifier labels prefixed with `:` (e.g., `:status`).\n4. Booleans: `TrueClass` (`true`) and `FalseClass` (`false`).\n5. Nil (`NilClass`): Singleton object `nil` denoting the absence of a value.\n6. Arrays (`Array`): Ordered, zero-indexed integer collections.\n7. Hashes (`Hash`): Unordered or insertion-ordered key-value pairs (dictionaries).\n8. Ranges (`Range`): Intervals representing intervals of consecutive values (e.g., `1..10`).",
  },
  {
    id: 'ruby-var-2',
    round: 3,
    roundTitle: 'Round 3 — Variables, Data Types & Symbols',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is the difference between a local, instance, class, and global variable?',
    expectedKeypoints: [
      'Local variable (`name` or `_name`): Scoped to the current method or block; destroyed when scope exits',
      'Instance variable (`@name`): Scoped to a specific instance of a class; accessible across instance methods of that object',
      'Class variable (`@@name`): Shared across all instances of a class AND all its subclasses; dangerous if mutated accidentally',
      'Class instance variable (`@name` defined at class level): Scoped strictly to the class object itself, not shared with subclasses',
      'Global variable (`$name`): Accessible anywhere across the entire Ruby process; generally discouraged due to tight coupling',
    ],
    modelAnswer:
      "Ruby distinguishes variable scope and lifetime through prefix sigils:\n\n1. Local Variable (`var`):\n   - Starts with a lowercase letter or underscore.\n   - Scoped strictly to the enclosing method, block, or file. Ceases to exist once the scope finishes execution.\n\n2. Instance Variable (`@var`):\n   - Starts with a single `@` sign.\n   - Belongs to a specific instance object. Each object maintains its own independent copy. Accessible throughout all instance methods of that object.\n\n3. Class Variable (`@@var`):\n   - Starts with double `@@`.\n   - Shared by the class AND all of its instances AND all subclasses. Mutating it in a subclass affects the parent class too, which makes it prone to bugs.\n\n4. Global Variable (`$var`):\n   - Starts with a dollar sign `$`. (e.g. `$stdout`, `$LOAD_PATH`, `$my_config`).\n   - Globally accessible everywhere across the entire Ruby runtime. Its use is strongly discouraged in application code because it violates encapsulation.",
    codeSnippet:
      "class User\n  @@user_count = 0        # Class variable (shared across all instances)\n\n  def initialize(name)\n    @name = name          # Instance variable (belongs to this instance)\n    @@user_count += 1\n    greeting = 'Hello'    # Local variable (scoped to initialize only)\n  end\nend\n\n$app_mode = 'production'  # Global variable",
  },
  {
    id: 'ruby-var-3',
    round: 3,
    roundTitle: 'Round 3 — Variables, Data Types & Symbols',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Difference between nil and false.',
    expectedKeypoints: [
      'Both `nil` and `false` are the ONLY falsy values in Ruby; everything else is truthy',
      '`nil` is an instance of `NilClass` representing absence/nullity',
      '`false` is an instance of `FalseClass` representing a boolean negative result',
      '`0`, `""` (empty string), and `[]` (empty array) are ALL TRUTHY in Ruby, unlike in JavaScript, Python, or PHP',
    ],
    modelAnswer:
      "In Ruby, `nil` and `false` are the only two objects that evaluate to 'falsy' in a boolean conditional context. Every other object in Ruby is truthy—including `0`, `0.0`, empty string `\"\"`, and empty array `[]`.\n\nThe key differences between them:\n- `nil`: An instance of `NilClass`. It signifies the absence of a value, an uninitialized variable, or a non-existent hash key. It responds to `.nil?` with `true`.\n- `false`: An instance of `FalseClass`. It represents an explicit boolean false condition. `false.nil?` is `false`.",
    codeSnippet:
      "nil.class    #=> NilClass\nfalse.class  #=> FalseClass\n\nnil.nil?     #=> true\nfalse.nil?   #=> false\n\n# Note: 0 is TRUTHY in Ruby!\nif 0\n  puts '0 is truthy in Ruby!' # This WILL print!\nend",
  },
  {
    id: 'ruby-var-4',
    round: 3,
    roundTitle: 'Round 3 — Variables, Data Types & Symbols',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a symbol in Ruby?',
    expectedKeypoints: [
      'Immutable, interned string-like identifier prefixed with a colon (`:name`)',
      'Only one copy of a symbol exists in memory throughout the lifetime of the process (same `object_id`)',
      'Commonly used as Hash keys, method names, and status codes',
      'Faster for comparison (`==`) than strings because it compares integer object IDs directly',
    ],
    modelAnswer:
      "A symbol in Ruby is an immutable, interned label or identifier prefixed with a colon (e.g., `:status`, `:name`, `:id`). Unlike strings, which create a new object in memory every time they are instantiated, Ruby creates a symbol once and reuses that identical object in the internal symbol table. As a result, identical symbols share the exact same `object_id`. This makes symbols memory-efficient and very fast to compare (a simple integer pointer comparison rather than character-by-character string matching). Symbols are predominantly used as Hash keys, method names, and enumerated flags.",
    codeSnippet:
      ":user.object_id == :user.object_id #=> true (same memory address)\n'user'.object_id == 'user'.object_id #=> false (distinct objects created)",
  },
  {
    id: 'ruby-var-5',
    round: 3,
    roundTitle: 'Round 3 — Variables, Data Types & Symbols',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between a symbol and a string.',
    expectedKeypoints: [
      'Mutability: Strings are mutable by default; Symbols are completely immutable',
      'Memory Allocation: Every string literal allocates new heap memory; identical symbols reference the same object ID in the symbol table',
      'Performance: Symbol equality check (`:a == :b`) is O(1) integer comparison; String equality is O(N) character comparison',
      'Methods & Manipulation: Strings possess dozens of text-processing methods (split, gsub, upcase); symbols are lightweight labels',
      'Intended Use: Use Strings for data and text to display/process; use Symbols for identifiers, hash keys, and method symbols',
    ],
    modelAnswer:
      "The primary differences between Symbols and Strings in Ruby are:\n\n1. Mutability:\n   - Strings are mutable (you can modify characters in-place using `<<` or `gsub!`).\n   - Symbols are immutable; once created, their value cannot be changed.\n\n2. Memory & Object Identity:\n   - Each time a string literal `\"status\"` is evaluated, Ruby allocates a new `String` object on the heap with a unique `object_id`.\n   - A symbol `:status` is stored in Ruby's internal symbol table once. Every reference to `:status` points to the identical `object_id`.\n\n3. Speed:\n   - Comparing symbols (`:status == :active`) takes O(1) time because Ruby simply compares their internal object IDs.\n   - Comparing strings requires comparing character sequences, which is O(N).\n\n4. Use Cases:\n   - Use Strings when dealing with user input, database text, or output to be manipulated.\n   - Use Symbols as Hash keys (`{ name: 'Alice' }`), enum statuses, or method identifiers (`send(:my_method)`).",
    codeSnippet:
      "str1 = 'test'\nstr2 = 'test'\nstr1.object_id == str2.object_id #=> false\n\nsym1 = :test\nsym2 = :test\nsym1.object_id == sym2.object_id #=> true",
  },
  {
    id: 'ruby-var-6',
    round: 3,
    roundTitle: 'Round 3 — Variables, Data Types & Symbols',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is type conversion?',
    expectedKeypoints: [
      'Explicit conversion using standard methods: `.to_s`, `.to_i`, `.to_f`, `.to_a`, `.to_h`, `.to_sym`',
      'Ruby does NOT perform implicit string/numeric type coercion (e.g. `"5" + 2` raises `TypeError`)',
      'Strict vs permissive conversion: `Integer("123")` raises error on invalid input, while `"123abc".to_i` returns `123`',
    ],
    modelAnswer:
      "Type conversion in Ruby is the process of converting an object from one data type to another. Because Ruby is strongly and dynamically typed, it will not implicitly convert types across operations (for instance, `'10' + 5` immediately raises a `TypeError`). Ruby provides explicit conversion methods on core objects:\n- `.to_s`: Converts to String.\n- `.to_i`: Converts to Integer.\n- `.to_f`: Converts to Float.\n- `.to_sym`: Converts to Symbol.\n- `.to_a`: Converts to Array.\n- `.to_h`: Converts to Hash.\nRuby also provides strict Kernel conversion functions like `Integer('10')` or `Float('3.14')` which raise an `ArgumentError` if the string cannot be cleanly parsed.",
    codeSnippet:
      "'42'.to_i       #=> 42\n42.to_s         #=> '42'\n3.14.to_i       #=> 3\n'status'.to_sym #=> :status\n\n# Strict conversion\nInteger('42')   #=> 42\n# Integer('42abc') #=> ArgumentError: invalid value for Integer()",
  },
  {
    id: 'ruby-var-7',
    round: 3,
    roundTitle: 'Round 3 — Variables, Data Types & Symbols',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is dynamic typing?',
    expectedKeypoints: [
      'Variable types are determined at runtime, not at compile time',
      'No explicit type declarations (`let x: int`); variables are references to objects',
      'A single variable can reference different object types during its lifecycle',
      'Enables Duck Typing: "If it walks like a duck and quacks like a duck, it is a duck"',
    ],
    modelAnswer:
      "Dynamic typing means that types are associated with values/objects at runtime rather than with variables at compile time. In Ruby, you do not declare variable types; you simply assign an object to a variable name. A variable can hold an integer at one moment and be reassigned to hold a string or an array in the next line. Dynamic typing underpins Ruby's philosophy of 'Duck Typing': code does not inspect whether an object is an instance of a specific class; rather, it checks whether the object responds to the required method (`respond_to?`).",
    codeSnippet:
      "x = 100       # x holds an Integer\nx = 'Ruby'    # x now holds a String\nx = [1, 2, 3] # x now holds an Array",
  },
  {
    id: 'ruby-var-8',
    round: 3,
    roundTitle: 'Round 3 — Variables, Data Types & Symbols',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are constants in Ruby?',
    expectedKeypoints: [
      'Identifiers starting with an uppercase letter (`MAX_USERS`, `Pi = 3.14`)',
      'Scoped to the class, module, or global environment',
      'Reassigning a constant produces a warning (`warning: already initialized constant`), not a fatal error',
      'To make a constant truly immutable, invoke `.freeze` on the object',
    ],
    modelAnswer:
      "In Ruby, any variable that begins with a capital letter is treated as a constant (by convention, all-caps snake_case like `MAX_LIMIT = 100` or CamelCase for classes/modules like `UserProfile`). Constants have lexical scope and can be referenced via the namespace operator `::` (e.g., `Math::PI`). Interestingly, unlike languages like Java or C++, Ruby allows constants to be modified or reassigned; however, doing so emits a runtime warning (`warning: already initialized constant`). If you want to prevent an object assigned to a constant from being mutated, you must call `.freeze` on it.",
    codeSnippet:
      "MAX_CONNECTIONS = 50\n# MAX_CONNECTIONS = 100 # Emits warning: already initialized constant MAX_CONNECTIONS\n\nAPP_NAME = 'MyPlatform'.freeze\n# APP_NAME << '!' # Raises FrozenError: can't modify frozen String",
  },

  // ==========================================
  // ROUND 4: Strings, Arrays & Hashes
  // ==========================================
  {
    id: 'ruby-col-1',
    round: 4,
    roundTitle: 'Round 4 — Strings, Arrays & Hashes',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a String in Ruby?',
    expectedKeypoints: [
      'An instance of class `String` representing a sequence of characters or bytes',
      'Mutable by default in Ruby (can be modified in-place)',
      'Can be made immutable via `.freeze` or `# frozen_string_literal: true` magic comment',
      'Supports powerful methods for interpolation, slicing, regex matching, and concatenation',
    ],
    modelAnswer:
      "A String in Ruby is an instance of the `String` class representing an arbitrary sequence of bytes, typically representing human-readable text encoded in UTF-8. Unlike Java or Python, Ruby strings are mutable by default—meaning operations like `str << ' more'` modify the underlying string object in-place without creating a new instance. In modern Ruby, developers often include the `# frozen_string_literal: true` magic comment at the top of files to enforce string immutability for significant memory optimization and garbage collection savings.",
    codeSnippet:
      "greeting = 'Hello'\ngreeting << ' World' # In-place mutation\nputs greeting        #=> 'Hello World'",
  },
  {
    id: 'ruby-col-2',
    round: 4,
    roundTitle: 'Round 4 — Strings, Arrays & Hashes',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is an Array?',
    expectedKeypoints: [
      'Ordered, integer-indexed collection of arbitrary objects',
      'Dynamically sized; grows and shrinks automatically',
      'Heterogeneous: can store mixed types (integers, strings, hashes, objects) simultaneously',
      'Supports negative indexing (`array[-1]` accesses the last element)',
    ],
    modelAnswer:
      "An Array in Ruby is an ordered, zero-indexed collection of objects. Arrays are dynamically sized, automatically expanding and contracting in memory as items are added or removed. They are heterogeneous, meaning a single array can simultaneously store strings, integers, symbols, arrays, and custom objects. Ruby arrays also support negative indexing (`arr[-1]` accesses the last element, `arr[-2]` accesses the second to last) and rich slicing syntax (`arr[1..3]`).",
    codeSnippet:
      "items = [1, 'Ruby', :active, 4.5]\nitems[0]   #=> 1\nitems[-1]  #=> 4.5\nitems.length #=> 4",
  },
  {
    id: 'ruby-col-3',
    round: 4,
    roundTitle: 'Round 4 — Strings, Arrays & Hashes',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a Hash?',
    expectedKeypoints: [
      'Dictionary collection of key-value pairs (`{ key => value }` or `{ key: value }`)',
      'Any Ruby object can serve as a key or value; symbols and strings are most common',
      'Maintains insertion order (since Ruby 1.9)',
      'O(1) average lookup, insertion, and deletion complexity',
    ],
    modelAnswer:
      "A Hash in Ruby is a dictionary collection of unique key-value pairs. Hashes use a hash table internally, providing average O(1) constant time complexity for key lookups, insertions, and deletions. While any object can serve as a key, symbols and strings are the standard choices. Modern Ruby supports both the hash rocket syntax (`{ :name => 'Alice' }`) and the cleaner JSON-style symbol syntax (`{ name: 'Alice', age: 30 }`). Since Ruby 1.9, hashes strictly preserve insertion order.",
    codeSnippet:
      "user = { id: 101, name: 'Elena', role: :admin }\nputs user[:name] #=> 'Elena'\nuser[:active] = true",
  },
  {
    id: 'ruby-col-4',
    round: 4,
    roundTitle: 'Round 4 — Strings, Arrays & Hashes',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Difference between Array and Hash.',
    expectedKeypoints: [
      'Index vs Key: Array accesses elements by integer indices (0, 1, 2...); Hash accesses elements by arbitrary keys (symbols, strings, etc.)',
      'Data Model: Array represents ordered lists or sequences; Hash represents mapped attributes or associative relationships',
      'Lookup mechanism: Array lookup by value requires O(N) linear search; Hash lookup by key is O(1) via hash table',
      'Syntax: Array uses square brackets `[1, 2]`; Hash uses curly braces `{ a: 1, b: 2 }`',
    ],
    modelAnswer:
      "The key differences between Arrays and Hashes are:\n\n1. Indexing & Access:\n   - Arrays are indexed sequentially by integers starting at `0`. Elements are accessed via `arr[0]`.\n   - Hashes are associative collections where values are accessed by custom keys (e.g., `hash[:email]` or `hash['token']`).\n\n2. Conceptual Purpose:\n   - Arrays model ordered sequences or lists of items (e.g., a list of timestamps, shopping items).\n   - Hashes model structured objects, dictionary lookups, configuration sets, or records with named fields.\n\n3. Lookup Performance:\n   - Finding an element in an array by its value is O(N).\n   - Finding a value in a hash by its key is O(1) on average.",
  },
  {
    id: 'ruby-col-5',
    round: 4,
    roundTitle: 'Round 4 — Strings, Arrays & Hashes',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do you add and remove elements from an Array?',
    expectedKeypoints: [
      'Adding to end: `push`, `<<` (shovel operator)',
      'Adding to beginning: `unshift`, `prepend`',
      'Adding at index: `insert(index, *items)`',
      'Removing from end: `pop`',
      'Removing from beginning: `shift`',
      'Removing by value: `delete(val)`, `delete_if`, `reject!`',
      'Removing by index: `delete_at(index)`',
    ],
    modelAnswer:
      "Ruby offers rich methods for mutating arrays:\n- Adding to the end: `arr.push(val)` or the idiomatic shovel operator `arr << val`.\n- Adding to the front: `arr.unshift(val)`.\n- Adding at an arbitrary position: `arr.insert(index, val)`.\n- Removing from the end: `arr.pop` (returns and removes the last item).\n- Removing from the front: `arr.shift` (returns and removes the first item).\n- Removing by index: `arr.delete_at(index)`.\n- Removing by value: `arr.delete(value)` (removes all matching occurrences).",
    codeSnippet:
      "arr = [1, 2, 3]\narr << 4          # arr is [1, 2, 3, 4]\narr.unshift(0)    # arr is [0, 1, 2, 3, 4]\nlast = arr.pop    # returns 4, arr is [0, 1, 2, 3]\nfirst = arr.shift # returns 0, arr is [1, 2, 3]",
  },
  {
    id: 'ruby-col-6',
    round: 4,
    roundTitle: 'Round 4 — Strings, Arrays & Hashes',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are push, pop, shift, and unshift?',
    expectedKeypoints: [
      'Array acts as both a Stack (LIFO: push/pop) and a Queue (FIFO: push/shift or unshift/pop)',
      '`push`: Appends one or more elements to the end of the array',
      '`pop`: Removes and returns the last element from the array',
      '`shift`: Removes and returns the first element from the array',
      '`unshift`: Prepends one or more elements to the beginning of the array',
    ],
    modelAnswer:
      "In Ruby, `push`, `pop`, `shift`, and `unshift` allow an Array to function effortlessly as either a Stack (LIFO) or a Queue (FIFO):\n- `push(item)`: Appends an item to the END of the array.\n- `pop`: Removes and returns the item from the END of the array.\n- `shift`: Removes and returns the item from the START of the array (shifting subsequent elements left).\n- `unshift(item)`: Inserts an item at the START of the array (shifting existing elements right).",
    codeSnippet:
      "# Stack behavior (LIFO)\nstack = []\nstack.push('a')\nstack.push('b')\nstack.pop #=> 'b'\n\n# Queue behavior (FIFO)\nqueue = []\nqueue.push('task_1')\nqueue.push('task_2')\nqueue.shift #=> 'task_1'",
  },
  {
    id: 'ruby-col-7',
    round: 4,
    roundTitle: 'Round 4 — Strings, Arrays & Hashes',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is string interpolation?',
    expectedKeypoints: [
      'Embedding dynamic Ruby expressions inside a string using `#{expression}` syntax',
      'Requires double-quoted strings (`"..."`)',
      'Automatically evaluates the expression and invokes `.to_s` on the result',
      'More readable and performant than concatenating with `+`',
    ],
    modelAnswer:
      "String interpolation is a feature in Ruby that evaluates dynamic expressions and embeds their string representation directly into a string literal using the `#{...}` syntax. Interpolation only works within double-quoted strings (`\"...\"`) or percent-strings like `%Q[...]`. Inside the curly braces, any valid Ruby expression can be evaluated, and Ruby automatically invokes `.to_s` on the evaluated result. It is much cleaner and more efficient than chaining strings with the `+` concatenation operator.",
    codeSnippet:
      "name = 'David'\nage = 28\n# String interpolation\nmessage = \"Hello #{name}, next year you will be #{age + 1}.\"\nputs message #=> 'Hello David, next year you will be 29.'",
  },
  {
    id: 'ruby-col-8',
    round: 4,
    roundTitle: 'Round 4 — Strings, Arrays & Hashes',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is the difference between single quotes and double quotes?',
    expectedKeypoints: [
      'Single quotes (`\'...\'`): Literal string; does NOT evaluate interpolation `#{}` and only escapes `\\\\` and `\\\'`',
      'Double quotes (`"..."`): Rich string; supports string interpolation `#{}` and all escape sequences (`\\n`, `\\t`, `\\r`)',
      'Performance: Single quotes have marginally lower parsing overhead for static strings, though modern Ruby optimizes both',
    ],
    modelAnswer:
      "The fundamental difference between single quotes and double quotes in Ruby is interpolation and escape character evaluation:\n1. Double-quoted strings (`\"...\"`):\n   - Support string interpolation via `#{expression}`.\n   - Interpret escape sequences such as `\\n` (newline), `\\t` (tab), and `\\\"`.\n2. Single-quoted strings (`'...'`):\n   - Treat characters literally. `#{name}` will NOT be interpolated and will print literally as `#{name}`.\n   - Only escape `\\\\` (literal backslash) and `\\'` (single quote); sequences like `\\n` are printed as literal backslash-n.",
    codeSnippet:
      "x = 10\nputs \"Value: #{x}\\n\" # Prints 'Value: 10' followed by newline\nputs 'Value: #{x}\\n' # Prints literal 'Value: #{x}\\n'",
  },
  {
    id: 'ruby-col-9',
    round: 4,
    roundTitle: 'Round 4 — Strings, Arrays & Hashes',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is the each method?',
    expectedKeypoints: [
      'Fundamental iterator method provided by the `Enumerable` module',
      'Iterates through each element in a collection, passing it to an associated block',
      'Always returns the original collection unchanged',
      'Used for executing side effects (printing, logging, database writes, sending emails)',
    ],
    modelAnswer:
      "The `each` method is the foundational iteration primitive in Ruby, implemented by all classes including `Enumerable` (such as `Array`, `Hash`, `Range`, and `Set`). It yields every element of the collection one by one to the provided block (`do...end` or `{ |item| ... }`). Crucially, `each` always returns the original collection upon completion, making it ideal for performing side effects (like outputting text, saving to a database, or sending emails) rather than transforming data.",
    codeSnippet:
      "numbers = [10, 20, 30]\nresult = numbers.each do |num|\n  puts num * 2\nend\n# result is still [10, 20, 30]!",
  },
  {
    id: 'ruby-col-10',
    round: 4,
    roundTitle: 'Round 4 — Strings, Arrays & Hashes',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is the difference between each and map?',
    expectedKeypoints: [
      'Return Value: `each` returns the ORIGINAL array; `map` (alias `collect`) returns a NEW array containing the values returned by the block for each element',
      'Purpose: Use `each` for side effects (printing, inserting into DB); use `map` for functional transformation of collections',
      'In-place mutation: `map!` modifies the caller array in-place, while `map` leaves the original untouched',
    ],
    modelAnswer:
      "The critical difference between `each` and `map` (also aliased as `collect`) lies in their return value:\n- `each`: Traverses the collection and returns the ORIGINAL collection unchanged. It is used when you want to execute side effects (such as logging or persisting records).\n- `map`: Transforms the collection. It executes the block for each element and returns a BRAND NEW array containing the transformed results of each block execution.\n\nIf you want in-place mutation, Ruby also provides `map!`.",
    codeSnippet:
      "nums = [1, 2, 3]\n\neach_res = nums.each { |n| n * 10 }\n# each_res is [1, 2, 3] (original collection returned)\n\nmap_res = nums.map { |n| n * 10 }\n# map_res is [10, 20, 30] (transformed elements returned)",
  },

  // ==========================================
  // ROUND 5: Methods & Blocks
  // ==========================================
  {
    id: 'ruby-meth-1',
    round: 5,
    roundTitle: 'Round 5 — Methods, Blocks, Procs & Lambdas',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do you define a method in Ruby?',
    expectedKeypoints: [
      'Defined using `def` keyword followed by method name, parameters, and closed with `end`',
      'Method names follow snake_case convention; can end with `?` (boolean predicate) or `!` (mutation/danger)',
      'Supports default argument values, keyword arguments (`key: value`), and splat operators (`*args`, `**kwargs`)',
    ],
    modelAnswer:
      "A method in Ruby is defined using the `def` keyword, followed by the method name and optional arguments in parentheses, and terminated by the `end` keyword. Ruby convention dictates snake_case naming. Methods returning a boolean conventionally end with `?` (e.g. `valid?`, `empty?`), and methods that mutate an object in place or raise exceptions conventionally end with `!` (e.g. `save!`, `sort!`). Methods can also declare default arguments and keyword arguments.",
    codeSnippet:
      "def calculate_total(price, tax_rate: 0.08, discount: 0)\n  (price - discount) * (1 + tax_rate)\nend\n\ncalculate_total(100, discount: 10) #=> 97.2",
  },
  {
    id: 'ruby-meth-2',
    round: 5,
    roundTitle: 'Round 5 — Methods, Blocks, Procs & Lambdas',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a return statement in Ruby?',
    expectedKeypoints: [
      'Implicit Return: Ruby automatically returns the value of the LAST evaluated expression in the method',
      'Explicit Return: The `return` keyword can be used to exit early from a method',
      'Idiomatic Ruby style omits explicit `return` on the final line',
    ],
    modelAnswer:
      "In Ruby, every method always returns a value. Ruby features implicit returns: the value of the last evaluated expression in a method body is automatically returned. While you can use the explicit `return` keyword, idiomatic Ruby style avoids `return` at the end of methods and reserves it strictly for guard clauses or early exits.",
    codeSnippet:
      "# Idiomatic Ruby with implicit return and early guard clause\ndef find_discount(age)\n  return 0.5 if age < 12 # Early exit\n  return 0.3 if age >= 65\n  0.1 # Implicit return of last expression\nend",
  },
  {
    id: 'ruby-meth-3',
    round: 5,
    roundTitle: 'Round 5 — Methods, Blocks, Procs & Lambdas',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Can a method return multiple values?',
    expectedKeypoints: [
      'Yes, by comma-separating values in the return expression (`return x, y`)',
      'Under the hood, Ruby wraps the multiple values into a single `Array`',
      'Callers can unpack/destructure multiple returned values using parallel assignment (`a, b = get_coords`)',
    ],
    modelAnswer:
      "Yes, a Ruby method can return multiple values by separating expressions with commas. Under the hood, Ruby bundles the values into an `Array` and returns that array. The calling code can take advantage of parallel assignment (array destructuring) to assign the returned values to multiple variables simultaneously.",
    codeSnippet:
      "def get_user_coordinates\n  latitude = 37.7749\n  longitude = -122.4194\n  [latitude, longitude] # or: latitude, longitude\nend\n\nlat, lng = get_user_coordinates\nputs \"Lat: #{lat}, Lng: #{lng}\"",
  },
  {
    id: 'ruby-meth-4',
    round: 5,
    roundTitle: 'Round 5 — Methods, Blocks, Procs & Lambdas',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a block in Ruby?',
    expectedKeypoints: [
      'An anonymous chunk of code enclosed in `do...end` (multiline) or `{...}` (single line)',
      'Passed implicitly to any method call; executed using `yield`',
      'Not an object on its own; cannot be stored in a variable unless converted to a `Proc` (via `&block`)',
      'Has access to local variables in its defining lexical scope (closure behavior)',
    ],
    modelAnswer:
      "A block in Ruby is an anonymous chunk of code enclosed in either `do...end` (for multi-line blocks) or curly braces `{}` (for single-line blocks). Blocks can take parameters piped between vertical bars (`|param|`). Any Ruby method can receive an implicit block, which the method executes using the `yield` keyword. Unlike methods or objects, a block is not an object itself; it is a syntactic construct. However, it functions as a closure, maintaining access to variables in its surrounding lexical scope.",
    codeSnippet:
      "# Single-line block\n3.times { |i| puts \"Count #{i}\" }\n\n# Multi-line block\n[1, 2, 3].each do |num|\n  doubled = num * 2\n  puts doubled\nend",
  },
  {
    id: 'ruby-meth-5',
    round: 5,
    roundTitle: 'Round 5 — Methods, Blocks, Procs & Lambdas',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between a block and a method.',
    expectedKeypoints: [
      'Definition: Methods have names and are defined on classes with `def`; Blocks are anonymous and passed directly to method calls',
      'Object Status: Neither is a full first-class object, but methods can be extracted as `Method` objects; blocks cannot exist without a method invocation',
      'Standalone existence: Methods exist persistently on objects; blocks exist only during the method call they are attached to',
      'Parameter binding: Blocks capture lexical enclosing scope variables (closures); methods have their own isolated local variable scope',
    ],
    modelAnswer:
      "The differences between blocks and methods in Ruby are:\n1. Naming & Definition:\n   - Methods have names, are defined with `def...end`, and belong to a class or module.\n   - Blocks are anonymous chunks of code passed alongside a method call.\n2. Scope & Closures:\n   - Blocks are closures: they capture and can read/write local variables from the scope in which they were defined.\n   - Methods create an entirely isolated local scope; local variables outside the method are inaccessible.\n3. Calling mechanism:\n   - Methods are called using dot notation (`object.method_name`).\n   - Blocks are invoked from inside a method using the `yield` keyword or by calling an explicit block argument (`&block.call`).",
  },
  {
    id: 'ruby-meth-6',
    round: 5,
    roundTitle: 'Round 5 — Methods, Blocks, Procs & Lambdas',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is yield?',
    expectedKeypoints: [
      'Keyword that transfers execution from inside a method to the attached block',
      'Can pass arguments to the block (`yield(arg1, arg2)`) and receives the block\'s return value',
      'Raises `LocalJumpError: no block given` if called when no block was provided',
      'Safeguarded using `block_given?` predicate method',
    ],
    modelAnswer:
      "In Ruby, `yield` is a keyword inside a method that pauses the method's execution, transfers control to the attached block, and resumes execution once the block finishes. You can pass arguments from the method into the block (`yield(value)`), and `yield` evaluates to the return value of the block. If `yield` is called inside a method but the caller did not supply a block, Ruby raises a `LocalJumpError`. To prevent this error, methods verify if a block was provided using `if block_given?`.",
    codeSnippet:
      "def benchmark_task\n  start_time = Time.now\n  yield if block_given? # Transfers control to the block\n  puts \"Elapsed: #{Time.now - start_time}s\"\nend\n\nbenchmark_task do\n  sleep(0.5)\n  puts 'Completed heavy computation'\nend",
  },
  {
    id: 'ruby-meth-7',
    round: 5,
    roundTitle: 'Round 5 — Methods, Blocks, Procs & Lambdas',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a Proc?',
    expectedKeypoints: [
      'A `Proc` (short for procedure) is an encapsulation of a block as a first-class object',
      'Instance of the `Proc` class, created using `Proc.new { ... }` or `proc { ... }`',
      'Can be stored in variables, passed as arguments to methods, and called with `.call`',
      'Forgiving arity (ignores extra or missing arguments)',
      'Returns from the enclosing method when `return` is executed inside it',
    ],
    modelAnswer:
      "A `Proc` (short for procedure) is a block of code bound to a set of local variables and instantiated as a first-class Ruby object (an instance of `Proc`). Because regular blocks are not objects and cannot be stored or passed around, `Proc` bridges this gap. You create a Proc with `Proc.new { |x| ... }` and invoke it using `my_proc.call(arg)` (or `my_proc[arg]`). Procs are lenient with arguments (lenient arity) and when an explicit `return` is executed within a Proc, it returns from the enclosing method that called it.",
    codeSnippet:
      "square = Proc.new { |n| n * n }\nputs square.call(5) #=> 25\nputs square[6]      #=> 36\n\n# Passed as block with '&'\n[1, 2, 3].map(&square) #=> [1, 4, 9]",
  },
  {
    id: 'ruby-meth-8',
    round: 5,
    roundTitle: 'Round 5 — Methods, Blocks, Procs & Lambdas',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a Lambda?',
    expectedKeypoints: [
      'A special kind of `Proc` object created using `lambda { ... }` or the stabby syntax `->(args) { ... }`',
      'Strict arity: Raises `ArgumentError` if called with the wrong number of arguments',
      'Return behavior: An explicit `return` inside a lambda returns only from the lambda itself, not the enclosing method',
      'Behaves much closer to an anonymous method',
    ],
    modelAnswer:
      "A Lambda is a special variant of a `Proc` object in Ruby that behaves almost identically to an anonymous method. Lambdas are created using the `lambda { |x| ... }` keyword or the modern stabby lambda syntax `->(x) { ... }`. Lambdas differ from regular Procs in two major ways: they enforce strict arity (checking the exact number of passed arguments) and their `return` statements return control locally to the calling scope rather than prematurely terminating the surrounding method.",
    codeSnippet:
      "double = ->(n) { n * 2 } # Stabby lambda\nputs double.call(4)       #=> 8\n\n# double.call() raises ArgumentError: wrong number of arguments (given 0, expected 1)",
  },
  {
    id: 'ruby-meth-9',
    round: 5,
    roundTitle: 'Round 5 — Methods, Blocks, Procs & Lambdas',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'Difference between Proc and Lambda.',
    expectedKeypoints: [
      'Arity Checking: Procs are lenient (missing args become `nil`, extra args are discarded); Lambdas strictly enforce argument count and raise `ArgumentError`',
      'Return Semantics: In a Proc, `return` exits from the enclosing method; in a Lambda, `return` exits only from the lambda body and allows the enclosing method to continue',
      'Identification: `lambda.lambda?` returns `true`, while `proc.lambda?` returns `false` (both are instances of `Proc` class)',
    ],
    modelAnswer:
      "While both are instances of the `Proc` class, there are two crucial operational differences between Procs and Lambdas:\n\n1. Argument Checking (Arity):\n   - Procs are lenient: If you define a Proc with two arguments and call it with one, the second argument defaults to `nil`. Extra arguments are silently ignored.\n   - Lambdas are strict: If you call a lambda with the wrong number of arguments, it immediately raises an `ArgumentError`.\n\n2. Return Behavior:\n   - In a Proc, an explicit `return` jumps out of the entire method in which the Proc was invoked.\n   - In a Lambda, an explicit `return` merely exits the lambda itself, and execution of the surrounding method continues uninterrupted.",
    codeSnippet:
      "def test_proc\n  p = Proc.new { return 'Returned from Proc' }\n  p.call\n  'This line is NEVER reached'\nend\n\ndef test_lambda\n  l = -> { return 'Returned from Lambda' }\n  l.call\n  'This line IS reached!'\nend\n\nputs test_proc   #=> 'Returned from Proc'\nputs test_lambda #=> 'This line IS reached!'",
  },
  {
    id: 'ruby-meth-10',
    round: 5,
    roundTitle: 'Round 5 — Methods, Blocks, Procs & Lambdas',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'Difference between block, Proc, and Lambda.',
    expectedKeypoints: [
      'Block: Syntactic construct (`do..end`), not an object, cannot be saved to a variable, passed implicitly to a method, called via `yield`',
      'Proc: First-class object (`Proc.new`), can be stored in a variable, lenient argument checking, `return` exits enclosing method',
      'Lambda: First-class `Proc` object (`->()`), can be stored in a variable, strict argument checking, `return` exits only itself',
    ],
    modelAnswer:
      "Summary comparison of Block, Proc, and Lambda in Ruby:\n\n1. Block:\n   - Not an object (syntax construct).\n   - Passed to a method at call time (`[1, 2].each { |x| ... }`).\n   - Cannot be saved in a variable or passed as an argument independently.\n   - Invoked via `yield`.\n\n2. Proc (`Proc.new`):\n   - Is an object (instance of `Proc`).\n   - Can be assigned to variables, stored in data structures, and passed around.\n   - Lenient with argument count.\n   - `return` exits the enclosing calling method.\n\n3. Lambda (`->()`):\n   - Is also an instance of `Proc`, but `lambda?` returns true.\n   - Can be stored and passed around like any object.\n   - Strict with argument count (raises `ArgumentError`).\n   - `return` exits only the lambda itself (behaves like an anonymous method).",
  },

  // ==========================================
  // ROUND 6: OOPs in Ruby
  // ==========================================
  {
    id: 'ruby-oop-1',
    round: 6,
    roundTitle: 'Round 6 — OOPs: Classes, Objects & Access Control',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a class in Ruby?',
    expectedKeypoints: [
      'A blueprint for creating objects, defining state (instance variables) and behavior (methods)',
      'Defined with the `class` keyword and closed with `end`',
      'Classes in Ruby are open and mutable (can be reopened and augmented anytime)',
      'Every class is itself an instance of the `Class` class',
    ],
    modelAnswer:
      "In Ruby, a class is a blueprint from which individual objects (instances) are created. It defines the instance variables (state) and methods (behavior) that its instances possess. A class is defined using the `class ClassName` syntax, where the class name must start with a capital letter (being a constant). Classes in Ruby are 'open classes'—meaning you can reopen any existing class (even standard library classes like `String` or `Array`) at any time and add new methods. Moreover, classes themselves are first-class objects (instances of `Class`).",
    codeSnippet:
      "class Car\n  def drive\n    puts 'Vroom!'\n  end\nend\n\nmy_car = Car.new\nmy_car.drive #=> 'Vroom!'",
  },
  {
    id: 'ruby-oop-2',
    round: 6,
    roundTitle: 'Round 6 — OOPs: Classes, Objects & Access Control',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is an object?',
    expectedKeypoints: [
      'A runtime instance of a class encapsulating state and behavior',
      'Created by calling the `.new` class method (`Car.new`)',
      'Has a unique `object_id`, instance variables, and responds to instance methods',
      'Everything in Ruby is an object inheriting from `Object` / `BasicObject`',
    ],
    modelAnswer:
      "An object in Ruby is an instance of a class that encapsulates both state (stored in instance variables like `@name`) and behavior (methods). You instantiate an object by calling the `.new` class method on a class (e.g., `user = User.new('Alice')`). Every object in Ruby has a unique memory identifier accessible via `.object_id`. When you invoke a method on an object, Ruby looks up the method in the object's class and ancestor hierarchy.",
    codeSnippet:
      "greeting = 'Hello'\nputs greeting.class     #=> String\nputs greeting.object_id #=> (Unique integer ID)\nputs greeting.length    #=> 5",
  },
  {
    id: 'ruby-oop-3',
    round: 6,
    roundTitle: 'Round 6 — OOPs: Classes, Objects & Access Control',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is initialize method?',
    expectedKeypoints: [
      'The constructor method in Ruby called automatically when `.new` is invoked',
      'Private by default; initializes object state and assigns instance variables',
      'Accepts arguments passed to `.new`',
    ],
    modelAnswer:
      "The `initialize` method is the constructor method in Ruby. Whenever you instantiate a new object by calling `MyClass.new(arg1, arg2)`, Ruby allocates memory for the new object and immediately calls `initialize(arg1, arg2)` on that instance. It is typically used to set up initial state and assign incoming arguments to instance variables (prefixed with `@`). By default, the `initialize` method is always marked private.",
    codeSnippet:
      "class BankAccount\n  def initialize(owner, balance = 0)\n    @owner = owner\n    @balance = balance\n  end\nend\n\naccount = BankAccount.new('Sarah', 500)",
  },
  {
    id: 'ruby-oop-4',
    round: 6,
    roundTitle: 'Round 6 — OOPs: Classes, Objects & Access Control',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are getter and setter methods?',
    expectedKeypoints: [
      'Getter method: Reads and returns an instance variable from outside the object',
      'Setter method: Updates an instance variable from outside the object; named with an `=` suffix (`def name=(value)`)',
      'Enforces encapsulation by protecting instance variables from direct external modification',
    ],
    modelAnswer:
      "In Ruby, instance variables (`@variable`) are strictly private to the object and cannot be accessed directly from the outside. To expose them, you define getter and setter methods:\n- Getter method: A method whose name matches the attribute, returning `@attribute`.\n- Setter method: A method whose name ends with an equals sign (`attribute=(value)`), updating `@attribute`.\nWhen calling a setter, Ruby allows the elegant syntactic sugar `user.name = 'Bob'` instead of `user.name=('Bob')`.",
    codeSnippet:
      "class Person\n  def initialize(name)\n    @name = name\n  end\n\n  # Getter\n  def name\n    @name\n  end\n\n  # Setter\n  def name=(new_name)\n    @name = new_name\n  end\nend\n\np = Person.new('Bob')\nputs p.name       # Calls getter\np.name = 'Robert' # Calls setter",
  },
  {
    id: 'ruby-oop-5',
    round: 6,
    roundTitle: 'Round 6 — OOPs: Classes, Objects & Access Control',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are attr_reader, attr_writer, and attr_accessor?',
    expectedKeypoints: [
      '`attr_reader`: Automatically metaprograms reader (getter) methods for specified attributes',
      '`attr_writer`: Automatically metaprograms writer (setter) methods for specified attributes',
      '`attr_accessor`: Automatically metaprograms BOTH getter and setter methods for specified attributes',
      'Eliminates boilerplate getter/setter code while maintaining encapsulation',
    ],
    modelAnswer:
      "Writing manual getter and setter methods creates redundant boilerplate. Ruby provides three built-in module methods that automatically metaprogram getters and setters at class definition time:\n- `attr_reader :attr`: Generates a read-only getter method (`def attr; @attr; end`).\n- `attr_writer :attr`: Generates a write-only setter method (`def attr=(val); @attr = val; end`).\n- `attr_accessor :attr`: Generates BOTH getter and setter methods simultaneously for read/write access.",
    codeSnippet:
      "class Book\n  attr_reader :isbn       # Read-only\n  attr_accessor :title    # Read & Write\n\n  def initialize(isbn, title)\n    @isbn = isbn\n    @title = title\n  end\nend\n\nbook = Book.new('978-0134', 'The Ruby Way')\nputs book.title     # Getter\nbook.title = 'Clean Ruby' # Setter",
  },
  {
    id: 'ruby-oop-6',
    round: 6,
    roundTitle: 'Round 6 — OOPs: Classes, Objects & Access Control',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are public, private, and protected methods in Ruby?',
    expectedKeypoints: [
      '`public`: Accessible by anyone from anywhere; the default visibility for all methods (except `initialize`)',
      '`private`: Can only be called implicitly without an explicit receiver (`self.private_method` was illegal prior to Ruby 2.7, allowed as `self.` in modern Ruby, but never `other.private_method`)',
      '`protected`: Can be called on an explicit receiver, but ONLY if that receiver is of the same class or a descendant class',
    ],
    modelAnswer:
      "Ruby provides three levels of method visibility:\n\n1. `public`:\n   - Methods can be called by any caller on any instance of the object. All methods (except `initialize`) are public by default.\n\n2. `private`:\n   - Can only be called from inside the defining class or its subclasses.\n   - Crucially, private methods cannot be called with an explicit external receiver (`object.private_method` raises `NoMethodError`). Prior to Ruby 2.7, even `self.private_method` was disallowed; Ruby 2.7+ permits `self.` for private calls, but never an explicit external object.\n\n3. `protected`:\n   - Can be called by instances of the defining class and its subclasses, AND can be invoked with an explicit receiver (`other.protected_method`), provided `other` is an instance of the same class or a subclass. Useful for comparing internal state between two instances of the same class.",
    codeSnippet:
      "class Account\n  def initialize(balance)\n    @balance = balance\n  end\n\n  def richer_than?(other)\n    balance > other.balance # other.balance works because it is protected\n  end\n\n  protected\n  def balance\n    @balance\n  end\n\n  private\n  def log_audit\n    puts 'Audit logged'\n  end\nend",
  },

  // ==========================================
  // ROUND 7: Modules, Mixins & Inheritance
  // ==========================================
  {
    id: 'ruby-mod-1',
    round: 7,
    roundTitle: 'Round 7 — OOPs: Modules, Mixins & Inheritance',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is inheritance in Ruby?',
    expectedKeypoints: [
      'Mechanism where a subclass inherits methods and behaviors from a superclass',
      'Specified using the `<` syntax (`class Dog < Animal`)',
      'Single inheritance model: a Ruby class can only inherit directly from one superclass',
      'Root of the inheritance tree is `Object` / `BasicObject`',
    ],
    modelAnswer:
      "Inheritance is an object-oriented mechanism where a child class (subclass) inherits attributes and methods from a parent class (superclass). In Ruby, inheritance is declared using the `<` symbol (e.g. `class Dog < Animal`). When a method is called on a child instance, Ruby looks for the method in the child class; if not found, it traverses up the ancestor chain to the parent class, continuing up to `Object` and `BasicObject`.",
    codeSnippet:
      "class Animal\n  def breathe\n    'Inhale, exhale'\n  end\nend\n\nclass Dog < Animal\n  def bark\n    'Woof!'\n  end\nend\n\nDog.new.breathe #=> 'Inhale, exhale' (inherited from Animal)",
  },
  {
    id: 'ruby-mod-2',
    round: 7,
    roundTitle: 'Round 7 — OOPs: Modules, Mixins & Inheritance',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Does Ruby support multiple inheritance?',
    expectedKeypoints: [
      'No, Ruby does NOT support multiple class inheritance (avoids the diamond problem)',
      'A class can inherit directly from only one superclass (`class A < B`)',
      'Ruby solves multiple inheritance needs through Modules and Mixins (`include`, `prepend`, `extend`)',
    ],
    modelAnswer:
      "No, Ruby does not support multiple class inheritance. A class can only inherit from a single superclass (`class SubClass < SuperClass`), which prevents the classic 'Diamond Problem' found in languages like C++. However, Ruby achieves the benefits of multiple inheritance cleanly through Modules and the Mixin pattern. A class can mix in as many modules as needed using `include`, `prepend`, or `extend`, allowing shared, reusable behavior across unrelated class hierarchies.",
  },
  {
    id: 'ruby-mod-3',
    round: 7,
    roundTitle: 'Round 7 — OOPs: Modules, Mixins & Inheritance',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a module in Ruby?',
    expectedKeypoints: [
      'A collection of methods, constants, and module variables defined with the `module` keyword',
      'Cannot be instantiated with `.new` and cannot have subclasses',
      'Serves two primary roles: Namespacing (preventing name collisions) and Mixins (sharing behavior)',
    ],
    modelAnswer:
      "A module in Ruby is a collection of methods, constants, and configuration defined using the `module` keyword. Unlike classes, modules cannot be instantiated (calling `MyModule.new` raises a `NoMethodError`) and cannot inherit from other modules or classes. Modules serve two primary purposes in Ruby:\n1. Namespacing: Grouping related classes and constants under a shared namespace (e.g., `Stripe::Customer`, `ActiveRecord::Base`) to avoid naming collisions.\n2. Mixins: Packaging reusable sets of methods that can be injected into multiple classes.",
    codeSnippet:
      "module PaymentProcessor\n  TAX_RATE = 0.05\n\n  class Transaction\n    # PaymentProcessor::Transaction\n  end\nend",
  },
  {
    id: 'ruby-mod-4',
    round: 7,
    roundTitle: 'Round 7 — OOPs: Modules, Mixins & Inheritance',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between a class and a module.',
    expectedKeypoints: [
      'Instantiation: A class can be instantiated with `.new`; a module cannot be instantiated',
      'Inheritance: A class can inherit from a superclass using `<`; a module cannot inherit from another module or class',
      'Hierarchy: `Class` is actually a subclass of `Module` in Ruby\'s object model (`Class < Module`)',
      'Intended Purpose: Classes model stateful domain entities; Modules model reusable capabilities (mixins) or namespaces',
    ],
    modelAnswer:
      "The key differences between classes and modules in Ruby are:\n\n1. Instantiation:\n   - Classes can create objects using `.new` (e.g., `User.new`).\n   - Modules cannot be instantiated (`MyModule.new` fails).\n\n2. Inheritance:\n   - Classes support single inheritance using `<` (`class Admin < User`).\n   - Modules cannot inherit from other modules or classes.\n\n3. Ruby Object Hierarchy:\n   - In Ruby's internal design, `Class` is actually a direct subclass of `Module` (`Class.superclass == Module`). A class is essentially a module with the ability to be instantiated and inherit.\n\n4. Role:\n   - Use a Class when you need an entity with independent instances, state, and lifecycle.\n   - Use a Module when you want to group related methods as a mixin or organize code into namespaces.",
  },
  {
    id: 'ruby-mod-5',
    round: 7,
    roundTitle: 'Round 7 — OOPs: Modules, Mixins & Inheritance',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is mixin in Ruby?',
    expectedKeypoints: [
      'Pattern of including a module into a class to augment it with module methods',
      'Allows classes to share behaviors without code duplication and without rigid inheritance trees',
      'Examples: `Enumerable` (provides map, select, reduce once `each` is implemented), `Comparable`',
    ],
    modelAnswer:
      "A mixin in Ruby is a design pattern where a module's methods are mixed into a class, making those methods available to the class's instances. Mixins provide the flexibility of multiple inheritance without its ambiguity. A classic example is Ruby's built-in `Enumerable` module: if any custom class defines an `each` method and mixes in `Enumerable` (`include Enumerable`), that class instantly gains dozens of powerful methods like `map`, `select`, `reject`, `reduce`, `find`, and `all?` for free.",
    codeSnippet:
      "module Loggable\n  def log(msg)\n    puts \"[#{Time.now}] #{msg}\"\n  end\nend\n\nclass Order\n  include Loggable\nend\n\nOrder.new.log('Order created') # Loggable mixed in!",
  },
  {
    id: 'ruby-mod-6',
    round: 7,
    roundTitle: 'Round 7 — OOPs: Modules, Mixins & Inheritance',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between include and extend.',
    expectedKeypoints: [
      '`include`: Injects module methods as INSTANCE methods of the class; sits in the method lookup chain right above the class',
      '`extend`: Injects module methods as CLASS methods (singleton methods on the class object); callable as `MyClass.method`',
      '`prepend`: Injects module methods BEFORE the class itself in lookup chain, enabling clean method wrapping',
    ],
    modelAnswer:
      "The difference between `include` and `extend` in Ruby is whether module methods become instance methods or class methods:\n\n1. `include ModuleName`:\n   - Adds the module's methods as INSTANCE methods.\n   - Instances of the class can call these methods (`instance.method_name`).\n   - In the method lookup chain (`ancestors`), the module is placed immediately after the class.\n\n2. `extend ModuleName`:\n   - Adds the module's methods as CLASS methods (singleton methods on the class).\n   - The methods are called directly on the class itself (`ClassName.method_name`).\n\n(Ruby also provides `prepend`, which places the module BEFORE the class in the ancestor chain, useful for intercepting and decorating class methods).",
    codeSnippet:
      "module Greetings\n  def say_hi\n    'Hello!'\n  end\nend\n\nclass User\n  include Greetings # say_hi becomes an INSTANCE method\nend\nUser.new.say_hi #=> 'Hello!'\n\nclass Admin\n  extend Greetings  # say_hi becomes a CLASS method\nend\nAdmin.say_hi     #=> 'Hello!'",
  },
  {
    id: 'ruby-mod-7',
    round: 7,
    roundTitle: 'Round 7 — OOPs: Modules, Mixins & Inheritance',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is method overriding in Ruby?',
    expectedKeypoints: [
      'Redefining a method in a subclass that was already defined in its superclass or an included module',
      'The subclass version takes precedence during method dispatch',
      'Allows specialized behavior for child classes while maintaining a polymorphic interface',
    ],
    modelAnswer:
      "Method overriding occurs when a child class defines a method with the identical name as a method in its parent class (or an included module). When invoked on an instance of the child class, Ruby finds the child class's definition first in the ancestor chain and executes it, effectively overriding the parent class's implementation. This allows subclasses to specialize or alter inherited behavior.",
    codeSnippet:
      "class Speaker\n  def speak\n    'Hello'\n  end\nend\n\nclass FrenchSpeaker < Speaker\n  def speak\n    'Bonjour' # Overrides Speaker#speak\n  end\nend\n\nFrenchSpeaker.new.speak #=> 'Bonjour'",
  },
  {
    id: 'ruby-mod-8',
    round: 7,
    roundTitle: 'Round 7 — OOPs: Modules, Mixins & Inheritance',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is super keyword?',
    expectedKeypoints: [
      'Invokes the method of the same name in the superclass / ancestor lookup chain',
      'Called as bare `super`: passes all arguments received by the current method automatically',
      'Called as `super(arg1, arg2)`: passes specified arguments explicitly',
      'Called as `super()`: passes zero arguments, even if the current method received arguments',
    ],
    modelAnswer:
      "The `super` keyword in Ruby calls the method with the same name in the superclass or next ancestor in the method lookup chain. It is frequently used in subclasses to extend parent behavior rather than completely replacing it.\n\nCrucial argument passing nuances:\n- Bare `super`: Automatically forwards all arguments received by the current method to the parent method.\n- `super(a, b)`: Forwards only the specified arguments `a` and `b`.\n- `super()`: Forwards zero arguments to the parent method (essential if the parent method takes no arguments while the child method does).",
    codeSnippet:
      "class Employee\n  def initialize(name)\n    @name = name\n  end\nend\n\nclass Manager < Employee\n  def initialize(name, department)\n    super(name) # Calls Employee#initialize with name\n    @department = department\n  end\nend",
  },

  // ==========================================
  // ROUND 8: Control Statements & Loops
  // ==========================================
  {
    id: 'ruby-ctrl-1',
    round: 8,
    roundTitle: 'Round 8 — Control Flow, Conditionals & Loops',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are if, elsif, and else statements?',
    expectedKeypoints: [
      'Standard conditional branching constructs in Ruby',
      'Notice the spelling `elsif` (not `else if` or `elif`)',
      'Conditionals in Ruby are expressions: they return the value of the executed branch',
      'Supports modifier syntax for single expressions (`puts "hi" if condition`)',
    ],
    modelAnswer:
      "The `if`, `elsif`, and `else` statements provide conditional branching in Ruby. Note the specific spelling `elsif` (without an 'e'). Because statements in Ruby are expressions, an `if` block evaluates to the value of the executed branch and can be assigned directly to a variable. Ruby also supports the post-condition modifier syntax (`action if condition`) for concise, readable one-liners.",
    codeSnippet:
      "score = 85\ngrade = if score >= 90\n          'A'\n        elsif score >= 80\n          'B'\n        else\n          'C'\n        end\n# grade is 'B'\n\nputs 'Passed!' if score >= 50 # Modifier syntax",
  },
  {
    id: 'ruby-ctrl-2',
    round: 8,
    roundTitle: 'Round 8 — Control Flow, Conditionals & Loops',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is unless statement?',
    expectedKeypoints: [
      'Opposite of `if`: executes the block only if the conditional expression evaluates to false or nil',
      'Equivalent to `if !condition` or `if not condition`',
      'Should never be combined with `else` (anti-pattern that hurts readability)',
      'Commonly used as a trailing guard clause (`return unless valid?`)',
    ],
    modelAnswer:
      "The `unless` statement is the syntactic inverse of `if` in Ruby. It executes code only if the condition evaluates to falsy (`false` or `nil`). It is equivalent to `if !condition`, but reads like natural English. It is heavily used in Ruby as a trailing guard clause (e.g., `return unless user.authenticated?`). Best practice advises against using `unless` with `else` because double-negative logic confuses readers.",
    codeSnippet:
      "user_active = false\n\nunless user_active\n  puts 'Account is suspended'\nend\n\n# As a guard clause modifier\nreturn unless file_exists?",
  },
  {
    id: 'ruby-ctrl-3',
    round: 8,
    roundTitle: 'Round 8 — Control Flow, Conditionals & Loops',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is ternary operator?',
    expectedKeypoints: [
      'Short-form conditional expression taking three operands: `condition ? true_val : false_val`',
      'Returns a value based on whether the condition evaluates to truthy or falsy',
      'Useful for simple inline assignments',
    ],
    modelAnswer:
      "The ternary operator is an inline conditional construct that takes three operands formatted as `condition ? value_if_true : value_if_false`. It evaluates the condition; if truthy, it returns the first expression, otherwise it returns the second expression. It is intended for concise, simple assignments where a full `if/else` block would be unnecessarily verbose.",
    codeSnippet:
      "age = 20\nstatus = age >= 18 ? 'Adult' : 'Minor'\nputs status #=> 'Adult'",
  },
  {
    id: 'ruby-ctrl-4',
    round: 8,
    roundTitle: 'Round 8 — Control Flow, Conditionals & Loops',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is case statement?',
    expectedKeypoints: [
      'Multi-branch control flow construct using `case...when...else...end`',
      'Evaluates conditions using the triple-equals `===` (case equality operator)',
      'Supports matching against classes, regexes, ranges, sets, and exact values',
      'Returns the value of the matched branch',
    ],
    modelAnswer:
      "A `case` statement in Ruby provides pattern and branch matching using `case [target] when [condition] ... else ... end`. Crucially, under the hood Ruby uses the case equality operator `===` (triple-equals) to evaluate matches. Because `===` is implemented differently by various classes, `case` statements can seamlessly match:\n- Ranges: `when 1..10` (`(1..10) === val` checks inclusion)\n- Classes: `when Integer` (`Integer === val` checks `is_a?`)\n- Regular Expressions: `when /^error/` (`regex === val` checks pattern match)\n- Exact values: `when 'active'`",
    codeSnippet:
      "def classify(item)\n  case item\n  when 0..9 then 'Single digit'\n  when Integer then 'Large integer'\n  when String then \"String of length #{item.length}\"\n  when Array then \"Array of #{item.size} items\"\n  else 'Unknown type'\n  end\nend",
  },
  {
    id: 'ruby-ctrl-5',
    round: 8,
    roundTitle: 'Round 8 — Control Flow, Conditionals & Loops',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What loops are supported in Ruby?',
    expectedKeypoints: [
      '`while` loop: Runs while condition is true',
      '`until` loop: Runs until condition becomes true (while false)',
      '`for` loop: Syntactic wrapper around `.each` (`for i in 1..5`)',
      '`loop` method: Infinite loop broken with `break`',
      'Iterators (Idiomatic Ruby): `.each`, `.times`, `.upto`, `.downto`, `.step`',
    ],
    modelAnswer:
      "Ruby supports both traditional control loops and object-oriented iterators:\n1. Loops:\n   - `while condition ... end`: Executes as long as the condition is truthy.\n   - `until condition ... end`: Executes as long as the condition is falsy.\n   - `for x in collection ... end`: Built-in loop (rarely used, merely wraps `.each`).\n   - `loop do ... end`: Infinite loop method requiring an explicit `break`.\n2. Iterators (Idiomatic Ruby):\n   - `5.times { |i| ... }`\n   - `1.upto(5) { |i| ... }`\n   - `collection.each { |item| ... }`",
  },
  {
    id: 'ruby-ctrl-6',
    round: 8,
    roundTitle: 'Round 8 — Control Flow, Conditionals & Loops',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Difference between while and until loop.',
    expectedKeypoints: [
      '`while`: Continues looping as long as the test condition is TRUE',
      '`until`: Continues looping as long as the test condition is FALSE (stops when it becomes true)',
      'Both can be used in block form or as trailing modifiers (`x += 1 while x < 10`)',
    ],
    modelAnswer:
      "The difference between `while` and `until` in Ruby is their stopping criterion:\n- `while`: Executes its block while the condition evaluates to `true`. It terminates as soon as the condition evaluates to `false` or `nil`.\n- `until`: Executes its block while the condition evaluates to `false`. It terminates as soon as the condition evaluates to `true`.\n`until condition` is functionally identical to `while !condition`, providing clean natural English syntax.",
    codeSnippet:
      "count = 0\nwhile count < 3\n  count += 1\nend\n\n# until equivalent\ncount = 0\nuntil count == 3\n  count += 1\nend",
  },
  {
    id: 'ruby-ctrl-7',
    round: 8,
    roundTitle: 'Round 8 — Control Flow, Conditionals & Loops',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are break, next, and redo?',
    expectedKeypoints: [
      '`break`: Terminates the loop immediately and exits to the code following the loop',
      '`next`: Skips the remainder of the current iteration and jumps to the next iteration (like `continue` in C/Java/Python)',
      '`redo`: Restarts the current iteration from the beginning WITHOUT re-evaluating the loop condition or advancing the iterator',
    ],
    modelAnswer:
      "Ruby provides three keywords to alter loop execution flow:\n1. `break`:\n   - Terminates the loop immediately, jumping control to the line after the loop.\n2. `next`:\n   - Jumps to the NEXT iteration of the loop, skipping any remaining code in the current iteration. (Equivalent to `continue` in other languages).\n3. `redo`:\n   - Re-executes the CURRENT iteration from the start without checking the loop condition or advancing to the next collection element. Often used in retry logic for failed network attempts.",
    codeSnippet:
      "# 'next' skips even numbers\n[1, 2, 3, 4, 5].each do |n|\n  next if n.even?\n  puts n # Prints 1, 3, 5\nend\n\n# 'break' stops early\n[1, 2, 3, 4, 5].each do |n|\n  break if n == 3\n  puts n # Prints 1, 2\nend",
  },

  // ==========================================
  // ROUND 9: Exception Handling
  // ==========================================
  {
    id: 'ruby-err-1',
    round: 9,
    roundTitle: 'Round 9 — Exception Handling & Error Management',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is an exception in Ruby?',
    expectedKeypoints: [
      'An exceptional runtime error or unexpected condition represented as an object',
      'All exceptions inherit from the `Exception` root class',
      'Application errors should inherit from `StandardError` (not bare `Exception`)',
      'Common exceptions: `NoMethodError`, `ArgumentError`, `TypeError`, `ZeroDivisionError`, `RuntimeError`',
    ],
    modelAnswer:
      "An exception in Ruby is an object representing an error or unexpected runtime condition that disrupts normal program execution. All exception classes in Ruby inherit from the root `Exception` class. However, standard application errors and runtime mistakes inherit from `StandardError` (a subclass of `Exception`). When an exception is raised, execution halts and Ruby unwinds the call stack searching for an enclosing `rescue` block to handle it.",
  },
  {
    id: 'ruby-err-2',
    round: 9,
    roundTitle: 'Round 9 — Exception Handling & Error Management',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'How do you handle exceptions in Ruby?',
    expectedKeypoints: [
      'Using `begin...rescue...ensure...end` blocks',
      'Rescuing specific error classes (`rescue ZeroDivisionError => e`)',
      'Default `rescue` without arguments catches `StandardError`',
      '`e.message` and `e.backtrace` for debugging',
    ],
    modelAnswer:
      "Exceptions in Ruby are handled using `begin...rescue...end` blocks. You can capture the exception object into a variable using `=> error`. Best practice is to always rescue specific error types rather than catching all exceptions, ensuring critical system signals like `SignalException` and `NoMemoryError` are not swallowed.",
    codeSnippet:
      "begin\n  result = 10 / 0\nrescue ZeroDivisionError => e\n  puts \"Error caught: #{e.message}\"\n  result = 0\nend",
  },
  {
    id: 'ruby-err-3',
    round: 9,
    roundTitle: 'Round 9 — Exception Handling & Error Management',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are begin, rescue, ensure, and retry?',
    expectedKeypoints: [
      '`begin`: Marks the start of a code block that might raise an exception',
      '`rescue`: Catches and handles exceptions if raised',
      '`ensure`: Guaranteed to run regardless of whether an exception occurred (useful for closing files, sockets, DB connections)',
      '`else`: Runs only if NO exceptions were raised in the `begin` block',
      '`retry`: Jumps back to the `begin` statement to re-execute the block from the start (useful with counter guards)',
    ],
    modelAnswer:
      "Ruby's full exception handling suite consists of:\n- `begin`: Demarcates the protected code block.\n- `rescue [Class] => e`: Intercepts and recovers from matching exceptions.\n- `else`: Executes only if the `begin` block completed without raising any exceptions.\n- `ensure`: Guaranteed to always execute, whether an exception occurred, was rescued, or went unhandled. Ideal for cleanup like closing files or releasing database connections.\n- `retry`: Reruns the `begin` block from the beginning. It must be guarded with a counter to prevent infinite retry loops.",
    codeSnippet:
      "attempts = 0\nbegin\n  attempts += 1\n  fetch_remote_data\nrescue NetworkError => e\n  if attempts < 3\n    sleep(1)\n    retry # Re-executes from 'begin'\n  end\nensure\n  close_connection # Always runs\nend",
  },
  {
    id: 'ruby-err-4',
    round: 9,
    roundTitle: 'Round 9 — Exception Handling & Error Management',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is raise keyword?',
    expectedKeypoints: [
      'Keyword used to raise or throw an exception in Ruby',
      '`raise "message"` creates and raises a `RuntimeError`',
      '`raise CustomError, "message"` raises a specific exception class',
      'Re-raises the current exception if invoked with no arguments inside a `rescue` block',
    ],
    modelAnswer:
      "The `raise` keyword in Ruby is used to trigger an exception. You can invoke it in three primary ways:\n1. `raise 'Something went wrong'`: Raises a `RuntimeError` with the provided string message.\n2. `raise ArgumentError, 'Invalid ID'`: Raises an instance of a specific exception class with a custom message.\n3. Bare `raise`: When used inside a `rescue` block without arguments, it re-raises the currently active exception up the call stack.",
    codeSnippet:
      "def withdraw(amount)\n  raise ArgumentError, 'Amount must be positive' if amount <= 0\n  raise 'Insufficient funds' if amount > @balance\n  @balance -= amount\nend",
  },
  {
    id: 'ruby-err-5',
    round: 9,
    roundTitle: 'Round 9 — Exception Handling & Error Management',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between raise and fail.',
    expectedKeypoints: [
      '`raise` and `fail` are exact synonyms and aliases in the Ruby language',
      'Community convention (Jim Weirich / RuboCop): Use `fail` when signaling an unexpected bug or failure to catch; use `raise` when re-raising an already caught exception',
      'Both accept identical parameters and produce the same result',
    ],
    modelAnswer:
      "Technically, `raise` and `fail` are identical in Ruby; `fail` is an exact alias for `Kernel#raise` and behaves identically. However, a popular Ruby style convention (championed by Jim Weirich and recommended in the Ruby Style Guide) distinguishes their intentional semantics:\n- Use `fail` when initially signaling that something has gone wrong in your application logic.\n- Use `raise` when catching and re-raising an exception or re-throwing it after inspecting/logging.",
  },

  // ==========================================
  // ROUND 10: Advanced Ruby Concepts
  // ==========================================
  {
    id: 'ruby-adv-1',
    round: 10,
    roundTitle: 'Round 10 — Advanced Ruby & Metaprogramming',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is require?',
    expectedKeypoints: [
      'Method used to load external Ruby files, gems, or standard libraries',
      'Loads a file exactly ONCE throughout the lifetime of the Ruby process',
      'Keeps track of loaded files in `$LOADED_FEATURES` array',
      'Searches directories configured in `$LOAD_PATH`',
    ],
    modelAnswer:
      "`require` is a Kernel method used in Ruby to load libraries, gems, or external source files into the current execution environment. `require` tracks every loaded file in the `$LOADED_FEATURES` global array (`$\"`). If you call `require 'json'` multiple times, Ruby only reads and parses the file the first time and ignores subsequent calls, preventing circular dependency loops and duplicate definitions. Ruby also provides `require_relative` to load files relative to the current file's directory.",
    codeSnippet:
      "require 'json'            # Loads from $LOAD_PATH or installed gems\nrequire_relative 'user'   # Loads user.rb from the current directory",
  },
  {
    id: 'ruby-adv-2',
    round: 10,
    roundTitle: 'Round 10 — Advanced Ruby & Metaprogramming',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between require and load.',
    expectedKeypoints: [
      '`require`: Loads the specified file only ONCE; records loaded paths in `$LOADED_FEATURES`; does not require file extension `.rb`',
      '`load`: Re-reads and re-executes the file EVERY time it is invoked; requires explicit `.rb` extension',
      'Use case: `require` is standard for gems and application code; `load` is used in development environments for hot-reloading code without restarting the server',
    ],
    modelAnswer:
      "The primary differences between `require` and `load` in Ruby are:\n\n1. Execution Frequency:\n   - `require`: Loads the file once. Subsequent calls to `require` for the same file return `false` and do nothing.\n   - `load`: Re-reads and executes the file every single time it is called, even if it has already been loaded.\n\n2. File Extensions:\n   - `require` automatically searches for `.rb` and `.so` extensions (`require 'date'`).\n   - `load` requires the complete filename including `.rb` (`load 'config/routes.rb'`).\n\n3. Typical Use Cases:\n   - `require` is used for 99% of production code, libraries, and gems.\n   - `load` is used in development tools and servers to achieve auto-reloading / hot-reloading when source files are edited on disk without restarting the entire Ruby runtime.",
  },
  {
    id: 'ruby-adv-3',
    round: 10,
    roundTitle: 'Round 10 — Advanced Ruby & Metaprogramming',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'What is metaprogramming?',
    expectedKeypoints: [
      'The ability of a program to inspect, modify, generate, or define code dynamically at runtime',
      'Core methods: `send`, `define_method`, `method_missing`, `const_get`, `class_eval`, `instance_eval`',
      'Enables powerful Domain-Specific Languages (DSLs) like Rails ActiveRecord validations and RSpec tests',
      'Should be used thoughtfully to prevent code opacity and debugging difficulty',
    ],
    modelAnswer:
      "Metaprogramming in Ruby is the technique of writing code that writes, manipulates, or inspects code at runtime. Because Ruby classes are open and mutable, and methods are dynamic, Ruby is renowned for its metaprogramming capabilities. Common metaprogramming tools include:\n- `define_method`: Dynamically defines methods on classes at runtime.\n- `send`: Dynamically calls a method by name (symbol or string).\n- `method_missing`: Intercepts calls to undefined methods to provide dynamic handlers (e.g. `find_by_name`).\n- `class_eval` and `instance_eval`: Evaluates code within the context of a class or instance.\nMetaprogramming is what powers Ruby on Rails' declarative DSLs, such as `has_many :comments` and `validates :email, presence: true`.",
    codeSnippet:
      "class DynamicGreeter\n  ['english', 'spanish', 'french'].each do |lang|\n    define_method(\"greet_in_#{lang}\") do\n      \"Greeting in #{lang}!\"\n    end\n  end\nend\n\ng = DynamicGreeter.new\nputs g.greet_in_spanish #=> 'Greeting in spanish!'",
  },
  {
    id: 'ruby-adv-4',
    round: 10,
    roundTitle: 'Round 10 — Advanced Ruby & Metaprogramming',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'What is monkey patching?',
    expectedKeypoints: [
      'Dynamically modifying, overriding, or extending an existing class or module at runtime',
      'Made possible by Ruby\'s "Open Classes" architecture',
      'Common in libraries to add helper methods (e.g., ActiveSupport adding `2.days.ago` to Integer)',
      'Risks: Can cause naming collisions, subtle bugs, or break other libraries if existing methods are overwritten',
      'Refinements: Modern Ruby feature (`refine` and `using`) providing scoped monkey patching',
    ],
    modelAnswer:
      "Monkey patching is the practice of reopening an existing class or module at runtime to add, alter, or override its methods. Because classes in Ruby are open, you can reopen standard library classes like `String` or `Numeric` and add custom methods. While powerful (for example, Rails ActiveSupport uses monkey patching to enable `5.days.from_now` and `'hello'.blank?`), unrestricted monkey patching can cause dangerous side effects, unpredictable naming collisions, and hard-to-trace bugs across gems. Modern Ruby provides 'Refinements' to safely scope monkey patches to specific files or modules using `refine` and `using`.",
    codeSnippet:
      "# Monkey patching String class\nclass String\n  def shout\n    \"#{upcase}!!!\"\n  end\nend\n\nputs 'hello'.shout #=> 'HELLO!!!'",
  },
  {
    id: 'ruby-adv-5',
    round: 10,
    roundTitle: 'Round 10 — Advanced Ruby & Metaprogramming',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'What is garbage collection in Ruby?',
    expectedKeypoints: [
      'Automatic memory management system that reclaims memory occupied by unreachable objects',
      'MRI (CRuby) uses a Generational Mark-and-Sweep Garbage Collector (RGenGC introduced in Ruby 2.1)',
      'Distinguishes between Young (nursery) objects and Old objects (tenured after surviving GC passes)',
      'Minor GC runs frequently and quickly on young objects; Major GC marks the entire heap',
      'Compacting GC (Ruby 2.7+) defragments memory heap via `GC.compact`',
    ],
    modelAnswer:
      "Garbage collection (GC) in Ruby is the automatic memory management subsystem responsible for identifying and reclaiming heap memory occupied by objects that are no longer referenced by the running program. Standard CRuby (MRI) uses a Generational Mark-and-Sweep Garbage Collector:\n1. Generational GC (RGenGC): Objects are divided into 'young' and 'old' generations. Because most objects die young (weak generational hypothesis), Ruby runs rapid 'minor' GCs on the young nursery, drastically reducing pause times.\n2. Mark and Sweep: In a major GC, Ruby traverses the root set (globals, stack frames) to mark reachable objects, then sweeps unreachable objects back to free slots.\n3. Compacting GC: Introduced in Ruby 2.7+, `GC.compact` defragments the memory heap to optimize memory locality and copy-on-write (CoW) memory sharing in multi-process web servers like Puma and Unicorn.",
  },
];
