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
      practiceQuestion: `Hands-on programming practice on ${d.topics[0]}, ${d.topics[1]}, and ${d.topics[2]}`,
      completed: false,
      topics,
      tasks: [d.topics[0], d.topics[1], d.topics[2]],
    };
  });
}

// ============================================================================
// C++: 30 Days (Focus especially on DSA + OOP)
// ============================================================================
export const CPP_30_DAYS: Array<{
  day: number;
  title: string;
  topics: [string, string, string];
  descriptions: [string, string, string];
}> = [
  {
    day: 1,
    title: 'Introduction, Syntax & Compilation',
    topics: ['Introduction', 'syntax', 'compilation'],
    descriptions: [
      'Evolution of C++, Bjarne Stroustrup design goals, and high-performance systems programming paradigm.',
      'Core syntax, main() entry point, header includes (#include <iostream>), and using namespace std.',
      'Compilation toolchain: preprocessing, compilation, assembly, and linking using g++ / clang++ (-std=c++17 -Wall).',
    ],
  },
  {
    day: 2,
    title: 'Variables, Data Types & Constants',
    topics: ['Variables', 'data types', 'constants'],
    descriptions: [
      'Variable declaration, memory allocation, identifiers, and scope rules.',
      'Primitive data types: int, float, double, char, bool, void, and signed/unsigned type modifiers.',
      'Constants using const keyword, compile-time evaluation with constexpr, and literal types.',
    ],
  },
  {
    day: 3,
    title: 'Operators, Type Casting & I/O',
    topics: ['Operators', 'type casting', 'I/O'],
    descriptions: [
      'Arithmetic, relational, logical, assignment, and bitwise operators with operator precedence.',
      'Implicit type coercion and explicit type casting (static_cast, dynamic_cast, const_cast, reinterpret_cast).',
      'Console I/O with std::cin, std::cout, std::cerr, and stream format manipulators in <iomanip>.',
    ],
  },
  {
    day: 4,
    title: 'Conditions, Switch & Loops',
    topics: ['Conditions', 'switch', 'loops'],
    descriptions: [
      'Control flow decision making with if, else, else if, nested conditionals, and ternary operator.',
      'Multi-way branching with switch-case statements, break, default, and fallthrough attributes.',
      'Loop constructs: for loops, while loops, do-while loops, and C++11 range-based for loops.',
    ],
  },
  {
    day: 5,
    title: 'Arrays, Strings & Multidimensional Arrays',
    topics: ['Arrays', 'strings', 'multidimensional arrays'],
    descriptions: [
      '1D arrays in C++, memory indexing, array decay, and fixed-size std::array container.',
      'C-style null-terminated strings vs std::string, string methods (length, substr, find, append).',
      '2D and multi-dimensional matrices, row-major memory storage, and matrix transformations.',
    ],
  },
  {
    day: 6,
    title: 'Functions, Parameters & Recursion',
    topics: ['Functions', 'parameters', 'recursion'],
    descriptions: [
      'Function prototypes, definitions, default arguments, and return value mechanics.',
      'Parameter passing semantics: pass by value, pass by reference (&), and pass by const reference (const &).',
      'Recursion fundamentals: base conditions, call stack memory, recursion trees, and recursive problem decomposition.',
    ],
  },
  {
    day: 7,
    title: 'Pointers, References & Dynamic Memory',
    topics: ['Pointers', 'references', 'dynamic memory'],
    descriptions: [
      'Memory addresses, pointer declaration, address-of operator (&), dereferencing (*), and pointer arithmetic.',
      'References as lvalue aliases, reference vs pointer guarantees, and const reference bindings.',
      'Heap memory allocation with new and new[], manual reclamation with delete and delete[], and memory leak hazards.',
    ],
  },
  {
    day: 8,
    title: 'Classes, Objects & Constructors',
    topics: ['Classes', 'objects', 'constructors'],
    descriptions: [
      'Object-Oriented Programming principles: blueprints, member attributes, and member functions.',
      'Instantiating objects on stack and heap, object lifecycles, and member initialization.',
      'Constructors: default, parameterized, and copy constructors with constructor initialization lists.',
    ],
  },
  {
    day: 9,
    title: 'Destructors, this Pointer & Static Members',
    topics: ['Destructors', 'this', 'static members'],
    descriptions: [
      'Destructor syntax (~ClassName), cleanup responsibility, RAII idiom, and automatic resource release.',
      'The implicit this pointer, chaining member functions, and disambiguating instance members.',
      'Class-level static variables and static member functions shared across all object instances.',
    ],
  },
  {
    day: 10,
    title: 'Encapsulation, Access Modifiers & Friend Functions',
    topics: ['Encapsulation', 'access modifiers', 'friend functions'],
    descriptions: [
      'Encapsulation and data hiding, preventing direct manipulation of internal class state.',
      'Access modifiers: public, private, and protected visibility levels in C++.',
      'friend functions and friend classes for granting controlled external access to private data.',
    ],
  },
  {
    day: 11,
    title: 'Inheritance, Types & Super Concepts',
    topics: ['Inheritance', 'types', 'super equivalent concepts'],
    descriptions: [
      'Deriving child classes from base classes using public, protected, and private inheritance modes.',
      'Forms of inheritance: single, multiple, multilevel, hierarchical, and hybrid with virtual base classes.',
      'Base class constructor execution ordering and accessing parent scope methods (Base::method).',
    ],
  },
  {
    day: 12,
    title: 'Polymorphism, Overriding & Virtual Functions',
    topics: ['Polymorphism', 'overriding', 'virtual functions'],
    descriptions: [
      'Compile-time polymorphism (function overloading) vs run-time polymorphism (dynamic binding).',
      'Overriding base member functions in derived classes using the override specifier keyword.',
      'The virtual keyword, vtable (virtual method table), and vptr runtime resolution mechanism.',
    ],
  },
  {
    day: 13,
    title: 'Abstract Classes, Interfaces & Pure Virtual Functions',
    topics: ['Abstract classes', 'interfaces', 'pure virtual functions'],
    descriptions: [
      'Defining pure virtual functions (= 0) and declaring abstract base classes that enforce derived contracts.',
      'Constructing pure interface specifications in C++ for flexible decoupled software architecture.',
      'Virtual destructors in base classes to prevent undefined behavior during polymorphic deletion.',
    ],
  },
  {
    day: 14,
    title: 'Operator Overloading & Copy Semantics',
    topics: ['Operator overloading', 'copy constructors', 'shallow vs deep copy'],
    descriptions: [
      'Overloading operators (+, -, ==, <<, >>, []) for user-defined classes and custom arithmetic behavior.',
      'Copy constructor implementation and copy assignment operator (operator=) with self-assignment checks.',
      'Shallow copying pointer perils vs deep copying for safe memory resource management (Rule of Three/Five).',
    ],
  },
  {
    day: 15,
    title: 'Templates & Generic Programming',
    topics: ['Templates', 'function templates', 'class templates'],
    descriptions: [
      'Generic programming paradigm, compile-time monomorphization, and code reuse.',
      'Function templates (template <typename T>), type inference, and template argument deduction.',
      'Class templates (template <typename T> class Vector), template specialization, and non-type parameters.',
    ],
  },
  {
    day: 16,
    title: 'STL Overview: Vector & List',
    topics: ['STL overview', 'vector', 'list'],
    descriptions: [
      'Standard Template Library components: Containers, Iterators, Algorithms, and Function Objects.',
      'std::vector dynamic array: continuous memory, amortized O(1) push_back, size, capacity, and reserve.',
      'std::list (doubly linked list) and std::forward_list (singly linked list), insertion/deletion tradeoffs.',
    ],
  },
  {
    day: 17,
    title: 'STL Adaptors: Stack, Queue & Priority Queue',
    topics: ['STL stack', 'queue', 'priority queue'],
    descriptions: [
      'std::stack LIFO container adaptor (push, pop, top, empty) for backtracking and expression parsing.',
      'std::queue FIFO container adaptor (push, pop, front, back) for BFS and job scheduling.',
      'std::priority_queue max-heap and min-heap implementations using std::greater for priority dispatching.',
    ],
  },
  {
    day: 18,
    title: 'STL Associative Containers: Set, Map & Unordered Map',
    topics: ['STL set', 'map', 'unordered map'],
    descriptions: [
      'std::set and std::multiset: ordered self-balancing Red-Black trees with O(log N) operations.',
      'std::map: sorted key-value pairs with logarithmic searches, insertions, and deletions.',
      'std::unordered_map and std::unordered_set: hash tables offering average O(1) performance.',
    ],
  },
  {
    day: 19,
    title: 'Iterators, Algorithms & Sorting/Searching',
    topics: ['Iterators', 'algorithms', 'sort & search'],
    descriptions: [
      'Iterators: begin, end, forward, bidirectional, and random-access iterators for container traversal.',
      'Standard algorithms in <algorithm>: std::find, std::count, std::transform, and std::accumulate.',
      'Sorting and searching: std::sort (Introsort O(N log N)), std::binary_search, std::lower_bound, and upper_bound.',
    ],
  },
  {
    day: 20,
    title: 'Exception Handling: try, catch & throw',
    topics: ['Exception handling', 'try', 'catch & throw'],
    descriptions: [
      'Structured exception handling to separate error recovery from normal execution flow.',
      'Guarding risky operations with try blocks, capturing exceptions in catch blocks, and catch-all handlers.',
      'Throwing exceptions with throw, standard exception hierarchy (<stdexcept>), and noexcept specifier.',
    ],
  },
  {
    day: 21,
    title: 'File Handling & Streams: fstream',
    topics: ['File handling', 'fstream', 'reading & writing files'],
    descriptions: [
      'Stream-based file I/O using <fstream> classes: ifstream, ofstream, and fstream.',
      'Opening modes (ios::in, ios::out, ios::app, ios::binary), file stream states (eof, fail, bad), and close().',
      'Reading formatted and unformatted lines with std::getline(), writing files, and binary record serialization.',
    ],
  },
  {
    day: 22,
    title: 'Linked Lists (DSA Implementation)',
    topics: ['Linked lists implementation', 'operations', 'reversal'],
    descriptions: [
      'Implementing singly and doubly linked list nodes (struct Node { int val; Node* next; }) in C++.',
      'Fundamental operations: insertion at head/tail/k-th position, deletion, traversal, and edge handling.',
      'Reversing a linked list iteratively & recursively, detecting cycles with Floyd’s cycle finding algorithm.',
    ],
  },
  {
    day: 23,
    title: 'Stacks & Queues (DSA Implementation)',
    topics: ['Stack & queue using arrays/linked lists', 'stack operations', 'queue operations'],
    descriptions: [
      'Implementing stack data structures using fixed-size arrays and dynamic linked lists.',
      'Implementing circular queues and linked list queues from scratch with boundary condition checks.',
      'Solving classic interview problems: valid parentheses, next greater element, and sliding window maximum.',
    ],
  },
  {
    day: 24,
    title: 'Trees & Tree Traversals',
    topics: ['Trees', 'binary trees', 'tree traversals'],
    descriptions: [
      'Tree definitions, terminology (root, leaf, height, depth, subtree), and binary tree properties.',
      'Building binary tree node structures and recursive tree construction.',
      'Tree traversals: Inorder, Preorder, Postorder (DFS) and Level-Order Traversal (BFS) using queues.',
    ],
  },
  {
    day: 25,
    title: 'Binary Search Trees (BST)',
    topics: ['Binary search trees', 'insertion', 'deletion'],
    descriptions: [
      'Binary Search Tree ordering property (left < root < right) and O(height) search efficiency.',
      'Inserting new keys into a BST while preserving binary search invariants.',
      'Deleting BST nodes across three cases: leaf node, one child, and two children (inorder successor replacement).',
    ],
  },
  {
    day: 26,
    title: 'Graphs, BFS & DFS',
    topics: ['Graphs', 'representations', 'BFS & DFS'],
    descriptions: [
      'Graph theory: vertices, edges, directed vs undirected graphs, weighted graphs, and DAGs.',
      'Graph representations: Adjacency Matrix vs Adjacency List using std::vector<std::vector<int>>.',
      'Graph traversals: Breadth-First Search (BFS) for shortest paths and Depth-First Search (DFS) for cycle detection.',
    ],
  },
  {
    day: 27,
    title: 'Searching & Sorting Algorithms',
    topics: ['Searching & sorting', 'binary search', 'quicksort'],
    descriptions: [
      'Linear search vs binary search on sorted sequences, search space reduction, and boundary conditions.',
      'Merge Sort: divide-and-conquer strategy, recursive partitioning, and merging sorted subarrays (O(N log N)).',
      'Quick Sort: pivot selection strategies, Lomuto vs Hoare partitioning, and in-place sorting optimizations.',
    ],
  },
  {
    day: 28,
    title: 'Recursion & Backtracking',
    topics: ['Recursion & backtracking', 'subset sum', 'N-queens'],
    descriptions: [
      'Backtracking decision trees: choose, explore, and unchoose pattern for combinatorial search spaces.',
      'Generating subsets, permutations, combinations, and subset sum problem.',
      'Classic constraint satisfaction challenges: N-Queens problem and Sudoku solver.',
    ],
  },
  {
    day: 29,
    title: 'Dynamic Programming Fundamentals',
    topics: ['Dynamic programming introduction', 'memoization', 'tabulation'],
    descriptions: [
      'Identifying optimal substructure and overlapping subproblems in computational problems.',
      'Top-down dynamic programming with recursion and memoization tables to eliminate redundant work.',
      'Bottom-up iterative tabulation, state transition formulations, and solving the 0/1 Knapsack problem.',
    ],
  },
  {
    day: 30,
    title: 'Modern C++ & Placement Mastery',
    topics: ['Modern C++ features', 'lambdas & smart pointers', 'DSA problem solving & best practices'],
    descriptions: [
      'Modern C++ essentials: auto type deduction, lambda expressions, smart pointers (unique_ptr, shared_ptr), and RAII.',
      'End-to-end DSA problem-solving strategy: time and space complexity tradeoffs and bottleneck optimization.',
      'Competitive programming fast I/O tricks, clean modular architecture, and technical interview whiteboard defense.',
    ],
  },
];

