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
// JAVA: 30-Day Placement Syllabus (Exact Topics from User Request)
// ============================================================================
export const JAVA_30_DAYS: Array<{
  day: number;
  title: string;
  topics: [string, string, string];
  descriptions: [string, string, string];
}> = [
  {
    day: 1,
    title: 'Java Introduction & Foundations',
    topics: ['Introduction to Java', 'Features of Java', 'Java vs C/C++'],
    descriptions: [
      'Overview of Java, history, Write Once Run Anywhere (WORA) philosophy, and enterprise usage.',
      'Core features: Platform independent, Object-oriented, Robust, Secure, Multi-threaded, and Distributed.',
      'Comparing Java with C/C++: Pointer absence, automatic garbage collection, and bytecode execution.',
    ],
  },
  {
    day: 2,
    title: 'Java Architecture & Installation',
    topics: ['JDK, JRE & JVM', 'Java Installation', 'First Java Program'],
    descriptions: [
      'JVM (virtual machine execution), JRE (runtime libraries), and JDK (developer tools compiler).',
      'Configuring Java environment variables (JAVA_HOME, Path) and verifying with java -version.',
      'Writing, compiling with javac, and executing your first Hello World class in Java.',
    ],
  },
  {
    day: 3,
    title: 'Syntax, Variables & Constants',
    topics: ['Java Syntax', 'Variables', 'Constants'],
    descriptions: [
      'Basic structure of a Java class, camelCase conventions, semicolons, and case sensitivity.',
      'Declaring local, instance, and static variables with appropriate data types.',
      'Defining immutable constants using the final keyword (e.g., final double PI = 3.14159).',
    ],
  },
  {
    day: 4,
    title: 'Data Types',
    topics: ['Data Types', 'Primitive Data Types', 'Non-Primitive Data Types'],
    descriptions: [
      'Classification of data types into primitive and reference categories in Java memory.',
      'The 8 primitive types: byte, short, int, long, float, double, boolean, and char with memory sizes.',
      'Non-primitive reference types: Classes, Interfaces, Arrays, and Strings stored on the heap.',
    ],
  },
  {
    day: 5,
    title: 'Type Casting & Conversion',
    topics: ['Type Casting', 'Widening Casting', 'Narrowing Casting'],
    descriptions: [
      'Converting a value from one primitive data type to another in expressions.',
      'Implicit widening casting: Automatic conversion from smaller to larger data types (e.g., int to double).',
      'Explicit narrowing casting: Manual cast syntax (int) d converting larger to smaller types with possible data loss.',
    ],
  },
  {
    day: 6,
    title: 'Operators & Precedence',
    topics: ['Operators', 'Arithmetic & Assignment Operators', 'Comparison & Logical Operators'],
    descriptions: [
      'Overview of Java operators, operands, operator precedence rules, and associativity.',
      'Arithmetic (+, -, *, /, %) and shorthand assignment operators (+=, -=, *=, /=, %=).',
      'Relational (==, !=, >, <, >=, <=) and logical operators (&&, ||, !) with short-circuit evaluation.',
    ],
  },
  {
    day: 7,
    title: 'Control Flow & Conditionals',
    topics: ['Conditional Statements', 'if, else, else if', 'switch Statement'],
    descriptions: [
      'Directing program execution based on boolean evaluation conditions.',
      'Writing multi-branch decision trees with if, else if, and else blocks.',
      'Multi-value branching with switch, case, break, default, and modern switch expressions.',
    ],
  },
  {
    day: 8,
    title: 'Loops & Iteration',
    topics: ['Loops', 'for Loop', 'while & do-while'],
    descriptions: [
      'Repetitive task execution, loop initialization, condition testing, and update steps.',
      'Standard for loop syntax and enhanced for-each loop for iterating over arrays and collections.',
      'Entry-controlled while loop vs exit-controlled do-while loop executing at least once.',
    ],
  },
  {
    day: 9,
    title: 'Loop Control & Jump Statements',
    topics: ['break & continue', 'Nested Loops', 'Loop Control'],
    descriptions: [
      'Terminating loops prematurely with break and skipping current iterations with continue.',
      'Constructing 2D grid algorithms, pattern printing, and matrix iterations using nested loops.',
      'Managing labeled break and labeled continue statements in complex nested loops.',
    ],
  },
  {
    day: 10,
    title: 'Arrays & Matrices',
    topics: ['Arrays', 'One-Dimensional Arrays', 'Multi-Dimensional Arrays'],
    descriptions: [
      'Array definition, 0-based indexing, contiguous heap allocation, and array.length.',
      'Declaring, allocating, and traversing single-dimensional arrays with loops.',
      'Creating 2D matrices, jagged arrays, and multi-dimensional grid computations in Java.',
    ],
  },
  {
    day: 11,
    title: 'Strings & Text Manipulation',
    topics: ['Strings', 'String Methods', 'StringBuilder & StringBuffer'],
    descriptions: [
      'String objects in Java, String Constant Pool (SCP), and string immutability guarantees.',
      'Core methods: length(), charAt(), substring(), equals(), compareTo(), indexOf(), replace().',
      'Mutable string alternatives: StringBuilder (non-synchronized, fast) vs StringBuffer (thread-safe).',
    ],
  },
  {
    day: 12,
    title: 'Methods & Functions',
    topics: ['Methods', 'Method Parameters', 'Return Values'],
    descriptions: [
      'Declaring reusable methods, access modifiers, static vs instance methods.',
      'Passing primitive and object reference parameters, pass-by-value mechanics in Java.',
      'Specifying return types, the return statement, and void methods without return values.',
    ],
  },
  {
    day: 13,
    title: 'Advanced Methods & Overloading',
    topics: ['Method Overloading', 'Recursion', 'Variable Arguments'],
    descriptions: [
      'Defining methods with the same name but different parameter count or types (Compile-time Polymorphism).',
      'Functions that call themselves, base conditions, recursive call stack, and StackOverflowError.',
      'Using varargs syntax (Type... args) to accept zero or more arguments flexibly.',
    ],
  },
  {
    day: 14,
    title: 'Classes & Objects',
    topics: ['Classes & Objects', 'Constructors', 'this Keyword'],
    descriptions: [
      'Classes as blueprints, heap object instantiation with new, and reference variables.',
      'Default and parameterized constructors, constructor overloading, and initialization blocks.',
      'The this reference to differentiate instance variables from parameters and constructor chaining (this()).',
    ],
  },
  {
    day: 15,
    title: 'Encapsulation & Access Modifiers',
    topics: ['Encapsulation', 'Access Modifiers', 'Getters & Setters'],
    descriptions: [
      'Wrapping data fields and methods into a single unit to protect internal state.',
      'The 4 access specifiers: private, default (package-private), protected, and public.',
      'Implementing public getter and setter methods with validation logic to maintain integrity.',
    ],
  },
  {
    day: 16,
    title: 'Inheritance',
    topics: ['Inheritance', 'Types of Inheritance', 'super Keyword'],
    descriptions: [
      'Inheriting fields and methods from a parent class using the extends keyword.',
      'Single, Multilevel, and Hierarchical inheritance (and why multiple class inheritance is disallowed).',
      'Calling superclass constructors (super()) and accessing overridden parent methods with super.',
    ],
  },
  {
    day: 17,
    title: 'Polymorphism',
    topics: ['Polymorphism', 'Method Overloading', 'Method Overriding'],
    descriptions: [
      'Ability of an entity to take multiple forms in Java applications.',
      'Compile-time polymorphism achieved via method overloading and signature resolution.',
      'Runtime polymorphism achieved via method overriding, dynamic method dispatch, and @Override.',
    ],
  },
  {
    day: 18,
    title: 'Abstraction',
    topics: ['Abstraction', 'Abstract Classes', 'Abstract Methods'],
    descriptions: [
      'Hiding internal implementation details and exposing only essential features to the user.',
      'Declaring abstract classes with abstract keyword that cannot be instantiated directly.',
      'Abstract methods without body that must be implemented by concrete subclass extensions.',
    ],
  },
  {
    day: 19,
    title: 'Interfaces',
    topics: ['Interfaces', 'Multiple Inheritance using Interfaces', 'Interface Default/Static Methods'],
    descriptions: [
      'Interface contracts defining pure abstractions with implements keyword and constant fields.',
      'Achieving multiple inheritance of type by implementing multiple interfaces simultaneously.',
      'Java 8+ interface enhancements: default methods for backward compatibility and static helper methods.',
    ],
  },
  {
    day: 20,
    title: 'Packages & Access Control',
    topics: ['Packages', 'import Statement', 'Java Access Control'],
    descriptions: [
      'Organizing classes and interfaces into namespaces and folder directories.',
      'Importing built-in (java.util.*, java.io.*) and user-defined packages with import.',
      'Package-level encapsulation, JAR file packaging, and module system fundamentals.',
    ],
  },
  {
    day: 21,
    title: 'Exception Handling Basics',
    topics: ['Exception Handling', 'try, catch, finally', 'throw & throws'],
    descriptions: [
      'Handling runtime disruptions gracefully to maintain normal program flow.',
      'Surrounding risky code with try, catching specific exceptions, and cleanup in finally blocks.',
      'Explicitly raising exceptions with throw and declaring method exceptions with throws.',
    ],
  },
  {
    day: 22,
    title: 'Advanced Exceptions',
    topics: ['Custom Exceptions', 'Checked Exceptions', 'Unchecked Exceptions'],
    descriptions: [
      'Creating domain-specific application exceptions extending Exception or RuntimeException.',
      'Checked exceptions verified at compile-time (IOException, SQLException) requiring handling.',
      'Unchecked runtime exceptions (NullPointerException, ArrayIndexOutOfBoundsException).',
    ],
  },
  {
    day: 23,
    title: 'Collections Framework: Lists',
    topics: ['Collections Framework', 'ArrayList', 'LinkedList'],
    descriptions: [
      'Architecture of java.util collections hierarchy: Iterable, Collection, List, Set, Queue.',
      'ArrayList: Resizable dynamic array, random access in O(1), and element shifting costs.',
      'LinkedList: Doubly-linked list implementation, fast insertions/deletions, and queue operations.',
    ],
  },
  {
    day: 24,
    title: 'Sets, Maps & Queues',
    topics: ['HashSet & TreeSet', 'HashMap & TreeMap', 'Queue & Deque'],
    descriptions: [
      'HashSet (hashing, unordered, unique) vs TreeSet (Red-Black tree, sorted natural order).',
      'HashMap (key-value hashing, O(1) average lookup) vs TreeMap (sorted keys, O(log N)).',
      'Queue FIFO operations (offer, poll, peek) and ArrayDeque for double-ended queues and stacks.',
    ],
  },
  {
    day: 25,
    title: 'Generics',
    topics: ['Generics', 'Generic Classes', 'Generic Methods'],
    descriptions: [
      'Parameterizing types to provide compile-time type safety and eliminate runtime ClassCastException.',
      'Writing generic classes with type parameters (class Box<T>) and bounded types (<T extends Number>).',
      'Generic methods, wildcards (? extends T, ? super T), and type erasure mechanics.',
    ],
  },
  {
    day: 26,
    title: 'File Handling & I/O',
    topics: ['File Handling', 'Reading & Writing Files', 'Serialization'],
    descriptions: [
      'Working with files and directories using java.io.File, FileReader, FileWriter, and java.nio.',
      'Buffered stream operations (BufferedReader, BufferedWriter) for high-performance I/O.',
      'Object serialization and deserialization with Serializable interface and transient keyword.',
    ],
  },
  {
    day: 27,
    title: 'Multithreading & Concurrency',
    topics: ['Multithreading', 'Thread Class', 'Runnable Interface'],
    descriptions: [
      'Concurrent execution of two or more threads to maximize CPU core utilization.',
      'Creating threads by extending the Thread class and overriding the run() method.',
      'Implementing Runnable interface, thread lifecycle states, and thread synchronization basics.',
    ],
  },
  {
    day: 28,
    title: 'Lambda Expressions & Stream API',
    topics: ['Lambda Expressions', 'Functional Interfaces', 'Stream API'],
    descriptions: [
      'Concise anonymous function syntax (params) -> body introduced in Java 8.',
      'Functional interfaces with @FunctionalInterface (Predicate, Function, Consumer, Supplier).',
      'Processing collection data declaratively using Stream API (filter, map, reduce, collect).',
    ],
  },
  {
    day: 29,
    title: 'JDBC & Database Connectivity',
    topics: ['JDBC', 'Connecting Java with Database', 'CRUD Operations'],
    descriptions: [
      'Java Database Connectivity architecture, JDBC drivers, and DriverManager.',
      'Establishing database connections, Connection object, and Statement vs PreparedStatement.',
      'Executing SQL CRUD operations (INSERT, SELECT, UPDATE, DELETE) and processing ResultSet.',
    ],
  },
  {
    day: 30,
    title: 'Modern Java & Placement Mastery',
    topics: ['Java 8+ Features', 'Memory Management & Garbage Collection', 'Java Best Practices'],
    descriptions: [
      'Modern Java additions: Optional, records, sealed classes, pattern matching, and var keyword.',
      'JVM memory layout (Stack, Heap, Metaspace), garbage collection algorithms, and memory leak prevention.',
      'Clean coding standards, SOLID principles, effective unit testing, and technical interview preparation.',
    ],
  },
];

