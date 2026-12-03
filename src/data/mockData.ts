import {
  StudentProfile,
  QuizQuestion,
  CodingProblem,
  ChecklistTask,
  LearningRoadmap,
} from '../types';

export const defaultStudentProfile: StudentProfile = {
  id: 'student_101',
  name: 'Kavya Sharma',
  email: 'kavya.prep@campus.edu',
  college: 'National Institute of Technology',
  degree: 'B.Tech',
  branch: 'Computer Science and Engineering',
  graduationYear: '2026',
  targetRole: 'C',
  targetCompanyTier: 'High-Growth Tech Startups (Swiggy, Razorpay, Zomato)',
  skills: ['C', 'Data Structures', 'Pointers', 'Algorithms', 'Operating Systems', 'Git'],
  bio: 'Final year engineering student preparing for campus placements and technical interview rounds.',
  streakDays: 0,
  lastActiveDate: new Date().toISOString().split('T')[0],
  dailyGoalMinutes: 90,
};

export const sampleStudentPresets: StudentProfile[] = [
  {
    id: 'preset_python',
    name: 'Kavya Sharma',
    email: 'kavya.prep@campus.edu',
    college: 'NIT Trichy',
    degree: 'B.Tech',
    branch: 'Computer Science & Engineering',
    graduationYear: '2026',
    targetRole: 'Python',
    targetCompanyTier: 'High-Growth Tech Startups (Swiggy, Razorpay, Zomato)',
    skills: ['Python', 'Django', 'SQL', 'Git', 'Data Structures'],
    bio: 'Passionate about backend architectures, APIs, and scalable Python services.',
    streakDays: 4,
    lastActiveDate: new Date().toISOString().split('T')[0],
    dailyGoalMinutes: 90,
  },
  {
    id: 'preset_javascript',
    name: 'Rahul Varma',
    email: 'rahul.dev@campus.edu',
    college: 'VIT Vellore',
    degree: 'B.Tech',
    branch: 'Information Technology',
    graduationYear: '2025',
    targetRole: 'JavaScript',
    targetCompanyTier: 'Product & FAANG (Google, Amazon, Microsoft)',
    skills: ['JavaScript', 'React', 'TypeScript', 'Tailwind CSS', 'Next.js'],
    bio: 'Focused on UI engineering, state management, and web performance optimization.',
    streakDays: 7,
    lastActiveDate: new Date().toISOString().split('T')[0],
    dailyGoalMinutes: 120,
  },
  {
    id: 'preset_sql',
    name: 'Ananya Sen',
    email: 'ananya.data@campus.edu',
    college: 'BITS Pilani',
    degree: 'B.E',
    branch: 'Electronics & Instrumentation',
    graduationYear: '2026',
    targetRole: 'SQL',
    targetCompanyTier: 'Fintech & Banking (JPMorgan, Goldman Sachs)',
    skills: ['Python', 'SQL', 'Pandas', 'Tableau', 'Excel', 'Statistics'],
    bio: 'Targeting business intelligence, data modeling, and quantitative analytics roles.',
    streakDays: 3,
    lastActiveDate: new Date().toISOString().split('T')[0],
    dailyGoalMinutes: 60,
  },
  {
    id: 'preset_cpp',
    name: 'Arjun Nair',
    email: 'arjun.sde@campus.edu',
    college: 'IIT Kharagpur',
    degree: 'B.Tech',
    branch: 'Computer Science',
    graduationYear: '2025',
    targetRole: 'C++',
    targetCompanyTier: 'Product & FAANG (Google, Amazon, Microsoft)',
    skills: ['C++', 'DSA', 'Java', 'System Design', 'DBMS', 'Linux'],
    bio: 'Deep problem-solver targeting tier-1 product companies and competitive coding.',
    streakDays: 12,
    lastActiveDate: new Date().toISOString().split('T')[0],
    dailyGoalMinutes: 150,
  },
];

