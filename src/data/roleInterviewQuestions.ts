import { HTML_MOCK_INTERVIEW_QUESTIONS, HTML_INTERVIEW_ROUNDS } from './htmlInterviewQuestions';
import { PYTHON_MOCK_INTERVIEW_QUESTIONS, PYTHON_INTERVIEW_ROUNDS } from './pythonInterviewQuestions';
import { CSS_MOCK_INTERVIEW_QUESTIONS, CSS_INTERVIEW_ROUNDS } from './cssInterviewQuestions';
import { DJANGO_MOCK_INTERVIEW_QUESTIONS, DJANGO_INTERVIEW_ROUNDS } from './djangoInterviewQuestions';
import { REACT_MOCK_INTERVIEW_QUESTIONS, REACT_INTERVIEW_ROUNDS } from './reactInterviewQuestions';
import { JAVA_MOCK_INTERVIEW_QUESTIONS, JAVA_INTERVIEW_ROUNDS } from './javaInterviewQuestions';
import { CPP_MOCK_INTERVIEW_QUESTIONS, CPP_INTERVIEW_ROUNDS } from './cppInterviewQuestions';
import { C_MOCK_INTERVIEW_QUESTIONS, C_INTERVIEW_ROUNDS } from './cInterviewQuestions';
import { JAVASCRIPT_MOCK_INTERVIEW_QUESTIONS, JAVASCRIPT_INTERVIEW_ROUNDS } from './javascriptInterviewQuestions';
import { TYPESCRIPT_MOCK_INTERVIEW_QUESTIONS, TYPESCRIPT_INTERVIEW_ROUNDS } from './typescriptInterviewQuestions';
import { CSHARP_MOCK_INTERVIEW_QUESTIONS, CSHARP_INTERVIEW_ROUNDS } from './csharpInterviewQuestions';
import { GO_MOCK_INTERVIEW_QUESTIONS, GO_INTERVIEW_ROUNDS } from './goInterviewQuestions';
import { RUST_MOCK_INTERVIEW_QUESTIONS, RUST_INTERVIEW_ROUNDS } from './rustInterviewQuestions';
import { KOTLIN_MOCK_INTERVIEW_QUESTIONS, KOTLIN_INTERVIEW_ROUNDS } from './kotlinInterviewQuestions';
import { SQL_MOCK_INTERVIEW_QUESTIONS, SQL_INTERVIEW_ROUNDS } from './sqlInterviewQuestions';
import { SWIFT_MOCK_INTERVIEW_QUESTIONS, SWIFT_INTERVIEW_ROUNDS } from './swiftInterviewQuestions';
import { R_MOCK_INTERVIEW_QUESTIONS, R_INTERVIEW_ROUNDS } from './rInterviewQuestions';
import { PHP_MOCK_INTERVIEW_QUESTIONS, PHP_INTERVIEW_ROUNDS } from './phpInterviewQuestions';
import { RUBY_MOCK_INTERVIEW_QUESTIONS, RUBY_INTERVIEW_ROUNDS } from './rubyInterviewQuestions';
import { DART_MOCK_INTERVIEW_QUESTIONS, DART_INTERVIEW_ROUNDS } from './dartInterviewQuestions';
import { SCALA_MOCK_INTERVIEW_QUESTIONS, SCALA_INTERVIEW_ROUNDS } from './scalaInterviewQuestions';
import { BASH_MOCK_INTERVIEW_QUESTIONS, BASH_INTERVIEW_ROUNDS } from './bashInterviewQuestions';
import { normalizeLanguage } from './roadmapGenerator';

export interface RoleInterviewQuestion {
  id: string;
  round: number;
  roundTitle: string;
  category: 'Technical' | 'HR / Behavioral';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  question: string;
  expectedKeypoints: string[];
  modelAnswer?: string;
  role: string;
}

export interface InterviewRoundMeta {
  round: number;
  title: string;
  shortTitle: string;
  category: 'Technical' | 'HR / Behavioral';
  description: string;
}

// Helper to assemble mapped questions