// ============================================================================
// SQL: 30-Day Complete Placement Syllabus (Exact Topics from User Request)
// ============================================================================
export const SQL_30_DAYS: Array<{
  day: number;
  title: string;
  topics: [string, string, string];
  descriptions: [string, string, string];
}> = [
  {
    day: 1,
    title: 'Introduction to SQL & Databases',
    topics: ['Introduction to SQL', 'DBMS vs RDBMS', 'SQL Databases & Tables'],
    descriptions: [
      'What SQL is, relational database concepts, and Structured Query Language standards.',
      'Differences between flat file DBMS and Relational DBMS (RDBMS) with tabular relationships.',
      'Database structures, tables, rows (records), columns (fields), and relational schemas.',
    ],
  },
  {
    day: 2,
    title: 'SQL Syntax & Data Types',
    topics: ['SQL Syntax', 'SQL Commands', 'Data Types'],
    descriptions: [
      'Rules of SQL syntax, case-insensitivity of keywords, semicolons, and code readability.',
      'Categorization of SQL commands into DDL, DML, DQL, DCL, and TCL.',
      'Standard data types: Numeric (INT, DECIMAL), Character (VARCHAR, CHAR), Date/Time, and Boolean.',
    ],
  },
  {
    day: 3,
    title: 'Data Definition Language (DDL)',
    topics: ['Creating Databases', 'Creating Tables', 'CREATE, ALTER, DROP'],
    descriptions: [
      'Commands to instantiate and select active databases with CREATE DATABASE and USE.',
      'Defining table schemas with column data types and column configurations.',
      'Modifying table structures with ALTER (ADD, MODIFY, DROP COLUMN) and deleting tables with DROP.',
    ],
  },
  {
    day: 4,
    title: 'Data Manipulation Language (DML)',
    topics: ['INSERT', 'UPDATE', 'DELETE'],
    descriptions: [
      'Inserting new records into tables using INSERT INTO table (cols) VALUES (vals).',
      'Modifying existing table records using UPDATE with essential WHERE clauses.',
      'Removing specific records with DELETE FROM table WHERE condition (and comparing with TRUNCATE).',
    ],
  },
  {
    day: 5,
    title: 'Basic Data Querying (DQL)',
    topics: ['SELECT', 'DISTINCT', 'Column Aliases'],
    descriptions: [
      'Querying data from tables using SELECT * and selecting specific column projections.',
      'Eliminating duplicate records in query result sets using SELECT DISTINCT.',
      'Renaming output columns and expressions for clarity using the AS alias keyword.',
    ],
  },
  {
    day: 6,
    title: 'Filtering Data with WHERE',
    topics: ['WHERE', 'Comparison Operators', 'Logical Operators'],
    descriptions: [
      'Filtering records to return only rows that satisfy specified conditions.',
      'Comparison operators (=, !=, <>, <, >, <=, >=) for numerical and textual comparisons.',
      'Combining multiple search conditions using logical operators AND, OR, and NOT.',
    ],
  },
  {
    day: 7,
    title: 'Sorting & Pagination',
    topics: ['ORDER BY', 'LIMIT / TOP', 'OFFSET'],
    descriptions: [
      'Sorting result sets in ascending (ASC) or descending (DESC) order on one or more columns.',
      'Restricting the maximum number of rows returned using LIMIT (MySQL/Postgres) or TOP (SQL Server).',
      'Skipping a specified number of rows with OFFSET to implement pagination in web applications.',
    ],
  },
  {
    day: 8,
    title: 'Pattern Matching & Ranges',
    topics: ['LIKE', 'Wildcards', 'IN, BETWEEN'],
    descriptions: [
      'Searching for specified patterns in string columns using the LIKE operator.',
      'Wildcard characters: percent sign (%) for zero or more characters and underscore (_) for single character.',
      'Matching against a list of literal values with IN and filtering value ranges with BETWEEN...AND.',
    ],
  },
  {
    day: 9,
    title: 'NULL Handling & Conditional Expressions',
    topics: ['IS NULL', 'IS NOT NULL', 'Conditional Expressions'],
    descriptions: [
      'Understanding NULL as the absence of a value (unknown) and why = NULL fails.',
      'Selecting rows containing missing values with IS NULL and non-empty rows with IS NOT NULL.',
      'Conditional value substitution and handling using COALESCE() and IFNULL() functions.',
    ],
  },
  {
    day: 10,
    title: 'Aggregate Functions',
    topics: ['Aggregate Functions', 'COUNT, SUM, AVG', 'MIN & MAX'],
    descriptions: [
      'Performing calculations on a set of column values and returning a single aggregated result.',
      'Counting rows with COUNT(*), counting non-nulls, and calculating totals (SUM) and averages (AVG).',
      'Determining minimum and maximum values across numerical, date, and text columns with MIN and MAX.',
    ],
  },
  {
    day: 11,
    title: 'Grouping Data & Group Filtering',
    topics: ['GROUP BY', 'HAVING Clause', 'GROUP BY with WHERE'],
    descriptions: [
      'Grouping rows with identical values in specified columns into summary aggregate rows.',
      'Filtering groups based on aggregate results using the HAVING clause (HAVING COUNT(*) > 5).',
      'Execution order and differences: WHERE filters raw individual rows before grouping, HAVING filters groups after.',
    ],
  },
  {
    day: 12,
    title: 'Integrity Constraints & Keys',
    topics: ['Constraints', 'Primary Key', 'Foreign Key'],
    descriptions: [
      'Enforcing business rules and relational data integrity at the database level.',
      'PRIMARY KEY constraint: Uniquely identifies each record, enforces NOT NULL and uniqueness.',
      'FOREIGN KEY constraint: Establishes referential integrity links to primary keys in related tables.',
    ],
  },
  {
    day: 13,
    title: 'Column Constraints & Rules',
    topics: ['Unique Constraint', 'NOT NULL Constraint', 'CHECK & DEFAULT Constraints'],
    descriptions: [
      'UNIQUE constraint: Ensuring all column values are distinct while allowing a single NULL.',
      'NOT NULL constraint: Enforcing that a column must always contain an explicit value upon insertion.',
      'CHECK (validating value criteria like age >= 18) and DEFAULT (assigning fallback default values).',
    ],
  },
  {
    day: 14,
    title: 'SQL Joins Foundations',
    topics: ['SQL Joins', 'Types of Joins', 'Cross Join'],
    descriptions: [
      'Combining columns from two or more tables based on a related column between them.',
      'Overview of join mechanisms: Inner, Outer (Left, Right, Full), and Cartesian joins.',
      'CROSS JOIN (Cartesian product): Combining every row of table 1 with every row of table 2.',
    ],
  },
  {
    day: 15,
    title: 'INNER JOIN & Multi-Table Joins',
    topics: ['INNER JOIN', 'Joining Multiple Tables', 'Self Join'],
    descriptions: [
      'Returning records that have matching values in both tables based on ON condition.',
      'Chaining three or more tables together in a single query (e.g., Users -> Orders -> OrderItems).',
      'Joining a table to itself to model hierarchical tree relationships (e.g., Employees and Managers).',
    ],
  },
  {
    day: 16,
    title: 'Outer Joins',
    topics: ['LEFT JOIN', 'RIGHT JOIN', 'FULL JOIN'],
    descriptions: [
      'LEFT OUTER JOIN: Returning all rows from the left table and matched rows from the right table.',
      'RIGHT OUTER JOIN: Returning all rows from the right table and matched rows from the left table.',
      'FULL OUTER JOIN: Returning all records when there is a match in either left or right table.',
    ],
  },
  {
    day: 17,
    title: 'Set Operations',
    topics: ['Set Operations', 'UNION & UNION ALL', 'INTERSECT & EXCEPT'],
    descriptions: [
      'Combining result sets of two or more SELECT queries conforming to matching column structures.',
      'UNION (combining and deduplicating rows) vs UNION ALL (fast union keeping all duplicate rows).',
      'INTERSECT (returning rows common to both queries) and EXCEPT / MINUS (rows in first but not second).',
    ],
  },
  {
    day: 18,
    title: 'Subqueries & Nested Queries',
    topics: ['Subqueries', 'Single-Row Subqueries', 'Multi-Row Subqueries'],
    descriptions: [
      'Nesting a query inside another SELECT, INSERT, UPDATE, or DELETE statement.',
      'Subqueries returning a single scalar value used with standard comparison operators (=, >, <).',
      'Subqueries returning multiple rows used with IN, ANY, ALL, and NOT IN operators.',
    ],
  },
  {
    day: 19,
    title: 'Correlated Subqueries & Existence',
    topics: ['Correlated Subqueries', 'EXISTS & NOT EXISTS', 'Nested Subqueries in FROM'],
    descriptions: [
      'Subqueries that reference columns from the outer query and execute once per candidate row.',
      'Testing whether a subquery returns any records efficiently using EXISTS and NOT EXISTS.',
      'Using derived tables (subqueries inside the FROM clause) with mandatory table aliases.',
    ],
  },
  {
    day: 20,
    title: 'String Functions & Transformations',
    topics: ['String Functions', 'UPPER & LOWER', 'SUBSTRING, CONCAT & LENGTH'],
    descriptions: [
      'Built-in scalar functions for processing textual data inside SQL queries.',
      'Case transformations: UPPER() and LOWER() for case-insensitive comparisons and formatting.',
      'Extracting character slices with SUBSTRING(), concatenating with CONCAT(), and finding LENGTH().',
    ],
  },
  {
    day: 21,
    title: 'Numeric & Date Functions',
    topics: ['Numeric Functions', 'Date & Time Functions', 'Type Conversion Functions (CAST)'],
    descriptions: [
      'Mathematical functions: ROUND(), CEIL(), FLOOR(), ABS(), MOD(), and POWER().',
      'Date manipulation: NOW(), CURRENT_DATE, DATEDIFF(), DATE_ADD(), and EXTRACT(YEAR FROM date).',
      'Explicitly converting column expressions between data types using CAST() and CONVERT().',
    ],
  },
  {
    day: 22,
    title: 'Database Views',
    topics: ['Views', 'Creating Views', 'Updating & Dropping Views'],
    descriptions: [
      'Virtual tables based on the result set of a stored SQL query to simplify complex queries.',
      'Creating reusable query abstractions with CREATE VIEW view_name AS SELECT....',
      'Updating data through updatable views and removing view definitions with DROP VIEW.',
    ],
  },
  {
    day: 23,
    title: 'Indexes & Query Optimization',
    topics: ['Database Indexes', 'Clustered Index', 'Non-Clustered Index & Performance'],
    descriptions: [
      'Database data structures (B-Trees) that accelerate row retrieval operations at the cost of writes.',
      'Clustered index: Dictates the physical storage order of table data (typically on Primary Key).',
      'Non-clustered indexes, composite indexes, and understanding query execution plans with EXPLAIN.',
    ],
  },
  {
    day: 24,
    title: 'Stored Procedures',
    topics: ['Stored Procedures', 'IN & OUT Parameters', 'Executing Procedures'],
    descriptions: [
      'Precompiled collections of SQL statements stored directly on the database server.',
      'Declaring input parameters (IN), output parameters (OUT), and INOUT parameters.',
      'Invoking stored procedures using the CALL or EXEC command and transaction encapsulation.',
    ],
  },
  {
    day: 25,
    title: 'User Defined Functions (UDF)',
    topics: ['User Defined Functions (UDF)', 'Scalar Functions', 'Table-Valued Functions'],
    descriptions: [
      'Custom reusable functions that compute and return values inside SQL statements.',
      'Scalar functions returning a single value that can be embedded directly in SELECT statements.',
      'Inline and multi-statement table-valued functions that return a table structure result set.',
    ],
  },
  {
    day: 26,
    title: 'Database Triggers',
    topics: ['Triggers in SQL', 'DML Triggers', 'BEFORE & AFTER Triggers'],
    descriptions: [
      'Automated stored programs that automatically fire in response to specific table events.',
      'Triggers responding to INSERT, UPDATE, or DELETE operations on specific target tables.',
      'BEFORE triggers (data validation/modification) vs AFTER triggers (audit logging and syncing).',
    ],
  },
  {
    day: 27,
    title: 'Transactions & ACID Properties',
    topics: ['Transactions & Concurrency', 'ACID Properties', 'COMMIT, ROLLBACK & SAVEPOINT'],
    descriptions: [
      'Logical units of work consisting of one or more SQL operations that succeed or fail together.',
      'ACID guarantees: Atomicity, Consistency, Isolation, and Durability in relational engines.',
      'Controlling transactions: START TRANSACTION, making changes permanent (COMMIT), undoing (ROLLBACK).',
    ],
  },
  {
    day: 28,
    title: 'Database Normalization',
    topics: ['Database Normalization', '1NF, 2NF, 3NF', 'BCNF & Denormalization'],
    descriptions: [
      'Systematic approach of decomposing tables to eliminate data redundancy and anomalies.',
      'First Normal Form (atomic values), Second Normal Form (no partial dependency), Third Normal Form (no transitive dependency).',
      'Boyce-Codd Normal Form (BCNF) and deliberate denormalization strategies for read-heavy analytics.',
    ],
  },
  {
    day: 29,
    title: 'Window Functions',
    topics: ['Window Functions', 'ROW_NUMBER & RANK', 'DENSE_RANK, LEAD & LAG'],
    descriptions: [
      'Performing calculations across a set of table rows related to the current row without collapsing rows.',
      'OVER (PARTITION BY ... ORDER BY), ROW_NUMBER() for unique ranks, and RANK() for tied rankings.',
      'DENSE_RANK() without gaps, and analytical offset functions LEAD() and LAG() for consecutive comparisons.',
    ],
  },
  {
    day: 30,
    title: 'Advanced SQL & Placement Prep',
    topics: ['Advanced SQL & Optimization', 'Common Table Expressions (CTEs - WITH)', 'Database Security & Best Practices'],
    descriptions: [
      'Writing clean modular queries and recursive hierarchies using Common Table Expressions (WITH clause).',
      'Preventing SQL injection via parameterized queries, user privilege management (GRANT/REVOKE).',
      'High-frequency placement interview SQL query drills, performance tuning, and database design screen defense.',
    ],
  },
];

