import { CInterviewQuestion } from './cInterviewQuestions';

export const C_QUESTIONS_PART_2: CInterviewQuestion[] = [
  // ==========================================
  // ROUND 3: Data Types, Variables & Constants (15 Questions)
  // ==========================================
  {
    id: 'c-dt-1',
    round: 3,
    roundTitle: 'Round 3 — Data Types, Variables & Constants ⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What are data types in C? List basic, derived, and user-defined data types.',
    expectedKeypoints: [
      'Basic / Primitive: int, char, float, double, void.',
      'Derived: arrays, pointers, functions, references (in C++).',
      'User-defined: struct, union, enum, typedef.',
      'Determine size of memory allocation and range of values.',
    ],
    modelAnswer:
      'Data types specify the type, size, and operations of data stored in memory. In C, data types are categorized into:\n1. **Basic / Primitive**: `int`, `char`, `float`, `double`, and `void`.\n2. **Derived Types**: Arrays, pointers, and functions.\n3. **User-Defined Types**: `struct`, `union`, `enum`, and types created via `typedef`.',
  },
  {
    id: 'c-dt-2',
    round: 3,
    roundTitle: 'Round 3 — Data Types, Variables & Constants ⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is the difference between int, float, double, and char? What are their sizes?',
    expectedKeypoints: [
      'char: 1 byte, stores characters or small integers (-128 to 127 or 0 to 255).',
      'int: typically 4 bytes on modern 32/64-bit systems (2 bytes on 16-bit), stores whole numbers.',
      'float: 4 bytes, single-precision floating point (approx 6-7 decimal places precision).',
      'double: 8 bytes, double-precision floating point (approx 15-17 decimal places precision).',
    ],
    modelAnswer:
      '- `char`: 1 byte (8 bits), stores single ASCII character or integer values (-128 to 127 or 0 to 255).\n- `int`: Typically 4 bytes (32 bits) on modern architectures, stores signed integers from -2,147,483,648 to 2,147,483,647.\n- `float`: 4 bytes (IEEE 754 single precision), stores decimal values with ~6 to 7 decimal digits of precision.\n- `double`: 8 bytes (IEEE 754 double precision), stores decimal values with ~15 to 17 decimal digits of precision.',
  },
  {
    id: 'c-dt-3',
    round: 3,
    roundTitle: 'Round 3 — Data Types, Variables & Constants ⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is the void data type and where is it used?',
    expectedKeypoints: [
      'Signifies "no type" or "absence of value".',
      'Function return type when no value is returned (`void display(void)`).',
      'Function parameter list when no arguments are expected.',
      'Generic pointer (`void *ptr`), which can point to any data type.',
    ],
    modelAnswer:
      '`void` signifies the absence of a value or type. It is used in three main contexts:\n1. **Function return type**: When a function does not return any value (e.g., `void printLogs(void);`).\n2. **Function parameters**: Indicating the function accepts no arguments (`int getValue(void);`).\n3. **Generic pointer (`void *`)**: A raw memory pointer that can hold the address of any data type without type binding.',
  },
  {
    id: 'c-dt-4',
    round: 3,
    roundTitle: 'Round 3 — Data Types, Variables & Constants ⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is the difference between signed and unsigned data types?',
    expectedKeypoints: [
      'signed: Uses most significant bit (MSB) as sign bit (0 for positive, 1 for negative). Range: -2^(n-1) to 2^(n-1)-1.',
      'unsigned: Uses all bits for magnitude, values are non-negative only (0 to 2^n - 1).',
      'unsigned doubles maximum positive value compared to signed of same width.',
    ],
    modelAnswer:
      'In `signed` types, the highest bit (MSB) is reserved for the sign (0 for positive, 1 for negative in 2\'s complement). For example, signed 8-bit `char` ranges from -128 to +127. In `unsigned` types, all bits represent numeric magnitude, meaning values cannot be negative. Unsigned 8-bit `unsigned char` ranges from 0 to 255.',
  },
  {
    id: 'c-dt-5',
    round: 3,
    roundTitle: 'Round 3 — Data Types, Variables & Constants ⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is a variable and what are the naming rules in C?',
    expectedKeypoints: [
      'A variable is a named storage location in memory whose value can change.',
      'Rules: Must begin with letter or underscore (_); no spaces; case-sensitive; cannot use reserved keywords.',
      'Can contain alphanumeric characters and underscores.',
    ],
    modelAnswer:
      'A variable is a named memory location used to store data that can be manipulated during program execution. Rules for identifiers in C include:\n1. Must begin with an alphabetical character or an underscore (`_`).\n2. Subsequent characters can be letters, digits, or underscores.\n3. Cannot contain spaces or special symbols (`@`, `$`, `%`, etc.).\n4. Case-sensitive (`total` and `Total` are different).\n5. Cannot be any of the 32 reserved C keywords.',
  },
  {
    id: 'c-dt-6',
    round: 3,
    roundTitle: 'Round 3 — Data Types, Variables & Constants ⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is a constant vs variable? What are literals?',
    expectedKeypoints: [
      'Variable: Value can change during execution.',
      'Constant: Fixed value that cannot be modified once initialized (const keyword or #define).',
      'Literals: Raw values written directly into source code (e.g., 42, 3.14, \'A\', "hello").',
    ],
    modelAnswer:
      'A **variable** is a storage container whose value can be reassigned during execution. A **constant** is a value that cannot be altered after definition, created via `const int MAX = 100;` or `#define MAX 100`. **Literals** are the actual fixed values typed directly into the source code, such as integer literal `42`, float literal `3.14f`, character literal `\'A\'`, and string literal `"C Programming"`.',
  },
  {
    id: 'c-dt-7',
    round: 3,
    roundTitle: 'Round 3 — Data Types, Variables & Constants ⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is type casting? Difference between implicit and explicit type conversion?',
    expectedKeypoints: [
      'Type casting: Converting an expression from one data type to another.',
      'Implicit (Type promotion / coercion): Performed automatically by compiler from smaller to larger types without data loss.',
      'Explicit: Performed manually by programmer using `(type)` cast operator; risk of truncation or precision loss.',
    ],
    modelAnswer:
      'Type casting converts a value from one data type to another.\n- **Implicit Type Conversion (Coercion)**: Handled automatically by the compiler to prevent data loss when mixing types (e.g., `int` + `float` automatically promotes `int` to `float`).\n- **Explicit Type Conversion (Type Casting)**: Forced by the programmer using the cast syntax `(type)expression` (e.g., `double avg = (double)sum / count;`). Explicit casts are required when converting larger to smaller types or converting pointer types.',
  },
  {
    id: 'c-dt-8',
    round: 3,
    roundTitle: 'Round 3 — Data Types, Variables & Constants ⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is the sizeof operator and how do you find the size of a data type or variable?',
    expectedKeypoints: [
      'Compile-time unary operator returning size in bytes as `size_t`.',
      'Evaluates sizeof(type) or sizeof(expression).',
      'Expression inside sizeof is not evaluated at runtime.',
      'Format specifier is `%zu`.',
    ],
    modelAnswer:
      '`sizeof` is a compile-time operator in C that returns the storage size of a data type or expression in bytes. It returns an unsigned integral type `size_t` (printed using `%zu`). For example, `sizeof(int)` is typically 4, and `sizeof(char)` is always guaranteed to be 1. Note that the expression inside `sizeof` is not evaluated at runtime; `sizeof(i++)` does not increment `i`.',
  },

  // ==========================================
  // ROUND 4: Operators & Control Flow (15 Questions)
  // ==========================================
  {
    id: 'c-op-1',
    round: 4,
    roundTitle: 'Round 4 — Operators & Control Flow ⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What are the different types of operators in C?',
    expectedKeypoints: [
      'Arithmetic (+, -, *, /, %)',
      'Relational (==, !=, <, >, <=, >=)',
      'Logical (&&, ||, !)',
      'Bitwise (&, |, ^, ~, <<, >>)',
      'Assignment (=, +=, -=, etc.)',
      'Increment/Decrement (++, --)',
      'Conditional/Ternary (?:)',
      'Special/Miscellaneous (sizeof, &, *, ->, .)',
    ],
    modelAnswer:
      'Operators in C are classified into:\n1. **Arithmetic**: `+`, `-`, `*`, `/`, `%`\n2. **Relational**: `==`, `!=`, `<`, `>`, `<=`, `>=`\n3. **Logical**: `&&` (AND), `||` (OR), `!` (NOT)\n4. **Bitwise**: `&`, `|`, `^`, `~`, `<<`, `>>`\n5. **Assignment**: `=`, `+=`, `-=`, `*=`, `/=`\n6. **Unary / Increment / Decrement**: `++`, `--`, unary `-`\n7. **Ternary / Conditional**: `condition ? expr1 : expr2`\n8. **Special**: `sizeof`, address-of `&`, dereference `*`, member access `.` and `->`.',
  },
  {
    id: 'c-op-2',
    round: 4,
    roundTitle: 'Round 4 — Operators & Control Flow ⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is the difference between prefix and postfix increment (++i vs i++)?',
    expectedKeypoints: [
      'Prefix (++i): Increments variable first, then returns the incremented value.',
      'Postfix (i++): Evaluates current value in expression first, then increments variable.',
      'Example: `int a = 5; int b = ++a;` (b=6, a=6) vs `int a = 5; int b = a++;` (b=5, a=6).',
    ],
    modelAnswer:
      '- **Prefix (`++i`)**: Increments the value of `i` first, and then evaluates the new value in the expression.\n- **Postfix (`i++`)**: Yields the original value of `i` in the expression first, and only increments `i` afterwards.\nExample:\n```c\nint x = 10, y, z;\ny = ++x; // x becomes 11, y = 11\nz = x++; // z = 11, x becomes 12\n```',
  },
  {
    id: 'c-op-3',
    round: 4,
    roundTitle: 'Round 4 — Operators & Control Flow ⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is short-circuit evaluation in logical operators (&& and ||)?',
    expectedKeypoints: [
      'Logical AND (&&): If left condition is false (0), right condition is never evaluated.',
      'Logical OR (||): If left condition is true (non-zero), right condition is never evaluated.',
      'Prevents null pointer dereferencing: `if (ptr != NULL && *ptr == 10)`.',
    ],
    modelAnswer:
      'Short-circuit evaluation means logical expressions evaluate from left to right and stop evaluation as soon as the result is guaranteed:\n- In `A && B`: If `A` is false (`0`), `B` is skipped because the overall expression is guaranteed to be false.\n- In `A || B`: If `A` is true (non-zero), `B` is skipped because the result is guaranteed to be true.\nThis is crucial for pointer safety: `if (ptr != NULL && *ptr > 0)` safely avoids dereferencing a NULL pointer if `ptr` is NULL.',
  },
  {
    id: 'c-op-4',
    round: 4,
    roundTitle: 'Round 4 — Operators & Control Flow ⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What are bitwise operators in C and what are their applications?',
    expectedKeypoints: [
      '& (AND), | (OR), ^ (XOR), ~ (NOT / 1s complement), << (left shift), >> (right shift).',
      'Operate directly on individual bits of integer data types.',
      'Applications: Setting bits, clearing bits, toggling bits, checking odd/even, fast multiplication/division by 2, encryption.',
    ],
    modelAnswer:
      'Bitwise operators manipulate data at the individual bit level on integer types:\n- `&` (Bitwise AND): Checks bit masks.\n- `|` (Bitwise OR): Sets specific bits.\n- `^` (Bitwise XOR): Toggles bits; checks differences; swaps numbers without temp.\n- `~` (Bitwise NOT): Inverts all bits (1\'s complement).\n- `<<` (Left shift): Multiplies by powers of 2 (`x << 1` = `x * 2`).\n- `>>` (Right shift): Divides by powers of 2 (`x >> 1` = `x / 2`).',
  },
  {
    id: 'c-op-5',
    round: 4,
    roundTitle: 'Round 4 — Operators & Control Flow ⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is the conditional (ternary) operator in C?',
    expectedKeypoints: [
      'Only ternary operator in C: takes three operands.',
      'Syntax: `condition ? expression1 : expression2`.',
      'Returns expression1 if condition is true; otherwise expression2.',
      'Concise alternative to simple if-else statements.',
    ],
    modelAnswer:
      'The ternary (conditional) operator `?:` is shorthand for an `if-else` construct. It evaluates a condition and yields one of two expressions:\n`variable = condition ? expression_if_true : expression_if_false;`\nFor example:\n`int max = (a > b) ? a : b;` assigns the larger value to `max`.',
  },
  {
    id: 'c-op-6',
    round: 4,
    roundTitle: 'Round 4 — Operators & Control Flow ⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is operator precedence and associativity in C?',
    expectedKeypoints: [
      'Precedence determines order in which different operators are evaluated (e.g. * and / before + and -).',
      'Associativity determines order of evaluation when operators have equal precedence (left-to-right vs right-to-left).',
      'Unary and assignment operators are right-to-left; most binary operators are left-to-right.',
      'Parentheses `()` override standard precedence.',
    ],
    modelAnswer:
      '- **Precedence**: Establishes the priority of operators when evaluating expressions with multiple operators (e.g., `*` and `/` have higher precedence than `+` and `-`, so `2 + 3 * 4` evaluates to `14`, not `20`).\n- **Associativity**: Resolves the evaluation direction when two operators share identical precedence. Most binary operators are Left-to-Right (`a - b - c` = `(a - b) - c`), while unary operators, ternary operator `?:`, and assignment operators `=` are Right-to-Left (`a = b = c` = `a = (b = c)`).',
  },
  {
    id: 'c-op-7',
    round: 4,
    roundTitle: 'Round 4 — Operators & Control Flow ⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What are control statements? Compare if-else vs switch-case.',
    expectedKeypoints: [
      'Control statements alter sequential flow of program execution.',
      'if-else: Evaluates boolean expressions, ranges, and floating-point conditions.',
      'switch-case: Matches integer or character constants against case labels.',
      'switch uses jump tables for O(1) multi-way branch performance; if-else executes sequentially O(N).',
    ],
    modelAnswer:
      'Control statements direct the flow of execution based on conditions.\n- **`if-else`**: Can evaluate complex boolean expressions, relational comparisons (`x > 10`), floating-point values, and ranges.\n- **`switch-case`**: Only compares integral or character values against discrete constant expressions. Compilers often optimize switch statements into jump tables, making `switch` significantly faster for numerous branches than nested `if-else`.',
  },
  {
    id: 'c-op-8',
    round: 4,
    roundTitle: 'Round 4 — Operators & Control Flow ⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is the role of the break statement in switch-case? What is fall-through?',
    expectedKeypoints: [
      'break terminates the switch block and transfers control to the statement after switch.',
      'Fall-through occurs when break is omitted: execution continues into subsequent case blocks regardless of condition.',
      'Fall-through can be intentional (multiple cases sharing logic) or a major bug if unintentional.',
    ],
    modelAnswer:
      '`break` exits the `switch` block immediately. If `break` is omitted after a matching case, execution flows directly into subsequent case blocks without testing their conditions — this is known as **fall-through**. Fall-through is sometimes used intentionally (e.g., grouping `case \'a\': case \'A\':`), but omitting `break` accidentally is one of the most common C bugs.',
  },
  {
    id: 'c-op-9',
    round: 4,
    roundTitle: 'Round 4 — Operators & Control Flow ⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Compare for loop, while loop, and do-while loop.',
    expectedKeypoints: [
      'for: Entry-controlled; best when iteration count is known in advance (init, condition, increment in one line).',
      'while: Entry-controlled; tests condition before loop body; executes 0 or more times.',
      'do-while: Exit-controlled; executes loop body at least once before testing condition.',
    ],
    modelAnswer:
      '- **`for` loop**: Entry-controlled loop best suited when the exact number of iterations is known. Packs initialization, condition, and increment in a single header.\n- **`while` loop**: Entry-controlled loop that tests condition before executing the loop body; executes 0 or more times.\n- **`do-while` loop**: Exit-controlled loop where condition is evaluated at the bottom; guarantees body runs at least once regardless of condition.',
  },
  {
    id: 'c-op-10',
    round: 4,
    roundTitle: 'Round 4 — Operators & Control Flow ⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is the difference between break and continue statements?',
    expectedKeypoints: [
      'break: Terminates the loop or switch block entirely and jumps past the loop.',
      'continue: Skips remainder of current iteration and proceeds to next iteration condition/increment.',
      'break works in loops and switch; continue works only in loops.',
    ],
    modelAnswer:
      '- `break`: Terminates the nearest enclosing loop or `switch` block immediately, transferring control to the statement directly following the loop.\n- `continue`: Skips the remaining statements in the current iteration of a loop and jumps immediately to the next iteration (evaluating the loop increment/condition).',
  },
  {
    id: 'c-op-11',
    round: 4,
    roundTitle: 'Round 4 — Operators & Control Flow ⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is the goto statement in C and why is its usage discouraged?',
    expectedKeypoints: [
      'Performs an unconditional jump to a labeled statement within the same function.',
      'Discouraged because it leads to "spaghetti code", makes debugging and analysis difficult.',
      'Acceptable rare use: jumping out of deeply nested loops or centralized error-cleanup blocks in Linux kernel drivers.',
    ],
    modelAnswer:
      'The `goto` statement performs an unconditional jump to a labeled statement (`label:`) within the same function. It is generally discouraged because it creates unreadable "spaghetti code", breaks structured programming flow, and complicates code analysis. However, it is accepted in low-level systems programming (such as the Linux kernel) for centralized error handling and cleanup from deeply nested loops.',
  },
];
