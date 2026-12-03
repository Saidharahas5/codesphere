import { CInterviewQuestion } from './cInterviewQuestions';

export const C_QUESTIONS_PART_4: CInterviewQuestion[] = [
  // ==========================================
  // ROUND 8: Structures, Unions, Enums & File Handling (14 Questions)
  // ==========================================
  {
    id: 'c-struct-1',
    round: 8,
    roundTitle: 'Round 8 — Structures, Unions, Enums & File Handling ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is a structure (struct) in C? How is it defined and accessed?',
    expectedKeypoints: [
      'User-defined data type grouping variables of different data types under a single name.',
      'Defined using `struct` keyword.',
      'Members accessed using dot operator `.` for structure variables, or arrow operator `->` for pointers to structures.',
    ],
    modelAnswer:
      'A `struct` in C is a composite user-defined data type that allows grouping elements of different data types under a single identifier. Example:\n```c\nstruct Student {\n    int id;\n    char name[50];\n    float gpa;\n};\nstruct Student s1 = {101, "Alice", 3.8};\nprintf("%d", s1.id); // Accessed using dot (.) operator\n```',
  },
  {
    id: 'c-struct-2',
    round: 8,
    roundTitle: 'Round 8 — Structures, Unions, Enums & File Handling ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is structure padding and structure alignment in C?',
    expectedKeypoints: [
      'Compilers insert empty padding bytes between struct members to align them to natural CPU word boundaries (e.g., 4 or 8 bytes).',
      'Speeds up CPU bus memory reads at the cost of slight memory overhead.',
      'Can be prevented using `#pragma pack(1)` or `__attribute__((packed))` for network packet serialization.',
    ],
    modelAnswer:
      'Processors read memory most efficiently when data types reside at memory addresses that are multiples of their size (e.g. 4-byte integers aligned at 4-byte boundaries). To ensure alignment, compilers insert unused bytes called **padding** between struct members or at the end. For instance, a struct with `char a; int b;` occupies 8 bytes (1 char + 3 padding bytes + 4 int) instead of 5. You can disable padding with `#pragma pack(1)`.',
  },
  {
    id: 'c-struct-3',
    round: 8,
    roundTitle: 'Round 8 — Structures, Unions, Enums & File Handling ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is the difference between dot (.) and arrow (->) operators?',
    expectedKeypoints: [
      'Dot (.) operator: Used to access members of a structure variable directly (`s1.name`).',
      'Arrow (->) operator: Used to access members of a structure via a pointer to that structure (`ptr->name`).',
      '`ptr->member` is syntactic sugar for `(*ptr).member`.',
    ],
    modelAnswer:
      '- **Dot (`.`) operator**: Accesses a member of a structure variable directly (e.g., `student.id`).\n- **Arrow (`->`) operator**: Accesses a member through a pointer to a structure (e.g., `ptr->id`). It is equivalent to dereferencing first and then using dot: `(*ptr).id`.',
  },
  {
    id: 'c-struct-4',
    round: 8,
    roundTitle: 'Round 8 — Structures, Unions, Enums & File Handling ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is a union in C? Compare struct vs union.',
    expectedKeypoints: [
      'union: User-defined type where all members share the same memory location.',
      'Size of union is size of its largest member; size of struct is sum of all members (plus padding).',
      'In union, only one member can hold a valid value at any given time; in struct, all members exist simultaneously.',
    ],
    modelAnswer:
      '- **`struct`**: Every member has its own distinct memory offset. Total size is at least the sum of all members\' sizes plus padding bytes. All members can be used concurrently.\n- **`union`**: All members share the exact same starting memory address. Total size equals the size of the largest member. Writing to one member overwrites other members; only one member is active at a time. Ideal for hardware registers and variant types.',
  },
  {
    id: 'c-struct-5',
    round: 8,
    roundTitle: 'Round 8 — Structures, Unions, Enums & File Handling ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is typedef and enum in C?',
    expectedKeypoints: [
      'typedef: Creates an alias / new name for an existing data type (`typedef unsigned long ulong;`).',
      'enum: User-defined enumeration type consisting of named integer constants (default starting at 0).',
      'Enhance code readability, maintainability, and domain modeling.',
    ],
    modelAnswer:
      '- **`typedef`**: Provides an alias or synonym for an existing data type to simplify syntax and enhance portability (e.g., `typedef struct Node Node;` or `typedef uint32_t IPAddress;`).\n- **`enum` (Enumeration)**: Defines a user-defined type with a set of named integer constants (e.g., `enum Day { MON=1, TUE, WED };`). Values auto-increment by 1 from previous value.',
  },
  {
    id: 'c-struct-6',
    round: 8,
    roundTitle: 'Round 8 — Structures, Unions, Enums & File Handling ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Explain file handling in C: fopen, fclose, and common file modes ("r", "w", "a", "rb", "wb").',
    expectedKeypoints: [
      'FILE *fp = fopen("filename", "mode"); returns FILE pointer or NULL on failure.',
      'fclose(fp); flushes buffer and closes file descriptor.',
      'Modes: "r" (read, must exist), "w" (write, creates or truncates), "a" (append to end), "r+" (read/write), binary modes ("rb", "wb").',
    ],
    modelAnswer:
      'Files are handled using `FILE` stream pointers:\n- `fopen("data.txt", "mode")`: Opens file stream; returns `NULL` on error.\n- `fclose(fp)`: Closes file and releases OS handle.\n**File Modes**:\n- `"r"`: Open for reading (fails if file does not exist).\n- `"w"`: Open for writing (creates new file or truncates existing file to 0 bytes).\n- `"a"`: Append data to end of file without truncating.\n- `"r+"`, `"w+"`, `"a+"`: Read and write modes.\n- Binary mode append suffix `"b"` (e.g., `"rb"`, `"wb"`).',
  },
  {
    id: 'c-struct-7',
    round: 8,
    roundTitle: 'Round 8 — Structures, Unions, Enums & File Handling ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Explain fprintf(), fscanf(), fread(), and fwrite() in C.',
    expectedKeypoints: [
      'fprintf(fp, format, ...): Formatted print directly to file stream.',
      'fscanf(fp, format, ...): Formatted read directly from file stream.',
      'fread(ptr, size, count, fp): Binary block read from stream into buffer.',
      'fwrite(ptr, size, count, fp): Binary block write from buffer to stream.',
      'feof(fp) checks for End-Of-File condition.',
    ],
    modelAnswer:
      '- **`fprintf(fp, ...)` & `fscanf(fp, ...)`**: Text-based formatted I/O identical to `printf` and `scanf`, but directed at a file stream `fp`.\n- **`fread(buf, size, count, fp)`**: Reads `count` elements of `size` bytes each in binary format directly into memory buffer `buf`.\n- **`fwrite(buf, size, count, fp)`**: Writes raw binary bytes from memory buffer `buf` into file.\n- **`feof(fp)`**: Returns non-zero when the end-of-file indicator has been reached.',
  },

  // ==========================================
  // ROUND 9: Coding Interview Problems in C (20 Questions)
  // ==========================================
  {
    id: 'c-code-1',
    round: 9,
    roundTitle: 'Round 9 — Coding Interview Problems in C ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Write a C program to check whether a number is prime.',
    expectedKeypoints: [
      'Numbers <= 1 are not prime.',
      '2 and 3 are prime.',
      'Test divisibility up to sqrt(n) or i * i <= n.',
      'Time complexity O(sqrt(N)).',
    ],
    modelAnswer:
      '```c\n#include <stdio.h>\n#include <stdbool.h>\n\nbool isPrime(int n) {\n    if (n <= 1) return false;\n    if (n <= 3) return true;\n    if (n % 2 == 0 || n % 3 == 0) return false;\n    for (int i = 5; i * i <= n; i += 6) {\n        if (n % i == 0 || n % (i + 2) == 0)\n            return false;\n    }\n    return true;\n}\n\nint main() {\n    int num = 29;\n    printf("%d is %s\\n", num, isPrime(num) ? "Prime" : "Not Prime");\n    return 0;\n}\n```',
  },
  {
    id: 'c-code-2',
    round: 9,
    roundTitle: 'Round 9 — Coding Interview Problems in C ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Write a C program to find the factorial of a number using recursion.',
    expectedKeypoints: [
      'Base cases: 0! = 1 and 1! = 1.',
      'Recursive relation: n! = n * factorial(n - 1).',
      'Use unsigned long long to avoid quick integer overflow.',
    ],
    modelAnswer:
      '```c\n#include <stdio.h>\n\nunsigned long long factorial(int n) {\n    if (n <= 1) return 1;\n    return n * factorial(n - 1);\n}\n\nint main() {\n    int n = 5;\n    printf("Factorial of %d is %llu\\n", n, factorial(n));\n    return 0;\n}\n```',
  },
  {
    id: 'c-code-3',
    round: 9,
    roundTitle: 'Round 9 — Coding Interview Problems in C ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Write a C program to print the Fibonacci series up to N terms.',
    expectedKeypoints: [
      'First two terms are 0 and 1.',
      'Next term is sum of preceding two: next = a + b.',
      'Iterative approach has O(N) time and O(1) space complexity.',
    ],
    modelAnswer:
      '```c\n#include <stdio.h>\n\nvoid printFibonacci(int n) {\n    long long a = 0, b = 1, next;\n    for (int i = 1; i <= n; ++i) {\n        printf("%lld ", a);\n        next = a + b;\n        a = b;\n        b = next;\n    }\n    printf("\\n");\n}\n\nint main() {\n    printFibonacci(10);\n    return 0;\n}\n```',
  },
  {
    id: 'c-code-4',
    round: 9,
    roundTitle: 'Round 9 — Coding Interview Problems in C ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Write a C program to check whether a number is a palindrome.',
    expectedKeypoints: [
      'Extract last digit via modulo % 10.',
      'Build reversed number via rev = rev * 10 + digit.',
      'Compare reversed number with original number.',
    ],
    modelAnswer:
      '```c\n#include <stdio.h>\n#include <stdbool.h>\n\nbool isPalindromeNumber(int num) {\n    if (num < 0) return false;\n    int original = num, reversed = 0;\n    while (num > 0) {\n        reversed = reversed * 10 + (num % 10);\n        num /= 10;\n    }\n    return original == reversed;\n}\n\nint main() {\n    int n = 1221;\n    printf("%d is %s\\n", n, isPalindromeNumber(n) ? "Palindrome" : "Not Palindrome");\n    return 0;\n}\n```',
  },
  {
    id: 'c-code-5',
    round: 9,
    roundTitle: 'Round 9 — Coding Interview Problems in C ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Write a C program to check whether a number is an Armstrong number.',
    expectedKeypoints: [
      'Armstrong number equals sum of its own digits each raised to the power of the number of digits.',
      'Count digits first.',
      'Calculate power sum and compare with original.',
    ],
    modelAnswer:
      '```c\n#include <stdio.h>\n#include <math.h>\n#include <stdbool.h>\n\nbool isArmstrong(int n) {\n    int temp = n, digits = 0, sum = 0;\n    while (temp > 0) { digits++; temp /= 10; }\n    temp = n;\n    while (temp > 0) {\n        int d = temp % 10;\n        sum += (int)pow(d, digits);\n        temp /= 10;\n    }\n    return sum == n;\n}\n\nint main() {\n    int num = 153;\n    printf("%d is %s\\n", num, isArmstrong(num) ? "Armstrong" : "Not Armstrong");\n    return 0;\n}\n```',
  },
  {
    id: 'c-code-6',
    round: 9,
    roundTitle: 'Round 9 — Coding Interview Problems in C ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Write a C program to check whether a year is a leap year.',
    expectedKeypoints: [
      'Divisible by 4 and not divisible by 100, OR divisible by 400.',
      'Formula: `(year % 4 == 0 && year % 100 != 0) || (year % 400 == 0)`.',
    ],
    modelAnswer:
      '```c\n#include <stdio.h>\n#include <stdbool.h>\n\nbool isLeapYear(int year) {\n    return (year % 4 == 0 && year % 100 != 0) || (year % 400 == 0);\n}\n\nint main() {\n    int y = 2024;\n    printf("%d is %s leap year\\n", y, isLeapYear(y) ? "a" : "not a");\n    return 0;\n}\n```',
  },
  {
    id: 'c-code-7',
    round: 9,
    roundTitle: 'Round 9 — Coding Interview Problems in C ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Write a C program to find the largest and second largest elements in an array.',
    expectedKeypoints: [
      'Initialize largest and second largest to INT_MIN.',
      'Single pass O(N) traversal.',
      'Update second largest when new largest is encountered, or when element is between largest and second largest.',
    ],
    modelAnswer:
      '```c\n#include <stdio.h>\n#include <limits.h>\n\nvoid findLargestAndSecond(int arr[], int n) {\n    int first = INT_MIN, second = INT_MIN;\n    for (int i = 0; i < n; i++) {\n        if (arr[i] > first) {\n            second = first;\n            first = arr[i];\n        } else if (arr[i] > second && arr[i] != first) {\n            second = arr[i];\n        }\n    }\n    printf("Largest: %d, Second: %d\\n", first, second);\n}\n\nint main() {\n    int arr[] = {12, 35, 1, 10, 34, 35, 1};\n    findLargestAndSecond(arr, 7);\n    return 0;\n}\n```',
  },
  {
    id: 'c-code-8',
    round: 9,
    roundTitle: 'Round 9 — Coding Interview Problems in C ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Write a C program to remove duplicate elements from a sorted array in-place.',
    expectedKeypoints: [
      'Two pointers approach.',
      'Index pointer `k` to overwrite unique elements.',
      'Returns count of unique elements in O(N) time and O(1) extra space.',
    ],
    modelAnswer:
      '```c\n#include <stdio.h>\n\nint removeDuplicates(int arr[], int n) {\n    if (n <= 1) return n;\n    int k = 1;\n    for (int i = 1; i < n; i++) {\n        if (arr[i] != arr[i - 1]) {\n            arr[k++] = arr[i];\n        }\n    }\n    return k;\n}\n\nint main() {\n    int arr[] = {1, 1, 2, 2, 3, 4, 4, 5};\n    int len = removeDuplicates(arr, 8);\n    for (int i = 0; i < len; i++) printf("%d ", arr[i]);\n    printf("\\n");\n    return 0;\n}\n```',
  },
  {
    id: 'c-code-9',
    round: 9,
    roundTitle: 'Round 9 — Coding Interview Problems in C ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Write a C program to find the missing number in an array containing numbers 1 to N.',
    expectedKeypoints: [
      'Mathematical sum formula: total = N * (N + 1) / 2.',
      'Missing number is total - sum of array elements.',
      'Alternatively use XOR: XOR all numbers 1 to N and XOR all array elements.',
    ],
    modelAnswer:
      '```c\n#include <stdio.h>\n\nint findMissingNumber(int arr[], int n) {\n    // Array has n elements from range 1 to n+1\n    long long total = (long long)(n + 1) * (n + 2) / 2;\n    long long sum = 0;\n    for (int i = 0; i < n; i++) sum += arr[i];\n    return (int)(total - sum);\n}\n\nint main() {\n    int arr[] = {1, 2, 4, 5, 6};\n    printf("Missing number: %d\\n", findMissingNumber(arr, 5));\n    return 0;\n}\n```',
  },
  {
    id: 'c-code-10',
    round: 9,
    roundTitle: 'Round 9 — Coding Interview Problems in C ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Write a C program to reverse a string in-place.',
    expectedKeypoints: [
      'Two pointers: left at start (0) and right at end (len - 1).',
      'Swap characters while left < right.',
      'In-place modification with O(N) time and O(1) space.',
    ],
    modelAnswer:
      '```c\n#include <stdio.h>\n#include <string.h>\n\nvoid reverseString(char str[]) {\n    int left = 0, right = strlen(str) - 1;\n    while (left < right) {\n        char temp = str[left];\n        str[left] = str[right];\n        str[right] = temp;\n        left++;\n        right--;\n    }\n}\n\nint main() {\n    char s[] = "C Programming";\n    reverseString(s);\n    printf("Reversed: %s\\n", s);\n    return 0;\n}\n```',
  },
  {
    id: 'c-code-11',
    round: 9,
    roundTitle: 'Round 9 — Coding Interview Problems in C ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Write a C program to reverse a string using pointers.',
    expectedKeypoints: [
      'Use pointer to start and pointer to end.',
      'Swap *start and *end, then advance start++ and decrement end--.',
      'Demonstrates direct memory manipulation.',
    ],
    modelAnswer:
      '```c\n#include <stdio.h>\n#include <string.h>\n\nvoid reverseUsingPointers(char *str) {\n    char *start = str;\n    char *end = str + strlen(str) - 1;\n    while (start < end) {\n        char temp = *start;\n        *start = *end;\n        *end = temp;\n        start++;\n        end--;\n    }\n}\n\nint main() {\n    char msg[] = "Embedded Systems";\n    reverseUsingPointers(msg);\n    printf("Reversed: %s\\n", msg);\n    return 0;\n}\n```',
  },
  {
    id: 'c-code-12',
    round: 9,
    roundTitle: 'Round 9 — Coding Interview Problems in C ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Write a C program to check whether a string is a palindrome.',
    expectedKeypoints: [
      'Compare start character with end character.',
      'If any mismatch, return false.',
      'Advance toward center; case sensitivity consideration.',
    ],
    modelAnswer:
      '```c\n#include <stdio.h>\n#include <string.h>\n#include <stdbool.h>\n\nbool isStringPalindrome(const char *str) {\n    int l = 0, r = strlen(str) - 1;\n    while (l < r) {\n        if (str[l] != str[r]) return false;\n        l++;\n        r--;\n    }\n    return true;\n}\n\nint main() {\n    char s[] = "radar";\n    printf("%s is %s\\n", s, isStringPalindrome(s) ? "Palindrome" : "Not Palindrome");\n    return 0;\n}\n```',
  },
  {
    id: 'c-code-13',
    round: 9,
    roundTitle: 'Round 9 — Coding Interview Problems in C ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Write a C program to count vowels, consonants, digits, and spaces in a string.',
    expectedKeypoints: [
      'Single pass character traversal.',
      'Check for a, e, i, o, u (both upper and lower case).',
      'Use isalpha() and isdigit() from ctype.h.',
    ],
    modelAnswer:
      '```c\n#include <stdio.h>\n#include <ctype.h>\n\nvoid countCharacters(const char *s) {\n    int vowels = 0, consonants = 0, digits = 0, spaces = 0;\n    for (int i = 0; s[i] != \'\\0\'; i++) {\n        char ch = tolower(s[i]);\n        if (ch == \'a\' || ch == \'e\' || ch == \'i\' || ch == \'o\' || ch == \'u\')\n            vowels++;\n        else if (isalpha(ch))\n            consonants++;\n        else if (isdigit(ch))\n            digits++;\n        else if (isspace(ch))\n            spaces++;\n    }\n    printf("Vowels: %d, Consonants: %d, Digits: %d, Spaces: %d\\n",\n           vowels, consonants, digits, spaces);\n}\n\nint main() {\n    countCharacters("Hello C 2026!");\n    return 0;\n}\n```',
  },
  {
    id: 'c-code-14',
    round: 9,
    roundTitle: 'Round 9 — Coding Interview Problems in C ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Write a C program to swap two numbers without using a third variable.',
    expectedKeypoints: [
      'Method 1: Arithmetic (+ and -). (Risk of integer overflow).',
      'Method 2: Bitwise XOR (^). (Safe from integer overflow).',
      '`a = a ^ b; b = a ^ b; a = a ^ b;`.',
    ],
    modelAnswer:
      '```c\n#include <stdio.h>\n\nvoid swapWithoutTemp(int *a, int *b) {\n    if (a == b) return;\n    *a = *a ^ *b;\n    *b = *a ^ *b;\n    *a = *a ^ *b;\n}\n\nint main() {\n    int x = 25, y = 70;\n    swapWithoutTemp(&x, &y);\n    printf("x = %d, y = %d\\n", x, y);\n    return 0;\n}\n```',
  },
  {
    id: 'c-code-15',
    round: 9,
    roundTitle: 'Round 9 — Coding Interview Problems in C ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Write a C program to find the GCD and LCM of two numbers.',
    expectedKeypoints: [
      'Euclidean algorithm for GCD: gcd(a, b) = gcd(b, a % b).',
      'LCM formula: `(a * b) / GCD(a, b)`.',
    ],
    modelAnswer:
      '```c\n#include <stdio.h>\n\nint gcd(int a, int b) {\n    while (b != 0) {\n        int temp = b;\n        b = a % b;\n        a = temp;\n    }\n    return a;\n}\n\nint lcm(int a, int b) {\n    return (a * b) / gcd(a, b);\n}\n\nint main() {\n    int a = 12, b = 18;\n    printf("GCD: %d, LCM: %d\\n", gcd(a, b), lcm(a, b));\n    return 0;\n}\n```',
  },
  {
    id: 'c-code-16',
    round: 9,
    roundTitle: 'Round 9 — Coding Interview Problems in C ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Write a C program to find the sum of digits of a number.',
    expectedKeypoints: [
      'Loop while num > 0: extract digit with num % 10, add to sum, update num /= 10.',
      'Handles positive and negative integers.',
    ],
    modelAnswer:
      '```c\n#include <stdio.h>\n#include <stdlib.h>\n\nint sumOfDigits(int n) {\n    n = abs(n);\n    int sum = 0;\n    while (n > 0) {\n        sum += n % 10;\n        n /= 10;\n    }\n    return sum;\n}\n\nint main() {\n    int n = 9876;\n    printf("Sum of digits of %d is %d\\n", n, sumOfDigits(n));\n    return 0;\n}\n```',
  },
  {
    id: 'c-code-17',
    round: 9,
    roundTitle: 'Round 9 — Coding Interview Problems in C ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Write a C program to count the frequency of each element in an array.',
    expectedKeypoints: [
      'Frequency counting using visited tracking or sorting.',
      'For small integer ranges, use a direct frequency array hash map.',
    ],
    modelAnswer:
      '```c\n#include <stdio.h>\n\nvoid countFrequencies(int arr[], int n) {\n    int visited[n];\n    for (int i = 0; i < n; i++) visited[i] = 0;\n\n    for (int i = 0; i < n; i++) {\n        if (visited[i] == 1) continue;\n        int count = 1;\n        for (int j = i + 1; j < n; j++) {\n            if (arr[i] == arr[j]) {\n                visited[j] = 1;\n                count++;\n            }\n        }\n        printf("Element %d occurs %d times\\n", arr[i], count);\n    }\n}\n\nint main() {\n    int arr[] = {2, 3, 2, 5, 3, 7, 2};\n    countFrequencies(arr, 7);\n    return 0;\n}\n```',
  },
  {
    id: 'c-code-18',
    round: 9,
    roundTitle: 'Round 9 — Coding Interview Problems in C ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Write a C program to find duplicate characters in a string.',
    expectedKeypoints: [
      'ASCII frequency table of size 256.',
      'Increment count for each character.',
      'Print characters where count > 1.',
    ],
    modelAnswer:
      '```c\n#include <stdio.h>\n\nvoid findDuplicateChars(const char *str) {\n    int freq[256] = {0};\n    for (int i = 0; str[i] != \'\\0\'; i++) {\n        freq[(unsigned char)str[i]]++;\n    }\n    printf("Duplicate characters:\\n");\n    for (int i = 0; i < 256; i++) {\n        if (freq[i] > 1 && i != \' \') {\n            printf("\'%c\' occurs %d times\\n", i, freq[i]);\n        }\n    }\n}\n\nint main() {\n    findDuplicateChars("programming in c");\n    return 0;\n}\n```',
  },
];
