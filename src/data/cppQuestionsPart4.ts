import { CppInterviewQuestion } from './cppInterviewQuestions';

export const CPP_QUESTIONS_PART_4: CppInterviewQuestion[] = [
  // ==========================================
  // ROUND 7: 🔥 Important Advanced Concepts ⭐⭐ (12 Questions)
  // ==========================================
  {
    id: 'cpp-adv-1',
    round: 7,
    roundTitle: 'Round 7 — Important Advanced Concepts ⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is the this pointer?',
    expectedKeypoints: [
      'An implicit constant pointer passed to all non-static member functions.',
      'Points to the specific instance object invoking the member function (`Type* const this`).',
      'Used to resolve name shadowing (`this->x = x`), return invoking object for chaining (`return *this;`), and pass object pointer to other functions.',
    ],
    modelAnswer:
      "In C++, `this` is an implicit pointer available within all non-static member functions. It points to the specific object instance on which the member function was invoked. Its type inside class `X` is `X* const` (or `const X* const` inside a `const` member function). It is primarily used to:\n1. Disambiguate member variables from parameter names with the same name: `this->name = name;`.\n2. Enable method chaining by returning a reference to the current object: `return *this;`.\n3. Pass the current object's address to external functions.",
  },
  {
    id: 'cpp-adv-2',
    round: 7,
    roundTitle: 'Round 7 — Important Advanced Concepts ⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is a friend function?',
    expectedKeypoints: [
      'A non-member function granted access to the private and protected members of a class.',
      'Declared inside the class using the `friend` keyword.',
      'Not a member of the class (cannot be invoked with `.`), and friendship is not inherited or transitive.',
    ],
    modelAnswer:
      "A friend function is a non-member function that is explicitly granted access to the `private` and `protected` members of a class. It is declared inside the class body using the `friend` keyword (e.g., `friend void displayDetails(const Person& p);`). Because it is a free function, it does not receive a `this` pointer and is invoked like a regular function. Friend functions are commonly used for operator overloading (like `operator<<` for output streams). Friendship is not mutual, not inherited, and not transitive.",
  },
  {
    id: 'cpp-adv-3',
    round: 7,
    roundTitle: 'Round 7 — Important Advanced Concepts ⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is a friend class?',
    expectedKeypoints: [
      'An entire class whose member functions are granted full access to the private and protected members of another class.',
      'Declared as `friend class ClassName;`.',
      'Friendship is one-way (not mutual) and not inherited.',
    ],
    modelAnswer:
      "A friend class is a class whose all member functions are permitted access to the private and protected members of the class declaring the friendship. For example, if class `A` declares `friend class B;`, all member functions in `B` can read and modify private fields of `A`. This is commonly used in closely coupled architectural patterns, such as an iterator class accessing the internal nodes of a custom container class.",
  },
  {
    id: 'cpp-adv-4',
    round: 7,
    roundTitle: 'Round 7 — Important Advanced Concepts ⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is inline function?',
    expectedKeypoints: [
      'A function defined with the `inline` keyword suggesting to the compiler to substitute the function body at the call site.',
      'Eliminates function call overhead (stack frame creation, register saving, jumping).',
      'Trade-off: May increase binary code size (code bloat) if the function is large.',
      'Note: `inline` is just a compiler hint; modern compilers make inlining decisions automatically based on optimization heuristics.',
    ],
    modelAnswer:
      "An inline function is a function defined with the `inline` keyword. It suggests to the compiler that instead of generating instructions to perform a conventional function call (pushing arguments onto the stack and jumping instruction pointers), the compiler should expand the function's body directly at each call site. This eliminates function-call overhead for small, frequently called routines (like simple getters). In modern C++, member functions defined inside class declarations are automatically implicitly inline.",
  },
  {
    id: 'cpp-adv-5',
    round: 7,
    roundTitle: 'Round 7 — Important Advanced Concepts ⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is static variable in C++?',
    expectedKeypoints: [
      'Static local variable: Retains its value across function invocations throughout program lifetime.',
      'Static member variable: Shared among all instances of a class; only one copy exists in memory.',
      'Static global variable: Internal linkage limited to the translation unit (.cpp file).',
    ],
    modelAnswer:
      "In C++, the `static` keyword has three distinct meanings depending on context:\n1. Inside a function (Static Local Variable): The variable is initialized only once and retains its value between consecutive function calls across the entire program lifetime.\n2. Inside a class (Static Member Variable): The variable belongs to the class itself rather than any individual object. All instances share a single memory copy, and it can be accessed using `ClassName::var`.\n3. At file scope (Static Global): Restricts visibility (internal linkage) strictly to the current translation unit, hiding it from other files.",
  },
  {
    id: 'cpp-adv-6',
    round: 7,
    roundTitle: 'Round 7 — Important Advanced Concepts ⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is static member function?',
    expectedKeypoints: [
      'A member function belonging to the class itself rather than instances of the class.',
      'Does not have access to the `this` pointer.',
      'Can only access static member variables and call other static member functions.',
      'Invoked using class scope resolution: `ClassName::func()`.',
    ],
    modelAnswer:
      "A static member function is a class function declared with the `static` keyword. Because it is associated with the class rather than an object instance, it does not receive an implicit `this` pointer. As a result, it can ONLY directly access static data members and call other static member functions. It can be invoked without creating any instance of the class using the scope resolution operator (`MyClass::staticFunction();`).",
  },
  {
    id: 'cpp-adv-7',
    round: 7,
    roundTitle: 'Round 7 — Important Advanced Concepts ⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is const keyword?',
    expectedKeypoints: [
      '`const` variables: Value cannot be altered after initialization.',
      '`const` member functions (`void get() const`): Guarantees the function will not modify object state.',
      'Pointers with const: `const int* p` (pointer to const), `int* const p` (const pointer), and `const int* const p` (both).',
      '`const` reference parameters: Prevents expensive copies while preventing modification (`const std::string&`).',
    ],
    modelAnswer:
      "The `const` keyword enforces immutability and compile-time correctness:\n1. Const variables: `const int x = 10;` prevents reassignment.\n2. Const member functions: `int getValue() const;` guarantees the function will not modify any non-mutable member variables of the calling object.\n3. Pointers and const:\n   - `const int* p`: Pointer to constant data (data cannot be changed).\n   - `int* const p`: Constant pointer (pointer address cannot change).\n   - `const int* const p`: Both address and data are immutable.\n4. Parameters: Passing by `const Type&` provides the performance of pass-by-reference with the safety of pass-by-value.",
  },
  {
    id: 'cpp-adv-8',
    round: 7,
    roundTitle: 'Round 7 — Important Advanced Concepts ⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is mutable keyword?',
    expectedKeypoints: [
      'Allows a class member variable to be modified even inside `const` member functions.',
      'Use cases: Thread synchronization primitives (`std::mutex`), caching/memoization, debug counters.',
    ],
    modelAnswer:
      "The `mutable` specifier is applied to class member variables to permit their modification even when invoked from within a `const` member function (or on a `const` object). It is used for variables that represent auxiliary or operational state rather than the object's core logical state—such as internal `std::mutex` locks needed to protect read-only operations, cached calculation results (memoization), or access counters.",
  },
  {
    id: 'cpp-adv-9',
    round: 7,
    roundTitle: 'Round 7 — Important Advanced Concepts ⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is lambda function in C++?',
    expectedKeypoints: [
      'An anonymous function object (closure) introduced in C++11.',
      'Syntax: `[capture](parameters) -> return_type { body }`.',
      'Capture clause: `[]` (none), `[&]` (all by reference), `[=]` (all by value), `[this]`, or specific variables `[x, &y]`.',
      'Commonly passed to STL algorithms like `std::sort`, `std::for_each`, and `std::find_if`.',
    ],
    modelAnswer:
      "A lambda expression in C++ (C++11+) defines an anonymous inline function object (a closure) directly at its point of use. Its syntax is:\n```cpp\n[capture_clause](parameters) -> return_type {\n    // function body\n};\n```\n- Capture clause: `[]` captures nothing, `[&]` captures all outer variables by reference, `[=]` captures by value, and `[a, &b]` captures selectively.\nLambdas are widely used as custom predicates in STL algorithms, e.g.:\n```cpp\nstd::sort(v.begin(), v.end(), [](int a, int b) { return a > b; });\n```",
  },
  {
    id: 'cpp-adv-10',
    round: 7,
    roundTitle: 'Round 7 — Important Advanced Concepts ⭐⭐',
    category: 'Technical',
    difficulty: 'Hard',
    question: 'What is move semantics?',
    expectedKeypoints: [
      'C++11 feature that enables transferring resources (heap memory, file descriptors) from an expiring object (rvalue) to another object without deep copying.',
      'Uses rvalue references (`Type&&`).',
      'Implemented via Move Constructor and Move Assignment Operator.',
      'Vastly boosts performance for heavy containers like `std::vector` and `std::string`.',
    ],
    modelAnswer:
      "Move semantics, introduced in C++11, enables the ownership of resources (such as dynamically allocated heap buffers) to be transferred directly from a temporary or expiring object (an rvalue) to a new object, instead of performing an expensive deep copy. By simply stealing the pointer from the source and resetting the source's pointer to `nullptr`, allocations and memory copies are avoided. It is implemented through the move constructor (`T(T&& other)`) and move assignment operator (`T& operator=(T&& other)`).",
  },
  {
    id: 'cpp-adv-11',
    round: 7,
    roundTitle: 'Round 7 — Important Advanced Concepts ⭐⭐',
    category: 'Technical',
    difficulty: 'Hard',
    question: 'What is rvalue and lvalue?',
    expectedKeypoints: [
      'lvalue (locator value): An expression referring to an identifiable memory location with an address you can take (`&expr`). Persists beyond a single expression.',
      'rvalue (read value): A temporary value or literal that does not have an identifiable address and expires at the end of the expression (e.g., `5`, `x + y`).',
      'lvalue references use `&`; rvalue references use `&&`.',
    ],
    modelAnswer:
      "In C++:\n- **lvalue** (Locator Value): An expression that identifies a persistent object residing in a specific memory location. You can take its memory address using `&`. Examples: named variables (`int a = 10;`, `a` is an lvalue), array elements (`arr[i]`), and lvalue references (`int&`).\n- **rvalue** (Right / Read Value): A temporary expression that does not have an identifiable, persistent memory address and expires at the end of the statement. Examples: literals (`42`, `'c'`), temporary arithmetic results (`a + b`), and return values from functions returning by value (`getVector()`). rvalue references are designated with `&&`.",
  },
  {
    id: 'cpp-adv-12',
    round: 7,
    roundTitle: 'Round 7 — Important Advanced Concepts ⭐⭐',
    category: 'Technical',
    difficulty: 'Hard',
    question: 'What is std::move?',
    expectedKeypoints: [
      'A utility function in `<utility>` that unconditionally casts an expression to an rvalue reference (`static_cast<std::remove_reference_t<T>&&>(t)`).',
      'Does NOT actually move anything by itself; it merely signals to the compiler that the object may be moved from.',
      'Enables invocation of move constructors and move assignment operators.',
    ],
    modelAnswer:
      "`std::move` is a standard library function in `<utility>` that does NOT actually move any data or perform any runtime operations. Instead, it is a compile-time cast that unconditionally casts an lvalue expression into an rvalue reference (`T&&`). By converting an lvalue into an rvalue, it signals to the compiler that the resource may be safely cannibalized by a move constructor or move assignment operator:\n```cpp\nstd::string s1 = \"Large string...\";\nstd::string s2 = std::move(s1); // Invokes string move constructor; s1 is now empty/valid.\n```",
  },

  // ==========================================
  // ROUND 8: 🔥 Exception Handling & File Handling (6 Questions)
  // ==========================================
  {
    id: 'cpp-ex-1',
    round: 8,
    roundTitle: 'Round 8 — Exception Handling & File Handling',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is exception handling?',
    expectedKeypoints: [
      'Mechanism to handle runtime errors gracefully without abnormal program termination/crash.',
      'Separates error handling code from normal business logic.',
      'Triggers stack unwinding, where destructors of local objects are called in reverse order of construction.',
    ],
    modelAnswer:
      "Exception handling is a structured mechanism in C++ to detect, propagate, and recover from exceptional runtime errors (such as division by zero, file not found, or out of memory) without causing immediate program crashes. It cleanly decouples error-handling logic from primary execution paths. When an exception is thrown, C++ performs 'stack unwinding', automatically calling the destructors of all stack-allocated objects between the throw site and the catch handler.",
  },
  {
    id: 'cpp-ex-2',
    round: 8,
    roundTitle: 'Round 8 — Exception Handling & File Handling',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What are try, catch, and throw?',
    expectedKeypoints: [
      '`try`: Block containing code that might throw an exception.',
      '`throw`: Keyword used to signal/raise an exception object or value.',
      '`catch`: Block following try that handles specific exceptions matching the caught type.',
    ],
    modelAnswer:
      "In C++:\n- `try`: Marks a block of code where exceptions might occur. If an exception arises inside the `try` block, execution jumps to an appropriate catch block.\n- `throw`: Used to raise an exception when an abnormal condition is detected (e.g., `throw std::runtime_error(\"File corrupt\");`).\n- `catch`: Follows the try block and contains the error-handling code corresponding to the thrown exception type.",
  },
  {
    id: 'cpp-ex-3',
    round: 8,
    roundTitle: 'Round 8 — Exception Handling & File Handling',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Can we have multiple catch blocks?',
    expectedKeypoints: [
      'Yes, a single `try` block can be followed by multiple `catch` blocks catching different exception types.',
      'Matched in order of declaration from top to bottom.',
      'Derived exception classes must be placed before base exception classes to avoid masking.',
    ],
    modelAnswer:
      "Yes, a single `try` block can be accompanied by multiple `catch` blocks to handle distinct exception types differently:\n```cpp\ntry {\n    // code\n} catch (const std::overflow_error& e) {\n    // handle overflow\n} catch (const std::exception& e) {\n    // handle other standard exceptions\n}\n```\nCatch blocks are evaluated sequentially from top to bottom. Therefore, specialized derived exception classes must always appear before generic base classes (`std::exception`), otherwise the base handler would catch everything first.",
  },
  {
    id: 'cpp-ex-4',
    round: 8,
    roundTitle: 'Round 8 — Exception Handling & File Handling',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is catch-all handler (catch(...))?',
    expectedKeypoints: [
      '`catch (...)` syntax catches any exception regardless of its data type.',
      'Must always be placed as the last catch block in a chain.',
      'Can re-throw the current exception using `throw;`.',
    ],
    modelAnswer:
      "`catch (...)` is the default catch-all exception handler in C++. It catches any thrown exception of any type, whether derived from `std::exception`, custom structs, or primitive types like integers or strings. Because it matches every exception, it must always be placed as the final catch block in a chain. It is typically used for logging fatal errors or performing last-resort cleanup before calling `throw;` to rethrow.",
  },
  {
    id: 'cpp-ex-5',
    round: 8,
    roundTitle: 'Round 8 — Exception Handling & File Handling',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is file handling in C++?',
    expectedKeypoints: [
      'Process of reading data from and writing data to persistent storage files.',
      'Provided via `<fstream>` header.',
      'File streams follow RAII: opening establishes file lock/stream; destructor automatically flushes and closes.',
    ],
    modelAnswer:
      "File handling in C++ allows programs to read from and write to disk files persistently. Provided through the `<fstream>` header, C++ treats files as streams of bytes. Stream objects provide file opening modes (e.g., `std::ios::in`, `std::ios::out`, `std::ios::app`, `std::ios::binary`) and stream extraction (`>>`) and insertion (`<<`) operators. Following RAII, when a stream object goes out of scope, its destructor automatically flushes buffers and closes the underlying file descriptor.",
  },
  {
    id: 'cpp-ex-6',
    round: 8,
    roundTitle: 'Round 8 — Exception Handling & File Handling',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What are ifstream, ofstream, and fstream?',
    expectedKeypoints: [
      '`ifstream`: Input File Stream used exclusively for reading data from files.',
      '`ofstream`: Output File Stream used exclusively for writing data to files.',
      '`fstream`: General File Stream capable of both reading and writing simultaneously.',
    ],
    modelAnswer:
      "The three standard file stream classes defined in `<fstream>` are:\n1. `std::ifstream`: Input file stream, used exclusively to read data from existing files on disk.\n2. `std::ofstream`: Output file stream, used exclusively to create and write data to files.\n3. `std::fstream`: Bidirectional file stream, capable of both reading from and writing to the same file simultaneously depending on open mode flags (`ios::in | ios::out`).",
  },

  // ==========================================
  // ROUND 9: 🔥 Common Coding Interview Questions (13 Questions)
  // ==========================================
  {
    id: 'cpp-code-1',
    round: 9,
    roundTitle: 'Round 9 — Common Coding Interview Questions',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Reverse a string.',
    expectedKeypoints: [
      'Two-pointer approach swapping characters from both ends.',
      'Or standard library `std::reverse(str.begin(), str.end())`.',
      'Time complexity: O(n), Space complexity: O(1) in-place.',
    ],
    modelAnswer:
      "We can reverse a string in-place in $O(n)$ time using a two-pointer approach:\n```cpp\n#include <string>\n#include <algorithm>\n\nvoid reverseString(std::string& s) {\n    int left = 0, right = s.length() - 1;\n    while (left < right) {\n        std::swap(s[left], s[right]);\n        left++;\n        right--;\n    }\n}\n// Or using STL: std::reverse(s.begin(), s.end());\n```\nTime Complexity: $O(n)$ where $n$ is string length.\nSpace Complexity: $O(1)$ auxiliary space.",
  },
  {
    id: 'cpp-code-2',
    round: 9,
    roundTitle: 'Round 9 — Common Coding Interview Questions',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Check if a string is palindrome.',
    expectedKeypoints: [
      'Two-pointer approach comparing characters at start and end moving inward.',
      'If any character mismatch occurs, return false; if pointers meet, return true.',
      'Time complexity: O(n), Space complexity: O(1).',
    ],
    modelAnswer:
      "A palindrome reads the same forwards and backwards. We compare characters from both ends towards the center:\n```cpp\n#include <string>\n\nbool isPalindrome(const std::string& s) {\n    int left = 0, right = s.length() - 1;\n    while (left < right) {\n        if (s[left] != s[right]) return false;\n        left++;\n        right--;\n    }\n    return true;\n}\n```\nTime Complexity: $O(n)$.\nSpace Complexity: $O(1)$.",
  },
  {
    id: 'cpp-code-3',
    round: 9,
    roundTitle: 'Round 9 — Common Coding Interview Questions',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Find the largest element in an array.',
    expectedKeypoints: [
      'Iterate through the array maintaining a `maxVal` initialized to first element.',
      'Or use STL `*std::max_element(v.begin(), v.end())`.',
      'Time complexity: O(n), Space complexity: O(1).',
    ],
    modelAnswer:
      "Iterate through the array and update the maximum element:\n```cpp\n#include <vector>\n#include <climits>\n\nint findLargest(const std::vector<int>& arr) {\n    if (arr.empty()) return -1;\n    int maxVal = arr[0];\n    for (size_t i = 1; i < arr.size(); ++i) {\n        if (arr[i] > maxVal) {\n            maxVal = arr[i];\n        }\n    }\n    return maxVal;\n}\n```\nTime Complexity: $O(n)$.\nSpace Complexity: $O(1)$.",
  },
  {
    id: 'cpp-code-4',
    round: 9,
    roundTitle: 'Round 9 — Common Coding Interview Questions',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Check if a number is prime.',
    expectedKeypoints: [
      'Numbers <= 1 are not prime; 2 and 3 are prime.',
      'Eliminate even numbers and multiples of 3.',
      'Check divisors up to sqrt(n) with step of 6 (6k +/- 1 optimization).',
      'Time complexity: O(sqrt(n)).',
    ],
    modelAnswer:
      "An efficient primality test checks divisors up to $\\sqrt{n}$:\n```cpp\nbool isPrime(int n) {\n    if (n <= 1) return false;\n    if (n <= 3) return true;\n    if (n % 2 == 0 || n % 3 == 0) return false;\n    \n    for (int i = 5; i * i <= n; i += 6) {\n        if (n % i == 0 || n % (i + 2) == 0) return false;\n    }\n    return true;\n}\n```\nTime Complexity: $O(\\sqrt{n})$.\nSpace Complexity: $O(1)$.",
  },
  {
    id: 'cpp-code-5',
    round: 9,
    roundTitle: 'Round 9 — Common Coding Interview Questions',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Find factorial of a number using recursion.',
    expectedKeypoints: [
      'Base cases: 0! = 1 and 1! = 1.',
      'Recursive step: `n * factorial(n - 1)`.',
      'Watch for integer overflow: use `unsigned long long` for n > 12.',
      'Time complexity: O(n), Auxiliary space: O(n) call stack.',
    ],
    modelAnswer:
      "Recursive factorial implementation in C++:\n```cpp\nunsigned long long factorial(int n) {\n    if (n < 0) return 0; // Invalid input\n    if (n == 0 || n == 1) return 1; // Base case\n    return n * factorial(n - 1);     // Recursive step\n}\n```\nTime Complexity: $O(n)$.\nSpace Complexity: $O(n)$ recursion stack frames.",
  },
  {
    id: 'cpp-code-6',
    round: 9,
    roundTitle: 'Round 9 — Common Coding Interview Questions',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Find the Fibonacci series.',
    expectedKeypoints: [
      'Series where F(0)=0, F(1)=1, and F(n) = F(n-1) + F(n-2).',
      'Iterative approach using two variables avoids 2^n exponential recursion overhead.',
      'Time complexity: O(n), Space complexity: O(1).',
    ],
    modelAnswer:
      "Iterative approach to generate first $n$ Fibonacci numbers:\n```cpp\n#include <iostream>\n#include <vector>\n\nstd::vector<long long> generateFibonacci(int n) {\n    std::vector<long long> fib;\n    if (n <= 0) return fib;\n    fib.push_back(0);\n    if (n == 1) return fib;\n    fib.push_back(1);\n    \n    for (int i = 2; i < n; ++i) {\n        fib.push_back(fib[i - 1] + fib[i - 2]);\n    }\n    return fib;\n}\n```\nTime Complexity: $O(n)$.\nSpace Complexity: $O(1)$ auxiliary (or $O(n)$ to store result).",
  },
  {
    id: 'cpp-code-7',
    round: 9,
    roundTitle: 'Round 9 — Common Coding Interview Questions',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Find duplicate elements in an array.',
    expectedKeypoints: [
      'Use `std::unordered_set` or `std::unordered_map` for frequency counting.',
      'Or sort array and check adjacent elements: O(n log n) with O(1) space.',
      'Time complexity: O(n) using hash set, Space complexity: O(n).',
    ],
    modelAnswer:
      "Using a hash set to collect duplicates in $O(n)$ time:\n```cpp\n#include <vector>\n#include <unordered_set>\n\nstd::vector<int> findDuplicates(const std::vector<int>& arr) {\n    std::unordered_set<int> seen;\n    std::unordered_set<int> duplicates;\n    \n    for (int num : arr) {\n        if (seen.find(num) != seen.end()) {\n            duplicates.insert(num);\n        } else {\n            seen.insert(num);\n        }\n    }\n    return std::vector<int>(duplicates.begin(), duplicates.end());\n}\n```\nTime Complexity: $O(n)$.\nSpace Complexity: $O(n)$.",
  },
  {
    id: 'cpp-code-8',
    round: 9,
    roundTitle: 'Round 9 — Common Coding Interview Questions',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Merge two sorted arrays.',
    expectedKeypoints: [
      'Two-pointer merge technique from Merge Sort.',
      'Compare current elements from both arrays and insert the smaller into result.',
      'Append remaining elements.',
      'Time complexity: O(n + m), Space complexity: O(n + m).',
    ],
    modelAnswer:
      "Two-pointer linear merge:\n```cpp\n#include <vector>\n\nstd::vector<int> mergeSortedArrays(const std::vector<int>& a, const std::vector<int>& b) {\n    std::vector<int> result;\n    result.reserve(a.size() + b.size());\n    size_t i = 0, j = 0;\n    \n    while (i < a.size() && j < b.size()) {\n        if (a[i] <= b[j]) {\n            result.push_back(a[i++]);\n        } else {\n            result.push_back(b[j++]);\n        }\n    }\n    while (i < a.size()) result.push_back(a[i++]);\n    while (j < b.size()) result.push_back(b[j++]);\n    \n    return result;\n}\n```\nTime Complexity: $O(n + m)$.\nSpace Complexity: $O(n + m)$.",
  },
  {
    id: 'cpp-code-9',
    round: 9,
    roundTitle: 'Round 9 — Common Coding Interview Questions',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Find the second largest number in an array.',
    expectedKeypoints: [
      'Single-pass scan maintaining `largest` and `secondLargest`.',
      'Handle duplicates and edge cases (array size < 2 or all elements equal).',
      'Time complexity: O(n), Space complexity: O(1).',
    ],
    modelAnswer:
      "Single pass tracking the two largest distinct numbers:\n```cpp\n#include <vector>\n#include <climits>\n\nint findSecondLargest(const std::vector<int>& arr) {\n    if (arr.size() < 2) return -1;\n    int largest = INT_MIN, secondLargest = INT_MIN;\n    \n    for (int num : arr) {\n        if (num > largest) {\n            secondLargest = largest;\n            largest = num;\n        } else if (num > secondLargest && num != largest) {\n            secondLargest = num;\n        }\n    }\n    return (secondLargest == INT_MIN) ? -1 : secondLargest;\n}\n```\nTime Complexity: $O(n)$.\nSpace Complexity: $O(1)$.",
  },
  {
    id: 'cpp-code-10',
    round: 9,
    roundTitle: 'Round 9 — Common Coding Interview Questions',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Find common elements in two arrays.',
    expectedKeypoints: [
      'Store elements of first array in an `std::unordered_set`.',
      'Iterate through second array checking presence in the set.',
      'Erase found element from set to avoid duplicate reporting.',
      'Time complexity: O(n + m), Space complexity: O(n).',
    ],
    modelAnswer:
      "Using hash set for linear time intersection:\n```cpp\n#include <vector>\n#include <unordered_set>\n\nstd::vector<int> findCommonElements(const std::vector<int>& a, const std::vector<int>& b) {\n    std::unordered_set<int> setA(a.begin(), a.end());\n    std::vector<int> common;\n    \n    for (int num : b) {\n        if (setA.find(num) != setA.end()) {\n            common.push_back(num);\n            setA.erase(num); // Avoid duplicate entries\n        }\n    }\n    return common;\n}\n```\nTime Complexity: $O(n + m)$.\nSpace Complexity: $O(n)$.",
  },
  {
    id: 'cpp-code-11',
    round: 9,
    roundTitle: 'Round 9 — Common Coding Interview Questions',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Find the sum of array elements.',
    expectedKeypoints: [
      'Iterate through array adding each element to accumulator.',
      'Or use STL `std::accumulate(arr.begin(), arr.end(), 0LL)`.',
      'Use 64-bit integer (`long long`) to prevent overflow.',
      'Time complexity: O(n), Space complexity: O(1).',
    ],
    modelAnswer:
      "Sum elements using a 64-bit accumulator to avoid integer overflow:\n```cpp\n#include <vector>\n#include <numeric>\n\nlong long sumArray(const std::vector<int>& arr) {\n    long long totalSum = 0;\n    for (int num : arr) {\n        totalSum += num;\n    }\n    return totalSum;\n    // STL equivalent: return std::accumulate(arr.begin(), arr.end(), 0LL);\n}\n```\nTime Complexity: $O(n)$.\nSpace Complexity: $O(1)$.",
  },
  {
    id: 'cpp-code-12',
    round: 9,
    roundTitle: 'Round 9 — Common Coding Interview Questions',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Swap two numbers without using a third variable.',
    expectedKeypoints: [
      'Method 1: Bitwise XOR swap (`a ^= b; b ^= a; a ^= b;`).',
      'Method 2: Arithmetic addition/subtraction (`a = a + b; b = a - b; a = a - b;`).',
      'XOR is safer because addition can trigger integer overflow undefined behavior.',
    ],
    modelAnswer:
      "Using Bitwise XOR swap (avoids arithmetic overflow):\n```cpp\nvoid swapWithoutTemp(int& a, int& b) {\n    if (&a != &b) { // Must check distinct addresses\n        a = a ^ b;\n        b = a ^ b;\n        a = a ^ b;\n    }\n}\n```\nAlternatively with addition/subtraction:\n```cpp\na = a + b;\nb = a - b;\na = a - b;\n```\n(Note: Bitwise XOR is preferred because arithmetic addition can trigger signed integer overflow).",
  },
  {
    id: 'cpp-code-13',
    round: 9,
    roundTitle: 'Round 9 — Common Coding Interview Questions',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Find the frequency of each character in a string.',
    expectedKeypoints: [
      'Use an integer array of size 256 for ASCII or `std::unordered_map<char, int>` for generic characters.',
      'Iterate through the string incrementing count.',
      'Print or return character count pairs.',
      'Time complexity: O(n), Space complexity: O(1) for fixed alphabet / O(k) for unique characters.',
    ],
    modelAnswer:
      "Using a hash map to record frequencies:\n```cpp\n#include <string>\n#include <unordered_map>\n#include <iostream>\n\nstd::unordered_map<char, int> getCharFrequency(const std::string& s) {\n    std::unordered_map<char, int> freq;\n    for (char c : s) {\n        freq[c]++;\n    }\n    return freq;\n}\n\n// Usage demo\nvoid printFrequencies(const std::string& s) {\n    auto freq = getCharFrequency(s);\n    for (const auto& [ch, count] : freq) {\n        std::cout << \"'\" << ch << \"': \" << count << \"\\n\";\n    }\n}\n```\nTime Complexity: $O(n)$ where $n$ is string length.\nSpace Complexity: $O(k)$ where $k$ is number of unique characters ($O(1)$ for standard ASCII).",
  },
];
