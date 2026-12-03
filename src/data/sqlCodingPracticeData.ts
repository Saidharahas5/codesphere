// SQL Coding Practice Questions (60 Comprehensive Questions across 4 Levels)
// Level 1: Basic SQL Queries (1–15)
// Level 2: Intermediate SQL Queries (16–30)
// Level 3: Advanced SQL Queries (31–45)
// Level 4: SQL Data Modification and Table Operations (46–60)

export interface SqlTableColumn {
  name: string;
  type: string;
  isPk?: boolean;
}

export interface SqlSampleTable {
  name: string;
  description: string;
  columns: SqlTableColumn[];
  rows: Record<string, any>[];
  ddl: string;
}

export interface SqlCodingQuestion {
  id: string;
  number: number;
  category: string;
  level:
    | 'Basic SQL'
    | 'Intermediate SQL'
    | 'Advanced SQL'
    | 'DDL & DML Operations';
  title: string;
  description: string;
  hint: string;
  starterCode: string;
  solutionCode: string;
  expectedOutput: string;
  explanation: string;
}

export const SQL_SAMPLE_DATABASE: {
  dbName: string;
  initSql: string;
  tables: SqlSampleTable[];
} = {
  dbName: 'school_db',
  initSql: `CREATE TABLE Students (
    student_id INT PRIMARY KEY,
    name VARCHAR(50),
    age INT,
    city VARCHAR(50),
    marks INT,
    department VARCHAR(50)
);

INSERT INTO Students VALUES
(1, 'Kavya', 20, 'Hyderabad', 90, 'Data Science'),
(2, 'Ravi', 21, 'Warangal', 75, 'CSE'),
(3, 'Sita', 19, 'Hyderabad', 85, 'Data Science'),
(4, 'Arun', 22, 'Karimnagar', 60, 'CSE'),
(5, 'Priya', 20, 'Warangal', 95, 'IT');

CREATE TABLE Employees (
    employee_id INT PRIMARY KEY,
    name VARCHAR(50),
    salary DECIMAL(10, 2),
    email VARCHAR(100)
);

INSERT INTO Employees VALUES
(101, 'Ravi', 35000.00, 'ravi@example.com'),
(102, 'Kavya', 55000.00, NULL),
(103, 'Arun', 48000.00, 'arun@example.com'),
(104, 'Priya', 62000.00, NULL);`,
  tables: [
    {
      name: 'Students',
      description: 'Undergraduate student placement cohort records',
      columns: [
        { name: 'student_id', type: 'INT', isPk: true },
        { name: 'name', type: 'VARCHAR(50)' },
        { name: 'age', type: 'INT' },
        { name: 'city', type: 'VARCHAR(50)' },
        { name: 'marks', type: 'INT' },
        { name: 'department', type: 'VARCHAR(50)' },
      ],
      rows: [
        { student_id: 1, name: 'Kavya', age: 20, city: 'Hyderabad', marks: 90, department: 'Data Science' },
        { student_id: 2, name: 'Ravi', age: 21, city: 'Warangal', marks: 75, department: 'CSE' },
        { student_id: 3, name: 'Sita', age: 19, city: 'Hyderabad', marks: 85, department: 'Data Science' },
        { student_id: 4, name: 'Arun', age: 22, city: 'Karimnagar', marks: 60, department: 'CSE' },
        { student_id: 5, name: 'Priya', age: 20, city: 'Warangal', marks: 95, department: 'IT' },
      ],
      ddl: `CREATE TABLE Students (
    student_id INT PRIMARY KEY,
    name VARCHAR(50),
    age INT,
    city VARCHAR(50),
    marks INT,
    department VARCHAR(50)
);`,
    },
    {
      name: 'Employees',
      description: 'Corporate staff and compensation database',
      columns: [
        { name: 'employee_id', type: 'INT', isPk: true },
        { name: 'name', type: 'VARCHAR(50)' },
        { name: 'salary', type: 'DECIMAL(10,2)' },
        { name: 'email', type: 'VARCHAR(100)' },
      ],
      rows: [
        { employee_id: 101, name: 'Ravi', salary: 35000, email: 'ravi@example.com' },
        { employee_id: 102, name: 'Kavya', salary: 55000, email: null },
        { employee_id: 103, name: 'Arun', salary: 48000, email: 'arun@example.com' },
        { employee_id: 104, name: 'Priya', salary: 62000, email: null },
      ],
      ddl: `CREATE TABLE Employees (
    employee_id INT PRIMARY KEY,
    name VARCHAR(50),
    salary DECIMAL(10, 2),
    email VARCHAR(100)
);`,
    },
  ],
};

