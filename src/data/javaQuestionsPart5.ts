import { JavaInterviewQuestion } from './javaInterviewQuestions';

export const JAVA_QUESTIONS_PART_5: JavaInterviewQuestion[] = [
  // ==========================================
  // ROUND 7: Multithreading Basics ⭐⭐ (18 Questions)
  // ==========================================
  {
    id: 'java_thread_1',
    round: 7,
    roundTitle: 'Round 7 — Multithreading Basics',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is a thread?',
    expectedKeypoints: [
      'Lightweight sub-process, smallest unit of execution within a program',
      'Has its own program counter (PC), thread stack, and local variables',
      'Shares common heap memory and process resources with other threads in the same process',
    ],
    modelAnswer:
      'A thread in Java is a lightweight execution path within a program, representing the smallest unit of CPU scheduling. Each thread maintains its own call stack, registers, and program counter, but shares heap memory, method area, and opened system resources with other threads within the same process.',
  },
  {
    id: 'java_thread_2',
    round: 7,
    roundTitle: 'Round 7 — Multithreading Basics',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is multithreading?',
    expectedKeypoints: [
      'Concurrent execution of two or more threads to maximize CPU core utilization',
      'Non-blocking background tasks (e.g., UI responsiveness, parallel network requests)',
      'Improves application throughput and responsiveness',
    ],
    modelAnswer:
      'Multithreading is a concurrency feature that allows concurrent execution of two or more parts of a program for maximum utilization of CPU processing power. In Java, multithreading enables background operations (such as file I/O or background data processing) to execute concurrently without freezing user interfaces or blocking other critical operations.',
  },
  {
    id: 'java_thread_3',
    round: 7,
    roundTitle: 'Round 7 — Multithreading Basics',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What are the two ways to create a thread in Java?',
    expectedKeypoints: [
      '1. Extending `java.lang.Thread` class and overriding `run()`',
      '2. Implementing `java.lang.Runnable` interface and passing it to a `Thread` instance',
      '(Additionally: implementing `Callable<V>` with `ExecutorService` for returning futures)',
    ],
    modelAnswer:
      'The two classic ways to create a thread in Java are:\n1. Extending the `Thread` class: Subclass `Thread` and override its `run()` method.\n2. Implementing the `Runnable` interface: Implement `public void run()`, then pass the `Runnable` instance into `new Thread(runnable).start()`.\n(Implementing `Callable<T>` and submitting to an `ExecutorService` is the preferred modern alternative when return values or checked exceptions are required).',
  },
  {
    id: 'java_thread_4',
    round: 7,
    roundTitle: 'Round 7 — Multithreading Basics',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Thread class vs Runnable interface?',
    expectedKeypoints: [
      'Inheritance: Extending Thread prevents extending any other class; implementing Runnable leaves class free to extend other classes',
      'Separation of concerns: Runnable separates the task logic from the thread runner mechanism',
      'Reusability: A single Runnable can be reused across ThreadPools / ExecutorService',
      'Best practice: Implementing Runnable is preferred',
    ],
    modelAnswer:
      'Thread class vs Runnable interface:\n1. Multiple Inheritance: Because Java does not support multiple class inheritance, extending `Thread` prevents extending another base class. Implementing `Runnable` keeps the class hierarchy open.\n2. Separation of Concerns: `Runnable` separates the business task logic from the execution mechanics of the thread.\n3. Thread Pools: `Runnable` tasks can be directly submitted to an `ExecutorService` pool; `Thread` subclasses cannot be pooled as cleanly.',
  },
  {
    id: 'java_thread_5',
    round: 7,
    roundTitle: 'Round 7 — Multithreading Basics',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is the life cycle of a thread?',
    expectedKeypoints: [
      'New: Thread object instantiated, not yet started',
      'Runnable: Ready for CPU execution or currently executing in OS scheduler',
      'Blocked: Waiting for a monitor lock to enter/re-enter a synchronized block',
      'Waiting: Waiting indefinitely for another thread via `wait()` or `join()`',
      'Timed Waiting: Waiting for a specified time via `sleep(ms)`, `wait(ms)`, `join(ms)`',
      'Terminated: Run method completed execution or thrown unhandled exception',
    ],
    modelAnswer:
      'A thread in Java transitions through six states defined in `Thread.State`:\n1. NEW: Thread is created but `start()` has not yet been called.\n2. RUNNABLE: Thread is eligible for execution or currently running.\n3. BLOCKED: Waiting to acquire a monitor lock to enter a synchronized block/method.\n4. WAITING: Waiting indefinitely for another thread to notify (e.g. `wait()`, `join()`).\n5. TIMED_WAITING: Waiting for a specified timeout (e.g. `sleep(ms)`, `wait(ms)`).\n6. TERMINATED: Thread has finished executing its `run()` method or terminated with an error.',
  },
  {
    id: 'java_thread_6',
    round: 7,
    roundTitle: 'Round 7 — Multithreading Basics',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is start() method?',
    expectedKeypoints: [
      'Method of `Thread` class that registers thread with the OS thread scheduler',
      'Allocates a new call stack for the thread',
      'Internally invokes the thread\'s `run()` method asynchronously on a separate thread',
    ],
    modelAnswer:
      'The `start()` method of `java.lang.Thread` transitions a newly created thread into the RUNNABLE state. It registers the thread with the operating system\'s native thread scheduler, allocates a new call stack, and asynchronously triggers the execution of the thread\'s `run()` method in that new thread.',
  },
  {
    id: 'java_thread_7',
    round: 7,
    roundTitle: 'Round 7 — Multithreading Basics',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Difference between start() and run() method?',
    expectedKeypoints: [
      '`start()` creates a new separate thread and executes `run()` asynchronously on that new thread',
      '`run()` called directly behaves like a normal synchronous method on the current calling thread (no new thread created)',
      'Calling `start()` more than once throws `IllegalThreadStateException`',
    ],
    modelAnswer:
      'Difference between `start()` and `run()`:\n1. Execution Thread: Calling `start()` creates a brand-new operating system thread that executes `run()` concurrently. Calling `run()` directly merely executes the method synchronously within the current thread\'s call stack without spawning a new thread.\n2. Invocations: Calling `start()` twice on the same thread instance throws `IllegalThreadStateException`; `run()` can be invoked directly multiple times like any ordinary method.',
  },
  {
    id: 'java_thread_8',
    round: 7,
    roundTitle: 'Round 7 — Multithreading Basics',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is sleep() method?',
    expectedKeypoints: [
      'Static method of `Thread` class: `Thread.sleep(milliseconds)`',
      'Suspends currently executing thread for specified duration (TIMED_WAITING)',
      'Does NOT release acquired monitor locks',
      'Throws `InterruptedException` if interrupted while sleeping',
    ],
    modelAnswer:
      '`Thread.sleep(long millis)` is a static method that pauses the execution of the currently running thread for a specified duration, placing it into the TIMED_WAITING state. Crucially, `sleep()` does NOT release any monitor locks currently held by the thread. It throws `InterruptedException` if another thread interrupts it while asleep.',
  },
  {
    id: 'java_thread_9',
    round: 7,
    roundTitle: 'Round 7 — Multithreading Basics',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is join() method?',
    expectedKeypoints: [
      'Instance method on `Thread` (`t.join()`)',
      'Causes current calling thread to pause and wait until thread `t` completes execution',
      'Used for coordinating completion order between dependent threads',
      'Throws `InterruptedException`',
    ],
    modelAnswer:
      'The `join()` method on a `Thread` instance causes the currently running thread to block and wait until the target thread finishes executing its `run()` method. For example, if thread `A` calls `threadB.join()`, thread `A` enters WAITING state until `threadB` terminates. It allows deterministic synchronization of interdependent parallel tasks.',
  },
  {
    id: 'java_thread_10',
    round: 7,
    roundTitle: 'Round 7 — Multithreading Basics',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is synchronization?',
    expectedKeypoints: [
      'Mechanism that coordinates the access of multiple concurrent threads to shared resources',
      'Prevents thread interference and memory consistency errors',
      'Enforces mutual exclusion using intrinsic object monitor locks',
    ],
    modelAnswer:
      'Synchronization in Java is the capability to control the access of multiple threads to any shared resource. It enforces mutual exclusion, guaranteeing that only one thread can execute a critical section of code at any given time, thereby preventing data corruption and memory consistency anomalies.',
  },
  {
    id: 'java_thread_11',
    round: 7,
    roundTitle: 'Round 7 — Multithreading Basics',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Why is synchronization needed?',
    expectedKeypoints: [
      'Prevents race conditions on shared mutable data',
      'Guarantees data consistency and visibility across CPU caches',
      'Avoids thread interference where concurrent updates overwrite each other',
    ],
    modelAnswer:
      'Synchronization is required in multithreaded environments because when multiple threads concurrently read and modify shared mutable state without coordination, thread interference and race conditions occur. Synchronization guarantees atomicity and visibility across CPU core caches, ensuring deterministic and correct state.',
  },
  {
    id: 'java_thread_12',
    round: 7,
    roundTitle: 'Round 7 — Multithreading Basics',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is synchronized block vs synchronized method?',
    expectedKeypoints: [
      'Scope: Synchronized method locks the entire method; synchronized block locks only a specific critical section',
      'Lock object: Method implicitly locks `this` (or `Class` if static); block can lock any arbitrary object monitor (`synchronized(lockObject)`)',
      'Granularity & Performance: Synchronized blocks offer finer-grained control and reduce thread contention',
    ],
    modelAnswer:
      'Synchronized Block vs Synchronized Method:\n1. Granularity: A synchronized method locks the entire body of the method; a synchronized block locks only the few critical statements requiring mutual exclusion.\n2. Lock Target: A synchronized instance method always locks `this`; a synchronized block can acquire a lock on any custom monitor object (`synchronized(lock) { ... }`).\n3. Performance: Synchronized blocks minimize the duration locks are held, reducing thread contention.',
  },
  {
    id: 'java_thread_13',
    round: 7,
    roundTitle: 'Round 7 — Multithreading Basics',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is a race condition?',
    expectedKeypoints: [
      'Undesirable situation occurring when multiple threads access and mutate shared data concurrently',
      'Outcome depends on non-deterministic timing/interleaving of thread execution',
      'Resolved using synchronization, locks, or atomic variables (`AtomicInteger`)',
    ],
    modelAnswer:
      'A race condition occurs when two or more threads access shared data concurrently, and the final state depends on the unpredictable order and timing of thread scheduling. For example, if two threads increment a shared counter (`count++`) without synchronization, read-modify-write operations can overlap, resulting in lost updates.',
  },
  {
    id: 'java_thread_14',
    round: 7,
    roundTitle: 'Round 7 — Multithreading Basics',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is a deadlock?',
    expectedKeypoints: [
      'Situation where two or more threads are blocked forever, each waiting for a lock held by the other',
      'Example: Thread 1 holds Lock A, wants Lock B; Thread 2 holds Lock B, wants Lock A',
      'Four conditions for deadlock: Mutual Exclusion, Hold and Wait, No Preemption, Circular Wait',
    ],
    modelAnswer:
      'A deadlock is a situation where two or more threads are permanently blocked, each waiting to acquire a lock that is currently held by another thread in the group. For example: Thread 1 holds Lock A and requests Lock B, while Thread 2 holds Lock B and requests Lock A. Neither thread can proceed, freezing the application.',
  },
  {
    id: 'java_thread_15',
    round: 7,
    roundTitle: 'Round 7 — Multithreading Basics',
    category: 'Technical',
    difficulty: 'Hard',
    question: 'How do you prevent deadlock?',
    expectedKeypoints: [
      'Lock ordering: Always acquire multiple locks in a strict consistent global sequence',
      'Lock timeout: Use `tryLock(timeout)` from `java.util.concurrent.locks.ReentrantLock` instead of intrinsic synchronization',
      'Avoid holding multiple locks simultaneously whenever possible',
    ],
    modelAnswer:
      'Deadlocks can be prevented using several design strategies:\n1. Lock Ordering: Ensure that all threads in the system always acquire locks in the exact same predefined hierarchical order (e.g., always Lock A before Lock B).\n2. Lock Timeout: Use `ReentrantLock.tryLock()` with a timeout so a thread backs off and releases held locks if a subsequent lock cannot be acquired in time.\n3. Minimize Lock Scope: Avoid holding nested locks or calling alien methods inside locked blocks.',
  },
  {
    id: 'java_thread_16',
    round: 7,
    roundTitle: 'Round 7 — Multithreading Basics',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is thread safety?',
    expectedKeypoints: [
      'Code behaves correctly and consistently when executed by multiple concurrent threads without external synchronization',
      'Achieved via: Immutability, Synchronization (`synchronized`, `ReentrantLock`), Atomic types (`AtomicInteger`), or Concurrent Collections (`ConcurrentHashMap`)',
    ],
    modelAnswer:
      'Thread safety means that a class or method behaves correctly and preserves its invariants when accessed concurrently by multiple threads, without requiring additional synchronization by the caller. It can be achieved through immutability, thread confinement (`ThreadLocal`), mutual exclusion (`synchronized`, `Lock`), or atomic variables (`java.util.concurrent.atomic`).',
  },
  {
    id: 'java_thread_17',
    round: 7,
    roundTitle: 'Round 7 — Multithreading Basics',
    category: 'Technical',
    difficulty: 'Hard',
    question: 'What is volatile keyword?',
    expectedKeypoints: [
      'Ensures visibility of variable changes across multiple threads',
      'Forces reads/writes directly from main memory rather than thread-local CPU caches',
      'Prevents instruction reordering around volatile reads/writes (Happens-Before relationship)',
      'Provides visibility, NOT atomicity (does not make `count++` thread-safe)',
    ],
    modelAnswer:
      'The `volatile` keyword guarantees memory visibility for a variable across threads. It instructs the JVM and CPU to read and write the variable directly from/to main memory instead of caching it in thread-local CPU registers or L1/L2 caches. It also establishes a happens-before memory barrier preventing instruction reordering. Note that `volatile` ensures visibility, but does not guarantee atomicity for compound operations like `i++`.',
  },
  {
    id: 'java_thread_18',
    round: 7,
    roundTitle: 'Round 7 — Multithreading Basics',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is Executor Framework?',
    expectedKeypoints: [
      'High-level concurrency framework introduced in Java 5 in `java.util.concurrent`',
      'Decouples task submission from thread management and execution using ThreadPools',
      'Factory methods: `Executors.newFixedThreadPool()`, `newCachedThreadPool()`, `newSingleThreadExecutor()`',
      'Avoids the high overhead of manually creating and destroying threads repeatedly',
    ],
    modelAnswer:
      'The Executor Framework (`java.util.concurrent`) is a high-level concurrency abstraction that decouples task submission from thread creation and execution. Instead of manually instantiating `new Thread()`, tasks are submitted as `Runnable` or `Callable` to an `ExecutorService` managing a thread pool (e.g., `Executors.newFixedThreadPool(10)`). This reuses existing threads, reduces context-switching overhead, and manages thread lifecycle cleanly.',
  },

  // ==========================================
  // ROUND 8: Java 8 Features — Modern Java ⭐⭐⭐ (17 Questions)
  // ==========================================
  {
    id: 'java_j8_1',
    round: 8,
    roundTitle: 'Round 8 — Java 8 Features — Modern Java',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What are the main features of Java 8?',
    expectedKeypoints: [
      'Lambda Expressions and Functional Interfaces',
      'Stream API for declarative collection pipelines',
      'Default and Static methods in interfaces',
      'Optional class to mitigate NullPointerExceptions',
      'Method references (`::`)',
      'New Date and Time API (`java.time`)',
      'Nashorn JavaScript engine and Metaspace replacing PermGen',
    ],
    modelAnswer:
      'Java 8 was a watershed release that introduced functional programming capabilities to Java. Its key features are:\n1. Lambda Expressions (concise anonymous functions),\n2. Functional Interfaces and `@FunctionalInterface`,\n3. Stream API (declarative functional processing of collections),\n4. Interface Default and Static Methods,\n5. Method References (`ClassName::method`),\n6. `Optional` class to handle nullability safely,\n7. Modern Date and Time API (`java.time.LocalDate`), and\n8. Replacement of PermGen with Metaspace.',
  },
  {
    id: 'java_j8_2',
    round: 8,
    roundTitle: 'Round 8 — Java 8 Features — Modern Java',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is a Lambda Expression?',
    expectedKeypoints: [
      'Anonymous function without name, return type, or access modifier',
      'Syntax: `(parameters) -> { body }`',
      'Can be passed as an argument to methods or assigned to functional interface variables',
      'Eliminates verbose anonymous inner classes',
    ],
    modelAnswer:
      'A Lambda Expression is an anonymous function in Java that does not possess a method name, access modifier, or explicit return type declaration. It is written using the arrow syntax: `(parameters) -> { body }`. Lambdas provide a clear and concise way to implement single-method functional interfaces without creating cumbersome anonymous inner classes.',
  },
  {
    id: 'java_j8_3',
    round: 8,
    roundTitle: 'Round 8 — Java 8 Features — Modern Java',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Why do we use lambda expressions?',
    expectedKeypoints: [
      'Concise and expressive code (reduces boilerplate by 70%+)',
      'Enables functional programming idioms in Java',
      'Works seamlessly with the Stream API for parallel and declarative data filtering',
      'Improves readability and developer productivity',
    ],
    modelAnswer:
      'We use lambda expressions to:\n1. Drastically reduce boilerplate code compared to anonymous inner classes.\n2. Enable functional programming paradigms in Java.\n3. Express computations declaratively when working with collections via the Stream API.\n4. Facilitate parallel processing and pass behaviors as method arguments.',
  },
  {
    id: 'java_j8_4',
    round: 8,
    roundTitle: 'Round 8 — Java 8 Features — Modern Java',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is a Functional Interface?',
    expectedKeypoints: [
      'Interface that contains EXACTLY ONE abstract method (Single Abstract Method - SAM)',
      'Can have any number of default or static methods',
      'Annotated optionally with `@FunctionalInterface` for compiler validation',
      'Target type for lambda expressions and method references',
    ],
    modelAnswer:
      'A Functional Interface is an interface that declares exactly one abstract method (often called a Single Abstract Method or SAM interface). It can have multiple `default` or `static` methods. Although optional, marking it with `@FunctionalInterface` instructs the compiler to verify that only one abstract method exists. Functional interfaces serve as the target types for lambda expressions.',
  },
  {
    id: 'java_j8_5',
    round: 8,
    roundTitle: 'Round 8 — Java 8 Features — Modern Java',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Can you name some built-in functional interfaces?',
    expectedKeypoints: [
      '`Predicate<T>`: `boolean test(T t)`',
      '`Function<T, R>`: `R apply(T t)`',
      '`Consumer<T>`: `void accept(T t)`',
      '`Supplier<T>`: `T get()`',
      '`UnaryOperator<T>`, `BinaryOperator<T>`, `BiFunction<T, U, R>`',
    ],
    modelAnswer:
      'Key built-in functional interfaces in `java.util.function` include:\n1. `Predicate<T>`: Evaluates a boolean condition on input `T`.\n2. `Function<T, R>`: Transforms input of type `T` into output of type `R`.\n3. `Consumer<T>`: Accepts input `T` and performs an action, returning `void`.\n4. `Supplier<T>`: Takes no arguments and supplies a result of type `T`.\n5. `BiFunction<T, U, R>`, `UnaryOperator<T>`, and `BinaryOperator<T>`.',
  },
  {
    id: 'java_j8_6',
    round: 8,
    roundTitle: 'Round 8 — Java 8 Features — Modern Java',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is Predicate?',
    expectedKeypoints: [
      'Functional interface in `java.util.function`',
      'Single abstract method: `boolean test(T t)`',
      'Used for conditional filtering (e.g. `stream.filter(p)`), returns boolean',
      'Supports default methods `and()`, `or()`, `negate()` for chaining',
    ],
    modelAnswer:
      '`Predicate<T>` is a functional interface in `java.util.function` that represents a boolean-valued function of one argument. Its abstract method is `boolean test(T t)`. It is commonly used for filtering data streams (e.g., `Predicate<Integer> isEven = n -> n % 2 == 0;`), and supports composable methods like `.and()`, `.or()`, and `.negate()`.',
  },
  {
    id: 'java_j8_7',
    round: 8,
    roundTitle: 'Round 8 — Java 8 Features — Modern Java',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is Function?',
    expectedKeypoints: [
      'Functional interface in `java.util.function`',
      'Single abstract method: `R apply(T t)`',
      'Accepts an argument of type `T` and returns a result of type `R`',
      'Used for mapping and transformation operations in Streams (`stream.map(...)`)',
    ],
    modelAnswer:
      '`Function<T, R>` is a functional interface that accepts one argument of type `T` and produces a result of type `R`. Its abstract method is `R apply(T t)`. It is widely used in the Stream API\'s `.map()` method to transform objects from one representation to another (e.g., `Function<String, Integer> stringLength = String::length;`).',
  },
  {
    id: 'java_j8_8',
    round: 8,
    roundTitle: 'Round 8 — Java 8 Features — Modern Java',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is Consumer?',
    expectedKeypoints: [
      'Functional interface in `java.util.function`',
      'Single abstract method: `void accept(T t)`',
      'Accepts a single input argument and performs an operation with no return value',
      'Commonly used in `forEach(Consumer<T>)` operations',
    ],
    modelAnswer:
      '`Consumer<T>` is a functional interface that represents an operation that accepts a single input argument of type `T` and returns no result (`void`). Its abstract method is `void accept(T t)`. It is typically used for side effects such as printing, updating UI, or saving to a database, as seen in `list.forEach(System.out::println)`.',
  },
  {
    id: 'java_j8_9',
    round: 8,
    roundTitle: 'Round 8 — Java 8 Features — Modern Java',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is Supplier?',
    expectedKeypoints: [
      'Functional interface in `java.util.function`',
      'Single abstract method: `T get()`',
      'Takes no arguments and returns a value of type `T`',
      'Used for lazy evaluation and factory creation (`Optional.orElseGet(Supplier)`)',
    ],
    modelAnswer:
      '`Supplier<T>` is a functional interface that takes no input arguments and produces a result of type `T`. Its abstract method is `T get()`. It is heavily used for lazy instantiation, factory object creation, and in `Optional.orElseGet(() -> computeDefault())`.',
  },
  {
    id: 'java_j8_10',
    round: 8,
    roundTitle: 'Round 8 — Java 8 Features — Modern Java',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is Stream API?',
    expectedKeypoints: [
      'Introduced in `java.util.stream` for declarative processing of sequences of elements',
      'Does not store data; conveys elements from a source (Collection, Array, I/O)',
      'Functional in nature: operations do not mutate the underlying data source',
      'Supports pipeline chaining with lazy evaluation and easy parallelism via `parallelStream()`',
    ],
    modelAnswer:
      'The Stream API (`java.util.stream`) is a powerful framework introduced in Java 8 for processing sequences of elements declaratively. A Stream is not a data structure—it does not store data, but instead conveys elements from a source (such as a Collection or Array) through a pipeline of computational steps without mutating the source. Streams support lazy evaluation and effortless parallel execution via `parallelStream()`.',
  },
  {
    id: 'java_j8_11',
    round: 8,
    roundTitle: 'Round 8 — Java 8 Features — Modern Java',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Difference between Collection and Stream?',
    expectedKeypoints: [
      'Data storage: Collection is an in-memory data structure storing elements; Stream is a computational engine conveying elements',
      'Mutation: Collection can add/remove elements; Stream cannot mutate elements',
      'Consumption: Collection can be iterated multiple times; Stream is consumed once and cannot be reused',
      'Evaluation: Collection is eager; Stream is lazily evaluated',
    ],
    modelAnswer:
      'Difference between Collection and Stream:\n1. Storage: A Collection is an in-memory data structure that holds and stores data; a Stream does not store data and only processes it on the fly.\n2. Reusability: A Collection can be traversed multiple times; a Stream can only be consumed once—subsequent attempts throw `IllegalStateException`.\n3. Evaluation: Collections are eagerly evaluated; Streams are lazily evaluated (intermediate operations execute only when a terminal operation is invoked).\n4. Modification: Collections allow adding/removing elements; Streams do not modify the original data source.',
  },
  {
    id: 'java_j8_12',
    round: 8,
    roundTitle: 'Round 8 — Java 8 Features — Modern Java',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What are intermediate operations?',
    expectedKeypoints: [
      'Stream operations that transform a stream into another stream',
      'Lazy in nature: not executed until a terminal operation is invoked',
      'Examples: `filter()`, `map()`, `sorted()`, `distinct()`, `limit()`, `skip()`, `flatMap()`',
    ],
    modelAnswer:
      'Intermediate operations are stream pipeline operations that return a new Stream, allowing operations to be chained together. Crucially, intermediate operations are lazy—they perform no work until a terminal operation is invoked on the pipeline. Examples include `filter()`, `map()`, `flatMap()`, `distinct()`, `sorted()`, `limit()`, and `skip()`.',
  },
  {
    id: 'java_j8_13',
    round: 8,
    roundTitle: 'Round 8 — Java 8 Features — Modern Java',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What are terminal operations?',
    expectedKeypoints: [
      'Operations that trigger the execution of the stream pipeline and produce a non-stream result or side effect',
      'Closes the stream pipeline; stream cannot be reused after terminal operation',
      'Examples: `collect()`, `forEach()`, `count()`, `reduce()`, `findFirst()`, `anyMatch()`, `toArray()`',
    ],
    modelAnswer:
      'Terminal operations are operations that close the stream pipeline and produce a concrete result (such as a Collection, primitive, boolean, or Optional) or a side effect (such as printing). Calling a terminal operation triggers the evaluation of all preceding lazy intermediate operations. Examples include `collect()`, `forEach()`, `reduce()`, `count()`, `min()`, `max()`, and `anyMatch()`.',
  },
  {
    id: 'java_j8_14',
    round: 8,
    roundTitle: 'Round 8 — Java 8 Features — Modern Java',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is Optional?',
    expectedKeypoints: [
      'Container object in `java.util.Optional` that may or may not contain a non-null value',
      'Mitigates ubiquitous `NullPointerException` (NPE) errors',
      'Methods: `isPresent()`, `ifPresent()`, `orElse()`, `orElseGet()`, `orElseThrow()`, `map()`',
      'Should be used primarily as method return types, not as class fields',
    ],
    modelAnswer:
      '`Optional<T>` is a container object introduced in Java 8 to represent the presence or absence of a non-null value. It provides an explicit API to handle possible missing values without returning `null`, dramatically reducing `NullPointerException` bugs. Core methods include `isPresent()`, `ifPresent(Consumer)`, `orElse(defaultVal)`, `orElseGet(Supplier)`, and `orElseThrow()`.',
  },
  {
    id: 'java_j8_15',
    round: 8,
    roundTitle: 'Round 8 — Java 8 Features — Modern Java',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is a method reference?',
    expectedKeypoints: [
      'Compact shorthand syntax for a lambda expression that simply calls an existing method by name',
      'Syntax uses double colon operator: `::`',
      'Four kinds: Reference to static method (`Math::max`), Reference to instance method of particular object (`System.out::println`), Reference to instance method of arbitrary object (`String::toUpperCase`), Reference to constructor (`ArrayList::new`)',
    ],
    modelAnswer:
      'A method reference is a shorthand syntax for a lambda expression that simply invokes an existing named method without adding extra logic. It uses the `::` (double colon) operator. The four forms are:\n1. Static method reference: `Math::max` (equivalent to `(a, b) -> Math.max(a, b)`)\n2. Instance method of an existing object: `System.out::println`\n3. Instance method of an arbitrary object of a particular type: `String::toUpperCase`\n4. Constructor reference: `ArrayList::new`.',
  },
  {
    id: 'java_j8_16',
    round: 8,
    roundTitle: 'Round 8 — Java 8 Features — Modern Java',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is the difference between map() and filter()?',
    expectedKeypoints: [
      '`filter()`: Takes `Predicate<T>`, selects elements that satisfy the condition, does not transform element types, stream size may decrease',
      '`map()`: Takes `Function<T, R>`, transforms every element into a new value/type, stream size remains identical',
    ],
    modelAnswer:
      'Difference between map() and filter():\n1. Purpose: `filter()` is used for conditional selection (eliminating elements); `map()` is used for element transformation (converting one object form into another).\n2. Functional Interface: `filter()` takes a `Predicate<T>` returning boolean; `map()` takes a `Function<T, R>` returning a transformed result `R`.\n3. Output Count: `filter()` can return fewer elements than the input stream; `map()` preserves the exact number of elements in the stream.',
  },
  {
    id: 'java_j8_17',
    round: 8,
    roundTitle: 'Round 8 — Java 8 Features — Modern Java',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is a default method in an interface?',
    expectedKeypoints: [
      'Method declared in an interface using the `default` keyword with a concrete implementation body',
      'Provides backward compatibility: allows adding new methods to interfaces without breaking existing implementing classes',
      'Implementing classes inherit the default implementation or can choose to override it',
      'Resolving conflicts: if two interfaces provide the same default method, implementing class must override and resolve ambiguity explicitly',
    ],
    modelAnswer:
      'A default method in an interface is a method declared with the `default` keyword that provides a concrete implementation body directly inside the interface. Introduced in Java 8, default methods enable backward compatibility: API designers can add new methods to existing interfaces (such as `forEach` or `stream` to `Collection`) without breaking existing classes that implement those interfaces. Implementing classes inherit the default behavior unless they explicitly override it.',
  },
];
