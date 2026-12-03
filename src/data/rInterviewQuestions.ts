export interface RInterviewQuestion {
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

export interface RInterviewRoundMeta {
  round: number;
  title: string;
  shortTitle: string;
  category: 'Technical' | 'HR / Behavioral';
  description: string;
}

export const R_INTERVIEW_ROUNDS: RInterviewRoundMeta[] = [
  {
    round: 1,
    title: 'Round 1 — HR & Behavioral Interview',
    shortTitle: 'HR & Behavioral',
    category: 'HR / Behavioral',
    description: 'Core recruiter & behavioral questions tailored for R data analysts, statisticians, and data scientists.',
  },
  {
    round: 2,
    title: 'Round 2 — R Basics & Ecosystem',
    shortTitle: 'R Basics',
    category: 'Technical',
    description: 'Foundations of R, comparison with Python, RStudio, CRAN packages, working directories, and syntax conventions.',
  },
  {
    round: 3,
    title: 'Round 3 — Variables, Data Types & Data Structures',
    shortTitle: 'Variables & Data Structures',
    category: 'Technical',
    description: 'Atomic vectors, factors, matrices, data frames, lists, vectorization, and missing value indicators (NA, NULL, NaN, Inf).',
  },
  {
    round: 4,
    title: 'Round 4 — Operators & Control Flow',
    shortTitle: 'Operators & Control Flow',
    category: 'Technical',
    description: 'Arithmetic/logical/relational operators, vector recycling, if-else conditionals, and for, while, and repeat loops.',
  },
  {
    round: 5,
    title: 'Round 5 — Functions & Functional Programming',
    shortTitle: 'Functions & Recursion',
    category: 'Technical',
    description: 'Custom function definitions, default/named arguments, ellipsis (...), closures, anonymous functions, and recursion.',
  },
  {
    round: 6,
    title: 'Round 6 — Data Frames & Manipulation (Base R & dplyr)',
    shortTitle: 'Data Frames & Manipulation',
    category: 'Technical',
    description: 'Subsetting data frames, filtering, sorting, merging, removing duplicates, and Tidyverse verbs (select, filter, mutate, summarize, group_by).',
  },
  {
    round: 7,
    title: 'Round 7 — The Apply Family & Functional Iteration',
    shortTitle: 'Apply Family',
    category: 'Technical',
    description: 'Vectorized iteration using apply, lapply, sapply, tapply, mapply, vapply, and purrr equivalents.',
  },
  {
    round: 8,
    title: 'Round 8 — String Handling, Regex & Date-Time Operations',
    shortTitle: 'Strings & Dates',
    category: 'Technical',
    description: 'String manipulation (paste, nchar, substr, grep, gsub, stringr) and Date/POSIXct transformations.',
  },
  {
    round: 9,
    title: 'Round 9 — Statistics, Modeling & Machine Learning with R',
    shortTitle: 'Statistics & Modeling',
    category: 'Technical',
    description: 'Summary statistics, correlation, t-tests, ANOVA, linear regression (lm), logistic regression (glm), p-values, and evaluation metrics.',
  },
  {
    round: 10,
    title: 'Round 10 — Data Visualization & ggplot2',
    shortTitle: 'Data Visualization & ggplot2',
    category: 'Technical',
    description: 'Grammar of graphics, aesthetics, geom layers, bar charts vs histograms, scatter plots, boxplots, line charts, and styling.',
  },
];

export const R_MOCK_INTERVIEW_QUESTIONS: RInterviewQuestion[] = [
  // ==========================================
  // ROUND 1: HR & BEHAVIORAL (Questions 1 - 5)
  // ==========================================
  {
    id: 'r-hr-1',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Interview',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'Tell me about yourself.',
    expectedKeypoints: [
      'Concise professional elevator pitch spanning educational background and data analysis / R programming experience.',
      'Highlight expertise in exploratory data analysis (EDA), data wrangling with tidyverse/dplyr, and statistical visualization with ggplot2.',
      'Mention concrete statistical or business impact (e.g., predictive modeling, automated reporting, clinical/financial analytics).',
      'Briefly connect career trajectory and passion with the target role and company vision.',
    ],
    modelAnswer:
      'I am a Data Analyst and Statistical Programmer with a strong background in data science, quantitative analysis, and R programming. Over the past few years, I have specialized in transforming unstructured, raw datasets into actionable statistical insights, predictive models, and interactive reports using the R and Tidyverse ecosystems. My day-to-day workflow revolves around data wrangling with dplyr and tidyr, hypothesis testing and regression modeling, and communicating findings through publication-quality ggplot2 visualizations and automated R Markdown reports. For example, in my recent project, I automated an end-to-end cohort analysis pipeline in R that reduced weekly reporting turnaround from 14 hours to 45 minutes while surfacing key variance drivers. I am excited about this role because your team tackles high-impact analytical challenges where rigorous statistical methods, clean reproducible code, and business acumen directly shape strategic decisions.',
  },
  {
    id: 'r-hr-2',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Interview',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'Why should we hire you?',
    expectedKeypoints: [
      'Intersection of strong mathematical/statistical acumen and clean, production-grade R programming.',
      'Hands-on expertise across base R, Tidyverse (dplyr, tidyr, ggplot2), and statistical modeling packages.',
      'Proven ability to translate ambiguous stakeholder questions into testable hypotheses and clear visual narratives.',
      'Strong engineering discipline: reproducibility, script modularity, documentation, and performance awareness.',
    ],
    modelAnswer:
      'You should hire me because I combine rigorous statistical foundations with practical, reproducible coding skills in R. While many analysts can run basic scripts, I focus on building robust, modular, and maintainable analytical workflows. I am fluent in the entire data lifecycle in R—from ingesting messy multi-source data, cleaning and handling missing values, conducting exploratory statistical tests, to training explanatory linear/logistic models and rendering publication-grade visualizations. Beyond technical skills, I bridge the gap between technical data outputs and executive decision-makers by delivering intuitive dashboards and reports. I bring immediate productivity, intellectual curiosity, and a relentless focus on data integrity to your analytics team.',
  },
  {
    id: 'r-hr-3',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Interview',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'What are your strengths and weaknesses?',
    expectedKeypoints: [
      'Strengths: Deep exploratory analysis, vectorization & tidyverse mastery, statistical rigor, clear visual communication.',
      'Weakness: Tendency to over-optimize exploratory scripts into reusable libraries before validating MVP scope.',
      'Remedy / Growth: Active prioritization using timeboxing, iterative delivery, and agile stakeholder reviews.',
    ],
    modelAnswer:
      'My greatest technical strength is my statistical rigor and mastery of the R data manipulation and visualization stack. I have a sharp eye for spotting anomalies, collinearity, skewness, and confounding factors in data, and I write clean, idiomatic vectorized code that runs efficiently. Another strength is my ability to translate complex statistical concepts into clear executive takeaways using ggplot2. Regarding weaknesses, I previously had a tendency to over-engineer exploratory scripts into fully parameterized package modules or Shiny apps before stakeholders had finalized their requirements. To mitigate this, I now adopt a strict iterative approach: I deliver an agile initial MVP in an R notebook, gather feedback, and only build automated packages once the data schemas and metrics are stabilized.',
  },
  {
    id: 'r-hr-4',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Interview',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'Why do you want to join our company?',
    expectedKeypoints: [
      'Genuine alignment with the company’s analytical domain (e.g., healthcare, fintech, e-commerce, research).',
      'Appreciation for the team’s commitment to evidence-based, data-driven decisions.',
      'Enthusiasm for contributing to their specific data products, statistical pipelines, or reporting infrastructure.',
    ],
    modelAnswer:
      'I want to join your company because your team has a stellar reputation for placing data-driven decision-making and quantitative rigor at the core of your product strategy. In researching your team’s public case studies and analytics blog, I was impressed by how you leverage statistical modeling to solve real-world optimization problems at scale. The opportunity to work with rich, high-volume datasets alongside experienced quantitative analysts is the ideal next step for my career. I want to bring my background in statistical inference, reproducible R pipelines, and data storytelling to help drive measurable improvements in your core KPIs.',
  },
  {
    id: 'r-hr-5',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Interview',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'Where do you see yourself in 5 years?',
    expectedKeypoints: [
      'Evolution from Senior Data Analyst / Statistical Programmer into a Lead Data Scientist or Analytics Architect.',
      'Deepening expertise in advanced econometric/Bayesian modeling, machine learning pipelines, and R package development.',
      'Mentoring junior analysts, driving analytics engineering best practices, and shaping data strategy.',
    ],
    modelAnswer:
      'In five years, I see myself as a Lead Data Scientist or Principal Analytics Engineer, driving high-stakes quantitative initiatives and mentoring junior analysts. On the technical side, I plan to deepen my capabilities in advanced Bayesian modeling, predictive machine learning pipelines, and building enterprise-grade internal R packages and Shiny analytical tools. On the leadership side, I want to champion reproducible research standards, CI/CD for analytical reporting, and foster cross-functional collaboration between data engineers, data scientists, and business executives.',
  },

  // ==========================================
  // ROUND 2: R BASICS & ECOSYSTEM (Questions 6 - 15)
  // ==========================================
  {
    id: 'r-basics-6',
    round: 2,
    roundTitle: 'Round 2 — R Basics & Ecosystem',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is R?',
    expectedKeypoints: [
      'R is an open-source programming language and software environment designed specifically for statistical computing, data analysis, and graphics.',
      'Developed by Ross Ihaka and Robert Gentleman at the University of Auckland, New Zealand (an implementation of the S language).',
      'Supported by the R Foundation for Statistical Computing and the Comprehensive R Archive Network (CRAN).',
      'Interpreted language with dynamic typing, first-class functions, and deep native support for vectors, matrices, and statistical distributions.',
    ],
    modelAnswer:
      'R is an open-source, interpreted programming language and software environment specifically tailored for statistical computing, data analysis, and high-quality graphical visualization. It was initially developed in the 1990s by Ross Ihaka and Robert Gentleman at the University of Auckland as an implementation of Bell Labs’ S language. Today, it is maintained by the R Development Core Team and supported by CRAN. Unlike general-purpose languages, R treats vectors as its fundamental primitive data structure, making vectorized operations, matrix math, regression modeling, and hypothesis testing native and concise.',
    codeSnippet: '# Checking R version and running basic statistical summary\nR.version.string\n\nx <- c(12, 15, 18, 22, 29, 35)\nsummary(x)\n# Output displays: Min, 1st Qu, Median, Mean, 3rd Qu, Max',
  },
  {
    id: 'r-basics-7',
    round: 2,
    roundTitle: 'Round 2 — R Basics & Ecosystem',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are the main features of R?',
    expectedKeypoints: [
      'Native Vectorized Operations: Eliminates the need for explicit loops for standard element-wise computations.',
      'Comprehensive Statistical Library: Built-in distributions, linear models (lm), generalized linear models (glm), ANOVA, hypothesis testing.',
      'World-Class Data Visualization: Base graphics, lattice, and the Grammar of Graphics via ggplot2.',
      'Massive Package Ecosystem: Over 20,000 packages on CRAN, Bioconductor (bioinformatics), and GitHub.',
      'Reproducible Reporting: Seamless integration with R Markdown, Quarto, and Knitr for automated PDF, HTML, and Word reports.',
      'Interactive Web Applications: Building interactive dashboards and analytic tools via Shiny.',
    ],
    modelAnswer:
      'The main features of R include:\n1. Native Vectorization: Most operations work seamlessly across entire vectors without manual looping.\n2. Built-in Statistical Routines: Native functions for summary statistics, t-tests, ANOVA, linear/logistic regression, time series analysis, and statistical distributions.\n3. Advanced Data Visualization: Native graphics engine plus the iconic ggplot2 library based on Leland Wilkinson’s Grammar of Graphics.\n4. Rich Package Ecosystem: Thousands of community packages hosted on CRAN, Bioconductor, and GitHub.\n5. Interactive & Reproducible Research: First-class integration with R Markdown, Quarto, and Shiny for reproducible analysis and interactive web applications.\n6. Extensibility: Can interface directly with C, C++, Fortran, Python (via reticulate), and SQL databases.',
  },
  {
    id: 'r-basics-8',
    round: 2,
    roundTitle: 'Round 2 — R Basics & Ecosystem',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Why is R used in Data Science?',
    expectedKeypoints: [
      'Built specifically by statisticians for statistical inquiry, hypothesis validation, and quantitative modeling.',
      'The Tidyverse framework (dplyr, tidyr, purrr, readr) offers unparalleled ergonomics for exploratory data analysis (EDA).',
      'Publication-ready visualization with ggplot2.',
      'Gold standard in academic research, clinical trials (FDA submissions), epidemiology, and econometric modeling.',
      'Interactive dashboarding with Shiny enables rapid deployment of analytical tools without frontend web developers.',
    ],
    modelAnswer:
      'R is widely used in Data Science because it was purpose-built for statistical inquiry and exploratory data analysis. While general-purpose languages treat data frames as external add-ons, R has native data frames, factor variables for categorical data, and statistical distributions built into its core. The Tidyverse suite provides an intuitive, pipe-friendly syntax for wrangling messy datasets. In fields requiring rigorous regulatory compliance, clinical trials, bioinformatics (Bioconductor), and econometric forecasting, R is the trusted gold standard. Additionally, R Markdown and Quarto make research completely reproducible, and Shiny allows data scientists to deploy interactive dashboards in hours.',
  },
  {
    id: 'r-basics-9',
    round: 2,
    roundTitle: 'Round 2 — R Basics & Ecosystem',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are the advantages and disadvantages of R?',
    expectedKeypoints: [
      'Advantages: Massive statistical depth, superior visualization (ggplot2), interactive Shiny apps, reproducible Quarto/R Markdown, active community.',
      'Disadvantages: Memory consumption (loads entire dataset into RAM by default), slower execution speed for unvectorized loops, inconsistent naming conventions across older base R functions, steeper learning curve for non-statisticians.',
    ],
    modelAnswer:
      'Advantages of R:\n- Supreme Statistical & Visualization Capabilities: Unmatched depth in statistical tests and publication-ready charting with ggplot2.\n- Tidyverse Ergonomics: Intuitive and expressive data wrangling syntax.\n- Interactive Applications: Shiny enables fast creation of data-driven web apps.\n- Reproducibility: Unrivaled toolchain (R Markdown / Quarto) for automated reporting.\n\nDisadvantages of R:\n- In-Memory Processing: R stores all active objects in RAM, which can cause performance bottlenecks with multi-gigabyte datasets unless using data.table, arrow, or duckdb.\n- Loop Performance: Native for loops are significantly slower than vectorized alternatives or compiled languages.\n- Inconsistent Syntax: Base R has legacy inconsistencies in naming conventions (e.g., as.data.frame vs read.csv vs rowSums).\n- Package Quality Variance: Open CRAN submission means package documentation and test coverage vary widely.',
  },
  {
    id: 'r-basics-10',
    round: 2,
    roundTitle: 'Round 2 — R Basics & Ecosystem',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between R and Python.',
    expectedKeypoints: [
      'Origin: R was built by statisticians for statistics; Python is a general-purpose language that adopted data science libraries (pandas, numpy).',
      'Data Manipulation: R uses dplyr / data.table with pipe syntax; Python uses Pandas with method chaining.',
      'Visualization: R’s ggplot2 is the undisputed industry standard for declarative grammar-based graphics; Python relies on matplotlib, seaborn, or plotly.',
      'Production Engineering: Python excels in backend web services, microservices, and general software engineering; R excels in statistical analysis, clinical reports, and Shiny apps.',
      'Indexing: R is 1-indexed; Python is 0-indexed.',
      'Machine Learning vs Deep Learning: R excels in classical statistical modeling (GLM, survival analysis); Python leads in deep learning (PyTorch, TensorFlow).',
    ],
    modelAnswer:
      'Key differences between R and Python:\n1. Purpose: R was engineered specifically for statistical computation and data analysis; Python is a general-purpose programming language.\n2. Indexing: R is 1-indexed (first element is at index 1); Python is 0-indexed.\n3. Grammar of Graphics: R features ggplot2, widely considered more intuitive and consistent than Python’s matplotlib and seaborn.\n4. Data Wrangling: R offers dplyr and data.table with expressive piping (|> or %>%), whereas Python uses Pandas.\n5. Production & Deployment: Python integrates more easily into production microservices and backend web systems, and leads deep learning (PyTorch, TensorFlow). R is heavily preferred in biostatistics, clinical trials, econometrics, and rapid dashboarding via Shiny.',
  },
  {
    id: 'r-basics-11',
    round: 2,
    roundTitle: 'Round 2 — R Basics & Ecosystem',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is RStudio?',
    expectedKeypoints: [
      'RStudio (developed by Posit, formerly RStudio PBC) is the premier Integrated Development Environment (IDE) for R.',
      '4-Pane Layout: Source code editor, Console / Terminal, Environment & History, Files / Plots / Packages / Help / Viewer.',
      'Key Features: Syntax highlighting, smart autocomplete, inline plot preview, variable inspection, Git integration, debugger, and package authoring tools.',
      'Available as Desktop application (open source & commercial) and RStudio Server (browser-based on cloud compute).',
    ],
    modelAnswer:
      'RStudio is the premier open-source Integrated Development Environment (IDE) for R, created by Posit (formerly RStudio Inc.). It features an intuitive four-pane layout: 1) the Source editor for editing scripts, notebooks, and Quarto documents; 2) the Console and Terminal for running live commands; 3) the Environment and History pane showing in-memory data frames, variables, and previous commands; and 4) the Files, Plots, Packages, Help, and Viewer pane for previewing visualizations, exploring directory structures, and reading documentation. It also provides built-in debugging, Git version control, and database connections.',
  },
  {
    id: 'r-basics-12',
    round: 2,
    roundTitle: 'Round 2 — R Basics & Ecosystem',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a package in R?',
    expectedKeypoints: [
      'An R package is a standardized, reusable bundle of R functions, compiled C/C++ code, sample datasets, and documentation.',
      'Stored in a local directory called a library (.libPaths()).',
      'Primary repositories: CRAN (Comprehensive R Archive Network), Bioconductor (genomics), and GitHub / GitLab.',
      'Standard structure includes: DESCRIPTION file, NAMESPACE file, /R directory (code), /man (manual pages), and /data.',
    ],
    modelAnswer:
      'In R, a package is a standardized unit of shareable, reusable code. It contains R functions, compiled C/C++ code, documentation (help files), sample datasets, and unit tests bundled together. Packages extend R’s base functionality for specialized tasks such as machine learning (caret, randomForest), visualization (ggplot2), and data manipulation (dplyr). Packages are installed into a local folder called a "library" and are indexed primarily through CRAN, Bioconductor, and GitHub.',
  },
  {
    id: 'r-basics-13',
    round: 2,
    roundTitle: 'Round 2 — R Basics & Ecosystem',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do you install and load a package in R?',
    expectedKeypoints: [
      'Installation: install.packages("pkg_name") downloads and compiles from CRAN (done once per environment).',
      'Loading: library(pkg_name) or require(pkg_name) attaches the package namespace to the current R session.',
      'Difference between library() and require(): library() throws an error if missing; require() returns FALSE and issues a warning (used in conditional scripts).',
      'Double colon operator: pkg::function() calls a specific function without loading the entire package namespace.',
    ],
    modelAnswer:
      'To install a package from CRAN, you use `install.packages("package_name")`. You only need to install a package once per machine/environment.\nTo load and attach the package into your current R session, you use `library(package_name)`. Alternatively, `require(package_name)` can be used in conditional logic because it returns `FALSE` with a warning instead of throwing a fatal error. If you only want to use one function without loading the whole package into the search path, you can use the double colon operator: `dplyr::filter()`.',
    codeSnippet: '# 1. Install package from CRAN (runs once)\n# install.packages("dplyr")\n\n# 2. Load into current session\nlibrary(dplyr)\n\n# 3. Direct access without loading whole namespace\nres <- stringr::str_to_upper("hello r world")',
  },
  {
    id: 'r-basics-14',
    round: 2,
    roundTitle: 'Round 2 — R Basics & Ecosystem',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are comments in R?',
    expectedKeypoints: [
      'R uses the hash symbol (#) for comments.',
      'Anything following # on that line is ignored by the R interpreter.',
      'R does not have a native multi-line comment token (like /* */ in C/Java); each line must start with #, or an unexecuted string / if (FALSE) block can be used.',
      'RStudio shortcut for commenting/uncommenting selected lines is Ctrl+Shift+C (Windows/Linux) or Cmd+Shift+C (Mac).',
    ],
    modelAnswer:
      'In R, comments are created using the hash symbol (`#`). Any text following a `#` on that line is completely ignored by the R interpreter. R does not feature a dedicated multi-line comment syntax like `/* ... */`; multi-line comments are written by prefixing every line with `#`. Alternatively, developers sometimes wrap large draft blocks inside `if (FALSE) { ... }`. In RStudio, you can toggle comments across multiple highlighted lines using the shortcut `Ctrl+Shift+C` (`Cmd+Shift+C` on macOS).',
    codeSnippet: '# This is a single line comment\nx <- 100 # Inline comment: assigns 100 to variable x\n\n# Multi-line comment\n# Line 1: calculating variance\n# Line 2: validating sample size\ny <- var(c(10, 20, 30))',
  },
  {
    id: 'r-basics-15',
    round: 2,
    roundTitle: 'Round 2 — R Basics & Ecosystem',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is the working directory in R?',
    expectedKeypoints: [
      'The working directory is the default file system folder where R reads and writes files (CSV, RDS, plots).',
      'getwd() prints the current working directory.',
      'setwd("path/to/folder") changes the active working directory.',
      'Best practice in modern R: Use RStudio Projects (.Rproj) and the `here` package instead of hardcoded `setwd()` paths to guarantee project portability.',
    ],
    modelAnswer:
      'The working directory in R is the default file system path that R uses to search for files to read (such as `read.csv()`) and to save output files (such as `write.csv()` or `ggsave()`). You can inspect the current path with `getwd()` and change it with `setwd("/path/to/directory")`. However, in professional R development, hardcoding `setwd()` is discouraged because it breaks reproducibility across different machines. Best practice is to use RStudio Projects (`.Rproj`) combined with the `here` package (`here::here("data", "raw.csv")`), which computes paths relative to the project root automatically.',
    codeSnippet: '# Check current directory\ncurrent_dir <- getwd()\nprint(current_dir)\n\n# Set new directory (use forward slashes even on Windows)\n# setwd("C:/projects/analytics")\n\n# Modern best practice using "here" package:\n# data <- read.csv(here::here("data", "sales.csv"))',
  },

  // ==========================================
  // ROUND 3: VARIABLES & DATA STRUCTURES (Questions 16 - 25)
  // ==========================================
  {
    id: 'r-types-16',
    round: 3,
    roundTitle: 'Round 3 — Variables, Data Types & Data Structures',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do you create a variable in R?',
    expectedKeypoints: [
      'Assignment operators: Left arrow (<-), equals sign (=), and right arrow (->).',
      'Left arrow `<-` is the idiomatic, canonical assignment operator in R.',
      'The `=` operator is primarily reserved for passing named function arguments, though it can assign variables in global scope.',
      'Variable naming rules: Can contain letters, numbers, dot (.), and underscore (_). Must start with a letter or a dot (not followed by a number). Case-sensitive.',
    ],
    modelAnswer:
      'In R, a variable is created by assigning a value using the assignment operator. The primary and recommended operator is the left arrow `<-` (e.g., `x <- 42`). R also supports the standard equals sign `=` (e.g., `x = 42`) and the right arrow `->` (e.g., `42 -> x`). The R community strongly favors `<-` because `=` is primarily used for specifying named arguments inside function calls, avoiding ambiguity. Variable names are case-sensitive and can contain letters, digits, periods (`.`), and underscores (`_`), but cannot begin with a digit or an underscore.',
    codeSnippet: '# Standard idiomatic assignment\nage <- 28\nuser_name <- "Alice"\n\n# Valid variable names in R\nmy.var <- 10\nmy_var <- 20\n.hidden_var <- 30\n\n# Invalid: 2nd_var (starts with number), _myvar (starts with underscore)',
  },
  {
    id: 'r-types-17',
    round: 3,
    roundTitle: 'Round 3 — Variables, Data Types & Data Structures',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are the basic data types in R?',
    expectedKeypoints: [
      'Numeric (double / floating-point): Default for all numbers (e.g., 3.14, 42).',
      'Integer: Explicitly denoted with suffix "L" (e.g., 42L).',
      'Character: String text wrapped in single or double quotes ("hello", \'world\').',
      'Logical: Boolean values TRUE and FALSE (abbreviated T and F).',
      'Complex: Numbers with imaginary components (e.g., 2 + 3i).',
      'Raw: Raw bytes storing binary data (e.g., as.raw(65)).',
      'Use typeof() or class() to inspect types.',
    ],
    modelAnswer:
      'R has six fundamental atomic data types:\n1. Numeric (Double): Real floating-point numbers by default (e.g., `3.14`, `10`).\n2. Integer: Whole numbers explicitly designated with an "L" suffix (e.g., `10L`).\n3. Character: Text strings surrounded by single or double quotes (e.g., `"Data Science"`).\n4. Logical: Booleans `TRUE` or `FALSE`.\n5. Complex: Numbers with an imaginary component (e.g., `3 + 4i`).\n6. Raw: Raw byte representations of binary data created via `charToRaw()` or `as.raw()`.\nYou can check the type using `typeof(x)` or `class(x)`.',
    codeSnippet: 'num_val <- 42.5        # numeric (double)\nint_val <- 42L         # integer\nchar_val <- "R rules"  # character\nbool_val <- TRUE       # logical\ncomp_val <- 2 + 5i     # complex\n\ntypeof(num_val)  # "double"\ntypeof(int_val)  # "integer"\ntypeof(bool_val) # "logical"',
  },
  {
    id: 'r-types-18',
    round: 3,
    roundTitle: 'Round 3 — Variables, Data Types & Data Structures',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is type conversion in R?',
    expectedKeypoints: [
      'Explicit conversion using `as.*()` family: as.numeric(), as.integer(), as.character(), as.logical(), as.factor().',
      'Implicit coercion (automatic): When mixing types in a vector, R automatically coerces to the most flexible type (logical -> integer -> double -> character).',
      'Failed conversion generates NA and a warning (e.g., as.numeric("abc") returns NA).',
      'is.*() functions check types (is.numeric(), is.character()).',
    ],
    modelAnswer:
      'Type conversion in R is the process of converting an object from one data type to another. It occurs in two ways:\n1. Explicit Conversion: Using explicit `as.*()` functions, such as `as.numeric()`, `as.integer()`, `as.character()`, or `as.logical()`.\n2. Implicit Coercion: When elements of different types are combined in an atomic vector, R automatically coerces all elements to the least restrictive type following the hierarchy: `logical -> integer -> double -> character`. For example, `c(TRUE, 1L, "hello")` will coerce everything to characters.',
    codeSnippet: '# Explicit conversion\nx_str <- "123"\nx_num <- as.numeric(x_str)  # 123 (numeric)\n\n# Implicit coercion hierarchy\nmixed <- c(TRUE, 5L, 3.14, "text")\ntypeof(mixed) # "character"\n\n# Failed conversion gives NA with warning\ninvalid <- as.numeric("apple") # NA',
  },
  {
    id: 'r-types-19',
    round: 3,
    roundTitle: 'Round 3 — Variables, Data Types & Data Structures',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is the difference between NA, NULL, NaN, and Inf?',
    expectedKeypoints: [
      'NA (Not Available): Represents missing or unobserved data. Retains type (NA_character_, NA_integer_, etc.). Check with is.na().',
      'NULL: Represents the total absence of a value or an empty object. Has length 0 and type NULL. Check with is.null().',
      'NaN (Not a Number): Represents mathematically undefined arithmetic operations (e.g., 0 / 0 or Inf - Inf). Check with is.nan(). (Note: is.na(NaN) is also TRUE).',
      'Inf / -Inf (Infinity): Represents values exceeding the floating-point limits (e.g., 10 / 0). Check with is.infinite().',
    ],
    modelAnswer:
      'In R, these special constants represent distinct concepts:\n- NA (Not Available): Represents a missing data value. It has a placeholder presence in vectors and maintains length (e.g., `length(c(1, NA)) == 2`). Checked via `is.na()`.\n- NULL: Represents an empty object or the complete absence of a value. It has length 0 and cannot exist inside an atomic vector without vanishing. Checked via `is.null()`.\n- NaN (Not a Number): Arithmetic impossibility such as `0 / 0` or `sqrt(-1)` with reals. Checked via `is.nan()`.\n- Inf / -Inf: Positive or negative infinity resulting from mathematical overflow or non-zero division by zero (e.g., `5 / 0`). Checked via `is.infinite()`.',
    codeSnippet: 'is.na(NA)          # TRUE\nis.null(NULL)      # TRUE\n0 / 0              # NaN\n10 / 0             # Inf\n-10 / 0            # -Inf\n\n# Vector behavior differences\nlength(c(1, NA, 3))   # 3 (NA takes up space)\nlength(c(1, NULL, 3)) # 2 (NULL vanishes inside atomic vector)',
  },
  {
    id: 'r-types-20',
    round: 3,
    roundTitle: 'Round 3 — Variables, Data Types & Data Structures',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is vectorization in R?',
    expectedKeypoints: [
      'Applying an operation to every element of a vector simultaneously without writing an explicit for loop.',
      'Implemented internally in compiled C / Fortran, making vectorized operations orders of magnitude faster.',
      'Vector recycling rule: When operating on two vectors of unequal length, R automatically recycles (repeats) the shorter vector.',
      'Examples: arithmetic (+, -, *, /), logical comparisons (>, ==), and built-in math functions (sqrt(), log(), exp()).',
    ],
    modelAnswer:
      'Vectorization in R means that operations, functions, and operators automatically apply across all elements of a vector at once without needing an explicit `for` loop. Because vectorized operations delegate execution directly to pre-compiled C/Fortran routines in R’s core engine, they are vastly faster and more expressive. When operating on two vectors of different lengths, R applies "vector recycling", repeating the shorter vector to match the longer one’s length (emitting a warning if lengths are not multiples of each other).',
    codeSnippet: 'x <- c(10, 20, 30, 40)\n\n# Vectorized addition & multiplication (no for-loop!)\ny <- (x * 2) + 5\n# y is c(25, 45, 65, 85)\n\n# Vector recycling (x has length 4, c(1, 2) has length 2)\nrecycled <- x + c(1, 2)\n# Evaluates: 10+1, 20+2, 30+1, 40+2 => c(11, 22, 31, 42)',
  },
  {
    id: 'r-types-21',
    round: 3,
    roundTitle: 'Round 3 — Variables, Data Types & Data Structures',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a factor in R?',
    expectedKeypoints: [
      'A factor is a specialized data structure used to store categorical variables.',
      'Stores discrete integer codes internally along with a character attribute called "levels".',
      'Levels define all allowable unique categories; can be unordered (nominal) or ordered (ordinal, ordered = TRUE).',
      'Created with factor() or as.factor(). Essential in statistical modeling functions (lm, glm) to generate dummy dummy-variable contrasts.',
    ],
    modelAnswer:
      'A factor in R is a data structure used to represent categorical data. Under the hood, factors are stored as integers mapped to an attribute called `levels`, which lists all possible discrete categories. Factors can be unordered (nominal, like "Male", "Female") or ordered (ordinal, like "Low", "Medium", "High" by setting `ordered = TRUE`). Factors are crucial in statistical analysis and machine learning because regression models (`lm()`, `glm()`) automatically create dummy variables from factor levels, and plotting functions use them to establish category axes and legends.',
    codeSnippet: 'sizes <- c("M", "S", "L", "M", "S", "XL")\nsize_factor <- factor(sizes, levels = c("S", "M", "L", "XL"), ordered = TRUE)\n\nprint(size_factor)\n# Levels: S < M < L < XL\n\n# Check underlying integer codes\nas.integer(size_factor) # c(2, 1, 3, 2, 1, 4)',
  },
  {
    id: 'r-types-22',
    round: 3,
    roundTitle: 'Round 3 — Variables, Data Types & Data Structures',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a vector in R?',
    expectedKeypoints: [
      'The foundational 1-dimensional data structure in R created using c() (combine/concatenate).',
      'Atomic vector: Must contain elements of the EXACT same data type (all numbers, all characters, etc.).',
      '1-indexed: First element is accessed via vector[1].',
      'Supports negative indexing to exclude elements: vector[-1] returns everything except the first item.',
      'Supports logical and named indexing.',
    ],
    modelAnswer:
      'A vector is the fundamental 1-dimensional data structure in R. An atomic vector holds a sequence of elements that must all share the same data type. Vectors are constructed using the `c()` (combine) function or sequence generators like `:` or `seq()`. In R, vectors are 1-indexed. They support powerful indexing modes: integer index (`v[1]`), negative index to drop elements (`v[-2]`), logical indexing (`v[v > 10]`), and named indexing if the vector has a names attribute (`v["score"]`). Even a single scalar in R is simply a vector of length 1.',
    codeSnippet: '# Creating vectors\nnums <- c(10, 20, 30, 40, 50)\nseq_vec <- 1:5\n\n# Indexing in R (1-indexed)\nnums[1]        # 10\nnums[-2]       # drops index 2: c(10, 30, 40, 50)\nnums[nums > 25] # logical filtering: c(30, 40, 50)',
  },
  {
    id: 'r-types-23',
    round: 3,
    roundTitle: 'Round 3 — Variables, Data Types & Data Structures',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a list in R?',
    expectedKeypoints: [
      'A generic vector that can hold elements of different data types and shapes (heterogeneous).',
      'Can contain numbers, strings, vectors, matrices, data frames, functions, or other nested lists.',
      'Created using list().',
      'Indexing differences: Single bracket [ ] returns a sub-list; double bracket [[ ]] or dollar sign $ extracts the raw content/object.',
    ],
    modelAnswer:
      'A list in R is a flexible, heterogeneous 1-dimensional container. Unlike atomic vectors, a list can store items of varying data types and structures, including numbers, strings, vectors of different lengths, data frames, matrices, other lists, and even functions. Lists are created with `list()`. The indexing notation is key: a single bracket `my_list[1]` returns a slice of the list (still of type list), while double brackets `my_list[[1]]` or the dollar sign `my_list$name` extracts the actual underlying object.',
    codeSnippet: 'emp <- list(\n  id = 101,\n  name = "Sarah",\n  active = TRUE,\n  scores = c(95, 88, 92)\n)\n\n# Single vs Double Bracket indexing\nemp[2]     # Returns a 1-element list containing name\nemp[[2]]   # Returns the raw string "Sarah"\nemp$scores # Returns the vector c(95, 88, 92)',
  },
  {
    id: 'r-types-24',
    round: 3,
    roundTitle: 'Round 3 — Variables, Data Types & Data Structures',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a matrix in R?',
    expectedKeypoints: [
      'A 2-dimensional rectangular array of elements of the SAME atomic data type (homogeneous).',
      'Created with matrix(data, nrow, ncol, byrow = FALSE).',
      'Populated column-by-column by default unless byrow = TRUE is specified.',
      'Supports matrix multiplication using `%*%`, transpose using t(), and inversion using solve().',
      'Indexed as matrix[row, col].',
    ],
    modelAnswer:
      'A matrix in R is a 2-dimensional rectangular data structure where all elements must be of the identical atomic data type (usually numeric). It is created using `matrix(data, nrow, ncol, byrow)`. By default, R fills matrices column-wise unless `byrow = TRUE` is provided. Elements are accessed using `matrix[row, col]`. Standard matrix operations include `%*%` for matrix multiplication, `t()` for transposition, `solve()` for matrix inversion, and `det()` for determinants.',
    codeSnippet: 'm <- matrix(1:6, nrow = 2, ncol = 3)\n#      [,1] [,2] [,3]\n# [1,]    1    3    5\n# [2,]    2    4    6\n\nm[1, 2] # 3 (row 1, col 2)\nm[2, ]  # c(2, 4, 6) (entire row 2)\n\n# Matrix multiplication (%*%)\nm2 <- matrix(1:6, nrow = 3, ncol = 2)\nres <- m %*% m2',
  },
  {
    id: 'r-types-25',
    round: 3,
    roundTitle: 'Round 3 — Variables, Data Types & Data Structures',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a data frame in R, and what is the difference between a matrix and a data frame?',
    expectedKeypoints: [
      'A data frame is a 2-dimensional tabular structure where columns can have different data types (heterogeneous across columns, homogeneous within a column).',
      'Under the hood, a data frame is a list of equal-length vectors.',
      'Matrix vs Data Frame: Matrix must be 100% homogeneous (all numeric or all character); Data frame supports mixed types (e.g., column 1 numeric, column 2 character, column 3 boolean).',
      'Vector vs List: Vector is homogeneous 1D; List is heterogeneous 1D.',
    ],
    modelAnswer:
      'A data frame is R’s primary 2-dimensional tabular data structure. Each column represents a variable, and each row represents an observation. Under the hood, a data frame is actually a named list of equal-length vectors. \n\nKey Differences:\n- Matrix vs Data Frame: A matrix is homogeneous (all values must share the same data type, such as all doubles); a data frame is heterogeneous across columns (one column can be text, another numeric, and another logical), provided all columns share the same row length.\n- Vector vs List: An atomic vector is homogeneous and 1D; a list is heterogeneous and 1D (can contain elements of diverse types and lengths).',
    codeSnippet: '# Data Frame: heterogeneous columns\ndf <- data.frame(\n  emp_id = c(1, 2, 3),\n  name = c("Alex", "Brenda", "Carlos"),\n  salary = c(75000, 82000, 68000),\n  is_manager = c(FALSE, TRUE, FALSE)\n)\n\nstr(df)\n# Columns have distinct types: numeric, character/factor, boolean',
  },

  // ==========================================
  // ROUND 4: OPERATORS & CONTROL FLOW (Questions 26 - 35)
  // ==========================================
  {
    id: 'r-ops-26',
    round: 4,
    roundTitle: 'Round 4 — Operators & Control Flow',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are arithmetic operators in R?',
    expectedKeypoints: [
      'Addition (+), Subtraction (-), Multiplication (*), Division (/).',
      'Exponentiation: ^ or ** (e.g., 2^3 = 8).',
      'Modulo (remainder): %% (e.g., 10 %% 3 = 1).',
      'Integer division: %/% (e.g., 10 %/% 3 = 3).',
      'All arithmetic operators are vectorized across vectors.',
    ],
    modelAnswer:
      'Arithmetic operators in R perform mathematical calculations on numbers or across vectors element-wise:\n- `+`: Addition\n- `-`: Subtraction\n- `*`: Multiplication\n- `/`: Real division\n- `^` or `**`: Exponentiation (e.g., `2^3` is 8)\n- `%%`: Modulo / remainder (e.g., `11 %% 4` is 3)\n- `%/%`: Integer division (e.g., `11 %/% 4` is 2)\nAll arithmetic operators obey vectorized recycling rules.',
    codeSnippet: 'a <- 15\nb <- 4\n\na + b    # 19\na / b    # 3.75\na %/% b  # 3 (integer division)\na %% b   # 3 (remainder)\na ^ 2    # 225',
  },
  {
    id: 'r-ops-27',
    round: 4,
    roundTitle: 'Round 4 — Operators & Control Flow',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are relational operators in R?',
    expectedKeypoints: [
      'Equal to (==), Not equal to (!=).',
      'Greater than (>), Greater than or equal to (>=).',
      'Less than (<), Less than or equal to (<=).',
      'Return logical vectors (TRUE / FALSE) and operate element-wise.',
      'Careful with floating-point equality: use all.equal() or isTRUE(all.equal(x, y)) instead of == for floating precision.',
    ],
    modelAnswer:
      'Relational (comparison) operators compare values and return logical booleans (`TRUE` or `FALSE`):\n- `==`: Equality check\n- `!=`: Inequality check\n- `<` and `<=`: Less than / Less than or equal\n- `>` and `>=`: Greater than / Greater than or equal\nIn R, relational operators are vectorized. Note: when comparing floating-point numbers subject to rounding noise, use `all.equal()` or `abs(a - b) < 1e-9` instead of `==`.',
    codeSnippet: 'scores <- c(65, 80, 95, 40)\nscores >= 70 # Returns: c(FALSE, TRUE, TRUE, FALSE)\n\n# Floating point tip\n0.1 + 0.2 == 0.3            # FALSE (floating point representation)\nisTRUE(all.equal(0.1 + 0.2, 0.3)) # TRUE',
  },
  {
    id: 'r-ops-28',
    round: 4,
    roundTitle: 'Round 4 — Operators & Control Flow',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are logical operators in R, and what is the difference between & and &&, or | and ||?',
    expectedKeypoints: [
      'Single & and | are element-wise vectorized logical operators (operate across entire vectors of length >= 1).',
      'Double && and || are scalar short-circuit logical operators (evaluate only the FIRST element of length 1, used in if statements).',
      'Logical NOT is !.',
      'Using & in an if condition triggers a warning in modern R if length > 1.',
    ],
    modelAnswer:
      'Logical operators in R evaluate boolean conditions:\n- `&` and `|`: Vectorized element-wise logical AND and OR. They compare corresponding elements across vectors and return a logical vector of results.\n- `&&` and `||`: Scalar short-circuit logical AND and OR. They evaluate ONLY the first element (or scalar) from left to right, stopping immediately once the result is determined. They are designed exclusively for control flow constructs like `if (...)`.\n- `!`: Logical negation (NOT).',
    codeSnippet: 'v1 <- c(TRUE, TRUE, FALSE)\nv2 <- c(TRUE, FALSE, FALSE)\n\n# Vectorized\nv1 & v2   # c(TRUE, FALSE, FALSE)\nv1 | v2   # c(TRUE, TRUE, FALSE)\n\n# Scalar short-circuit (only checks first element)\nv1 && v2  # TRUE\n\n# Idiomatic use in if statement\nx <- 10\nif (x > 5 && x < 20) {\n  print("x is in range")\n}',
  },
  {
    id: 'r-ops-29',
    round: 4,
    roundTitle: 'Round 4 — Operators & Control Flow',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is an if-else statement in R?',
    expectedKeypoints: [
      'Conditional control flow construct: evaluates a scalar condition and executes the corresponding block.',
      'Syntax: if (condition) { ... } else if (...) { ... } else { ... }.',
      'The condition inside if() must evaluate to a single logical TRUE or FALSE.',
      'The `else` keyword must appear on the same line as the closing brace `}` of the `if` block in base R scripts.',
    ],
    modelAnswer:
      'An `if-else` statement is a control flow structure that tests a condition and executes code based on whether the condition evaluates to `TRUE` or `FALSE`. In R, the test condition must be a scalar (length 1) boolean. In interactive R or multi-line scripts, the `else` keyword must be placed on the exact same line as the preceding closing brace `}` so the R parser knows the statement is continuing.',
    codeSnippet: 'score <- 85\n\nif (score >= 90) {\n  grade <- "A"\n} else if (score >= 80) {\n  grade <- "B"\n} else if (score >= 70) {\n  grade <- "C"\n} else {\n  grade <- "F"\n}\n\nprint(paste("Grade is:", grade))',
  },
  {
    id: 'r-ops-30',
    round: 4,
    roundTitle: 'Round 4 — Operators & Control Flow',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is the difference between if-else and ifelse() in R?',
    expectedKeypoints: [
      'if-else is a control flow structure that expects a single scalar condition (length 1).',
      'ifelse(test, yes, no) is a vectorized function that evaluates a vector of conditions and returns a vector of corresponding values.',
      'ifelse() is ideal for data frame columns and vector transformations.',
      'dplyr alternative: if_else() offers stricter type-checking, and case_when() handles multi-branch conditionals.',
    ],
    modelAnswer:
      '`if-else` is a control flow statement designed for scalar conditions (evaluating a single logical value). If you pass a vector to an `if (...)`, R will only evaluate the first element and issue a warning.\nIn contrast, `ifelse(test, yes, no)` is a vectorized function. It evaluates every element in a logical vector `test` and returns a vector where each position is selected from `yes` if `TRUE` or `no` if `FALSE`. In data frames, `ifelse()` (or dplyr’s `if_else()` and `case_when()`) is used to mutate entire columns at once.',
    codeSnippet: '# 1. if-else (scalar)\nx <- 15\nif (x > 10) print("High") else print("Low")\n\n# 2. ifelse() (vectorized)\nscores <- c(45, 88, 62, 95, 30)\nstatus <- ifelse(scores >= 60, "Pass", "Fail")\n# Returns: c("Fail", "Pass", "Pass", "Pass", "Fail")',
  },
  {
    id: 'r-ops-31',
    round: 4,
    roundTitle: 'Round 4 — Operators & Control Flow',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a for loop in R?',
    expectedKeypoints: [
      'Iterates over elements of a sequence or vector: for (var in seq) { ... }.',
      'Can iterate directly over items or over integer indices: for (i in seq_along(vec)).',
      'Best practice: pre-allocate memory (result vector) before looping rather than growing vectors dynamically (growing causes O(N^2) memory reallocation).',
      'seq_along(x) is preferred over 1:length(x) because 1:length(x) fails if x is empty (yielding 1:0).',
    ],
    modelAnswer:
      'A `for` loop in R iterates over every element in a specified vector or sequence. The syntax is `for (item in sequence) { ... }`. When tracking index positions, `seq_along(vec)` is safer than `1:length(vec)` because if `vec` is empty, `1:length(vec)` generates `1:0` instead of 0 iterations. In R, pre-allocating the vector (`res <- numeric(n)`) before running the loop is crucial to avoid severe memory penalties from repeatedly reallocating objects on each iteration.',
    codeSnippet: '# Good practice: Pre-allocate memory\nnums <- c(2, 4, 6, 8, 10)\nresults <- numeric(length(nums))\n\nfor (i in seq_along(nums)) {\n  results[i] <- nums[i] ^ 2\n}\nprint(results) # c(4, 16, 36, 64, 100)',
  },
  {
    id: 'r-ops-32',
    round: 4,
    roundTitle: 'Round 4 — Operators & Control Flow',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a while loop in R?',
    expectedKeypoints: [
      'Executes a block repeatedly as long as a test condition remains TRUE.',
      'Condition is evaluated before each iteration.',
      'Must contain a state update inside the loop body to avoid infinite loops.',
      'Syntax: while (condition) { ... }.',
    ],
    modelAnswer:
      'A `while` loop in R repeatedly executes a code block as long as the specified test condition evaluates to `TRUE`. The condition is checked at the start of each iteration. If the condition is initially `FALSE`, the loop body never runs. You must ensure the loop body updates the condition variable; otherwise, the loop will run infinitely until manually interrupted.',
    codeSnippet: 'counter <- 1\ntotal <- 0\n\nwhile (counter <= 5) {\n  total <- total + counter\n  counter <- counter + 1\n}\n\nprint(total) # 15 (1 + 2 + 3 + 4 + 5)',
  },
  {
    id: 'r-ops-33',
    round: 4,
    roundTitle: 'Round 4 — Operators & Control Flow',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a repeat loop in R?',
    expectedKeypoints: [
      'An infinite loop construct that executes code continuously without any built-in entry condition.',
      'Must be explicitly terminated using a `break` statement inside an `if` condition.',
      'Analogous to `do-while (true)` in other languages.',
      'Syntax: repeat { ... if (exit_cond) break }.',
    ],
    modelAnswer:
      'A `repeat` loop in R is an unconditional loop that repeats continuously until an explicit `break` statement is executed. Unlike `for` and `while` loops, it does not evaluate any condition at the start. It is typically used when you need the loop body to execute at least once before testing for convergence or termination (similar to `do-while` in other languages).',
    codeSnippet: 'count <- 1\n\nrepeat {\n  print(paste("Iteration:", count))\n  count <- count + 1\n  if (count > 3) {\n    break # Exits the infinite loop\n  }\n}',
  },
  {
    id: 'r-ops-34',
    round: 4,
    roundTitle: 'Round 4 — Operators & Control Flow',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is the break statement in R?',
    expectedKeypoints: [
      'Immediately terminates execution of the innermost enclosing loop (for, while, or repeat).',
      'Transfers control to the first statement outside the loop.',
      'Commonly used when an early exit condition or convergence threshold is met.',
    ],
    modelAnswer:
      'The `break` statement in R immediately terminates the innermost enclosing loop (`for`, `while`, or `repeat`) and transfers program control to the statement directly following the loop. It is commonly used in numerical optimization or search algorithms when a target value is found or convergence tolerance is reached early, saving unnecessary computation.',
    codeSnippet: 'for (num in 1:10) {\n  if (num == 6) {\n    print("Target found, breaking!")\n    break\n  }\n  print(num)\n}\n# Prints numbers 1 through 5, then terminates',
  },
  {
    id: 'r-ops-35',
    round: 4,
    roundTitle: 'Round 4 — Operators & Control Flow',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is the next statement in R?',
    expectedKeypoints: [
      'Skips the remainder of the current loop iteration and advances immediately to the next cycle.',
      'Equivalent to `continue` in languages like Python, Java, C, and JavaScript.',
      'Commonly used to bypass unwanted items, missing values, or outliers during iteration.',
    ],
    modelAnswer:
      'The `next` statement in R skips the remaining code in the current iteration of a loop and immediately advances to the next iteration. It is the direct R equivalent of the `continue` keyword in Python, C, Java, and JavaScript. It is commonly used to bypass invalid inputs, missing values, or specific filter conditions without terminating the entire loop.',
    codeSnippet: 'for (i in 1:6) {\n  # Skip even numbers\n  if (i %% 2 == 0) {\n    next\n  }\n  print(paste("Odd number:", i))\n}\n# Prints: 1, 3, 5',
  },

  // ==========================================
  // ROUND 5: FUNCTIONS & FUNCTIONAL PROGRAMMING (Questions 36 - 45)
  // ==========================================
  {
    id: 'r-func-36',
    round: 5,
    roundTitle: 'Round 5 — Functions & Functional Programming',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do you create a function in R?',
    expectedKeypoints: [
      'Created using function(arg1, arg2, ...) { ... } and bound to a variable name.',
      'Functions are first-class citizens in R: can be passed as arguments, assigned to variables, and returned from other functions.',
      'The body contains expressions, and functions return the last evaluated expression by default or via explicit return().',
    ],
    modelAnswer:
      'In R, a function is created using the `function` keyword and assigned to an identifier with `<-`:\n`func_name <- function(arg1, arg2) { # body }`.\nIn R, functions are first-class objects, meaning they can be assigned to variables, stored in lists, passed into other functions as arguments, and returned from functions. R uses lexical scoping to resolve free variables.',
    codeSnippet: '# Custom function to calculate Body Mass Index (BMI)\ncalc_bmi <- function(weight_kg, height_m) {\n  bmi <- weight_kg / (height_m ^ 2)\n  return(bmi)\n}\n\ncalc_bmi(70, 1.75) # 22.85714',
  },
  {
    id: 'r-func-37',
    round: 5,
    roundTitle: 'Round 5 — Functions & Functional Programming',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are arguments in a function?',
    expectedKeypoints: [
      'Inputs passed into a function to parameterize its behavior.',
      'Positional arguments: matched based on the order in which they appear.',
      'Named arguments: matched by argument name (e.g., f(y = 10, x = 5)).',
      'Default arguments: parameters given fallback values that apply if omitted by caller.',
      'The ellipsis (...) argument allows passing a variable number of arbitrary arguments.',
    ],
    modelAnswer:
      'Arguments are parameters passed into a function to supply values needed for its computations. In R, function arguments can be matched in three ways:\n1. Exact name matching: `f(height = 1.8, weight = 75)`\n2. Partial name matching: R will match abbreviated argument names if unambiguous.\n3. Positional matching: Matched according to their order in the function signature.\nFunctions can also define default values that are used when callers omit those arguments.',
    codeSnippet: 'greet <- function(name, greeting = "Hello") {\n  paste0(greeting, ", ", name, "!")\n}\n\ngreet("Emma")               # Uses default: "Hello, Emma!"\ngreet("Emma", greeting = "Hi") # Named argument: "Hi, Emma!"',
  },
  {
    id: 'r-func-38',
    round: 5,
    roundTitle: 'Round 5 — Functions & Functional Programming',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a default argument in R?',
    expectedKeypoints: [
      'An argument initialized with a preset value in the function signature: function(x, method = "pearson").',
      'Makes parameters optional for the caller.',
      'Default expressions can even reference other arguments defined earlier in the signature (lazy evaluation).',
    ],
    modelAnswer:
      'A default argument in R is a function parameter that has a pre-assigned fallback value in its definition. If the caller does not supply that argument, the function automatically uses the default. Because R evaluates arguments lazily, default arguments can even be dynamic expressions referencing preceding parameters (e.g., `f <- function(x, y = length(x))`).',
    codeSnippet: 'calc_summary <- function(x, remove_na = TRUE) {\n  mean(x, na.rm = remove_na)\n}\n\nvals <- c(10, 20, NA, 40)\ncalc_summary(vals)                 # Defaults to remove_na = TRUE -> 23.33\ncalc_summary(vals, remove_na = FALSE) # NA',
  },
  {
    id: 'r-func-39',
    round: 5,
    roundTitle: 'Round 5 — Functions & Functional Programming',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do you return a value from a function in R?',
    expectedKeypoints: [
      'Explicit return: return(value) immediately exits and returns the specified object.',
      'Implicit return (idiomatic R): R automatically returns the value of the LAST evaluated expression in the function body.',
      'Returning multiple values: Pack them into a named list, as R functions can only return a single object.',
    ],
    modelAnswer:
      'In R, a function returns a value in two ways:\n1. Implicit return (idiomatic): R automatically returns the result of the last evaluated expression in the function body.\n2. Explicit return: Using the `return(value)` statement, which terminates function execution immediately and sends back the result.\nTo return multiple distinct values (e.g., summary statistics, p-values, coefficients), developers package them into a named list.',
    codeSnippet: '# Returning multiple values via a named list\nget_stats <- function(x) {\n  list(\n    mean = mean(x),\n    median = median(x),\n    sd = sd(x)\n  )\n}\n\nres <- get_stats(c(10, 20, 30, 40, 50))\nres$mean # 30\nres$sd   # 15.81139',
  },
  {
    id: 'r-func-40',
    round: 5,
    roundTitle: 'Round 5 — Functions & Functional Programming',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is an anonymous function in R?',
    expectedKeypoints: [
      'A function without a bound identifier/name, defined inline.',
      'Traditional syntax: function(x) x * 2.',
      'Modern R 4.1+ shorthand syntax: \\(x) x * 2.',
      'Commonly passed into higher-order functions like lapply(), sapply(), apply(), or purrr::map().',
    ],
    modelAnswer:
      'An anonymous function (or lambda) in R is a function defined inline without assigning it to a variable name. In earlier versions of R, they were written as `function(x) x * 2`. Starting in R 4.1.0, R introduced a clean native shorthand notation using a backslash: `\\(x) x * 2`. Anonymous functions are most frequently used as temporary callbacks passed into apply functions or `purrr::map()`.',
    codeSnippet: '# Classic syntax inside lapply\nlapply(1:3, function(x) x ^ 3)\n\n# Modern R 4.1+ shorthand \\(x)\nlapply(1:3, \\(x) x ^ 3)\n# Returns list(1, 8, 27)',
  },
  {
    id: 'r-func-41',
    round: 5,
    roundTitle: 'Round 5 — Functions & Functional Programming',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is recursion in R?',
    expectedKeypoints: [
      'A programming technique where a function calls itself to solve a smaller sub-instance of the same problem.',
      'Requires a base case to terminate execution and prevent infinite recursive loops.',
      'R has a call stack depth limit (options(expressions = 5000)) to prevent stack overflow.',
      'Examples include factorials, Fibonacci sequences, and tree traversals.',
    ],
    modelAnswer:
      'Recursion in R is a technique where a function calls itself directly or indirectly until it satisfies a designated base case. The base case stops further recursive calls and unwinds the call stack. While elegant for tree structures and mathematical definitions (like factorials or Fibonacci numbers), deep recursion in R should be used with caution because R is not optimized for tail-call recursion and can hit maximum expression recursion limits (`options()$expressions`).',
    codeSnippet: '# Recursive Factorial in R\nfactorial_r <- function(n) {\n  # Base case\n  if (n <= 1) {\n    return(1)\n  }\n  # Recursive call\n  return(n * factorial_r(n - 1))\n}\n\nfactorial_r(5) # 120',
  },
  {
    id: 'r-func-42',
    round: 5,
    roundTitle: 'Round 5 — Functions & Functional Programming',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are built-in functions in R?',
    expectedKeypoints: [
      'Pre-packaged functions available in base R packages without installing third-party libraries.',
      'Mathematical: sum(), mean(), median(), sd(), var(), min(), max(), abs(), sqrt(), log().',
      'Structural / Inspection: length(), dim(), nrow(), ncol(), str(), summary(), head(), tail().',
      'Sequences & Types: c(), seq(), rep(), typeof(), class(), is.na().',
    ],
    modelAnswer:
      'Built-in functions in R are pre-compiled functions available immediately in the base R installation (from packages like `base`, `stats`, `utils`, `graphics`). They cover fundamental operations:\n- Math & Stats: `sum()`, `mean()`, `median()`, `sd()`, `min()`, `max()`, `sqrt()`, `round()`\n- Data Inspection: `str()`, `summary()`, `head()`, `tail()`, `nrow()`, `ncol()`, `dim()`, `length()`\n- Vector Construction: `c()`, `seq()`, `rep()`\n- Diagnostics: `typeof()`, `class()`, `is.na()`, `is.null()`.',
    codeSnippet: 'v <- c(4, 9, 16, 25, 36)\n\nsqrt(v)       # c(2, 3, 4, 5, 6)\nsum(v)        # 90\nmean(v)       # 18\nrange(v)      # c(4, 36)\nlength(v)     # 5',
  },
  {
    id: 'r-func-43',
    round: 5,
    roundTitle: 'Round 5 — Functions & Functional Programming',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is the ellipsis (...) argument in R?',
    expectedKeypoints: [
      'Special argument token (...) that matches an arbitrary number of unnamed or named arguments.',
      'Used to pass extra arguments down to an internal wrapped function (e.g., passing na.rm = TRUE down to mean()).',
      'Can capture inputs inside a function into a list: args <- list(...).',
    ],
    modelAnswer:
      'The ellipsis (`...`), also known as the dot-dot-dot argument, allows an R function to accept an arbitrary, unspecified number of arguments. It serves two main purposes:\n1. Forwarding arguments: Passing optional parameters directly to an underlying function without manually listing every parameter (e.g., passing `na.rm` or graphical parameters down).\n2. Collecting arguments: Gathering any number of inputs into a list inside the function using `args <- list(...)`.',
    codeSnippet: 'my_plot_wrapper <- function(x, y, title, ...) {\n  plot(x, y, main = title, ...) # Passes col, pch, cex, etc. directly to plot\n}\n\n# Capturing ... into a list\ncustom_sum <- function(...) {\n  args <- list(...)\n  sum(unlist(args))\n}\ncustom_sum(1, 5, 10, 20) # 36',
  },
  {
    id: 'r-func-44',
    round: 5,
    roundTitle: 'Round 5 — Functions & Functional Programming',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'What is lazy evaluation in R?',
    expectedKeypoints: [
      'Function arguments in R are not evaluated until they are actively accessed/used in the function body.',
      'Arguments are passed as "promises", which store the expression and the environment where it was called.',
      'If an argument is never referenced during execution, any invalid expression or error passed to it is never evaluated.',
      'Enables default arguments that depend on other arguments evaluated earlier.',
    ],
    modelAnswer:
      'Lazy evaluation is a core feature of R where function arguments are not evaluated when the function is called; instead, they are evaluated only when and if they are first accessed inside the function body. In R’s internals, arguments are passed as "promises"—structures holding the unevaluated expression and its calling environment. If a branch skips using an argument, that expression is never executed, preventing unnecessary computations or errors.',
    codeSnippet: 'lazy_test <- function(a, b) {\n  if (a > 0) {\n    return(a * 2)\n  }\n  return(b)\n}\n\n# b is an invalid expression (10 / 0 error or undefined var),\n# but it will NOT throw an error because a > 0 is TRUE and b is never touched!\nlazy_test(5, stop("This error is never triggered!")) # 10',
  },
  {
    id: 'r-func-45',
    round: 5,
    roundTitle: 'Round 5 — Functions & Functional Programming',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'What is a closure in R?',
    expectedKeypoints: [
      'A function that retains access to its enclosing lexical environment, including variables created when the function was created.',
      'Consists of three components: arguments (formals()), body (body()), and environment (environment()).',
      'Used for function factories (functions that generate and return other configured functions).',
    ],
    modelAnswer:
      'A closure in R is a function that encloses the environment in which it was created. Even after the outer function has completed execution, the returned inner function retains access to the local variables of that outer scope. Every R function object has three components: `formals()` (its arguments), `body()` (its code), and `environment()` (the pointer to its lexical scope). Closures are often used to build function factories.',
    codeSnippet: '# Function factory returning a closure\npower_generator <- function(exponent) {\n  function(x) {\n    x ^ exponent\n  }\n}\n\nsquare <- power_generator(2)\ncube <- power_generator(3)\n\nsquare(4) # 16\ncube(4)   # 64',
  },

  // ==========================================
  // ROUND 6: DATA FRAMES & MANIPULATION (Questions 46 - 55)
  // ==========================================
  {
    id: 'r-df-46',
    round: 6,
    roundTitle: 'Round 6 — Data Frames & Manipulation (Base R & dplyr)',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do you create a data frame in R?',
    expectedKeypoints: [
      'Created using data.frame(col1 = vec1, col2 = vec2, ...).',
      'All column vectors must have the exact same length (or length 1 for recycling).',
      'stringsAsFactors = FALSE is default in R 4.0+ (previously defaulted to TRUE).',
      'tibble::tibble() is the modernized Tidyverse version with better printing and no row names.',
    ],
    modelAnswer:
      'You create a data frame in R using the `data.frame()` function, passing named vectors as arguments. Every column vector must have the same length (or length 1 to be recycled across all rows). Starting in R 4.0.0, `stringsAsFactors` defaults to `FALSE`, preventing character vectors from automatically converting to factors. In the Tidyverse, the `tibble()` function creates an enhanced data frame that prints compactly without coercing column names or row names.',
    codeSnippet: 'students_df <- data.frame(\n  id = 1:3,\n  name = c("Alex", "Brianna", "Chen"),\n  score = c(92, 85, 96),\n  passed = c(TRUE, TRUE, TRUE)\n)\n\nprint(students_df)',
  },
  {
    id: 'r-df-47',
    round: 6,
    roundTitle: 'Round 6 — Data Frames & Manipulation (Base R & dplyr)',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do you select specific columns from a data frame in R?',
    expectedKeypoints: [
      'Base R $ operator: df$col_name extracts a single column as a vector.',
      'Base R single bracket: df[, "col_name"] or df[, c("c1", "c2")] returns a data frame slice.',
      'dplyr select(): select(df, col1, col2) or select(df, starts_with("x")).',
      'Double bracket: df[["col_name"]] extracts raw column vector.',
    ],
    modelAnswer:
      'To select columns from a data frame in R:\n1. Base R `$` operator: `df$column_name` extracts that single column as a vector.\n2. Base R bracket notation: `df[, c("col1", "col2")]` or `df[c("col1", "col2")]` returns a subsetted data frame.\n3. dplyr `select()`: `df |> select(col1, col2)` provides an expressive syntax with helper functions like `starts_with()`, `ends_with()`, `contains()`, and `everything()`.',
    codeSnippet: '# Base R\nnames_vec <- students_df$name\nsub_df <- students_df[, c("name", "score")]\n\n# dplyr\nlibrary(dplyr)\nsub_df2 <- students_df |>\n  select(name, score)',
  },
  {
    id: 'r-df-48',
    round: 6,
    roundTitle: 'Round 6 — Data Frames & Manipulation (Base R & dplyr)',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do you filter rows in a data frame in R?',
    expectedKeypoints: [
      'Base R bracket filtering: df[condition, ] (e.g., df[df$score > 80, ]).',
      'Base R subset() function: subset(df, score > 80).',
      'dplyr filter(): filter(df, score > 80 & passed == TRUE).',
      'Handling NAs: base R bracket filtering keeps NA rows as all-NA rows unless na.rm or which() is used; dplyr::filter() automatically drops NA rows.',
    ],
    modelAnswer:
      'You can filter rows using:\n1. Base R bracket notation: `df[df$score >= 90, ]`. Note that any `NA` evaluation in base R bracket filtering outputs a row filled with `NA`s unless wrapped in `which()`: `df[which(df$score >= 90), ]`.\n2. Base R `subset()`: `subset(df, score >= 90)`.\n3. dplyr `filter()`: `df |> filter(score >= 90 & passed == TRUE)`. dplyr automatically drops rows that evaluate to `NA` or `FALSE`.',
    codeSnippet: '# 1. Base R with which()\nhigh_scores <- students_df[which(students_df$score >= 90), ]\n\n# 2. Base R subset()\nhigh_scores2 <- subset(students_df, score >= 90)\n\n# 3. dplyr filter()\nlibrary(dplyr)\nhigh_scores3 <- students_df |>\n  filter(score >= 90)',
  },
  {
    id: 'r-df-49',
    round: 6,
    roundTitle: 'Round 6 — Data Frames & Manipulation (Base R & dplyr)',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'How do you add a new column to a data frame in R?',
    expectedKeypoints: [
      'Base R $ assignment: df$new_col <- values.',
      'Base R bracket assignment: df[, "new_col"] <- values.',
      'dplyr mutate(): df |> mutate(new_col = expression).',
      'Base R transform(): transform(df, new_col = expression).',
    ],
    modelAnswer:
      'You can add a new column using:\n1. Base R `$` operator: `df$new_column <- values` directly appends or modifies a column in place.\n2. dplyr `mutate()`: `df <- df |> mutate(new_column = score * 1.1)`. `mutate()` allows defining multiple new columns in a single call, where subsequent columns can immediately reference columns created earlier in the same call.',
    codeSnippet: '# Base R\nstudents_df$grade_letter <- ifelse(students_df$score >= 90, "A", "B")\n\n# dplyr mutate()\nlibrary(dplyr)\nstudents_df <- students_df |>\n  mutate(\n    pct = score / 100,\n    curved_score = score + 5\n  )',
  },
  {
    id: 'r-df-50',
    round: 6,
    roundTitle: 'Round 6 — Data Frames & Manipulation (Base R & dplyr)',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'How do you sort or order a data frame in R?',
    expectedKeypoints: [
      'Base R order(): df[order(df$score), ] sorts ascending; df[order(-df$score), ] sorts descending.',
      'Multiple columns: df[order(df$dept, -df$salary), ].',
      'dplyr arrange(): df |> arrange(dept, desc(salary)).',
      'Difference between sort() and order(): sort() returns sorted vector values; order() returns the sorted row index permutation.',
    ],
    modelAnswer:
      'In Base R, you sort a data frame using the `order()` function, which returns the sorted index vector of row positions: `df[order(df$score), ]` for ascending order, or `df[order(-df$score), ]` (or `decreasing = TRUE`) for descending order.\nIn dplyr, you use `arrange()`: `df |> arrange(desc(score))`. Multiple columns can be chained: `df |> arrange(department, desc(salary))`.',
    codeSnippet: '# Base R\nsorted_base <- students_df[order(-students_df$score), ]\n\n# dplyr arrange()\nlibrary(dplyr)\nsorted_dplyr <- students_df |>\n  arrange(desc(score))',
  },
  {
    id: 'r-df-51',
    round: 6,
    roundTitle: 'Round 6 — Data Frames & Manipulation (Base R & dplyr)',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'How do you merge or join two data frames in R?',
    expectedKeypoints: [
      'Base R merge(): merge(x, y, by = "key_col", all = FALSE) for inner join; all = TRUE for full outer join; all.x = TRUE for left join; all.y = TRUE for right join.',
      'dplyr joins: inner_join(), left_join(), right_join(), full_join(), semi_join(), anti_join().',
      'Specifying join keys: by = "id" or by = join_by(user_id == account_id).',
    ],
    modelAnswer:
      'Data frames are merged using:\n1. Base R `merge()`:\n   - Inner Join: `merge(df1, df2, by = "id")`\n   - Left Join: `merge(df1, df2, by = "id", all.x = TRUE)`\n   - Full Outer Join: `merge(df1, df2, by = "id", all = TRUE)`\n2. dplyr Join Verbs:\n   - `left_join(df1, df2, by = "id")`: Keeps all rows from left.\n   - `inner_join(df1, df2, by = "id")`: Keeps matches only.\n   - `anti_join(df1, df2, by = "id")`: Returns rows in df1 with NO match in df2.',
    codeSnippet: 'df_a <- data.frame(id = 1:3, name = c("Ann", "Bob", "Cal"))\ndf_b <- data.frame(id = c(2, 3, 4), dept = c("HR", "IT", "Mkt"))\n\n# Base R Left Join\nmerged_base <- merge(df_a, df_b, by = "id", all.x = TRUE)\n\n# dplyr Left Join\nlibrary(dplyr)\nmerged_dplyr <- left_join(df_a, df_b, by = "id")',
  },
  {
    id: 'r-df-52',
    round: 6,
    roundTitle: 'Round 6 — Data Frames & Manipulation (Base R & dplyr)',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do you remove duplicate rows from a data frame in R?',
    expectedKeypoints: [
      'Base R unique(): unique(df) returns only distinct rows.',
      'Base R duplicated(): df[!duplicated(df), ] filters out duplicates.',
      'dplyr distinct(): df |> distinct() or df |> distinct(col1, .keep_all = TRUE).',
    ],
    modelAnswer:
      'To remove duplicates:\n1. Base R `unique()`: `clean_df <- unique(df)` removes all duplicate rows across all columns.\n2. Base R `duplicated()`: `df[!duplicated(df), ]` evaluates a logical vector of duplicates and keeps unique occurrences.\n3. dplyr `distinct()`: `df |> distinct()` removes duplicates across all columns; `df |> distinct(email, .keep_all = TRUE)` removes duplicates based on a specific column while retaining the rest of the columns.',
    codeSnippet: 'df_with_dups <- data.frame(\n  id = c(1, 1, 2, 3),\n  name = c("Tom", "Tom", "Jerry", "Spike")\n)\n\n# Base R\nunique_base <- unique(df_with_dups)\n\n# dplyr\nlibrary(dplyr)\nunique_dplyr <- df_with_dups |>\n  distinct(id, .keep_all = TRUE)',
  },
  {
    id: 'r-df-53',
    round: 6,
    roundTitle: 'Round 6 — Data Frames & Manipulation (Base R & dplyr)',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is the dplyr package, and what are its core verbs?',
    expectedKeypoints: [
      'dplyr is part of the Tidyverse, providing a grammar of data manipulation.',
      'select(): Pick columns by name.',
      'filter(): Pick rows matching logical criteria.',
      'mutate(): Add new columns or transform existing ones.',
      'summarize() / summarise(): Aggregate multiple values into a single summary statistic.',
      'arrange(): Reorder rows.',
      'group_by(): Group rows by one or more categorical variables for split-apply-combine workflows.',
    ],
    modelAnswer:
      'dplyr is the premier data manipulation package in R, developed by Hadley Wickham and the Posit team as part of the Tidyverse. It provides a consistent "grammar of data manipulation" designed around five core verbs:\n1. `select()`: Subsets variables/columns.\n2. `filter()`: Subsets observations/rows based on logical conditions.\n3. `mutate()`: Creates new calculated columns or transforms existing ones.\n4. `arrange()`: Orders rows according to one or more variables.\n5. `summarize()`: Collapses groups into single-row aggregate metrics (mean, sum, count).\nPaired with `group_by()`, it provides a seamless split-apply-combine workflow.',
    codeSnippet: 'library(dplyr)\n\nmtcars |>\n  group_by(cyl) |>\n  summarize(\n    count = n(),\n    mean_hp = mean(hp),\n    mean_mpg = mean(mpg)\n  ) |>\n  arrange(desc(mean_mpg))',
  },
  {
    id: 'r-df-54',
    round: 6,
    roundTitle: 'Round 6 — Data Frames & Manipulation (Base R & dplyr)',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is the pipe operator (%>%) vs native pipe (|>) in R?',
    expectedKeypoints: [
      'Magrittr pipe (%>%) introduced by magrittr/dplyr to chain operations from left to right: x %>% f() becomes f(x).',
      'Native pipe (|>) introduced in base R 4.1.0, requiring no external packages.',
      'Differences: Native pipe |> has less function call overhead; magrittr pipe allows dot placeholder anywhere (df %>% lm(y ~ x, data = .)), while base R pipe uses _ placeholder in R 4.2+ (df |> lm(y ~ x, data = _)).',
    ],
    modelAnswer:
      'The pipe operator passes the result of the left-hand expression as the first argument to the right-hand function, turning nested code `h(g(f(x)))` into a readable pipeline: `x |> f() |> g() |> h()`.\n- Magrittr pipe (`%>%`): The original pipe from the `magrittr` package (and Tidyverse). It supports using the dot `.` anywhere in the target function signature.\n- Native pipe (`|>`): Introduced in base R 4.1.0. It requires zero third-party dependencies and runs faster with lower overhead. In R 4.2.0+, it introduced the underscore `_` as a placeholder for named arguments.',
    codeSnippet: '# Native pipe |> (Base R 4.1+)\niris |>\n  subset(Species == "virginica") |>\n  head(3)\n\n# Placeholder in R 4.2+\n# mtcars |> lm(mpg ~ wt, data = _)',
  },
  {
    id: 'r-df-55',
    round: 6,
    roundTitle: 'Round 6 — Data Frames & Manipulation (Base R & dplyr)',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'How do you calculate summary statistics by group in R?',
    expectedKeypoints: [
      'Base R aggregate(): aggregate(score ~ dept, data = df, FUN = mean).',
      'Base R tapply(): tapply(df$score, df$dept, mean).',
      'dplyr group_by() + summarize(): df |> group_by(dept) |> summarize(avg = mean(score), total = n()).',
      'data.table syntax: dt[, .(avg = mean(score)), by = dept].',
    ],
    modelAnswer:
      'You can calculate grouped summary statistics using:\n1. Base R `aggregate()`: `aggregate(salary ~ department, data = df, FUN = mean)` using formula notation.\n2. Base R `tapply()`: `tapply(df$salary, df$department, mean)`.\n3. dplyr `group_by()` + `summarize()`: The most readable and flexible method, supporting multiple summary metrics simultaneously.',
    codeSnippet: '# 1. Base R aggregate\nagg_base <- aggregate(mpg ~ cyl, data = mtcars, FUN = mean)\n\n# 2. dplyr group_by + summarize\nlibrary(dplyr)\nagg_dplyr <- mtcars |>\n  group_by(cyl) |>\n  summarise(\n    avg_mpg = mean(mpg),\n    med_mpg = median(mpg),\n    count = n(),\n    .groups = "drop"\n  )',
  },

  // ==========================================
  // ROUND 7: THE APPLY FAMILY (Questions 56 - 65)
  // ==========================================
  {
    id: 'r-apply-56',
    round: 7,
    roundTitle: 'Round 7 — The Apply Family & Functional Iteration',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is the apply family in R?',
    expectedKeypoints: [
      'A collection of higher-order built-in functions that apply a function over components of arrays, matrices, lists, or data frames without explicit for loops.',
      'Members include: apply, lapply, sapply, tapply, mapply, vapply, rapply.',
      'Provide concise, idiomatic, and memory-efficient functional iteration in R.',
    ],
    modelAnswer:
      'The apply family in R is a collection of built-in higher-order functions designed to iteratively apply a specified function over matrices, arrays, lists, or data frames without writing explicit `for` loops. They embody functional programming in R. The main functions in the family are `apply()` (for matrices/arrays across dimensions), `lapply()` (returns a list), `sapply()` (simplified apply), `vapply()` (type-safe apply), `tapply()` (grouped by factors), and `mapply()` (multivariate apply over multiple inputs in parallel).',
  },
  {
    id: 'r-apply-57',
    round: 7,
    roundTitle: 'Round 7 — The Apply Family & Functional Iteration',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is the apply() function in R?',
    expectedKeypoints: [
      'Applies a function across the margins (rows or columns) of a 2D matrix or multidimensional array.',
      'Syntax: apply(X, MARGIN, FUN, ...).',
      'MARGIN = 1 operates across rows (row-wise).',
      'MARGIN = 2 operates across columns (column-wise).',
      'MARGIN = c(1, 2) operates across individual elements in higher dimensions.',
    ],
    modelAnswer:
      '`apply()` is designed for matrices and arrays. Its signature is `apply(X, MARGIN, FUN, ...)`. \n- `MARGIN = 1` applies `FUN` row-by-row.\n- `MARGIN = 2` applies `FUN` column-by-column.\nFor example, `apply(mat, 2, mean)` calculates the mean of each column. Note: For basic row/column sums and means, optimized functions like `rowSums()`, `colSums()`, `rowMeans()`, and `colMeans()` are even faster than `apply()`.',
    codeSnippet: 'mat <- matrix(1:9, nrow = 3, ncol = 3)\n# Row means (MARGIN = 1)\nrow_averages <- apply(mat, 1, mean)\n\n# Column sums (MARGIN = 2)\ncol_totals <- apply(mat, 2, sum)\n# Result: c(6, 15, 24)',
  },
  {
    id: 'r-apply-58',
    round: 7,
    roundTitle: 'Round 7 — The Apply Family & Functional Iteration',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is the lapply() function in R?',
    expectedKeypoints: [
      'Applies a function over a list or vector and ALWAYS returns a list of the same length.',
      'Syntax: lapply(X, FUN, ...).',
      'Works on data frames because data frames are internally lists of column vectors.',
      'Guarantees list return type regardless of output shape.',
    ],
    modelAnswer:
      '`lapply()` stands for "list apply". It applies a function to each element of a list or vector and ALWAYS returns a list of the exact same length. Because a data frame in R is internally a list of column vectors, `lapply(df, is.numeric)` or `lapply(df, mean)` evaluates the function across every column and returns a list of results.',
    codeSnippet: 'names_list <- list("alpha", "beta", "gamma")\nupper_list <- lapply(names_list, toupper)\n# Returns a list: list("ALPHA", "BETA", "GAMMA")\n\n# Over numeric vector\nroots <- lapply(c(16, 25, 36), sqrt)\n# Returns a list of 3 numeric values',
  },
  {
    id: 'r-apply-59',
    round: 7,
    roundTitle: 'Round 7 — The Apply Family & Functional Iteration',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is the sapply() function in R?',
    expectedKeypoints: [
      'Stands for "simplified apply".',
      'Wrapper around lapply() that attempts to simplify the returned list into a vector or matrix when possible.',
      'If each element returns a scalar, it returns an atomic vector.',
      'If each element returns a vector of the same length > 1, it returns a matrix.',
      'Caveat: If results have inconsistent lengths, it silently falls back to returning a list, which can cause subtle bugs.',
    ],
    modelAnswer:
      '`sapply()` stands for "simplified apply". It works identically to `lapply()`, but automatically simplifies the output structure: if every function call returns a scalar of the same type, `sapply()` converts the result into an atomic vector; if each returns a vector of uniform length `k > 1`, it outputs a matrix; if lengths or types vary, it falls back to returning a list. While convenient in interactive analysis, this dynamic return type makes it risky in production packages.',
    codeSnippet: '# sapply simplifies to a vector\nroots_vec <- sapply(c(16, 25, 36), sqrt)\n# Returns numeric vector: c(4, 5, 6)\n\n# sapply on a data frame to check column classes\ncol_types <- sapply(iris, class)\n# Returns named character vector',
  },
  {
    id: 'r-apply-60',
    round: 7,
    roundTitle: 'Round 7 — The Apply Family & Functional Iteration',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is the difference between lapply() and sapply()?',
    expectedKeypoints: [
      'Return type guarantee: lapply() always returns a list; sapply() simplifies the result to a vector or matrix when possible.',
      'Predictability: lapply() is strictly deterministic in its return type; sapply() return type depends on data values and output lengths.',
      'Type safety: In production scripts and packages, vapply() or lapply() is preferred over sapply() to avoid silent type-coercion bugs.',
    ],
    modelAnswer:
      'The difference between `lapply()` and `sapply()` lies in the returned data structure:\n- `lapply()` ALWAYS returns a list, regardless of whether the output values are scalars or vectors.\n- `sapply()` attempts to simplify the result into an atomic vector or matrix whenever all returned elements have identical dimensions.\nIn production code and automated pipelines, `lapply()` (or type-safe `vapply()`) is preferred because `sapply()`’s variable return type can trigger unexpected runtime errors if an empty vector or variable-length output is encountered.',
    codeSnippet: 'nums <- 1:3\n\nres_lapply <- lapply(nums, function(x) x * 10)\n# Type: list of 3 elements\n\nres_sapply <- sapply(nums, function(x) x * 10)\n# Type: atomic numeric vector c(10, 20, 30)',
  },
  {
    id: 'r-apply-61',
    round: 7,
    roundTitle: 'Round 7 — The Apply Family & Functional Iteration',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is the tapply() function in R?',
    expectedKeypoints: [
      'Stands for "table apply".',
      'Applies a function to subsets of a numeric vector broken down by one or more categorical factor variables.',
      'Syntax: tapply(X, INDEX, FUN, ...).',
      'Useful for quick group-by calculations in base R without external libraries.',
    ],
    modelAnswer:
      '`tapply()` stands for "table apply" or "tagged apply". It applies a function to subsets of a vector grouped by one or more factor (categorical) variables. Its syntax is `tapply(X, INDEX, FUN, ...)`. For example, `tapply(mtcars$mpg, mtcars$cyl, mean)` computes the mean miles-per-gallon broken down by cylinder count, returning an array with categories as names.',
    codeSnippet: '# Mean Sepal.Length grouped by Species in iris dataset\nspecies_means <- tapply(iris$Sepal.Length, iris$Species, mean)\nprint(species_means)\n#     setosa versicolor  virginica \n#      5.006      5.936      6.588',
  },
  {
    id: 'r-apply-62',
    round: 7,
    roundTitle: 'Round 7 — The Apply Family & Functional Iteration',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is the mapply() function in R?',
    expectedKeypoints: [
      'Stands for "multivariate apply".',
      'A vectorized version of mapply that applies a function in parallel across multiple vector arguments.',
      'Syntax: mapply(FUN, ..., MoreArgs = NULL, SIMPLIFY = TRUE).',
      'Recycles vector arguments to match the longest vector.',
    ],
    modelAnswer:
      '`mapply()` stands for "multivariate apply". It is a vectorized version of `sapply()` that evaluates a function by stepping in parallel through multiple vector or list arguments simultaneously. For example, calling `mapply(rep, 1:4, 4:1)` calls `rep(1, 4)`, then `rep(2, 3)`, `rep(3, 2)`, and `rep(4, 1)`. Non-vectorized constant arguments can be passed via `MoreArgs = list(...)`.',
    codeSnippet: '# Parallel repetition\nres <- mapply(rep, x = 1:4, times = 4:1)\n# [[1]] 1 1 1 1\n# [[2]] 2 2 2\n# [[3]] 3 3\n# [[4]] 4\n\n# Custom multivariate calculation\ncalc <- mapply(function(a, b, c) (a + b) * c, a = 1:3, b = 4:6, c = 2)\n# Evaluates: (1+4)*2=10, (2+5)*2=14, (3+6)*2=18',
  },
  {
    id: 'r-apply-63',
    round: 7,
    roundTitle: 'Round 7 — The Apply Family & Functional Iteration',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'What is the vapply() function, and why is it preferred over sapply() in packages?',
    expectedKeypoints: [
      'vapply(X, FUN, FUN.VALUE, ...) requires specifying the expected return type and structure via FUN.VALUE.',
      'Throws an immediate explicit error if the output does not match FUN.VALUE (strict type safety).',
      'Faster than sapply() because R pre-allocates memory matching FUN.VALUE rather than guessing.',
      'Recommended by CRAN policies and Hadley Wickham for package development.',
    ],
    modelAnswer:
      '`vapply()` is a type-safe version of `sapply()`. It takes a mandatory third argument, `FUN.VALUE`, which specifies the exact return type and dimensions expected from each function call. If a call produces an unexpected type or dimension, `vapply()` immediately throws a descriptive error instead of silently falling back to a list. Because the output structure is known in advance, R pre-allocates memory upfront, making `vapply()` faster and completely robust in production package code.',
    codeSnippet: 'vals <- list(a = 1:5, b = 6:10, c = 11:15)\n\n# Strictly expects a single numeric scalar (numeric(1))\nmeans <- vapply(vals, mean, FUN.VALUE = numeric(1))\nprint(means)\n#  a  b  c \n#  3  8 13',
  },
  {
    id: 'r-apply-64',
    round: 7,
    roundTitle: 'Round 7 — The Apply Family & Functional Iteration',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'How do you replace loops using purrr in modern R?',
    expectedKeypoints: [
      'purrr is the Tidyverse package for functional programming, replacing apply functions with consistent syntax.',
      'map(): Returns a list (like lapply).',
      'map_dbl(), map_chr(), map_int(), map_lgl(): Return typed atomic vectors (like vapply).',
      'map_dfr(), map_dfc(): Row-bind or column-bind results into a data frame.',
      'Compact lambda syntax using \\(x) or formula syntax ~ .x * 2.',
    ],
    modelAnswer:
      'The `purrr` package modernizes functional iteration in R. Instead of memorizing subtle differences among the apply family, `purrr` provides typed functions with consistent arguments:\n- `map()`: Always returns a list.\n- `map_dbl()`, `map_int()`, `map_chr()`, `map_lgl()`: Always return atomic vectors of the specified type.\n- `map_dfr()` / `list_rbind()`: Automatically binds iteration results into a single data frame.\n`purrr` also integrates cleanly with pipes and anonymous functions (`\\(x) ...`).',
    codeSnippet: 'library(purrr)\n\nnumbers <- list(a = c(1, 2, 3), b = c(10, 20, 30))\n\n# Type-safe iteration returning numeric vector\nmeans <- map_dbl(numbers, mean)\n#   a    b \n# 2.0 20.0',
  },
  {
    id: 'r-apply-65',
    round: 7,
    roundTitle: 'Round 7 — The Apply Family & Functional Iteration',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'When should you use vectorized operations instead of apply functions?',
    expectedKeypoints: [
      'Native vectorized operations (+, *, sqrt(), log(), colSums()) are implemented directly in compiled C / Fortran and are 10x-100x faster than apply().',
      'apply() and lapply() are still R-level loops under the hood; they are convenient abstractions, not C-level SIMD operations.',
      'Always prefer native vectorized functions when available, reserving apply/purrr for non-vectorized custom logic or nested data structures.',
    ],
    modelAnswer:
      'You should always prefer native vectorized functions whenever they exist because they run compiled C/Fortran code with minimal overhead. The apply family functions are still loops under the hood—they eliminate the visual boilerplate of `for` loops, but they still invoke the R evaluation engine for each element. For instance, `colMeans(mat)` or `rowSums(mat)` is significantly faster than `apply(mat, 2, mean)` or `apply(mat, 1, sum)`. Use apply and purrr when applying custom, multi-step functions or operating across heterogeneous lists and nested data frames.',
  },

  // ==========================================
  // ROUND 8: STRINGS & DATES (Questions 66 - 75)
  // ==========================================
  {
    id: 'r-str-66',
    round: 8,
    roundTitle: 'Round 8 — String Handling, Regex & Date-Time Operations',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do you concatenate strings in R?',
    expectedKeypoints: [
      'paste(): Concatenates strings with a default space separator (sep = " ").',
      'paste0(): Concatenates strings with no separator (equivalent to paste(..., sep = "")).',
      'collapse argument: Flattens a vector of strings into a single scalar string.',
      'stringr::str_c(): Tidyverse alternative with stricter NA propagation.',
    ],
    modelAnswer:
      'Strings are concatenated using `paste()` and `paste0()`:\n- `paste(...)`: Joins strings with a default separator of a single space (`sep = " "`).\n- `paste0(...)`: Concatenates strings with no separator (`sep = ""`).\nTo collapse an entire vector of strings into a single combined string, use the `collapse` argument: `paste(c("A", "B", "C"), collapse = "-")` returns `"A-B-C"`.',
    codeSnippet: 'first <- "Data"\nlast <- "Science"\n\npaste(first, last)              # "Data Science" (space default)\npaste0(first, last)             # "DataScience"\npaste(c("R", "Python", "SQL"), collapse = ", ") # "R, Python, SQL"',
  },
  {
    id: 'r-str-67',
    round: 8,
    roundTitle: 'Round 8 — String Handling, Regex & Date-Time Operations',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do you find the length and number of characters in a string in R?',
    expectedKeypoints: [
      'nchar(): Counts the number of characters in a string (e.g., nchar("Data") = 4).',
      'length(): Returns the number of elements in the vector, NOT character count (e.g., length("Data") = 1).',
      'stringr::str_length(): Tidyverse alternative.',
    ],
    modelAnswer:
      'In R, you must distinguish between `nchar()` and `length()`:\n- `nchar(x)` counts the number of characters within each string element: `nchar("Hello")` returns `5`.\n- `length(x)` counts the number of elements in the vector: `length("Hello")` returns `1` because it is a character vector of length 1.',
    codeSnippet: 'text <- c("R", "Programming", "Language")\n\nnchar(text)   # c(1, 11, 8) (character counts)\nlength(text)  # 3 (vector length)',
  },
  {
    id: 'r-str-68',
    round: 8,
    roundTitle: 'Round 8 — String Handling, Regex & Date-Time Operations',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do you extract a substring in R?',
    expectedKeypoints: [
      'substr(x, start, stop): Extracts or replaces characters from position start to stop (1-indexed).',
      'substring(x, first, last): Similar to substr but recycles start/stop vectors.',
      'stringr::str_sub(x, start, end): Supports negative indices to count from the end of the string.',
    ],
    modelAnswer:
      'You extract substrings using `substr(x, start, stop)` or `substring()`. In base R, positions are 1-indexed and inclusive. For example, `substr("MachineLearning", 1, 7)` returns `"Machine"`. In the Tidyverse, `stringr::str_sub()` is popular because it supports negative indices to count backwards from the end (e.g., `str_sub("data.csv", -3, -1)` returns `"csv"`).',
    codeSnippet: 'txt <- "Bioinformatics"\nsubstr(txt, start = 1, stop = 3) # "Bio"\n\n# Modifying via substr\nx <- "apple"\nsubstr(x, 1, 1) <- "A"\nprint(x) # "Apple"',
  },
  {
    id: 'r-str-69',
    round: 8,
    roundTitle: 'Round 8 — String Handling, Regex & Date-Time Operations',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is the difference between grep() and grepl() in R?',
    expectedKeypoints: [
      'grep(pattern, x): Returns the integer indices of matching elements (or values if value = TRUE).',
      'grepl(pattern, x): Returns a logical vector (TRUE / FALSE) indicating matches.',
      'grepl is used for filtering data frames (e.g., df[grepl("^A", df$name), ]).',
      'Both support Perl-compatible regular expressions (perl = TRUE) and fixed string matching (fixed = TRUE).',
    ],
    modelAnswer:
      'The difference between `grep()` and `grepl()` is their return format:\n- `grep(pattern, x)` returns the integer indices where matches occur (e.g., `c(1, 4)`). If `value = TRUE`, it returns the actual matching strings.\n- `grepl(pattern, x)` (grep logical) returns a logical vector of booleans (`TRUE` or `FALSE`) of the exact same length as `x`.\n`grepl()` is commonly used inside `filter()` or row subsetting expressions.',
    codeSnippet: 'fruits <- c("apple", "banana", "pineapple", "cherry")\n\ngrep("apple", fruits)        # c(1, 3) (integer positions)\ngrep("apple", fruits, value = TRUE) # c("apple", "pineapple")\n\ngrepl("apple", fruits)       # c(TRUE, FALSE, TRUE, FALSE)',
  },
  {
    id: 'r-str-70',
    round: 8,
    roundTitle: 'Round 8 — String Handling, Regex & Date-Time Operations',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is the difference between sub() and gsub() in R?',
    expectedKeypoints: [
      'sub(pattern, replacement, x): Replaces only the FIRST occurrence of pattern in each string.',
      'gsub(pattern, replacement, x): Replaces ALL (global) occurrences of pattern in each string.',
      'Both take regular expressions by default unless fixed = TRUE.',
    ],
    modelAnswer:
      '`sub()` and `gsub()` perform pattern substitution in strings:\n- `sub()` replaces only the first occurrence of the pattern in each string.\n- `gsub()` (global substitution) replaces ALL occurrences of the pattern across the entire string.\nBoth functions support regex by default or literal substring matching with `fixed = TRUE`.',
    codeSnippet: 'text <- "cat and cat and cat"\n\nsub("cat", "dog", text)   # "dog and cat and cat" (first occurrence only)\ngsub("cat", "dog", text)  # "dog and dog and dog" (all occurrences)',
  },
  {
    id: 'r-str-71',
    round: 8,
    roundTitle: 'Round 8 — String Handling, Regex & Date-Time Operations',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is the stringr package in R?',
    expectedKeypoints: [
      'Part of the Tidyverse, providing a consistent, clean API for string manipulation.',
      'All functions start with the prefix `str_` (str_detect, str_replace, str_split, str_trim, str_extract).',
      'First argument is always the string vector (pipe-friendly).',
      'Consistent handling of NA values and encoding.',
    ],
    modelAnswer:
      '`stringr` is a modern Tidyverse package built on top of the `stringi` C library. It provides a cohesive, clean interface for string operations where every function starts with the `str_` prefix: `str_detect()` (like grepl), `str_replace()` / `str_replace_all()` (like sub/gsub), `str_extract()`, `str_split()`, `str_trim()`, and `str_to_lower()`. All functions take the data vector as their first argument, making them ideal for piping.',
    codeSnippet: 'library(stringr)\n\ntext <- "  Customer ID: #48291  "\nclean_id <- text |>\n  str_trim() |>\n  str_extract("\\\\d+") # Extracts digits: "48291"',
  },
  {
    id: 'r-str-72',
    round: 8,
    roundTitle: 'Round 8 — String Handling, Regex & Date-Time Operations',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'How do you handle dates in R?',
    expectedKeypoints: [
      'Date class: Stores dates as integer days since January 1, 1970 (UNIX epoch).',
      'Conversion: as.Date("2026-10-08", format = "%Y-%m-%d").',
      'Current date: Sys.Date().',
      'Date arithmetic: Adding an integer adds days (e.g., Sys.Date() + 7). Difference creates difftime object.',
      'Format codes: %Y (4-digit year), %m (month 01-12), %d (day 01-31).',
    ],
    modelAnswer:
      'In R, calendar dates without times are represented using the `Date` class. Under the hood, they are stored as the number of days since the Unix epoch (January 1, 1970). You parse character strings into dates using `as.Date(x, format = "%Y-%m-%d")`. You can perform direct arithmetic on dates (e.g., adding 7 adds seven days), and subtracting two dates produces a `difftime` object representing the elapsed duration.',
    codeSnippet: 'today <- Sys.Date()\nprint(today)\n\npast_date <- as.Date("2026-01-01")\ndays_elapsed <- today - past_date\nprint(days_elapsed) # Time difference in days\n\n# Date formatting\nformatted <- format(today, "%B %d, %Y") # e.g. "October 08, 2026"',
  },
  {
    id: 'r-str-73',
    round: 8,
    roundTitle: 'Round 8 — String Handling, Regex & Date-Time Operations',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is the difference between POSIXct and POSIXlt in R?',
    expectedKeypoints: [
      'Both represent calendar dates with times (timestamps).',
      'POSIXct: Stores timestamps as a single numeric value (seconds since Jan 1, 1970 UTC). Ideal for data frames and performance.',
      'POSIXlt: Stores timestamps as a named list of components (sec, min, hour, mday, mon, year, wday). Useful for inspecting specific date parts, but uses more memory.',
      'Sys.time() returns POSIXct by default.',
    ],
    modelAnswer:
      'R provides two classes for date-times with time zones:\n- `POSIXct` (calendar time): Stores date-time as a single continuous numeric value representing seconds since the 1970 epoch. It is compact, fast, and the standard representation for columns in data frames.\n- `POSIXlt` (local time): Stores date-time as a named list of nine human-readable parts (seconds, minutes, hours, day of month, month [0-11], year [since 1900], weekday). It allows extracting individual parts directly (e.g., `lt$hour`), but requires significantly more memory.',
    codeSnippet: 'now_ct <- Sys.time() # POSIXct\ntypeof(now_ct) # "double"\n\nnow_lt <- as.POSIXlt(now_ct) # POSIXlt\nnow_lt$hour # Returns current hour directly\nnow_lt$year + 1900 # Current 4-digit year',
  },
  {
    id: 'r-str-74',
    round: 8,
    roundTitle: 'Round 8 — String Handling, Regex & Date-Time Operations',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is the lubridate package, and why is it used?',
    expectedKeypoints: [
      'Tidyverse package designed to make working with dates and times intuitive.',
      'Parsing functions: ymd(), mdy(), dmy(), ymd_hms() automatically parse dates without manual format strings.',
      'Accessors: year(), month(), day(), hour(), minute(), wday().',
      'Time arithmetic: Periods (days(1), months(3)) and Durations (ddays(1)).',
    ],
    modelAnswer:
      '`lubridate` is a Tidyverse package that simplifies date and time manipulation in R. Parsing dates in base R requires verbose format strings (`%Y-%m-%d`), whereas `lubridate` provides intuitive helpers like `ymd()`, `mdy()`, and `dmy_hms()` that automatically parse dates based on character order. It also provides helper functions for extracting date components (`year()`, `month()`, `wday()`), handling time zones (`with_tz()`), and performing calendar arithmetic using periods (`today() + months(3)`).',
    codeSnippet: 'library(lubridate)\n\n# Intuitive parsing\nd1 <- ymd("2026-10-08")\nd2 <- mdy("10/08/2026")\n\n# Accessors\nyear(d1)   # 2026\nmonth(d1, label = TRUE) # Oct\nwday(d1, label = TRUE)  # Thu\n\n# Period arithmetic\nfuture_date <- d1 + months(6)',
  },
  {
    id: 'r-str-75',
    round: 8,
    roundTitle: 'Round 8 — String Handling, Regex & Date-Time Operations',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'How do you extract regular expression matches in R?',
    expectedKeypoints: [
      'regexpr() / gregexpr(): Find starting positions and match lengths of patterns.',
      'regmatches(): Extracts matched text using output of regexpr/gregexpr.',
      'stringr::str_extract() / str_extract_all(): Clean high-level extraction.',
      'stringr::str_match(): Captures regex capture groups into matrix columns.',
    ],
    modelAnswer:
      'In Base R, you extract matches using `regexpr()` (for first match) or `gregexpr()` (for all matches) combined with `regmatches()`:\n`matches <- regmatches(text, regexpr("\\\\d+", text))`.\nIn modern R with `stringr`, you use `str_extract()` to get the first match, `str_extract_all()` to get all matches, or `str_match()` to extract matched regex capture groups directly into a structured character matrix.',
    codeSnippet: 'library(stringr)\n\ntext <- "Order #982 on 2026-05-12 for $450"\n\n# Extract first number\norder_id <- str_extract(text, "\\\\d+") # "982"\n\n# Capture groups (order and price)\nparts <- str_match(text, "Order #(\\\\d+).*for \\\\$(\\\\d+)")\n# parts[, 2] is "982", parts[, 3] is "450"',
  },

  // ==========================================
  // ROUND 9: STATISTICS & MODELING (Questions 76 - 85)
  // ==========================================
  {
    id: 'r-stat-76',
    round: 9,
    roundTitle: 'Round 9 — Statistics, Modeling & Machine Learning with R',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do you calculate mean, median, mode, variance, and standard deviation in R?',
    expectedKeypoints: [
      'mean(x, na.rm = TRUE), median(x, na.rm = TRUE).',
      'var(x) computes sample variance, sd(x) computes sample standard deviation.',
      'R does NOT have a built-in mode() function for statistical mode (mode() returns the storage mode).',
      'Statistical mode is computed using which.max(table(x)) or a custom function.',
      'na.rm = TRUE must be passed if data contains NA values.',
    ],
    modelAnswer:
      'In R, summary statistics are calculated with:\n- `mean(x, na.rm = TRUE)`: Arithmetic mean\n- `median(x, na.rm = TRUE)`: Middle value\n- `var(x, na.rm = TRUE)`: Sample variance ($s^2$ with $n-1$ denominator)\n- `sd(x, na.rm = TRUE)`: Sample standard deviation\nImportantly, base R does NOT have a built-in statistical mode function—calling `mode(x)` inspects internal object storage mode. The statistical mode is calculated using `names(which.max(table(x)))`.',
    codeSnippet: 'vals <- c(10, 20, 20, 30, 40, NA)\n\nmean(vals, na.rm = TRUE)   # 24\nmedian(vals, na.rm = TRUE) # 20\nsd(vals, na.rm = TRUE)     # 11.40175\n\n# Finding statistical mode\nstat_mode <- function(x) {\n  tbl <- table(na.omit(x))\n  names(which.max(tbl))\n}\nstat_mode(vals) # "20"',
  },
  {
    id: 'r-stat-77',
    round: 9,
    roundTitle: 'Round 9 — Statistics, Modeling & Machine Learning with R',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'How do you calculate correlation and covariance in R?',
    expectedKeypoints: [
      'cor(x, y, method = "pearson"): Pearson (default), Spearman, or Kendall correlation.',
      'cov(x, y): Covariance calculation.',
      'Handling NAs: use = "complete.obs" or "pairwise.complete.obs".',
      'Testing significance: cor.test(x, y) returns t-statistic, p-value, and confidence interval.',
    ],
    modelAnswer:
      'Correlation and covariance are computed using `cor()` and `cov()`:\n- `cor(x, y, method = "pearson")`: Computes linear correlation. Methods include `"pearson"`, `"spearman"` (rank correlation for non-linear monotonic data), and `"kendall"`.\n- When data contains missing values, pass `use = "complete.obs"`.\n- To determine statistical significance, use `cor.test(x, y)`, which reports the sample correlation, t-statistic, degrees of freedom, and p-value.',
    codeSnippet: '# Correlation between car weight and mpg\ncor_val <- cor(mtcars$wt, mtcars$mpg)\nprint(cor_val) # -0.8676594 (strong negative correlation)\n\n# Hypothesis test for correlation\ntest_res <- cor.test(mtcars$wt, mtcars$mpg)\ntest_res$p.value # 1.293959e-10',
  },
  {
    id: 'r-stat-78',
    round: 9,
    roundTitle: 'Round 9 — Statistics, Modeling & Machine Learning with R',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a t-test, and how do you perform it in R?',
    expectedKeypoints: [
      'A parametric statistical hypothesis test to determine if sample means differ significantly from a known value or between two groups.',
      'One-sample t-test: t.test(x, mu = 50).',
      'Independent two-sample t-test: t.test(score ~ group, data = df) or t.test(x, y). Default is Welch’s t-test (unequal variances).',
      'Paired t-test: t.test(pre, post, paired = TRUE).',
      'Key output: t-statistic, df, p-value, 95% confidence interval.',
    ],
    modelAnswer:
      'A t-test evaluates whether the means of one or two groups are statistically significantly different. In R, it is performed with `t.test()`:\n1. One-sample: `t.test(x, mu = 100)`\n2. Two-sample independent: `t.test(score ~ gender, data = df)`. By default, R performs Welch’s t-test (which does not assume equal variances). To force Student’s t-test, pass `var.equal = TRUE`.\n3. Paired t-test: `t.test(before, after, paired = TRUE)`.\nKey results include the t-value, p-value, and 95% confidence interval for the difference in means.',
    codeSnippet: '# Two-sample Welch t-test comparing mpg between automatic and manual cars\nt_result <- t.test(mpg ~ am, data = mtcars)\n\nprint(t_result$p.value) # 0.001373638 (significant difference)\nprint(t_result$conf.int)',
  },
  {
    id: 'r-stat-79',
    round: 9,
    roundTitle: 'Round 9 — Statistics, Modeling & Machine Learning with R',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is ANOVA, and how do you run it in R?',
    expectedKeypoints: [
      'Analysis of Variance: Compares the means of three or more independent groups to test if at least one mean differs significantly.',
      'aov(formula, data): Fits the ANOVA model (e.g., aov(Sepal.Length ~ Species, data = iris)).',
      'summary(aov_model): Displays F-statistic and p-value.',
      'Post-hoc analysis: TukeyHSD(aov_model) performs Tukey’s Honestly Significant Difference pairwise comparisons.',
    ],
    modelAnswer:
      'ANOVA (Analysis of Variance) tests whether there are statistically significant differences among the means of three or more independent groups by partitioning total variance into between-group and within-group variance. In R:\n1. Run `model <- aov(metric ~ group, data = df)`.\n2. View the table with `summary(model)` to inspect the F-statistic and p-value.\n3. If significant ($p < 0.05$), run post-hoc pairwise comparisons with `TukeyHSD(model)` to determine which specific pairs differ.',
    codeSnippet: '# One-way ANOVA\naov_model <- aov(Sepal.Length ~ Species, data = iris)\nsummary(aov_model)\n\n# Post-hoc pairwise test\ntukey_res <- TukeyHSD(aov_model)\nprint(tukey_res)',
  },
  {
    id: 'r-stat-80',
    round: 9,
    roundTitle: 'Round 9 — Statistics, Modeling & Machine Learning with R',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a linear regression model, and how do you fit one using lm() in R?',
    expectedKeypoints: [
      'Models a continuous dependent variable as a linear function of one or more predictor variables: Y = b0 + b1*X1 + ... + e.',
      'Fit with lm(formula, data) (e.g., lm(mpg ~ wt + hp, data = mtcars)).',
      'Formula syntax: ~ separates target and predictors; + adds variables; * adds main effects plus interaction; : adds interaction only; . includes all variables.',
      'Inspection: summary(fit) outputs coefficients, standard errors, t-values, p-values, R-squared, and F-statistic.',
    ],
    modelAnswer:
      'Linear regression models the relationship between a continuous dependent variable and one or more independent variables. In R, it is fit using `lm()` (linear model):\n`model <- lm(dependent_var ~ pred1 + pred2, data = df)`.\nCalling `summary(model)` provides estimated coefficients ($\beta$), standard errors, t-statistics, p-values, the Multiple $R^2$ and Adjusted $R^2$, and the overall model F-statistic. Fitted values and residuals are accessed via `fitted(model)` and `residuals(model)`.',
    codeSnippet: '# Fitting multiple linear regression\nfit <- lm(mpg ~ wt + hp, data = mtcars)\nsummary(fit)\n\n# Predictions on new data\nnew_cars <- data.frame(wt = c(2.5, 3.2), hp = c(110, 150))\npredict(fit, newdata = new_cars)',
  },
  {
    id: 'r-stat-81',
    round: 9,
    roundTitle: 'Round 9 — Statistics, Modeling & Machine Learning with R',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is logistic regression, and how do you fit one using glm() in R?',
    expectedKeypoints: [
      'Models a binary categorical outcome (0 or 1, Yes or No) using the logit link function: log(p / (1 - p)) = b0 + b1*X.',
      'Fit using glm(formula, data, family = binomial(link = "logit")).',
      'Interpretation: Exponentiated coefficients exp(coef(fit)) give Odds Ratios (OR).',
      'Predictions: predict(fit, newdata, type = "response") outputs predicted probabilities between 0 and 1.',
    ],
    modelAnswer:
      'Logistic regression models the probability of a binary categorical outcome ($Y \\in \\{0, 1\\}$) as a function of predictors using the logit link function. In R, it is fit using `glm()` (Generalized Linear Model):\n`fit <- glm(target ~ x1 + x2, data = df, family = binomial(link = "logit"))`.\nCoefficients represent changes in log-odds; exponentiating them via `exp(coef(fit))` produces Odds Ratios. To generate predicted probabilities for new observations, specify `type = "response"` in `predict()`.',
    codeSnippet: '# Predicting transmission type (am: 0=automatic, 1=manual)\nlogit_model <- glm(am ~ hp + wt, data = mtcars, family = binomial)\nsummary(logit_model)\n\n# Odds ratios\nexp(coef(logit_model))\n\n# Predicted probabilities\nprobs <- predict(logit_model, type = "response")',
  },
  {
    id: 'r-stat-82',
    round: 9,
    roundTitle: 'Round 9 — Statistics, Modeling & Machine Learning with R',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a p-value in R statistical outputs?',
    expectedKeypoints: [
      'Probability of observing a test statistic as extreme as, or more extreme than, the observed value, assuming the null hypothesis (H0) is true.',
      'Threshold (alpha): Typically 0.05. If p-value < 0.05, reject the null hypothesis.',
      'Significance codes in R summary output: \'***\' (0 to 0.001), \'**\' (0.001 to 0.01), \'*\' (0.01 to 0.05), \'.\' (0.05 to 0.1).',
      'Caution: p-value indicates statistical significance, not practical effect size or causality.',
    ],
    modelAnswer:
      'In R statistical outputs (such as `summary(lm())`, `t.test()`, or `summary(aov())`), the p-value measures the probability of obtaining test results at least as extreme as the observed sample data, assuming the null hypothesis ($H_0$) is true. If the p-value is below the significance threshold (commonly $\\alpha = 0.05$), we reject the null hypothesis in favor of the alternative hypothesis. R flags p-values with asterisks in output tables (e.g., `***` for $p < 0.001$, `*` for $p < 0.05$).',
  },
  {
    id: 'r-stat-83',
    round: 9,
    roundTitle: 'Round 9 — Statistics, Modeling & Machine Learning with R',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is R-squared and Adjusted R-squared in R linear regression output?',
    expectedKeypoints: [
      'R-squared (Coefficient of Determination): Proportion of total variance in the dependent variable explained by the model (SS_explained / SS_total). Ranges from 0 to 1.',
      'Limitation of R-squared: Always increases (or stays flat) as more predictors are added, even if they are random noise.',
      'Adjusted R-squared: Penalizes the model for adding non-informative predictor variables based on degrees of freedom: 1 - [(1 - R^2)*(n - 1) / (n - k - 1)].',
      'Use Adjusted R-squared when comparing models with different numbers of predictors.',
    ],
    modelAnswer:
      '- R-squared ($R^2$): The proportion of total variance in the response variable explained by the linear predictors in the model. A value of 0.80 means 80% of the variance is accounted for by the model.\n- Adjusted R-squared: Adjusts $R^2$ by penalizing the inclusion of irrelevant predictor variables based on the sample size ($n$) and number of predictors ($k$). While standard $R^2$ increases every time a variable is added (even random noise), Adjusted $R^2$ only increases if the new predictor improves model fit beyond chance. It is the preferred metric for model comparison.',
  },
  {
    id: 'r-stat-84',
    round: 9,
    roundTitle: 'Round 9 — Statistics, Modeling & Machine Learning with R',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'How do you check regression assumptions in R?',
    expectedKeypoints: [
      'Four core assumptions: Linearity, Independence, Normality of residuals, Homoscedasticity (equal variance of residuals).',
      'Built-in diagnostic plots: plot(lm_model) produces four diagnostic charts.',
      'Plot 1 (Residuals vs Fitted): Checks linearity and homoscedasticity (horizontal red line with random scatter is ideal).',
      'Plot 2 (Normal Q-Q): Checks normality of residuals (points should hug the 45-degree diagonal line).',
      'Plot 3 (Scale-Location): Checks homoscedasticity.',
      'Plot 4 (Residuals vs Leverage): Checks for high-leverage outliers and influential observations using Cook’s distance.',
      'Statistical tests: shapiro.test(residuals(fit)) for normality; bptest(fit) in lmtest package for heteroscedasticity.',
    ],
    modelAnswer:
      'Linear regression assumptions are evaluated using diagnostic plots and formal statistical tests:\n1. Diagnostic plots: Calling `plot(model)` renders four diagnostic charts:\n   - Residuals vs Fitted: Checks linearity and constant variance (points should scatter randomly around a flat zero line).\n   - Normal Q-Q: Checks whether residuals are normally distributed (points should track the dashed diagonal).\n   - Scale-Location: Tests homoscedasticity.\n   - Residuals vs Leverage: Flags influential outliers that distort coefficients using Cook’s distance.\n2. Formal tests:\n   - Normality: `shapiro.test(residuals(model))`\n   - Homoscedasticity: `lmtest::bptest(model)` (Breusch-Pagan test)\n   - Multicollinearity: `car::vif(model)` (Variance Inflation Factor; values > 5–10 indicate problematic collinearity).',
    codeSnippet: 'fit <- lm(mpg ~ wt + hp, data = mtcars)\n\n# Generate diagnostic plots (2x2 layout)\npar(mfrow = c(2, 2))\nplot(fit)\npar(mfrow = c(1, 1))\n\n# Check normality of residuals\nshapiro.test(residuals(fit))',
  },
  {
    id: 'r-stat-85',
    round: 9,
    roundTitle: 'Round 9 — Statistics, Modeling & Machine Learning with R',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'What packages are used for Machine Learning in R?',
    expectedKeypoints: [
      'tidymodels: The modern Tidyverse framework for machine learning (replacing caret). Includes rsample, parsnip, recipes, workflows, yardstick.',
      'caret: The classic comprehensive machine learning interface in R.',
      'randomForest / ranger: Fast Random Forest algorithms.',
      'xgboost: Extreme Gradient Boosting for tabular data competitions and production models.',
      'glmnet: Lasso and Ridge regularized generalized linear models.',
      'e1071: Support Vector Machines (SVM) and Naive Bayes.',
    ],
    modelAnswer:
      'The primary machine learning ecosystem in R includes:\n1. `tidymodels`: The modern, modular Tidyverse framework for modeling, consisting of `parsnip` (unified model interface), `recipes` (feature engineering), `rsample` (cross-validation and resampling), and `yardstick` (evaluation metrics).\n2. `caret`: Max Kuhn’s classic, unified machine learning framework covering hundreds of algorithms.\n3. Algorithm-specific packages: `ranger` (fast Random Forests), `xgboost` (gradient boosting), `glmnet` (Lasso and Ridge regularization), `e1071` (SVMs), and `cluster` (K-Means and hierarchical clustering).',
  },

  // ==========================================
  // ROUND 10: DATA VISUALIZATION & GGPLOT2 (Questions 86 - 95)
  // ==========================================
  {
    id: 'r-viz-86',
    round: 10,
    roundTitle: 'Round 10 — Data Visualization & ggplot2',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is data visualization in R, and what are the main plotting systems?',
    expectedKeypoints: [
      'Data visualization is the graphical representation of data and statistical relationships to explore distributions and communicate findings.',
      'Base R Graphics: plot(), hist(), barplot(), boxplot()—fast, built-in, but difficult to style complex layered charts.',
      'Lattice Graphics: lattice package for multi-panel trellis conditioning plots.',
      'ggplot2: Industry standard declarative plotting system based on the Grammar of Graphics.',
    ],
    modelAnswer:
      'Data visualization in R encompasses creating visual charts to explore distributions, correlations, and model outputs. R has three major plotting systems:\n1. Base R Graphics: Built-in commands like `plot()`, `hist()`, `boxplot()`. Fast for quick exploratory sketches, but difficult to build complex multi-layered graphics.\n2. Lattice: Trellis graphics for multi-variable panel conditioning.\n3. ggplot2: Developed by Hadley Wickham based on Leland Wilkinson’s "Grammar of Graphics". It is the gold standard in data science, using layered components (`data + aes + geom + facet + theme`).',
  },
  {
    id: 'r-viz-87',
    round: 10,
    roundTitle: 'Round 10 — Data Visualization & ggplot2',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is ggplot2, and what are its core layers?',
    expectedKeypoints: [
      'ggplot2 is a data visualization package for R based on the Grammar of Graphics.',
      'Core layers added with the + operator:',
      'Data: The tidy data frame.',
      'Aesthetics (aes): Mapping columns to visual properties (x, y, color, fill, size, shape).',
      'Geometries (geom_*): Visual marks (geom_point, geom_line, geom_bar, geom_boxplot).',
      'Facets (facet_*): Splitting into small multiples (facet_wrap, facet_grid).',
      'Statistics (stat_*): Statistical transformations (binning, smoothing).',
      'Coordinates (coord_*): Coordinate systems (coord_flip, coord_polar).',
      'Themes (theme_*): Non-data visual styling (theme_minimal, theme_bw).',
    ],
    modelAnswer:
      '`ggplot2` is R’s premier data visualization package based on the "Grammar of Graphics". Rather than creating one-off charts, it builds graphics in composable layers combined using the `+` operator:\n1. Data: The tidy data frame containing the data.\n2. Aesthetics (`aes`): Maps variables to visual channels (e.g., `x = wt, y = mpg, color = factor(cyl)`).\n3. Geometries (`geom_*`): Determines the geometric object (e.g., `geom_point()`, `geom_histogram()`, `geom_boxplot()`).\n4. Facets (`facet_*`): Splits plots into small multiples across categorical levels.\n5. Coordinates (`coord_*`): E.g., `coord_flip()` or Cartesian scaling.\n6. Themes (`theme_*`): Controls non-data styling (fonts, grid lines, background color).',
    codeSnippet: 'library(ggplot2)\n\nggplot(data = mtcars, aes(x = wt, y = mpg, color = factor(cyl))) +\n  geom_point(size = 3) +\n  geom_smooth(method = "lm", se = FALSE) +\n  theme_minimal() +\n  labs(\n    title = "Car Weight vs MPG",\n    x = "Weight (1000 lbs)",\n    y = "Miles Per Gallon",\n    color = "Cylinders"\n  )',
  },
  {
    id: 'r-viz-88',
    round: 10,
    roundTitle: 'Round 10 — Data Visualization & ggplot2',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do you create a basic plot in ggplot2?',
    expectedKeypoints: [
      'Initialize with ggplot(data, aes(x = ..., y = ...)).',
      'Add a geometric layer using + geom_*().',
      'Example: ggplot(df, aes(x, y)) + geom_point().',
      'Important: Use the + operator to chain ggplot2 layers, not the pipe operator |>.',
    ],
    modelAnswer:
      'To build a basic plot in `ggplot2`:\n1. Initialize the plot with `ggplot(data, aes(x, y))` specifying the data frame and aesthetic mappings.\n2. Add at least one geometry layer with `+ geom_*()` (such as `geom_point()`).\n3. Optionally customize labels with `labs()` and apply a clean theme like `theme_minimal()`. Remember to chain ggplot2 layers with `+`, not the pipe operator `|>` or `%>%`.',
    codeSnippet: 'library(ggplot2)\n\n# Basic scatter plot\nggplot(iris, aes(x = Sepal.Length, y = Sepal.Width)) +\n  geom_point()',
  },
  {
    id: 'r-viz-89',
    round: 10,
    roundTitle: 'Round 10 — Data Visualization & ggplot2',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a bar chart, and how do you create one in ggplot2?',
    expectedKeypoints: [
      'Visualizes counts or aggregate metrics across discrete categorical categories.',
      'geom_bar(): By default counts rows automatically (stat = "count").',
      'geom_col(): Uses explicit numeric y-values directly (stat = "identity").',
      'Position adjustments: position = "dodge" (side-by-side), position = "stack" (stacked), position = "fill" (proportions).',
    ],
    modelAnswer:
      'A bar chart represents discrete categorical groups using rectangular bars with lengths proportional to the values they represent. In ggplot2:\n- `geom_bar()` counts occurrences automatically (stat = "count"), requiring only an `x` aesthetic.\n- `geom_col()` plots pre-calculated numeric heights directly (stat = "identity"), requiring both `x` (category) and `y` (height) aesthetics.\nBars can be positioned side-by-side using `position = "dodge"`, stacked using `position = "stack"`, or normalized to 100% using `position = "fill"`.',
    codeSnippet: 'library(ggplot2)\n\n# 1. geom_bar() counting categories\nggplot(diamonds, aes(x = cut)) +\n  geom_bar(fill = "steelblue")\n\n# 2. geom_col() with pre-aggregated summary data\ndf_summary <- data.frame(dept = c("Sales", "Eng", "HR"), count = c(45, 80, 15))\nggplot(df_summary, aes(x = dept, y = count)) +\n  geom_col(fill = "forestgreen")',
  },
  {
    id: 'r-viz-90',
    round: 10,
    roundTitle: 'Round 10 — Data Visualization & ggplot2',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a histogram, and what is the difference between a bar chart and a histogram?',
    expectedKeypoints: [
      'Histogram: Displays the frequency distribution of a CONTINUOUS numeric variable partitioned into adjacent bins.',
      'Created with geom_histogram(binwidth = 5) or geom_histogram(bins = 30).',
      'Difference: Bar charts display DISCRETE categorical variables with gaps between bars; Histograms display continuous numeric distributions with touching bins along a continuous numerical scale.',
    ],
    modelAnswer:
      'A histogram visualizes the distribution of a continuous numeric variable by dividing the continuous range into consecutive bins and counting the frequency of observations falling into each bin. Created with `geom_histogram(bins = 30)`.\n\nKey Differences:\n- Data Type: Bar charts represent discrete categorical categories (e.g., Department, Country); Histograms represent continuous quantitative variables (e.g., Age, Income, Temperature).\n- Bar Spacing: Bar charts have natural gaps between bars; Histogram bins touch each other continuously to reflect continuous intervals along the axis.',
    codeSnippet: 'library(ggplot2)\n\n# Histogram of continuous variable\nggplot(iris, aes(x = Sepal.Length)) +\n  geom_histogram(binwidth = 0.5, fill = "darkorange", color = "white") +\n  labs(title = "Distribution of Sepal Length")',
  },
  {
    id: 'r-viz-91',
    round: 10,
    roundTitle: 'Round 10 — Data Visualization & ggplot2',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a scatter plot, and how do you add a trend line in ggplot2?',
    expectedKeypoints: [
      'Scatter plot: Displays values for two continuous variables as points in Cartesian space to inspect correlation, patterns, or clusters.',
      'Created with geom_point().',
      'Trend line: Added with geom_smooth(method = "lm") for linear fit, or geom_smooth(method = "loess") for non-linear smoothing.',
      'se = FALSE removes the shaded confidence interval ribbon.',
    ],
    modelAnswer:
      'A scatter plot displays relationships and correlations between two continuous variables using individual Cartesian points (`geom_point()`). You can add a trend line using `geom_smooth()`:\n- Linear regression line: `geom_smooth(method = "lm")`\n- Non-linear smooth curve: `geom_smooth(method = "loess")`\nBy default, `geom_smooth()` displays a 95% confidence interval ribbon; pass `se = FALSE` to hide it.',
    codeSnippet: 'library(ggplot2)\n\nggplot(mtcars, aes(x = hp, y = mpg)) +\n  geom_point(color = "blue", alpha = 0.7, size = 2.5) +\n  geom_smooth(method = "lm", color = "red", se = TRUE) +\n  theme_minimal()',
  },
  {
    id: 'r-viz-92',
    round: 10,
    roundTitle: 'Round 10 — Data Visualization & ggplot2',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a box plot, and how does it display outliers in ggplot2?',
    expectedKeypoints: [
      'Box plot (box-and-whisker plot): Summarizes the five-number summary: Min, Q1 (25th percentile), Median (50th percentile), Q3 (75th percentile), and Max.',
      'Interquartile Range (IQR): Distance between Q1 and Q3 (box height).',
      'Whiskers: Extend to the furthest data point within 1.5 * IQR from the quartiles.',
      'Outliers: Any points beyond 1.5 * IQR are plotted as individual points beyond the whiskers.',
      'Created with geom_boxplot().',
    ],
    modelAnswer:
      'A box plot (box-and-whisker plot) provides a compact visual summary of a continuous distribution using the five-number summary:\n1. Lower edge of box: First quartile ($Q_1$ or 25th percentile).\n2. Middle line: Median ($Q_2$ or 50th percentile).\n3. Upper edge of box: Third quartile ($Q_3$ or 75th percentile).\n4. Interquartile Range (IQR): Height of the box ($Q_3 - Q_1$).\n5. Whiskers: Extend to the most extreme data points within $1.5 \\times \\text{IQR}$ from the quartiles.\n6. Outliers: Any observation falling beyond $1.5 \\times \\text{IQR}$ is plotted as an individual point. In ggplot2, it is created with `geom_boxplot()`.',
    codeSnippet: 'library(ggplot2)\n\nggplot(iris, aes(x = Species, y = Sepal.Length, fill = Species)) +\n  geom_boxplot(outlier.color = "red", outlier.shape = 8) +\n  theme_light()',
  },
  {
    id: 'r-viz-93',
    round: 10,
    roundTitle: 'Round 10 — Data Visualization & ggplot2',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a line chart, and how do you create one in ggplot2?',
    expectedKeypoints: [
      'Visualizes how continuous variables change over an ordered sequence, typically time (time series).',
      'Created with geom_line().',
      'Multiple series: Map group = category or color = category in aes().',
      'Can combine points and lines: geom_line() + geom_point().',
    ],
    modelAnswer:
      'A line chart connects consecutive data points with line segments, making it ideal for visualizing trends over time (time series) or across ordered continuous intervals. In ggplot2, it is created with `geom_line()`. When plotting multiple series across categories, map the grouping variable to the `color` or `group` aesthetic: `aes(x = date, y = value, color = series_name)`. Combining `geom_line()` with `geom_point()` highlights individual measurements along the line.',
    codeSnippet: 'library(ggplot2)\n\ndf_time <- data.frame(\n  month = 1:6,\n  revenue = c(120, 145, 130, 170, 195, 220)\n)\n\nggplot(df_time, aes(x = month, y = revenue)) +\n  geom_line(color = "indigo", linewidth = 1.2) +\n  geom_point(color = "indigo", size = 3) +\n  scale_x_continuous(breaks = 1:6) +\n  theme_minimal()',
  },
  {
    id: 'r-viz-94',
    round: 10,
    roundTitle: 'Round 10 — Data Visualization & ggplot2',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'How do you customize a ggplot2 chart (titles, labels, scales, colors, themes)?',
    expectedKeypoints: [
      'labs(): Set title, subtitle, caption, x-axis label, y-axis label, legend title.',
      'scales: scale_color_manual(), scale_fill_viridis_d(), scale_y_continuous(labels = scales::dollar).',
      'Built-in themes: theme_minimal(), theme_bw(), theme_classic(), theme_void().',
      'theme() function: Fine-grained control over text formatting, grid lines, legend position (e.g., legend.position = "top").',
      'ggsave(): Exports plot to PNG, PDF, or SVG with defined dpi and dimensions.',
    ],
    modelAnswer:
      'ggplot2 charts are customized through several modular layers:\n1. Labels: `labs(title = "...", subtitle = "...", x = "...", y = "...", color = "...")`\n2. Color Palettes: `scale_color_manual()`, `scale_fill_brewer()`, or `scale_fill_viridis_d()` for color-blind friendly scales.\n3. Axes: `scale_y_continuous(labels = scales::dollar)` or `scale_x_date()`.\n4. Themes: Pre-built themes like `theme_minimal()` or `theme_bw()` establish clean baselines.\n5. Custom Elements: The `theme()` function adjusts fine-grained elements like `theme(legend.position = "bottom", plot.title = element_text(face = "bold", size = 16))`.\n6. Exporting: `ggsave("plot.png", width = 8, height = 5, dpi = 300)`.',
    codeSnippet: 'library(ggplot2)\n\np <- ggplot(mtcars, aes(x = wt, y = mpg, color = factor(cyl))) +\n  geom_point(size = 3) +\n  scale_color_manual(values = c("#4F46E5", "#06B6D4", "#F59E0B")) +\n  labs(\n    title = "Fuel Efficiency by Car Weight",\n    subtitle = "Analysis of 1974 Motor Trend US magazine data",\n    x = "Weight (1,000 lbs)",\n    y = "Miles Per Gallon (MPG)",\n    color = "Cylinders"\n  ) +\n  theme_minimal() +\n  theme(\n    plot.title = element_text(face = "bold", size = 14),\n    legend.position = "bottom"\n  )\n\n# ggsave("fuel_efficiency.png", plot = p, width = 8, height = 5, dpi = 300)',
  },
  {
    id: 'r-viz-95',
    round: 10,
    roundTitle: 'Round 10 — Data Visualization & ggplot2',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is faceting in ggplot2, and what is the difference between facet_wrap() and facet_grid()?',
    expectedKeypoints: [
      'Faceting generates small multiples: splitting data into subplots based on categorical variables.',
      'facet_wrap(~ var): Wraps a 1D sequence of panels into a 2D ribbon with specified nrow or ncol.',
      'facet_grid(row_var ~ col_var): Creates a 2D matrix of panels where rows and columns strictly correspond to two categorical factors.',
      'scales argument: scales = "free" or "free_y" allows axes to vary independently across facets.',
    ],
    modelAnswer:
      'Faceting in `ggplot2` splits a dataset into categorical subsets and renders a separate subplot for each subset (creating "small multiples") with matching scales:\n- `facet_wrap(~ category)`: Takes a single categorical variable and wraps the subplots into a 2D grid with a specified number of rows (`nrow`) or columns (`ncol`). Ideal for a single categorical factor with many levels.\n- `facet_grid(row_var ~ col_var)`: Forms a strict 2D grid where rows map to one factor and columns map to another factor.\nBy default, all facets share identical axis limits; passing `scales = "free_y"` or `scales = "free"` lets scales vary across individual panels.',
    codeSnippet: 'library(ggplot2)\n\n# facet_wrap by cylinder count\nggplot(mtcars, aes(x = wt, y = mpg)) +\n  geom_point() +\n  facet_wrap(~ cyl, nrow = 1) +\n  theme_bw()\n\n# facet_grid by cylinders (rows) vs transmission (cols)\nggplot(mtcars, aes(x = wt, y = mpg)) +\n  geom_point() +\n  facet_grid(cyl ~ am) +\n  theme_bw()',
  },
];