export const SQL_CODING_PRACTICE_QUESTIONS: SqlCodingQuestion[] = [
  // ==========================================
  // LEVEL 1: BASIC SQL QUERIES (1–15)
  // ==========================================
  {
    id: 'sql_code_01',
    number: 1,
    category: 'Basic Queries',
    level: 'Basic SQL',
    title: 'Display All Students',
    description: 'Retrieve every column and row from the Students table.',
    hint: 'Use SELECT *.',
    starterCode: `-- Write your SQL query here
SELECT `,
    solutionCode: `SELECT * FROM Students;`,
    expectedOutput: `+------------+-------+-----+------------+-------+--------------+
| student_id | name  | age | city       | marks | department   |
+------------+-------+-----+------------+-------+--------------+
| 1          | Kavya | 20  | Hyderabad  | 90    | Data Science |
| 2          | Ravi  | 21  | Warangal   | 75    | CSE          |
| 3          | Sita  | 19  | Hyderabad  | 85    | Data Science |
| 4          | Arun  | 22  | Karimnagar | 60    | CSE          |
| 5          | Priya | 20  | Warangal   | 95    | IT           |
+------------+-------+-----+------------+-------+--------------+`,
    explanation: 'SELECT * fetches all attributes from the specified relation.',
  },
  {
    id: 'sql_code_02',
    number: 2,
    category: 'Basic Queries',
    level: 'Basic SQL',
    title: 'Display Only Student Names',
    description: 'Show only the names of all students from the Students table.',
    hint: 'Specify the column name name after SELECT.',
    starterCode: `-- Select only student names
SELECT `,
    solutionCode: `SELECT name FROM Students;`,
    expectedOutput: `+-------+
| name  |
+-------+
| Kavya |
| Ravi  |
| Sita  |
| Arun  |
| Priya |
+-------+`,
    explanation: 'Column projection in relational algebra extracts specified attributes.',
  },
  {
    id: 'sql_code_03',
    number: 3,
    category: 'Basic Queries',
    level: 'Basic SQL',
    title: 'Display Names and Marks',
    description: "Retrieve each student's name and marks.",
    hint: 'Separate column names with commas.',
    starterCode: `-- Select name and marks
SELECT `,
    solutionCode: `SELECT name, marks FROM Students;`,
    expectedOutput: `+-------+-------+
| name  | marks |
+-------+-------+
| Kavya | 90    |
| Ravi  | 75    |
| Sita  | 85    |
| Arun  | 60    |
| Priya | 95    |
+-------+-------+`,
    explanation: 'Multiple column projection projects specific attributes separated by commas.',
  },
  {
    id: 'sql_code_04',
    number: 4,
    category: 'Filtering',
    level: 'Basic SQL',
    title: 'Find Students Older Than 20',
    description: 'Display students whose age is greater than 20.',
    hint: 'Use WHERE age > 20.',
    starterCode: `SELECT * FROM Students
WHERE `,
    solutionCode: `SELECT * FROM Students
WHERE age > 20;`,
    expectedOutput: `+------------+------+-----+------------+-------+------------+
| student_id | name | age | city       | marks | department |
+------------+------+-----+------------+-------+------------+
| 2          | Ravi | 21  | Warangal   | 75    | CSE        |
| 4          | Arun | 22  | Karimnagar | 60    | CSE        |
+------------+------+-----+------------+-------+------------+`,
    explanation: 'WHERE filters rows based on a boolean predicate.',
  },
  {
    id: 'sql_code_05',
    number: 5,
    category: 'Filtering',
    level: 'Basic SQL',
    title: 'Find Students with Marks Above 80',
    description: 'Retrieve students who scored more than 80 marks.',
    hint: 'Use marks > 80.',
    starterCode: `SELECT * FROM Students
WHERE `,
    solutionCode: `SELECT * FROM Students
WHERE marks > 80;`,
    expectedOutput: `+------------+-------+-----+-----------+-------+--------------+
| student_id | name  | age | city      | marks | department   |
+------------+-------+-----+-----------+-------+--------------+
| 1          | Kavya | 20  | Hyderabad | 90    | Data Science |
| 3          | Sita  | 19  | Hyderabad | 85    | Data Science |
| 5          | Priya | 20  | Warangal  | 95    | IT           |
+------------+-------+-----+-----------+-------+--------------+`,
    explanation: 'Filters students meeting the high performance threshold of 80+ marks.',
  },
  {
    id: 'sql_code_06',
    number: 6,
    category: 'Filtering',
    level: 'Basic SQL',
    title: 'Find Students from Hyderabad',
    description: 'Display students who live in Hyderabad.',
    hint: "Compare city with 'Hyderabad'.",
    starterCode: `SELECT * FROM Students
WHERE `,
    solutionCode: `SELECT * FROM Students
WHERE city = 'Hyderabad';`,
    expectedOutput: `+------------+-------+-----+-----------+-------+--------------+
| student_id | name  | age | city      | marks | department   |
+------------+-------+-----+-----------+-------+--------------+
| 1          | Kavya | 20  | Hyderabad | 90    | Data Science |
| 3          | Sita  | 19  | Hyderabad | 85    | Data Science |
+------------+-------+-----+-----------+-------+--------------+`,
    explanation: "String equality in SQL is checked with single quotes: city = 'Hyderabad'.",
  },
  {
    id: 'sql_code_07',
    number: 7,
    category: 'Sorting',
    level: 'Basic SQL',
    title: 'Sort Students by Marks',
    description: 'Display students ordered from highest marks to lowest.',
    hint: 'Use ORDER BY marks DESC.',
    starterCode: `SELECT * FROM Students
ORDER BY `,
    solutionCode: `SELECT * FROM Students
ORDER BY marks DESC;`,
    expectedOutput: `+------------+-------+-----+------------+-------+--------------+
| student_id | name  | age | city       | marks | department   |
+------------+-------+-----+------------+-------+--------------+
| 5          | Priya | 20  | Warangal   | 95    | IT           |
| 1          | Kavya | 20  | Hyderabad  | 90    | Data Science |
| 3          | Sita  | 19  | Hyderabad  | 85    | Data Science |
| 2          | Ravi  | 21  | Warangal   | 75    | CSE          |
| 4          | Arun  | 22  | Karimnagar | 60    | CSE          |
+------------+-------+-----+------------+-------+--------------+`,
    explanation: 'ORDER BY with DESC sorts records in descending numerical order.',
  },
  {
    id: 'sql_code_08',
    number: 8,
    category: 'Sorting',
    level: 'Basic SQL',
    title: 'Sort Students by Age',
    description: 'Display students sorted from youngest to oldest.',
    hint: 'Use ORDER BY age ASC.',
    starterCode: `SELECT * FROM Students
ORDER BY `,
    solutionCode: `SELECT * FROM Students
ORDER BY age ASC;`,
    expectedOutput: `+------------+-------+-----+------------+-------+--------------+
| student_id | name  | age | city       | marks | department   |
+------------+-------+-----+------------+-------+--------------+
| 3          | Sita  | 19  | Hyderabad  | 85    | Data Science |
| 1          | Kavya | 20  | Hyderabad  | 90    | Data Science |
| 5          | Priya | 20  | Warangal   | 95    | IT           |
| 2          | Ravi  | 21  | Warangal   | 75    | CSE          |
| 4          | Arun  | 22  | Karimnagar | 60    | CSE          |
+------------+-------+-----+------------+-------+--------------+`,
    explanation: 'ASC sorts in ascending order (default in SQL).',
  },
  {
    id: 'sql_code_09',
    number: 9,
    category: 'Filtering',
    level: 'Basic SQL',
    title: 'Find Students with Exactly 20 Years of Age',
    description: 'Retrieve students whose age is exactly 20.',
    hint: 'Use WHERE age = 20.',
    starterCode: `SELECT * FROM Students
WHERE `,
    solutionCode: `SELECT * FROM Students
WHERE age = 20;`,
    expectedOutput: `+------------+-------+-----+-----------+-------+--------------+
| student_id | name  | age | city      | marks | department   |
+------------+-------+-----+-----------+-------+--------------+
| 1          | Kavya | 20  | Hyderabad | 90    | Data Science |
| 5          | Priya | 20  | Warangal  | 95    | IT           |
+------------+-------+-----+-----------+-------+--------------+`,
    explanation: 'Numeric equality operator = matches exact integer values.',
  },
  {
    id: 'sql_code_10',
    number: 10,
    category: 'Filtering',
    level: 'Basic SQL',
    title: 'Find Students Who Scored Below 70',
    description: 'Display students whose marks are strictly less than 70.',
    hint: 'Use WHERE marks < 70.',
    starterCode: `SELECT * FROM Students
WHERE `,
    solutionCode: `SELECT * FROM Students
WHERE marks < 70;`,
    expectedOutput: `+------------+------+-----+------------+-------+------------+
| student_id | name | age | city       | marks | department |
+------------+------+-----+------------+-------+------------+
| 4          | Arun | 22  | Karimnagar | 60    | CSE        |
+------------+------+-----+------------+-------+------------+`,
    explanation: 'Less-than comparison selects Arun with 60 marks.',
  },
  {
    id: 'sql_code_11',
    number: 11,
    category: 'Filtering',
    level: 'Basic SQL',
    title: 'Find Students from Two Cities',
    description: 'Display students who live in either Hyderabad or Warangal using IN.',
    hint: "Use city IN ('Hyderabad', 'Warangal').",
    starterCode: `SELECT * FROM Students
WHERE city IN `,
    solutionCode: `SELECT * FROM Students
WHERE city IN ('Hyderabad', 'Warangal');`,
    expectedOutput: `+------------+-------+-----+-----------+-------+--------------+
| student_id | name  | age | city      | marks | department   |
+------------+-------+-----+-----------+-------+--------------+
| 1          | Kavya | 20  | Hyderabad | 90    | Data Science |
| 2          | Ravi  | 21  | Warangal  | 75    | CSE          |
| 3          | Sita  | 19  | Hyderabad | 85    | Data Science |
| 5          | Priya | 20  | Warangal  | 95    | IT           |
+------------+-------+-----+-----------+-------+--------------+`,
    explanation: 'IN tests whether a value matches any member in a specified literal list.',
  },
  {
    id: 'sql_code_12',
    number: 12,
    category: 'Filtering',
    level: 'Basic SQL',
    title: 'Find Students with Marks Between 70 and 90',
    description: 'Retrieve students whose marks fall within 70 and 90 inclusive.',
    hint: 'Use marks BETWEEN 70 AND 90.',
    starterCode: `SELECT * FROM Students
WHERE marks BETWEEN `,
    solutionCode: `SELECT * FROM Students
WHERE marks BETWEEN 70 AND 90;`,
    expectedOutput: `+------------+-------+-----+-----------+-------+--------------+
| student_id | name  | age | city      | marks | department   |
+------------+-------+-----+-----------+-------+--------------+
| 1          | Kavya | 20  | Hyderabad | 90    | Data Science |
| 2          | Ravi  | 21  | Warangal  | 75    | CSE          |
| 3          | Sita  | 19  | Hyderabad | 85    | Data Science |
+------------+-------+-----+-----------+-------+--------------+`,
    explanation: 'BETWEEN is inclusive of both boundary values (70 and 90).',
  },
  {
    id: 'sql_code_13',
    number: 13,
    category: 'Pattern Matching',
    level: 'Basic SQL',
    title: 'Find Names Starting with K',
    description: 'Display students whose names begin with the letter K.',
    hint: "Use LIKE 'K%'.",
    starterCode: `SELECT * FROM Students
WHERE name LIKE `,
    solutionCode: `SELECT * FROM Students
WHERE name LIKE 'K%';`,
    expectedOutput: `+------------+-------+-----+-----------+-------+--------------+
| student_id | name  | age | city      | marks | department   |
+------------+-------+-----+-----------+-------+--------------+
| 1          | Kavya | 20  | Hyderabad | 90    | Data Science |
+------------+-------+-----+-----------+-------+--------------+`,
    explanation: "% is the multi-character wildcard in SQL standard LIKE pattern matching.",
  },
  {
    id: 'sql_code_14',
    number: 14,
    category: 'Aggregation',
    level: 'Basic SQL',
    title: 'Display Unique Cities',
    description: 'Show each distinct city where students reside without duplicates.',
    hint: 'Use SELECT DISTINCT city.',
    starterCode: `SELECT DISTINCT `,
    solutionCode: `SELECT DISTINCT city FROM Students;`,
    expectedOutput: `+------------+
| city       |
+------------+
| Hyderabad  |
| Warangal   |
| Karimnagar |
+------------+`,
    explanation: 'DISTINCT removes duplicate values from the projected column.',
  },
  {
    id: 'sql_code_15',
    number: 15,
    category: 'Aggregation',
    level: 'Basic SQL',
    title: 'Count All Students',
    description: 'Find the total number of student records with column alias total_students.',
    hint: 'Use SELECT COUNT(*) AS total_students FROM Students.',
    starterCode: `SELECT COUNT(*) AS total_students
FROM `,
    solutionCode: `SELECT COUNT(*) AS total_students
FROM Students;`,
    expectedOutput: `+----------------+
| total_students |
+----------------+
| 5              |
+----------------+`,
    explanation: 'COUNT(*) returns total rows in the relation.',
  },

  // ==========================================
  // LEVEL 2: INTERMEDIATE SQL QUERIES (16–30)
  // ==========================================
  {
    id: 'sql_code_16',
    number: 16,
    category: 'Aggregations',
    level: 'Intermediate SQL',
    title: 'Find the Highest Marks',
    description: 'Return the maximum marks obtained by any student with alias highest_marks.',
    hint: 'Use MAX(marks) AS highest_marks.',
    starterCode: `SELECT MAX(marks) AS highest_marks
FROM `,
    solutionCode: `SELECT MAX(marks) AS highest_marks
FROM Students;`,
    expectedOutput: `+---------------+
| highest_marks |
+---------------+
| 95            |
+---------------+`,
    explanation: 'MAX() returns the greatest value in the specified column.',
  },
  {
    id: 'sql_code_17',
    number: 17,
    category: 'Aggregations',
    level: 'Intermediate SQL',
    title: 'Find the Lowest Marks',
    description: 'Return the minimum marks with alias lowest_marks.',
    hint: 'Use MIN(marks).',
    starterCode: `SELECT MIN(marks) AS lowest_marks
FROM `,
    solutionCode: `SELECT MIN(marks) AS lowest_marks
FROM Students;`,
    expectedOutput: `+--------------+
| lowest_marks |
+--------------+
| 60           |
+--------------+`,
    explanation: 'MIN() calculates the lowest value in a numeric set.',
  },
  {
    id: 'sql_code_18',
    number: 18,
    category: 'Aggregations',
    level: 'Intermediate SQL',
    title: 'Calculate Average Marks',
    description: 'Find the average marks of all students with alias average_marks.',
    hint: 'Use AVG(marks).',
    starterCode: `SELECT AVG(marks) AS average_marks
FROM `,
    solutionCode: `SELECT AVG(marks) AS average_marks
FROM Students;`,
    expectedOutput: `+---------------+
| average_marks |
+---------------+
| 81            |
+---------------+`,
    explanation: 'AVG() computes the arithmetic mean of marks: (90 + 75 + 85 + 60 + 95) / 5 = 81.',
  },
  {
    id: 'sql_code_19',
    number: 19,
    category: 'Aggregations',
    level: 'Intermediate SQL',
    title: 'Calculate Total Marks',
    description: 'Sum the marks of all students with alias total_marks.',
    hint: 'Use SUM(marks).',
    starterCode: `SELECT SUM(marks) AS total_marks
FROM `,
    solutionCode: `SELECT SUM(marks) AS total_marks
FROM Students;`,
    expectedOutput: `+-------------+
| total_marks |
+-------------+
| 405         |
+-------------+`,
    explanation: 'SUM() computes the grand total of marks: 405.',
  },
  {
    id: 'sql_code_20',
    number: 20,
    category: 'Pattern Matching',
    level: 'Intermediate SQL',
    title: 'Find Students Whose Names Start with P',
    description: 'Retrieve students whose names begin with letter P.',
    hint: "Use LIKE 'P%'.",
    starterCode: `SELECT * FROM Students
WHERE name LIKE `,
    solutionCode: `SELECT * FROM Students
WHERE name LIKE 'P%';`,
    expectedOutput: `+------------+-------+-----+----------+-------+------------+
| student_id | name  | age | city     | marks | department |
+------------+-------+-----+----------+-------+------------+
| 5          | Priya | 20  | Warangal | 95    | IT         |
+------------+-------+-----+----------+-------+------------+`,
    explanation: "'P%' matches any string beginning with 'P'.",
  },
  {
    id: 'sql_code_21',
    number: 21,
    category: 'Pattern Matching',
    level: 'Intermediate SQL',
    title: 'Find Students Whose Names End with A',
    description: 'Retrieve students whose names end with the letter a.',
    hint: "Use LIKE '%a'.",
    starterCode: `SELECT * FROM Students
WHERE name LIKE `,
    solutionCode: `SELECT * FROM Students
WHERE name LIKE '%a';`,
    expectedOutput: `+------------+-------+-----+-----------+-------+--------------+
| student_id | name  | age | city      | marks | department   |
+------------+-------+-----+-----------+-------+--------------+
| 1          | Kavya | 20  | Hyderabad | 90    | Data Science |
| 3          | Sita  | 19  | Hyderabad | 85    | Data Science |
| 5          | Priya | 20  | Warangal  | 95    | IT           |
+------------+-------+-----+-----------+-------+--------------+`,
    explanation: "'%a' matches strings ending with 'a'.",
  },
  {
    id: 'sql_code_22',
    number: 22,
    category: 'Filtering',
    level: 'Intermediate SQL',
    title: 'Find Students with Marks Between 80 and 100',
    description: 'Display students scoring at least 80 and at most 100.',
    hint: 'Use BETWEEN 80 AND 100.',
    starterCode: `SELECT * FROM Students
WHERE marks BETWEEN `,
    solutionCode: `SELECT * FROM Students
WHERE marks BETWEEN 80 AND 100;`,
    expectedOutput: `+------------+-------+-----+-----------+-------+--------------+
| student_id | name  | age | city      | marks | department   |
+------------+-------+-----+-----------+-------+--------------+
| 1          | Kavya | 20  | Hyderabad | 90    | Data Science |
| 3          | Sita  | 19  | Hyderabad | 85    | Data Science |
| 5          | Priya | 20  | Warangal  | 95    | IT           |
+------------+-------+-----+-----------+-------+--------------+`,
    explanation: 'Returns students with scores in [80, 100].',
  },
  {
    id: 'sql_code_23',
    number: 23,
    category: 'Filtering',
    level: 'Intermediate SQL',
    title: 'Find Students Not from Hyderabad',
    description: 'Display students whose city is not Hyderabad using <> operator.',
    hint: "Use WHERE city <> 'Hyderabad'.",
    starterCode: `SELECT * FROM Students
WHERE city <> `,
    solutionCode: `SELECT * FROM Students
WHERE city <> 'Hyderabad';`,
    expectedOutput: `+------------+-------+-----+------------+-------+------------+
| student_id | name  | age | city       | marks | department |
+------------+-------+-----+------------+-------+------------+
| 2          | Ravi  | 21  | Warangal   | 75    | CSE        |
| 4          | Arun  | 22  | Karimnagar | 60    | CSE        |
| 5          | Priya | 20  | Warangal   | 95    | IT         |
+------------+-------+-----+------------+-------+------------+`,
    explanation: '<> is the standard SQL inequality operator.',
  },
  {
    id: 'sql_code_24',
    number: 24,
    category: 'Boolean Logic',
    level: 'Intermediate SQL',
    title: 'Find Students Older Than 19 with Marks Above 80',
    description: 'Retrieve students who satisfy both age > 19 AND marks > 80.',
    hint: 'Use AND logical connector.',
    starterCode: `SELECT * FROM Students
WHERE age > 19 AND `,
    solutionCode: `SELECT * FROM Students
WHERE age > 19 AND marks > 80;`,
    expectedOutput: `+------------+-------+-----+-----------+-------+--------------+
| student_id | name  | age | city      | marks | department   |
+------------+-------+-----+-----------+-------+--------------+
| 1          | Kavya | 20  | Hyderabad | 90    | Data Science |
| 5          | Priya | 20  | Warangal  | 95    | IT           |
+------------+-------+-----+-----------+-------+--------------+`,
    explanation: 'AND requires both relational predicates to evaluate to TRUE.',
  },
  {
    id: 'sql_code_25',
    number: 25,
    category: 'Boolean Logic',
    level: 'Intermediate SQL',
    title: 'Find Students from CSE or IT',
    description: 'Display students in either the CSE or IT department using OR.',
    hint: "Use department = 'CSE' OR department = 'IT'.",
    starterCode: `SELECT * FROM Students
WHERE department = 'CSE' OR `,
    solutionCode: `SELECT * FROM Students
WHERE department = 'CSE'
   OR department = 'IT';`,
    expectedOutput: `+------------+-------+-----+------------+-------+------------+
| student_id | name  | age | city       | marks | department |
+------------+-------+-----+------------+-------+------------+
| 2          | Ravi  | 21  | Warangal   | 75    | CSE        |
| 4          | Arun  | 22  | Karimnagar | 60    | CSE        |
| 5          | Priya | 20  | Warangal   | 95    | IT         |
+------------+-------+-----+------------+-------+------------+`,
    explanation: 'OR returns rows matching at least one branch.',
  },
  {
    id: 'sql_code_26',
    number: 26,
    category: 'Grouping',
    level: 'Intermediate SQL',
    title: 'Count Students in Each Department',
    description: 'Calculate how many students belong to each department.',
    hint: 'Use GROUP BY department.',
    starterCode: `SELECT department, COUNT(*) AS student_count
FROM Students
GROUP BY `,
    solutionCode: `SELECT department, COUNT(*) AS student_count
FROM Students
GROUP BY department;`,
    expectedOutput: `+--------------+---------------+
| department   | student_count |
+--------------+---------------+
| Data Science | 2             |
| CSE          | 2             |
| IT           | 1             |
+--------------+---------------+`,
    explanation: 'GROUP BY aggregates records sharing the same department value.',
  },
  {
    id: 'sql_code_27',
    number: 27,
    category: 'Grouping',
    level: 'Intermediate SQL',
    title: 'Find Average Marks by Department',
    description: 'Calculate the average marks for every department.',
    hint: 'Combine GROUP BY department with AVG(marks).',
    starterCode: `SELECT department, AVG(marks) AS average_marks
FROM Students
GROUP BY `,
    solutionCode: `SELECT department, AVG(marks) AS average_marks
FROM Students
GROUP BY department;`,
    expectedOutput: `+--------------+---------------+
| department   | average_marks |
+--------------+---------------+
| Data Science | 87.5          |
| CSE          | 67.5          |
| IT           | 95            |
+--------------+---------------+`,
    explanation: 'Computes department averages: Data Science (87.5), CSE (67.5), IT (95).',
  },
  {
    id: 'sql_code_28',
    number: 28,
    category: 'Grouping',
    level: 'Intermediate SQL',
    title: 'Find Departments with More Than One Student',
    description: 'Show only departments containing more than one student using HAVING.',
    hint: 'Use HAVING COUNT(*) > 1 after GROUP BY.',
    starterCode: `SELECT department, COUNT(*) AS student_count
FROM Students
GROUP BY department
HAVING `,
    solutionCode: `SELECT department, COUNT(*) AS student_count
FROM Students
GROUP BY department
HAVING COUNT(*) > 1;`,
    expectedOutput: `+--------------+---------------+
| department   | student_count |
+--------------+---------------+
| Data Science | 2             |
| CSE          | 2             |
+--------------+---------------+`,
    explanation: 'HAVING filters aggregated groups (unlike WHERE which filters individual rows).',
  },
  {
    id: 'sql_code_29',
    number: 29,
    category: 'Sorting & Pagination',
    level: 'Intermediate SQL',
    title: 'Display the Top Three Students by Marks',
    description: 'Retrieve the three highest-scoring students.',
    hint: 'Use ORDER BY marks DESC LIMIT 3.',
    starterCode: `SELECT * FROM Students
ORDER BY marks DESC
LIMIT `,
    solutionCode: `SELECT * FROM Students
ORDER BY marks DESC
LIMIT 3;`,
    expectedOutput: `+------------+-------+-----+-----------+-------+--------------+
| student_id | name  | age | city      | marks | department   |
+------------+-------+-----+-----------+-------+--------------+
| 5          | Priya | 20  | Warangal  | 95    | IT           |
| 1          | Kavya | 20  | Hyderabad | 90    | Data Science |
| 3          | Sita  | 19  | Hyderabad | 85    | Data Science |
+------------+-------+-----+-----------+-------+--------------+`,
    explanation: 'LIMIT truncates result set to the top 3 records.',
  },
  {
    id: 'sql_code_30',
    number: 30,
    category: 'Subqueries',
    level: 'Intermediate SQL',
    title: 'Find the Second-Highest Distinct Mark',
    description: 'Return the second-highest marks value using a subquery.',
    hint: 'Use MAX(marks) WHERE marks < (SELECT MAX(marks) FROM Students).',
    starterCode: `SELECT MAX(marks) AS second_highest
FROM Students
WHERE marks < (
    -- Subquery here
);`,
    solutionCode: `SELECT MAX(marks) AS second_highest
FROM Students
WHERE marks < (
    SELECT MAX(marks)
    FROM Students
);`,
    expectedOutput: `+----------------+
| second_highest |
+----------------+
| 90             |
+----------------+`,
    explanation: 'Subquery finds max (95); outer query finds the max among remaining (90).',
  },

  // ==========================================
  // LEVEL 3: ADVANCED SQL QUERIES (31–45)
  // ==========================================
  {
    id: 'sql_code_31',
    number: 31,
    category: 'Subqueries',
    level: 'Advanced SQL',
    title: 'Find Students Above the Average Marks',
    description: 'Retrieve students whose marks exceed the overall average of all students.',
    hint: 'Use WHERE marks > (SELECT AVG(marks) FROM Students).',
    starterCode: `SELECT *
FROM Students
WHERE marks > (
    SELECT AVG(marks) FROM Students
);`,
    solutionCode: `SELECT *
FROM Students
WHERE marks > (
    SELECT AVG(marks)
    FROM Students
);`,
    expectedOutput: `+------------+-------+-----+-----------+-------+--------------+
| student_id | name  | age | city      | marks | department   |
+------------+-------+-----+-----------+-------+--------------+
| 1          | Kavya | 20  | Hyderabad | 90    | Data Science |
| 3          | Sita  | 19  | Hyderabad | 85    | Data Science |
| 5          | Priya | 20  | Warangal  | 95    | IT           |
+------------+-------+-----+-----------+-------+--------------+`,
    explanation: 'Scalar subquery computes 81, selecting students with scores > 81.',
  },
  {
    id: 'sql_code_32',
    number: 32,
    category: 'Subqueries',
    level: 'Advanced SQL',
    title: 'Find the Highest-Scoring Student',
    description: 'Display the student record who obtained the highest marks.',
    hint: 'Compare marks against (SELECT MAX(marks) FROM Students).',
    starterCode: `SELECT *
FROM Students
WHERE marks = (
    -- Subquery for MAX marks
);`,
    solutionCode: `SELECT *
FROM Students
WHERE marks = (
    SELECT MAX(marks)
    FROM Students
);`,
    expectedOutput: `+------------+-------+-----+----------+-------+------------+
| student_id | name  | age | city     | marks | department |
+------------+-------+-----+----------+-------+------------+
| 5          | Priya | 20  | Warangal | 95    | IT         |
+------------+-------+-----+----------+-------+------------+`,
    explanation: 'Returns student Priya who holds the top score of 95.',
  },
  {
    id: 'sql_code_33',
    number: 33,
    category: 'Pagination & Ordering',
    level: 'Advanced SQL',
    title: 'Find the Third-Highest Distinct Mark',
    description: 'Return the third-highest distinct marks value using DISTINCT, ORDER BY, and LIMIT/OFFSET.',
    hint: 'Use LIMIT 1 OFFSET 2.',
    starterCode: `SELECT DISTINCT marks
FROM Students
ORDER BY marks DESC
LIMIT `,
    solutionCode: `SELECT DISTINCT marks
FROM Students
ORDER BY marks DESC
LIMIT 1 OFFSET 2;`,
    expectedOutput: `+-------+
| marks |
+-------+
| 85    |
+-------+`,
    explanation: 'Sorted marks: 95 (offset 0), 90 (offset 1), 85 (offset 2).',
  },
  {
    id: 'sql_code_34',
    number: 34,
    category: 'Pattern Matching',
    level: 'Advanced SQL',
    title: "Find Students Whose Names Contain 'a'",
    description: "Display students whose names contain the letter 'a' anywhere in their name.",
    hint: "Use LIKE '%a%'.",
    starterCode: `SELECT * FROM Students
WHERE name LIKE `,
    solutionCode: `SELECT * FROM Students
WHERE name LIKE '%a%';`,
    expectedOutput: `+------------+-------+-----+------------+-------+--------------+
| student_id | name  | age | city       | marks | department   |
+------------+-------+-----+------------+-------+--------------+
| 1          | Kavya | 20  | Hyderabad  | 90    | Data Science |
| 2          | Ravi  | 21  | Warangal   | 75    | CSE          |
| 3          | Sita  | 19  | Hyderabad  | 85    | Data Science |
| 4          | Arun  | 22  | Karimnagar | 60    | CSE          |
| 5          | Priya | 20  | Warangal   | 95    | IT           |
+------------+-------+-----+------------+-------+--------------+`,
    explanation: "'%a%' matches any string containing 'a'. All 5 students contain 'a'.",
  },
  {
    id: 'sql_code_35',
    number: 35,
    category: 'Conditional Logic',
    level: 'Advanced SQL',
    title: 'Assign a Pass or Fail Result',
    description: 'Display name, marks, and result ("Pass" for >= 40, else "Fail") using CASE.',
    hint: 'Use CASE WHEN marks >= 40 THEN ... END AS result.',
    starterCode: `SELECT name, marks,
       CASE
           -- Case conditions
       END AS result
FROM Students;`,
    solutionCode: `SELECT name, marks,
       CASE
           WHEN marks >= 40 THEN 'Pass'
           ELSE 'Fail'
       END AS result
FROM Students;`,
    expectedOutput: `+-------+-------+--------+
| name  | marks | result |
+-------+-------+--------+
| Kavya | 90    | Pass   |
| Ravi  | 75    | Pass   |
| Sita  | 85    | Pass   |
| Arun  | 60    | Pass   |
| Priya | 95    | Pass   |
+-------+-------+--------+`,
    explanation: 'CASE statement implements if-then-else conditional branches in SQL queries.',
  },
  {
    id: 'sql_code_36',
    number: 36,
    category: 'Aggregation',
    level: 'Advanced SQL',
    title: 'Find the Number of Students in Hyderabad',
    description: 'Count students from Hyderabad with alias hyderabad_students.',
    hint: "Use COUNT(*) ... WHERE city = 'Hyderabad'.",
    starterCode: `SELECT COUNT(*) AS hyderabad_students
FROM Students
WHERE `,
    solutionCode: `SELECT COUNT(*) AS hyderabad_students
FROM Students
WHERE city = 'Hyderabad';`,
    expectedOutput: `+--------------------+
| hyderabad_students |
+--------------------+
| 2                  |
+--------------------+`,
    explanation: 'Counts matching rows: Kavya and Sita = 2.',
  },
  {
    id: 'sql_code_37',
    number: 37,
    category: 'Grouping & Filtering',
    level: 'Advanced SQL',
    title: 'Find Duplicate City Values',
    description: 'Identify cities that occur more than once in the table.',
    hint: 'Use GROUP BY city HAVING COUNT(*) > 1.',
    starterCode: `SELECT city, COUNT(*) AS occurrences
FROM Students
GROUP BY city
HAVING `,
    solutionCode: `SELECT city, COUNT(*) AS occurrences
FROM Students
GROUP BY city
HAVING COUNT(*) > 1;`,
    expectedOutput: `+-----------+-------------+
| city      | occurrences |
+-----------+-------------+
| Hyderabad | 2           |
| Warangal  | 2           |
+-----------+-------------+`,
    explanation: 'Hyderabad and Warangal each have 2 students.',
  },
  {
    id: 'sql_code_38',
    number: 38,
    category: 'Grouping & Filtering',
    level: 'Advanced SQL',
    title: 'Find Students with the Same Marks',
    description: 'Find marks shared by multiple students using GROUP BY marks HAVING COUNT(*) > 1.',
    hint: 'Group by marks and filter with HAVING COUNT(*) > 1.',
    starterCode: `SELECT marks, COUNT(*) AS student_count
FROM Students
GROUP BY marks
HAVING `,
    solutionCode: `SELECT marks, COUNT(*) AS student_count
FROM Students
GROUP BY marks
HAVING COUNT(*) > 1;`,
    expectedOutput: `+-------+---------------+
| marks | student_count |
+-------+---------------+
(0 rows returned - all students have distinct marks)`,
    explanation: 'Identifies ties in scores. All 5 sample students have distinct scores (95, 90, 85, 75, 60).',
  },
  {
    id: 'sql_code_39',
    number: 39,
    category: 'Window Functions',
    level: 'Advanced SQL',
    title: 'Rank Students by Marks',
    description: 'Assign a rank to each student based on marks using window function RANK().',
    hint: 'Use RANK() OVER (ORDER BY marks DESC) AS student_rank.',
    starterCode: `SELECT name, marks,
       RANK() OVER (ORDER BY marks DESC) AS student_rank
FROM Students;`,
    solutionCode: `SELECT name, marks,
       RANK() OVER (ORDER BY marks DESC) AS student_rank
FROM Students;`,
    expectedOutput: `+-------+-------+--------------+
| name  | marks | student_rank |
+-------+-------+--------------+
| Priya | 95    | 1            |
| Kavya | 90    | 2            |
| Sita  | 85    | 3            |
| Ravi  | 75    | 4            |
| Arun  | 60    | 5            |
+-------+-------+--------------+`,
    explanation: 'RANK() window function assigns ranks based on descending marks ordering.',
  },
  {
    id: 'sql_code_40',
    number: 40,
    category: 'Window Functions',
    level: 'Advanced SQL',
    title: 'Assign Consecutive Row Numbers',
    description: 'Give each student a consecutive row number ordered by marks.',
    hint: 'Use ROW_NUMBER() OVER (ORDER BY marks DESC, student_id).',
    starterCode: `SELECT name, marks,
       ROW_NUMBER() OVER (ORDER BY marks DESC, student_id) AS row_num
FROM Students;`,
    solutionCode: `SELECT name, marks,
       ROW_NUMBER() OVER (ORDER BY marks DESC, student_id) AS row_num
FROM Students;`,
    expectedOutput: `+-------+-------+---------+
| name  | marks | row_num |
+-------+-------+---------+
| Priya | 95    | 1       |
| Kavya | 90    | 2       |
| Sita  | 85    | 3       |
| Ravi  | 75    | 4       |
| Arun  | 60    | 5       |
+-------+-------+---------+`,
    explanation: 'ROW_NUMBER() generates sequential integers starting from 1 for every partition row.',
  },
  {
    id: 'sql_code_41',
    number: 41,
    category: 'Window Functions',
    level: 'Advanced SQL',
    title: 'Calculate a Running Total',
    description: 'Display each student and cumulative running total of marks ordered by student_id.',
    hint: 'Use SUM(marks) OVER (ORDER BY student_id).',
    starterCode: `SELECT student_id, name, marks,
       SUM(marks) OVER (
           ORDER BY student_id
           ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
       ) AS running_total
FROM Students;`,
    solutionCode: `SELECT student_id, name, marks,
       SUM(marks) OVER (
           ORDER BY student_id
           ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
       ) AS running_total
FROM Students;`,
    expectedOutput: `+------------+-------+-------+---------------+
| student_id | name  | marks | running_total |
+------------+-------+-------+---------------+
| 1          | Kavya | 90    | 90            |
| 2          | Ravi  | 75    | 165           |
| 3          | Sita  | 85    | 250           |
| 4          | Arun  | 60    | 310           |
| 5          | Priya | 95    | 405           |
+------------+-------+-------+---------------+`,
    explanation: 'Calculates the cumulative sum accumulating across sequential rows.',
  },
  {
    id: 'sql_code_42',
    number: 42,
    category: 'Window Functions',
    level: 'Advanced SQL',
    title: "Compare Each Student's Marks with the Average",
    description: 'Display name, marks, and difference from the overall average.',
    hint: 'Use marks - AVG(marks) OVER () AS difference_from_average.',
    starterCode: `SELECT name, marks,
       marks - AVG(marks) OVER () AS difference_from_average
FROM Students;`,
    solutionCode: `SELECT name, marks,
       marks - AVG(marks) OVER () AS difference_from_average
FROM Students;`,
    expectedOutput: `+-------+-------+-------------------------+
| name  | marks | difference_from_average |
+-------+-------+-------------------------+
| Kavya | 90    | 9.0                     |
| Ravi  | 75    | -6.0                    |
| Sita  | 85    | 4.0                     |
| Arun  | 60    | -21.0                   |
| Priya | 95    | 14.0                    |
+-------+-------+-------------------------+`,
    explanation: 'AVG(marks) OVER () calculates class mean 81.0 across the window without collapsing rows.',
  },
  {
    id: 'sql_code_43',
    number: 43,
    category: 'Grouping',
    level: 'Advanced SQL',
    title: 'Find the Highest Marks in Each Department',
    description: 'Display the maximum marks achieved in each department.',
    hint: 'Use GROUP BY department and MAX(marks).',
    starterCode: `SELECT department, MAX(marks) AS highest_marks
FROM Students
GROUP BY `,
    solutionCode: `SELECT department, MAX(marks) AS highest_marks
FROM Students
GROUP BY department;`,
    expectedOutput: `+--------------+---------------+
| department   | highest_marks |
+--------------+---------------+
| Data Science | 90            |
| CSE          | 75            |
| IT           | 95            |
+--------------+---------------+`,
    explanation: 'Finds top score within each department group.',
  },
  {
    id: 'sql_code_44',
    number: 44,
    category: 'Correlated Subqueries',
    level: 'Advanced SQL',
    title: "Find Students Above Their Department's Average",
    description: 'Return students scoring higher than their own department average.',
    hint: 'Use correlated subquery: s.marks > (SELECT AVG(s2.marks) FROM Students s2 WHERE s2.department = s.department).',
    starterCode: `SELECT s.*
FROM Students s
WHERE s.marks > (
    -- Correlated department average subquery
);`,
    solutionCode: `SELECT s.*
FROM Students s
WHERE s.marks > (
    SELECT AVG(s2.marks)
    FROM Students s2
    WHERE s2.department = s.department
);`,
    expectedOutput: `+------------+-------+-----+-----------+-------+--------------+
| student_id | name  | age | city      | marks | department   |
+------------+-------+-----+-----------+-------+--------------+
| 1          | Kavya | 20  | Hyderabad | 90    | Data Science |
| 2          | Ravi  | 21  | Warangal  | 75    | CSE          |
+------------+-------+-----+-----------+-------+--------------+`,
    explanation: 'Kavya (90) exceeds Data Science avg (87.5); Ravi (75) exceeds CSE avg (67.5).',
  },
  {
    id: 'sql_code_45',
    number: 45,
    category: 'Conditional Logic',
    level: 'Advanced SQL',
    title: 'Categorize Students by Marks',
    description: 'Assign letter grades: A for >= 90, B for 75–89, C for 60–74, D for below 60.',
    hint: 'Use multi-branch CASE WHEN expression.',
    starterCode: `SELECT name, marks,
       CASE
           WHEN marks >= 90 THEN 'A'
           WHEN marks >= 75 THEN 'B'
           WHEN marks >= 60 THEN 'C'
           ELSE 'D'
       END AS grade
FROM Students;`,
    solutionCode: `SELECT name, marks,
       CASE
           WHEN marks >= 90 THEN 'A'
           WHEN marks >= 75 THEN 'B'
           WHEN marks >= 60 THEN 'C'
           ELSE 'D'
       END AS grade
FROM Students;`,
    expectedOutput: `+-------+-------+-------+
| name  | marks | grade |
+-------+-------+-------+
| Kavya | 90    | A     |
| Ravi  | 75    | B     |
| Sita  | 85    | B     |
| Arun  | 60    | C     |
| Priya | 95    | A     |
+-------+-------+-------+`,
    explanation: 'Multi-branch CASE assigns discrete tier classifications based on continuous thresholds.',
  },

  // ==========================================
  // LEVEL 4: DDL & DML OPERATIONS (46–60)
  // ==========================================
  {
    id: 'sql_code_46',
    number: 46,
    category: 'DDL Operations',
    level: 'DDL & DML Operations',
    title: 'Create a Table',
    description: 'Create an Employees table with employee_id INT PRIMARY KEY, name VARCHAR(50), and salary DECIMAL(10, 2).',
    hint: 'Use CREATE TABLE Employees (...).',
    starterCode: `CREATE TABLE Employees (
    -- Define columns
);`,
    solutionCode: `CREATE TABLE Employees (
    employee_id INT PRIMARY KEY,
    name VARCHAR(50),
    salary DECIMAL(10, 2)
);`,
    expectedOutput: `Command executed successfully: Table 'Employees' created.`,
    explanation: 'CREATE TABLE defines schema relations and data integrity constraints.',
  },
  {
    id: 'sql_code_47',
    number: 47,
    category: 'DML Operations',
    level: 'DDL & DML Operations',
    title: 'Insert a Record',
    description: "Add a new record for employee 101 named 'Ravi' with salary 35000.00.",
    hint: 'Use INSERT INTO Employees (employee_id, name, salary) VALUES (...).',
    starterCode: `INSERT INTO Employees (employee_id, name, salary)
VALUES (101, 'Ravi', 35000.00);`,
    solutionCode: `INSERT INTO Employees (employee_id, name, salary)
VALUES (101, 'Ravi', 35000.00);`,
    expectedOutput: `Query OK, 1 row affected.`,
    explanation: 'INSERT INTO adds new tuples into an existing relation.',
  },
  {
    id: 'sql_code_48',
    number: 48,
    category: 'DML Operations',
    level: 'DDL & DML Operations',
    title: "Update an Employee's Salary",
    description: 'Change salary of employee 101 to 40000.00.',
    hint: 'Use UPDATE Employees SET salary = ... WHERE employee_id = 101.',
    starterCode: `UPDATE Employees
SET salary = 40000.00
WHERE employee_id = 101;`,
    solutionCode: `UPDATE Employees
SET salary = 40000.00
WHERE employee_id = 101;`,
    expectedOutput: `Query OK, 1 row affected. Rows matched: 1, Changed: 1`,
    explanation: 'UPDATE modifies attribute values of matching tuples.',
  },
  {
    id: 'sql_code_49',
    number: 49,
    category: 'DML Operations',
    level: 'DDL & DML Operations',
    title: 'Delete a Record',
    description: 'Remove employee 101 from Employees table.',
    hint: 'Use DELETE FROM Employees WHERE employee_id = 101.',
    starterCode: `DELETE FROM Employees
WHERE employee_id = 101;`,
    solutionCode: `DELETE FROM Employees
WHERE employee_id = 101;`,
    expectedOutput: `Query OK, 1 row affected.`,
    explanation: 'DELETE removes records matching the filter predicate.',
  },
  {
    id: 'sql_code_50',
    number: 50,
    category: 'DDL Operations',
    level: 'DDL & DML Operations',
    title: 'Add a New Column',
    description: 'Add an email column of type VARCHAR(100) to Employees table.',
    hint: 'Use ALTER TABLE Employees ADD COLUMN email VARCHAR(100);',
    starterCode: `ALTER TABLE Employees
ADD COLUMN email VARCHAR(100);`,
    solutionCode: `ALTER TABLE Employees
ADD COLUMN email VARCHAR(100);`,
    expectedOutput: `Command executed successfully: Column 'email' added to 'Employees'.`,
    explanation: 'ALTER TABLE modifies table definitions without losing existing data.',
  },
  {
    id: 'sql_code_51',
    number: 51,
    category: 'DDL Operations',
    level: 'DDL & DML Operations',
    title: 'Rename a Column',
    description: 'Rename the name column in Employees to employee_name.',
    hint: 'Use ALTER TABLE Employees RENAME COLUMN name TO employee_name;',
    starterCode: `ALTER TABLE Employees
RENAME COLUMN name TO employee_name;`,
    solutionCode: `ALTER TABLE Employees
RENAME COLUMN name TO employee_name;`,
    expectedOutput: `Command executed successfully: Column renamed to 'employee_name'.`,
    explanation: 'RENAME COLUMN renames attribute identifier across database schemas.',
  },
  {
    id: 'sql_code_52',
    number: 52,
    category: 'Filtering',
    level: 'DDL & DML Operations',
    title: 'Find Employees with Salaries Above 50000',
    description: 'Display all employees earning more than 50000.',
    hint: 'Use WHERE salary > 50000.',
    starterCode: `SELECT *
FROM Employees
WHERE salary > 50000;`,
    solutionCode: `SELECT *
FROM Employees
WHERE salary > 50000;`,
    expectedOutput: `+-------------+-------+----------+-------------------+
| employee_id | name  | salary   | email             |
+-------------+-------+----------+-------------------+
| 102         | Kavya | 55000.00 | NULL              |
| 104         | Priya | 62000.00 | NULL              |
+-------------+-------+----------+-------------------+`,
    explanation: 'Filters high-earning staff members Kavya and Priya.',
  },
  {
    id: 'sql_code_53',
    number: 53,
    category: 'DML Operations',
    level: 'DDL & DML Operations',
    title: 'Increase All Salaries by 10%',
    description: 'Increase every employee salary by 10% using UPDATE.',
    hint: 'SET salary = salary * 1.10.',
    starterCode: `UPDATE Employees
SET salary = salary * 1.10;`,
    solutionCode: `UPDATE Employees
SET salary = salary * 1.10;`,
    expectedOutput: `Query OK, 4 rows affected. Changed: 4`,
    explanation: 'Applies scalar mathematical transformation across the entire column.',
  },
  {
    id: 'sql_code_54',
    number: 54,
    category: 'DDL Operations',
    level: 'DDL & DML Operations',
    title: 'Create a Backup Table',
    description: 'Copy existing employee records into Employees_Backup.',
    hint: 'Use CREATE TABLE Employees_Backup AS SELECT * FROM Employees;',
    starterCode: `CREATE TABLE Employees_Backup AS
SELECT * FROM Employees;`,
    solutionCode: `CREATE TABLE Employees_Backup AS
SELECT * FROM Employees;`,
    expectedOutput: `Command executed: Table 'Employees_Backup' created from query results.`,
    explanation: 'CREATE TABLE AS SELECT copies table schema and data into a new relation.',
  },
  {
    id: 'sql_code_55',
    number: 55,
    category: 'NULL Handling',
    level: 'DDL & DML Operations',
    title: 'Find Employees with Missing Emails',
    description: 'Display employees whose email address is NULL.',
    hint: 'Use WHERE email IS NULL.',
    starterCode: `SELECT *
FROM Employees
WHERE email IS NULL;`,
    solutionCode: `SELECT *
FROM Employees
WHERE email IS NULL;`,
    expectedOutput: `+-------------+-------+----------+-------+
| employee_id | name  | salary   | email |
+-------------+-------+----------+-------+
| 102         | Kavya | 55000.00 | NULL  |
| 104         | Priya | 62000.00 | NULL  |
+-------------+-------+----------+-------+`,
    explanation: 'Three-valued logic in SQL requires IS NULL rather than = NULL.',
  },
  {
    id: 'sql_code_56',
    number: 56,
    category: 'DML Operations',
    level: 'DDL & DML Operations',
    title: 'Replace Missing Emails with a Placeholder',
    description: "Set email to 'Not Provided' for all employees whose email IS NULL.",
    hint: "Use UPDATE Employees SET email = 'Not Provided' WHERE email IS NULL;",
    starterCode: `UPDATE Employees
SET email = 'Not Provided'
WHERE email IS NULL;`,
    solutionCode: `UPDATE Employees
SET email = 'Not Provided'
WHERE email IS NULL;`,
    expectedOutput: `Query OK, 2 rows affected. Changed: 2`,
    explanation: 'Populates missing values with default sentinel string.',
  },
  {
    id: 'sql_code_57',
    number: 57,
    category: 'DDL Operations',
    level: 'DDL & DML Operations',
    title: 'Create a Department Table',
    description: 'Create a Departments table with department_id INT PRIMARY KEY and department_name VARCHAR(50).',
    hint: 'Use CREATE TABLE Departments (department_id INT PRIMARY KEY, department_name VARCHAR(50));',
    starterCode: `CREATE TABLE Departments (
    department_id INT PRIMARY KEY,
    department_name VARCHAR(50)
);`,
    solutionCode: `CREATE TABLE Departments (
    department_id INT PRIMARY KEY,
    department_name VARCHAR(50)
);`,
    expectedOutput: `Command executed successfully: Table 'Departments' created.`,
    explanation: 'Creates a lookup entity relation.',
  },
  {
    id: 'sql_code_58',
    number: 58,
    category: 'Foreign Keys',
    level: 'DDL & DML Operations',
    title: 'Add a Foreign Key',
    description: 'Create DepartmentEmployees table referencing Departments(department_id).',
    hint: 'Use FOREIGN KEY (department_id) REFERENCES Departments(department_id).',
    starterCode: `CREATE TABLE DepartmentEmployees (
    employee_id INT PRIMARY KEY,
    employee_name VARCHAR(50),
    department_id INT,
    FOREIGN KEY (department_id)
        REFERENCES Departments(department_id)
);`,
    solutionCode: `CREATE TABLE DepartmentEmployees (
    employee_id INT PRIMARY KEY,
    employee_name VARCHAR(50),
    department_id INT,
    FOREIGN KEY (department_id)
        REFERENCES Departments(department_id)
);`,
    expectedOutput: `Command executed successfully: Table 'DepartmentEmployees' created with FOREIGN KEY constraint.`,
    explanation: 'Foreign keys establish referential integrity between tables.',
  },
  {
    id: 'sql_code_59',
    number: 59,
    category: 'Indexes',
    level: 'DDL & DML Operations',
    title: 'Create an Index',
    description: 'Improve search lookup performance on Employees(name) using CREATE INDEX.',
    hint: 'Use CREATE INDEX idx_employee_name ON Employees(name);',
    starterCode: `CREATE INDEX idx_employee_name
ON Employees(name);`,
    solutionCode: `CREATE INDEX idx_employee_name
ON Employees(name);`,
    expectedOutput: `Index 'idx_employee_name' created successfully.`,
    explanation: 'B-tree index accelerates equality and range lookups on indexed attributes.',
  },
  {
    id: 'sql_code_60',
    number: 60,
    category: 'DDL Operations',
    level: 'DDL & DML Operations',
    title: 'Remove a Table',
    description: 'Permanently remove Employees_Backup table from the database.',
    hint: 'Use DROP TABLE Employees_Backup;',
    starterCode: `DROP TABLE Employees_Backup;`,
    solutionCode: `DROP TABLE Employees_Backup;`,
    expectedOutput: `Command executed successfully: Table 'Employees_Backup' dropped.`,
    explanation: 'DROP TABLE permanently removes table schema and all constituent tuples.',
  },
];