export const quizQuestions: QuizQuestion[] = [
  // --- PYTHON ---
  {
    id: 'py_1',
    topic: 'Python',
    question: 'What is the output of the following Python snippet?',
    codeSnippet: `x = [1, 2, 3]
y = x
y.append(4)
print(len(x))`,
    options: ['3', '4', 'TypeError', 'None'],
    correctIndex: 1,
    explanation:
      'In Python, lists are mutable objects and variables store references. Since y references the same list as x, mutating y directly modifies x.',
    difficulty: 'Easy',
    tags: ['Mutability', 'References', 'Lists'],
  },
  {
    id: 'py_2',
    topic: 'Python',
    question: 'Which built-in Python module is typically used to implement a min-heap or priority queue?',
    options: ['collections.deque', 'heapq', 'bisect', 'queue.PriorityStack'],
    correctIndex: 1,
    explanation:
      'The heapq module provides an implementation of the heap queue algorithm (binary min-heap) directly on standard Python lists.',
    difficulty: 'Medium',
    tags: ['Data Structures', 'heapq', 'Standard Library'],
  },
  {
    id: 'py_3',
    topic: 'Python',
    question: 'What is the key difference between a Python generator and a regular function?',
    options: [
      'Generators cannot accept arguments',
      'Generators yield values one at a time and maintain their execution state using lazy evaluation',
      'Generators always run in a separate OS thread',
      'Generators cannot return integers',
    ],
    correctIndex: 1,
    explanation:
      'Generators use the yield keyword to produce values lazily on-demand, saving memory especially when streaming or handling large data sets.',
    difficulty: 'Medium',
    tags: ['Generators', 'Memory Optimization', 'yield'],
  },
  {
    id: 'py_4',
    topic: 'Python',
    question: 'What does the Global Interpreter Lock (GIL) in CPython do?',
    options: [
      'Locks the file system during multithreading',
      'Ensures only one native thread executes Python bytecode at a time in a process',
      'Prevents any garbage collection from running concurrently',
      'Compiles Python code into native machine assembly',
    ],
    correctIndex: 1,
    explanation:
      'The CPython GIL is a mutex that prevents multiple native threads from executing Python bytecodes concurrently, safeguarding memory management.',
    difficulty: 'Hard',
    tags: ['CPython', 'Concurrency', 'GIL'],
  },

  // --- SQL & DATABASES ---
  {
    id: 'sql_1',
    topic: 'SQL & Databases',
    question: 'Which SQL clause is used to filter records AFTER an aggregation with GROUP BY has occurred?',
    codeSnippet: `SELECT department_id, AVG(salary)
FROM employees
GROUP BY department_id
_______ AVG(salary) > 75000;`,
    options: ['WHERE', 'HAVING', 'FILTER BY', 'QUALIFY'],
    correctIndex: 1,
    explanation:
      'The WHERE clause filters individual rows before grouping, whereas HAVING filters groups after aggregation.',
    difficulty: 'Easy',
    tags: ['Aggregate Functions', 'GROUP BY', 'HAVING'],
  },
  {
    id: 'sql_2',
    topic: 'SQL & Databases',
    question: 'What is the primary difference between RANK() and DENSE_RANK() in SQL window functions?',
    options: [
      'RANK() skips ranks after ties, while DENSE_RANK() assigns consecutive numbers without gaps',
      'DENSE_RANK() can only sort in descending order',
      'RANK() does not support PARTITION BY',
      'There is no difference in modern ANSI SQL',
    ],
    correctIndex: 0,
    explanation:
      'When two rows tie for 1st place, RANK() gives 1, 1, 3 (skipping 2), whereas DENSE_RANK() gives 1, 1, 2 (no gaps).',
    difficulty: 'Medium',
    tags: ['Window Functions', 'Ranking', 'Advanced SQL'],
  },
  {
    id: 'sql_3',
    topic: 'SQL & Databases',
    question: 'Which ACID property guarantees that database transactions are fully completed or completely rolled back?',
    options: ['Atomicity', 'Consistency', 'Isolation', 'Durability'],
    correctIndex: 0,
    explanation:
      'Atomicity ensures the "all-or-nothing" rule: if any part of the transaction fails, the entire transaction is rolled back.',
    difficulty: 'Easy',
    tags: ['ACID', 'Transactions', 'DBMS'],
  },
  {
    id: 'sql_4',
    topic: 'SQL & Databases',
    question: 'What is a database B-Tree index optimized for?',
    options: [
      'Only exact point lookups (O(1))',
      'Fast range queries, ordering, and logarithmic search O(log N)',
      'Storing unstructured JSON strings only',
      'Eliminating foreign key constraints',
    ],
    correctIndex: 1,
    explanation:
      'B-Tree and B+Tree indexes keep data balanced and sorted, making equality searches, range scans, and ORDER BY operations very efficient at O(log N).',
    difficulty: 'Medium',
    tags: ['Indexing', 'Performance', 'B-Tree'],
  },

  // --- DATA STRUCTURES & ALGORITHMS ---
  {
    id: 'dsa_1',
    topic: 'Data Structures & Algorithms',
    question: 'What is the average time complexity of searching for a key in a standard Hash Table?',
    options: ['O(N)', 'O(log N)', 'O(1)', 'O(N log N)'],
    correctIndex: 2,
    explanation:
      'With a well-distributed hash function and low load factor, average search, insert, and delete operations are O(1).',
    difficulty: 'Easy',
    tags: ['Hash Table', 'Complexity', 'Arrays'],
  },
  {
    id: 'dsa_2',
    topic: 'Data Structures & Algorithms',
    question: 'Which algorithm is best suited to find the shortest path in a graph with non-negative edge weights?',
    options: ["Dijkstra's Algorithm", "Floyd-Warshall Algorithm", "Kruskal's Algorithm", "Tarjan's Algorithm"],
    correctIndex: 0,
    explanation:
      "Dijkstra's algorithm efficiently computes single-source shortest paths in O((V + E) log V) using a priority queue when edge weights are non-negative.",
    difficulty: 'Medium',
    tags: ['Graphs', 'Shortest Path', 'Dijkstra'],
  },
  {
    id: 'dsa_3',
    topic: 'Data Structures & Algorithms',
    question: 'What is Floyd’s Cycle-Finding Algorithm (Tortoise and Hare) space complexity for detecting a cycle in a linked list?',
    options: ['O(N)', 'O(log N)', 'O(1)', 'O(N^2)'],
    correctIndex: 2,
    explanation:
      'Floyd’s algorithm uses only two pointers (slow and fast), requiring O(1) auxiliary space without hashing.',
    difficulty: 'Medium',
    tags: ['Linked List', 'Two Pointers', 'Cycle Detection'],
  },
  {
    id: 'dsa_4',
    topic: 'Data Structures & Algorithms',
    question: 'In dynamic programming, which property distinguishes problems that can be solved with DP?',
    options: [
      'Overlapping subproblems and optimal substructure',
      'Greedy choice property and disjoint sets',
      'Only recursive structures with no state reuse',
      'Unbounded search spaces',
    ],
    correctIndex: 0,
    explanation:
      'Dynamic Programming applies when a problem has optimal substructure (optimal solution composed of optimal sub-solutions) and overlapping subproblems.',
    difficulty: 'Hard',
    tags: ['Dynamic Programming', 'Memoization'],
  },

  // --- QUANTITATIVE APTITUDE ---
  {
    id: 'apt_1',
    topic: 'Quantitative Aptitude',
    question: 'A train 240 m long passes a pole in 24 seconds. How long will it take to pass a platform 650 m long?',
    options: ['65 sec', '89 sec', '100 sec', '75 sec'],
    correctIndex: 1,
    explanation:
      'Speed of train = 240 / 24 = 10 m/s. Total distance to pass platform = 240 + 650 = 890 m. Time = 890 / 10 = 89 seconds.',
    difficulty: 'Easy',
    tags: ['Speed Time Distance', 'Campus Aptitude'],
  },
  {
    id: 'apt_2',
    topic: 'Quantitative Aptitude',
    question: 'Two dice are thrown simultaneously. What is the probability of getting two numbers whose product is even?',
    options: ['1/2', '3/4', '3/8', '5/16'],
    correctIndex: 1,
    explanation:
      'Product is odd ONLY if both numbers are odd (3 * 3 = 9 outcomes out of 36). Probability of odd product = 9/36 = 1/4. Therefore, probability of even product = 1 - 1/4 = 3/4.',
    difficulty: 'Medium',
    tags: ['Probability', 'Campus Tests', 'Combinatorics'],
  },
  {
    id: 'apt_3',
    topic: 'Quantitative Aptitude',
    question: 'A can do a work in 15 days and B in 20 days. If they work on it together for 4 days, what fraction of work is left?',
    options: ['7/15', '8/15', '11/15', '2/5'],
    correctIndex: 1,
    explanation:
      "A's 1 day work = 1/15; B's 1 day work = 1/20. Together in 1 day = (1/15 + 1/20) = 7/60. In 4 days = 4 * (7/60) = 7/15. Work left = 1 - 7/15 = 8/15.",
    difficulty: 'Easy',
    tags: ['Time and Work', 'Placement Aptitude'],
  },

  // --- COMPUTER SCIENCE CORE ---
  {
    id: 'cs_1',
    topic: 'Computer Science Core (OS/DBMS/CN)',
    question: 'Which of the following is NOT one of the 4 necessary conditions for Deadlock in an Operating System (Coffman conditions)?',
    options: [
      'Mutual Exclusion',
      'Hold and Wait',
      'Preemption of resources by OS',
      'Circular Wait',
    ],
    correctIndex: 2,
    explanation:
      'The condition is "No Preemption", meaning resources cannot be forcibly seized from a process holding them. If OS preempts resources, deadlock cannot happen.',
    difficulty: 'Medium',
    tags: ['Operating Systems', 'Deadlock', 'Coffman Conditions'],
  },
  {
    id: 'cs_2',
    topic: 'Computer Science Core (OS/DBMS/CN)',
    question: 'What is the primary difference between TCP and UDP at the transport layer?',
    options: [
      'TCP is connectionless while UDP is connection-oriented',
      'TCP provides reliable, ordered byte-stream delivery with congestion control, while UDP is connectionless and low-latency',
      'UDP encrypts all packets automatically',
      'TCP can only be used on wired networks',
    ],
    correctIndex: 1,
    explanation:
      'TCP guarantees packet arrival, ordering, and flow control (via 3-way handshake and ACKs), whereas UDP prioritizes minimal latency without connection overhead.',
    difficulty: 'Easy',
    tags: ['Computer Networks', 'TCP/IP', 'Protocols'],
  },

  // --- FRONTEND & WEB ---
  {
    id: 'fe_1',
    topic: 'Frontend & Web',
    question: 'In React, why must hooks never be called inside conditional statements or loops?',
    options: [
      'Because JavaScript engines do not support functions inside loops',
      'Because React relies on the exact same hook call order on every render to map state to internal fiber slots',
      'Hooks are asynchronous and cannot return values in loops',
      'Vite compiler throws a syntax error',
    ],
    correctIndex: 1,
    explanation:
      'React tracks hook values using internal linked lists based on invocation order. Breaking the call order desynchronizes hook state between renders.',
    difficulty: 'Medium',
    tags: ['React', 'Hooks', 'Architecture'],
  },
  {
    id: 'fe_2',
    topic: 'Frontend & Web',
    question: 'What is the purpose of the CORS (Cross-Origin Resource Sharing) mechanism in web browsers?',
    options: [
      'To speed up CSS downloading across different domains',
      'A security header protocol enforced by browsers restricting scripts from making unauthorized requests to another origin',
      'To compress JSON responses',
      'To allow cookies to bypass HTTPS',
    ],
    correctIndex: 1,
    explanation:
      'CORS is a browser security mechanism that uses HTTP headers to tell browsers whether a web application running at one origin has permission to access resources from a server at a different origin.',
    difficulty: 'Easy',
    tags: ['Web Security', 'CORS', 'HTTP'],
  },
];

