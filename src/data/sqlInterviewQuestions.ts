export interface SqlInterviewQuestion {
  id: string;
  round: number;
  roundTitle: string;
  category: 'Technical' | 'HR / Behavioral';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  question: string;
  expectedKeypoints: string[];
  modelAnswer: string;
}

export interface SqlRoundMeta {
  round: number;
  title: string;
  shortTitle: string;
  category: 'Technical' | 'HR / Behavioral';
  description: string;
}

export const SQL_INTERVIEW_ROUNDS: SqlRoundMeta[] = [
  {
    round: 1,
    title: 'Round 1 — HR & Behavioral Questions',
    shortTitle: 'Round 1: HR & Intro',
    category: 'HR / Behavioral',
    description: 'Self-intro, technical strengths, weakness reflections, company motivation, and 5-year data engineering trajectory.',
  },
  {
    round: 2,
    title: 'Round 2 — SQL Basics & RDBMS Architecture',
    shortTitle: 'Round 2: Basics & Architecture',
    category: 'Technical',
    description: 'SQL definition, DBMS vs RDBMS, tables, rows/records, columns, NULL values vs 0 vs empty strings.',
  },
  {
    round: 3,
    title: 'Round 3 — Keys & Integrity Constraints ⭐',
    shortTitle: 'Round 3: Keys & Constraints',
    category: 'Technical',
    description: 'Primary, Foreign, Candidate, Composite, and Unique keys, NOT NULL, CHECK, DEFAULT, and multi-key rules.',
  },
  {
    round: 4,
    title: 'Round 4 — SQL Commands (DDL, DML, DQL, DCL, TCL) ⭐',
    shortTitle: 'Round 4: SQL Command Sets',
    category: 'Technical',
    description: 'CREATE, ALTER, DROP, TRUNCATE, DELETE, INSERT, UPDATE, SELECT, COMMIT, ROLLBACK, and DROP vs TRUNCATE vs DELETE.',
  },
  {
    round: 5,
    title: 'Round 5 — Clauses & Filtering',
    shortTitle: 'Round 5: Clauses & Filtering',
    category: 'Technical',
    description: 'WHERE, DISTINCT, ORDER BY, GROUP BY, HAVING, WHERE vs HAVING, and LIMIT/OFFSET pagination.',
  },
  {
    round: 6,
    title: 'Round 6 — SQL Joins 🔥 Very Important',
    shortTitle: 'Round 6: SQL Joins',
    category: 'Technical',
    description: 'INNER JOIN, LEFT JOIN, RIGHT JOIN, FULL OUTER JOIN, CROSS JOIN, and Self Joins with join conditions.',
  },
  {
    round: 7,
    title: 'Round 7 — Aggregate & Scalar Functions',
    shortTitle: 'Round 7: Functions & Aggregates',
    category: 'Technical',
    description: 'Aggregate functions (COUNT, SUM, AVG, MIN, MAX), scalar functions, string manipulation, and date/time functions.',
  },
  {
    round: 8,
    title: 'Round 8 — Subqueries & Set Operators',
    shortTitle: 'Round 8: Subqueries & Sets',
    category: 'Technical',
    description: 'Single-row/multi-row subqueries, correlated subqueries, UNION vs UNION ALL, INTERSECT, and EXCEPT / MINUS.',
  },
  {
    round: 9,
    title: 'Round 9 — Transactions & ACID Properties',
    shortTitle: 'Round 9: Transactions & ACID',
    category: 'Technical',
    description: 'Database transactions, ACID properties (Atomicity, Consistency, Isolation, Durability), and deadlocks.',
  },
];

