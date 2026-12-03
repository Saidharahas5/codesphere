import { JavaInterviewQuestion } from './javaInterviewQuestions';

export const JAVA_QUESTIONS_PART_3: JavaInterviewQuestion[] = [
  // ==========================================
  // ROUND 4: Java Core Concepts & Memory (26 Questions)
  // ==========================================
  {
    id: 'java_core_1',
    round: 4,
    roundTitle: 'Round 4 — Java Core Concepts & Memory',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What are data types in Java?',
    expectedKeypoints: [
      'Classification of data specifying the size and type of values a variable can hold',
      'Two main categories: Primitive data types and Non-Primitive (Reference) data types',
      'Strongly typed language requiring variable declaration before usage',
    ],
    modelAnswer:
      'In Java, data types specify the type, size, and range of values that can be stored in a variable. Because Java is strongly typed, every variable must have a declared data type. Java data types are divided into two main categories: Primitive types (built-in foundational values like `int`, `boolean`) and Non-Primitive/Reference types (objects, classes, interfaces, arrays).',
  },
  {
    id: 'java_core_2',
    round: 4,
    roundTitle: 'Round 4 — Java Core Concepts & Memory',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Primitive vs non-primitive data types?',
    expectedKeypoints: [
      'Primitive: 8 built-in types (`byte`, `short`, `int`, `long`, `float`, `double`, `char`, `boolean`), stored directly on stack memory',
      'Non-Primitive: References to objects in heap (`String`, `Array`, `Class`, `Interface`)',
      'Primitives have fixed memory size; Non-primitives can be null and have methods',
    ],
    modelAnswer:
      'Primitive vs Non-Primitive:\n1. Definition: Primitives are 8 predefined basic data types built into the language; non-primitives are user-defined reference types created by programmers (like classes and arrays).\n2. Memory & Value: Primitives hold raw literal values directly on the thread stack; non-primitives hold memory addresses (references) pointing to objects allocated on the heap.\n3. Nullability: Primitives cannot be `null` and always have default values; non-primitives can be assigned `null`.',
  },
  {
    id: 'java_core_3',
    round: 4,
    roundTitle: 'Round 4 — Java Core Concepts & Memory',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is the size of int, float, double, char?',
    expectedKeypoints: [
      'int: 4 bytes (32 bits)',
      'float: 4 bytes (32 bits single-precision IEEE 754)',
      'double: 8 bytes (64 bits double-precision IEEE 754)',
      'char: 2 bytes (16 bits Unicode UTF-16)',
    ],
    modelAnswer:
      'The memory sizes of these Java primitives are:\n- `int`: 4 bytes (32 bits, range: -2^31 to 2^31 - 1)\n- `float`: 4 bytes (32 bits IEEE 754 floating point)\n- `double`: 8 bytes (64 bits IEEE 754 floating point)\n- `char`: 2 bytes (16 bits Unicode UTF-16 character, range: 0 to 65,535).',
  },
  {
    id: 'java_core_4',
    round: 4,
    roundTitle: 'Round 4 — Java Core Concepts & Memory',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is type casting?',
    expectedKeypoints: [
      'Process of converting a value of one data type into another data type',
      'Two forms: Implicit (Widening) casting and Explicit (Narrowing) casting',
      'Applies to both primitives and object references',
    ],
    modelAnswer:
      'Type casting is the process of converting a variable or literal from one data type into another. In Java, type casting occurs in two forms: Implicit casting (widening conversion, performed automatically by the compiler) and Explicit casting (narrowing conversion, requiring manual casting syntax like `(int) myDouble`).',
  },
  {
    id: 'java_core_5',
    round: 4,
    roundTitle: 'Round 4 — Java Core Concepts & Memory',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Implicit vs explicit type casting?',
    expectedKeypoints: [
      'Implicit (Widening): Converting smaller data type to larger (e.g., `int` to `long`), done automatically with no data loss',
      'Explicit (Narrowing): Converting larger data type to smaller (e.g., `double` to `int`), requires explicit cast operator `(type)` and may cause precision/overflow loss',
    ],
    modelAnswer:
      'Implicit vs Explicit Type Casting:\n1. Direction: Implicit casting (widening) converts a smaller type to a larger type (e.g. `byte -> short -> int -> long -> float -> double`); Explicit casting (narrowing) converts a larger type to a smaller type.\n2. Automation: Implicit is handled automatically by the compiler without syntax; Explicit requires manual developer intervention `(targetType) value`.\n3. Data Integrity: Widening is safe without data loss; Narrowing risks truncation or arithmetic overflow.',
  },
  {
    id: 'java_core_6',
    round: 4,
    roundTitle: 'Round 4 — Java Core Concepts & Memory',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is wrapper class?',
    expectedKeypoints: [
      'Object representations of primitive types (e.g., `Integer` for `int`, `Boolean` for `boolean`)',
      'Located in `java.lang` package',
      'Allows primitives to be used in Java Collections (`List<Integer>`) and provide utility parsing methods',
    ],
    modelAnswer:
      'A wrapper class in Java is a class whose object wraps or encapsulates a primitive data type. Java provides 8 wrapper classes corresponding to the 8 primitives: `Byte`, `Short`, `Integer`, `Long`, `Float`, `Double`, `Character`, and `Boolean`. They allow primitive values to be utilized in Collections (which only accept objects), support nullability, and provide utility methods like `Integer.parseInt()`.',
  },
  {
    id: 'java_core_7',
    round: 4,
    roundTitle: 'Round 4 — Java Core Concepts & Memory',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is autoboxing and unboxing?',
    expectedKeypoints: [
      'Autoboxing: Automatic conversion from primitive to wrapper object (e.g., `int` -> `Integer`), introduced in Java 5',
      'Unboxing: Automatic conversion from wrapper object back to primitive (e.g., `Integer` -> `int`)',
      'Potential pitfall: Unboxing a `null` wrapper throws `NullPointerException`',
    ],
    modelAnswer:
      'Autoboxing is the automatic conversion that the Java compiler makes between the primitive types and their corresponding wrapper object counterparts (e.g., converting `int` to `Integer`). Unboxing is the reverse process, converting an object of a wrapper class back to its corresponding primitive value (e.g., `Integer` to `int`). A common pitfall of unboxing is that attempting to unbox a `null` wrapper object triggers a runtime `NullPointerException`.',
  },
  {
    id: 'java_core_8',
    round: 4,
    roundTitle: 'Round 4 — Java Core Concepts & Memory',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is String in Java?',
    expectedKeypoints: [
      'Sequence of characters represented by `java.lang.String` class',
      'Non-primitive reference type',
      'Immutable object: once created, its contents cannot be altered',
      'Can be created via string literal (`String s = "abc";`) or `new` keyword',
    ],
    modelAnswer:
      'In Java, `String` is a reference object representing an immutable sequence of characters, implemented by the `java.lang.String` class. Unlike in C where strings are null-terminated character arrays, Java strings are first-class objects backed internally by a byte array (compact strings in Java 9+) with rich manipulation methods.',
  },
  {
    id: 'java_core_9',
    round: 4,
    roundTitle: 'Round 4 — Java Core Concepts & Memory',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Why is String immutable in Java?',
    expectedKeypoints: [
      'Security: Prevents tampering with sensitive parameters like database URLs, usernames, network sockets',
      'String Constant Pool (SCP) caching: Shared string literals save memory without risk of side-effects',
      'Thread Safety: Read-only strings can be shared across concurrent threads without synchronization',
      'HashCode caching: Hashcode is calculated once and cached for fast HashMap lookups',
    ],
    modelAnswer:
      'Strings are immutable in Java for four critical reasons:\n1. Security: Strings are widely used for class loading, file paths, database URLs, and network ports; mutability would allow malicious code to alter target resources after security validation.\n2. String Constant Pool (SCP): Immutability allows multiple references to share the identical literal in memory without side effects.\n3. Thread Safety: Immutable strings are inherently thread-safe without needing synchronization.\n4. HashCode Caching: The hash code of a String is computed once and cached, drastically speeding up HashMap and HashSet performance.',
  },
  {
    id: 'java_core_10',
    round: 4,
    roundTitle: 'Round 4 — Java Core Concepts & Memory',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Difference between String, StringBuilder, and StringBuffer?',
    expectedKeypoints: [
      'String: Immutable, thread-safe, slower on repeated concatenations',
      'StringBuffer: Mutable, thread-safe (methods synchronized), slower in single-threaded environments',
      'StringBuilder: Mutable, NOT thread-safe (unsynchronized), fastest for string manipulation in single threads',
    ],
    modelAnswer:
      'Comparison of String, StringBuilder, and StringBuffer:\n1. Immutability: `String` is immutable; `StringBuilder` and `StringBuffer` are mutable.\n2. Thread Safety: `StringBuffer` is synchronized and thread-safe; `StringBuilder` is unsynchronized; `String` is inherently thread-safe due to immutability.\n3. Performance: `StringBuilder` is the fastest for loops/concatenation; `StringBuffer` has synchronization overhead; `String` creates new objects in memory on every concatenation.',
  },
  {
    id: 'java_core_11',
    round: 4,
    roundTitle: 'Round 4 — Java Core Concepts & Memory',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is the String Constant Pool (SCP)?',
    expectedKeypoints: [
      'Special memory area inside JVM Heap memory dedicated to storing string literals',
      'Prevents duplicate string instances by reusing existing matching literals',
      '`new String("text")` bypasses pool reuse, creating a new heap object (unless `.intern()` is called)',
    ],
    modelAnswer:
      'The String Constant Pool (SCP) is a dedicated memory storage area inside the JVM heap. When a string literal is created (e.g., `String s = "hello";`), the JVM first checks the SCP. If the string already exists, the existing reference is returned; if not, a new string object is allocated in the pool. This string interning mechanism saves substantial heap memory.',
  },
  {
    id: 'java_core_12',
    round: 4,
    roundTitle: 'Round 4 — Java Core Concepts & Memory',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is the == operator vs equals() method?',
    expectedKeypoints: [
      '`==`: Reference equality operator; checks whether both references point to the exact same memory address',
      '`.equals()`: Method defined in `Object`; checks logical content/value equality when overridden (as in `String`)',
      'Comparing primitives uses `==`; comparing object values requires `.equals()`',
    ],
    modelAnswer:
      '`==` operator vs `.equals()` method:\n1. `==`: A binary operator that evaluates reference equality for objects (checking if both references point to the identical heap address). For primitives, it evaluates value equality.\n2. `.equals()`: A method from `java.lang.Object` intended for logical content comparison. Classes like `String`, `Integer`, and `Date` override `.equals()` to compare actual values rather than memory addresses.',
  },
  {
    id: 'java_core_13',
    round: 4,
    roundTitle: 'Round 4 — Java Core Concepts & Memory',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is the hashCode() method?',
    expectedKeypoints: [
      'Method inherited from `java.lang.Object` returning an `int` hash value',
      'Used by hashing data structures like `HashMap`, `HashSet`, `Hashtable` to determine bucket index',
      'Default implementation is derived from memory address',
    ],
    modelAnswer:
      'The `hashCode()` method in Java is defined in `java.lang.Object` and returns an integer representation of an object\'s memory hash value. It is utilized by hash-based collections (`HashMap`, `HashSet`, `Hashtable`) to quickly partition objects into buckets for near O(1) retrieval.',
  },
  {
    id: 'java_core_14',
    round: 4,
    roundTitle: 'Round 4 — Java Core Concepts & Memory',
    category: 'Technical',
    difficulty: 'Hard',
    question: 'What is the contract between equals() and hashCode()?',
    expectedKeypoints: [
      'If two objects are equal according to `equals()`, their `hashCode()` MUST be identical',
      'If two objects have the same `hashCode()`, they are NOT necessarily equal (hash collision)',
      'If you override `equals()`, you MUST always override `hashCode()`',
    ],
    modelAnswer:
      'The Java contract between `equals()` and `hashCode()` states:\n1. If `obj1.equals(obj2)` evaluates to `true`, then `obj1.hashCode()` MUST equal `obj2.hashCode()`.\n2. If `obj1.hashCode() == obj2.hashCode()`, the objects are NOT required to be equal (a hash collision can occur).\n3. Violating this rule breaks hash collections like `HashMap` and `HashSet`, causing lookups to fail for logically equal objects.',
  },
  {
    id: 'java_core_15',
    round: 4,
    roundTitle: 'Round 4 — Java Core Concepts & Memory',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is the toString() method?',
    expectedKeypoints: [
      'Method from `java.lang.Object` that returns a string representation of the object',
      'Default implementation returns `getClass().getName() + "@" + Integer.toHexString(hashCode())`',
      'Commonly overridden to provide meaningful logging and debug output of object fields',
    ],
    modelAnswer:
      'The `toString()` method in Java belongs to `java.lang.Object` and returns a human-readable string representation of the object. Its default implementation outputs `ClassName@hexadecimalHashCode`. Developers typically override `toString()` in model classes to output field values for clear logging and debugging.',
  },
  {
    id: 'java_core_16',
    round: 4,
    roundTitle: 'Round 4 — Java Core Concepts & Memory',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is the final keyword?',
    expectedKeypoints: [
      'Non-access modifier used to enforce immutability and restrict modification',
      'Applicable to variables (constant), methods (prevent overriding), and classes (prevent inheritance)',
    ],
    modelAnswer:
      'The `final` keyword in Java is a non-access modifier used to impose immutability and finality. It can be applied in three contexts: 1) on variables to create constants that cannot be reassigned, 2) on methods to prevent subclasses from overriding them, and 3) on classes to prevent other classes from extending them (such as `java.lang.String`).',
  },
  {
    id: 'java_core_17',
    round: 4,
    roundTitle: 'Round 4 — Java Core Concepts & Memory',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'final variable vs final method vs final class?',
    expectedKeypoints: [
      'final variable: Value cannot be reassigned once initialized (acts as a constant)',
      'final method: Method cannot be overridden by any subclass',
      'final class: Class cannot be extended / inherited (no child classes allowed)',
    ],
    modelAnswer:
      'Differences:\n1. `final variable`: Once initialized with a value or reference, it cannot be reassigned. (Note: object state referenced by a final variable can still be modified unless the object itself is immutable).\n2. `final method`: Subclasses cannot override or shadow this method, preserving critical logic.\n3. `final class`: Cannot be inherited via `extends`, securing class design against modification (e.g., `String`, `Math`, wrapper classes).',
  },
  {
    id: 'java_core_18',
    round: 4,
    roundTitle: 'Round 4 — Java Core Concepts & Memory',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Can a constructor be final?',
    expectedKeypoints: [
      'No, a constructor CANNOT be declared final',
      'Constructors are never inherited, so they cannot be overridden anyway',
      'Declaring a constructor final causes a compile-time error',
    ],
    modelAnswer:
      'No, a constructor cannot be declared `final`. The purpose of `final` on a method is to prevent overriding in subclasses. Because constructors are never inherited by subclasses in Java, the concept of overriding a constructor does not exist. Hence, marking a constructor as `final` results in a compilation error.',
  },
  {
    id: 'java_core_19',
    round: 4,
    roundTitle: 'Round 4 — Java Core Concepts & Memory',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is the static keyword?',
    expectedKeypoints: [
      'Used for memory management to bind member to class rather than instance',
      'Can be applied to variables, methods, blocks, and nested classes',
      'Static members are loaded once when class is loaded and shared across all instances',
    ],
    modelAnswer:
      'The `static` keyword in Java indicates that a particular member belongs to the class itself rather than to any specific instance of the class. Static members are allocated once in class metadata/Metaspace upon class loading, allowing access via `ClassName.memberName` without requiring an instantiated object.',
  },
  {
    id: 'java_core_20',
    round: 4,
    roundTitle: 'Round 4 — Java Core Concepts & Memory',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'static variable vs static method vs static block?',
    expectedKeypoints: [
      'static variable: Single common copy shared across all class instances',
      'static method: Utility method callable without an object; cannot access `this` or instance members directly',
      'static block: Initialization block executed exactly once when the class is first loaded by JVM',
    ],
    modelAnswer:
      'Comparison:\n1. `static variable`: A class variable shared across all object instances in memory, useful for constants and global counters.\n2. `static method`: A method associated with the class that can only directly call other static members and cannot use `this` or `super`.\n3. `static block`: A code block executed once when the JVM first loads the class into memory, commonly used for static resource initialization.',
  },
  {
    id: 'java_core_21',
    round: 4,
    roundTitle: 'Round 4 — Java Core Concepts & Memory',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Can we override a static method?',
    expectedKeypoints: [
      'No, static methods CANNOT be overridden',
      'If a subclass declares a static method with identical signature, it is Method Hiding',
      'Static methods are resolved at compile time using reference type, not runtime dynamic dispatch',
    ],
    modelAnswer:
      'No, you cannot override a static method in Java. Overriding relies on dynamic method dispatch at runtime based on the object instance. Because static methods belong to the class and are resolved at compile time based on the reference type, declaring the same static method in a subclass is termed "Method Hiding", not overriding.',
  },
  {
    id: 'java_core_22',
    round: 4,
    roundTitle: 'Round 4 — Java Core Concepts & Memory',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Why is the main method static in Java?',
    expectedKeypoints: [
      'Allows JVM to call `main()` without creating an instance of the class first',
      'Prevents ambiguous constructor invocations during program bootstrapping',
      'Signature: `public static void main(String[] args)`',
    ],
    modelAnswer:
      'The `main` method is static so that the Java Virtual Machine can invoke it directly using the class name (`ClassName.main()`) without needing to instantiate an object of the class first. If `main` were non-static, the JVM would have to create an instance, raising ambiguities regarding which constructor to call.',
  },
  {
    id: 'java_core_23',
    round: 4,
    roundTitle: 'Round 4 — Java Core Concepts & Memory',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is the garbage collector (GC)?',
    expectedKeypoints: [
      'Background JVM daemon thread that automatically reclaims heap memory',
      'Destroys unreferenced or unreachable objects to prevent memory leaks',
      'Frees developers from manual memory deallocation (like `free()` in C)',
    ],
    modelAnswer:
      'The Garbage Collector (GC) is an automated daemon thread in the Java Virtual Machine that manages heap memory. It continuously identifies and deletes objects that are no longer reachable from any live references (GC Roots), deallocating their memory and compacting the heap so developers do not need to manually free memory.',
  },
  {
    id: 'java_core_24',
    round: 4,
    roundTitle: 'Round 4 — Java Core Concepts & Memory',
    category: 'Technical',
    difficulty: 'Hard',
    question: 'How does garbage collection work in Java?',
    expectedKeypoints: [
      'Mark and Sweep algorithm: Mark live objects starting from GC Roots, Sweep unreachable objects',
      'Generational Memory Hypothesis: Young Generation (Eden, Survivor S0/S1) and Old/Tenured Generation',
      'Minor GC collects Young Generation; Major/Full GC collects Old Generation',
    ],
    modelAnswer:
      'Java Garbage Collection works on the Generational Hypothesis (most objects die young):\n1. Young Generation: New objects are allocated in the Eden space. When full, a Minor GC runs, copying surviving objects into Survivor spaces (S0/S1).\n2. Old/Tenured Generation: Objects that survive multiple GC cycles (reaching an age threshold) are promoted to Tenured space.\n3. Mark-Sweep-Compact: GC identifies live objects reachable from GC Roots, sweeps unreachable objects, and compacts remaining memory.',
  },
  {
    id: 'java_core_25',
    round: 4,
    roundTitle: 'Round 4 — Java Core Concepts & Memory',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is System.gc()?',
    expectedKeypoints: [
      'Method that requests the JVM to run garbage collection',
      'Only a hint/suggestion; JVM is NOT guaranteed to run GC immediately',
      'Calling it explicitly in production is considered an anti-pattern',
    ],
    modelAnswer:
      '`System.gc()` is a utility method used to request that the JVM initiate a garbage collection cycle. However, it is merely a hint or suggestion; the JVM cannot be forced to run GC immediately and may ignore the call. Explicitly calling `System.gc()` in production is an anti-pattern as it can trigger full-stop-the-world pauses.',
  },
  {
    id: 'java_core_26',
    round: 4,
    roundTitle: 'Round 4 — Java Core Concepts & Memory',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is the finalize() method?',
    expectedKeypoints: [
      'Protected method in `java.lang.Object` invoked by GC just before object reclamation',
      'Deprecated in Java 9 and marked for removal in newer Java versions',
      'Unpredictable execution timing and performance overhead',
      'Modern replacement: `try-with-resources` with `AutoCloseable` or `Cleaner` API',
    ],
    modelAnswer:
      'The `finalize()` method is a callback defined on `java.lang.Object` invoked by the garbage collector right before an unreachable object is collected, originally intended for releasing native resources. However, because its execution timing is unpredictable, prone to resurrection bugs, and causes performance degradation, it was deprecated in Java 9. Modern applications use `try-with-resources` (`AutoCloseable`) instead.',
  },

  // ==========================================
  // ROUND 5: Exception Handling ⭐⭐ (14 Questions)
  // ==========================================
  {
    id: 'java_ex_1',
    round: 5,
    roundTitle: 'Round 5 — Exception Handling',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is an exception?',
    expectedKeypoints: [
      'Abnormal condition or event that disrupts the normal flow of program execution',
      'Represented as an object subclassing `java.lang.Throwable`',
      'Can be caught and handled gracefully using `try-catch`',
    ],
    modelAnswer:
      'An exception in Java is an abnormal event or condition that occurs during program execution and disrupts the normal instruction flow. In Java, exceptions are represented as objects subclassing `java.lang.Exception` (which extends `java.lang.Throwable`), allowing developers to detect and recover from runtime errors gracefully.',
  },
  {
    id: 'java_ex_2',
    round: 5,
    roundTitle: 'Round 5 — Exception Handling',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is the difference between error and exception?',
    expectedKeypoints: [
      'Error: Irrecoverable serious system conditions (e.g., `OutOfMemoryError`, `StackOverflowError`), should not be caught by user code',
      'Exception: Recoverable conditions caused by program logic or external factors (e.g., `IOException`, `NullPointerException`), designed to be caught and handled',
      'Both extend `Throwable`',
    ],
    modelAnswer:
      'Difference between Error and Exception:\n1. Errors (`java.lang.Error`): Represent catastrophic system failures that an application should not attempt to catch (e.g., `OutOfMemoryError`, `StackOverflowError`, `VirtualMachineError`).\n2. Exceptions (`java.lang.Exception`): Represent conditions caused by code or external inputs that a reasonable application should catch and recover from (e.g., `SQLException`, `FileNotFoundException`).',
  },
  {
    id: 'java_ex_3',
    round: 5,
    roundTitle: 'Round 5 — Exception Handling',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is exception handling?',
    expectedKeypoints: [
      'Mechanism to handle runtime errors so normal program flow is maintained',
      'Keywords: `try`, `catch`, `finally`, `throw`, `throws`',
      'Prevents abrupt application crashes and logs actionable diagnostic traces',
    ],
    modelAnswer:
      'Exception handling is a structured mechanism in Java used to detect, intercept, and process runtime errors so that an application does not abruptly terminate. It utilizes five primary keywords: `try` (wraps risky code), `catch` (handles the error), `finally` (runs cleanup code), `throw` (explicitly triggers an exception), and `throws` (declares potential exceptions in method signatures).',
  },
  {
    id: 'java_ex_4',
    round: 5,
    roundTitle: 'Round 5 — Exception Handling',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What are checked exceptions?',
    expectedKeypoints: [
      'Exceptions checked by the compiler at compile-time',
      'Subclasses of `Exception` excluding `RuntimeException`',
      'Must be either caught via `try-catch` or declared via `throws`',
      'Examples: `IOException`, `SQLException`, `ClassNotFoundException`',
    ],
    modelAnswer:
      'Checked exceptions are exceptions that are checked by the Java compiler at compile-time. Any class that inherits from `java.lang.Exception` (excluding `RuntimeException` and its subclasses) is a checked exception. The programmer must explicitly handle them via a `try-catch` block or declare them in the method signature using the `throws` keyword (e.g., `IOException`, `SQLException`).',
  },
  {
    id: 'java_ex_5',
    round: 5,
    roundTitle: 'Round 5 — Exception Handling',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What are unchecked exceptions?',
    expectedKeypoints: [
      'Exceptions that occur at runtime and are NOT checked at compile-time',
      'Direct subclasses of `RuntimeException` and `Error`',
      'Not required to be caught or declared in `throws`',
      'Examples: `NullPointerException`, `ArithmeticException`, `ArrayIndexOutOfBoundsException`',
    ],
    modelAnswer:
      'Unchecked exceptions are exceptions that are not verified by the compiler during compilation. They inherit from `java.lang.RuntimeException` or `java.lang.Error`. They usually indicate programming errors or logic bugs (such as `NullPointerException`, `ArrayIndexOutOfBoundsException`, `ArithmeticException`) and do not mandate explicit handling in the code.',
  },
  {
    id: 'java_ex_6',
    round: 5,
    roundTitle: 'Round 5 — Exception Handling',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Checked vs unchecked exceptions?',
    expectedKeypoints: [
      'Compile-time check: Checked are verified by compiler; Unchecked are checked at runtime',
      'Inheritance: Checked extend `Exception`; Unchecked extend `RuntimeException`',
      'Handling requirement: Checked must be caught or declared; Unchecked do not require mandatory handling',
    ],
    modelAnswer:
      'Checked vs Unchecked Exceptions:\n1. Checking Phase: Checked exceptions are enforced by the compiler at compile time; Unchecked exceptions manifest at runtime.\n2. Hierarchy: Checked inherit from `java.lang.Exception`; Unchecked inherit from `java.lang.RuntimeException`.\n3. Mandatory Handling: Checked exceptions must be handled with `try-catch` or declared with `throws`; Unchecked exceptions can propagate freely without mandatory declarations.',
  },
  {
    id: 'java_ex_7',
    round: 5,
    roundTitle: 'Round 5 — Exception Handling',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is try-catch block?',
    expectedKeypoints: [
      '`try` block encloses code that may potentially throw an exception',
      '`catch` block handles the specific exception if one occurs within `try`',
      'Prevents program termination and permits recovery logic',
    ],
    modelAnswer:
      'A `try-catch` block is the primary construct used to handle exceptions in Java. The `try` block encloses the code statements that might throw an exception, and the associated `catch` block intercepts that exception type if thrown, executing fallback or error-recovery logic rather than crashing the program.',
  },
  {
    id: 'java_ex_8',
    round: 5,
    roundTitle: 'Round 5 — Exception Handling',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Can we have multiple catch blocks?',
    expectedKeypoints: [
      'Yes, a single `try` block can be followed by multiple `catch` blocks',
      'Order rule: Subclasses (more specific) MUST come before superclasses (more general)',
      'Placing `catch(Exception e)` before `catch(IOException e)` causes compile error (unreachable code)',
    ],
    modelAnswer:
      'Yes, a single `try` block can have multiple `catch` blocks to handle different types of exceptions separately. Crucially, catch blocks must be ordered from most specific subclass to most general superclass. If a generalized parent catch (like `catch (Exception e)`) is placed before a child catch (like `catch (IOException e)`), the compiler reports an unreachable code error.',
  },
  {
    id: 'java_ex_9',
    round: 5,
    roundTitle: 'Round 5 — Exception Handling',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is the finally block?',
    expectedKeypoints: [
      'Block following `try` or `catch` guaranteed to execute',
      'Used for resource cleanup (closing DB connections, file streams, network sockets)',
      'Executes whether an exception is thrown, caught, or unhandled',
    ],
    modelAnswer:
      'The `finally` block is an optional block attached to a `try` or `catch` block that is guaranteed to execute, regardless of whether an exception was thrown or caught. It is primarily used for deterministic cleanup of critical external resources such as file streams, JDBC connections, and sockets.',
  },
  {
    id: 'java_ex_10',
    round: 5,
    roundTitle: 'Round 5 — Exception Handling',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Does finally block always execute?',
    expectedKeypoints: [
      'Yes, under virtually all standard circumstances, even when `return` is executed in `try`/`catch`',
      'Exceptions where finally does NOT execute: `System.exit(0)`, JVM crash, fatal power failure, or infinite loop/deadlock inside `try`',
    ],
    modelAnswer:
      'The `finally` block almost always executes, even if a `return` statement is encountered in the `try` or `catch` block. The only rare exceptions where `finally` will not execute are: 1) Calling `System.exit()` which terminates the JVM process, 2) A JVM crash or hardware failure, or 3) An infinite loop or thread deadlock inside the `try` block.',
  },
  {
    id: 'java_ex_11',
    round: 5,
    roundTitle: 'Round 5 — Exception Handling',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Difference between throw and throws?',
    expectedKeypoints: [
      '`throw`: Keyword used inside a method body to explicitly trigger/raise an exception object (`throw new MyException();`)',
      '`throws`: Keyword used in method signature to declare exceptions that might be thrown by the method (`void test() throws IOException`)',
      '`throw` is followed by an instance; `throws` is followed by exception class names',
    ],
    modelAnswer:
      'Difference between `throw` and `throws`:\n1. Purpose: `throw` is used inside a method to explicitly instantiate and raise an exception; `throws` is used in a method declaration to notify callers that the method might throw certain exceptions.\n2. Syntax: `throw` is followed by an exception instance (`throw new IllegalArgumentException("Invalid");`); `throws` is followed by class names (`void readFile() throws IOException, SQLException`).',
  },
  {
    id: 'java_ex_12',
    round: 5,
    roundTitle: 'Round 5 — Exception Handling',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Can we throw an exception manually?',
    expectedKeypoints: [
      'Yes, using the `throw` keyword followed by an exception instance',
      'Example: `throw new RuntimeException("Custom error message");`',
      'Used for input validation and business rule violations',
    ],
    modelAnswer:
      'Yes, you can manually throw an exception in Java using the `throw` keyword followed by an instantiated `Throwable` object (e.g., `throw new IllegalArgumentException("Age cannot be negative");`). This is commonly used in business logic to fail fast when invalid data or illegal states are detected.',
  },
  {
    id: 'java_ex_13',
    round: 5,
    roundTitle: 'Round 5 — Exception Handling',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is custom exception?',
    expectedKeypoints: [
      'User-defined exception class tailored to specific application domain rules',
      'Created by extending `Exception` (for checked) or `RuntimeException` (for unchecked)',
      'Improves readability and error isolation in enterprise systems',
    ],
    modelAnswer:
      'A custom exception (user-defined exception) is a class created by a developer to represent domain-specific errors that are not adequately described by Java\'s built-in standard exceptions (e.g., `InsufficientBalanceException`, `UserNotFoundException`). They allow clean separation of business rule failures from low-level technical errors.',
  },
  {
    id: 'java_ex_14',
    round: 5,
    roundTitle: 'Round 5 — Exception Handling',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'How do you create a custom exception?',
    expectedKeypoints: [
      'Extend `Exception` (to create a checked exception) or `RuntimeException` (to create an unchecked exception)',
      'Provide constructors passing error messages or cause to `super(message)`',
      'Example code showing custom class definition and instantiation',
    ],
    modelAnswer:
      'To create a custom exception in Java:\n1. Create a class that extends `Exception` (for checked) or `RuntimeException` (for unchecked).\n2. Provide constructors delegating to the parent `super()`:\n```java\npublic class InsufficientFundsException extends Exception {\n    public InsufficientFundsException(String message) {\n        super(message);\n    }\n}\n```\n3. Throw it in business logic: `if (balance < amount) throw new InsufficientFundsException("Balance too low");`',
  },
];