// ============================================================================
// C++: 30-Day Placement Syllabus
// ============================================================================
export const CPP_30_DAYS: Array<{
  day: number;
  title: string;
  topics: [string, string, string];
  descriptions: [string, string, string];
}> = [
  {
    day: 1,
    title: 'C++ Introduction & Foundations',
    topics: ['Introduction to C++', 'Features of C++', 'C++ vs C'],
    descriptions: [
      'History of C++, Bjarne Stroustrup design goals, and high-performance systems programming.',
      'Core features: Fast execution, Object-Oriented Programming, Standard Template Library (STL), and hardware access.',
      'Key differences: C is procedural while C++ adds classes, templates, exceptions, references, and strict type checking.',
    ],
  },
  {
    day: 2,
    title: 'Setup, Structure & I/O',
    topics: ['C++ Setup & Compiler', 'Basic Syntax & Structure', 'First C++ Program (cout, cin)'],
    descriptions: [
      'Setting up GCC/Clang compilers, compiling with g++ -std=c++17, and build toolchains.',
      'Anatomy of a C++ file: #include <iostream>, using namespace std;, and int main() entry point.',
      'Console input and output streams: std::cout, std::cin, stream insertion (<<) and extraction (>>).',
    ],
  },
  {
    day: 3,
    title: 'Variables, Types & Constants',
    topics: ['Variables & Data Types', 'Primitive Data Types', 'Constants & Literals'],
    descriptions: [
      'Declaring and initializing variables in C++, identifier rules, and memory sizes.',
      'Fundamental types: int, short, long, float, double, char, bool, and void.',
      'Defining constants with const and compile-time constants with constexpr keyword.',
    ],
  },
  {
    day: 4,
    title: 'Operators & Precedence',
    topics: ['Operators', 'Arithmetic & Relational Operators', 'Logical & Bitwise Operators'],
    descriptions: [
      'Overview of C++ operators, expressions, operator precedence, and associativity.',
      'Arithmetic operators (+, -, *, /, %) and comparison operators (==, !=, <, >, <=, >=).',
      'Logical operators (&&, ||, !) with short-circuiting, and bitwise operators (&, |, ^, ~, <<, >>).',
    ],
  },
  {
    day: 5,
    title: 'Conditionals & Branching',
    topics: ['Conditional Statements', 'if, else, else if', 'switch Statement'],
    descriptions: [
      'Control flow decision making based on boolean conditions in C++.',
      'Multi-branch evaluation using if, else if, and else blocks with nested branching.',
      'Integer/enum multi-case branching with switch, break, default, and fallthrough prevention.',
    ],
  },
  {
    day: 6,
    title: 'Loops & Iteration',
    topics: ['Loops in C++', 'for Loop', 'while & do-while Loops'],
    descriptions: [
      'Repetitive code execution, iteration logic, and termination conditions.',
      'Standard for loop syntax and modern C++11 range-based for loops (for (const auto& x : container)).',
      'Entry-controlled while loop vs exit-controlled do-while loop executing at least once.',
    ],
  },
  {
    day: 7,
    title: 'Loop Control & Jump Statements',
    topics: ['break & continue', 'Nested Loops', 'Loop Control'],
    descriptions: [
      'Exiting loops early with break and advancing to the next iteration with continue.',
      'Constructing multi-dimensional algorithms, matrix traversal, and nested loops.',
      'Managing loop efficiency, infinite loop hazards, and loop invariants.',
    ],
  },
  {
    day: 8,
    title: 'Functions Basics',
    topics: ['Functions', 'Function Declaration & Definition', 'Parameters & Return Types'],
    descriptions: [
      'Modularity, code reusability, function prototypes, and header file separation.',
      'Writing function definitions with explicit parameter lists and return type specifications.',
      'Returning values, void functions, and compiler type checking across function calls.',
    ],
  },
  {
    day: 9,
    title: 'Function Overloading & Inlining',
    topics: ['Function Overloading', 'Default Arguments', 'Inline Functions'],
    descriptions: [
      'Defining multiple functions with the same name differentiated by parameter signatures.',
      'Specifying default argument values in function declarations for optional parameters.',
      'Using the inline keyword to suggest compiler inlining and eliminate function call overhead.',
    ],
  },
  {
    day: 10,
    title: 'Recursion & Call Stack',
    topics: ['Recursion', 'Base Case & Recursive Calls', 'Call Stack & Memory'],
    descriptions: [
      'Recursive problem decomposition where functions call themselves on smaller inputs.',
      'Writing base conditions to prevent infinite recursion and formulating recurrence relations.',
      'Understanding stack activation records, stack frames, and avoiding stack overflow.',
    ],
  },
  {
    day: 11,
    title: 'Arrays & Matrices',
    topics: ['Arrays', 'One-Dimensional Arrays', 'Multi-Dimensional Arrays'],
    descriptions: [
      'Contiguous memory allocation of fixed-size homogeneous elements and 0-based indexing.',
      'Declaring, initializing, and traversing 1D arrays, and array bounds safety issues.',
      '2D matrices, row-major memory layout, and passing multi-dimensional arrays to functions.',
    ],
  },
  {
    day: 12,
    title: 'Pointers Foundations',
    topics: ['Pointers in C++', 'Pointer Basics & Dereferencing', 'Pointer Arithmetic'],
    descriptions: [
      'Variables that store memory addresses of other variables in C++.',
      'The address-of operator (&) and dereference operator (*) to read and write memory.',
      'Pointer increment, decrement, offset addition, and scaling by sizeof(T).',
    ],
  },
  {
    day: 13,
    title: 'Dynamic Memory Allocation',
    topics: ['Pointers & Arrays', 'Dynamic Memory Allocation', 'new & delete Operators'],
    descriptions: [
      'Relationship between pointer arithmetic and array indexing (arr[i] == *(arr + i)).',
      'Heap memory allocation at runtime using the new operator and array new (new T[n]).',
      'Releasing heap memory using delete and delete[] to prevent memory leaks.',
    ],
  },
  {
    day: 14,
    title: 'References in C++',
    topics: ['References', 'Pass by Value vs Pass by Reference', 'const References'],
    descriptions: [
      'Creating aliases for existing variables using reference syntax (T& ref = var).',
      'Comparing pass-by-value copies with pass-by-reference zero-copy mutation.',
      'Using const T& for performant read-only argument passing without expensive object copies.',
    ],
  },
  {
    day: 15,
    title: 'Strings in C++',
    topics: ['Strings in C++', 'C-Strings (char[])', 'std::string Class & Methods'],
    descriptions: [
      'Working with textual data in C++: C-style null-terminated arrays vs std::string.',
      'Null-terminated character arrays (\'\\0\'), strlen, strcpy, and buffer overflow hazards.',
      'The standard library std::string class: size(), append(), substr(), find(), and concatenation (+).',
    ],
  },
  {
    day: 16,
    title: 'Structures & Enums',
    topics: ['Structures & Unions', 'struct Syntax & Members', 'union & enum'],
    descriptions: [
      'User-defined composite types grouping heterogeneous member variables.',
      'Declaring structs, accessing members via dot (.), and accessing via pointer arrow (->).',
      'Memory sharing in unions, traditional enums, and type-safe modern enum class.',
    ],
  },
  {
    day: 17,
    title: 'Classes & Objects',
    topics: ['Classes & Objects', 'Constructors & Destructors', 'this Pointer'],
    descriptions: [
      'Classes as blueprints encapsulating data members and member functions.',
      'Default, parameterized, and copy constructors; destructor cleanup (~ClassName).',
      'The implicit this pointer pointing to the current object instance inside member methods.',
    ],
  },
  {
    day: 18,
    title: 'Access Modifiers & Encapsulation',
    topics: ['Access Specifiers', 'public, private, protected', 'Getters & Setters'],
    descriptions: [
      'Controlling member visibility and access boundaries in C++ classes.',
      'public (open access), private (class internal only), and protected (derived classes access).',
      'Writing getter and setter accessor methods to protect class invariants.',
    ],
  },
  {
    day: 19,
    title: 'OOP: Encapsulation & Abstraction',
    topics: ['Encapsulation', 'Abstraction', 'Data Hiding'],
    descriptions: [
      'Bundling data and operations into classes to maintain internal consistency.',
      'Presenting essential interfaces to callers while hiding implementation complexities.',
      'Preventing unauthorized direct access to sensitive data fields through private scoping.',
    ],
  },
  {
    day: 20,
    title: 'Inheritance in C++',
    topics: ['Inheritance', 'Single & Multiple Inheritance', 'Multilevel & Hierarchical Inheritance'],
    descriptions: [
      'Deriving new classes from base classes using public, protected, or private inheritance.',
      'Single inheritance and C++ support for multiple inheritance (and diamond problem resolution).',
      'Chaining base to derived constructors and hierarchical class family trees.',
    ],
  },
  {
    day: 21,
    title: 'Polymorphism & Virtual Functions',
    topics: ['Polymorphism', 'Function Overriding', 'Virtual Functions & Pure Virtual Functions'],
    descriptions: [
      'Enabling objects of different derived classes to respond differently to the same call.',
      'Redefining base class methods in derived classes using the override specifier.',
      'The virtual keyword, vtable/vptr mechanics, and pure virtual functions (= 0) for interfaces.',
    ],
  },
  {
    day: 22,
    title: 'Abstract Classes & Destructors',
    topics: ['Abstract Classes', 'Interface Design', 'Virtual Destructors'],
    descriptions: [
      'Classes containing at least one pure virtual function that cannot be instantiated directly.',
      'Creating pure interface contracts in C++ using abstract classes.',
      'Why base classes must define virtual destructors to ensure complete derived object cleanup.',
    ],
  },
  {
    day: 23,
    title: 'Friend Members & Operator Overloading',
    topics: ['Friend Functions & Classes', 'Static Members', 'Operator Overloading'],
    descriptions: [
      'Granting external functions or classes access to private members using the friend keyword.',
      'static member variables shared across all class instances and static utility methods.',
      'Customizing operator behavior for user-defined classes (e.g. operator+, operator<<).',
    ],
  },
  {
    day: 24,
    title: 'File Handling & Streams',
    topics: ['File Handling in C++', 'fstream, ifstream, ofstream', 'Reading & Writing Files'],
    descriptions: [
      'Working with persistent disk files using C++ stream library classes in <fstream>.',
      'ifstream for input file reads, ofstream for output writes, and fstream for bidirectional I/O.',
      'Opening modes (ios::in, ios::out, ios::app), line-by-line reading with getline, and EOF handling.',
    ],
  },
  {
    day: 25,
    title: 'Exception Handling',
    topics: ['Exception Handling', 'try, catch, throw', 'Standard & Custom Exceptions'],
    descriptions: [
      'Detecting and handling runtime anomalies gracefully without abnormal termination.',
      'Throwing exceptions with throw, inspecting in try blocks, and capturing in catch handlers.',
      'Standard library exception hierarchy (<stdexcept>, std::exception) and custom exception classes.',
    ],
  },
  {
    day: 26,
    title: 'Templates & Generic Programming',
    topics: ['Templates', 'Function Templates', 'Class Templates'],
    descriptions: [
      'Writing type-independent code instantiated at compile-time via monomorphization.',
      'Template functions (template <typename T> T maxVal(T a, T b)) working across multiple types.',
      'Generic container classes (template <typename T> class Stack) and template specializations.',
    ],
  },
  {
    day: 27,
    title: 'Standard Template Library: Sequence Containers',
    topics: ['Standard Template Library (STL) Containers', 'vector & list', 'deque & array'],
    descriptions: [
      'The three components of STL: Containers, Algorithms, and Iterators.',
      'std::vector (dynamic array, amortized O(1) push_back) vs std::list (doubly-linked list).',
      'std::deque (double-ended queue) and std::array (fixed-size compile-time stack array).',
    ],
  },
  {
    day: 28,
    title: 'STL: Associative Containers',
    topics: ['STL Associative Containers', 'set & multiset', 'map & multimap'],
    descriptions: [
      'Self-balancing Red-Black tree associative containers providing O(log N) operations.',
      'std::set (unique sorted keys) and std::multiset (allowing duplicate sorted keys).',
      'std::map (sorted key-value pairs) and std::unordered_map (hash table O(1) average lookup).',
    ],
  },
  {
    day: 29,
    title: 'STL Algorithms & Iterators',
    topics: ['STL Algorithms', 'sort, reverse, binary_search', 'Iterators & Lambda Expressions'],
    descriptions: [
      'Standard algorithms in <algorithm> working uniformly across all container types.',
      'std::sort (Introsort O(N log N)), std::reverse, std::binary_search, and std::find.',
      'Iterator navigation (begin(), end()) and modern C++ lambda expressions ([capture](args) { body }).',
    ],
  },
  {
    day: 30,
    title: 'Modern C++ & Placement Mastery',
    topics: ['Modern C++ Features', 'auto & Smart Pointers (unique_ptr, shared_ptr)', 'Move Semantics & Best Practices'],
    descriptions: [
      'Modern features: auto type deduction, nullptr, strongly typed enums, and structured bindings.',
      'Resource Acquisition Is Initialization (RAII) and smart pointers in <memory> eliminating raw delete.',
      'Move semantics with rvalue references (&&) and std::move, placement whiteboarding, and technical interview defense.',
    ],
  },
];