export const codingProblems: CodingProblem[] = [
  {
    id: 'prob_two_sum',
    title: 'Two Sum',
    slug: 'two-sum',
    difficulty: 'Easy',
    category: 'Array / Hash Table',
    companies: ['Amazon', 'Google', 'Microsoft', 'TCS'],
    description:
      'Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.\n\nYou may assume that each input would have exactly one solution, and you may not use the same element twice. You can return the answer in any order.',
    examples: [
      {
        input: 'nums = [2, 7, 11, 15], target = 9',
        output: '[0, 1]',
        explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].',
      },
      {
        input: 'nums = [3, 2, 4], target = 6',
        output: '[1, 2]',
      },
    ],
    constraints: [
      '2 <= nums.length <= 10^4',
      '-10^9 <= nums[i] <= 10^9',
      'Only one valid answer exists.',
    ],
    starterCode: {
      javascript: `// Function should return an array of indices [i, j]
function solution(data) {
  const { nums, target } = data;
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const diff = target - nums[i];
    if (map.has(diff)) {
      return [map.get(diff), i];
    }
    map.set(nums[i], i);
  }
  return [];
}`,
      python: `def solution(data):
    nums = data['nums']
    target = data['target']
    seen = {}
    for i, n in enumerate(nums):
        diff = target - n
        if diff in seen:
            return [seen[diff], i]
        seen[n] = i
    return []`,
    },
    testCases: [
      {
        input: { nums: [2, 7, 11, 15], target: 9 },
        expected: [0, 1],
      },
      {
        input: { nums: [3, 2, 4], target: 6 },
        expected: [1, 2],
      },
      {
        input: { nums: [3, 3], target: 6 },
        expected: [0, 1],
      },
    ],
    hints: [
      'A brute force approach checks every pair in O(N^2). Can you do better?',
      'Use a Hash Map to store previously seen elements and their indices for O(1) lookups.',
      'Check if `target - current_element` exists in your hash map.',
    ],
  },
  {
    id: 'prob_valid_palindrome',
    title: 'Valid Palindrome',
    slug: 'valid-palindrome',
    difficulty: 'Easy',
    category: 'String / Two Pointers',
    companies: ['Microsoft', 'Infosys', 'Amazon', 'Wipro'],
    description:
      'A phrase is a palindrome if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward. Alphanumeric characters include letters and numbers.\n\nGiven a string `s`, return `true` if it is a palindrome, or `false` otherwise.',
    examples: [
      {
        input: 's = "A man, a plan, a canal: Panama"',
        output: 'true',
        explanation: '"amanaplanacanalpanama" is a palindrome.',
      },
      {
        input: 's = "race a car"',
        output: 'false',
        explanation: '"raceacar" is not a palindrome.',
      },
    ],
    constraints: [
      '1 <= s.length <= 2 * 10^5',
      's consists only of printable ASCII characters.',
    ],
    starterCode: {
      javascript: `function solution(data) {
  const s = data.s;
  const clean = s.toLowerCase().replace(/[^a-z0-9]/g, '');
  let left = 0;
  let right = clean.length - 1;
  while (left < right) {
    if (clean[left] !== clean[right]) return false;
    left++;
    right--;
  }
  return true;
}`,
      python: `def solution(data):
    s = data['s']
    clean = "".join(c.lower() for c in s if c.isalnum())
    return clean == clean[::-1]`,
    },
    testCases: [
      {
        input: { s: 'A man, a plan, a canal: Panama' },
        expected: true,
      },
      {
        input: { s: 'race a car' },
        expected: false,
      },
      {
        input: { s: ' ' },
        expected: true,
      },
    ],
    hints: [
      'First sanitize the string by keeping only alphanumeric characters and lowercasing.',
      'Use two pointers starting from both ends moving inwards.',
    ],
  },
  {
    id: 'prob_max_subarray',
    title: 'Maximum Subarray (Kadane’s Algorithm)',
    slug: 'maximum-subarray',
    difficulty: 'Medium',
    category: 'Array / Dynamic Programming',
    companies: ['Amazon', 'Google', 'Flipkart', 'Cisco'],
    description:
      'Given an integer array `nums`, find the subarray with the largest sum, and return its sum.\n\nA subarray is a contiguous non-empty sequence of elements within an array.',
    examples: [
      {
        input: 'nums = [-2,1,-3,4,-1,2,1,-5,4]',
        output: '6',
        explanation: 'The subarray [4,-1,2,1] has the largest sum 6.',
      },
      {
        input: 'nums = [5,4,-1,7,8]',
        output: '23',
      },
    ],
    constraints: [
      '1 <= nums.length <= 10^5',
      '-10^4 <= nums[i] <= 10^4',
    ],
    starterCode: {
      javascript: `function solution(data) {
  const { nums } = data;
  let currentSum = nums[0];
  let maxSum = nums[0];
  
  for (let i = 1; i < nums.length; i++) {
    currentSum = Math.max(nums[i], currentSum + nums[i]);
    maxSum = Math.max(maxSum, currentSum);
  }
  return maxSum;
}`,
      python: `def solution(data):
    nums = data['nums']
    current_sum = max_sum = nums[0]
    for n in nums[1:]:
        current_sum = max(n, current_sum + n)
        max_sum = max(max_sum, current_sum)
    return max_sum`,
    },
    testCases: [
      {
        input: { nums: [-2, 1, -3, 4, -1, 2, 1, -5, 4] },
        expected: 6,
      },
      {
        input: { nums: [1] },
        expected: 1,
      },
      {
        input: { nums: [5, 4, -1, 7, 8] },
        expected: 23,
      },
    ],
    hints: [
      'If current subarray sum becomes negative, is it ever beneficial to keep adding to it?',
      'At each index, you decide: start a new subarray from this element, or extend the existing subarray.',
    ],
  },
  {
    id: 'prob_valid_parentheses',
    title: 'Valid Parentheses',
    slug: 'valid-parentheses',
    difficulty: 'Easy',
    category: 'Stack',
    companies: ['Microsoft', 'Infosys', 'TCS', 'Paytm'],
    description:
      'Given a string `s` containing just the characters `(`, `)`, `{`, `}`, `[` and `]`, determine if the input string is valid.\n\nAn input string is valid if:\n1. Open brackets must be closed by the same type of brackets.\n2. Open brackets must be closed in the correct order.\n3. Every close bracket has a corresponding open bracket of the same type.',
    examples: [
      {
        input: 's = "()"',
        output: 'true',
      },
      {
        input: 's = "()[]{}"',
        output: 'true',
      },
      {
        input: 's = "(]"',
        output: 'false',
      },
    ],
    constraints: [
      '1 <= s.length <= 10^4',
      's consists of parentheses only `()[]{}`.',
    ],
    starterCode: {
      javascript: `function solution(data) {
  const { s } = data;
  const stack = [];
  const map = {
    ')': '(',
    '}': '{',
    ']': '['
  };
  for (const char of s) {
    if (map[char]) {
      if (stack.pop() !== map[char]) return false;
    } else {
      stack.push(char);
    }
  }
  return stack.length === 0;
}`,
      python: `def solution(data):
    s = data['s']
    stack = []
    pairs = {')': '(', '}': '{', ']': '['}
    for char in s:
        if char in pairs:
            if not stack or stack.pop() != pairs[char]:
                return False
        else:
            stack.append(char)
    return len(stack) == 0`,
    },
    testCases: [
      {
        input: { s: '()' },
        expected: true,
      },
      {
        input: { s: '()[]{}' },
        expected: true,
      },
      {
        input: { s: '(]' },
        expected: false,
      },
    ],
    hints: [
      'A stack data structure maintains Last-In-First-Out ordering, ideal for matching nested pairs.',
      'Push opening brackets onto stack, and pop to check against matching closing brackets.',
    ],
  },
  {
    id: 'prob_binary_search',
    title: 'Binary Search',
    slug: 'binary-search',
    difficulty: 'Easy',
    category: 'Binary Search',
    companies: ['Amazon', 'Google', 'TCS', 'Accenture'],
    description:
      'Given an array of integers `nums` which is sorted in ascending order, and an integer `target`, write a function to search `target` in `nums`. If `target` exists, then return its index. Otherwise, return `-1`.\n\nYou must write an algorithm with `O(log n)` runtime complexity.',
    examples: [
      {
        input: 'nums = [-1,0,3,5,9,12], target = 9',
        output: '4',
        explanation: '9 exists in nums and its index is 4',
      },
      {
        input: 'nums = [-1,0,3,5,9,12], target = 2',
        output: '-1',
      },
    ],
    constraints: [
      '1 <= nums.length <= 10^4',
      '-10^4 < nums[i], target < 10^4',
      'All the integers in nums are unique.',
      'nums is sorted in ascending order.',
    ],
    starterCode: {
      javascript: `function solution(data) {
  const { nums, target } = data;
  let left = 0;
  let right = nums.length - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}`,
      python: `def solution(data):
    nums = data['nums']
    target = data['target']
    left, right = 0, len(nums) - 1
    while left <= right:
        mid = (left + right) // 2
        if nums[mid] == target:
            return mid
        elif nums[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1`,
    },
    testCases: [
      {
        input: { nums: [-1, 0, 3, 5, 9, 12], target: 9 },
        expected: 4,
      },
      {
        input: { nums: [-1, 0, 3, 5, 9, 12], target: 2 },
        expected: -1,
      },
    ],
    hints: [
      'Because the array is already sorted, calculate the midpoint and divide the search space in half.',
      'Use left <= right in your while loop condition.',
    ],
  },
];

