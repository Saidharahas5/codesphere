import { JavaInterviewQuestion } from './javaInterviewQuestions';

export const JAVA_QUESTIONS_PART_4: JavaInterviewQuestion[] = [
  // ==========================================
  // ROUND 6: Collections Framework — Very Important ⭐⭐⭐ (26 Questions)
  // ==========================================
  {
    id: 'java_coll_1',
    round: 6,
    roundTitle: 'Round 6 — Collections Framework',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is the Java Collection Framework?',
    expectedKeypoints: [
      'Unified architecture in `java.util` for representing and manipulating collections of objects',
      'Consists of Interfaces (List, Set, Queue, Map), Concrete Implementations (ArrayList, HashSet, HashMap), and Algorithms (Collections.sort)',
      'Provides high performance, type safety with Generics, and reusability',
    ],
    modelAnswer:
      'The Java Collections Framework (JCF) is a unified architecture in `java.util` designed to store and manipulate groups of objects. It provides standard Interfaces (such as `Collection`, `List`, `Set`, `Queue`, and `Map`), concrete Implementations (like `ArrayList`, `LinkedList`, `HashSet`, `TreeSet`, `HashMap`), and utility Algorithms (such as sorting, searching, and shuffling in `java.util.Collections`).',
  },
  {
    id: 'java_coll_2',
    round: 6,
    roundTitle: 'Round 6 — Collections Framework',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Difference between Array and Collection?',
    expectedKeypoints: [
      'Size: Arrays have fixed size defined at creation; Collections are dynamically resizable',
      'Types: Arrays hold both primitives and objects; Collections store only objects (autoboxing primitives)',
      'Built-in operations: Collections offer rich methods (add, remove, contains, iterator) and algorithms',
    ],
    modelAnswer:
      'Difference between Array and Collection:\n1. Size: Arrays are fixed in size and cannot grow or shrink once allocated; Collections are dynamically resizable and grow automatically.\n2. Data Types: Arrays can store both primitives and objects; Collections can only store objects (primitives are autoboxed into their wrapper types).\n3. Feature Set: Collections provide rich API methods (`add`, `remove`, `containsAll`, `stream`) and ready-made algorithms, whereas arrays require manual indexing.',
  },
  {
    id: 'java_coll_3',
    round: 6,
    roundTitle: 'Round 6 — Collections Framework',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is the Collection interface?',
    expectedKeypoints: [
      'Root interface of the collection hierarchy (excluding `Map`) in `java.util`',
      'Extends `Iterable<E>` allowing enhanced for-loops and iterators',
      'Defines fundamental contracts: `size()`, `isEmpty()`, `add()`, `remove()`, `contains()`, `iterator()`, `clear()`',
    ],
    modelAnswer:
      'The `Collection` interface (`java.util.Collection`) is the root interface in the primary collection hierarchy. It extends `Iterable` and defines core methods shared by all basic collection types like `List`, `Set`, and `Queue`, such as `add()`, `remove()`, `size()`, `isEmpty()`, `contains()`, and `iterator()`. Note that `Map` does not inherit from `Collection`.',
  },
  {
    id: 'java_coll_4',
    round: 6,
    roundTitle: 'Round 6 — Collections Framework',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is the Collections class?',
    expectedKeypoints: [
      'Utility class in `java.util` containing only `static` methods',
      'Operates on or returns collections',
      'Provides sorting (`Collections.sort()`), searching (`Collections.binarySearch()`), synchronization wrappers (`synchronizedList()`), and unmodifiable views',
    ],
    modelAnswer:
      'The `Collections` class (`java.util.Collections`) is a utility class consisting exclusively of static methods that operate on or return collections. It provides static algorithms such as `Collections.sort()`, `Collections.binarySearch()`, `Collections.reverse()`, `Collections.shuffle()`, and thread-safe wrapper methods like `Collections.synchronizedMap()`.',
  },
  {
    id: 'java_coll_5',
    round: 6,
    roundTitle: 'Round 6 — Collections Framework',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Difference between Collection and Collections?',
    expectedKeypoints: [
      'Collection is an INTERFACE that represents a group of objects',
      'Collections is a concrete UTILITY CLASS containing static helper methods',
      '`Collection` has child interfaces like `List`, `Set`; `Collections` contains methods like `.sort()`, `.reverse()`',
    ],
    modelAnswer:
      'Difference between Collection and Collections:\n1. Nature: `Collection` is an interface at the root of the collection hierarchy; `Collections` is a concrete utility class.\n2. Purpose: `Collection` defines methods that all concrete collections must implement; `Collections` contains static helper functions to sort, search, synchronize, and manipulate collections.',
  },
  {
    id: 'java_coll_6',
    round: 6,
    roundTitle: 'Round 6 — Collections Framework',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is List?',
    expectedKeypoints: [
      'Ordered collection (sequence) extending `Collection`',
      'Maintains insertion order',
      'Allows duplicate elements and multiple `null` elements',
      'Provides positional index-based access (`get(index)`, `set(index, val)`)',
    ],
    modelAnswer:
      'A `List` in Java is an ordered collection (also known as a sequence) that extends `Collection`. It preserves the exact insertion order of elements, permits duplicate elements, allows multiple `null` entries, and enables precise zero-indexed access using methods like `get(int index)` and `add(int index, E element)`.',
  },
  {
    id: 'java_coll_7',
    round: 6,
    roundTitle: 'Round 6 — Collections Framework',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is ArrayList?',
    expectedKeypoints: [
      'Resizable dynamic array implementation of the `List` interface',
      'Provides fast O(1) random access via index',
      'Slow O(N) insertion/deletion in middle due to element shifts',
      'Grows by 50% (newCapacity = oldCapacity + (oldCapacity >> 1)) when threshold is reached',
    ],
    modelAnswer:
      '`ArrayList` is a dynamic resizable array implementation of the `List` interface. It stores elements internally in an `Object[]` array. It offers fast O(1) time complexity for random element retrieval via `get(index)`, but O(n) performance for insertions or deletions in the middle because existing elements must be shifted. When full, it grows its capacity by 50%.',
  },
  {
    id: 'java_coll_8',
    round: 6,
    roundTitle: 'Round 6 — Collections Framework',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is LinkedList?',
    expectedKeypoints: [
      'Doubly-linked list implementation of `List` and `Deque` interfaces',
      'Each element is a Node containing data, `next`, and `prev` pointers',
      'Fast O(1) insertion and deletion at ends without memory shifts',
      'Slow O(N) sequential access for indexed retrieval',
    ],
    modelAnswer:
      '`LinkedList` is an implementation of both the `List` and `Deque` interfaces backed by a doubly-linked list structure. Each element is encapsulated in a `Node` object containing the item payload, a `next` pointer, and a `prev` pointer. It provides O(1) insertion and deletion at the head and tail, but requires O(n) sequential traversal to access an element by index.',
  },
  {
    id: 'java_coll_9',
    round: 6,
    roundTitle: 'Round 6 — Collections Framework',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'ArrayList vs LinkedList?',
    expectedKeypoints: [
      'Underlying data structure: Dynamic array vs Doubly-linked list',
      'Access speed: ArrayList is O(1) random access; LinkedList is O(N) traversal',
      'Insertion/Deletion: ArrayList is O(N) due to shifts; LinkedList is O(1) if pointer is known',
      'Memory overhead: LinkedList consumes more memory due to node pointer references',
    ],
    modelAnswer:
      'ArrayList vs LinkedList:\n1. Structure: `ArrayList` uses a contiguous dynamic array; `LinkedList` uses doubly-linked node objects with `prev` and `next` pointers.\n2. Access Time: `ArrayList` offers O(1) random access; `LinkedList` requires O(n) sequential traversal.\n3. Insertion/Deletion: `ArrayList` requires shifting elements (O(n)); `LinkedList` modifies pointers in O(1) at the ends.\n4. Memory: `LinkedList` has higher memory overhead because every entry requires an extra Node object with two reference pointers.',
  },
  {
    id: 'java_coll_10',
    round: 6,
    roundTitle: 'Round 6 — Collections Framework',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is Set?',
    expectedKeypoints: [
      'Collection that does NOT allow duplicate elements',
      'Models the mathematical set abstraction',
      'At most one `null` element allowed in implementations like `HashSet`',
      'Primary implementations: `HashSet`, `LinkedHashSet`, `TreeSet`',
    ],
    modelAnswer:
      'A `Set` is a collection that cannot contain duplicate elements. It models the mathematical set abstraction. In Java, adding a duplicate item to a `Set` returns `false` without inserting the duplicate. Common implementations include `HashSet` (unordered, O(1)), `LinkedHashSet` (insertion-ordered), and `TreeSet` (sorted in natural/custom order, O(log N)).',
  },
  {
    id: 'java_coll_11',
    round: 6,
    roundTitle: 'Round 6 — Collections Framework',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is HashSet?',
    expectedKeypoints: [
      'Set implementation backed internally by a `HashMap`',
      'Does not guarantee iteration order (elements may shuffle across resizes)',
      'Offers O(1) average time complexity for add, remove, and contains',
      'Allows a single `null` element; not synchronized',
    ],
    modelAnswer:
      '`HashSet` is a hash table-based implementation of the `Set` interface, internally backed by a `HashMap` where the set elements serve as the map keys and a dummy dummy `PRESENT` object acts as the value. It provides constant O(1) time complexity for search, insertion, and deletion on average, permits a single `null` element, and provides no ordering guarantees.',
  },
  {
    id: 'java_coll_12',
    round: 6,
    roundTitle: 'Round 6 — Collections Framework',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is TreeSet?',
    expectedKeypoints: [
      'NavigableSet implementation backed by a Red-Black Tree (TreeMap)',
      'Elements stored in ascending sorted order (natural ordering or via `Comparator`)',
      'Guarantees O(log N) time for add, remove, contains',
      'Does NOT allow `null` elements (throws `NullPointerException`)',
    ],
    modelAnswer:
      '`TreeSet` is an implementation of `NavigableSet` backed internally by a Red-Black self-balancing binary search tree (`TreeMap`). Elements are stored in sorted order according to their natural ordering (`Comparable`) or a specified `Comparator`. Operations like `add()`, `remove()`, and `contains()` run in O(log n) time. It does not permit `null` values.',
  },
  {
    id: 'java_coll_13',
    round: 6,
    roundTitle: 'Round 6 — Collections Framework',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'HashSet vs TreeSet?',
    expectedKeypoints: [
      'Internal structure: Hash table vs Red-Black Tree',
      'Ordering: HashSet has no order; TreeSet is sorted',
      'Time complexity: HashSet is O(1); TreeSet is O(log N)',
      'Null support: HashSet allows one `null`; TreeSet does not allow `null`',
    ],
    modelAnswer:
      'HashSet vs TreeSet:\n1. Ordering: `HashSet` has no ordering guarantee; `TreeSet` sorts elements in natural or comparator-defined order.\n2. Time Complexity: `HashSet` is O(1) average for add/remove/contains; `TreeSet` is O(log n).\n3. Implementation: `HashSet` uses a hash table (`HashMap`); `TreeSet` uses a self-balancing Red-Black Tree (`TreeMap`).\n4. Null Handling: `HashSet` allows a single `null`; `TreeSet` throws `NullPointerException` on `null`.',
  },
  {
    id: 'java_coll_14',
    round: 6,
    roundTitle: 'Round 6 — Collections Framework',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Difference between List and Set?',
    expectedKeypoints: [
      'Duplicates: List allows duplicates; Set forbids duplicates',
      'Ordering: List is ordered by insertion index; Set (like HashSet) is unordered',
      'Access: List provides positional index access (`get(i)`); Set requires iterator or for-each loop',
      'Null values: List allows multiple `null`s; Set allows at most one `null`',
    ],
    modelAnswer:
      'Difference between List and Set:\n1. Duplicates: `List` allows duplicate elements; `Set` guarantees unique elements.\n2. Order: `List` preserves insertion order and allows index-based access (`get(0)`); `Set` does not guarantee index-based ordering (except `LinkedHashSet` which maintains insertion order and `TreeSet` which maintains sorted order).\n3. Nulls: `List` allows multiple null elements; `Set` allows at most one null (and `TreeSet` forbids null).',
  },
  {
    id: 'java_coll_15',
    round: 6,
    roundTitle: 'Round 6 — Collections Framework',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is Map?',
    expectedKeypoints: [
      'Object that maps key-value pairs (K, V)',
      'Keys must be unique; values can be duplicated',
      'Does not extend `Collection` interface, but is part of JCF',
      'Core methods: `put(k, v)`, `get(k)`, `remove(k)`, `keySet()`, `values()`, `entrySet()`',
    ],
    modelAnswer:
      'A `Map` in Java is an object that maps unique keys to values. A map cannot contain duplicate keys; each key can map to at most one value. Although part of the Java Collections Framework, the `Map` interface does not extend `Collection`. Key implementations include `HashMap`, `LinkedHashMap`, `TreeMap`, and `ConcurrentHashMap`.',
  },
  {
    id: 'java_coll_16',
    round: 6,
    roundTitle: 'Round 6 — Collections Framework',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is HashMap?',
    expectedKeypoints: [
      'Hash table-based implementation of `Map` interface',
      'Stores data in key-value pairs using hashing',
      'Allows one `null` key and multiple `null` values',
      'Unsynchronized and unordered, providing O(1) average lookup',
    ],
    modelAnswer:
      '`HashMap` is an unsynchronized, hash table-based implementation of the `Map` interface. It stores entries as key-value pairs, allows one `null` key and multiple `null` values, and provides average O(1) performance for `get()` and `put()` operations based on the key\'s `hashCode()`. It does not guarantee any specific iteration order.',
  },
  {
    id: 'java_coll_17',
    round: 6,
    roundTitle: 'Round 6 — Collections Framework',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is TreeMap?',
    expectedKeypoints: [
      'Red-Black Tree based implementation of `NavigableMap`',
      'Keys are sorted in natural order or by custom `Comparator`',
      'O(log N) time for `get()`, `put()`, `remove()`',
      'Does NOT permit `null` keys (throws `NullPointerException`)',
    ],
    modelAnswer:
      '`TreeMap` is a Red-Black Tree-based implementation of the `NavigableMap` interface. It stores key-value pairs in sorted order according to the natural ordering of keys or an explicit `Comparator` supplied at instantiation. It guarantees O(log n) performance for operations and does not allow `null` keys.',
  },
  {
    id: 'java_coll_18',
    round: 6,
    roundTitle: 'Round 6 — Collections Framework',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'HashMap vs TreeMap?',
    expectedKeypoints: [
      'Ordering: HashMap has no order; TreeMap is sorted by keys',
      'Time complexity: HashMap is O(1) average; TreeMap is O(log N)',
      'Null key: HashMap allows 1 `null` key; TreeMap forbids `null` keys',
      'Underlying structure: Array of buckets (LinkedList/RB Tree) vs Red-Black Tree',
    ],
    modelAnswer:
      'HashMap vs TreeMap:\n1. Sorting: `HashMap` maintains no ordering; `TreeMap` sorts keys in natural or custom comparator order.\n2. Performance: `HashMap` is O(1) average; `TreeMap` is O(log n).\n3. Null Keys: `HashMap` allows a single `null` key; `TreeMap` throws a `NullPointerException` on `null` keys.\n4. Implementation: `HashMap` uses hashing over an array of buckets; `TreeMap` uses a balanced Red-Black tree.',
  },
  {
    id: 'java_coll_19',
    round: 6,
    roundTitle: 'Round 6 — Collections Framework',
    category: 'Technical',
    difficulty: 'Hard',
    question: 'How does HashMap work internally?',
    expectedKeypoints: [
      'Array of `Node<K,V>` buckets (initial capacity 16, default load factor 0.75)',
      'Index formula: `index = (n - 1) & hash(key)`',
      'Collision resolution: LinkedList chaining initially',
      'Treeification: When a bucket reaches 8 nodes (TREEIFY_THRESHOLD) and capacity >= 64, it converts to a Red-Black Tree (O(log N))',
    ],
    modelAnswer:
      'Internally, `HashMap` consists of an array of `Node<K,V>` buckets:\n1. Hashing: When `put(key, value)` is called, the key\'s hash is computed and combined: `index = (n - 1) & hash`.\n2. Insertion: If the bucket is empty, a new node is inserted. If a collision occurs (matching hash), it traverses the bucket using `.equals()`.\n3. Treeification (Java 8+): If more than 8 elements collide in a single bucket and total table capacity is at least 64, the linked list converts to a balanced Red-Black Tree, improving worst-case lookup from O(n) to O(log n).\n4. Resizing: When total elements exceed `capacity * loadFactor` (default 16 * 0.75 = 12), the bucket array doubles in size and entries are rehashed.',
  },
  {
    id: 'java_coll_20',
    round: 6,
    roundTitle: 'Round 6 — Collections Framework',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is collision in HashMap?',
    expectedKeypoints: [
      'Occurs when two distinct keys produce the identical bucket index `(n - 1) & hash`',
      'Handled via Separate Chaining (LinkedList of nodes at that bucket)',
      'Nodes in same bucket are checked for equality via `key.equals()`',
      'Treeification converts chain to Red-Black Tree when threshold exceeds 8',
    ],
    modelAnswer:
      'A hash collision occurs when two distinct keys yield hash values that calculate to the exact same bucket index in the internal array. In Java, collisions are resolved via Separate Chaining. Multiple entries at that bucket index are chained together as a linked list (or Red-Black tree once the bucket length reaches 8). During lookups, Java traverses the bucket comparing keys using `key.equals()`.',
  },
  {
    id: 'java_coll_21',
    round: 6,
    roundTitle: 'Round 6 — Collections Framework',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Difference between HashMap and HashTable?',
    expectedKeypoints: [
      'Synchronization: HashMap is non-synchronized (not thread-safe); Hashtable is synchronized (thread-safe, legacy)',
      'Nulls: HashMap allows one null key and multiple null values; Hashtable allows no null keys or values',
      'Performance: HashMap is faster; Hashtable suffers lock contention overhead',
      'Modern replacement for Hashtable: `ConcurrentHashMap`',
    ],
    modelAnswer:
      'Difference between HashMap and Hashtable:\n1. Thread Safety: `HashMap` is unsynchronized and not thread-safe; `Hashtable` synchronizes every method, making it thread-safe but slow due to contention.\n2. Nulls: `HashMap` allows one `null` key and multiple `null` values; `Hashtable` throws `NullPointerException` on any `null` key or value.\n3. Modern Usage: `Hashtable` is an obsolete legacy class from Java 1.0; concurrent code should use `ConcurrentHashMap` instead.',
  },
  {
    id: 'java_coll_22',
    round: 6,
    roundTitle: 'Round 6 — Collections Framework',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is an Iterator?',
    expectedKeypoints: [
      'Interface in `java.util` used to traverse collection elements sequentially',
      'Methods: `hasNext()`, `next()`, `remove()`',
      'Allows safe element removal during iteration without throwing `ConcurrentModificationException`',
      'Unidirectional forward-only traversal',
    ],
    modelAnswer:
      'An `Iterator` is an interface in `java.util` that provides a standardized way to traverse elements of any `Collection` one by one. Its primary methods are `hasNext()` (checks for remaining elements), `next()` (retrieves the next element), and `remove()` (safely removes the current element from the collection during traversal without causing `ConcurrentModificationException`).',
  },
  {
    id: 'java_coll_23',
    round: 6,
    roundTitle: 'Round 6 — Collections Framework',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Iterator vs ListIterator?',
    expectedKeypoints: [
      'Scope: Iterator works on any Collection (Set, List, Queue); ListIterator works ONLY on Lists',
      'Direction: Iterator is forward-only; ListIterator is bi-directional (`hasPrevious()`, `previous()`)',
      'Operations: Iterator can only read and remove; ListIterator can also `add()` and `set()` elements',
    ],
    modelAnswer:
      'Iterator vs ListIterator:\n1. Applicability: `Iterator` can traverse any `Collection` (List, Set, Queue); `ListIterator` can only traverse `List` implementations.\n2. Direction: `Iterator` traverses in forward direction only; `ListIterator` is bidirectional with `previous()` and `hasPrevious()`.\n3. Manipulation: `Iterator` can only remove elements (`remove()`); `ListIterator` can add, replace (`set()`), and inspect element indices (`nextIndex()`, `previousIndex()`).',
  },
  {
    id: 'java_coll_24',
    round: 6,
    roundTitle: 'Round 6 — Collections Framework',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is Comparable?',
    expectedKeypoints: [
      'Interface in `java.lang` used to define the natural ordering of a class',
      'Defines single method: `public int compareTo(T o)`',
      'Implemented directly by the class being sorted (e.g., `String`, `Integer`, `Employee implements Comparable<Employee>`)',
    ],
    modelAnswer:
      '`Comparable` is an interface found in `java.lang` used to define the default "natural ordering" of objects of a class. The class itself implements `Comparable<T>` and overrides the single method `int compareTo(T other)`. It returns a negative number if `this < other`, 0 if equal, and a positive number if `this > other`.',
  },
  {
    id: 'java_coll_25',
    round: 6,
    roundTitle: 'Round 6 — Collections Framework',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is Comparator?',
    expectedKeypoints: [
      'Interface in `java.util` used to define multiple custom sorting sequences',
      'Defines method: `int compare(T o1, T o2)`',
      'Implemented as an external separate class, lambda, or anonymous class without modifying the original domain entity',
    ],
    modelAnswer:
      '`Comparator` is an interface in `java.util` used to define custom, alternate sorting sequences for objects. Unlike `Comparable`, the class being sorted does not need to be modified. A separate comparator implements `int compare(T o1, T o2)`. Multiple comparators can be defined for the same class (e.g., sort by name, sort by salary).',
  },
  {
    id: 'java_coll_26',
    round: 6,
    roundTitle: 'Round 6 — Collections Framework',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Comparable vs Comparator?',
    expectedKeypoints: [
      'Package: Comparable is in `java.lang`; Comparator is in `java.util`',
      'Method: Comparable uses `compareTo(T o)`; Comparator uses `compare(T o1, T o2)`',
      'Sorting flexibility: Comparable provides a single natural sort order; Comparator enables multiple custom sort strategies',
      'Class modification: Comparable requires modifying the domain class; Comparator does not require modifying the domain class',
    ],
    modelAnswer:
      'Comparable vs Comparator:\n1. Modification: `Comparable` requires modifying the class itself (`implements Comparable<T>`); `Comparator` is defined externally without altering the target class.\n2. Method Signature: `Comparable` defines `compareTo(obj)` (1 parameter); `Comparator` defines `compare(obj1, obj2)` (2 parameters).\n3. Flexibility: `Comparable` provides a single natural sort order; `Comparator` provides multiple customizable sort criteria (e.g., sorting by age, name, date) using lambdas like `Comparator.comparing(Employee::getSalary)`.',
  },
];