export const SQL_MOCK_INTERVIEW_QUESTIONS: SqlInterviewQuestion[] = [
  // ==========================================
  // ROUND 1: HR & BEHAVIORAL QUESTIONS
  // ==========================================
  {
    id: 'sql_hr_1',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'Tell me about yourself.',
    expectedKeypoints: [
      'Concise professional summary: educational background and specialization in data / backend engineering',
      'Hands-on experience writing complex SQL queries, database modeling, schema optimization, and analytics',
      'Key database systems used (PostgreSQL, MySQL, Oracle, SQL Server, Snowflake, BigQuery)',
      'Why you are enthusiastic about applying data querying and performance tuning in this role',
    ],
    modelAnswer:
      "Hello! I am a software and data engineer with a strong foundation in database architecture, relational modeling, and SQL query optimization. Over my academic and professional journey, I have designed normalized relational schemas, written complex queries involving multi-table joins, window functions, and Common Table Expressions (CTEs), and fine-tuned indexing strategies to drastically reduce query latency on production workloads. In my recent projects, I developed backend services where data integrity, ACID transactional consistency, and fast retrieval were paramount. I am passionate about understanding how databases work under the hood—from disk page storage and b-tree indexes to execution query planners—and I am excited about the opportunity to bring my analytical rigor and database engineering skills to your team.",
  },
  {
    id: 'sql_hr_2',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'Why should we hire you?',
    expectedKeypoints: [
      'Strong dual proficiency in database theory (normalization, ACID, indexing) and practical querying (joins, aggregates, window functions)',
      'Focus on query performance, indexing efficiency, and preventing common anti-patterns like N+1 queries and full table scans',
      'Strong problem-solving mindset and debugging acumen when troubleshooting slow queries or deadlocks',
      'Eagerness to collaborate with product, backend, and data analytics teams to build robust data pipelines',
    ],
    modelAnswer:
      "You should hire me because I combine solid theoretical foundations in relational database design with practical, battle-tested SQL query engineering. Rather than simply writing queries that return the right output, I actively think about cost: execution plans, index scans vs sequential scans, memory consumption, and lock contention. I have a proven track record of designing clean, normalized 3NF schemas that preserve referential integrity while knowing when and how to selectively denormalize for high-throughput analytical workloads. Furthermore, I am a clear communicator who collaborates seamlessly across backend engineering, data science, and DevOps teams to ensure database reliability and scalability.",
  },
  {
    id: 'sql_hr_3',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'What are your strengths and weaknesses?',
    expectedKeypoints: [
      'Strengths: Logical reasoning, deep understanding of SQL execution order, schema design, and query optimization',
      'Weakness: Tendency to obsess over micro-optimizations or premature index creation on small tables',
      'Active remediation: Using profiling data, pg_stat_statements/EXPLAIN metrics, and clear SLAs to guide optimization efforts',
    ],
    modelAnswer:
      "One of my greatest strengths is my structured analytical thinking and deep grasp of the relational model. Because I understand the logical processing order of SQL statements—filtering with WHERE before grouping, aggregating, and then applying HAVING and window functions—I write clean, idiomatic, and highly performant queries on the first pass. As for a weakness, early in my career I had a tendency toward premature optimization, such as over-indexing small tables or writing overly complex CTEs before measuring actual query latency. To overcome this, I now adopt a strictly data-driven profiling approach: I use EXPLAIN ANALYZE, monitor disk I/O and buffer hits, and only optimize queries that show genuine bottlenecks in staging or production telemetry.",
  },
  {
    id: 'sql_hr_4',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'Why do you want to join our company?',
    expectedKeypoints: [
      'Genuine appreciation for the company mission, data scale, and technological challenges',
      'Excitement for working on real-world datasets where concurrency, high availability, and schema evolution matter',
      'Desire to grow within a high-standard engineering culture with experienced database and backend peers',
    ],
    modelAnswer:
      "I have been closely following your engineering team's work, particularly how your platform handles massive transaction volumes with minimal latency. Working at this scale presents fascinating database challenges: balancing write throughput with read replicas, managing schema migrations with zero downtime, and tuning complex queries for sub-second responses. Your team's engineering blog posts on database scaling and architectural resilience resonated deeply with me. Joining your company gives me the opportunity to contribute to high-impact products while learning from top-tier database and infrastructure engineers.",
  },
  {
    id: 'sql_hr_5',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Questions',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'Where do you see yourself in 5 years?',
    expectedKeypoints: [
      'Progressing into a senior data engineer, database architect, or lead backend systems engineer',
      'Deepening expertise in distributed databases (NewSQL, distributed CockroachDB/Spanner), sharding, and high-availability topologies',
      'Mentoring junior engineers and setting organization-wide database design and indexing standards',
    ],
    modelAnswer:
      "In 5 years, I see myself as a Senior Database Engineer or Data Architect, leading the technical design and optimization of mission-critical database platforms. I aim to expand my expertise from relational database tuning and warehousing into distributed systems, partition management, and NewSQL architectures. In addition to technical mastery, I want to take on mentorship responsibilities—helping junior developers master SQL best practices, preventing query bottlenecks early in code reviews, and establishing reliable schema migration and disaster recovery patterns for the entire organization.",
  },

  // ==========================================
  // ROUND 2: SQL BASICS & RDBMS ARCHITECTURE
  // ==========================================
  {
    id: 'sql_basics_1',
    round: 2,
    roundTitle: 'Round 2 — SQL Basics & RDBMS Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is SQL?',
    expectedKeypoints: [
      'SQL stands for Structured Query Language',
      'Standardized declarative language (ANSI/ISO) for interacting with relational databases',
      'Used to query, insert, update, delete data, and manage database schemas, indexes, and user access permissions',
    ],
    modelAnswer:
      "SQL (Structured Query Language) is the standard declarative programming language used to communicate with, manage, and manipulate relational database management systems (RDBMS). Unlike imperative languages where you specify step-by-step how to compute a result, in SQL you declaratively state *what* data you want (e.g., SELECT columns FROM table WHERE condition), and the database query optimizer figures out the most efficient execution plan. SQL is ANSI and ISO standardized, though most database engines (PostgreSQL, MySQL, Oracle, SQL Server, SQLite) offer engine-specific dialects and extensions.",
  },
  {
    id: 'sql_basics_2',
    round: 2,
    roundTitle: 'Round 2 — SQL Basics & RDBMS Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a database?',
    expectedKeypoints: [
      'Organized collection of structured data stored electronically on disk or in memory',
      'Designed for efficient insertion, retrieval, modification, querying, and access control',
      'Controlled and managed by a Database Management System (DBMS)',
    ],
    modelAnswer:
      "A database is an organized, structured collection of data stored electronically in a computer system or storage volume. It is designed to facilitate rapid storage, retrieval, updating, and querying of information while maintaining data integrity, security, and durability. Databases range from lightweight embedded file databases like SQLite to massive distributed clusters handling petabytes of data across distributed servers. Modern databases are managed via a Database Management System (DBMS).",
  },
  {
    id: 'sql_basics_3',
    round: 2,
    roundTitle: 'Round 2 — SQL Basics & RDBMS Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is DBMS?',
    expectedKeypoints: [
      'DBMS stands for Database Management System',
      'System software that provides an interface between end users/applications and the underlying physical data store',
      'Handles data storage, indexing, concurrency control, security, backup, and transaction management',
      'Examples include file systems, hierarchical/network DBMS, and document/NoSQL stores (MongoDB, Redis)',
    ],
    modelAnswer:
      "A DBMS (Database Management System) is system software that serves as an interface between the user or application and the physical data stored on disk. It provides comprehensive tools to create, read, update, delete, and administer databases. A DBMS handles crucial low-level responsibilities: managing physical disk storage and memory caches, enforcing concurrency control across simultaneous transactions, maintaining security and user permissions, and ensuring crash recovery via write-ahead logging (WAL). Traditional file systems and key-value stores (like Redis) are general examples of DBMS.",
  },
  {
    id: 'sql_basics_4',
    round: 2,
    roundTitle: 'Round 2 — SQL Basics & RDBMS Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is RDBMS?',
    expectedKeypoints: [
      'RDBMS stands for Relational Database Management System',
      'Based on the relational data model introduced by E.F. Codd',
      'Stores data in 2-dimensional tables consisting of rows (tuples) and columns (attributes)',
      'Enforces relationships via primary and foreign keys and supports ACID transactional guarantees',
      'Examples: PostgreSQL, MySQL, Oracle Database, Microsoft SQL Server, SQLite',
    ],
    modelAnswer:
      "An RDBMS (Relational Database Management System) is an advanced type of DBMS based on Edgar F. Codd's relational model. In an RDBMS, data is organized into structured two-dimensional tables (relations) comprising rows (records/tuples) and columns (fields/attributes). Tables are interconnected through mathematical relationships defined by Primary and Foreign Keys. RDBMS systems use SQL as their query language and strictly enforce ACID properties (Atomicity, Consistency, Isolation, Durability) to guarantee transactional integrity. Prominent examples include PostgreSQL, MySQL, Oracle Database, and Microsoft SQL Server.",
  },
  {
    id: 'sql_basics_5',
    round: 2,
    roundTitle: 'Round 2 — SQL Basics & RDBMS Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Difference between DBMS and RDBMS.',
    expectedKeypoints: [
      'Data structure: DBMS stores data as flat files, key-values, or navigational structures; RDBMS stores data strictly in tabular format (rows and columns)',
      'Relationships: DBMS does not enforce relational links between data files; RDBMS enforces relationships using primary and foreign keys',
      'Normalization: DBMS typically lacks normalization support; RDBMS supports normalization (1NF-BCNF) to eliminate redundancy',
      'Data Integrity & ACID: DBMS provides limited or no ACID guarantees; RDBMS strictly enforces ACID properties and referential integrity',
      'Users & Scale: DBMS is suited for single-user or lightweight access; RDBMS supports high concurrency with fine-grained locking',
    ],
    modelAnswer:
      "The primary differences between DBMS and RDBMS are:\n\n1. **Data Organization**: DBMS stores data as files, hierarchies, or flat key-value pairs; RDBMS stores data in structured tables consisting of rows and columns.\n2. **Relationships**: DBMS treats data elements independently without enforcing inter-table linkages; RDBMS enforces formal relationships via foreign keys and referential integrity constraints.\n3. **Normalization**: DBMS does not mandate or facilitate normalization, often resulting in high data redundancy; RDBMS is designed around normalization (1NF, 2NF, 3NF, BCNF) to ensure data consistency.\n4. **ACID Compliance**: Traditional DBMS offers limited or no transactional atomicity/isolation; RDBMS provides robust ACID guarantees.\n5. **Distributed Access & Concurrency**: DBMS typically supports single users or basic locking; RDBMS provides multi-version concurrency control (MVCC) and multi-user transactional isolation.\nExamples: File system / XML vs PostgreSQL, MySQL, Oracle.",
  },
  {
    id: 'sql_basics_6',
    round: 2,
    roundTitle: 'Round 2 — SQL Basics & RDBMS Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a table?',
    expectedKeypoints: [
      'Core storage unit in a relational database (relation in relational algebra)',
      'Organized collection of data arranged in a grid of rows and named columns',
      'Has a predefined schema defining column names, data types, and integrity constraints',
    ],
    modelAnswer:
      "A table (formally called a relation in relational algebra) is the fundamental building block of a relational database. It is a two-dimensional grid composed of vertical columns (attributes) and horizontal rows (records or tuples). Every table has a strictly defined schema specifying the column names, exact data types (e.g., INT, VARCHAR, TIMESTAMP), and constraints (e.g., PRIMARY KEY, NOT NULL, CHECK). For example, a `customers` table stores each individual customer as a distinct row, with attributes like `customer_id`, `email`, and `created_at` forming the columns.",
  },
  {
    id: 'sql_basics_7',
    round: 2,
    roundTitle: 'Round 2 — SQL Basics & RDBMS Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a record/row?',
    expectedKeypoints: [
      'A horizontal entry in a table, also known as a tuple',
      'Represents a single, complete entity or instance of data (e.g., one specific customer or order)',
      'Contains values for all defined columns corresponding to that entity',
    ],
    modelAnswer:
      "A record (commonly referred to as a row or tuple) represents a single, complete data instance or entity within a table. In a `students` table, each row represents one specific student, holding individual values for every column (e.g., `id = 101`, `name = 'Alice'`, `gpa = 3.85`). A table can hold zero rows (empty table) up to billions of rows depending on database capacity.",
  },
  {
    id: 'sql_basics_8',
    round: 2,
    roundTitle: 'Round 2 — SQL Basics & RDBMS Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a column?',
    expectedKeypoints: [
      'A vertical structure in a table, also known as an attribute or field',
      'Holds a specific category of data of a uniform data type across all rows',
      'Has a distinct column name, defined data type, and optional constraints (NOT NULL, UNIQUE)',
    ],
    modelAnswer:
      "A column (also known as an attribute or field) is a vertical set of data values of a single specific type within a table. Each column has an identifier (column name), a declared data type (such as `VARCHAR(100)`, `INTEGER`, or `BOOLEAN`), and integrity rules (such as `NOT NULL` or `DEFAULT 0`). Every row in the table shares the same columns, ensuring uniform structural representation across all records.",
  },
  {
    id: 'sql_basics_9',
    round: 2,
    roundTitle: 'Round 2 — SQL Basics & RDBMS Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a NULL value?',
    expectedKeypoints: [
      'Represents a missing, unknown, or inapplicable value in a database field',
      'NULL is not zero, not a space, and not an empty string ("")',
      'Requires special three-valued logic (TRUE, FALSE, UNKNOWN) and operators like IS NULL / IS NOT NULL',
    ],
    modelAnswer:
      "A `NULL` value in SQL represents missing, unknown, unassigned, or inapplicable data. It is a marker indicating the absence of a value, not a data value itself. Crucially, `NULL` is distinct from numerical `0`, whitespace, or an empty string `\"\"`—zero is a defined number and empty string is a defined text of length zero, whereas `NULL` signifies that the value is completely unknown. SQL uses three-valued logic (True, False, Unknown) to handle NULLs; therefore, you cannot test for NULL using equality (`column = NULL` always evaluates to UNKNOWN), and must instead use `IS NULL` or `IS NOT NULL`.",
  },
  {
    id: 'sql_basics_10',
    round: 2,
    roundTitle: 'Round 2 — SQL Basics & RDBMS Architecture',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between NULL, 0, and an empty string.',
    expectedKeypoints: [
      'NULL: Represents missing/unknown data; consumes special null-bitmap bit; compares to UNKNOWN via =',
      '0: An actual numeric integer value with quantitative magnitude; evaluates in arithmetic operations normally',
      'Empty string (\'\'): A defined text string with length 0 characters; not equal to NULL in standard SQL (except legacy Oracle VARCHAR2 quirk)',
    ],
    modelAnswer:
      "Here is the precise distinction:\n\n1. **NULL**: Represents unrecorded, absent, or unknown information. It has no type or length. Evaluating `NULL = NULL` yields `UNKNOWN` (falsy in WHERE clauses). Aggregate functions like `AVG()` ignore NULL values.\n2. **0**: An actual defined integer value. It occupies numerical storage (e.g. 4 bytes for INT), participates in arithmetic (`5 + 0 = 5`), and is included in aggregate calculations (`AVG([0, 10]) = 5`).\n3. **Empty String ('')**: A valid character string containing zero characters (`LENGTH('') = 0`). It is a known, defined string value. Comparing `'' = ''` evaluates to `TRUE`.\n\n*Note*: In Oracle Database, an empty string `''` is historically treated as `NULL`, but in ANSI standard SQL and engines like PostgreSQL, MySQL, and SQL Server, `''` and `NULL` are strictly distinct.",
  },

  // ==========================================
  // ROUND 3: KEYS & INTEGRITY CONSTRAINTS
  // ==========================================
  {
    id: 'sql_keys_1',
    round: 3,
    roundTitle: 'Round 3 — Keys & Integrity Constraints ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a primary key?',
    expectedKeypoints: [
      'A column (or combination of columns) that uniquely identifies each row in a table',
      'Must contain unique values across all records',
      'Cannot contain NULL values (strictly NOT NULL + UNIQUE)',
      'Only one primary key is allowed per table; usually creates a clustered index automatically',
    ],
    modelAnswer:
      "A Primary Key is a column (or set of columns) that uniquely identifies every individual record in a database table. It enforces entity integrity through two inviolable rules: every value must be unique across all rows, and no primary key column can ever contain a `NULL` value. A table can possess only one primary key constraint. In most relational database engines (such as MySQL InnoDB and SQL Server), the primary key automatically generates a clustered index, physically ordering the table rows on disk for rapid primary key lookups.",
  },
  {
    id: 'sql_keys_2',
    round: 3,
    roundTitle: 'Round 3 — Keys & Integrity Constraints ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a foreign key?',
    expectedKeypoints: [
      'A column (or combination of columns) in one table that references the primary key (or unique key) of another table',
      'Enforces referential integrity between parent and child tables',
      'Prevents orphan records and supports actions like ON DELETE CASCADE, ON UPDATE CASCADE, or RESTRICT',
    ],
    modelAnswer:
      "A Foreign Key is a field (or collection of fields) in a child table that refers to the Primary Key (or Unique Key) in a parent table. It establishes a formal relational link between two tables and enforces referential integrity. This ensures that the child table cannot contain a value that does not exist in the parent table. Furthermore, foreign key constraints can be configured with cascading behaviors, such as `ON DELETE CASCADE` (deleting parent automatically deletes corresponding child records) or `ON DELETE RESTRICT / SET NULL` (preventing deletion of parent if referenced by child rows).",
  },
  {
    id: 'sql_keys_3',
    round: 3,
    roundTitle: 'Round 3 — Keys & Integrity Constraints ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a candidate key?',
    expectedKeypoints: [
      'Any column or minimal set of columns that uniquely identifies a row in a table',
      'Must satisfy uniqueness and minimality (no extraneous attributes)',
      'A table can have multiple candidate keys; one is chosen as the primary key, while the others become alternate keys',
    ],
    modelAnswer:
      "A Candidate Key is an attribute or minimal set of attributes capable of uniquely identifying every tuple in a table without any redundant columns. In any given schema design, a table might have several candidate keys. For instance, in an `employees` table, `employee_id`, `ssn`, and `corporate_email` are each capable of uniquely identifying an employee. The database designer selects one of these candidate keys to become the formal **Primary Key**; the remaining unselected candidate keys are known as **Alternate Keys** (enforced using UNIQUE constraints).",
  },
  {
    id: 'sql_keys_4',
    round: 3,
    roundTitle: 'Round 3 — Keys & Integrity Constraints ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a composite key?',
    expectedKeypoints: [
      'A primary key composed of two or more columns that together guarantee row uniqueness',
      'Used when no single column alone can uniquely identify a record',
      'Common in junction / bridge tables representing many-to-many relationships (e.g., student_id + course_id)',
    ],
    modelAnswer:
      "A Composite Key (or compound primary key) is a primary key that consists of two or more columns combined together to uniquely identify a record. It is used when no individual attribute alone can guarantee uniqueness, but their combination is always unique. A classic use case is a junction table representing a many-to-many relationship, such as an `order_items` table where neither `order_id` nor `product_id` is unique on its own (an order has multiple products, and a product appears in multiple orders), but the pair `(order_id, product_id)` is strictly unique.",
  },
  {
    id: 'sql_keys_5',
    round: 3,
    roundTitle: 'Round 3 — Keys & Integrity Constraints ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a unique key?',
    expectedKeypoints: [
      'A constraint that ensures all values in a column (or group of columns) are distinct across rows',
      'Unlike a primary key, a unique key column CAN accept NULL values (one NULL in standard RDBMS, or multiple in engines like PostgreSQL)',
      'A table can have multiple UNIQUE keys, but only one PRIMARY KEY',
    ],
    modelAnswer:
      "A Unique Key (or UNIQUE constraint) guarantees that all values in a column or set of columns are distinct across every row in the table. While it prevents duplicate values just like a Primary Key, the crucial differences are: a table can have multiple Unique Key constraints (e.g., unique email and unique phone number), and Unique Key columns can accept `NULL` values (since in SQL three-valued logic, one unknown value does not equal another unknown value). It typically creates a non-clustered index behind the scenes.",
  },
  {
    id: 'sql_keys_6',
    round: 3,
    roundTitle: 'Round 3 — Keys & Integrity Constraints ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are constraints in SQL?',
    expectedKeypoints: [
      'Rules and restrictions enforced on table columns to maintain data integrity, accuracy, and reliability',
      'Prevent invalid or contradictory data from being inserted or updated into the database',
      'Types include: NOT NULL, UNIQUE, PRIMARY KEY, FOREIGN KEY, CHECK, and DEFAULT',
    ],
    modelAnswer:
      "Constraints in SQL are declarative rules and integrity conditions enforced on table columns to prevent invalid, contradictory, or corrupted data from entering the database. They ensure domain integrity, entity integrity, and referential integrity at the database layer, rather than relying solely on application-level validation. When any DML operation (INSERT, UPDATE, DELETE) violates an active constraint, the database aborts the transaction and rolls back the change with a constraint violation error.",
  },
  {
    id: 'sql_keys_7',
    round: 3,
    roundTitle: 'Round 3 — Keys & Integrity Constraints ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is NOT NULL?',
    expectedKeypoints: [
      'A constraint specifying that a column cannot store NULL values',
      'Ensures that every inserted or updated row must provide a valid, known value for that field',
    ],
    modelAnswer:
      "The `NOT NULL` constraint enforces that a column cannot hold a `NULL` value. By default, table columns can store NULL unless explicitly declared with NOT NULL. For example, `email VARCHAR(255) NOT NULL` guarantees that an attempt to insert a record without an email address (or explicitly passing NULL) will immediately fail and be rejected by the RDBMS engine.",
  },
  {
    id: 'sql_keys_8',
    round: 3,
    roundTitle: 'Round 3 — Keys & Integrity Constraints ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is UNIQUE constraint?',
    expectedKeypoints: [
      'Ensures that all non-null values in a column or set of columns are distinct from one another',
      'Can be applied to single columns or composite column combinations',
      'Automatically creates a unique index on the column',
    ],
    modelAnswer:
      "The `UNIQUE` constraint ensures that all values stored in a specified column (or set of columns) are distinct across all records. For example, `ALTER TABLE users ADD CONSTRAINT uq_username UNIQUE (username);` prevents two user accounts from registering with the exact same username. The database enforces this by automatically constructing a unique B-tree index on the designated column.",
  },
  {
    id: 'sql_keys_9',
    round: 3,
    roundTitle: 'Round 3 — Keys & Integrity Constraints ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is CHECK constraint?',
    expectedKeypoints: [
      'Enforces a boolean condition that must evaluate to TRUE (or UNKNOWN for nulls) for every inserted or updated row',
      'Used for domain validation like range checking, regex matching, or enum-like value validation',
    ],
    modelAnswer:
      "The `CHECK` constraint limits the value range that can be stored in a column by specifying a boolean condition that each row must satisfy. For example:\n```sql\nCREATE TABLE employees (\n  id INT PRIMARY KEY,\n  salary DECIMAL(10,2) CHECK (salary > 0),\n  age INT CHECK (age >= 18 AND age <= 100)\n);\n```\nIf an application attempts to insert a record with `salary = -500` or `age = 15`, the CHECK constraint triggers an exception and rejects the write.",
  },
  {
    id: 'sql_keys_10',
    round: 3,
    roundTitle: 'Round 3 — Keys & Integrity Constraints ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is DEFAULT constraint?',
    expectedKeypoints: [
      'Provides a preset default value for a column when an INSERT statement does not explicitly provide one',
      'Can be a static literal (e.g., \'active\', 0) or a dynamic function (CURRENT_TIMESTAMP, NOW())',
    ],
    modelAnswer:
      "The `DEFAULT` constraint specifies a fallback value that will be inserted automatically into a column whenever an `INSERT` statement does not supply an explicit value for that column. For example:\n```sql\ncreated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,\nstatus VARCHAR(20) DEFAULT 'pending'\n```\nIf an `INSERT` specifies columns `(id, name)`, the database automatically populates `status` with `'pending'` and `created_at` with the current system time.",
  },
  {
    id: 'sql_keys_11',
    round: 3,
    roundTitle: 'Round 3 — Keys & Integrity Constraints ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between primary key and unique key.',
    expectedKeypoints: [
      'Quantity: Only ONE Primary Key is allowed per table; MULTIPLE Unique Keys are permitted per table',
      'NULL values: Primary Key cannot accept NULL values (NOT NULL enforced); Unique Key can accept NULL values',
      'Default indexing: Primary Key typically creates a Clustered Index; Unique Key creates a Non-Clustered Index',
      'Purpose: Primary Key serves as the primary entity identifier used in foreign key relationships',
    ],
    modelAnswer:
      "The key differences between a Primary Key and a Unique Key are:\n\n1. **Number of Keys**: A table can only have **one** Primary Key, but can have **multiple** Unique Keys (e.g., unique email, unique phone number, unique national ID).\n2. **NULL Values**: A Primary Key strictly forbids `NULL` values (it is inherently NOT NULL + UNIQUE). A Unique Key permits `NULL` values (one NULL in SQL Server, or multiple NULLs in PostgreSQL/MySQL conforming to ANSI 3-valued logic).\n3. **Index Type**: By default in most engines (MySQL InnoDB, SQL Server), the Primary Key creates a **Clustered Index** physically organizing table data on disk, while Unique Keys create **Non-Clustered Indexes**.\n4. **Usage in Relationships**: Foreign keys almost always reference Primary Keys as the canonical entity identifier.",
  },
  {
    id: 'sql_keys_12',
    round: 3,
    roundTitle: 'Round 3 — Keys & Integrity Constraints ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Can a table have multiple primary keys?',
    expectedKeypoints: [
      'No, a table can only have EXACTLY ONE primary key constraint',
      'However, that single primary key can consist of MULTIPLE columns, which is called a Composite Primary Key',
      'Do not confuse "multiple primary keys" (invalid) with a "composite primary key containing multiple columns" (valid)',
    ],
    modelAnswer:
      "No, a table cannot have multiple Primary Keys. A table is strictly allowed to define **only one Primary Key constraint**. However, that single Primary Key can be composed of multiple columns—which is termed a **Composite Primary Key**. For example:\n```sql\nPRIMARY KEY (order_id, product_id) -- This is ONE primary key spanning two columns\n```\nIf you need to enforce uniqueness on additional columns beyond the primary key, you use `UNIQUE` constraints instead.",
  },

  // ==========================================
  // ROUND 4: SQL COMMANDS (DDL, DML, DQL, DCL, TCL)
  // ==========================================
  {
    id: 'sql_cmds_1',
    round: 4,
    roundTitle: 'Round 4 — SQL Commands (DDL, DML, DQL, DCL, TCL) ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are DDL, DML, DQL, DCL, and TCL?',
    expectedKeypoints: [
      'DDL (Data Definition Language): Defines and modifies schema structures (CREATE, ALTER, DROP, TRUNCATE)',
      'DML (Data Manipulation Language): Modifies actual data instances (INSERT, UPDATE, DELETE)',
      'DQL (Data Query Language): Retrieves data without modifying state (SELECT)',
      'DCL (Data Control Language): Manages access rights and permissions (GRANT, REVOKE)',
      'TCL (Transaction Control Language): Manages transactions and atomic changes (COMMIT, ROLLBACK, SAVEPOINT)',
    ],
    modelAnswer:
      "SQL commands are grouped into five core sub-languages based on their functional purpose:\n\n1. **DDL (Data Definition Language)**: Defines, alters, or destroys database schemas and structures. Statements: `CREATE`, `ALTER`, `DROP`, `TRUNCATE`, `RENAME`. DDL statements are typically auto-committed in many engines.\n2. **DML (Data Manipulation Language)**: Modifies actual data within tables. Statements: `INSERT`, `UPDATE`, `DELETE`, `MERGE`.\n3. **DQL (Data Query Language)**: Retrieves data from tables without mutating state. Primary statement: `SELECT`.\n4. **DCL (Data Control Language)**: Controls privileges and user permissions. Statements: `GRANT` (grants access) and `REVOKE` (removes access).\n5. **TCL (Transaction Control Language)**: Manages transactional boundaries and state persistence. Statements: `COMMIT`, `ROLLBACK`, `SAVEPOINT`.",
  },
  {
    id: 'sql_cmds_2',
    round: 4,
    roundTitle: 'Round 4 — SQL Commands (DDL, DML, DQL, DCL, TCL) ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is CREATE?',
    expectedKeypoints: [
      'DDL statement used to construct new database objects',
      'Can create databases, tables, indexes, views, stored procedures, or triggers',
      'Defines column names, data types, and integrity constraints',
    ],
    modelAnswer:
      "The `CREATE` statement is a DDL command used to create new database objects such as databases, tables, views, indexes, functions, or procedures. For example:\n```sql\nCREATE TABLE employees (\n  emp_id INT PRIMARY KEY,\n  emp_name VARCHAR(100) NOT NULL,\n  salary NUMERIC(10, 2)\n);\n```\nIt allocates the schema catalog entry and physical storage structures for the new entity.",
  },
  {
    id: 'sql_cmds_3',
    round: 4,
    roundTitle: 'Round 4 — SQL Commands (DDL, DML, DQL, DCL, TCL) ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is ALTER?',
    expectedKeypoints: [
      'DDL statement used to modify the structure of an existing database object without dropping it',
      'Adds, modifies, or drops columns and constraints (ADD COLUMN, MODIFY/ALTER COLUMN, DROP CONSTRAINT)',
    ],
    modelAnswer:
      "The `ALTER` statement is a DDL command used to modify the schema of an existing database object without losing existing data. Common uses include:\n- Adding a new column: `ALTER TABLE employees ADD COLUMN department_id INT;`\n- Modifying a column data type: `ALTER TABLE employees MODIFY emp_name VARCHAR(150);`\n- Adding constraints: `ALTER TABLE employees ADD CONSTRAINT fk_dept FOREIGN KEY (department_id) REFERENCES departments(id);`\n- Dropping a column: `ALTER TABLE employees DROP COLUMN department_id;`",
  },
  {
    id: 'sql_cmds_4',
    round: 4,
    roundTitle: 'Round 4 — SQL Commands (DDL, DML, DQL, DCL, TCL) ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is DROP?',
    expectedKeypoints: [
      'DDL statement that completely deletes a database object (table, view, index, database) from the system',
      'Removes both the schema definition and all stored rows permanently',
      'Cannot be rolled back in most database systems unless wrapped in a transactional DDL engine (like PostgreSQL)',
    ],
    modelAnswer:
      "The `DROP` statement is a DDL command that permanently removes an entire database object—such as a table, view, index, or entire database—from the catalog. For example:\n```sql\nDROP TABLE customers;\n```\nExecuting `DROP TABLE` deletes the table schema definition, all data rows, indexes, triggers, and associated constraints from disk. Once dropped, the object is gone permanently and cannot be queried.",
  },
  {
    id: 'sql_cmds_5',
    round: 4,
    roundTitle: 'Round 4 — SQL Commands (DDL, DML, DQL, DCL, TCL) ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is TRUNCATE?',
    expectedKeypoints: [
      'DDL statement that quickly removes ALL rows from a table',
      'Deallocates data storage pages rather than logging individual row deletions',
      'Resets auto-increment / identity counters to initial seed value',
      'Cannot use a WHERE clause; cannot be used if referenced by active foreign key constraints',
    ],
    modelAnswer:
      "The `TRUNCATE` statement is a DDL command that empties a table by removing all records while preserving the table schema and structure. For example:\n```sql\nTRUNCATE TABLE logs;\n```\nBecause `TRUNCATE` operates at the data page level (deallocating disk pages rather than scanning and deleting rows individually), it is vastly faster than `DELETE` and generates minimal write-ahead log (WAL) overhead. It also typically resets auto-incrementing identity sequences back to 1. `TRUNCATE` cannot filter rows with a `WHERE` clause and will fail if the table is referenced by an active foreign key from another table.",
  },
  {
    id: 'sql_cmds_6',
    round: 4,
    roundTitle: 'Round 4 — SQL Commands (DDL, DML, DQL, DCL, TCL) ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is DELETE?',
    expectedKeypoints: [
      'DML statement that removes specific rows matching a WHERE clause condition',
      'If WHERE is omitted, removes all rows, but logs each individual row deletion in transaction log',
      'Can be safely rolled back if executed inside an open transaction',
      'Fires DELETE triggers and does NOT reset auto-increment identity counters',
    ],
    modelAnswer:
      "The `DELETE` statement is a DML command used to remove one or more specific rows from a table based on a condition:\n```sql\nDELETE FROM orders WHERE status = 'cancelled';\n```\nIf you omit the `WHERE` clause, `DELETE FROM orders;` removes all rows. However, because it is a DML operation, the database logs each row deletion individually in the transaction log, meaning it can be rolled back using `ROLLBACK`. It activates row-level `DELETE` triggers and does not reset auto-increment counters.",
  },
  {
    id: 'sql_cmds_7',
    round: 4,
    roundTitle: 'Round 4 — SQL Commands (DDL, DML, DQL, DCL, TCL) ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between DELETE, DROP, and TRUNCATE.',
    expectedKeypoints: [
      'Command category: DELETE is DML; TRUNCATE and DROP are DDL',
      'Filtering: DELETE supports WHERE clause; TRUNCATE and DROP do not support WHERE',
      'Speed & Logging: DELETE is slowest (logs every row deletion); TRUNCATE is fast (deallocates pages); DROP removes schema immediately',
      'Object structure: DELETE and TRUNCATE retain the table structure; DROP removes both data and table structure',
      'Rollback capability: DELETE can be rolled back; TRUNCATE cannot in MySQL/Oracle (though can in PostgreSQL inside transaction); DROP cannot in most engines',
      'Auto-increment: TRUNCATE resets auto-increment; DELETE does not reset it',
    ],
    modelAnswer:
      "Here is the detailed comparison across key dimensions:\n\n| Feature | DELETE | TRUNCATE | DROP |\n|---|---|---|---|\n| **Command Type** | DML (Data Manipulation) | DDL (Data Definition) | DDL (Data Definition) |\n| **WHERE Clause** | Yes, allows filtering | No, deletes all rows | No, deletes whole table |\n| **Performance** | Slow (row-by-row logging) | Very fast (page deallocation) | Instant (drops catalog object) |\n| **Table Schema** | Retained | Retained | Destroyed completely |\n| **Auto-Increment** | Preserved (not reset) | Reset to seed (1) | Deleted with schema |\n| **Triggers** | Fires DELETE triggers | Does not fire triggers | Does not fire triggers |\n| **Rollback** | Can be rolled back | Engine dependent (No in MySQL, Yes in Postgres) | Generally cannot rollback |",
  },
  {
    id: 'sql_cmds_8',
    round: 4,
    roundTitle: 'Round 4 — SQL Commands (DDL, DML, DQL, DCL, TCL) ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is INSERT?',
    expectedKeypoints: [
      'DML statement that adds one or more new rows into a table',
      'Can insert explicit values (INSERT INTO ... VALUES) or insert the result set of a query (INSERT INTO ... SELECT)',
    ],
    modelAnswer:
      "The `INSERT` statement is a DML command used to add new records into an existing table. You can insert a single record, multiple records at once, or populate a table from another query:\n```sql\n-- Single / multi-row insert\nINSERT INTO students (id, name, score) \nVALUES (1, 'Alice', 95), (2, 'Bob', 88);\n\n-- Insert from query\nINSERT INTO active_users (id, email)\nSELECT id, email FROM users WHERE is_active = TRUE;\n```",
  },
  {
    id: 'sql_cmds_9',
    round: 4,
    roundTitle: 'Round 4 — SQL Commands (DDL, DML, DQL, DCL, TCL) ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is UPDATE?',
    expectedKeypoints: [
      'DML statement used to modify existing column values in a table',
      'Uses SET to specify new values and WHERE to filter which rows to update',
      'Warning: Omitting WHERE updates EVERY row in the table',
    ],
    modelAnswer:
      "The `UPDATE` statement is a DML command used to alter existing data values within one or more columns in a table. For example:\n```sql\nUPDATE employees \nSET salary = salary * 1.10, updated_at = CURRENT_TIMESTAMP \nWHERE department = 'Engineering';\n```\nThe `SET` clause assigns new values to specified columns, and the `WHERE` clause filters which records should be updated. If the `WHERE` clause is inadvertently omitted, every single row in the table will be updated.",
  },
  {
    id: 'sql_cmds_10',
    round: 4,
    roundTitle: 'Round 4 — SQL Commands (DDL, DML, DQL, DCL, TCL) ⭐',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is SELECT?',
    expectedKeypoints: [
      'DQL statement used to retrieve, project, and transform data from one or more tables or views',
      'Allows specifying columns, expressions, aliases, joins, filters, grouping, and ordering',
    ],
    modelAnswer:
      "The `SELECT` statement is the primary DQL command used to query and retrieve data from one or more database tables or views. It forms the backbone of SQL queries:\n```sql\nSELECT name, salary * 12 AS annual_salary \nFROM employees \nWHERE status = 'active' \nORDER BY annual_salary DESC;\n```\nIt supports column projections, scalar transformations, aggregations, joins, subqueries, and window functions.",
  },
  {
    id: 'sql_cmds_11',
    round: 4,
    roundTitle: 'Round 4 — SQL Commands (DDL, DML, DQL, DCL, TCL) ⭐',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are COMMIT and ROLLBACK?',
    expectedKeypoints: [
      'TCL (Transaction Control Language) commands used to finalize or abort transactions',
      'COMMIT: Persists all changes made during the transaction permanently to disk; makes changes visible to other sessions',
      'ROLLBACK: Undoes all modifications made during the transaction, restoring database to previous consistent state',
    ],
    modelAnswer:
      "Both `COMMIT` and `ROLLBACK` are Transaction Control Language (TCL) commands:\n\n1. **COMMIT**: Permanently saves all database modifications performed within the current transaction to disk and releases associated locks. Once committed, the changes are irreversible and visible to other concurrent transactions.\n2. **ROLLBACK**: Cancels and undoes all modifications performed during the current uncommitted transaction, reverting the database to the exact state it was in before the transaction began. Rollbacks are triggered manually or automatically by the database engine when a constraint violation or system crash occurs.\n\nExample:\n```sql\nBEGIN TRANSACTION;\nUPDATE account SET balance = balance - 100 WHERE id = 1;\nUPDATE account SET balance = balance + 100 WHERE id = 2;\n-- If everything succeeds:\nCOMMIT;\n-- If an error occurred:\nROLLBACK;\n```",
  },

  // ==========================================
  // ROUND 5: CLAUSES & FILTERING
  // ==========================================
  {
    id: 'sql_clauses_1',
    round: 5,
    roundTitle: 'Round 5 — Clauses & Filtering',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is the WHERE clause?',
    expectedKeypoints: [
      'Used to filter rows based on specified search conditions before grouping or aggregation occurs',
      'Evaluates conditions using comparison operators (=, !=, >, <), logical operators (AND, OR, NOT), and predicates (IN, BETWEEN, LIKE, IS NULL)',
      'Cannot be used directly with aggregate functions (e.g. WHERE AVG(salary) > 5000 is invalid)',
    ],
    modelAnswer:
      "The `WHERE` clause in SQL is used to filter individual rows based on a boolean condition before any grouping, aggregation, or windowing occurs. Only rows for which the WHERE condition evaluates to `TRUE` are passed forward into the query pipeline. You can use standard comparison operators (`=`, `<>`, `<`, `>`), pattern matching (`LIKE '%abc%'`), membership checks (`IN (1, 2, 3)`), null checks (`IS NULL`), and range checks (`BETWEEN 10 AND 50`). Aggregate functions cannot be used in a `WHERE` clause.",
  },
  {
    id: 'sql_clauses_2',
    round: 5,
    roundTitle: 'Round 5 — Clauses & Filtering',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is DISTINCT?',
    expectedKeypoints: [
      'Keyword used in SELECT statement to eliminate duplicate rows from the query output',
      'Operates across all projected columns combined',
      'Can also be used inside aggregate functions (COUNT(DISTINCT customer_id))',
    ],
    modelAnswer:
      "The `DISTINCT` keyword is placed immediately after `SELECT` to eliminate duplicate rows from the resulting output dataset, ensuring every returned row is unique across all selected columns:\n```sql\nSELECT DISTINCT country FROM customers;\n```\nIt can also be utilized inside aggregate functions to calculate distinct counts:\n```sql\nSELECT COUNT(DISTINCT user_id) AS unique_visitors FROM page_views;\n```",
  },
  {
    id: 'sql_clauses_3',
    round: 5,
    roundTitle: 'Round 5 — Clauses & Filtering',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is ORDER BY?',
    expectedKeypoints: [
      'Clause used to sort the retrieved result set in ascending (ASC) or descending (DESC) order',
      'Default sorting order is ascending (ASC)',
      'Can sort by multiple columns, aliases, or positional column indexes',
      'Executes near the very end of logical query processing',
    ],
    modelAnswer:
      "The `ORDER BY` clause sorts the rows in the final result set based on one or more columns or expressions. By default, it sorts in ascending order (`ASC`), but you can specify `DESC` for descending order:\n```sql\nSELECT first_name, last_name, salary \nFROM employees \nORDER BY last_name ASC, salary DESC;\n```\nIt also supports sorting with NULL handling (`NULLS FIRST` / `NULLS LAST` in PostgreSQL and Oracle).",
  },
  {
    id: 'sql_clauses_4',
    round: 5,
    roundTitle: 'Round 5 — Clauses & Filtering',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is GROUP BY?',
    expectedKeypoints: [
      'Collapses multiple rows with identical values in specified columns into summary/group rows',
      'Used alongside aggregate functions (COUNT, SUM, AVG, MIN, MAX) to calculate values per group',
      'Any non-aggregated column in the SELECT list MUST be included in the GROUP BY clause',
    ],
    modelAnswer:
      "The `GROUP BY` clause groups rows that share identical values in specified columns into summary rows. It is almost always used in tandem with aggregate functions (`COUNT()`, `SUM()`, `AVG()`, `MIN()`, `MAX()`) to compute metrics for each group:\n```sql\nSELECT department_id, COUNT(*) AS total_employees, AVG(salary) AS avg_salary\nFROM employees\nGROUP BY department_id;\n```\nUnder ANSI SQL rules, every column appearing in the `SELECT` clause that is not wrapped in an aggregate function must be explicitly listed in the `GROUP BY` clause.",
  },
  {
    id: 'sql_clauses_5',
    round: 5,
    roundTitle: 'Round 5 — Clauses & Filtering',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is HAVING?',
    expectedKeypoints: [
      'Filters summarized groups AFTER the GROUP BY clause has aggregated the rows',
      'Can evaluate conditions containing aggregate functions (e.g. HAVING COUNT(*) > 5)',
      'Cannot exist without a grouping context (explicit GROUP BY or implicit whole-table aggregation)',
    ],
    modelAnswer:
      "The `HAVING` clause is used to filter aggregated groups of rows created by the `GROUP BY` clause. Because the `WHERE` clause filters rows *before* aggregation, it cannot evaluate aggregate calculations. The `HAVING` clause runs *after* aggregation, allowing you to filter based on aggregated results:\n```sql\nSELECT department_id, COUNT(*) AS emp_count\nFROM employees\nGROUP BY department_id\nHAVING COUNT(*) > 10;\n```\nThis query only returns departments that have more than 10 employees.",
  },
  {
    id: 'sql_clauses_6',
    round: 5,
    roundTitle: 'Round 5 — Clauses & Filtering',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between WHERE and HAVING.',
    expectedKeypoints: [
      'Execution timing: WHERE filters rows BEFORE aggregation/GROUP BY; HAVING filters groups AFTER aggregation',
      'Aggregates: WHERE cannot use aggregate functions (WHERE SUM(val) > 10 is illegal); HAVING can use aggregate functions',
      'Application scope: WHERE applies to individual rows; HAVING applies to grouped summary rows',
      'Presence of GROUP BY: WHERE can be used with or without GROUP BY; HAVING is typically used only with GROUP BY',
    ],
    modelAnswer:
      "The differences between `WHERE` and `HAVING` are fundamental to SQL query processing:\n\n1. **Processing Order**: `WHERE` executes *before* `GROUP BY` and aggregate functions are computed; `HAVING` executes *after* grouping has taken place.\n2. **Use with Aggregates**: `WHERE` cannot contain aggregate functions (e.g., `WHERE AVG(salary) > 50000` throws a syntax error); `HAVING` is specifically designed to filter on aggregate functions (e.g., `HAVING AVG(salary) > 50000`).\n3. **Granularity**: `WHERE` filters individual table rows; `HAVING` filters aggregated row groups.\n4. **Indexing**: The `WHERE` clause can leverage database indexes to prune rows quickly; `HAVING` filters already-aggregated groups in memory.",
  },
  {
    id: 'sql_clauses_7',
    round: 5,
    roundTitle: 'Round 5 — Clauses & Filtering',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is LIMIT / TOP?',
    expectedKeypoints: [
      'Restricts the maximum number of rows returned by a query',
      'LIMIT used in PostgreSQL, MySQL, SQLite; TOP used in Microsoft SQL Server',
      'Often combined with OFFSET for pagination and ORDER BY for deterministic results',
    ],
    modelAnswer:
      "The `LIMIT` clause (or `SELECT TOP n` in SQL Server) restricts the maximum number of rows returned in the final result set. It is essential when fetching top records or implementing UI pagination:\n```sql\n-- PostgreSQL / MySQL / SQLite\nSELECT * FROM products ORDER BY price DESC LIMIT 5;\n\n-- With Pagination (Page 2, 10 items per page):\nSELECT * FROM products ORDER BY id LIMIT 10 OFFSET 10;\n\n-- SQL Server\nSELECT TOP 5 * FROM products ORDER BY price DESC;\n```\nAlways pair `LIMIT` with an explicit `ORDER BY` clause to guarantee deterministic results.",
  },

  // ==========================================
  // ROUND 6: SQL JOINS 🔥 VERY IMPORTANT
  // ==========================================
  {
    id: 'sql_joins_1',
    round: 6,
    roundTitle: 'Round 6 — SQL Joins 🔥 Very Important',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a JOIN in SQL?',
    expectedKeypoints: [
      'Clause used to combine rows from two or more tables based on a related column between them',
      'Enables querying normalized schemas where data is partitioned across multiple related entities',
      'Operates using join predicates (typically ON table1.id = table2.table1_id)',
    ],
    modelAnswer:
      "A `JOIN` in SQL is a clause used to combine rows from two or more tables based on a logical relationship between shared columns (typically a Primary Key in one table and a Foreign Key in another). Because relational databases normalize data into separate tables to minimize redundancy (e.g., `customers` and `orders`), JOINs allow developers to reconstruct complete, multi-entity views of data in a single query.",
  },
  {
    id: 'sql_joins_2',
    round: 6,
    roundTitle: 'Round 6 — SQL Joins 🔥 Very Important',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are the different types of joins?',
    expectedKeypoints: [
      'INNER JOIN: Returns records with matching values in both tables',
      'LEFT (OUTER) JOIN: Returns all records from left table, and matched records from right table (NULL for unmatched)',
      'RIGHT (OUTER) JOIN: Returns all records from right table, and matched records from left table (NULL for unmatched)',
      'FULL (OUTER) JOIN: Returns all records when there is a match in either left or right table',
      'CROSS JOIN: Cartesian product of all rows from both tables',
      'SELF JOIN: Joining a table to itself using aliases',
    ],
    modelAnswer:
      "SQL supports several fundamental join types:\n\n1. **INNER JOIN**: Returns only rows where the join condition matches in **both** tables.\n2. **LEFT (OUTER) JOIN**: Returns **all rows from the left table**, and matched rows from the right table. If no match exists on the right, NULL values are returned for the right table columns.\n3. **RIGHT (OUTER) JOIN**: Returns **all rows from the right table**, and matched rows from the left table (with NULLs for unmatched left columns).\n4. **FULL (OUTER) JOIN**: Returns all rows from both tables, filling with NULLs on either side wherever a match is missing.\n5. **CROSS JOIN**: Produces the Cartesian product (every row in table A matched with every row in table B).\n6. **SELF JOIN**: Joins a table to itself using aliases, useful for hierarchical or comparative queries.",
  },
  {
    id: 'sql_joins_3',
    round: 6,
    roundTitle: 'Round 6 — SQL Joins 🔥 Very Important',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is INNER JOIN?',
    expectedKeypoints: [
      'Retrieves records that have matching values in both joined tables based on the join predicate',
      'Excludes non-matching rows from both sides entirely',
      'Default join type in SQL when writing just JOIN',
    ],
    modelAnswer:
      "An `INNER JOIN` selects records that have matching values in both tables based on the ON condition. If an order references a customer ID that exists in the customers table, that row is returned. If a customer has never placed an order, or if an order has a NULL customer ID, those rows are completely omitted from the output:\n```sql\nSELECT orders.id, orders.order_date, customers.name\nFROM orders\nINNER JOIN customers ON orders.customer_id = customers.id;\n```",
  },
  {
    id: 'sql_joins_4',
    round: 6,
    roundTitle: 'Round 6 — SQL Joins 🔥 Very Important',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is LEFT JOIN?',
    expectedKeypoints: [
      'Returns all records from the left (first) table regardless of whether a match exists on the right',
      'Includes matching rows from the right table; populates NULL for all right table columns if no match exists',
      'Useful for finding records that have no corresponding child records (e.g. customers with no orders WHERE orders.id IS NULL)',
    ],
    modelAnswer:
      "A `LEFT JOIN` (or LEFT OUTER JOIN) returns **all** records from the left table, along with matching records from the right table. If a row in the left table has no matching row in the right table, the right table columns in the result set are filled with `NULL`:\n```sql\nSELECT customers.name, orders.id AS order_id\nFROM customers\nLEFT JOIN orders ON customers.id = orders.customer_id;\n```\nThis query lists every single customer; customers who have not placed any orders will appear with `order_id = NULL`.",
  },
  {
    id: 'sql_joins_5',
    round: 6,
    roundTitle: 'Round 6 — SQL Joins 🔥 Very Important',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is RIGHT JOIN?',
    expectedKeypoints: [
      'Returns all records from the right (second) table and matched records from the left table',
      'Populates NULL for left table columns if no match exists on the left',
      'Functionally mirror-equivalent to a LEFT JOIN with the table order reversed',
    ],
    modelAnswer:
      "A `RIGHT JOIN` (or RIGHT OUTER JOIN) returns **all** records from the right table, and matching records from the left table. If there is no match on the left, the left-side columns are filled with `NULL`:\n```sql\nSELECT employees.name, departments.dept_name\nFROM employees\nRIGHT JOIN departments ON employees.dept_id = departments.id;\n```\nThis ensures every department is listed, even departments that currently have zero assigned employees. (Note: Most developers write this as a `LEFT JOIN` by switching table positions for cleaner readability).",
  },
  {
    id: 'sql_joins_6',
    round: 6,
    roundTitle: 'Round 6 — SQL Joins 🔥 Very Important',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is FULL OUTER JOIN?',
    expectedKeypoints: [
      'Returns all records when there is a match in either the left or right table',
      'Combines the results of both LEFT JOIN and RIGHT JOIN',
      'Populates NULL on whichever side lacks a corresponding matching record',
    ],
    modelAnswer:
      "A `FULL OUTER JOIN` returns all records from both tables. When rows match between the two tables on the join condition, they are combined into a single row. If a row from the left table has no match on the right, it is included with NULLs for right columns. Similarly, if a row from the right table has no match on the left, it is included with NULLs for left columns:\n```sql\nSELECT c.name, o.id\nFROM customers c\nFULL OUTER JOIN orders o ON c.id = o.customer_id;\n```\n*Note*: MySQL does not have a native `FULL OUTER JOIN` keyword; it is simulated by taking the `UNION` of a `LEFT JOIN` and a `RIGHT JOIN`.",
  },
  {
    id: 'sql_joins_7',
    round: 6,
    roundTitle: 'Round 6 — SQL Joins 🔥 Very Important',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is CROSS JOIN?',
    expectedKeypoints: [
      'Produces the Cartesian product of two tables (every row from Table A paired with every row from Table B)',
      'Total rows returned equals rows(A) multiplied by rows(B)',
      'Does not require an ON condition; used for generating test combinations, matrixes, or calendars',
    ],
    modelAnswer:
      "A `CROSS JOIN` produces the Cartesian product of the two participating tables. It pairs every single row in the first table with every single row in the second table. If table A contains 10 rows and table B contains 20 rows, the CROSS JOIN result will contain exactly 200 rows ($10 \\times 20$):\n```sql\nSELECT sizes.size_name, colors.color_name\nFROM sizes\nCROSS JOIN colors;\n```\nIt requires no `ON` condition and is widely used for creating matrices, test data, or grid combinations.",
  },
  {
    id: 'sql_joins_8',
    round: 6,
    roundTitle: 'Round 6 — SQL Joins 🔥 Very Important',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a Self Join?',
    expectedKeypoints: [
      'A regular join where a table is joined with itself',
      'Requires giving the table two distinct aliases (e.g. emp e1 JOIN emp e2)',
      'Frequently used to model hierarchical relationships (employees and managers) or sequence comparisons',
    ],
    modelAnswer:
      "A Self Join is a join in which a table is joined with itself. Because you are referencing the same physical table twice in a single query, you must assign distinct table aliases to distinguish the roles of the two instances. A classic example is querying an employee table where each employee record stores a `manager_id` referencing another employee's `id` in the same table:\n```sql\nSELECT \n  e.name AS employee_name,\n  m.name AS manager_name\nFROM employees e\nLEFT JOIN employees m ON e.manager_id = m.id;\n```",
  },

  // ==========================================
  // ROUND 7: AGGREGATE & SCALAR FUNCTIONS
  // ==========================================
  {
    id: 'sql_fn_1',
    round: 7,
    roundTitle: 'Round 7 — Aggregate & Scalar Functions',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are aggregate functions?',
    expectedKeypoints: [
      'Functions that perform a calculation on a set/column of values and return a single scalar value',
      'Operate across multiple rows, often alongside GROUP BY',
      'Standard aggregate functions: COUNT(), SUM(), AVG(), MIN(), MAX()',
      'Ignore NULL values (with the exception of COUNT(*))',
    ],
    modelAnswer:
      "Aggregate functions perform a calculation on a collection of values across multiple rows and return a single consolidated summary value. They are heavily utilized in reporting and data analytics, particularly in conjunction with the `GROUP BY` clause. The five standard ANSI SQL aggregate functions are `COUNT()`, `SUM()`, `AVG()`, `MIN()`, and `MAX()`. Aggregate functions ignore `NULL` values when computing results, except for `COUNT(*)`, which counts every row regardless of column contents.",
  },
  {
    id: 'sql_fn_2',
    round: 7,
    roundTitle: 'Round 7 — Aggregate & Scalar Functions',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is COUNT()?',
    expectedKeypoints: [
      'Returns the total number of rows matching the query criteria',
      'COUNT(*) counts all rows including NULLs and duplicates',
      'COUNT(column_name) counts non-NULL values in that specific column',
      'COUNT(DISTINCT column_name) counts distinct non-NULL values',
    ],
    modelAnswer:
      "The `COUNT()` function returns the number of rows that match a specified criterion:\n- `COUNT(*)`: Returns the total count of rows in the table or group, including rows containing `NULL` values.\n- `COUNT(column)`: Counts only rows where the specified column is **not NULL**.\n- `COUNT(DISTINCT column)`: Counts the number of unique, non-NULL values in the column.\n\nExample:\n```sql\nSELECT COUNT(*) AS total_orders, COUNT(DISTINCT customer_id) AS unique_buyers \nFROM orders;\n```",
  },
  {
    id: 'sql_fn_3',
    round: 7,
    roundTitle: 'Round 7 — Aggregate & Scalar Functions',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is SUM()?',
    expectedKeypoints: [
      'Calculates the total mathematical sum of a numeric column',
      'Ignores NULL values',
      'Returns NULL if the input column contains only NULL values or is empty (unless wrapped in COALESCE)',
    ],
    modelAnswer:
      "The `SUM()` function calculates the total sum of all values in a numeric column, ignoring `NULL` values:\n```sql\nSELECT SUM(amount) AS total_revenue \nFROM payments \nWHERE status = 'completed';\n```\nIf all values in the column are NULL, `SUM()` evaluates to `NULL`. Wrapping it in `COALESCE(SUM(amount), 0)` is a common industry best practice to guarantee a 0 return value when no rows match.",
  },
  {
    id: 'sql_fn_4',
    round: 7,
    roundTitle: 'Round 7 — Aggregate & Scalar Functions',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is AVG()?',
    expectedKeypoints: [
      'Calculates the arithmetic mean of values in a numeric column (SUM / COUNT of non-null values)',
      'Ignores NULL values in both the numerator sum and denominator count',
    ],
    modelAnswer:
      "The `AVG()` function calculates the arithmetic mean of values in a numeric column:\n```sql\nSELECT AVG(salary) AS average_salary FROM employees;\n```\nBecause `AVG()` ignores `NULL` values, the denominator in its average calculation is the count of rows where the column is non-NULL. If you want NULLs treated as zero, you must explicitly write `AVG(COALESCE(salary, 0))`.",
  },
  {
    id: 'sql_fn_5',
    round: 7,
    roundTitle: 'Round 7 — Aggregate & Scalar Functions',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are MIN() and MAX()?',
    expectedKeypoints: [
      'MIN() returns the lowest/minimum value in a column',
      'MAX() returns the highest/maximum value in a column',
      'Can be applied to numbers, dates (earliest/latest), and text strings (alphabetical order)',
      'Both ignore NULL values',
    ],
    modelAnswer:
      "`MIN()` and `MAX()` return the minimum and maximum values in a column, respectively. They work on numeric data, dates, and alphanumeric strings (based on collation/alphabetical ordering):\n```sql\nSELECT \n  MIN(hire_date) AS earliest_hire, \n  MAX(hire_date) AS latest_hire,\n  MIN(salary) AS min_salary,\n  MAX(salary) AS max_salary\nFROM employees;\n```\nBoth functions automatically ignore NULL values.",
  },
  {
    id: 'sql_fn_6',
    round: 7,
    roundTitle: 'Round 7 — Aggregate & Scalar Functions',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are scalar functions?',
    expectedKeypoints: [
      'Functions that operate on an individual input value and return a single modified value per row',
      'Applied row-by-row, unlike aggregate functions which collapse multiple rows into one',
      'Categories include string functions (UPPER, LOWER, SUBSTRING, CONCAT), math functions (ROUND, ABS), and date functions (NOW, DATEADD)',
    ],
    modelAnswer:
      "Scalar functions operate on a single input value (or row-level expression) and return a single output value for each individual row. Unlike aggregate functions, which compress multiple rows into a single summary row, scalar functions preserve the original row count. Examples include:\n- **String**: `UPPER('sql')` $\\rightarrow$ `'SQL'`, `CONCAT('A', 'B')`, `LENGTH('test')`\n- **Math**: `ROUND(45.67, 1)` $\\rightarrow$ `45.7`, `ABS(-15)` $\\rightarrow$ `15`\n- **Date**: `CURRENT_DATE`, `EXTRACT(YEAR FROM hire_date)`",
  },
  {
    id: 'sql_fn_7',
    round: 7,
    roundTitle: 'Round 7 — Aggregate & Scalar Functions',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are common string functions in SQL?',
    expectedKeypoints: [
      'UPPER() and LOWER(): Case transformation',
      'CONCAT() or ||: Concatenating strings',
      'SUBSTRING() / SUBSTR(): Extracting substring portions',
      'LENGTH() / LEN(): Calculating character length',
      'TRIM(), LTRIM(), RTRIM(): Stripping leading/trailing whitespace',
      'REPLACE(): Substituting substring occurrences',
    ],
    modelAnswer:
      "Key SQL string manipulation functions include:\n- `UPPER(str)` / `LOWER(str)`: Converts strings to uppercase or lowercase.\n- `CONCAT(str1, str2)` or `str1 || str2`: Concatenates two or more strings.\n- `SUBSTRING(str, start, length)`: Extracts a substring beginning at position `start` for `length` characters.\n- `LENGTH(str)` (or `LEN(str)` in SQL Server): Returns the character length.\n- `TRIM(str)`: Strips leading and trailing whitespace.\n- `REPLACE(str, from_str, to_str)`: Replaces occurrences of a substring.\n- `POSITION(sub IN str)` / `INSTR(str, sub)`: Locates the index of a substring.",
  },
  {
    id: 'sql_fn_8',
    round: 7,
    roundTitle: 'Round 7 — Aggregate & Scalar Functions',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are date and time functions in SQL?',
    expectedKeypoints: [
      'Getting current time: NOW(), CURRENT_TIMESTAMP, CURRENT_DATE',
      'Extracting date parts: EXTRACT(MONTH FROM date), DATEPART(), YEAR(), MONTH()',
      'Date arithmetic: DATEADD(), DATEDIFF(), INTERVAL arithmetic (NOW() - INTERVAL \'7 days\')',
      'Date formatting: TO_CHAR(), DATE_FORMAT()',
    ],
    modelAnswer:
      "Date and time functions allow storing, querying, manipulating, and calculating intervals with temporal data:\n- **Current Timestamp**: `NOW()`, `CURRENT_TIMESTAMP`, `CURRENT_DATE`.\n- **Component Extraction**: `EXTRACT(YEAR FROM created_at)` or `DATEPART(year, created_at)` retrieves the year, month, day, hour, or second.\n- **Date Arithmetic**: Calculating differences with `DATEDIFF(end_date, start_date)` or using intervals: `WHERE created_at >= NOW() - INTERVAL '30 days'`.\n- **Formatting**: `TO_CHAR(created_at, 'YYYY-MM-DD')` in PostgreSQL or `DATE_FORMAT(date, '%Y-%m-%d')` in MySQL converts timestamps to readable text strings.",
  },

  // ==========================================
  // ROUND 8: SUBQUERIES & SET OPERATORS
  // ==========================================
  {
    id: 'sql_subq_1',
    round: 8,
    roundTitle: 'Round 8 — Subqueries & Set Operators',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a subquery?',
    expectedKeypoints: [
      'A query nested inside another SQL statement (SELECT, INSERT, UPDATE, or DELETE)',
      'Also known as an inner query or nested query, while the containing statement is the outer query',
      'Can return a single scalar value, a single column/list, or a full derived table',
      'Enclosed within parentheses and executed in coordination with outer query planning',
    ],
    modelAnswer:
      "A subquery (also called an inner query or nested query) is a `SELECT` statement embedded inside another SQL statement (the outer query). Subqueries can be used within the `WHERE`, `HAVING`, `FROM`, or `SELECT` clauses of the outer query. They enable multi-step queries where the output of one query feeds into the conditions or data source of another. For example:\n```sql\nSELECT name, salary \nFROM employees \nWHERE salary > (SELECT AVG(salary) FROM employees);\n```\nHere, the inner subquery calculates the company average salary, and the outer query uses that result to filter employees.",
  },
  {
    id: 'sql_subq_2',
    round: 8,
    roundTitle: 'Round 8 — Subqueries & Set Operators',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are single-row and multi-row subqueries?',
    expectedKeypoints: [
      'Single-row subquery: Returns exactly one row (one scalar value); uses comparison operators (=, >, <, <=, >=, <>)',
      'Multi-row subquery: Returns multiple rows (a column list); uses multi-row operators like IN, NOT IN, ANY/SOME, ALL',
    ],
    modelAnswer:
      "The distinction lies in the cardinality of the inner query's result set:\n\n1. **Single-Row Subquery**: Returns at most one row containing a single value. It is used with standard scalar comparison operators (`=`, `>`, `<`, `<>`, `<=`, `>=`):\n```sql\nSELECT name FROM employees \nWHERE salary = (SELECT MAX(salary) FROM employees);\n```\n2. **Multi-Row Subquery**: Returns multiple rows (a set of values). It must be evaluated using set-comparison operators such as `IN`, `NOT IN`, `ANY`, `SOME`, or `ALL`:\n```sql\nSELECT name FROM employees \nWHERE department_id IN (SELECT id FROM departments WHERE location = 'New York');\n```",
  },
  {
    id: 'sql_subq_3',
    round: 8,
    roundTitle: 'Round 8 — Subqueries & Set Operators',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'What is a correlated subquery?',
    expectedKeypoints: [
      'A subquery that references columns from the outer query table',
      'Cannot execute independently of the outer query',
      'Conceptually executes repeatedly for each row evaluated by the outer query',
      'Often rewritten with JOINs or Window Functions for optimal execution performance',
    ],
    modelAnswer:
      "A Correlated Subquery is a subquery that references one or more columns from the outer query. Because it relies on values from the outer query's current row, it cannot be run as an independent standalone query. Conceptually, the database executes the subquery once for every candidate row evaluated by the outer query:\n```sql\nSELECT e.name, e.salary, e.dept_id\nFROM employees e\nWHERE e.salary > (\n  SELECT AVG(sub.salary) \n  FROM employees sub \n  WHERE sub.dept_id = e.dept_id -- References outer query e.dept_id\n);\n```\nThis query finds employees earning more than their own department's average salary. While intuitive, correlated subqueries can be expensive ($O(N \\times M)$); modern query optimizers often unnest them, or developers rewrite them using Window Functions (`AVG(salary) OVER (PARTITION BY dept_id)`).",
  },
  {
    id: 'sql_subq_4',
    round: 8,
    roundTitle: 'Round 8 — Subqueries & Set Operators',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are set operators in SQL?',
    expectedKeypoints: [
      'Operators that combine the result sets of two or more independent SELECT queries into a single result set',
      'Include: UNION, UNION ALL, INTERSECT, and EXCEPT (or MINUS)',
      'Requirements: Queries must return the same number of columns, with compatible data types in corresponding positions',
    ],
    modelAnswer:
      "Set operators combine the results of two or more `SELECT` queries into a single unified result set based on mathematical set theory. The four core set operators are `UNION`, `UNION ALL`, `INTERSECT`, and `EXCEPT` (called `MINUS` in Oracle). To use set operators, all participating queries must conform to two strict rules: they must select the exact same number of columns, and the columns in corresponding positions must have compatible data types.",
  },
  {
    id: 'sql_subq_5',
    round: 8,
    roundTitle: 'Round 8 — Subqueries & Set Operators',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between UNION and UNION ALL.',
    expectedKeypoints: [
      'Duplicates: UNION removes duplicate rows from combined result set; UNION ALL retains all duplicates',
      'Performance: UNION ALL is significantly faster because it does not perform a sorting / deduplication pass; UNION is slower',
      'Default recommendation: Use UNION ALL unless distinct records are explicitly required',
    ],
    modelAnswer:
      "The critical difference between `UNION` and `UNION ALL` is how they handle duplicate rows:\n\n1. **UNION**: Combines the results of two queries and performs an internal sorting and deduplication step to **remove all duplicate rows**. Every row in the output is distinct.\n2. **UNION ALL**: Combines the results of two queries and **retains all duplicate rows**, returning every row produced by both queries as-is.\n\n**Performance Impact**: `UNION ALL` is significantly faster and uses far less memory and CPU because it simply appends result sets without allocating sort buffers or running a hash deduplication step. Unless you specifically require deduplication, `UNION ALL` is always preferred.",
  },
  {
    id: 'sql_subq_6',
    round: 8,
    roundTitle: 'Round 8 — Subqueries & Set Operators',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is INTERSECT?',
    expectedKeypoints: [
      'Set operator that returns only rows that appear in BOTH query result sets',
      'Removes duplicates automatically',
      'Equivalent to mathematical intersection ($A \\cap B$)',
    ],
    modelAnswer:
      "The `INTERSECT` operator takes the results of two `SELECT` queries and returns only the rows that are present in **both** result sets, automatically eliminating duplicates:\n```sql\nSELECT employee_id FROM full_time_staff\nINTERSECT\nSELECT employee_id FROM project_leads;\n```\nThis query returns only employees who are both full-time staff and project leads.",
  },
  {
    id: 'sql_subq_7',
    round: 8,
    roundTitle: 'Round 8 — Subqueries & Set Operators',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is EXCEPT / MINUS?',
    expectedKeypoints: [
      'Set operator that returns rows from the first query that DO NOT exist in the second query ($A - B$)',
      'Called EXCEPT in ANSI SQL, PostgreSQL, and SQL Server; called MINUS in Oracle',
      'Automatically eliminates duplicate rows from the final result',
    ],
    modelAnswer:
      "The `EXCEPT` operator (named `MINUS` in Oracle) returns all distinct rows from the first query that do not appear in the second query's result set ($A \\setminus B$):\n```sql\n-- PostgreSQL / SQL Server / SQLite\nSELECT customer_id FROM all_customers\nEXCEPT\nSELECT customer_id FROM orders_2026;\n```\nThis query outputs all customers who have not placed any orders in 2026.",
  },

  // ==========================================
  // ROUND 9: TRANSACTIONS & ACID PROPERTIES
  // ==========================================
  {
    id: 'sql_acid_1',
    round: 9,
    roundTitle: 'Round 9 — Transactions & ACID Properties',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a transaction in SQL?',
    expectedKeypoints: [
      'A single logical unit of work consisting of one or more SQL operations',
      'Must either completely succeed or completely fail (all-or-nothing)',
      'Demarcated with BEGIN / START TRANSACTION and terminated with COMMIT or ROLLBACK',
    ],
    modelAnswer:
      "A database transaction is a single logical unit of work comprising one or more SQL operations executed as a unified block. A transaction ensures that either all operations succeed and become permanently recorded in the database, or if any part fails, the entire transaction is rolled back leaving the database in its original clean state. The canonical example is a bank transfer: debiting Account A and crediting Account B must happen as one atomic transaction—if the credit fails, the debit must never persist.",
  },
  {
    id: 'sql_acid_2',
    round: 9,
    roundTitle: 'Round 9 — Transactions & ACID Properties',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are ACID properties?',
    expectedKeypoints: [
      'ACID is an acronym for Atomicity, Consistency, Isolation, Durability',
      'The foundational guarantees that ensure reliable transaction processing in database management systems',
      'Protects data integrity against system crashes, hardware failures, and concurrent modifications',
    ],
    modelAnswer:
      "ACID properties are the four essential guarantees that ensure reliable, robust transaction processing in an RDBMS:\n- **A — Atomicity**: All operations in the transaction succeed, or all are rolled back ('all-or-nothing').\n- **C — Consistency**: Transactions transition the database from one valid state to another, strictly obeying all constraints and schemas.\n- **I — Isolation**: Concurrent transactions execute without interfering with one another; uncommitted intermediate states are hidden.\n- **D — Durability**: Once a transaction commits, its changes survive permanently, even in the event of power loss or system crashes.",
  },
  {
    id: 'sql_acid_3',
    round: 9,
    roundTitle: 'Round 9 — Transactions & ACID Properties',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is atomicity?',
    expectedKeypoints: [
      'The "all-or-nothing" guarantee: either all statements in a transaction execute successfully, or the entire transaction is aborted and rolled back',
      'No partial state changes are left in the database upon failure or interruption',
      'Implemented via transaction rollback logs and undo logs',
    ],
    modelAnswer:
      "Atomicity guarantees that a transaction is treated as an indivisible, atomic unit of work: either every statement in the transaction completes successfully and is committed, or the entire transaction is aborted and rolled back, leaving zero partial changes in the database. If a transaction has 10 updates and crashes on statement 9, the undo logs automatically roll back the first 8 statements as if the transaction never started.",
  },
  {
    id: 'sql_acid_4',
    round: 9,
    roundTitle: 'Round 9 — Transactions & ACID Properties',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is consistency?',
    expectedKeypoints: [
      'Guarantees that a transaction moves the database from one valid state to another valid state',
      'Ensures all database rules, schema types, integrity constraints (PK, FK, CHECK, UNIQUE), and triggers are honored',
      'If a transaction violates any constraint, it is rejected and rolled back',
    ],
    modelAnswer:
      "Consistency ensures that a transaction can only transition the database from one valid state to another valid state that strictly conforms to all defined invariants, schemas, and integrity rules. This includes primary key uniqueness, foreign key referential integrity, check constraints, domain types, and cascade rules. If any modification violates a constraint (e.g. attempting to insert a negative salary where a CHECK constraint enforces `salary > 0`), the transaction fails consistency checks and is aborted.",
  },
  {
    id: 'sql_acid_5',
    round: 9,
    roundTitle: 'Round 9 — Transactions & ACID Properties',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'What is isolation?',
    expectedKeypoints: [
      'Determines how concurrent transactions see and interact with changes made by other transactions',
      'Prevents concurrency anomalies like dirty reads, non-repeatable reads, and phantom reads',
      'Configured via standard isolation levels: Read Uncommitted, Read Committed, Repeatable Read, Serializable',
    ],
    modelAnswer:
      "Isolation guarantees that concurrently executing transactions do not interfere with one another. Each transaction runs as if it were the sole transaction operating on the database, preventing uncommitted intermediate state from leaking into other transactions. SQL defines four ANSI isolation levels to balance concurrency against consistency:\n1. **Read Uncommitted**: Lowest isolation; permits dirty reads.\n2. **Read Committed**: Default in PostgreSQL/Oracle; prevents dirty reads.\n3. **Repeatable Read**: Default in MySQL InnoDB; prevents dirty and non-repeatable reads via MVCC snapshots.\n4. **Serializable**: Highest isolation; prevents all concurrency anomalies including phantom reads by ordering transactions serially.",
  },
  {
    id: 'sql_acid_6',
    round: 9,
    roundTitle: 'Round 9 — Transactions & ACID Properties',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is durability?',
    expectedKeypoints: [
      'Guarantees that once a transaction is committed, its changes permanently persist even during system crashes, reboots, or hardware failures',
      'Implemented using Write-Ahead Logging (WAL) or redo logs flushed to non-volatile disk before acknowledging commit',
    ],
    modelAnswer:
      "Durability guarantees that once a transaction has been successfully committed, its modifications are permanently recorded in non-volatile storage and will never be lost, even if an immediate power outage, OS crash, or database failure occurs. Modern databases achieve durability via **Write-Ahead Logging (WAL)**: the engine flushes transaction redo records to non-volatile disk storage before confirming the commit to the client. Upon reboot after a crash, the recovery engine replays the WAL to restore all committed transactions to the data files.",
  },
  {
    id: 'sql_acid_7',
    round: 9,
    roundTitle: 'Round 9 — Transactions & ACID Properties',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'What is a deadlock?',
    expectedKeypoints: [
      'A concurrency situation where two or more transactions are blocked waiting for locks held by each other, forming a cyclical dependency',
      'Neither transaction can proceed, creating an indefinite standstill',
      'Resolved by database deadlock detection engines that detect wait-for cycles and abort/roll back one of the transactions (the victim)',
      'Prevented by ordering lock acquisition consistently across transactions and keeping transactions small',
    ],
    modelAnswer:
      "A deadlock is a concurrency condition in which two or more transactions are permanently blocked because each holds a lock on a resource that the other transaction requires to proceed. \n\n**Example**:\n- Transaction 1 locks Row A and requests a lock on Row B.\n- Transaction 2 locks Row B and requests a lock on Row A.\n\nNeither transaction can advance, creating a cyclical wait dependency. Modern relational databases resolve deadlocks using automatic **deadlock detection algorithms** (such as inspecting a wait-for graph): the engine detects the cycle, picks one transaction as the 'victim', aborts it, and issues a rollback error, allowing the other transaction to complete. Deadlocks are mitigated in application code by always accessing and locking tables/rows in a consistent, uniform order, keeping transactions brief, and using appropriate lock timeouts.",
  },
];