// ----------------- SQL Interview Questions (6 rounds) -----------------
const SQL_ROUNDS: InterviewRoundMeta[] = [
  { round: 1, title: 'Round 1 — HR & Database Background', shortTitle: 'Round 1: HR & Intro', category: 'HR / Behavioral', description: 'Self-intro, data project involvement, schema design experience, and collaboration.' },
  { round: 2, title: 'Round 2 — SQL Foundations, DDL & DML', shortTitle: 'Round 2: Syntax & Constraints', category: 'Technical', description: 'DBMS vs RDBMS, SQL commands (DDL/DML/DQL), keys (Primary/Foreign), and DELETE vs TRUNCATE vs DROP.' },
  { round: 3, title: 'Round 3 — Filtering, Grouping & Aggregations', shortTitle: 'Round 3: Aggregates & Grouping', category: 'Technical', description: 'WHERE vs HAVING, GROUP BY, Aggregate functions (COUNT/SUM/AVG), and NULL handling.' },
  { round: 4, title: 'Round 4 — SQL Joins & Subqueries', shortTitle: 'Round 4: Joins & Subqueries', category: 'Technical', description: 'INNER vs LEFT/RIGHT/FULL OUTER JOIN, Self Joins, correlated subqueries, and EXISTS vs IN.' },
  { round: 5, title: 'Round 5 — Window Functions & CTEs', shortTitle: 'Round 5: Windowing & CTEs', category: 'Technical', description: 'ROW_NUMBER vs RANK vs DENSE_RANK, LEAD/LAG, Common Table Expressions (WITH clause), and recursive queries.' },
  { round: 6, title: 'Round 6 — Transactions, Normalization & Optimization', shortTitle: 'Round 6: Transactions & Perf', category: 'Technical', description: 'ACID properties, database normalization (1NF-3NF/BCNF), Clustered vs Non-Clustered indexing, and EXPLAIN query plans.' },
];