export const curatedInterviewQuestions = [
  {
    id: 'int_1',
    role: 'Python Developer',
    category: 'Technical' as const,
    difficulty: 'Medium' as const,
    question: 'Explain how Python manages memory internally, including reference counting and the cyclic garbage collector.',
    expectedKeypoints: [
      'Reference counting as primary mechanism',
      'Cyclic garbage collector (gc module, generations 0, 1, 2)',
      'PyObject structure and ob_refcnt',
      'Memory allocator: PyMalloc for small objects (<512 bytes)',
    ],
  },
  {
    id: 'int_2',
    role: 'Python Developer',
    category: 'Technical' as const,
    difficulty: 'Easy' as const,
    question: 'What is the difference between shallow copy and deep copy in Python? Provide an example.',
    expectedKeypoints: [
      'copy.copy() vs copy.deepcopy()',
      'Shallow copy creates new outer container but references child objects',
      'Deep copy recursively duplicates all nested objects',
      'Impact when modifying nested lists or dictionaries',
    ],
  },
  {
    id: 'int_3',
    role: 'Frontend Developer',
    category: 'Technical' as const,
    difficulty: 'Medium' as const,
    question: 'What is the Virtual DOM in React, how does the reconciliation algorithm work, and why are keys important in lists?',
    expectedKeypoints: [
      'In-memory representation of real DOM tree',
      'Diffing algorithm heuristics (O(N) instead of O(N^3))',
      'Keys uniquely identify elements across re-renders to prevent full re-mounts',
      'Batching DOM updates for optimal browser performance',
    ],
  },
  {
    id: 'int_4',
    role: 'Data Analyst',
    category: 'Technical' as const,
    difficulty: 'Medium' as const,
    question: 'How do you handle missing or corrupted data in a dataset before conducting statistical modeling?',
    expectedKeypoints: [
      'Identification: df.isnull().sum() or visualization',
      'Imputation techniques: Mean, median (for skewed data), mode, or KNN imputation',
      'Deletion: Listwise vs pairwise deletion and data loss trade-offs',
      'Domain verification: Checking if "missing" carries business meaning (e.g. churn)',
    ],
  },
  {
    id: 'int_5',
    role: 'Software Development Engineer (SDE / DSA)',
    category: 'Technical' as const,
    difficulty: 'Hard' as const,
    question: 'How would you design a rate limiter for an API endpoint handling millions of requests per day?',
    expectedKeypoints: [
      'Algorithms: Token Bucket, Leaky Bucket, Fixed Window, Sliding Window Log',
      'Storage: In-memory cache like Redis with TTL and atomic increments',
      'Distributed environment: Race conditions, Lua scripts, or Redis cluster',
      'Handling exceeded limits: HTTP 429 Too Many Requests with Retry-After header',
    ],
  },
  {
    id: 'int_hr_1',
    role: 'All Roles',
    category: 'HR / Behavioral' as const,
    difficulty: 'Easy' as const,
    question: 'Tell me about yourself, your technical projects, and why you are interested in joining our company.',
    expectedKeypoints: [
      'Present-Past-Future structure',
      'Brief academic background and key technologies',
      'Highlighting 1-2 impactful projects with metrics or outcomes',
      'Specific alignment with company mission, culture, or technology stack',
    ],
  },
  {
    id: 'int_hr_2',
    role: 'All Roles',
    category: 'HR / Behavioral' as const,
    difficulty: 'Medium' as const,
    question: 'Describe a situation where you had a disagreement with a teammate during a group project. How did you resolve it? (Use STAR method)',
    expectedKeypoints: [
      'Situation & Task: Clear project context and conflicting technical or organizational viewpoints',
      'Action: Respectful communication, evaluating objective pros/cons or testing both ideas',
      'Result: Successful project delivery, mutual learning, and positive team dynamics',
    ],
  },
  {
    id: 'int_hr_3',
    role: 'All Roles',
    category: 'HR / Behavioral' as const,
    difficulty: 'Medium' as const,
    question: 'Tell me about a time when a project or code failed to work as expected. How did you handle the failure and pressure?',
    expectedKeypoints: [
      'Humility in taking ownership of the setback',
      'Systematic debugging and root cause analysis',
      'Communication with mentors or teammates without panic',
      'Preventative measures implemented to avoid repeating the mistake',
    ],
  },
];

