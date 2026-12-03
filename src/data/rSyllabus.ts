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
      practiceQuestion: `Hands-on R programming exercise on ${d.topics[0]}, ${d.topics[1]}, and ${d.topics[2]}`,
      completed: false,
      topics,
      tasks: [d.topics[0], d.topics[1], d.topics[2]],
    };
  });
}

// ============================================================================
// R: 30-Day Complete Placement & Data Analysis Syllabus (Exact User Request)
// ============================================================================
export const R_30_DAYS: Array<{
  day: number;
  title: string;
  topics: [string, string, string];
  descriptions: [string, string, string];
}> = [
  {
    day: 1,
    title: 'Introduction & RStudio',
    topics: ['Introduction', 'RStudio', 'applications'],
    descriptions: [
      'Overview of R programming language, statistical computing heritage, and CRAN package ecosystem.',
      'RStudio IDE orientation: Source editor, Console, Environment pane, and Files/Plots viewer.',
      'Key domains: Statistical analysis, bio-informatics, data science, machine learning, and reporting.',
    ],
  },
  {
    day: 2,
    title: 'Syntax & Assignment',
    topics: ['Syntax', 'variables', 'assignment'],
    descriptions: [
      'Basic R syntax rules, case sensitivity, comments (#), and statement execution.',
      'Variable naming conventions, valid identifiers, and workspace variable inspection (ls(), rm()).',
      'Assignment operators: Leftward arrow (<-) standard vs equals sign (=) and rightward arrow (->).',
    ],
  },
  {
    day: 3,
    title: 'Data Types & Operators',
    topics: ['Data types', 'type conversion', 'operators'],
    descriptions: [
      'Atomic data types in R: numeric (double), integer (L suffix), character, logical (TRUE/FALSE), and complex.',
      'Explicit type coercion with as.numeric(), as.character(), as.integer(), and is.* validation checks.',
      'Arithmetic (+, -, *, /, ^, %%), relational (==, !=, <, >), and logical operators (&, |, !, &&, ||).',
    ],
  },
  {
    day: 4,
    title: 'Strings & Text Formatting',
    topics: ['Strings', 'string functions', 'formatting'],
    descriptions: [
      'Character strings, escape characters, single and double quotes handling in R.',
      'Core string functions: nchar(), paste(), paste0(), substr(), toupper(), tolower(), and strsplit().',
      'Text formatting with sprintf(), format(), and stringr package overview.',
    ],
  },
  {
    day: 5,
    title: 'Vectors & Vectorized Operations',
    topics: ['Vectors', 'vector operations', 'indexing'],
    descriptions: [
      'Creating atomic vectors using the combine function c(), sequence operator (:), and seq().',
      'Element-wise arithmetic calculations and vector recycling rules across unequal lengths.',
      'Positive integer indexing [1], negative exclusion indexing [-1], and logical condition filtering (v[v > 5]).',
    ],
  },
  {
    day: 6,
    title: 'Factors & Categorical Data',
    topics: ['Factors', 'levels', 'categorical data'],
    descriptions: [
      'Encoding categorical variables as factors with factor() for statistical modeling.',
      'Managing discrete categories with levels(), inspecting frequency counts with table().',
      'Ordered factors for ordinal ranking (ordered = TRUE) and releveling base categories.',
    ],
  },
  {
    day: 7,
    title: 'Matrices & Matrix Math',
    topics: ['Matrices', 'matrix operations', 'indexing'],
    descriptions: [
      'Creating 2D rectangular homogeneous matrices with matrix(data, nrow, ncol, byrow).',
      'Matrix multiplication (%*%), transpose (t()), determinant (det()), and row/col sums (rowSums, colSums).',
      '2D coordinate slicing [row, col], leaving blanks for entire rows/columns, and colnames()/rownames().',
    ],
  },
  {
    day: 8,
    title: 'Arrays & Multi-Dimensional Data',
    topics: ['Arrays', 'array operations', 'dimensions'],
    descriptions: [
      'Constructing multi-dimensional homogeneous data structures using array(data, dim).',
      'Navigating multi-dimensional arrays, slicing 3D hyper-cubes, and applying vector functions.',
      'Inspecting and reshaping tensor dimensions using dim() and dimnames().',
    ],
  },
  {
    day: 9,
    title: 'Lists & Nested Collections',
    topics: ['Lists', 'nested lists', 'list operations'],
    descriptions: [
      'Creating heterogeneous collections containing vectors, matrices, and functions using list().',
      'Hierarchical tree data structures, nesting lists within lists, and recursive data access.',
      'Single bracket slicing (list[1] returning sublist) vs double bracket extraction (list[[1]] / list$name returning element).',
    ],
  },
  {
    day: 10,
    title: 'Data Frames: Columns & Rows',
    topics: ['Data frames', 'columns', 'rows'],
    descriptions: [
      'Tabular 2D data representation where each column is a vector of same length using data.frame().',
      'Accessing columns with $ operator, subsetting rows by condition, and adding new computed columns.',
      'Inspecting data frame structures with str(), summary(), head(), tail(), and dim().',
    ],
  },
  {
    day: 11,
    title: 'Conditionals & Branching',
    topics: ['Conditions', 'if', 'else'],
    descriptions: [
      'Controlling program execution based on logical tests and boolean evaluations.',
      'Writing decision logic with if, else, and multi-condition else if ladders.',
      'Vectorized conditional evaluation using ifelse(test, yes, no) across entire vectors.',
    ],
  },
  {
    day: 12,
    title: 'Loops & Repetition',
    topics: ['Loops', 'for', 'while'],
    descriptions: [
      'Iterative constructs in R, loop counters, and performance considerations vs vectorized operations.',
      'Iterating through vectors and ranges with for (item in collection) syntax.',
      'Condition-based repetition with while (condition) and repeat with break / next jump statements.',
    ],
  },
  {
    day: 13,
    title: 'Functions & Arguments',
    topics: ['Functions', 'arguments', 'return values'],
    descriptions: [
      'Declaring custom reusable functions with function(arg1, arg2) syntax.',
      'Named arguments, default parameter values, and lazy evaluation of arguments.',
      'Explicit return() statements vs implicit return of last evaluated expression value.',
    ],
  },
  {
    day: 14,
    title: 'Scope & Functional Programming',
    topics: ['Recursion', 'scope', 'anonymous functions'],
    descriptions: [
      'Functions calling themselves, base case termination, and recursion limits in R.',
      'Lexical scoping rules, local environments, global workspace, and <<- super-assignment operator.',
      'Inline anonymous lambda functions (\\(x) x * 2 or function(x) x^2) for ad-hoc data transforms.',
    ],
  },
  {
    day: 15,
    title: 'The Apply Family',
    topics: ['Apply family', 'apply', 'lapply, sapply'],
    descriptions: [
      'Functional looping alternatives replacing slow for-loops with optimized C-level iterations.',
      'Applying functions across matrix margins (rows = 1, columns = 2) with apply().',
      'Transforming list/vector elements: lapply() returning lists vs sapply() simplifying to vectors/matrices.',
    ],
  },
  {
    day: 16,
    title: 'Data Import: CSV & Excel',
    topics: ['Data import', 'CSV', 'Excel/text files'],
    descriptions: [
      'Reading external datasets into R data frames with read.csv() and fast readr::read_csv().',
      'Handling headers, column types, delimiters, missing value tokens (na.strings), and encoding.',
      'Importing spreadsheets and plain text using readxl::read_excel() and read.table().',
    ],
  },
  {
    day: 17,
    title: 'Data Export & Persistence',
    topics: ['Data export', 'writing files', 'external data'],
    descriptions: [
      'Persisting clean datasets back to disk using write.csv() and readr::write_csv().',
      'Saving and reloading native R binary objects with save(), load(), and saveRDS() / readRDS().',
      'Connecting to web resources, downloading datasets via URLs, and temporary file management.',
    ],
  },
  {
    day: 18,
    title: 'dplyr: Filter & Select',
    topics: ['dplyr', 'filter', 'select'],
    descriptions: [
      'Modern grammar of data manipulation with the tidyverse dplyr package.',
      'Subsetting rows based on multi-column boolean criteria with filter().',
      'Picking, reordering, and dropping columns with select(), helper functions (starts_with, everything).',
    ],
  },
  {
    day: 19,
    title: 'dplyr: Mutate, Arrange & Rename',
    topics: ['mutate', 'arrange', 'rename'],
    descriptions: [
      'Creating new variables and updating existing columns based on computations using mutate().',
      'Sorting and ordering tabular rows in ascending or descending (desc()) order with arrange().',
      'Renaming column headers cleanly using rename(new_name = old_name).',
    ],
  },
  {
    day: 20,
    title: 'dplyr: Grouping & Aggregating',
    topics: ['group_by', 'summarise', 'count'],
    descriptions: [
      'Segmenting datasets into categorical groups for split-apply-combine analytics with group_by().',
      'Computing summary metrics (mean, median, sd, n()) per group using summarise().',
      'Quick frequency tabulation and cross-tab counts with count().',
    ],
  },
  {
    day: 21,
    title: 'Data Cleaning & Quality',
    topics: ['Data cleaning', 'missing values', 'duplicates'],
    descriptions: [
      'Identifying data hygiene issues, outlier detection, and structural validation.',
      'Detecting NA / NaN with is.na(), omitting rows with na.omit(), and imputing missing records.',
      'Finding and eliminating duplicate rows using duplicated() and dplyr::distinct().',
    ],
  },
  {
    day: 22,
    title: 'tidyr: Reshaping Datasets',
    topics: ['tidyr', 'pivot_longer', 'pivot_wider'],
    descriptions: [
      'Principles of tidy data: Each variable forms a column, each observation forms a row.',
      'Transforming wide format tables into narrow key-value rows using pivot_longer().',
      'Un-stacking longitudinal records back into wide summary matrices using pivot_wider().',
    ],
  },
  {
    day: 23,
    title: 'ggplot2: Charts & Visuals',
    topics: ['ggplot2', 'bar charts', 'line charts'],
    descriptions: [
      'Grammar of Graphics architecture: Data + Aesthetic mappings (aes) + Geometric layers (geom).',
      'Visualizing categorical distributions with geom_bar() and geom_col().',
      'Plotting time-series trends and trajectories with geom_line() and geom_point().',
    ],
  },
  {
    day: 24,
    title: 'ggplot2: Distributions & Spread',
    topics: ['Scatter plots', 'histograms', 'box plots'],
    descriptions: [
      'Examining bivariate relationships and correlations using geom_point() with color/size aesthetics.',
      'Analyzing univariate frequency distributions with geom_histogram(binwidth = x).',
      'Visualizing five-number summaries and outlier points with geom_boxplot().',
    ],
  },
  {
    day: 25,
    title: 'Descriptive Statistics',
    topics: ['Mean, median, mode', 'variance', 'summary statistics'],
    descriptions: [
      'Measures of central tendency: mean(x, na.rm = TRUE), median(x), and calculating the mode.',
      'Measures of dispersion: Calculating sample variance with var() and standard deviation.',
      'Computing quantiles, IQR, minimum, maximum, and full statistical profiles with summary().',
    ],
  },
  {
    day: 26,
    title: 'Correlation & Spread',
    topics: ['Standard deviation', 'correlation', 'covariance'],
    descriptions: [
      'Quantifying data volatility and spread around the sample mean with sd().',
      'Measuring linear association between variables with cor(x, y, method = "pearson"/"spearman").',
      'Directional joint variability with cov() and plotting correlation matrices.',
    ],
  },
  {
    day: 27,
    title: 'Probability & Hypothesis Testing',
    topics: ['Probability', 'distributions', 'hypothesis testing'],
    descriptions: [
      'Probability density functions in R: dnorm, pnorm, qnorm, rnorm for normal distributions.',
      'Binomial, Poisson, and Student t-distributions in statistical modeling.',
      'Null hypothesis significance testing: One-sample and two-sample t-tests (t.test()), p-values, and chi-squared tests (chisq.test()).',
    ],
  },
  {
    day: 28,
    title: 'Linear Regression & Prediction',
    topics: ['Linear regression', 'model evaluation', 'prediction'],
    descriptions: [
      'Fitting Ordinary Least Squares (OLS) regression models with lm(y ~ x1 + x2, data = df).',
      'Evaluating models: R-squared, F-statistic, p-values, residuals, and broom::tidy().',
      'Predicting outcomes for new data with predict(model, newdata) and confidence intervals.',
    ],
  },
  {
    day: 29,
    title: 'Databases, APIs & Pipelines',
    topics: ['R with databases', 'APIs', 'data pipelines'],
    descriptions: [
      'Connecting R to relational databases via DBI, RPostgres, and querying with dbGetQuery().',
      'Consuming external REST APIs using httr / httr2 and parsing JSON responses with jsonlite.',
      'Building automated end-to-end data pipelines chaining ingestion, cleaning, and model output.',
    ],
  },
  {
    day: 30,
    title: 'Workflow, Best Practices & Capstone',
    topics: ['Data analysis workflow', 'best practices', 'project structure'],
    descriptions: [
      'Structuring reproducible analytics projects with R Markdown / Quarto, renv package management, and git.',
      'Production code standards: Modular scripts, defensive programming, documentation, and error handling.',
      'Complete end-to-end placement capstone project, report generation, and data science interview defense.',
    ],
  },
];

export function getR30Days(): RoadmapTask[] {
  return createStructured30Days('r', 'RStudio & Statistical Data Console', R_30_DAYS);
}
