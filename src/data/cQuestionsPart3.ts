import { CInterviewQuestion } from './cInterviewQuestions';

export const C_QUESTIONS_PART_3: CInterviewQuestion[] = [
  // ==========================================
  // ROUND 5: Functions & Scope (12 Questions)
  // ==========================================
  {
    id: 'c-fn-1',
    round: 5,
    roundTitle: 'Round 5 — Functions & Scope ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is a function in C? Explain function prototype, definition, and function call.',
    expectedKeypoints: [
      'Self-contained block of statements designed to perform a specific task.',
      'Prototype: Declaration specifying function name, return type, and parameter types before main.',
      'Definition: Actual executable implementation body.',
      'Call: Invocation passing actual arguments.',
    ],
    modelAnswer:
      'A function is an independent, reusable block of code that performs a specific subtask. In C:\n1. **Function Prototype (Declaration)**: Informs the compiler about the function’s signature (e.g., `int add(int, int);`).\n2. **Function Definition**: Contains the actual logic and implementation body `{ ... }`.\n3. **Function Call**: Executes the function by passing arguments (e.g., `int res = add(5, 10);`).',
  },
  {
    id: 'c-fn-2',
    round: 5,
    roundTitle: 'Round 5 — Functions & Scope ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is the difference between Call by Value and Call by Reference in C?',
    expectedKeypoints: [
      'C strictly supports only Call by Value natively.',
      'Call by Value: A copy of the argument is passed; changes inside function do not affect original caller variable.',
      'Call by Reference is simulated in C by passing pointer addresses (`&var`); dereferencing (`*ptr`) modifies original value in caller memory.',
    ],
    modelAnswer:
      'In C, all argument passing is fundamentally **Call by Value**.\n- **Call by Value**: Passing a variable passes a copy of its value to the parameter. Modifications made to the parameter inside the function do not alter the caller’s original variable.\n- **Simulated Call by Reference**: Passing the address of the variable (`&x`) to a pointer parameter (`int *ptr`). By dereferencing the pointer inside the function (`*ptr = 20`), the function modifies the original variable residing in caller memory.',
  },
  {
    id: 'c-fn-3',
    round: 5,
    roundTitle: 'Round 5 — Functions & Scope ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is recursion? What is a base condition and what happens without it?',
    expectedKeypoints: [
      'Recursion: When a function calls itself directly or indirectly to solve smaller instances of a problem.',
      'Base condition: Termination check that stops recursive calls.',
      'Without base condition: Infinite recursion occurs, exhausting stack frame memory and causing Stack Overflow runtime crash.',
    ],
    modelAnswer:
      'Recursion is a programming technique where a function calls itself to solve smaller subproblems until a trivial case is reached. The **base condition** is the stopping criteria that returns without making further recursive calls. Without a base condition, the function calls itself indefinitely, creating unbounded stack frames until memory is exhausted, causing a catastrophic **Stack Overflow** crash (Segmentation Fault).',
  },
  {
    id: 'c-fn-4',
    round: 5,
    roundTitle: 'Round 5 — Functions & Scope ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Hard',
    question: 'What are storage classes in C? Compare auto, static, extern, and register.',
    expectedKeypoints: [
      'Storage classes determine scope, visibility, default value, and lifetime of variables.',
      'auto: Default for local variables, stack memory, destroyed on function exit, garbage default value.',
      'static: Retains value across function calls, initialized once in data segment, persists until program termination.',
      'extern: Global variable shared across multiple files, declared without allocating storage.',
      'register: Hints compiler to store variable in CPU register for fast access instead of RAM (cannot use address-of & operator).',
    ],
    modelAnswer:
      'Storage classes define four properties: storage location, default initial value, scope, and lifetime:\n1. **`auto`**: Default for local variables. Stored on the Stack. Garbage initial value. Lifetime limited to enclosing block.\n2. **`static`**: Stored in the Data/BSS segment. Default value is `0`. Lifetime spans entire program run. Retains value across function invocations.\n3. **`extern`**: Global visibility across multiple translation units. Signals that the variable is defined elsewhere.\n4. **`register`**: Requests allocation in a CPU register for high-speed loops. Has block scope and no memory address (cannot use `&regVar`).',
  },
  {
    id: 'c-fn-5',
    round: 5,
    roundTitle: 'Round 5 — Functions & Scope ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is a static variable in C and how does static behave in local vs global scope?',
    expectedKeypoints: [
      'Static local variable: Preserves value between multiple function invocations; block scope; initialized only once.',
      'Static global variable: Limits visibility/linkage strictly to the current file (internal linkage), preventing external files from accessing it.',
    ],
    modelAnswer:
      '- **Static Local Variable**: Declared inside a function. It retains its value across multiple invocations of that function and is initialized only once when program starts. Scope remains local to the function.\n- **Static Global Variable**: Declared outside functions. It restricts visibility exclusively to the file in which it is defined (internal linkage), preventing name clashes in multi-file projects.',
  },
  {
    id: 'c-fn-6',
    round: 5,
    roundTitle: 'Round 5 — Functions & Scope ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is an inline function in C (C99)? How does it differ from a macro?',
    expectedKeypoints: [
      'inline keyword suggests compiler replace function call with actual body code to eliminate call overhead.',
      'Differs from macros: Inline functions provide strict type checking, proper scope, and avoid macro side-effect pitfalls.',
      'Compiler is free to ignore inline request if function is large or recursive.',
    ],
    modelAnswer:
      'Introduced in C99, the `inline` keyword hints to the compiler that the function body should be substituted directly at the call site to eliminate function call overhead (saving stack frame setup and jumps). Unlike `#define` preprocessor macros, inline functions are evaluated by the compiler, providing full type safety, syntax checking, debugging symbols, and avoiding side effects (e.g. `SQUARE(x++)`).',
  },

  // ==========================================
  // ROUND 6: Arrays & Strings (12 Questions)
  // ==========================================
  {
    id: 'c-arr-1',
    round: 6,
    roundTitle: 'Round 6 — Arrays & Strings ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is an array in C? How is it stored in memory?',
    expectedKeypoints: [
      'Collection of elements of the same data type stored in contiguous memory locations.',
      'Fixed size determined at declaration.',
      'Array name acts as constant pointer to first element (`arr == &arr[0]`).',
      'Zero-indexed: elements accessed via index 0 to size-1.',
    ],
    modelAnswer:
      'An array is a fixed-size, sequential collection of elements of identical data type stored in contiguous memory locations. In memory, each subsequent element is positioned immediately adjacent to the previous element at address `base_address + index * sizeof(element)`. The array name decays into a pointer to its first element in most expressions.',
  },
  {
    id: 'c-arr-2',
    round: 6,
    roundTitle: 'Round 6 — Arrays & Strings ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Does C support array boundary checking? What happens when you access out of bounds?',
    expectedKeypoints: [
      'C does NOT perform array boundary checking at compile time or runtime.',
      'Accessing out of bounds causes Undefined Behavior (UB).',
      'Can corrupt adjacent stack variables, cause Segmentation Fault, or create severe security vulnerabilities (buffer overflow).',
    ],
    modelAnswer:
      'No, C does not perform array boundary checking at compile time or runtime for maximum execution speed. If you access an index beyond array bounds (e.g., `arr[10]` in an array of size 5), the program exhibits **Undefined Behavior**. It may read garbage data, overwrite adjacent variables on the stack, cause a segmentation fault crash, or expose a security buffer-overflow vulnerability.',
  },
  {
    id: 'c-arr-3',
    round: 6,
    roundTitle: 'Round 6 — Arrays & Strings ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'How are strings represented in C? What is the null terminator (\'\\0\')?',
    expectedKeypoints: [
      'Strings are 1D arrays of characters terminated by null character \'\\0\' (ASCII value 0).',
      'Null terminator signals end of string for standard library functions (strlen, printf, strcpy).',
      'String "Hello" requires 6 bytes: \'H\', \'e\', \'l\', \'l\', \'o\', \'\\0\'.',
    ],
    modelAnswer:
      'In C, strings are not a primitive data type; they are represented as one-dimensional arrays of characters terminated by the null character `\'\\0\'` (ASCII value `0`). The null terminator is critical because C functions (such as `printf("%s")`, `strlen`, and `strcpy`) do not know array dimensions and rely entirely on `\'\\0\'` to identify where string content ends.',
  },
  {
    id: 'c-arr-4',
    round: 6,
    roundTitle: 'Round 6 — Arrays & Strings ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Explain common string.h functions: strlen, strcpy, strcat, and strcmp.',
    expectedKeypoints: [
      'strlen(s): Returns length of string excluding null terminator.',
      'strcpy(dest, src): Copies source string to destination buffer including \'\\0\'.',
      'strcat(dest, src): Appends src string to end of dest string.',
      'strcmp(s1, s2): Compares lexicographically: 0 if equal, <0 if s1 < s2, >0 if s1 > s2.',
    ],
    modelAnswer:
      'From `<string.h>`:\n1. **`strlen(s)`**: Calculates number of characters before `\'\\0\'`.\n2. **`strcpy(dest, src)`**: Copies null-terminated string `src` into buffer `dest`. (Unsafe if dest is too small; prefer `strncpy` or bounds check).\n3. **`strcat(dest, src)`**: Appends `src` to the end of `dest`.\n4. **`strcmp(s1, s2)`**: Lexicographically compares two strings, returning `0` if identical, negative if `s1 < s2`, positive if `s1 > s2`.',
  },
  {
    id: 'c-arr-5',
    round: 6,
    roundTitle: 'Round 6 — Arrays & Strings ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Why is gets() deprecated and dangerous? Why must fgets() be used instead?',
    expectedKeypoints: [
      'gets() does not accept a buffer size limit, reading characters indefinitely until newline.',
      'Prone to buffer overflow vulnerabilities exploited in hackers\' stack-smashing attacks; removed in C11.',
      'fgets(buf, sizeof(buf), stdin) specifies maximum characters to read, preventing overflow.',
    ],
    modelAnswer:
      '`gets()` is inherently dangerous and removed from the C11 standard because it does not accept a maximum buffer size parameter. It continues reading user input until a newline is found, overflowing the destination buffer if input exceeds allocated size, leading to stack-smashing security exploits. Instead, `fgets(buffer, sizeof(buffer), stdin)` must always be used because it guarantees no more than `size - 1` characters are read, leaving room for `\'\\0\'`.',
  },
  {
    id: 'c-arr-6',
    round: 6,
    roundTitle: 'Round 6 — Arrays & Strings ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is the difference between char str[] = "hello" and char *str = "hello"?',
    expectedKeypoints: [
      'char str[] = "hello": Allocates mutable character array on stack initialized with string characters.',
      'char *str = "hello": Creates pointer pointing to read-only string literal located in text/rodata segment.',
      'Modifying str[0] in array is legal; modifying *str in string literal causes Segmentation Fault (bus error).',
    ],
    modelAnswer:
      '- `char str[] = "hello";`: Allocates a mutable 6-byte array on the Stack. You can safely modify its characters (`str[0] = \'H\';`).\n- `char *str = "hello";`: `str` is a pointer stored on the stack pointing to a string literal placed in the read-only data/text segment of memory. Attempting to modify `*str` (e.g. `str[0] = \'H\';`) results in a **Segmentation Fault**.',
  },

  // ==========================================
  // ROUND 7: Pointers & Dynamic Memory Allocation (18 Questions)
  // ==========================================
  {
    id: 'c-ptr-1',
    round: 7,
    roundTitle: 'Round 7 — Pointers & Dynamic Memory Allocation ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is a pointer in C? How is it declared and initialized?',
    expectedKeypoints: [
      'A pointer is a variable that stores the memory address of another variable.',
      'Declared with asterisk `*`: `int *p;`.',
      'Initialized using address-of operator `&`: `int x = 10; int *p = &x;`.',
      'Dereferenced using `*p` to access or modify data stored at the pointed address.',
    ],
    modelAnswer:
      'A pointer is a variable that stores the memory address of another variable rather than a direct value. It is declared using the `*` operator (e.g., `int *ptr;`). It is initialized using the address-of operator `&` (e.g., `int x = 10; ptr = &x;`). To access or modify the value stored at the address pointed to by `ptr`, we dereference it using `*ptr` (e.g., `*ptr = 20;`).',
  },
  {
    id: 'c-ptr-2',
    round: 7,
    roundTitle: 'Round 7 — Pointers & Dynamic Memory Allocation ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is the difference between & (address-of) and * (dereference) operators?',
    expectedKeypoints: [
      '& operator returns memory address of a variable.',
      '* operator retrieves or modifies value stored at memory address held by pointer.',
      '& and * are inverse operations: `*(&x) == x`.',
    ],
    modelAnswer:
      '- `&` (Address-of operator): Unary operator that returns the actual physical memory address of its operand (e.g., `&val`).\n- `*` (Dereference / Indirection operator): Unary operator that accesses the value residing at the address stored in a pointer variable (e.g., `*ptr`). They are complementary: `*(&x)` directly yields `x`.',
  },
  {
    id: 'c-ptr-3',
    round: 7,
    roundTitle: 'Round 7 — Pointers & Dynamic Memory Allocation ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is pointer arithmetic? How does adding an integer to a pointer work?',
    expectedKeypoints: [
      'Pointers can be incremented (++), decremented (--), or added/subtracted with integers.',
      'Adding integer n advances address by `n * sizeof(dataType)` bytes.',
      'Cannot multiply, divide, or add two pointers together.',
      'Subtracting two pointers of same type yields number of elements between them (ptrdiff_t).',
    ],
    modelAnswer:
      'Pointer arithmetic is scaled according to the data type being pointed to. When you add `1` to an `int *` pointer, its memory address increases not by 1 byte, but by `sizeof(int)` (typically 4 bytes). Formula: `ptr + n = address + (n * sizeof(*ptr))`. Subtracting two pointers yields the number of elements between them (`ptrdiff_t`). Multiplications and divisions on pointers are illegal.',
  },
  {
    id: 'c-ptr-4',
    round: 7,
    roundTitle: 'Round 7 — Pointers & Dynamic Memory Allocation ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What are NULL pointer, Void pointer, Wild pointer, and Dangling pointer in C?',
    expectedKeypoints: [
      'NULL pointer: Points to address 0 / nothing; safe check before dereferencing.',
      'Void pointer (void *): Generic pointer; can hold address of any type; must cast before dereferencing.',
      'Wild pointer: Uninitialized pointer containing random garbage address; dangerous.',
      'Dangling pointer: Points to memory that has been deallocated via free() or went out of scope.',
    ],
    modelAnswer:
      '1. **NULL Pointer**: Explicitly assigned `NULL` (address `(void*)0`), indicating it points to no valid memory.\n2. **Void Pointer (`void *`)**: Generic pointer that can hold any data address. Cannot be dereferenced directly without casting.\n3. **Wild Pointer**: An uninitialized pointer that holds arbitrary garbage memory addresses. Dereferencing it causes undefined crashes.\n4. **Dangling Pointer**: A pointer that continues referencing memory that was already freed (`free(ptr)`) or a local variable whose stack frame was destroyed.',
  },
  {
    id: 'c-ptr-5',
    round: 7,
    roundTitle: 'Round 7 — Pointers & Dynamic Memory Allocation ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is a pointer to pointer (double pointer) in C and when is it used?',
    expectedKeypoints: [
      'Pointer that stores the memory address of another pointer (`int **pptr`).',
      'Used to modify pointer addresses inside functions (e.g. allocating memory in helper function).',
      'Used for dynamically allocated 2D arrays and command line arguments (`char **argv`).',
    ],
    modelAnswer:
      'A pointer to a pointer is a variable that stores the memory address of another pointer variable, declared as `int **ptr;`. It is commonly used when:\n1. A function needs to modify the caller’s pointer (e.g. allocating or reassigning a pointer in a helper function).\n2. Managing dynamic 2D arrays or arrays of strings.\n3. Passing command-line arguments (`int main(int argc, char **argv)`).',
  },
  {
    id: 'c-ptr-6',
    round: 7,
    roundTitle: 'Round 7 — Pointers & Dynamic Memory Allocation ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Hard',
    question: 'What is the difference between an Array of Pointers and a Pointer to an Array?',
    expectedKeypoints: [
      'Array of Pointers: `int *arr[5];` — an array containing 5 integer pointer variables.',
      'Pointer to an Array: `int (*arr)[5];` — a single pointer that points to an entire array of 5 integers.',
      'Precedence: Subscript `[]` has higher precedence than `*`, so parentheses change meaning.',
    ],
    modelAnswer:
      '- **Array of Pointers (`int *arr[5]`)**: Subscript `[]` binds first; this creates an array of 5 distinct pointers to integers. Common for arrays of strings.\n- **Pointer to an Array (`int (*arr)[5]`)**: Parentheses ensure `*` binds first; this creates a single pointer variable that points to an entire array of 5 integers. Incrementing `arr` advances memory by `5 * sizeof(int)`.',
  },
  {
    id: 'c-ptr-7',
    round: 7,
    roundTitle: 'Round 7 — Pointers & Dynamic Memory Allocation ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Compare malloc(), calloc(), realloc(), and free() in C.',
    expectedKeypoints: [
      'malloc(size): Allocates single contiguous block of raw bytes on heap; contents uninitialized (garbage).',
      'calloc(num, size): Allocates memory for num elements of size bytes; initializes all bytes to zero.',
      'realloc(ptr, new_size): Resizes existing dynamically allocated memory block, preserving existing data.',
      'free(ptr): Deallocates heap memory back to system; prevents memory leaks.',
    ],
    modelAnswer:
      'From `<stdlib.h>`:\n1. **`malloc(size_t size)`**: Allocates `size` bytes of uninitialized heap memory. Fast, but contains garbage values.\n2. **`calloc(size_t num, size_t size)`**: Allocates `num * size` bytes on heap and zeroes out every single byte.\n3. **`realloc(void *ptr, size_t new_size)`**: Reallocates a previously allocated memory block to a new size, relocating memory if contiguous space is unavailable while copying old data.\n4. **`free(void *ptr)`**: Releases the allocated heap memory. Should be paired with setting `ptr = NULL` to avoid dangling pointers.',
  },
  {
    id: 'c-ptr-8',
    round: 7,
    roundTitle: 'Round 7 — Pointers & Dynamic Memory Allocation ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is a memory leak in C and how do you prevent and detect it?',
    expectedKeypoints: [
      'Memory leak occurs when dynamically allocated heap memory is no longer referenced but never deallocated via free().',
      'Accumulation leads to degraded performance or Out of Memory (OOM) crashes.',
      'Prevention: Always pair malloc/calloc with free(); free inside error cleanup paths.',
      'Detection tools: Valgrind (Memcheck), AddressSanitizer (-fsanitize=address).',
    ],
    modelAnswer:
      'A memory leak occurs when a program allocates heap memory using `malloc`/`calloc` but loses all pointers to that block without invoking `free()`. Over time, the operating system runs low on memory, degrading performance and causing process termination. Prevent leaks by ensuring every allocation has a designated free path. Detect leaks using tools like **Valgrind** (`valgrind --leak-check=full ./program`) or compiler sanitizers (`gcc -fsanitize=address`).',
  },
  {
    id: 'c-ptr-9',
    round: 7,
    roundTitle: 'Round 7 — Pointers & Dynamic Memory Allocation ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is a Segmentation Fault (SIGSEGV) and what are its common causes?',
    expectedKeypoints: [
      'Signal sent by hardware MMU / OS when a program attempts to access an invalid memory segment.',
      'Common causes: Dereferencing NULL or uninitialized pointer.',
      'Writing to read-only memory (e.g. string literals).',
      'Buffer overflow / stack overflow from unbounded recursion.',
      'Accessing memory after it was freed (dangling pointer).',
    ],
    modelAnswer:
      'A Segmentation Fault (`SIGSEGV`) is a runtime crash triggered when a program attempts to read or write to a virtual memory address that it does not have permission to access or that does not exist. Common causes include:\n1. Dereferencing a `NULL` or wild/uninitialized pointer.\n2. Attempting to write into read-only memory (such as string literals: `char *s = "hi"; s[0] = \'H\';`).\n3. Accessing deallocated heap memory (dangling pointer).\n4. Stack overflow caused by infinite recursion.',
  },
];