const SQL_QUESTIONS_DATA: Array<{ round: number; question: string; category?: 'Technical' | 'HR / Behavioral'; difficulty: 'Easy' | 'Medium' | 'Hard'; keypoints: string[]; modelAnswer?: string }> = [
  { round: 1, question: 'Tell me about yourself, your experience working with SQL databases, and your favorite data project.', difficulty: 'Easy', category: 'HR / Behavioral', keypoints: ['Educational/data background', 'Hands-on RDBMS experience', 'Key database project schema', 'Career goals'] },
  { round: 1, question: 'Describe a situation where a slow-running SQL query impacted application performance. How did you diagnose and fix it?', difficulty: 'Medium', category: 'HR / Behavioral', keypoints: ['Identifying slow queries using logs/APM', 'Analyzing execution plan (EXPLAIN)', 'Applying missing index or rewriting joins', 'Measuring performance boost'] },
  { round: 2, question: 'What is the difference between DBMS and RDBMS?', difficulty: 'Easy', keypoints: ['DBMS stores data as flat files without enforced relationships or ACID constraints', 'RDBMS stores structured data in related tables with primary/foreign keys and ACID compliance'] },
  { round: 2, question: 'What is the difference between DELETE, TRUNCATE, and DROP in SQL?', difficulty: 'Easy', keypoints: ['DELETE: DML command, deletes specific rows based on WHERE clause, logs row deletions, can be rolled back', 'TRUNCATE: DDL command, deletes all rows quickly by deallocating pages, resets auto-increment, cannot use WHERE', 'DROP: DDL command, permanently removes the entire table schema and data from database'] },
  { round: 2, question: 'What is the difference between a Primary Key and a Unique Key?', difficulty: 'Easy', keypoints: ['Primary Key uniquely identifies each row, cannot accept NULL values, only one per table', 'Unique Key enforces uniqueness on a column, allows a single NULL value, multiple allowed per table'] },
  { round: 2, question: 'What are Foreign Keys, and what is referential integrity?', difficulty: 'Medium', keypoints: ['A column pointing to the primary key of another table', 'Enforces valid child-parent data links and prevents orphaned records via ON DELETE CASCADE / RESTRICT'] },
  { round: 3, question: 'What is the difference between WHERE clause and HAVING clause in SQL?', difficulty: 'Easy', keypoints: ['WHERE filters individual rows BEFORE aggregate grouping occurs (cannot use aggregate functions)', 'HAVING filters groups AFTER GROUP BY execution based on aggregate conditions (e.g. HAVING COUNT(*) > 5)'] },
  { round: 3, question: 'How do aggregate functions handle NULL values in SQL?', difficulty: 'Medium', keypoints: ['Aggregate functions (SUM, AVG, MIN, MAX, COUNT(col)) ignore NULL values', 'COUNT(*) counts all rows including rows with NULL columns'] },
  { round: 3, question: 'How do you find duplicate rows in a table using SQL?', difficulty: 'Easy', keypoints: ['SELECT col, COUNT(*) FROM table GROUP BY col HAVING COUNT(*) > 1;'] },
  { round: 3, question: 'What is the purpose of COALESCE() and NULLIF() functions?', difficulty: 'Medium', keypoints: ['COALESCE(val1, val2, ...) returns the first non-NULL expression from list', 'NULLIF(val1, val2) returns NULL if both values are equal, otherwise returns val1 (used to prevent division by zero)'] },
  { round: 4, question: 'Explain the difference between INNER JOIN, LEFT JOIN, RIGHT JOIN, and FULL OUTER JOIN.', difficulty: 'Easy', keypoints: ['INNER JOIN: Returns rows where keys match in both tables', 'LEFT JOIN: Returns all rows from left table and matched rows from right (fills NULL for unmatched)', 'RIGHT JOIN: Returns all rows from right table and matched from left', 'FULL OUTER JOIN: Returns all records when match exists in either table'] },
  { round: 4, question: 'What is a Self Join, and when would you use one?', difficulty: 'Medium', keypoints: ['Joining a table to itself using distinct aliases (e.g., SELECT e.name, m.name FROM emp e JOIN emp m ON e.mgr_id = m.id)', 'Used for hierarchical relationships (employee-manager, category-parent)'] },
  { round: 4, question: 'What is the difference between EXISTS and IN in subqueries?', difficulty: 'Medium', keypoints: ['EXISTS returns true/false as soon as the first matching row is found (short-circuits, efficient for correlated subqueries)', 'IN evaluates all values in the subquery result set before matching; can produce unexpected results with NULL values'] },
  { round: 5, question: 'What are Window Functions in SQL, and what is the difference between ROW_NUMBER(), RANK(), and DENSE_RANK()?', difficulty: 'Hard', keypoints: ['Window functions perform calculations across related row sets without collapsing rows (OVER clause)', 'ROW_NUMBER(): Assigns sequential integer (1, 2, 3, 4) with no ties', 'RANK(): Assigns same rank to ties and skips subsequent numbers (1, 2, 2, 4)', 'DENSE_RANK(): Assigns same rank to ties without skipping numbers (1, 2, 2, 3)'] },
  { round: 5, question: 'How do you find the Nth highest salary in an employee table using SQL?', difficulty: 'Medium', keypoints: ['Using DENSE_RANK(): WITH Ranked AS (SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) as rnk FROM Emp) SELECT salary FROM Ranked WHERE rnk = N', 'Or using LIMIT 1 OFFSET N-1 with DISTINCT'] },
  { round: 5, question: 'What are Common Table Expressions (CTEs - WITH clause), and what are their benefits?', difficulty: 'Medium', keypoints: ['Temporary named result sets defined using WITH cte_name AS (SELECT ...)', 'Improves readability over nested subqueries, enables reusable references, and supports recursive queries for hierarchical data'] },
  { round: 6, question: 'What are ACID properties in database transaction management?', difficulty: 'Medium', keypoints: ['Atomicity (all or nothing)', 'Consistency (valid state transitions obeying rules)', 'Isolation (concurrent transactions execute independently without interference)', 'Durability (committed data persists across crashes)'] },
  { round: 6, question: 'What is the difference between a Clustered Index and a Non-Clustered Index?', difficulty: 'Hard', keypoints: ['Clustered: Physically reorders data rows on disk (only 1 per table, typically Primary Key)', 'Non-Clustered: Separate structure containing pointers (row locators) back to the actual table data (multiple allowed)'] },
  { round: 6, question: 'What is Database Normalization, and explain 1NF, 2NF, and 3NF.', difficulty: 'Hard', keypoints: ['Decomposing tables to reduce redundancy and data anomalies', '1NF: Atomic values, no repeating groups, unique primary key', '2NF: 1NF + no partial dependency (all non-key attributes fully dependent on whole primary key)', '3NF: 2NF + no transitive dependency (no non-key attribute depends on another non-key attribute)'] },
  { round: 6, question: 'How do you analyze and optimize a slow query using EXPLAIN in PostgreSQL or MySQL?', difficulty: 'Hard', keypoints: ['Inspect query execution plan for Sequential / Full Table Scans vs Index Scans', 'Check estimated cost, rows examined vs rows returned, and missing index hints', 'Optimize by adding composite indexes matching WHERE/JOIN/ORDER BY columns'] },
];