// ============================================================================
// C: 30 Days (Exact User Requested Progression)
// ============================================================================
export const C_30_DAYS: Array<{
  day: number;
  title: string;
  topics: [string, string, string];
  descriptions: [string, string, string];
}> = [
  {
    day: 1,
    title: 'Introduction, Syntax & Compilation',
    topics: ['Introduction', 'syntax', 'compilation'],
    descriptions: [
      'Origins of C by Dennis Ritchie at Bell Labs, procedural programming, and low-level system efficiency.',
      'Basic C program structure, main function entry point, statements, and header inclusions (#include <stdio.h>).',
      'Compilation phases: Preprocessing, Compiling to assembly, Assembling, and Linking using GCC (-Wall, -O2).',
    ],
  },
  {
    day: 2,
    title: 'Variables, Data Types & Constants',
    topics: ['Variables', 'data types', 'constants'],
    descriptions: [
      'Declaring, naming, and initializing variables in C, variable memory allocation, and identifier rules.',
      'Fundamental types: signed/unsigned int, short, long, float, double, and char memory footprints.',
      'Defining immutable constants using const qualifier and compile-time constants using #define macros.',
    ],
  },
  {
    day: 3,
    title: 'Operators, Expressions & Type Casting',
    topics: ['Operators', 'expressions', 'type casting'],
    descriptions: [
      'Arithmetic (+, -, *, /, %), relational, and logical operators with precedence and associativity.',
      'Constructing complex expressions and compound assignment operators (+=, -=, *=, %=).',
      'Implicit type promotion in arithmetic evaluations and explicit type casting using (type) cast syntax.',
    ],
  },
  {
    day: 4,
    title: 'Input/Output, Format Specifiers & Escape Sequences',
    topics: ['Input/output', 'format specifiers', 'escape sequences'],
    descriptions: [
      'Standard console I/O using <stdio.h>: formatted output with printf() and user input with scanf().',
      'Format specifiers: %d, %i, %f, %lf, %c, %s, %p, %u, and field width/precision modifiers.',
      'Escape sequences for formatted text: newline (\\n), tab (\\t), backslash (\\\\), and null character (\\0).',
    ],
  },
  {
    day: 5,
    title: 'Conditionals: if, else & Nested Conditions',
    topics: ['if', 'else', 'nested conditions'],
    descriptions: [
      'Boolean evaluation in C where 0 evaluates to false and non-zero evaluates to true.',
      'Branching control flow with if, else, and multi-condition else if ladders.',
      'Constructing nested if-else statements and concise conditional ternary operators (condition ? a : b).',
    ],
  },
  {
    day: 6,
    title: 'Branching: switch, break & continue',
    topics: ['switch', 'break', 'continue'],
    descriptions: [
      'Multi-way branching on integer or character expressions using switch-case syntax.',
      'Terminating switch statements and breaking out of loop iterations immediately with break.',
      'Skipping remaining loop body and advancing to the next iteration step with continue.',
    ],
  },
  {
    day: 7,
    title: 'Loops: for, while & do-while',
    topics: ['for', 'while', 'do-while'],
    descriptions: [
      'Standard three-expression for loop: initialization, test condition, and increment/decrement update.',
      'Entry-controlled while loop for iteration based on dynamic runtime conditions.',
      'Exit-controlled do-while loop guaranteeing at least one execution prior to condition verification.',
    ],
  },
  {
    day: 8,
    title: 'Nested Loops, Patterns & Loop Control',
    topics: ['Nested loops', 'patterns', 'loop control'],
    descriptions: [
      'Placing loops within loops for multidimensional algorithms, grid iteration, and coordinate mapping.',
      'Constructing classic pyramid, inverted triangle, Floyd’s triangle, and number pattern programs.',
      'Managing loop efficiency, infinite loop hazards, loop invariants, and sentinel-controlled iteration.',
    ],
  },
  {
    day: 9,
    title: 'Arrays: 1D Arrays & 2D Arrays',
    topics: ['Arrays', '1D arrays', '2D arrays'],
    descriptions: [
      'Sequential collections of homogeneous elements allocated in contiguous memory with 0-based indexing.',
      '1D arrays: declaration, static initialization, memory allocation, and array traversal.',
      '2D arrays (matrices): row-major memory layout, matrix addition, multiplication, and transposition.',
    ],
  },
  {
    day: 10,
    title: 'Strings, String Functions & Character Arrays',
    topics: ['Strings', 'string functions', 'character arrays'],
    descriptions: [
      'Character arrays terminated by the null character (\'\\0\') representing text strings in C.',
      'Standard string manipulation functions in <string.h>: strlen, strcpy, strncpy, strcat, and strcmp.',
      'Safe string input using fgets() vs buffer-overflow hazards with gets(), and character checks via <ctype.h>.',
    ],
  },
  {
    day: 11,
    title: 'Functions, Parameters & Return Values',
    topics: ['Functions', 'parameters', 'return values'],
    descriptions: [
      'Modular programming: decomposing programs into reusable functions, function prototypes, and definitions.',
      'Formal parameters vs actual arguments, pass by value semantics in C, and parameter type checking.',
      'Returning values from functions, void return functions, and function call execution flow.',
    ],
  },
  {
    day: 12,
    title: 'Recursion, Scope & Storage Classes',
    topics: ['Recursion', 'scope', 'storage classes'],
    descriptions: [
      'Self-referential functions, base case formulation, call stack activation records, and stack overflow prevention.',
      'Variable visibility and lifetimes: block scope local variables vs file scope global variables.',
      'Storage classes: auto, register, static (persistence across function calls), and extern (multi-file linkage).',
    ],
  },
  {
    day: 13,
    title: 'Pointers, Pointer Arithmetic & Pointer Types',
    topics: ['Pointers', 'pointer arithmetic', 'pointer types'],
    descriptions: [
      'Variables storing memory addresses, address-of operator (&), and dereference operator (*).',
      'Pointer arithmetic: incrementing, decrementing, pointer subtraction, and scaling by sizeof(T).',
      'Pointer types: void pointers (generic pointers), NULL pointers, wild pointers, and dangling pointers.',
    ],
  },
  {
    day: 14,
    title: 'Pointers & Arrays, Strings, and Pointer Functions',
    topics: ['Pointers and arrays', 'pointers and strings', 'pointer functions'],
    descriptions: [
      'Equivalence of array identifiers and constant pointers to first element (arr == &arr[0], *(arr + i) == arr[i]).',
      'Navigating and manipulating strings via character pointers (char *ptr) and string literal immutability.',
      'Pointers to functions (callback functions), passing function addresses as arguments, and function pointer syntax.',
    ],
  },
  {
    day: 15,
    title: 'Structures, Members & Nested Structures',
    topics: ['Structures', 'structure members', 'nested structures'],
    descriptions: [
      'User-defined composite types grouping heterogeneous member variables using the struct keyword.',
      'Accessing members via dot operator (.), structure padding, memory alignment, and sizeof(struct).',
      'Nesting structures within structures, arrays of structures, and pointer to structure using arrow operator (->).',
    ],
  },
  {
    day: 16,
    title: 'Unions, Enums & Typedef',
    topics: ['Unions', 'enums', 'typedef'],
    descriptions: [
      'union concept: members sharing the exact same memory location (sized to largest member) for efficiency.',
      'Enumerations (enum) defining sets of named integer constants to improve code readability.',
      'Creating clear type aliases using typedef to simplify complex pointers and struct signatures.',
    ],
  },
  {
    day: 17,
    title: 'Dynamic Memory Allocation: malloc() & calloc()',
    topics: ['Dynamic memory', 'malloc()', 'calloc()'],
    descriptions: [
      'Heap memory allocation at runtime from the system memory pool using <stdlib.h>.',
      'malloc(size_t size): Allocates uninitialized memory block of requested bytes and returns void*.',
      'calloc(num, size): Allocates contiguous memory initialized to zero, ideal for dynamic arrays.',
    ],
  },
  {
    day: 18,
    title: 'Dynamic Memory: realloc(), free() & Management',
    topics: ['realloc()', 'free()', 'memory management'],
    descriptions: [
      'Resizing previously allocated heap memory blocks dynamically using realloc().',
      'Releasing heap memory back to the operating system using free() to prevent memory leaks.',
      'Memory management best practices: setting freed pointers to NULL, avoiding double-free bugs, and Valgrind checks.',
    ],
  },
  {
    day: 19,
    title: 'File Handling: Reading & Writing Files',
    topics: ['File handling', 'reading files', 'writing files'],
    descriptions: [
      'Persistent file storage using FILE pointers, fopen() file access modes ("r", "w", "a", "rb", "wb"), and fclose().',
      'Reading character-by-character with fgetc(), line-by-line with fgets(), and formatted reads with fscanf().',
      'Writing with fputc(), fputs(), fprintf(), along with binary stream I/O using fread() and fwrite().',
    ],
  },
  {
    day: 20,
    title: 'Preprocessor Directives, Macros & Header Files',
    topics: ['Preprocessor', 'macros', 'header files'],
    descriptions: [
      'Preprocessor commands running prior to compilation: #include, #define, #undef, and conditional compilation.',
      'Parameterized macros, token concatenation (##), stringification (#), and inline expansion caveats.',
      'Creating modular header files (.h), separating prototypes from implementation (.c), and header guards.',
    ],
  },
  {
    day: 21,
    title: 'Data Structures: Linked Lists',
    topics: ['Linked lists', 'nodes', 'traversal'],
    descriptions: [
      'Dynamic data structure with self-referential structures (struct Node { int data; struct Node* next; }).',
      'Allocating nodes on the heap, linking pointers, and inserting at head, tail, or specific position.',
      'Traversing linked lists, printing elements, counting nodes, and searching for target values.',
    ],
  },
  {
    day: 22,
    title: 'Data Structures: Stack & Queue Implementation',
    topics: ['Stack', 'queue', 'implementation'],
    descriptions: [
      'Stack (LIFO) implementation in C using fixed-size arrays and dynamic linked lists (push, pop, peek).',
      'Queue (FIFO) implementation in C using arrays (circular queue) and linked lists (enqueue, dequeue).',
      'Applications: expression evaluation, infix-to-postfix conversion, balancing parentheses, and buffer queues.',
    ],
  },
  {
    day: 23,
    title: 'Searching Algorithms: Linear & Binary Search',
    topics: ['Searching', 'linear search', 'binary search'],
    descriptions: [
      'Sequential scanning through unsorted collections with O(N) time complexity and early termination.',
      'Binary search on sorted arrays: divide-and-conquer strategy, mid calculation, and O(log N) efficiency.',
      'Iterative vs recursive binary search implementations and handling edge cases with duplicate elements.',
    ],
  },
  {
    day: 24,
    title: 'Sorting Algorithms: Bubble & Selection Sort',
    topics: ['Sorting', 'bubble sort', 'selection sort'],
    descriptions: [
      'Sorting concept, stability, in-place sorting properties, and algorithmic comparisons.',
      'Bubble sort: Repeatedly swapping adjacent out-of-order elements with optimized early exit flag (O(N^2)).',
      'Selection sort: Finding the minimum element from the unsorted subarray and placing it at the front (O(N^2)).',
    ],
  },
  {
    day: 25,
    title: 'Advanced Sorting: Insertion, Merge & Quick Sort',
    topics: ['Insertion sort', 'merge sort', 'quick sort'],
    descriptions: [
      'Insertion sort: Building sorted array one element at a time, efficient for small or nearly sorted data.',
      'Merge sort: Recursive divide-and-conquer algorithm with guaranteed O(N log N) time complexity.',
      'Quick sort: Partitioning around a pivot element, average O(N log N) performance, and in-place sorting.',
    ],
  },
  {
    day: 26,
    title: 'Complexity Analysis: Time, Space & Big-O',
    topics: ['Time complexity', 'space complexity', 'Big-O'],
    descriptions: [
      'Asymptotic analysis of algorithms: Big-O (upper bound), Big-Omega (lower bound), and Big-Theta (tight bound).',
      'Analyzing time complexities: O(1), O(log N), O(N), O(N log N), O(N^2), and exponential runtimes.',
      'Space complexity: auxiliary memory usage, recursion call stack overhead, and optimizing space-time tradeoffs.',
    ],
  },
  {
    day: 27,
    title: 'Bitwise Operators & Bit Manipulation',
    topics: ['Bitwise operators', 'bit manipulation', 'binary numbers'],
    descriptions: [
      'Bitwise AND (&), OR (|), XOR (^), NOT (~), and bit shift operators (<<, >>).',
      'Bit manipulation tricks: checking even/odd, setting/clearing/toggling bits, and checking powers of two.',
      'Binary representations, two’s complement representation of negative numbers, and counting set bits.',
    ],
  },
  {
    day: 28,
    title: 'Command-Line Arguments & Error Handling',
    topics: ['Command-line arguments', 'debugging', 'error handling'],
    descriptions: [
      'Handling CLI parameters via int main(int argc, char *argv[]) and argument parsing.',
      'Debugging C code using GDB (breakpoints, stepping, backtraces) and compiler sanitizers (-fsanitize=address).',
      'Error handling with errno, perror(), strerror(), and writing defensive C programs with assert().',
    ],
  },
  {
    day: 29,
    title: 'Modular Programming & Best Practices',
    topics: ['Modular programming', 'code organization', 'best practices'],
    descriptions: [
      'Architecting multi-file C projects: separating interfaces (.h), implementations (.c), and Makefile automation.',
      'Memory safety best practices, bounds checking, avoiding buffer overflows, and defensive coding guidelines.',
      'Writing clean, self-documenting code, consistent naming conventions, and code formatting standards.',
    ],
  },
  {
    day: 30,
    title: 'DSA Implementation & Placement Mastery',
    topics: ['DSA implementation', 'problem solving', 'real-world C programs'],
    descriptions: [
      'Integrating fundamental data structures and algorithms into complete end-to-end applications.',
      'Solving classic technical interview programming challenges (reversing linked lists, palindromes, matrix rotations).',
      'Building a capstone real-world C systems project (e.g., student management system, shell emulator, or cache simulator).',
    ],
  },
];

// Factory functions
export function getCpp30Days(): RoadmapTask[] {
  return createStructured30Days('cpp', 'C++ Compiler & STL Playground', CPP_30_DAYS);
}

export function getC30Days(): RoadmapTask[] {
  return createStructured30Days('c', 'C Terminal & GCC Pipeline', C_30_DAYS);
}
