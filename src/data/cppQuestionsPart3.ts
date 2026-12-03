import { CppInterviewQuestion } from './cppInterviewQuestions';

export const CPP_QUESTIONS_PART_3: CppInterviewQuestion[] = [
  // ==========================================
  // ROUND 5: 🔥 Pointers & Memory Management ⭐⭐⭐ (15 Questions)
  // ==========================================
  {
    id: 'cpp-ptr-1',
    round: 5,
    roundTitle: 'Round 5 — Pointers & Memory Management ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is a pointer?',
    expectedKeypoints: [
      'A variable that stores the memory address of another variable or object.',
      'Declared with `*` (e.g., `int* ptr = &val;`).',
      'Dereferencing with `*ptr` accesses the value stored at that address.',
      'Enables dynamic memory allocation, efficient array traversal, and building data structures (trees, graphs, linked lists).',
    ],
    modelAnswer:
      "A pointer is a variable whose value is the raw memory address of another variable in RAM. In C++, pointers are declared with an asterisk (`int* ptr = &val;`, where `&` is the address-of operator). Dereferencing the pointer using `*ptr` reads or writes the value located at that memory address. Pointers are fundamental in C++ for dynamic memory management, low-level system programming, pass-by-pointer function semantics, and building dynamic linked structures.",
  },
  {
    id: 'cpp-ptr-2',
    round: 5,
    roundTitle: 'Round 5 — Pointers & Memory Management ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is a reference variable?',
    expectedKeypoints: [
      'An alias or alternative name for an already existing variable.',
      'Syntax: `int& ref = original;`.',
      'Must be initialized upon declaration and cannot be reseated to point to another variable.',
      'Cannot be null (unlike pointers).',
    ],
    modelAnswer:
      "A reference variable in C++ is an alias—an alternate name—for an existing variable. Declared using `&` (e.g., `int& ref = original;`), any operation performed on `ref` directly affects `original`. Unlike pointers, references cannot be null, must be initialized at the point of declaration, and cannot be reseated to refer to a different object later in their lifetime.",
  },
  {
    id: 'cpp-ptr-3',
    round: 5,
    roundTitle: 'Round 5 — Pointers & Memory Management ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Pointer vs reference?',
    expectedKeypoints: [
      'Initialization: Pointer can be uninitialized or initialized to nullptr; Reference MUST be initialized at declaration.',
      'Reassignment: Pointer can change target address dynamically; Reference cannot be reseated.',
      'Nullability: Pointer can be null; Reference cannot legally be null.',
      'Arithmetic: Pointers support arithmetic (`ptr++`); References do not.',
      'Syntax: Pointers require dereferencing (`*` or `->`); References use standard variable syntax (`.`).',
    ],
    modelAnswer:
      "Differences between pointers and references:\n1. Reassignment: Pointers can be reassigned to point to different memory addresses throughout their lifetime; references are permanently bound to the original variable upon initialization.\n2. Null Value: Pointers can be `nullptr` (or null); references must always refer to a valid existing object.\n3. Memory & Address: A pointer has its own memory address; taking the address of a reference (`&ref`) yields the address of the underlying referent.\n4. Syntax: Pointers require dereference operators (`*` or `->`); references use clean, direct syntax.",
  },
  {
    id: 'cpp-ptr-4',
    round: 5,
    roundTitle: 'Round 5 — Pointers & Memory Management ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is a null pointer?',
    expectedKeypoints: [
      'A pointer that points to nothing (memory address 0 / invalid memory).',
      'In modern C++ (C++11+), represented by `nullptr` of type `std::nullptr_t`.',
      'Replaces legacy `NULL` / `0` macro, preventing ambiguity in function overloading.',
    ],
    modelAnswer:
      "A null pointer is a pointer that points to no valid memory address (representing memory address 0). In modern C++ (C++11 onwards), it is represented by the keyword `nullptr`, which has a dedicated type `std::nullptr_t`. Unlike the legacy C `NULL` macro (which is just integer `0`), `nullptr` is strongly typed and cannot be implicitly converted to an integer, avoiding ambiguous function overload bugs.",
  },
  {
    id: 'cpp-ptr-5',
    round: 5,
    roundTitle: 'Round 5 — Pointers & Memory Management ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is a void pointer?',
    expectedKeypoints: [
      'A generic pointer (`void* ptr`) that can hold the memory address of any data type.',
      'Cannot be directly dereferenced because the compiler does not know the size or layout of the underlying data.',
      'Must be explicitly type-cast before dereferencing (e.g., `*(static_cast<int*>(ptr))`).',
    ],
    modelAnswer:
      "A void pointer (`void*`), also known as a generic pointer, is a pointer that can store the address of an object of any data type without type conversion. However, because `void` has no type information or size, you cannot perform pointer arithmetic or directly dereference a void pointer (`*voidPtr` causes a compile error). It must first be explicitly cast to the appropriate concrete pointer type using `static_cast`.",
  },
  {
    id: 'cpp-ptr-6',
    round: 5,
    roundTitle: 'Round 5 — Pointers & Memory Management ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is a wild pointer?',
    expectedKeypoints: [
      'An uninitialized pointer that holds a random/garbage memory address.',
      'Dereferencing it leads to undefined behavior, segmentation faults, or silent memory corruption.',
      'Prevention: Always initialize pointers upon declaration to `nullptr` or a valid address.',
    ],
    modelAnswer:
      "A wild pointer is a pointer variable that has been declared but never initialized. Because it has not been given a valid address or `nullptr`, it contains whatever garbage bit pattern previously resided in that memory location. If you attempt to dereference a wild pointer, it reads or overwrites an arbitrary memory location, causing segmentation faults, undefined behavior, or catastrophic memory corruption. Always initialize pointers (`int* ptr = nullptr;`).",
  },
  {
    id: 'cpp-ptr-7',
    round: 5,
    roundTitle: 'Round 5 — Pointers & Memory Management ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is a dangling pointer?',
    expectedKeypoints: [
      'A pointer pointing to a memory location that has already been deallocated or freed.',
      'Causes: Calling `delete ptr` without setting `ptr = nullptr`, or returning the address of a local stack variable from a function.',
      'Prevention: Set deallocated pointers to `nullptr`, avoid returning stack addresses, and use smart pointers.',
    ],
    modelAnswer:
      "A dangling pointer is a pointer that continues pointing to a memory location after the underlying object or heap buffer has been deallocated (or after a local stack variable has gone out of scope). Dereferencing a dangling pointer leads to undefined behavior or security vulnerabilities (use-after-free). To prevent dangling pointers, immediately set raw pointers to `nullptr` after calling `delete`, or better yet, use modern smart pointers (`std::unique_ptr`, `std::shared_ptr`).",
  },
  {
    id: 'cpp-ptr-8',
    round: 5,
    roundTitle: 'Round 5 — Pointers & Memory Management ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is memory leak?',
    expectedKeypoints: [
      'Failure to deallocate heap memory that is no longer in use, causing memory consumption to grow until the program crashes or exhausts system RAM.',
      'Occurs when dynamic memory allocated with `new` is not released with `delete`, or pointer references are lost.',
      'Detection & Prevention: RAII, smart pointers, Valgrind, AddressSanitizer (ASan).',
    ],
    modelAnswer:
      "A memory leak occurs when a program dynamically allocates memory on the heap (using `new` or `malloc()`) but loses all pointers to that allocation without freeing it via `delete` or `free()`. Because the memory cannot be reclaimed, the program's memory footprint grows continuously, degrading system performance and eventually causing out-of-memory crashes. In modern C++, memory leaks are eliminated using RAII, `std::unique_ptr`, and tools like Valgrind and AddressSanitizer.",
  },
  {
    id: 'cpp-ptr-9',
    round: 5,
    roundTitle: 'Round 5 — Pointers & Memory Management ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is dynamic memory allocation?',
    expectedKeypoints: [
      'Allocating memory at runtime from the Heap instead of compile-time/stack allocation.',
      'Size does not need to be known at compile time.',
      'Managed explicitly using `new` and `delete` (or modern smart pointers).',
    ],
    modelAnswer:
      "Dynamic memory allocation is the process of allocating memory at runtime from the system Heap, rather than statically at compile time or automatically on the Call Stack. It is used when the size of data structures (such as arrays, graphs, or documents) cannot be predicted ahead of time or must survive beyond the scope of the function that created them. In C++, dynamic memory is allocated using the `new` operator and released with `delete`.",
  },
  {
    id: 'cpp-ptr-10',
    round: 5,
    roundTitle: 'Round 5 — Pointers & Memory Management ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is the difference between new and malloc()?',
    expectedKeypoints: [
      'Type: `new` is a C++ operator; `malloc()` is a C standard library function.',
      'Constructors: `new` invokes the class constructor; `malloc()` allocates raw uninitialized bytes.',
      'Return Type: `new` returns the exact typed pointer (e.g., `int*`); `malloc()` returns a `void*` that requires explicit casting.',
      'Size Calculation: `new` calculates size automatically based on type; `malloc()` requires explicit byte count with `sizeof()`.',
      'Failure: `new` throws `std::bad_alloc` exception on failure; `malloc()` returns `NULL`.',
    ],
    modelAnswer:
      "Key differences between `new` and `malloc()`:\n1. Constructor Invocation: `new` allocates memory AND invokes the object's constructor. `malloc()` only allocates raw untyped bytes without calling constructors.\n2. Type Safety: `new` returns the correct typed pointer (`Car*`); `malloc()` returns `void*` which must be cast.\n3. Sizing: `new` determines byte size automatically (`new Car`); `malloc()` requires manual calculation (`malloc(sizeof(Car))`).\n4. Error Handling: `new` throws `std::bad_alloc` on memory exhaustion; `malloc()` returns `NULL`.\n5. Overloading: `operator new` can be overloaded per-class; `malloc()` cannot.",
  },
  {
    id: 'cpp-ptr-11',
    round: 5,
    roundTitle: 'Round 5 — Pointers & Memory Management ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is the difference between delete and free()?',
    expectedKeypoints: [
      'Type: `delete` is a C++ operator; `free()` is a C library function.',
      'Destructors: `delete` calls the object destructor before deallocating; `free()` simply releases memory without running destructors.',
      'Array syntax: `delete[]` for dynamic arrays; `free()` handles single and array blocks identically.',
      'Pairing rule: Always pair `new` with `delete`, and `malloc` with `free`. Mixing them causes undefined behavior.',
    ],
    modelAnswer:
      "Differences between `delete` and `free()`:\n1. Destructor Execution: `delete` invokes the object's destructor to clean up internal resources before returning memory to the heap. `free()` does not call destructors, leaving internal resources leaked.\n2. Operator vs Function: `delete` is a C++ operator that can be overloaded; `free()` is a C standard library function.\n3. Array Handling: C++ requires `delete[]` for arrays allocated with `new[]`. `free()` is used for both single blocks and arrays allocated with `malloc()`.\nRule: Never mix `malloc` with `delete`, or `new` with `free`.",
  },
  {
    id: 'cpp-ptr-12',
    round: 5,
    roundTitle: 'Round 5 — Pointers & Memory Management ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What are smart pointers in C++?',
    expectedKeypoints: [
      'Class templates in `<memory>` that wrap raw pointers to provide automatic, deterministic memory management.',
      'Follows RAII: deletes managed memory when the smart pointer object goes out of scope.',
      'Three main smart pointers in C++11+: `std::unique_ptr`, `std::shared_ptr`, and `std::weak_ptr`.',
    ],
    modelAnswer:
      "Smart pointers are RAII-based wrapper classes provided in `<memory>` that manage the lifetime of dynamically allocated objects. Instead of manually calling `new` and `delete`, a smart pointer owns the raw pointer and automatically deallocates the heap memory as soon as the smart pointer goes out of scope or is reset. Modern C++ defines three primary smart pointers:\n1. `std::unique_ptr`: Exclusive ownership.\n2. `std::shared_ptr`: Shared reference-counted ownership.\n3. `std::weak_ptr`: Non-owning observer that breaks reference cycles.",
  },
  {
    id: 'cpp-ptr-13',
    round: 5,
    roundTitle: 'Round 5 — Pointers & Memory Management ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is unique_ptr?',
    expectedKeypoints: [
      'Smart pointer that enforces exclusive ownership of a heap resource.',
      'Cannot be copied (copy constructor and copy assignment are deleted), but can be moved (`std::move`).',
      'Zero overhead compared to a raw pointer.',
      'Created preferred via `std::make_unique<T>()` (C++14).',
    ],
    modelAnswer:
      "`std::unique_ptr` is a smart pointer that enforces exclusive ownership over a dynamically allocated resource—no two `unique_ptr` instances can manage the same object simultaneously. Because of this, copying is forbidden (copy operations are deleted), but ownership can be transferred using move semantics (`std::move`). When the `unique_ptr` goes out of scope, it automatically destroys the managed object. It has zero runtime overhead compared to a raw pointer. Recommended creation: `auto p = std::make_unique<MyClass>();`.",
  },
  {
    id: 'cpp-ptr-14',
    round: 5,
    roundTitle: 'Round 5 — Pointers & Memory Management ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is shared_ptr?',
    expectedKeypoints: [
      'Smart pointer that enables shared ownership of a single heap resource among multiple owners.',
      'Maintains an atomic reference counter inside a control block.',
      'Destroys the resource when the reference count reaches zero.',
      'Created preferred via `std::make_shared<T>()` for single memory block allocation.',
    ],
    modelAnswer:
      "`std::shared_ptr` provides shared ownership of a dynamically allocated object. Multiple `shared_ptr` instances can point to the same resource. It manages a thread-safe control block with an atomic reference count. Every time a `shared_ptr` is copied, the reference count increments; when a `shared_ptr` is destroyed, the count decrements. When the reference count drops to zero, the managed object is destroyed and its memory freed. Created using `std::make_shared<T>()`.",
  },
  {
    id: 'cpp-ptr-15',
    round: 5,
    roundTitle: 'Round 5 — Pointers & Memory Management ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Hard',
    question: 'What is weak_ptr?',
    expectedKeypoints: [
      'Non-owning smart pointer that observes a resource managed by `std::shared_ptr`.',
      'Does NOT increment the reference count; prevents circular reference / cyclic dependency memory leaks.',
      'Must be converted to `std::shared_ptr` using `.lock()` before accessing the resource to verify validity.',
    ],
    modelAnswer:
      "`std::weak_ptr` is a non-owning smart pointer that holds a weak reference to an object managed by `std::shared_ptr`. It does not increment the reference count of the object, which is crucial for preventing circular references (cyclic memory leaks, e.g., in graph nodes or observer patterns). A `weak_ptr` cannot be dereferenced directly; to access the object, you call `.lock()`, which returns a valid `std::shared_ptr` if the object is still alive, or an empty `shared_ptr` if it has already been destroyed.",
  },

  // ==========================================
  // ROUND 6: 🔥 STL (Standard Template Library) — Very Frequently Asked ⭐⭐⭐ (16 Questions)
  // ==========================================
  {
    id: 'cpp-stl-1',
    round: 6,
    roundTitle: 'Round 6 — STL (Standard Template Library) — Very Frequently Asked ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is STL?',
    expectedKeypoints: [
      'Standard Template Library: a powerful collection of generic C++ template classes and functions.',
      'Provides high-performance, battle-tested data structures and algorithms.',
      'Built around generic programming using templates.',
    ],
    modelAnswer:
      "The Standard Template Library (STL) is a comprehensive C++ library of generic template classes and algorithms. It provides standardized, highly optimized, and thread-safe data structures (like vectors, sets, maps, queues) and algorithms (like sorting, searching, transforming). By decoupling data structures from algorithms via iterators, STL enables developers to write expressive, reusable, and blazing-fast code without reinventing common data structures.",
  },
  {
    id: 'cpp-stl-2',
    round: 6,
    roundTitle: 'Round 6 — STL (Standard Template Library) — Very Frequently Asked ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What are the components of STL?',
    expectedKeypoints: [
      'Containers: Sequence containers, Associative containers, Unordered containers, and Container adapters.',
      'Algorithms: Functions for sorting, searching, copying, modifying, and counting (`<algorithm>`).',
      'Iterators: Objects that act as generalized pointers connecting containers to algorithms.',
      'Functors / Function Objects & Allocators: Objects acting like functions and memory management controllers.',
    ],
    modelAnswer:
      "The STL consists of four foundational components:\n1. Containers: Objects that store collections of data (e.g., `vector`, `list`, `map`, `unordered_set`, `stack`).\n2. Algorithms: Over 100 template functions in `<algorithm>` that operate on container elements (e.g., `std::sort`, `std::binary_search`, `std::transform`).\n3. Iterators: Generalized pointer-like abstractions that traverse containers and decouple algorithms from container internals.\n4. Functors & Allocators: Function objects/callables for custom logic and allocators for customizable memory management.",
  },
  {
    id: 'cpp-stl-3',
    round: 6,
    roundTitle: 'Round 6 — STL (Standard Template Library) — Very Frequently Asked ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is a vector?',
    expectedKeypoints: [
      'Dynamic array container (`std::vector<T>`) that can resize itself automatically when elements are added or removed.',
      'Contiguous memory allocation allowing O(1) random access via indexing (`[]`).',
      'Amortized O(1) insertion at the back (`push_back`), O(n) insertion/deletion in the middle.',
    ],
    modelAnswer:
      "`std::vector` is a sequence container representing a dynamically resizable array. Its elements are stored contiguously in heap memory, providing $O(1)$ constant-time random access using the subscript operator `[]`. When capacity is exhausted, adding an element (`push_back()`) triggers exponential reallocation (typically doubling capacity) with amortized $O(1)$ insertion. Vectors are the default go-to container in C++ due to their exceptional CPU cache locality.",
  },
  {
    id: 'cpp-stl-4',
    round: 6,
    roundTitle: 'Round 6 — STL (Standard Template Library) — Very Frequently Asked ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Difference between array and vector?',
    expectedKeypoints: [
      'Size: Standard array (`T arr[N]` or `std::array<T, N>`) has fixed size at compile time; `std::vector` has dynamic size at runtime.',
      'Memory location: Built-in arrays typically live on the stack; `std::vector` manages elements dynamically on the heap.',
      'Features: Vectors support `push_back()`, `resize()`, `capacity()`, and dynamic iterators.',
    ],
    modelAnswer:
      "Differences between array and vector:\n1. Size Flexibility: Built-in arrays or `std::array` have a fixed size defined at compile-time that cannot change. `std::vector` resizes dynamically at runtime as elements are inserted or erased.\n2. Memory: Traditional arrays reside on the stack (or static memory); a vector's elements reside in heap memory (while the vector management header itself is on the stack).\n3. API: Vectors provide member methods like `push_back()`, `emplace_back()`, `pop_back()`, and track their own `size()` and `capacity()`.",
  },
  {
    id: 'cpp-stl-5',
    round: 6,
    roundTitle: 'Round 6 — STL (Standard Template Library) — Very Frequently Asked ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is a list?',
    expectedKeypoints: [
      '`std::list` is a doubly linked list container.',
      'Non-contiguous memory allocation; each node contains data and forward/backward pointers.',
      'O(1) insertion and deletion at any position once an iterator to that position is obtained.',
      'No random access (does not support `[]`); accessing index k takes O(k) linear time.',
    ],
    modelAnswer:
      "`std::list` is a sequence container implemented as a doubly linked list. Each node contains an element and two pointers (pointing to the next and previous nodes). Unlike `vector`, `list` does not support constant-time random access (`[]`) and incurs higher memory overhead due to pointer storage and poorer cache locality. However, it offers guaranteed $O(1)$ insertions and deletions anywhere in the sequence without invalidating iterators to other elements.",
  },
  {
    id: 'cpp-stl-6',
    round: 6,
    roundTitle: 'Round 6 — STL (Standard Template Library) — Very Frequently Asked ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is a stack?',
    expectedKeypoints: [
      '`std::stack` is a container adapter that provides LIFO (Last In, First Out) semantics.',
      'Underlying container is by default `std::deque` (can also use `vector` or `list`).',
      'Operations: `push()`, `pop()`, `top()`, `empty()`, `size()` — all O(1).',
    ],
    modelAnswer:
      "`std::stack` is a container adapter in `<stack>` that enforces Last-In, First-Out (LIFO) access. It wraps an underlying container (defaulting to `std::deque`) and restricts access strictly to the top of the stack. Key operations include:\n- `push(x)` / `emplace(x)`: Inserts element at the top ($O(1)$).\n- `pop()`: Removes the top element ($O(1)$).\n- `top()`: Returns a reference to the top element ($O(1)$).\n- `empty()` and `size()`.",
  },
  {
    id: 'cpp-stl-7',
    round: 6,
    roundTitle: 'Round 6 — STL (Standard Template Library) — Very Frequently Asked ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is a queue?',
    expectedKeypoints: [
      '`std::queue` is a container adapter that provides FIFO (First In, First Out) semantics.',
      'Underlying container is typically `std::deque` or `std::list`.',
      'Operations: `push()` (enqueue at back), `pop()` (dequeue from front), `front()`, `back()` — all O(1).',
    ],
    modelAnswer:
      "`std::queue` is a container adapter in `<queue>` that implements First-In, First-Out (FIFO) queue semantics. Elements are inserted at the back and removed from the front. Supported operations include:\n- `push(x)`: Adds element to back ($O(1)$).\n- `pop()`: Removes element from front ($O(1)$).\n- `front()`: Accesses front element ($O(1)$).\n- `back()`: Accesses last element ($O(1)$).",
  },
  {
    id: 'cpp-stl-8',
    round: 6,
    roundTitle: 'Round 6 — STL (Standard Template Library) — Very Frequently Asked ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is a priority_queue?',
    expectedKeypoints: [
      'Container adapter that provides access to the largest (max-heap by default) or smallest (min-heap) element.',
      'Implemented using a binary heap on top of `std::vector`.',
      'Time complexity: `push()` is O(log n), `pop()` is O(log n), `top()` is O(1).',
      'Min-heap syntax: `std::priority_queue<int, std::vector<int>, std::greater<int>>`.',
    ],
    modelAnswer:
      "`std::priority_queue` is a container adapter that acts as a Heap data structure. By default, it is a Max-Heap where the top element is always the largest according to strict weak ordering (`operator<`). Operations have complexities:\n- `top()`: $O(1)$ to peek at the maximum element.\n- `push(x)`: $O(\\log n)$ to insert.\n- `pop()`: $O(\\log n)$ to remove the root.\nTo configure a Min-Heap, use:\n`std::priority_queue<int, std::vector<int>, std::greater<int>> minHeap;`.",
  },
  {
    id: 'cpp-stl-9',
    round: 6,
    roundTitle: 'Round 6 — STL (Standard Template Library) — Very Frequently Asked ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is a deque?',
    expectedKeypoints: [
      'Double-ended queue (`std::deque<T>`).',
      'Allows fast O(1) random access and O(1) insertions/deletions at BOTH ends (`push_front`, `push_back`, `pop_front`, `pop_back`).',
      'Implemented as a collection of fixed-size chunks (paged memory) mapped by a central directory of pointers.',
    ],
    modelAnswer:
      "`std::deque` (Double-Ended Queue) is an indexed sequence container that allows fast $O(1)$ insertions and deletions at both its beginning and end. Unlike `vector` (which only provides $O(1)$ at the back and requires shifting elements on front inserts), `deque` is implemented as an array of fixed-size chunks indexed by a central map. It provides $O(1)$ random access (`[]`), though slightly slower than `vector` due to double indirection.",
  },
  {
    id: 'cpp-stl-10',
    round: 6,
    roundTitle: 'Round 6 — STL (Standard Template Library) — Very Frequently Asked ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is a set?',
    expectedKeypoints: [
      '`std::set<T>` stores unique elements sorted in ascending order.',
      'Implemented internally as a self-balancing binary search tree (typically Red-Black Tree).',
      'Time complexity for search, insertion, and deletion: O(log n).',
    ],
    modelAnswer:
      "`std::set` is an associative container that stores unique keys in sorted order. Elements in a `set` cannot be modified directly (they are immutable to preserve the ordering invariant). Under the hood, `std::set` is implemented using a self-balancing Binary Search Tree (usually a Red-Black Tree), delivering guaranteed logarithmic $O(\\log n)$ time complexity for lookup (`find`), insertion (`insert`), and removal (`erase`).",
  },
  {
    id: 'cpp-stl-11',
    round: 6,
    roundTitle: 'Round 6 — STL (Standard Template Library) — Very Frequently Asked ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is an unordered_set?',
    expectedKeypoints: [
      '`std::unordered_set<T>` stores unique elements in no specific order.',
      'Implemented internally using a Hash Table with buckets.',
      'Average time complexity: O(1) for search, insert, and delete; worst-case O(n) in case of hash collisions.',
    ],
    modelAnswer:
      "`std::unordered_set` is an unordered associative container introduced in C++11 that stores unique elements using an internal Hash Table. Elements are organized into buckets using a hash function (`std::hash<T>`). It offers average $O(1)$ constant time complexity for insertions, deletions, and searches, making it faster than `std::set` when ordering is not required. In the worst case (excessive collisions), time complexity degrades to $O(n)$.",
  },
  {
    id: 'cpp-stl-12',
    round: 6,
    roundTitle: 'Round 6 — STL (Standard Template Library) — Very Frequently Asked ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is a map?',
    expectedKeypoints: [
      '`std::map<Key, Value>` stores key-value pairs sorted by key in ascending order.',
      'Keys are unique; implemented as a self-balancing Red-Black Tree.',
      'Operations: O(log n) for search (`map[k]`, `find`), insert, and erase.',
    ],
    modelAnswer:
      "`std::map` is an associative container that stores key-value pairs (`std::pair<const Key, Value>`) ordered strictly by key. Like `std::set`, it is implemented internally as a self-balancing Red-Black Tree. All core operations—lookup, insertion, and deletion—guarantee $O(\\log n)$ time complexity. Accessing or inserting via `myMap[key]` returns a reference to the mapped value, inserting a default-constructed value if the key does not already exist.",
  },
  {
    id: 'cpp-stl-13',
    round: 6,
    roundTitle: 'Round 6 — STL (Standard Template Library) — Very Frequently Asked ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is an unordered_map?',
    expectedKeypoints: [
      '`std::unordered_map<Key, Value>` stores key-value pairs with unique keys without ordering.',
      'Implemented using a Hash Table.',
      'Average time complexity: O(1) for lookups, insertions, and deletions.',
    ],
    modelAnswer:
      "`std::unordered_map` is an associative container that stores key-value pairs using an internal hash table. Keys are hashed using `std::hash<Key>`. It provides average $O(1)$ constant-time lookup, insertion, and deletion. Because keys are not maintained in sorted order, iteration order is arbitrary. It is the C++ equivalent to Python's dictionary or Java's `HashMap`.",
  },
  {
    id: 'cpp-stl-14',
    round: 6,
    roundTitle: 'Round 6 — STL (Standard Template Library) — Very Frequently Asked ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Difference between map and unordered_map?',
    expectedKeypoints: [
      'Internal Data Structure: `map` uses Red-Black Tree (BST); `unordered_map` uses Hash Table.',
      'Ordering: `map` keeps keys strictly sorted; `unordered_map` has no ordering.',
      'Time Complexity: `map` is O(log n) guaranteed; `unordered_map` is O(1) average, O(n) worst case.',
      'Key Requirements: `map` requires `operator<`; `unordered_map` requires hash function and `operator==`.',
    ],
    modelAnswer:
      "Differences between `map` and `unordered_map`:\n1. Underlying Structure: `std::map` is built on a self-balancing Red-Black Tree; `std::unordered_map` is built on a Hash Table.\n2. Ordering: `map` stores keys in sorted ascending order; `unordered_map` stores elements in non-deterministic bucket order.\n3. Complexity: `map` guarantees $O(\\log n)$ for search/insert/erase; `unordered_map` has average $O(1)$ performance, degrading to $O(n)$ under heavy hash collisions.\n4. Type Requirements: `map` requires keys to implement strict weak ordering (`operator<`); `unordered_map` requires a hash function (`std::hash`) and equality operator (`operator==`).",
  },
  {
    id: 'cpp-stl-15',
    round: 6,
    roundTitle: 'Round 6 — STL (Standard Template Library) — Very Frequently Asked ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is an iterator?',
    expectedKeypoints: [
      'An object that behaves like a pointer, pointing to an element in an STL container.',
      'Provides a uniform interface to traverse container elements (`begin()`, `end()`, `++`, `*`).',
      'Iterator categories: Input, Output, Forward, Bidirectional, Random Access, and Contiguous (C++20).',
    ],
    modelAnswer:
      "An iterator is an abstraction in the STL that behaves like a generalized pointer. It points to elements inside a container and provides operators such as `*` (dereference), `++` (advance), and `==`/`!=` (equality comparison). Iterators are the glue that connects STL containers to STL algorithms—algorithms like `std::sort` operate on pairs of iterators (`vec.begin()`, `vec.end()`) without needing to know whether the container is an array, vector, or deque.",
  },
  {
    id: 'cpp-stl-16',
    round: 6,
    roundTitle: 'Round 6 — STL (Standard Template Library) — Very Frequently Asked ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What are algorithms in STL? (e.g., sort, reverse, find)',
    expectedKeypoints: [
      'Template functions in `<algorithm>` that operate on elements via iterators.',
      '`std::sort`: O(n log n) introsort (quicksort + heapsort + insertion sort).',
      '`std::reverse`: O(n) reverses element sequence in-place.',
      '`std::find`: O(n) linear search for first matching element.',
      'Others: `std::binary_search`, `std::transform`, `std::accumulate`.',
    ],
    modelAnswer:
      "Algorithms in the STL are generic template functions residing in `<algorithm>` and `<numeric>` that perform operations on sequences of elements delimited by iterator ranges `[first, last)`. Key examples include:\n- `std::sort(begin, end)`: Highly optimized Introsort algorithm running in $O(n \\log n)$ time.\n- `std::reverse(begin, end)`: Reverses elements in-place in $O(n)$ time.\n- `std::find(begin, end, val)`: Performs linear search returning iterator to first match or `end` in $O(n)$.\n- `std::binary_search(begin, end, val)`: Logarithmic $O(\\log n)$ search on sorted ranges.\n- `std::accumulate(begin, end, init)`: Computes sum or reduction fold over a range.",
  },
];
