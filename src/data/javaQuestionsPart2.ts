import { JavaInterviewQuestion } from './javaInterviewQuestions';

export const JAVA_QUESTIONS_PART_2: JavaInterviewQuestion[] = [
  // ==========================================
  // ROUND 3: 🔥 OOPs — Most Important ⭐⭐⭐ (31 Questions)
  // ==========================================
  {
    id: 'java_oops_1',
    round: 3,
    roundTitle: 'Round 3 — OOPs — Object-Oriented Programming',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is OOP?',
    expectedKeypoints: [
      'Object-Oriented Programming paradigm',
      'Programs organized around "objects" (data and state) rather than functions/logic alone',
      'Models real-world entities with state (fields) and behavior (methods)',
      'Core goals: reusability, modularity, maintainability, and scalability',
    ],
    modelAnswer:
      'Object-Oriented Programming (OOP) is a programming paradigm organized around "objects" rather than actions, and data rather than procedural logic. In OOP, programs are constructed as collections of interacting objects that model real-world entities, bundling data (state) and behavior (methods) together to promote code reusability, modularity, and encapsulation.',
  },
  {
    id: 'java_oops_2',
    round: 3,
    roundTitle: 'Round 3 — OOPs — Object-Oriented Programming',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What are the four pillars of OOP?',
    expectedKeypoints: [
      'Encapsulation (bundling data and hiding internal state)',
      'Inheritance (deriving new classes from existing ones)',
      'Polymorphism (many forms — overloading and overriding)',
      'Abstraction (hiding implementation complexity and exposing essential features)',
    ],
    modelAnswer:
      'The four core pillars of Object-Oriented Programming are:\n1. Encapsulation: Bundling data and methods together while restricting direct access using private fields and public accessors.\n2. Inheritance: Deriving properties and behavior from an existing class to establish an "is-a" relationship.\n3. Polymorphism: Allowing entities to take on multiple forms through method overloading (compile-time) and method overriding (runtime).\n4. Abstraction: Hiding intricate internal implementation details and exposing only the essential interface to consumers.',
  },
  {
    id: 'java_oops_3',
    round: 3,
    roundTitle: 'Round 3 — OOPs — Object-Oriented Programming',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is a class?',
    expectedKeypoints: [
      'User-defined blueprint or template for creating objects',
      'Defines properties (variables/fields) and behaviors (methods)',
      'Logical entity that occupies no memory on heap until instantiated',
    ],
    modelAnswer:
      'A class in Java is a user-defined blueprint or prototype from which individual objects are created. It defines the state (instance variables) and behaviors (methods) that objects of that type will possess. A class is a logical template that occupies no heap memory until instantiated with the `new` keyword.',
  },
  {
    id: 'java_oops_4',
    round: 3,
    roundTitle: 'Round 3 — OOPs — Object-Oriented Programming',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is an object?',
    expectedKeypoints: [
      'Physical, runtime instance of a class',
      'Possesses state (fields), behavior (methods), and identity (memory address)',
      'Allocated in heap memory via `new` operator',
    ],
    modelAnswer:
      'An object is a basic runtime instance of a class. It represents a concrete entity with state (stored in fields), behavior (invoked via methods), and a distinct identity (unique memory address). In Java, objects are dynamically allocated in heap memory using the `new` operator.',
  },
  {
    id: 'java_oops_5',
    round: 3,
    roundTitle: 'Round 3 — OOPs — Object-Oriented Programming',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Class vs object?',
    expectedKeypoints: [
      'Class is a conceptual blueprint; object is a concrete instance',
      'Class is declared once with `class` keyword; objects are created multiple times with `new`',
      'Class occupies no heap memory; objects occupy allocated heap memory',
    ],
    modelAnswer:
      'Class vs Object:\n1. Nature: A class is a conceptual template or blueprint, whereas an object is a real-world physical instance created from that blueprint.\n2. Memory: A class declaration consumes only class metadata space (Metaspace), while each instantiated object consumes dedicated heap memory.\n3. Creation: A class is declared using the `class` keyword, while objects are instantiated using the `new` operator.',
  },
  {
    id: 'java_oops_6',
    round: 3,
    roundTitle: 'Round 3 — OOPs — Object-Oriented Programming',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is encapsulation?',
    expectedKeypoints: [
      'Wrapping data (variables) and code (methods) together into a single unit',
      'Data hiding by declaring variables `private`',
      'Controlled access via `public` getters and setters',
      'Enforces data validation and prevents direct unauthorized tampering',
    ],
    modelAnswer:
      'Encapsulation is the OOP mechanism of bundling fields and methods operating on that data into a single class while restricting direct external access to its internal state (data hiding). In Java, this is accomplished by making member variables `private` and exposing controlled `public` getter and setter methods that can enforce validation logic and invariants.',
  },
  {
    id: 'java_oops_7',
    round: 3,
    roundTitle: 'Round 3 — OOPs — Object-Oriented Programming',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is inheritance?',
    expectedKeypoints: [
      'Mechanism where a child class acquires fields and methods of a parent class',
      'Implements "is-a" relationship using the `extends` keyword',
      'Promotes code reuse, extensibility, and method overriding',
    ],
    modelAnswer:
      'Inheritance is the OOP mechanism by which a subclass (child class) inherits fields and methods from a superclass (parent class) using the `extends` keyword. It establishes an "is-a" relationship (e.g., Dog is an Animal), allowing code reusability and enabling polymorphic method overriding in subclasses.',
  },
  {
    id: 'java_oops_8',
    round: 3,
    roundTitle: 'Round 3 — OOPs — Object-Oriented Programming',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What are the types of inheritance?',
    expectedKeypoints: [
      'Single inheritance (Class B extends Class A)',
      'Multilevel inheritance (Class C extends Class B extends Class A)',
      'Hierarchical inheritance (Class B and Class C both extend Class A)',
      'Multiple inheritance (supported via Interfaces, not classes)',
      'Hybrid inheritance (combination, supported via Interfaces)',
    ],
    modelAnswer:
      'The common types of inheritance in object-oriented programming are:\n1. Single Inheritance: One child class inherits from one parent class.\n2. Multilevel Inheritance: A class inherits from a child class forming a chain (A -> B -> C).\n3. Hierarchical Inheritance: Multiple child classes inherit from a single parent class.\n4. Multiple Inheritance: One child class inherits from multiple parent classes (achieved in Java exclusively through `implements` with interfaces).\n5. Hybrid Inheritance: A combination of multiple inheritance types.',
  },
  {
    id: 'java_oops_9',
    round: 3,
    roundTitle: 'Round 3 — OOPs — Object-Oriented Programming',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Does Java support multiple inheritance?',
    expectedKeypoints: [
      'Java does NOT support multiple inheritance through classes (a class cannot `extends` more than one class)',
      'Java DOES support multiple inheritance through interfaces (`implements InterfaceA, InterfaceB`)',
      'Prevents Diamond Problem ambiguity',
    ],
    modelAnswer:
      'Java does NOT support multiple inheritance through classes—a class can extend only one superclass (`single inheritance`). However, Java DOES support multiple inheritance of type through interfaces, where a single class can implement multiple interfaces (`implements InterfaceA, InterfaceB, InterfaceC`).',
  },
  {
    id: 'java_oops_10',
    round: 3,
    roundTitle: 'Round 3 — OOPs — Object-Oriented Programming',
    category: 'Technical',
    difficulty: 'Medium',
    question: "Why doesn't Java support multiple inheritance through classes?",
    expectedKeypoints: [
      'The Diamond Problem: Ambiguity when two parents provide conflicting implementations of the same method',
      'Simplifies language design and memory layout',
      'Avoids pointer and constructor execution complexity seen in C++',
    ],
    modelAnswer:
      'Java prevents multiple inheritance of classes to avoid the "Diamond Problem". If class `D` were to extend classes `B` and `C`, both of which inherit from class `A` and override method `execute()`, the compiler would face ambiguity regarding which parent implementation `D` should inherit. By permitting multiple inheritance solely through interfaces, Java eliminates this state ambiguity while retaining flexibility.',
  },
  {
    id: 'java_oops_11',
    round: 3,
    roundTitle: 'Round 3 — OOPs — Object-Oriented Programming',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is polymorphism?',
    expectedKeypoints: [
      'Greek origin: "poly" (many) and "morph" (forms)',
      'Ability of an entity or method to exhibit different behaviors based on context or object type',
      'Allows a parent reference to hold child objects',
    ],
    modelAnswer:
      'Polymorphism is the OOP capability that allows an entity (such as a method, operator, or object reference) to take on multiple forms. It enables a single interface to represent different underlying forms, allowing a superclass reference variable to refer to any subclass object and invoke subclass-specific behavior.',
  },
  {
    id: 'java_oops_12',
    round: 3,
    roundTitle: 'Round 3 — OOPs — Object-Oriented Programming',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What are the types of polymorphism?',
    expectedKeypoints: [
      'Compile-time Polymorphism (Static Polymorphism / Early Binding) achieved via Method Overloading',
      'Runtime Polymorphism (Dynamic Polymorphism / Late Binding) achieved via Method Overriding',
    ],
    modelAnswer:
      'In Java, there are two primary types of polymorphism:\n1. Compile-Time (Static) Polymorphism: Resolved during compilation using method overloading or constructor overloading.\n2. Runtime (Dynamic) Polymorphism: Resolved during program execution using method overriding and dynamic method dispatch.',
  },
  {
    id: 'java_oops_13',
    round: 3,
    roundTitle: 'Round 3 — OOPs — Object-Oriented Programming',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is compile-time polymorphism?',
    expectedKeypoints: [
      'Method call resolution occurs at compile time based on parameter signatures',
      'Also known as static binding or early binding',
      'Achieved through method overloading within the same class',
    ],
    modelAnswer:
      'Compile-time polymorphism (also called static binding or early binding) occurs when the Java compiler resolves which specific method implementation to execute based on method name, argument count, and argument types at compile time. It is achieved through method overloading.',
  },
  {
    id: 'java_oops_14',
    round: 3,
    roundTitle: 'Round 3 — OOPs — Object-Oriented Programming',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is runtime polymorphism?',
    expectedKeypoints: [
      'Method call resolution occurs dynamically at runtime based on actual object instance in heap',
      'Also known as dynamic binding or late binding',
      'Achieved through method overriding in subclasses',
    ],
    modelAnswer:
      'Runtime polymorphism (also called dynamic binding or late binding) occurs when the method call is resolved at runtime based on the actual object instance created in heap memory, rather than the type of the reference variable. It is achieved through method overriding and dynamic method dispatch.',
  },
  {
    id: 'java_oops_15',
    round: 3,
    roundTitle: 'Round 3 — OOPs — Object-Oriented Programming',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is method overloading?',
    expectedKeypoints: [
      'Multiple methods in the same class with identical name but different parameter lists',
      'Difference in: number of parameters, types of parameters, or order of parameters',
      'Changing return type ALONE is not sufficient for overloading',
    ],
    modelAnswer:
      'Method overloading is the ability to define multiple methods with the exact same name within the same class, provided they have different method signatures (different number, types, or order of parameters). Note that altering the return type alone without altering the parameter list causes a compile error and is not valid overloading.',
  },
  {
    id: 'java_oops_16',
    round: 3,
    roundTitle: 'Round 3 — OOPs — Object-Oriented Programming',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is method overriding?',
    expectedKeypoints: [
      'Subclass provides a specific implementation of a method already defined in its superclass',
      'Method name, parameters, and return type (or covariant subtype) must be identical',
      'Annotated with `@Override`',
      'Cannot override `private`, `static`, or `final` methods',
    ],
    modelAnswer:
      'Method overriding occurs when a subclass provides its own specific implementation of a method that is already defined in its parent superclass. The method in the subclass must have the exact same name, arguments, and return type (or covariant return type), and cannot have a more restrictive access modifier. The `@Override` annotation is used to enforce compile-time checks.',
  },
  {
    id: 'java_oops_17',
    round: 3,
    roundTitle: 'Round 3 — OOPs — Object-Oriented Programming',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Overloading vs overriding?',
    expectedKeypoints: [
      'Scope: Overloading occurs in the same class; Overriding occurs across parent-child inheritance',
      'Signature: Overloading requires different parameters; Overriding requires identical parameters',
      'Binding: Overloading is compile-time (static); Overriding is runtime (dynamic)',
      'Return type: Overloading can have different return types; Overriding must have identical or covariant return type',
    ],
    modelAnswer:
      'Overloading vs Overriding:\n1. Class Relationship: Overloading happens within the same class; Overriding requires an inheritance hierarchy between superclass and subclass.\n2. Parameter Signatures: Overloading requires differing parameter lists; Overriding requires identical parameter lists.\n3. Resolution Time: Overloading is resolved at compile time; Overriding is resolved at runtime via dynamic dispatch.\n4. Keywords & Modifiers: Overriding cannot reduce access privileges or override `private`, `static`, or `final` methods.',
  },
  {
    id: 'java_oops_18',
    round: 3,
    roundTitle: 'Round 3 — OOPs — Object-Oriented Programming',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is abstraction?',
    expectedKeypoints: [
      'Hiding internal implementation details and displaying only essential features to the user',
      'Focuses on "what" an object does rather than "how" it does it',
      'Achieved in Java using abstract classes (0-100% abstraction) and interfaces (100% abstraction prior to default methods)',
    ],
    modelAnswer:
      'Abstraction is the principle of hiding internal implementation complexity and exposing only essential functionality to the outside world. It allows developers to interact with high-level contracts rather than low-level mechanics. In Java, abstraction is achieved using abstract classes and interfaces.',
  },
  {
    id: 'java_oops_19',
    round: 3,
    roundTitle: 'Round 3 — OOPs — Object-Oriented Programming',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'How is abstraction achieved in Java?',
    expectedKeypoints: [
      'Using Abstract Classes (0% to 100% partial or full abstraction)',
      'Using Interfaces (complete abstraction, contract definition)',
    ],
    modelAnswer:
      'Abstraction is achieved in Java in two ways:\n1. Abstract Classes: Classes declared with the `abstract` keyword that can contain both abstract methods (without bodies) and concrete methods (with bodies), providing partial abstraction (0% to 100%).\n2. Interfaces: Full contracts defining abstract method signatures that implementing classes must satisfy, supporting multiple inheritance of type.',
  },
  {
    id: 'java_oops_20',
    round: 3,
    roundTitle: 'Round 3 — OOPs — Object-Oriented Programming',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Abstract class vs interface?',
    expectedKeypoints: [
      'Inheritance: A class can extend only one abstract class, but implement multiple interfaces',
      'Methods: Abstract classes can have instance methods with state; Interfaces traditionally have abstract methods (plus default/static since Java 8, private since Java 9)',
      'Variables: Abstract classes can have non-final, non-static instance variables; Interface variables are implicitly `public static final`',
      'Constructors: Abstract classes have constructors; Interfaces cannot have constructors',
    ],
    modelAnswer:
      'Abstract Class vs Interface:\n1. Multiple Inheritance: A class can extend only one abstract class (`extends`), but can implement multiple interfaces (`implements`).\n2. State & Fields: Abstract classes can declare instance variables, constructors, and mutable state; Interfaces can only declare `public static final` constants.\n3. Purpose: An abstract class defines a base identity ("is-a") with shared state and helper code; an interface defines a contract of capabilities ("can-do").',
  },
  {
    id: 'java_oops_21',
    round: 3,
    roundTitle: 'Round 3 — OOPs — Object-Oriented Programming',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is an interface?',
    expectedKeypoints: [
      'Blueprint of a class containing abstract method contracts and constants',
      'Declared with `interface` keyword and implemented with `implements`',
      'Enforces loose coupling and multiple inheritance of type',
      'All fields are implicitly `public static final`',
    ],
    modelAnswer:
      'An interface in Java is a reference type that acts as a blueprint of behavior. It specifies what methods a implementing class must provide without prescribing how they must be implemented. All fields declared in an interface are implicitly `public static final`, and all methods are implicitly `public abstract` (unless marked `default` or `static`).',
  },
  {
    id: 'java_oops_22',
    round: 3,
    roundTitle: 'Round 3 — OOPs — Object-Oriented Programming',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Can an interface have methods with implementation?',
    expectedKeypoints: [
      'Yes, starting from Java 8 via `default` methods and `static` methods',
      'Starting from Java 9 via `private` methods for code reuse inside the interface',
      'Standard interface methods without keywords remain abstract',
    ],
    modelAnswer:
      'Yes! Starting with Java 8, interfaces can have concrete methods with bodies using:\n1. `default` methods: Instance methods with implementations that implementing classes inherit or can override.\n2. `static` methods: Utility methods belonging to the interface itself.\nStarting with Java 9, interfaces can also have `private` methods to share common helper logic between default methods.',
  },
  {
    id: 'java_oops_23',
    round: 3,
    roundTitle: 'Round 3 — OOPs — Object-Oriented Programming',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is an abstract method?',
    expectedKeypoints: [
      'Method declared without an implementation body (ends with semicolon `;`)',
      'Declared using the `abstract` keyword',
      'Must reside within an abstract class or interface',
      'Subclasses must override and provide an implementation unless they too are abstract',
    ],
    modelAnswer:
      'An abstract method is a method that has a signature (name, parameters, return type) but no body or implementation (ending with a semicolon instead of curly braces `{}`). It is declared with the `abstract` keyword and must reside in an abstract class or interface. Any concrete subclass extending that class is required to override and provide the implementation.',
  },
  {
    id: 'java_oops_24',
    round: 3,
    roundTitle: 'Round 3 — OOPs — Object-Oriented Programming',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Can we create an object of an abstract class?',
    expectedKeypoints: [
      'No, an abstract class cannot be directly instantiated using `new`',
      'Direct instantiation causes a compile-time error',
      'You can create instances of concrete subclasses or via anonymous inner classes',
    ],
    modelAnswer:
      'No, you cannot directly instantiate an abstract class using `new AbstractClass()`. Doing so results in a compilation error because an abstract class represents an incomplete blueprint. However, you can instantiate a concrete subclass that extends the abstract class, or create an instance using an anonymous inner class that implements all abstract methods.',
  },
  {
    id: 'java_oops_25',
    round: 3,
    roundTitle: 'Round 3 — OOPs — Object-Oriented Programming',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Can an interface have constructors?',
    expectedKeypoints: [
      'No, interfaces CANNOT have constructors',
      'Interfaces have no instance state (fields are static constants)',
      'Interfaces cannot be instantiated with `new`',
    ],
    modelAnswer:
      'No, an interface in Java cannot have constructors. Constructors are invoked to initialize instance state when an object is instantiated. Because interfaces cannot hold non-static instance state and cannot be directly instantiated with `new`, constructors are not permitted.',
  },
  {
    id: 'java_oops_26',
    round: 3,
    roundTitle: 'Round 3 — OOPs — Object-Oriented Programming',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is the super keyword?',
    expectedKeypoints: [
      'Reference variable used to refer to immediate parent class object',
      'Invokes parent class constructor: `super()`',
      'Accesses parent class overridden methods: `super.methodName()`',
      'Accesses parent class shadowed fields: `super.variableName`',
    ],
    modelAnswer:
      'The `super` keyword in Java is a reference variable used to refer directly to the immediate parent class object. It is used to:\n1. Invoke the superclass constructor (`super(args)`), which must be the first line of the child constructor.\n2. Access shadowed parent fields (`super.name`).\n3. Call overridden parent methods from the subclass (`super.display()`).',
  },
  {
    id: 'java_oops_27',
    round: 3,
    roundTitle: 'Round 3 — OOPs — Object-Oriented Programming',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is the this keyword?',
    expectedKeypoints: [
      'Reference variable referring to the current class instance/object',
      'Disambiguates instance variables from shadowed parameters: `this.name = name`',
      'Invokes overloaded constructor within the same class: `this(args)`',
      'Passes the current object as a parameter or returns `this` for method chaining',
    ],
    modelAnswer:
      'The `this` keyword is a reference variable referring to the current class object instance. It is commonly used to:\n1. Resolve variable name ambiguity between instance fields and method parameters (`this.id = id`).\n2. Invoke another constructor in the same class (`this(args)` constructor chaining).\n3. Pass the current instance as a method argument or return `this` for fluent builder patterns.',
  },
  {
    id: 'java_oops_28',
    round: 3,
    roundTitle: 'Round 3 — OOPs — Object-Oriented Programming',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Difference between this and super?',
    expectedKeypoints: [
      '`this` points to current class instance; `super` points to immediate parent class instance',
      '`this()` invokes an overloaded constructor in the same class; `super()` invokes parent constructor',
      'Both must be the first statement in a constructor if used, so they cannot be combined in the same constructor body',
    ],
    modelAnswer:
      'Difference between `this` and `super`:\n1. Reference: `this` points to the current object instance of the current class, while `super` references the immediate superclass object.\n2. Constructor Call: `this()` calls another overloaded constructor in the same class; `super()` calls the constructor of the parent class.\n3. Placement: Both `this()` and `super()` must appear as the very first statement in a constructor, meaning a constructor cannot call both simultaneously.',
  },
  {
    id: 'java_oops_29',
    round: 3,
    roundTitle: 'Round 3 — OOPs — Object-Oriented Programming',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is constructor chaining?',
    expectedKeypoints: [
      'Calling one constructor from another constructor in sequence',
      'Within same class via `this()`',
      'Across inheritance hierarchy via `super()`',
      'Eliminates duplicate initialization logic across constructors',
    ],
    modelAnswer:
      'Constructor chaining is the practice of calling one constructor from another within the same class or across a class hierarchy. Within the same class, it is achieved using `this(...)` to delegate to a more comprehensive constructor. Across an inheritance hierarchy, subclass constructors invoke `super(...)` to ensure the parent class fields are initialized before the child class initializes its own fields.',
  },
  {
    id: 'java_oops_30',
    round: 3,
    roundTitle: 'Round 3 — OOPs — Object-Oriented Programming',
    category: 'Technical',
    difficulty: 'Hard',
    question: 'What is method hiding?',
    expectedKeypoints: [
      'Occurs when a subclass declares a `static` method with the same signature as a `static` method in the superclass',
      'Static methods cannot be overridden; they are hidden',
      'Resolution is decided at compile-time by the reference type, not at runtime by object instance',
    ],
    modelAnswer:
      'Method hiding occurs when a subclass declares a `static` method with the exact same signature as a `static` method in its superclass. Unlike instance method overriding (which uses dynamic runtime dispatch), static methods belong to the class, so method call resolution is bound at compile time based on the reference type. The parent static method is hidden, not overridden.',
  },
  {
    id: 'java_oops_31',
    round: 3,
    roundTitle: 'Round 3 — OOPs — Object-Oriented Programming',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is dynamic method dispatch?',
    expectedKeypoints: [
      'Mechanism by which a call to an overridden method is resolved at runtime rather than compile-time',
      'Underpins runtime polymorphism in Java',
      'Superclass reference points to subclass object: `Animal a = new Dog(); a.makeSound();`',
      'JVM inspects actual object in heap to execute overridden method',
    ],
    modelAnswer:
      'Dynamic method dispatch is the mechanism by which an invocation of an overridden instance method is resolved at runtime rather than at compile time. When a superclass reference variable refers to a subclass object (e.g., `Parent p = new Child()`), the JVM examines the actual object instance located on the heap at runtime and executes `Child`\'s overridden method. This is the cornerstone of runtime polymorphism.',
  },
];