// Helper to assemble mapped questions
function buildQuestions(
  role: string,
  rounds: InterviewRoundMeta[],
  data: Array<{ round: number; question: string; category?: 'Technical' | 'HR / Behavioral'; difficulty: 'Easy' | 'Medium' | 'Hard'; keypoints: string[]; modelAnswer?: string }>
): RoleInterviewQuestion[] {
  return data.map((item, idx) => {
    const roundMeta = rounds.find((r) => r.round === item.round);
    return {
      id: `${role.toLowerCase()}_q_${idx + 1}`,
      round: item.round,
      roundTitle: roundMeta ? roundMeta.title : `Round ${item.round}`,
      category: item.category || 'Technical',
      difficulty: item.difficulty,
      question: item.question,
      expectedKeypoints: item.keypoints,
      modelAnswer: item.modelAnswer,
      role,
    };
  });
}

const SQL_QUESTIONS = buildQuestions('SQL', SQL_ROUNDS, SQL_QUESTIONS_DATA);

// Generic fallback question bank for other languages
function generateRoleSpecificInterviewPack(role: string): { rounds: InterviewRoundMeta[]; questions: RoleInterviewQuestion[] } {
  const normalized = normalizeLanguage(role);

  const rounds: InterviewRoundMeta[] = [
    { round: 1, title: 'Round 1 — HR & Engineering Introduction', shortTitle: 'Round 1: HR & Intro', category: 'HR / Behavioral', description: 'Self-introduction, projects overview, strengths, weaknesses, and communication.' },
    { round: 2, title: `Round 2 — ${normalized} Core Fundamentals`, shortTitle: 'Round 2: Core Concepts', category: 'Technical', description: `Syntax, data types, memory model, and language primitives in ${normalized}.` },
    { round: 3, title: `Round 3 — Data Structures & Problem Solving in ${normalized}`, shortTitle: 'Round 3: Data Structures', category: 'Technical', description: 'Collections, arrays, hash maps, complexity analysis, and algorithms.' },
    { round: 4, title: `Round 4 — Architecture, OOP & Best Practices`, shortTitle: 'Round 4: Architecture & Design', category: 'Technical', description: `Design patterns, error handling, modularity, and testing in ${normalized}.` },
    { round: 5, title: `Round 5 — Real-World Scenario & System Design`, shortTitle: 'Round 5: System Design', category: 'Technical', description: 'Concurrency, scalability, APIs, database integration, and production deployment.' },
  ];

  const questions: RoleInterviewQuestion[] = [
    {
      id: `${normalized.toLowerCase()}_gen_1`,
      round: 1,
      roundTitle: rounds[0].title,
      category: 'HR / Behavioral',
      difficulty: 'Easy',
      question: 'Tell me about yourself, your educational background, and why you are interested in this position.',
      expectedKeypoints: ['Present education & focus', 'Core competence in ' + normalized, 'Key projects built', 'Career goals'],
      role: normalized,
    },
    {
      id: `${normalized.toLowerCase()}_gen_2`,
      round: 1,
      roundTitle: rounds[0].title,
      category: 'HR / Behavioral',
      difficulty: 'Easy',
      question: 'Walk me through a significant project you built. What was your role and what challenges did you overcome?',
      expectedKeypoints: ['Architecture of the project', 'Technical stack utilized', 'Problem solved and metrics', 'Overcoming setbacks'],
      role: normalized,
    },
    {
      id: `${normalized.toLowerCase()}_gen_3`,
      round: 1,
      roundTitle: rounds[0].title,
      category: 'HR / Behavioral',
      difficulty: 'Medium',
      question: 'Describe a situation where you had to learn a complex framework or technology under a tight deadline.',
      expectedKeypoints: ['STAR method structure', 'Resourcefulness (docs, debugging)', 'Successful delivery', 'Reflection'],
      role: normalized,
    },
    {
      id: `${normalized.toLowerCase()}_gen_4`,
      round: 2,
      roundTitle: rounds[1].title,
      category: 'Technical',
      difficulty: 'Easy',
      question: `What are the core strengths and design philosophy of ${normalized} compared to other languages?`,
      expectedKeypoints: [`Unique features of ${normalized}`, 'Ecosystem and runtime model', 'Typical production use cases'],
      role: normalized,
    },
    {
      id: `${normalized.toLowerCase()}_gen_5`,
      round: 2,
      roundTitle: rounds[1].title,
      category: 'Technical',
      difficulty: 'Medium',
      question: `How does memory management and garbage collection work in ${normalized}?`,
      expectedKeypoints: ['Stack vs Heap allocation', 'Automatic vs manual memory management', 'Preventing memory leaks'],
      role: normalized,
    },
    {
      id: `${normalized.toLowerCase()}_gen_6`,
      round: 2,
      roundTitle: rounds[1].title,
      category: 'Technical',
      difficulty: 'Medium',
      question: `Explain error handling and exception management best practices in ${normalized}.`,
      expectedKeypoints: ['Try-catch/panic-recover/Result patterns', 'Custom exception hierarchies', 'Resource cleanup (finally/defer/using)'],
      role: normalized,
    },
    {
      id: `${normalized.toLowerCase()}_gen_7`,
      round: 3,
      roundTitle: rounds[2].title,
      category: 'Technical',
      difficulty: 'Medium',
      question: `What are the standard built-in data structures in ${normalized}, and when would you use each?`,
      expectedKeypoints: ['Sequential collections (Arrays, Lists, Vectors)', 'Associative collections (Hash Maps, Dictionaries, Sets)', 'Time complexity trade-offs for insertion and lookup'],
      role: normalized,
    },
    {
      id: `${normalized.toLowerCase()}_gen_8`,
      round: 3,
      roundTitle: rounds[2].title,
      category: 'Technical',
      difficulty: 'Hard',
      question: `How do Hash Tables / Maps work internally in ${normalized}, and how are hash collisions resolved?`,
      expectedKeypoints: ['Hash function & bucket indexing', 'Chaining vs Open Addressing', 'Load factor and rehashing cost'],
      role: normalized,
    },
    {
      id: `${normalized.toLowerCase()}_gen_9`,
      round: 4,
      roundTitle: rounds[3].title,
      category: 'Technical',
      difficulty: 'Medium',
      question: `What design patterns have you commonly used or seen implemented in ${normalized}?`,
      expectedKeypoints: ['Creational (Singleton, Factory, Builder)', 'Structural (Adapter, Decorator)', 'Behavioral (Observer, Strategy)'],
      role: normalized,
    },
    {
      id: `${normalized.toLowerCase()}_gen_10`,
      round: 4,
      roundTitle: rounds[3].title,
      category: 'Technical',
      difficulty: 'Medium',
      question: `How do you write unit tests and mock dependencies in ${normalized}?`,
      expectedKeypoints: ['Standard testing frameworks', 'Mocking / stubbing external dependencies', 'CI/CD test automation'],
      role: normalized,
    },
    {
      id: `${normalized.toLowerCase()}_gen_11`,
      round: 5,
      roundTitle: rounds[4].title,
      category: 'Technical',
      difficulty: 'Hard',
      question: `How does concurrency, multithreading, or asynchronous execution work in ${normalized}?`,
      expectedKeypoints: ['Threads vs event loop vs coroutines/goroutines', 'Race conditions and mutexes/locks', 'Deadlock prevention'],
      role: normalized,
    },
    {
      id: `${normalized.toLowerCase()}_gen_12`,
      round: 5,
      roundTitle: rounds[4].title,
      category: 'Technical',
      difficulty: 'Hard',
      question: `How would you profile, debug, and optimize a slow-performing application written in ${normalized}?`,
      expectedKeypoints: ['CPU & memory profiling tools', 'Database query optimization and caching', 'Algorithmic Big-O reduction'],
      role: normalized,
    },
  ];

  return { rounds, questions };
}