// 24 Tasks matching the 15-Day schedule in user request
export const default15DayChecklist: ChecklistTask[] = [
  // Phase 1: Project Setup (Day 1)
  {
    id: 'task_1',
    phaseId: 1,
    phaseName: '1. Project Setup',
    dayRange: 'Day 1',
    title: 'Create the project folder',
    description: 'Set up directory structure for PrepMate AI with React client and Express/FastAPI architecture.',
    completed: false,
    category: 'setup',
  },
  {
    id: 'task_2',
    phaseId: 1,
    phaseName: '1. Project Setup',
    dayRange: 'Day 1',
    title: 'Install and check Node.js, Python and MySQL',
    description: 'Verify runtime environments (Node LTS, Python 3, database connector tools).',
    completed: false,
    category: 'setup',
  },
  {
    id: 'task_3',
    phaseId: 1,
    phaseName: '1. Project Setup',
    dayRange: 'Day 1',
    title: 'Create the React frontend and FastAPI backend',
    description: 'Bootstrap React TypeScript application with Tailwind CSS and full-stack API server.',
    completed: false,
    category: 'setup',
  },
  {
    id: 'task_4',
    phaseId: 1,
    phaseName: '1. Project Setup',
    dayRange: 'Day 1',
    title: 'Run both applications locally',
    description: 'Verify development server runs on port 3000 with live reload and API endpoints responding.',
    completed: false,
    category: 'setup',
  },

  // Phase 2: Frontend Development (Days 2-4)
  {
    id: 'task_5',
    phaseId: 2,
    phaseName: '2. Frontend Development',
    dayRange: 'Days 2–4',
    title: 'Design login and registration pages',
    description: 'Allow students to input name, college, branch, graduation year, existing skills, and target role.',
    completed: false,
    category: 'frontend',
  },
  {
    id: 'task_6',
    phaseId: 2,
    phaseName: '2. Frontend Development',
    dayRange: 'Days 2–4',
    title: 'Build the student dashboard',
    description: 'Construct placement readiness score gauge, streak tracker, and quick navigation cards.',
    completed: false,
    category: 'frontend',
  },
  {
    id: 'task_7',
    phaseId: 2,
    phaseName: '2. Frontend Development',
    dayRange: 'Days 2–4',
    title: 'Create the skill assessment page',
    description: 'Build interactive quizzes for Python, Java, SQL, DSA, and Aptitude with topic breakdown.',
    completed: false,
    category: 'frontend',
  },
  {
    id: 'task_8',
    phaseId: 2,
    phaseName: '2. Frontend Development',
    dayRange: 'Days 2–4',
    title: 'Build the learning roadmap interface',
    description: 'Visual 4-week step-by-step roadmap with daily plans, checkable tasks, and resource cards.',
    completed: false,
    category: 'frontend',
  },

  // Phase 3: Backend Development (Days 5-7)
  {
    id: 'task_9',
    phaseId: 3,
    phaseName: '3. Backend Development',
    dayRange: 'Days 5–7',
    title: 'Create FastAPI / Express endpoints',
    description: 'Define routes for profile, assessment grading, roadmap generation, and mock interview evaluation.',
    completed: false,
    category: 'backend',
  },
  {
    id: 'task_10',
    phaseId: 3,
    phaseName: '3. Backend Development',
    dayRange: 'Days 5–7',
    title: 'Connect Python with MySQL / Storage',
    description: 'Configure persistence layer for student profiles, quiz scores, and preparation history.',
    completed: false,
    category: 'backend',
  },
  {
    id: 'task_11',
    phaseId: 3,
    phaseName: '3. Backend Development',
    dayRange: 'Days 5–7',
    title: 'Create student and assessment tables / schemas',
    description: 'Design schemas for students, quiz submissions, problem statuses, and evaluations.',
    completed: false,
    category: 'backend',
  },
  {
    id: 'task_12',
    phaseId: 3,
    phaseName: '3. Backend Development',
    dayRange: 'Days 5–7',
    title: 'Implement quiz scoring and skill analysis',
    description: 'Compute scores per topic, flag critical skill gaps, and benchmark against company role standards.',
    completed: false,
    category: 'backend',
  },

  // Phase 4: Connect Frontend and Backend (Days 8-9)
  {
    id: 'task_13',
    phaseId: 4,
    phaseName: '4. Connect Frontend and Backend',
    dayRange: 'Days 8–9',
    title: 'Connect React to API endpoints',
    description: 'Wire up fetch requests from React components to the backend endpoints with state handling.',
    completed: false,
    category: 'integration',
  },
  {
    id: 'task_14',
    phaseId: 4,
    phaseName: '4. Connect Frontend and Backend',
    dayRange: 'Days 8–9',
    title: 'Save quiz results to database / persistent storage',
    description: 'Ensure student performance history is saved and retrievable on subsequent sessions.',
    completed: false,
    category: 'integration',
  },
  {
    id: 'task_15',
    phaseId: 4,
    phaseName: '4. Connect Frontend and Backend',
    dayRange: 'Days 8–9',
    title: 'Display dynamic skill scores on dashboard',
    description: 'Render responsive radar and bar charts reflecting actual test performance and gap diagnostics.',
    completed: false,
    category: 'integration',
  },
  {
    id: 'task_16',
    phaseId: 4,
    phaseName: '4. Connect Frontend and Backend',
    dayRange: 'Days 8–9',
    title: 'Generate a rule-based learning roadmap',
    description: 'Build fallback recommendation engine linking target roles to specific weak topics.',
    completed: false,
    category: 'integration',
  },

  // Phase 5: AI Features (Days 10-12)
  {
    id: 'task_17',
    phaseId: 5,
    phaseName: '5. AI Features',
    dayRange: 'Days 10–12',
    title: 'Integrate Gemini AI API',
    description: 'Set up server-side Google GenAI SDK with gemini-3.8-flash for dynamic reasoning.',
    completed: false,
    category: 'ai',
  },
  {
    id: 'task_18',
    phaseId: 5,
    phaseName: '5. AI Features',
    dayRange: 'Days 10–12',
    title: 'Generate personalized study recommendations',
    description: 'Prompt Gemini to tailor custom weekly plans based on student branch, timeline, and quiz gaps.',
    completed: false,
    category: 'ai',
  },
  {
    id: 'task_19',
    phaseId: 5,
    phaseName: '5. AI Features',
    dayRange: 'Days 10–12',
    title: 'Create the text/voice mock interview feature',
    description: 'Simulate technical and HR interviews with speech-to-text recognition and text submission.',
    completed: false,
    category: 'ai',
  },
  {
    id: 'task_20',
    phaseId: 5,
    phaseName: '5. AI Features',
    dayRange: 'Days 10–12',
    title: 'Display AI feedback, scoring and model answers',
    description: 'Provide 0-100 score, technical accuracy breakdown, missing concepts, and ideal STAR answers.',
    completed: false,
    category: 'ai',
  },

  // Phase 6: Testing and Deployment (Days 13-15)
  {
    id: 'task_21',
    phaseId: 6,
    phaseName: '6. Testing and Deployment',
    dayRange: 'Days 13–15',
    title: 'Test the full student placement workflow',
    description: 'Perform end-to-end testing: Register -> Quiz -> Gap Analysis -> Roadmap -> Interview -> Coding.',
    completed: false,
    category: 'deployment',
  },
  {
    id: 'task_22',
    phaseId: 6,
    phaseName: '6. Testing and Deployment',
    dayRange: 'Days 13–15',
    title: 'Fix errors, polish responsiveness and UI',
    description: 'Enhance dark/light contrast, mobile responsiveness, smooth transitions, and empty states.',
    completed: false,
    category: 'deployment',
  },
  {
    id: 'task_23',
    phaseId: 6,
    phaseName: '6. Testing and Deployment',
    dayRange: 'Days 13–15',
    title: 'Upload the project to GitHub repository',
    description: 'Write comprehensive documentation, setup guide, architecture diagrams, and commit clean code.',
    completed: false,
    category: 'deployment',
  },
  {
    id: 'task_24',
    phaseId: 6,
    phaseName: '6. Testing and Deployment',
    dayRange: 'Days 13–15',
    title: 'Deploy frontend and backend',
    description: 'Deploy production build with environment secrets and verify live accessibility.',
    completed: false,
    category: 'deployment',
  },
];