// ============================================================================
// C: 30-Day Placement Syllabus
// ============================================================================
export const C_30_DAYS: Array<{
  day: number;
  title: string;
  topics: [string, string, string];
  descriptions: [string, string, string];
}> = [
  {
    day: 1,
    title: 'Introduction to C & Program Structure',
    topics: ['Introduction to C', 'Features of C', 'Structure of a C Program'],
    descriptions: [
      'Dennis Ritchie origin of C at Bell Labs, procedural paradigm, and efficiency in systems programming.',
      'Core features: Low-level memory access, simplicity, portability, and high execution speed.',
      'Anatomy of a C program: Preprocessor directives, header inclusions, and int main() return code.',
    ],
  },
  {
    day: 2,
    title: 'Compilation & First Program',
    topics: ['C Compilers & GCC', 'Compilation Process', 'First C Program (printf, scanf)'],
    descriptions: [
      'Setting up GCC compiler, flags (-Wall, -O2), and running binaries in the terminal.',
      'The 4 compilation phases: Preprocessing, Compilation to assembly, Assembly to machine code, and Linking.',
      'Writing, building, and running Hello World with formatted input/output (printf, scanf).',
    ],
  },
  {
    day: 3,
    title: 'Variables, Constants & Data Types',
    topics: ['Variables & Constants', 'Data Types (int, float, char, double)', 'Format Specifiers & Escape Sequences'],
    descriptions: [
      'Variable declaration, memory allocation, and constants using const and #define.',
      'Primitive data types in C: signed/unsigned int, short, long, float, double, and char.',
      'Format specifiers (%d, %f, %c, %s, %p) and escape characters (\\n, \\t, \\0).',
    ],
  },
  {
    day: 4,
    title: 'Operators & Expressions',
    topics: ['Operators in C', 'Arithmetic & Relational Operators', 'Logical & Assignment Operators'],
    descriptions: [
      'Expressions, operator precedence, associativity, and evaluation order in C.',
      'Arithmetic operators (+, -, *, /, %) and relational comparison operators (==, !=, <, >, <=, >=).',
      'Logical operators (&&, ||, !) with short-circuit evaluation, and assignment operators (+=, *=).',
    ],
  },
  {
    day: 5,
    title: 'Bitwise Operators & Bit Manipulation',
    topics: ['Bitwise Operators', 'Bitwise AND, OR, XOR, NOT', 'Shift Operators (<<, >>)'],
    descriptions: [
      'Operating directly on binary bit representations of integer variables.',
      'Bitwise AND (&), OR (|), XOR (^), and 1s complement NOT (~) operations.',
      'Left shift (<<) for multiplication by 2, right shift (>>) for division, and bitmasking.',
    ],
  },
  {
    day: 6,
    title: 'Conditionals & Decision Making',
    topics: ['Conditional Statements', 'if, else, else if', 'Nested if & Ternary Operator'],
    descriptions: [
      'Directing control flow using boolean evaluation in C (0 as false, non-zero as true).',
      'Branching with if, else, and multi-condition else if ladders.',
      'Nested conditional hierarchies and concise ternary conditional expressions (cond ? a : b).',
    ],
  },
  {
    day: 7,
    title: 'Switch Statement & Branching',
    topics: ['Switch Statement', 'switch-case Syntax', 'break & default in switch'],
    descriptions: [
      'Multi-way branching on integral and character expressions.',
      'Syntax of switch, case labels, duplicate case prevention, and constants requirement.',
      'Preventing unintended fallthrough with break statements and providing fallback default blocks.',
    ],
  },
  {
    day: 8,
    title: 'Loops: while & do-while',
    topics: ['Loops in C', 'while Loop', 'do-while Loop'],
    descriptions: [
      'Repetitive execution, loop initialization, condition evaluation, and updates.',
      'Entry-controlled while loop for unknown iteration counts based on conditions.',
      'Exit-controlled do-while loop guaranteeing at least one execution before condition testing.',
    ],
  },
  {
    day: 9,
    title: 'for Loop & Iteration Controls',
    topics: ['for Loop', 'Nested Loops', 'Infinite Loops & Best Practices'],
    descriptions: [
      'Three-expression for loop syntax: initialization, test condition, and step increment.',
      'Constructing nested loops for 2D matrix traversal and tabular algorithms.',
      'Understanding infinite loops (for(;;)), loop invariant testing, and termination guarantees.',
    ],
  },
  {
    day: 10,
    title: 'Jump Statements',
    topics: ['Jump Statements', 'break', 'continue & goto'],
    descriptions: [
      'Transferring program control unconditionally to another point in the execution.',
      'Exiting loops and switches immediately with the break statement.',
      'Skipping remaining loop body with continue, and why goto should be avoided in production.',
    ],
  },
  {
    day: 11,
    title: 'One-Dimensional Arrays',
    topics: ['1D Arrays', 'Declaration & Initialization', 'Accessing Elements & Traversal'],
    descriptions: [
      'Sequential collection of fixed-size homogeneous elements stored in contiguous memory.',
      'Array syntax, size bounds, compile-time initialization, and garbage values in uninitialized arrays.',
      'Zero-indexed element access, looping through arrays, and out-of-bounds memory vulnerabilities.',
    ],
  },
  {
    day: 12,
    title: 'Multi-Dimensional Arrays & Matrices',
    topics: ['2D Arrays', 'Matrix Operations', 'Multidimensional Arrays'],
    descriptions: [
      'Arrays of arrays, row-major contiguous memory layout in C.',
      'Matrix addition, subtraction, multiplication, and transposition algorithms.',
      'Passing multi-dimensional arrays to functions with mandatory column dimensions.',
    ],
  },
  {
    day: 13,
    title: 'Strings in C',
    topics: ['Strings in C', 'Character Arrays & Null Terminator', 'gets, puts, fgets'],
    descriptions: [
      'Strings represented as char arrays terminated with null character (\'\\0\').',
      'Memory size vs string length, string literals stored in read-only data segment.',
      'Safe string input reading with fgets() to prevent buffer overflows vs dangerous gets().',
    ],
  },
  {
    day: 14,
    title: 'String Library Functions',
    topics: ['String Functions', 'strlen, strcpy, strcat', 'strcmp, strrev & string.h'],
    descriptions: [
      'Standard C library string manipulation functions declared in <string.h>.',
      'Computing length with strlen(), copying with strcpy()/strncpy(), and concatenating with strcat().',
      'Lexicographical comparisons with strcmp(), reversing strings, and tokenizing with strtok().',
    ],
  },
  {
    day: 15,
    title: 'Functions Basics',
    topics: ['Functions', 'Function Declaration & Definition', 'Arguments & Return Values'],
    descriptions: [
      'Modular code architecture, avoiding code duplication, and top-down program design.',
      'Function prototypes, function declarations, definitions, and header file conventions.',
      'Passing arguments to functions, specifying return types, and void functions.',
    ],
  },
  {
    day: 16,
    title: 'Function Types & Recursion',
    topics: ['Types of Functions', 'Call by Value', 'Recursion Basics'],
    descriptions: [
      'Categorizing functions based on argument presence and return value capabilities.',
      'Call by value mechanics: Arguments are copied and modifications inside functions do not affect callers.',
      'Functions calling themselves, base case requirement, and call stack frame allocation.',
    ],
  },
  {
    day: 17,
    title: 'Pointers Foundations',
    topics: ['Pointers', 'Pointer Basics & Address-of (&)', 'Dereferencing (*) & Pointer Types'],
    descriptions: [
      'Variables that store memory addresses of other variables in C.',
      'The address-of operator (&) and declaring pointer variables with asterisk (*).',
      'Dereferencing pointers to access or mutate values, NULL pointers, and void* pointers.',
    ],
  },
  {
    day: 18,
    title: 'Pointer Arithmetic & Arrays',
    topics: ['Pointers & Arrays', 'Pointer Arithmetic', 'Array of Pointers'],
    descriptions: [
      'Close relationship between pointers and arrays: Array names decay to pointers to first element.',
      'Pointer increment, decrement, and offsets scaled automatically by sizeof(data_type).',
      'Creating arrays of pointers (e.g. array of strings) and pointer-to-pointer (**ptr).',
    ],
  },
  {
    day: 19,
    title: 'Pointers with Functions',
    topics: ['Pointers & Functions', 'Call by Reference', 'Function Pointers'],
    descriptions: [
      'Passing pointers as function parameters to allow functions to mutate caller variables.',
      'Simulating call-by-reference in C using memory addresses and pointer dereferencing.',
      'Declaring and invoking function pointers for callbacks and dynamic dispatch table.',
    ],
  },
  {
    day: 20,
    title: 'Dynamic Memory Allocation',
    topics: ['Dynamic Memory Allocation', 'malloc()', 'calloc()'],
    descriptions: [
      'Allocating heap memory at runtime using standard library functions in <stdlib.h>.',
      'malloc(size): Allocating uninitialized raw bytes on the heap and casting returned void*.',
      'calloc(num, size): Allocating contiguous heap blocks initialized to zero.',
    ],
  },
  {
    day: 21,
    title: 'Memory Management & Leaks',
    topics: ['Memory Management', 'realloc()', 'free() & Memory Leaks'],
    descriptions: [
      'Managing dynamic memory lifecycles responsibly in systems programming.',
      'realloc(ptr, new_size): Resizing previously allocated heap memory blocks dynamically.',
      'Releasing memory with free(), setting freed pointers to NULL, and preventing memory leaks.',
    ],
  },
  {
    day: 22,
    title: 'Structures (struct) in C',
    topics: ['Structures (struct)', 'Declaring & Initializing Structures', 'Accessing Members (.)'],
    descriptions: [
      'User-defined composite types grouping variables of different data types under one name.',
      'struct keyword syntax, struct variable declaration, and compile-time initialization.',
      'Accessing structure fields using the dot (.) operator and passing structs to functions.',
    ],
  },
  {
    day: 23,
    title: 'Advanced Structures & Pointers',
    topics: ['Advanced Structures', 'Nested Structures', 'Array of Structures & Pointer to Structure (->)'],
    descriptions: [
      'Embedding structures inside other structures to model hierarchical real-world data.',
      'Declaring arrays of structures to represent database-like records in memory.',
      'Pointers to structures and accessing members cleanly via the arrow operator (ptr->member).',
    ],
  },
  {
    day: 24,
    title: 'Unions, Typedef & Enums',
    topics: ['Unions & Typedef', 'union Basics', 'typedef Keyword & enum'],
    descriptions: [
      'union concept: Members share the same memory location (sized to largest member).',
      'Creating clear type aliases using the typedef keyword to simplify complex type signatures.',
      'Enumerated types (enum) for defining named integer constants and improving code clarity.',
    ],
  },
  {
    day: 25,
    title: 'File Handling: Reading Files',
    topics: ['File Handling', 'File Pointers & fopen(), fclose()', 'Reading Files (fgetc, fgets, fscanf)'],
    descriptions: [
      'Working with persistent disk files in C using FILE pointers declared in <stdio.h>.',
      'Opening files with fopen() in read modes ("r", "rb"), checking for NULL, and closing with fclose().',
      'Reading character-by-character with fgetc(), line-by-line with fgets(), and formatted reads with fscanf().',
    ],
  },
  {
    day: 26,
    title: 'File Handling: Writing Files',
    topics: ['Writing to Files', 'fputc, fputs, fprintf', 'Binary Files (fread, fwrite)'],
    descriptions: [
      'Opening files for writing ("w") and appending ("a") to persist program output.',
      'Writing single characters with fputc(), strings with fputs(), and formatted text with fprintf().',
      'Reading and writing raw binary structures directly to disk with fread() and fwrite().',
    ],
  },
  {
    day: 27,
    title: 'Random Access in Files',
    topics: ['Random Access in Files', 'fseek()', 'ftell() & rewind()'],
    descriptions: [
      'Navigating file read/write position pointers non-sequentially for fast record lookups.',
      'fseek(fp, offset, origin) with SEEK_SET, SEEK_CUR, and SEEK_END positioning.',
      'Querying current file pointer byte position with ftell() and resetting to start with rewind().',
    ],
  },
  {
    day: 28,
    title: 'Preprocessor Directives & Macros',
    topics: ['Preprocessor Directives', '#define & Macros', '#include & Conditional Compilation (#ifdef)'],
    descriptions: [
      'Source code preprocessing steps that execute before the C compiler runs.',
      'Defining constants and parameterized inline macros with #define (and macro pitfalls).',
      'Header inclusion (#include), include guards, and conditional compilation (#ifdef, #ifndef, #endif).',
    ],
  },
  {
    day: 29,
    title: 'Command Line Arguments & Environment',
    topics: ['Command Line Arguments', 'argc & argv', 'Environment Variables'],
    descriptions: [
      'Passing parameters to C programs from the shell command line.',
      'int main(int argc, char *argv[]) parameters: Argument count (argc) and argument vector (argv).',
      'Reading environment variables in C using getenv() from <stdlib.h>.',
    ],
  },
  {
    day: 30,
    title: 'C Best Practices & Placement Mastery',
    topics: ['C Best Practices', 'Memory Safety & Segmentation Faults', 'Placement Interview Preparation & Projects'],
    descriptions: [
      'Avoiding segmentation faults, buffer overflows, dangling pointers, and double-free errors.',
      'Memory debugging tools (Valgrind, GDB) and writing clean modular C code with header files.',
      'High-yield placement interview questions on pointers, bit manipulation, linked lists, and capstone review.',
    ],
  },
];

// Factory functions
export function getJava30Days(): RoadmapTask[] {
  return createStructured30Days('java', 'JVM & Java Standard Library Lab', JAVA_30_DAYS);
}

export function getSql30Days(): RoadmapTask[] {
  return createStructured30Days('sql', 'SQL Relational Database Console', SQL_30_DAYS);
}

export function getCpp30Days(): RoadmapTask[] {
  return createStructured30Days('cpp', 'C++ Compiler & STL Playground', CPP_30_DAYS);
}

export function getC30Days(): RoadmapTask[] {
  return createStructured30Days('c', 'C Terminal & GCC Pipeline', C_30_DAYS);
}