// ----------------- Master Export Function -----------------
export function getMockInterviewPackForRole(role: string): {
  normalizedRole: string;
  rounds: InterviewRoundMeta[];
  questions: RoleInterviewQuestion[];
} {
  const norm = normalizeLanguage(role);

  if (norm === 'HTML') {
    return {
      normalizedRole: 'HTML',
      rounds: HTML_INTERVIEW_ROUNDS,
      questions: HTML_MOCK_INTERVIEW_QUESTIONS.map((q) => ({
        id: q.id,
        round: q.round,
        roundTitle: q.roundTitle,
        category: q.category,
        difficulty: q.difficulty,
        question: q.question,
        expectedKeypoints: q.expectedKeypoints,
        modelAnswer: q.modelAnswer,
        role: 'HTML',
      })),
    };
  }

  if (norm === 'Python') {
    return {
      normalizedRole: 'Python',
      rounds: PYTHON_INTERVIEW_ROUNDS,
      questions: PYTHON_MOCK_INTERVIEW_QUESTIONS.map((q) => ({
        id: q.id,
        round: q.round,
        roundTitle: q.roundTitle,
        category: q.category,
        difficulty: q.difficulty,
        question: q.question,
        expectedKeypoints: q.expectedKeypoints,
        modelAnswer: q.modelAnswer,
        role: 'Python',
      })),
    };
  }

  if (norm === 'CSS') {
    return {
      normalizedRole: 'CSS',
      rounds: CSS_INTERVIEW_ROUNDS,
      questions: CSS_MOCK_INTERVIEW_QUESTIONS.map((q) => ({
        id: q.id,
        round: q.round,
        roundTitle: q.roundTitle,
        category: q.category,
        difficulty: q.difficulty,
        question: q.question,
        expectedKeypoints: q.expectedKeypoints,
        modelAnswer: q.modelAnswer,
        role: 'CSS',
      })),
    };
  }

  if (norm === 'Django') {
    return {
      normalizedRole: 'Django',
      rounds: DJANGO_INTERVIEW_ROUNDS,
      questions: DJANGO_MOCK_INTERVIEW_QUESTIONS.map((q) => ({
        id: q.id,
        round: q.round,
        roundTitle: q.roundTitle,
        category: q.category,
        difficulty: q.difficulty,
        question: q.question,
        expectedKeypoints: q.expectedKeypoints,
        modelAnswer: q.modelAnswer,
        role: 'Django',
      })),
    };
  }

  if (norm === 'React') {
    return {
      normalizedRole: 'React',
      rounds: REACT_INTERVIEW_ROUNDS,
      questions: REACT_MOCK_INTERVIEW_QUESTIONS.map((q) => ({
        id: q.id,
        round: q.round,
        roundTitle: q.roundTitle,
        category: q.category,
        difficulty: q.difficulty,
        question: q.question,
        expectedKeypoints: q.expectedKeypoints,
        modelAnswer: q.modelAnswer,
        role: 'React',
      })),
    };
  }

  if (norm === 'Java') {
    return {
      normalizedRole: 'Java',
      rounds: JAVA_INTERVIEW_ROUNDS,
      questions: JAVA_MOCK_INTERVIEW_QUESTIONS.map((q) => ({
        id: q.id,
        round: q.round,
        roundTitle: q.roundTitle,
        category: q.category,
        difficulty: q.difficulty,
        question: q.question,
        expectedKeypoints: q.expectedKeypoints,
        modelAnswer: q.modelAnswer,
        role: 'Java',
      })),
    };
  }

  if (norm === 'C++') {
    return {
      normalizedRole: 'C++',
      rounds: CPP_INTERVIEW_ROUNDS,
      questions: CPP_MOCK_INTERVIEW_QUESTIONS.map((q) => ({
        id: q.id,
        round: q.round,
        roundTitle: q.roundTitle,
        category: q.category,
        difficulty: q.difficulty,
        question: q.question,
        expectedKeypoints: q.expectedKeypoints,
        modelAnswer: q.modelAnswer,
        role: 'C++',
      })),
    };
  }

  if (norm === 'C') {
    return {
      normalizedRole: 'C',
      rounds: C_INTERVIEW_ROUNDS,
      questions: C_MOCK_INTERVIEW_QUESTIONS.map((q) => ({
        id: q.id,
        round: q.round,
        roundTitle: q.roundTitle,
        category: q.category,
        difficulty: q.difficulty,
        question: q.question,
        expectedKeypoints: q.expectedKeypoints,
        modelAnswer: q.modelAnswer,
        role: 'C',
      })),
    };
  }

  if (norm === 'JavaScript') {
    return {
      normalizedRole: 'JavaScript',
      rounds: JAVASCRIPT_INTERVIEW_ROUNDS,
      questions: JAVASCRIPT_MOCK_INTERVIEW_QUESTIONS.map((q) => ({
        id: q.id,
        round: q.round,
        roundTitle: q.roundTitle,
        category: q.category,
        difficulty: q.difficulty,
        question: q.question,
        expectedKeypoints: q.expectedKeypoints,
        modelAnswer: q.modelAnswer,
        role: 'JavaScript',
      })),
    };
  }

  if (norm === 'TypeScript') {
    return {
      normalizedRole: 'TypeScript',
      rounds: TYPESCRIPT_INTERVIEW_ROUNDS,
      questions: TYPESCRIPT_MOCK_INTERVIEW_QUESTIONS.map((q) => ({
        id: q.id,
        round: q.round,
        roundTitle: q.roundTitle,
        category: q.category,
        difficulty: q.difficulty,
        question: q.question,
        expectedKeypoints: q.expectedKeypoints,
        modelAnswer: q.modelAnswer,
        role: 'TypeScript',
      })),
    };
  }

  if (norm === 'C#') {
    return {
      normalizedRole: 'C#',
      rounds: CSHARP_INTERVIEW_ROUNDS,
      questions: CSHARP_MOCK_INTERVIEW_QUESTIONS.map((q) => ({
        id: q.id,
        round: q.round,
        roundTitle: q.roundTitle,
        category: q.category.includes('HR') ? 'HR / Behavioral' as const : 'Technical' as const,
        difficulty: q.difficulty === 'Beginner' ? 'Easy' as const : q.difficulty === 'Intermediate' ? 'Medium' as const : 'Hard' as const,
        question: q.question,
        expectedKeypoints: q.expectedKeypoints,
        modelAnswer: q.modelAnswer,
        role: 'C#',
      })),
    };
  }

  if (norm === 'Go') {
    return {
      normalizedRole: 'Go',
      rounds: GO_INTERVIEW_ROUNDS,
      questions: GO_MOCK_INTERVIEW_QUESTIONS.map((q) => ({
        id: q.id,
        round: q.round,
        roundTitle: q.roundTitle,
        category: q.category.includes('HR') ? 'HR / Behavioral' as const : 'Technical' as const,
        difficulty: q.difficulty === 'Beginner' ? 'Easy' as const : q.difficulty === 'Intermediate' ? 'Medium' as const : 'Hard' as const,
        question: q.question,
        expectedKeypoints: q.expectedKeypoints,
        modelAnswer: q.modelAnswer,
        role: 'Go',
      })),
    };
  }

  if (norm === 'Rust') {
    return {
      normalizedRole: 'Rust',
      rounds: RUST_INTERVIEW_ROUNDS,
      questions: RUST_MOCK_INTERVIEW_QUESTIONS.map((q) => ({
        id: q.id,
        round: q.round,
        roundTitle: q.roundTitle,
        category: q.category.includes('HR') ? 'HR / Behavioral' as const : 'Technical' as const,
        difficulty: q.difficulty === 'Beginner' ? 'Easy' as const : q.difficulty === 'Intermediate' ? 'Medium' as const : 'Hard' as const,
        question: q.question,
        expectedKeypoints: q.expectedKeypoints,
        modelAnswer: q.modelAnswer,
        role: 'Rust',
      })),
    };
  }

  if (norm === 'Kotlin') {
    return {
      normalizedRole: 'Kotlin',
      rounds: KOTLIN_INTERVIEW_ROUNDS,
      questions: KOTLIN_MOCK_INTERVIEW_QUESTIONS.map((q) => ({
        id: q.id,
        round: q.round,
        roundTitle: q.roundTitle,
        category: q.category.includes('HR') ? 'HR / Behavioral' as const : 'Technical' as const,
        difficulty: q.difficulty === 'Beginner' ? 'Easy' as const : q.difficulty === 'Intermediate' ? 'Medium' as const : 'Hard' as const,
        question: q.question,
        expectedKeypoints: q.expectedKeypoints,
        modelAnswer: q.modelAnswer,
        role: 'Kotlin',
      })),
    };
  }

  if (norm === 'SQL') {
    return {
      normalizedRole: 'SQL',
      rounds: SQL_INTERVIEW_ROUNDS,
      questions: SQL_MOCK_INTERVIEW_QUESTIONS.map((q) => ({
        id: q.id,
        round: q.round,
        roundTitle: q.roundTitle,
        category: q.category.includes('HR') ? 'HR / Behavioral' as const : 'Technical' as const,
        difficulty: q.difficulty === 'Beginner' ? 'Easy' as const : q.difficulty === 'Intermediate' ? 'Medium' as const : 'Hard' as const,
        question: q.question,
        expectedKeypoints: q.expectedKeypoints,
        modelAnswer: q.modelAnswer,
        role: 'SQL',
      })),
    };
  }

  if (norm === 'Swift') {
    return {
      normalizedRole: 'Swift',
      rounds: SWIFT_INTERVIEW_ROUNDS,
      questions: SWIFT_MOCK_INTERVIEW_QUESTIONS.map((q) => ({
        id: q.id,
        round: q.round,
        roundTitle: q.roundTitle,
        category: q.category.includes('HR') ? 'HR / Behavioral' as const : 'Technical' as const,
        difficulty: q.difficulty === 'Beginner' ? 'Easy' as const : q.difficulty === 'Intermediate' ? 'Medium' as const : 'Hard' as const,
        question: q.question,
        expectedKeypoints: q.expectedKeypoints,
        modelAnswer: q.modelAnswer,
        role: 'Swift',
      })),
    };
  }

  if (norm === 'R') {
    return {
      normalizedRole: 'R',
      rounds: R_INTERVIEW_ROUNDS,
      questions: R_MOCK_INTERVIEW_QUESTIONS.map((q) => ({
        id: q.id,
        round: q.round,
        roundTitle: q.roundTitle,
        category: q.category.includes('HR') ? 'HR / Behavioral' as const : 'Technical' as const,
        difficulty: q.difficulty === 'Beginner' ? 'Easy' as const : q.difficulty === 'Intermediate' ? 'Medium' as const : 'Hard' as const,
        question: q.question,
        expectedKeypoints: q.expectedKeypoints,
        modelAnswer: q.modelAnswer,
        role: 'R',
      })),
    };
  }

  if (norm === 'PHP') {
    return {
      normalizedRole: 'PHP',
      rounds: PHP_INTERVIEW_ROUNDS,
      questions: PHP_MOCK_INTERVIEW_QUESTIONS.map((q) => ({
        id: q.id,
        round: q.round,
        roundTitle: q.roundTitle,
        category: q.category.includes('HR') ? 'HR / Behavioral' as const : 'Technical' as const,
        difficulty: q.difficulty === 'Beginner' ? 'Easy' as const : q.difficulty === 'Intermediate' ? 'Medium' as const : 'Hard' as const,
        question: q.question,
        expectedKeypoints: q.expectedKeypoints,
        modelAnswer: q.modelAnswer,
        role: 'PHP',
      })),
    };
  }

  if (norm === 'Ruby') {
    return {
      normalizedRole: 'Ruby',
      rounds: RUBY_INTERVIEW_ROUNDS,
      questions: RUBY_MOCK_INTERVIEW_QUESTIONS.map((q) => ({
        id: q.id,
        round: q.round,
        roundTitle: q.roundTitle,
        category: q.category.includes('HR') ? 'HR / Behavioral' as const : 'Technical' as const,
        difficulty: q.difficulty === 'Beginner' ? 'Easy' as const : q.difficulty === 'Intermediate' ? 'Medium' as const : 'Hard' as const,
        question: q.question,
        expectedKeypoints: q.expectedKeypoints,
        modelAnswer: q.modelAnswer,
        role: 'Ruby',
      })),
    };
  }

  if (norm === 'Dart') {
    return {
      normalizedRole: 'Dart',
      rounds: DART_INTERVIEW_ROUNDS,
      questions: DART_MOCK_INTERVIEW_QUESTIONS.map((q) => ({
        id: q.id,
        round: q.round,
        roundTitle: q.roundTitle,
        category: q.category.includes('HR') ? 'HR / Behavioral' as const : 'Technical' as const,
        difficulty: q.difficulty === 'Beginner' ? 'Easy' as const : q.difficulty === 'Intermediate' ? 'Medium' as const : 'Hard' as const,
        question: q.question,
        expectedKeypoints: q.expectedKeypoints,
        modelAnswer: q.modelAnswer,
        role: 'Dart',
      })),
    };
  }

  if (norm === 'Scala') {
    return {
      normalizedRole: 'Scala',
      rounds: SCALA_INTERVIEW_ROUNDS,
      questions: SCALA_MOCK_INTERVIEW_QUESTIONS.map((q) => ({
        id: q.id,
        round: q.round,
        roundTitle: q.roundTitle,
        category: q.category.includes('HR') ? 'HR / Behavioral' as const : 'Technical' as const,
        difficulty: q.difficulty === 'Beginner' ? 'Easy' as const : q.difficulty === 'Intermediate' ? 'Medium' as const : 'Hard' as const,
        question: q.question,
        expectedKeypoints: q.expectedKeypoints,
        modelAnswer: q.modelAnswer,
        role: 'Scala',
      })),
    };
  }

  if (norm === 'Shell / Bash' || norm === 'Bash' || norm === 'Shell') {
    return {
      normalizedRole: 'Shell / Bash',
      rounds: BASH_INTERVIEW_ROUNDS,
      questions: BASH_MOCK_INTERVIEW_QUESTIONS.map((q) => ({
        id: q.id,
        round: q.round,
        roundTitle: q.roundTitle,
        category: q.category.includes('HR') ? 'HR / Behavioral' as const : 'Technical' as const,
        difficulty: q.difficulty === 'Beginner' ? 'Easy' as const : q.difficulty === 'Intermediate' ? 'Medium' as const : 'Hard' as const,
        question: q.question,
        expectedKeypoints: q.expectedKeypoints,
        modelAnswer: q.modelAnswer,
        role: 'Shell / Bash',
      })),
    };
  }

  // Any other role (JavaScript, TypeScript, Java, C++, SQL, Go, Kotlin, Swift, etc.)
  const generic = generateRoleSpecificInterviewPack(role);
  return {
    normalizedRole: norm,
    rounds: generic.rounds,
    questions: generic.questions,
  };
}