export const initialRoadmap: LearningRoadmap = {
  summary:
    'Tailored 4-week placement preparation plan for Python Developer role. Focused on bridging Data Structures & Algorithms and SQL gaps while cementing backend API architecture.',
  priorityFocus: [
    'Data Structures (Hash Maps, Trees, Two Pointers)',
    'Advanced SQL (Window Functions & Joins)',
    'FastAPI / Django REST Architecture',
    'Mock Interviews & Behavioral STAR method',
  ],
  weeklyPhases: [
    {
      weekNumber: 1,
      title: 'Week 1: Core Fundamentals & Algorithmic Foundations',
      goal: 'Master Big-O time/space complexity, arrays, strings, hash maps, and Pythonic idioms.',
      dailyPlan: [
        {
          id: 'w1_d1',
          day: 'Day 1-2',
          topic: 'Time & Space Complexity + Array Two Pointers',
          tasks: [
            'Revise Big-O notation and space trade-offs',
            'Master Two-pointer technique and sliding window',
            'Solve 4 LeetCode Easy/Medium problems (Two Sum, Valid Palindrome)',
          ],
          hours: 3,
          resourceType: 'Video & LeetCode',
          practiceQuestion: 'Two Sum and 3Sum',
          completed: false,
        },
        {
          id: 'w1_d3',
          day: 'Day 3-4',
          topic: 'Hash Maps, Sets & Frequency Counting',
          tasks: [
            'Learn internal collision resolution (open addressing in Python dict)',
            'Solve frequency counting problems (Valid Anagram, Group Anagrams)',
            'Review Python collections (Counter, defaultdict)',
          ],
          hours: 3.5,
          resourceType: 'Interactive Coding',
          practiceQuestion: 'Group Anagrams & Top K Frequent Elements',
          completed: false,
        },
        {
          id: 'w1_d5',
          day: 'Day 5-7',
          topic: 'Linked Lists & Stack / Queue Fundamentals',
          tasks: [
            'Singly vs Doubly Linked Lists implementation',
            'Fast and slow pointer (Floyd cycle detection)',
            'Stack applications (Valid Parentheses, Min Stack)',
          ],
          hours: 4,
          resourceType: 'Visualizer & Editor',
          practiceQuestion: 'Reverse Linked List & Valid Parentheses',
          completed: false,
        },
      ],
    },
    {
      weekNumber: 2,
      title: 'Week 2: Advanced DSA & Relational Databases (SQL)',
      goal: 'Conquer Binary Search, Trees, Recursion, and Campus Placement SQL queries.',
      dailyPlan: [
        {
          id: 'w2_d1',
          day: 'Day 8-10',
          topic: 'Binary Search & Binary Trees',
          tasks: [
            'Binary search on sorted arrays and answer spaces',
            'Tree traversals (Inorder, Preorder, Postorder, Level order)',
            'Maximum depth and Lowest Common Ancestor',
          ],
          hours: 4,
          resourceType: 'DSA Practice',
          practiceQuestion: 'Validate Binary Search Tree & LCA',
          completed: false,
        },
        {
          id: 'w2_d4',
          day: 'Day 11-14',
          topic: 'SQL Mastery for Technical Rounds',
          tasks: [
            'INNER, LEFT, RIGHT, FULL OUTER joins in depth',
            'GROUP BY, HAVING, subqueries, and CTEs (WITH clause)',
            'Window functions: ROW_NUMBER(), RANK(), DENSE_RANK()',
            'ACID properties, indexing strategies (B-Tree vs Hash)',
          ],
          hours: 3.5,
          resourceType: 'SQL Query Sandbox',
          practiceQuestion: 'Find 2nd Highest Salary & Top 3 Dept Salaries',
          completed: false,
        },
      ],
    },
    {
      weekNumber: 3,
      title: 'Week 3: Role Specialization & Placement Capstone Project',
      goal: 'Build an interview-ready full-stack or backend portfolio project with documentation.',
      dailyPlan: [
        {
          id: 'w3_d1',
          day: 'Day 15-18',
          topic: 'Backend Architecture & Clean APIs',
          tasks: [
            'Design RESTful endpoints with status codes & validation',
            'Implement JWT Authentication & password hashing (bcrypt)',
            'Connect ORM (SQLAlchemy or Drizzle/Prisma) with migrations',
          ],
          hours: 4,
          resourceType: 'Project Sprint',
          practiceQuestion: 'Build a secure auth endpoint with refresh tokens',
          completed: false,
        },
        {
          id: 'w3_d5',
          day: 'Day 19-21',
          topic: 'Deployment, Testing & Architecture Diagram',
          tasks: [
            'Deploy API to cloud (Render / Cloud Run / Vercel)',
            'Write Unit tests using pytest / jest',
            'Create architecture diagram and GitHub README with live demo',
          ],
          hours: 4,
          resourceType: 'GitHub & Cloud',
          practiceQuestion: 'Explain system architecture and design decisions',
          completed: false,
        },
      ],
    },
    {
      weekNumber: 4,
      title: 'Week 4: AI Mock Interviews, Aptitude & HR Preparation',
      goal: 'Simulate high-stakes technical screening, quantitative aptitude, and HR behavioral rounds.',
      dailyPlan: [
        {
          id: 'w4_d1',
          day: 'Day 22-25',
          topic: 'Timed Mock Tests & Aptitude Sprint',
          tasks: [
            'Take 3 full-length placement mock tests on PrepMate AI',
            'Aptitude: Profit & Loss, Speed & Distance, Probability, Syllogisms',
            'Core CS review: Operating Systems (Process vs Thread, Deadlocks) and Networking',
          ],
          hours: 3.5,
          resourceType: 'PrepMate Quizzes',
          practiceQuestion: 'Solve 20 aptitude questions in 25 minutes',
          completed: false,
        },
        {
          id: 'w4_d5',
          day: 'Day 26-28',
          topic: 'HR Behavioral Rounds (STAR Technique)',
          tasks: [
            'Practice "Tell me about yourself" and project elevator pitch',
            'Draft 3 STAR stories: Challenge, Disagreement, Failure overcome',
            'Complete 5 AI Mock Interviews on PrepMate AI with score > 85',
          ],
          hours: 3,
          resourceType: 'AI Mock Interview',
          practiceQuestion: 'Answer behavioral prompt with recorded voice',
          completed: false,
        },
      ],
    },
  ],
  recommendedProjects: [
    {
      title: 'PrepMate AI - Placement Preparation System',
      description:
        'A full-stack placement portal with dynamic quiz scoring, AI recommendation engine, real-time code editor, and speech-enabled mock interviews.',
      techStack: ['React', 'TypeScript', 'FastAPI / Node', 'MySQL / SQLite', 'Gemini AI'],
    },
    {
      title: 'High-Performance API Rate Limiter & Cache',
      description:
        'A distributed rate limiter implementing sliding-window logs and Redis caching to safeguard microservices against traffic spikes.',
      techStack: ['Python', 'FastAPI', 'Redis', 'Docker'],
    },
  ],
  highYieldInterviewQuestions: [
    'How does Python memory management work, and what is the role of the GIL?',
    'Explain the differences between B-Tree indexes and Hash indexes in relational databases.',
    'Walk through the steps of resolving hash collisions in a Hash Table.',
    'Describe the STAR method and share an experience where you had to adapt under tight deadlines.',
  ],
  source: 'rule-based',
};
