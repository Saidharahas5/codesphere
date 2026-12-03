import { CppInterviewQuestion } from './cppInterviewQuestions';

export const CPP_QUESTIONS_PART_2: CppInterviewQuestion[] = [
  // ==========================================
  // ROUND 3: 🔥 OOP Questions — Very Important ⭐⭐⭐ (24 Questions)
  // ==========================================
  {
    id: 'cpp-oop-1',
    round: 3,
    roundTitle: 'Round 3 — OOP Questions — Very Important ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is OOP?',
    expectedKeypoints: [
      'Object-Oriented Programming is a programming paradigm organized around real-world objects rather than actions and logic alone.',
      'Four core pillars: Encapsulation, Abstraction, Inheritance, and Polymorphism.',
      'Aims to improve modularity, code reusability, extensibility, and maintainability.',
    ],
    modelAnswer:
      "Object-Oriented Programming (OOP) is a software design paradigm where programs are structured around objects rather than functions and sequential logic. An object bundles both state (data/attributes) and behavior (member functions/methods). OOP's four founding pillars are Encapsulation (data hiding), Abstraction (hiding implementation complexity), Inheritance (hierarchical reuse), and Polymorphism (uniform interfaces for differing underlying forms). This structure makes large codebases modular, testable, and maintainable.",
  },
  {
    id: 'cpp-oop-2',
    round: 3,
    roundTitle: 'Round 3 — OOP Questions — Very Important ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is a class?',
    expectedKeypoints: [
      'A blueprint, prototype, or user-defined type from which individual objects are instantiated.',
      'Encapsulates member variables (state) and member functions (behavior).',
      'By default, members of a class in C++ are private (unlike struct where they are public).',
    ],
    modelAnswer:
      "A class is a user-defined blueprint or template that defines the structure and behavior of objects. It specifies the data members (variables) and member functions (methods) that every instance created from the class will possess. In C++, class members default to `private` access specifier unless declared `public` or `protected`, providing natural data hiding.",
  },
  {
    id: 'cpp-oop-3',
    round: 3,
    roundTitle: 'Round 3 — OOP Questions — Very Important ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is an object?',
    expectedKeypoints: [
      'An instance of a class that occupies tangible memory.',
      'Has state (values of its member variables), behavior (member functions), and identity (its memory address).',
    ],
    modelAnswer:
      "An object is a concrete, physical instance of a class created in memory at runtime. While a class is purely an abstract definition that consumes no storage (aside from type metadata), an object occupies a specific block of memory (on either the stack or the heap) and holds actual values for the class's member variables. For example, if `Car` is a class, `Car myBMW;` is an instantiated object.",
  },
  {
    id: 'cpp-oop-4',
    round: 3,
    roundTitle: 'Round 3 — OOP Questions — Very Important ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Class vs object?',
    expectedKeypoints: [
      'Class is a logical definition/blueprint; Object is a physical instance with memory allocated.',
      'Class does not occupy memory (until static members or instances exist); Object takes memory based on its member variables and alignment.',
      'One class can be instantiated into countless individual objects.',
    ],
    modelAnswer:
      "The key differences are:\n1. Concept: A class is an abstract definition/data type; an object is a concrete runtime instance of that type.\n2. Memory: Defining a class allocates no instance memory; instantiating an object allocates RAM on the stack or heap to store its data members.\n3. Cardinality: A class is defined once in code; multiple objects can be instantiated from that single blueprint, each with independent internal states.",
  },
  {
    id: 'cpp-oop-5',
    round: 3,
    roundTitle: 'Round 3 — OOP Questions — Very Important ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is encapsulation?',
    expectedKeypoints: [
      'Bundling data members and the member functions that operate on them within a single unit (class).',
      'Data hiding: restricting direct access to internal components using access specifiers (`private`, `protected`, `public`).',
      'Prevents unauthorized mutation and ensures object state invariants remain valid.',
    ],
    modelAnswer:
      "Encapsulation is the OOP principle of bundling data attributes and member functions that manipulate those attributes into a single unit (a class), while shielding the internal state from direct external modification. In C++, this is achieved via access specifiers:\n- `private`: Accessible only within the class itself.\n- `protected`: Accessible within the class and derived classes.\n- `public`: Accessible by any caller.\nGetters and setters are provided to validate and maintain the object's internal invariant integrity.",
  },
  {
    id: 'cpp-oop-6',
    round: 3,
    roundTitle: 'Round 3 — OOP Questions — Very Important ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is abstraction?',
    expectedKeypoints: [
      'Displaying only essential features of an object while hiding internal implementation details and complexity from the user.',
      'Achieved in C++ via abstract classes (pure virtual functions), interfaces, and clean public APIs.',
      "Example: Using `std::sort()` or calling an engine's `start()` without needing to know internal register/piston mechanics.",
    ],
    modelAnswer:
      "Abstraction is the practice of exposing only relevant, high-level interfaces to the outside world while hiding internal complexity and background implementation details. In C++, abstraction is implemented using:\n1. Classes with private implementation members and clear public APIs.\n2. Abstract classes with pure virtual functions (`virtual void draw() = 0;`), allowing consumers to interact with general concepts without depending on concrete implementation specifics.",
  },
  {
    id: 'cpp-oop-7',
    round: 3,
    roundTitle: 'Round 3 — OOP Questions — Very Important ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is inheritance?',
    expectedKeypoints: [
      'Mechanism by which a child/derived class inherits properties and behaviors (data and methods) from a parent/base class.',
      'Models the \"IS-A\" relationship (e.g., Dog is an Animal).',
      'Promotes code reusability, modularity, and hierarchical classification.',
    ],
    modelAnswer:
      "Inheritance is a fundamental OOP mechanism where a new class (derived or child class) inherits member variables and member functions from an existing class (base or parent class). It models an 'IS-A' relationship (e.g., `Car` is a `Vehicle`). In C++, inheritance can be declared as `public`, `protected`, or `private`, altering the visibility of base members in the derived class. It enables extensive code reuse and polymorphic class hierarchies.",
  },
  {
    id: 'cpp-oop-8',
    round: 3,
    roundTitle: 'Round 3 — OOP Questions — Very Important ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What are the types of inheritance?',
    expectedKeypoints: [
      'Single Inheritance: One derived class from one base class.',
      'Multiple Inheritance: One derived class from multiple base classes.',
      'Multilevel Inheritance: A class derived from another derived class (chain).',
      'Hierarchical Inheritance: Multiple derived classes from one base class.',
      'Hybrid Inheritance: Combination of two or more inheritance types (can lead to the diamond problem).',
    ],
    modelAnswer:
      "C++ supports five distinct types of inheritance:\n1. Single Inheritance: Child inherits from one Parent (`class B : public A`).\n2. Multiple Inheritance: Child inherits from two or more distinct Parents (`class C : public A, public B`).\n3. Multilevel Inheritance: Class chain inheritance (`A -> B -> C`).\n4. Hierarchical Inheritance: Multiple children inherit from one common Parent (`B : public A` and `C : public A`).\n5. Hybrid Inheritance: A combination of multiple and hierarchical inheritance, typically forming a diamond structure.",
  },
  {
    id: 'cpp-oop-9',
    round: 3,
    roundTitle: 'Round 3 — OOP Questions — Very Important ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Does C++ support multiple inheritance?',
    expectedKeypoints: [
      'Yes, unlike Java and C#, C++ natively supports multiple inheritance where a class can inherit from more than one base class.',
      'Syntax: `class Child : public ParentA, public ParentB { ... };`',
      'Introduces complexities such as ambiguity (duplicate member names) and the diamond problem, resolved using virtual inheritance.',
    ],
    modelAnswer:
      "Yes, C++ natively supports multiple inheritance. A class can inherit state and methods from more than one base class simultaneously. For example:\n```cpp\nclass Smartphone : public Camera, public Phone {\n};\n```\nWhile powerful, multiple inheritance introduces potential naming ambiguities when both base classes define identical method names, and it leads to the infamous 'Diamond Problem' when both parents inherit from a shared grandparent. C++ resolves this using `virtual` inheritance.",
  },
  {
    id: 'cpp-oop-10',
    round: 3,
    roundTitle: 'Round 3 — OOP Questions — Very Important ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is polymorphism?',
    expectedKeypoints: [
      'Greek origin meaning \"many forms\": ability of a single interface or function name to exhibit different behaviors depending on the context or object.',
      'Two primary types in C++: Compile-Time (Static) Polymorphism and Run-Time (Dynamic) Polymorphism.',
    ],
    modelAnswer:
      "Polymorphism, derived from the Greek word for 'many forms', allows an entity—such as a function, operator, or object pointer—to exhibit different behaviors based on the context. In C++, polymorphism allows a base class pointer or reference (`Shape*`) to point to different derived objects (`Circle`, `Rectangle`) and invoke their specialized behavior uniformly (`shape->draw();`).",
  },
  {
    id: 'cpp-oop-11',
    round: 3,
    roundTitle: 'Round 3 — OOP Questions — Very Important ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What are the types of polymorphism?',
    expectedKeypoints: [
      'Compile-Time Polymorphism (Static / Early Binding): Function Overloading, Operator Overloading, and Templates.',
      'Run-Time Polymorphism (Dynamic / Late Binding): Virtual Functions and Function Overriding.',
    ],
    modelAnswer:
      "C++ features two main types of polymorphism:\n1. Compile-Time (Static) Polymorphism: Resolved at compile time without runtime overhead (early binding). Examples: Function Overloading, Operator Overloading, and C++ Templates (parametric polymorphism / CRTP).\n2. Run-Time (Dynamic) Polymorphism: Resolved at runtime based on the actual object type pointed to (late binding). Implemented via inheritance and `virtual` functions using virtual method tables (vtables).",
  },
  {
    id: 'cpp-oop-12',
    round: 3,
    roundTitle: 'Round 3 — OOP Questions — Very Important ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is compile-time polymorphism?',
    expectedKeypoints: [
      'Static / early binding where the compiler binds function calls to specific function definitions during compilation.',
      'Fastest execution speed with zero runtime indirection penalty.',
      'Achieved through function overloading, operator overloading, and templates.',
    ],
    modelAnswer:
      "Compile-time polymorphism (also called static binding or early binding) occurs when the compiler determines which overloaded function, template specialization, or operator definition to execute during compilation. Because resolution happens during compilation, there is zero runtime overhead, no pointer indirection, and the compiler can aggressively inline the function body for peak execution performance.",
  },
  {
    id: 'cpp-oop-13',
    round: 3,
    roundTitle: 'Round 3 — OOP Questions — Very Important ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is runtime polymorphism?',
    expectedKeypoints: [
      'Dynamic / late binding where function calls are resolved at execution time depending on the runtime type of the referenced object.',
      'Achieved using virtual functions in base classes and function overriding in derived classes.',
      'Requires a base pointer or reference pointing to a derived object.',
      'Under the hood: implemented via `vptr` (virtual pointer) and `vtable` (virtual method table).',
    ],
    modelAnswer:
      "Runtime polymorphism (dynamic binding or late binding) is the mechanism where the decision of which member function to execute is postponed until runtime. It is achieved in C++ by declaring member functions as `virtual` in the base class and overriding them in derived classes. When an overridden function is invoked via a base class pointer or reference (`Base* ptr = new Derived(); ptr->show();`), the runtime inspects the object's `vptr` pointing to its `vtable` to dispatch the derived implementation.",
  },
  {
    id: 'cpp-oop-14',
    round: 3,
    roundTitle: 'Round 3 — OOP Questions — Very Important ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is function overloading?',
    expectedKeypoints: [
      'Defining multiple functions within the same scope with the exact same name but differing parameter lists (count, types, or order).',
      'Cannot overload based on return type alone.',
      'Compile-time polymorphism feature supported by name mangling.',
    ],
    modelAnswer:
      "Function overloading allows multiple functions in the same scope to share the same name, provided their parameter signatures differ in argument count, argument types, or sequence of types. For example:\n```cpp\nint add(int a, int b);\ndouble add(double a, double b);\n```\nNote that functions cannot be overloaded based solely on their return types. The compiler uses a technique called 'name mangling' to generate unique internal symbol names based on the parameter list.",
  },
  {
    id: 'cpp-oop-15',
    round: 3,
    roundTitle: 'Round 3 — OOP Questions — Very Important ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is operator overloading?',
    expectedKeypoints: [
      'Giving special meaning to existing C++ operators when applied to user-defined types (classes/structs).',
      'Syntax: `ReturnType operator Symbol(parameters)` (e.g. `Complex operator+(const Complex& other)`).',
      'Operators that CANNOT be overloaded: `.`, `.*`, `::`, `?:`, `sizeof`, `typeid`.',
    ],
    modelAnswer:
      "Operator overloading is a compile-time feature enabling programmers to redefine how built-in C++ operators (`+`, `-`, `*`, `==`, `<<`, `[]`) behave when applied to user-defined objects. For example, allowing two `Complex` number objects or `Matrix` objects to be added with `c1 + c2`. Operators can be overloaded as member functions or friend/free functions. Crucially, C++ does not allow overloading `.`, `.*`, `::`, `?:` (ternary), or `sizeof`.",
  },
  {
    id: 'cpp-oop-16',
    round: 3,
    roundTitle: 'Round 3 — OOP Questions — Very Important ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is function overriding?',
    expectedKeypoints: [
      'A derived class provides a specific implementation of a virtual function already defined in its base class.',
      'Must have identical function name, identical parameter types, and compatible return type.',
      'Requires the `virtual` keyword in the base class; modern C++ recommends the `override` specifier in the derived class.',
    ],
    modelAnswer:
      "Function overriding occurs when a derived class re-implements a member function that was declared `virtual` in its base class with the exact same signature (name, parameter list, and const-qualification). When called through a base class pointer or reference, the derived class's version executes at runtime. Modern C++ (C++11+) provides the `override` keyword, which instructs the compiler to verify that a matching virtual base function exists.",
  },
  {
    id: 'cpp-oop-17',
    round: 3,
    roundTitle: 'Round 3 — OOP Questions — Very Important ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Overloading vs overriding?',
    expectedKeypoints: [
      'Overloading: Same name, different parameters, same scope, resolved at compile-time.',
      'Overriding: Same name, exact same parameters, different scopes (base vs derived), resolved at runtime via virtual functions.',
      'Overloading does not require inheritance; overriding strictly requires inheritance.',
    ],
    modelAnswer:
      "Differences between overloading and overriding:\n1. Scope: Overloading occurs within the same class or scope; overriding occurs across an inheritance hierarchy (base and derived classes).\n2. Signature: Overloaded functions must have different parameter lists; overridden functions must have the identical parameter signature.\n3. Binding Time: Overloading is static/compile-time polymorphism; overriding is dynamic/runtime polymorphism.\n4. Keywords: Overriding requires `virtual` in the base class and optionally `override` in derived classes; overloading requires no special keyword.",
  },
  {
    id: 'cpp-oop-18',
    round: 3,
    roundTitle: 'Round 3 — OOP Questions — Very Important ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is an abstract class?',
    expectedKeypoints: [
      'A class that contains at least one pure virtual function (`virtual void func() = 0;`).',
      'Cannot be directly instantiated into an object.',
      'Can have member variables, constructors, and concrete member functions.',
      'Used as a base class; derived classes must implement all pure virtual functions to become instantiable.',
    ],
    modelAnswer:
      "An abstract class in C++ is a class that contains at least one pure virtual function (declared with `= 0`, e.g., `virtual void draw() = 0;`). You cannot instantiate an object directly from an abstract class (e.g., `Shape s;` is a compile error). However, you can have pointers and references of abstract class type (`Shape* ptr`). Derived classes must provide concrete implementations for all pure virtual functions; otherwise, they remain abstract as well.",
  },
  {
    id: 'cpp-oop-19',
    round: 3,
    roundTitle: 'Round 3 — OOP Questions — Very Important ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is an interface in C++?',
    expectedKeypoints: [
      'C++ does not have a dedicated `interface` keyword like Java or C#.',
      'An interface in C++ is simulated using a purely abstract class containing ONLY pure virtual functions and a virtual destructor, with no member variables.',
      'Defines a pure behavioral contract.',
    ],
    modelAnswer:
      "Unlike Java or C#, C++ does not have a native `interface` keyword. Instead, an interface in C++ is created by defining an abstract class that contains exclusively pure virtual functions and a virtual destructor, with zero member variables. For example:\n```cpp\nclass ILogger {\npublic:\n    virtual ~ILogger() = default;\n    virtual void log(const std::string& msg) = 0;\n};\n```\nAny class inheriting from this interface must implement the contract.",
  },
  {
    id: 'cpp-oop-20',
    round: 3,
    roundTitle: 'Round 3 — OOP Questions — Very Important ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is a virtual function?',
    expectedKeypoints: [
      'A member function in a base class declared with the `virtual` keyword.',
      'Enables runtime polymorphism (late binding) when invoked via base pointers or references.',
      'Resolved using the vtable (virtual method table) and vptr (virtual pointer).',
    ],
    modelAnswer:
      "A virtual function is a member function declared with the `virtual` keyword in a base class that can be overridden by derived classes. When invoked via a base pointer or reference pointing to a derived object, C++ dynamically dispatches the call to the derived class's implementation. This works through an internal compiler mechanism: every polymorphic class has a Virtual Method Table (`vtable`) containing function pointers, and every object has a hidden `vptr` pointing to its class's `vtable`.",
  },
  {
    id: 'cpp-oop-21',
    round: 3,
    roundTitle: 'Round 3 — OOP Questions — Very Important ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is a pure virtual function?',
    expectedKeypoints: [
      'A virtual function with no implementation in the base class, declared using `= 0;` syntax.',
      'Makes the enclosing class an abstract class.',
      'Mandates that derived concrete classes provide an implementation.',
    ],
    modelAnswer:
      "A pure virtual function is a function declared in a base class that has no body and is assigned `= 0` in its declaration:\n```cpp\nvirtual void display() = 0;\n```\nIt acts as an obligation: any derived class must provide an implementation for this function to be instantiated. Declaring even one pure virtual function immediately turns the class into an abstract class.",
  },
  {
    id: 'cpp-oop-22',
    round: 3,
    roundTitle: 'Round 3 — OOP Questions — Very Important ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Hard',
    question: 'What is a virtual base class?',
    expectedKeypoints: [
      'A base class inherited using the `virtual` keyword (`class B : virtual public A`).',
      'Used to prevent duplicate copies of a shared grandparent class in hybrid/multiple inheritance.',
      'Ensures only one single instance of the base class subobject exists in the most-derived class.',
    ],
    modelAnswer:
      "A virtual base class is used in multiple inheritance to prevent multiple duplicate instances of a base class from being included in a derived class. When classes `B` and `C` inherit from `A` using `virtual public A`, and class `D` inherits from both `B` and `C`, the compiler ensures only a single shared copy of `A`'s subobject exists inside `D`. This eliminates ambiguity and prevents data duplication.",
  },
  {
    id: 'cpp-oop-23',
    round: 3,
    roundTitle: 'Round 3 — OOP Questions — Very Important ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Hard',
    question: 'What is the diamond problem in C++?',
    expectedKeypoints: [
      'An ambiguity issue that arises in multiple inheritance when a class D inherits from two classes B and C, both of which inherit from class A.',
      'Diagram: A is inherited by B and C, which are both inherited by D (forming a diamond shape).',
      'Result: D contains two separate copies of A\'s member variables, causing compiler errors when accessing A\'s members due to ambiguity (`d.x` is ambiguous).',
    ],
    modelAnswer:
      "The Diamond Problem occurs in hybrid/multiple inheritance when class `D` inherits from both `B` and `C`, and both `B` and `C` inherit from class `A`. Because both `B` and `C` inherit a distinct copy of `A`, the final derived class `D` ends up with two duplicate copies of `A`'s data members and methods. When code attempts to access `d.a_member`, the compiler raises an ambiguity error because it cannot determine whether to use the copy from `B` or the copy from `C`.",
  },
  {
    id: 'cpp-oop-24',
    round: 3,
    roundTitle: 'Round 3 — OOP Questions — Very Important ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Hard',
    question: 'How do you solve the diamond problem?',
    expectedKeypoints: [
      'By using virtual inheritance when classes B and C inherit from A: `class B : virtual public A` and `class C : virtual public A`.',
      'Virtual inheritance ensures that the most derived class D contains only one shared instance of A.',
      'The constructor of the virtual base class A is called directly by the most derived class D.',
    ],
    modelAnswer:
      "The diamond problem is resolved in C++ using **virtual inheritance**. When classes `B` and `C` inherit from `A`, they declare the inheritance as `virtual`:\n```cpp\nclass A { public: int data; };\nclass B : virtual public A { };\nclass C : virtual public A { };\nclass D : public B, public C { };\n```\nWith virtual inheritance, the compiler arranges for `D` to share a single common subobject of `A`, completely eliminating ambiguity and redundant memory usage. Note that in this hierarchy, the most-derived class `D` is responsible for calling `A`'s constructor directly.",
  },

  // ==========================================
  // ROUND 4: 🔥 Constructors & Destructors ⭐⭐⭐ (10 Questions)
  // ==========================================
  {
    id: 'cpp-cd-1',
    round: 4,
    roundTitle: 'Round 4 — Constructors & Destructors ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is a constructor?',
    expectedKeypoints: [
      'A special member function invoked automatically whenever an object of the class is instantiated.',
      'Has the exact same name as the class and no return type (not even void).',
      'Primary purpose is to initialize member variables, allocate resources, and establish class invariants.',
    ],
    modelAnswer:
      "A constructor is a special member function of a class that is automatically executed when an instance of that class is created. It has the same name as the class and does not specify any return type (not even `void`). Its primary role is to initialize object data members, acquire initial system resources (memory, file handles, sockets), and ensure the object begins its lifecycle in a valid state.",
  },
  {
    id: 'cpp-cd-2',
    round: 4,
    roundTitle: 'Round 4 — Constructors & Destructors ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'Why do we use constructors?',
    expectedKeypoints: [
      'Guarantees automatic initialization, preventing uninitialized memory / garbage values.',
      'Enforces required dependencies upon object creation.',
      'Supports overloading so objects can be initialized in multiple valid configurations.',
    ],
    modelAnswer:
      "Constructors are used to guarantee that every object is properly initialized before any member function can be invoked on it, eliminating bugs caused by uninitialized garbage values. They enforce mandatory dependencies (e.g., demanding a database connection string at creation), allocate necessary dynamic buffers, and allow constructor overloading to support multiple initialization semantics.",
  },
  {
    id: 'cpp-cd-3',
    round: 4,
    roundTitle: 'Round 4 — Constructors & Destructors ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Can a constructor be private?',
    expectedKeypoints: [
      'Yes, constructors can be marked private.',
      'Use cases: Singleton design pattern, factory method pattern, preventing direct instantiation.',
      'Instances can only be created via static member functions or friend classes.',
    ],
    modelAnswer:
      "Yes, a constructor can be marked `private`. When a constructor is private, outside code cannot directly instantiate the class using `MyClass obj;` or `new MyClass()`. This is standard practice in:\n1. The Singleton Design Pattern: Ensuring only one global instance exists via a static accessor function.\n2. Factory Patterns: Forcing callers to instantiate objects through named factory methods (`MyClass::create()`).\n3. Utility/Static classes containing only static members where instantiation is meaningless.",
  },
  {
    id: 'cpp-cd-4',
    round: 4,
    roundTitle: 'Round 4 — Constructors & Destructors ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is a default constructor?',
    expectedKeypoints: [
      'A constructor that takes no parameters (or where all parameters have default values).',
      'Compiler synthesizes one automatically if NO user constructors are defined.',
      'Can be explicitly generated or deleted using `= default;` or `= delete;` in modern C++.',
    ],
    modelAnswer:
      "A default constructor is a constructor that accepts no arguments (or has default values for every argument). If a developer does not define any constructors in a class, the C++ compiler automatically provides an implicit default constructor. However, if any parameterized constructor is defined, the compiler will not synthesize the default constructor unless explicitly requested using `MyClass() = default;`.",
  },
  {
    id: 'cpp-cd-5',
    round: 4,
    roundTitle: 'Round 4 — Constructors & Destructors ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is a parameterized constructor?',
    expectedKeypoints: [
      'A constructor that accepts one or more arguments to initialize member variables with specific values.',
      'Supports member initializer lists (`: var(arg)`) for optimal performance.',
    ],
    modelAnswer:
      "A parameterized constructor is a constructor that accepts parameters, allowing callers to initialize data members with custom values at the moment of object creation:\n```cpp\nclass Point {\n    int x, y;\npublic:\n    Point(int xVal, int yVal) : x(xVal), y(yVal) {}\n};\n```\nUsing member initializer lists (`: x(xVal)`) directly constructs members rather than assigning them after default construction, maximizing runtime performance.",
  },
  {
    id: 'cpp-cd-6',
    round: 4,
    roundTitle: 'Round 4 — Constructors & Destructors ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is a copy constructor?',
    expectedKeypoints: [
      'A constructor used to initialize a new object as a copy of an existing object of the same class.',
      'Signature: `ClassName(const ClassName& other)`.',
      'Passed by reference (mandatory to avoid infinite recursion) and usually `const`.',
      'Invoked when passing by value, returning by value (pre-RVO), or initializing with `=` or `()`.',
    ],
    modelAnswer:
      "A copy constructor is a special constructor that creates a new object by copying the member data of an existing object of the same type. Its signature is:\n```cpp\nClassName(const ClassName& other);\n```\nIt MUST accept its parameter by reference (`&`); if it accepted by value, passing the argument would itself invoke the copy constructor, causing infinite recursion. It is invoked when an object is passed by value to a function, returned by value, or initialized as `MyClass b = a;`.",
  },
  {
    id: 'cpp-cd-7',
    round: 4,
    roundTitle: 'Round 4 — Constructors & Destructors ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'What is a shallow copy vs deep copy?',
    expectedKeypoints: [
      'Shallow copy: Copies raw member values bit-by-bit; pointer members in both objects end up pointing to the same memory block.',
      'Danger of shallow copy: Double free error when both destructors execute, and dangling pointer bugs.',
      'Deep copy: Allocates fresh memory for the copy and duplicates the underlying data content so both objects own independent buffers.',
    ],
    modelAnswer:
      "A shallow copy performs a member-wise bitwise copy. If the class contains raw pointers, both the original and copy end up pointing to the identical memory address on the heap. When one object's destructor frees that memory, the second object holds a dangling pointer and will crash with a 'double free' error when destroyed.\n\nA deep copy explicitly allocates new memory for the target object and copies the actual underlying contents. Both objects possess completely independent buffers, ensuring safe mutation and destruction.",
  },
  {
    id: 'cpp-cd-8',
    round: 4,
    roundTitle: 'Round 4 — Constructors & Destructors ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Easy',
    question: 'What is a destructor?',
    expectedKeypoints: [
      'A special member function invoked automatically when an object goes out of scope or is deleted with `delete`.',
      'Name begins with a tilde (`~ClassName()`), has no parameters, and no return type.',
      'Releases resources: frees heap memory, closes files, releases mutex locks (RAII idiom).',
    ],
    modelAnswer:
      "A destructor is a special member function executed automatically when an object reaches the end of its lifetime (e.g., leaves local stack scope or is explicitly deleted from the heap). Its name is identical to the class name preceded by a tilde (`~MyClass()`). It takes no arguments and has no return value. Destructors are the cornerstone of RAII (Resource Acquisition Is Initialization), ensuring resources like heap allocations, file handles, and database locks are cleaned up deterministically.",
  },
  {
    id: 'cpp-cd-9',
    round: 4,
    roundTitle: 'Round 4 — Constructors & Destructors ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Medium',
    question: 'Can a destructor be overloaded?',
    expectedKeypoints: [
      'No, a destructor cannot be overloaded.',
      'Reason: Destructors cannot take any arguments, so signature variations are impossible.',
      'A class can have exactly one destructor.',
    ],
    modelAnswer:
      "No, a destructor cannot be overloaded. Because destructors accept no arguments and return no values, there is no way to vary their parameter list to provide multiple overloads. Each class in C++ can have at most one destructor.",
  },
  {
    id: 'cpp-cd-10',
    round: 4,
    roundTitle: 'Round 4 — Constructors & Destructors ⭐⭐⭐',
    category: 'Technical',
    difficulty: 'Hard',
    question: 'Why should a destructor be virtual?',
    expectedKeypoints: [
      'When deleting a derived class object through a base class pointer (`Base* p = new Derived(); delete p;`).',
      'If the base destructor is non-virtual, only the base class destructor is invoked, causing a resource/memory leak in the derived class.',
      'Declaring `virtual ~Base()` ensures dynamic dispatch executes the derived destructor first, followed by the base destructor.',
    ],
    modelAnswer:
      "A base class destructor must always be declared `virtual` if the class is intended to be used polymorphically and deleted via a base class pointer (`Base* p = new Derived(); delete p;`). If the destructor is not virtual, the compiler performs static binding and calls only `~Base()`, skipping `~Derived()`. Any heap memory, open sockets, or resources owned exclusively by the derived class will leak, resulting in undefined behavior. A virtual destructor ensures the derived destructor executes first, followed hierarchically by the base destructor.",
  },
];
