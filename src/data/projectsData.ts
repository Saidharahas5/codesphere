import { ProjectItem } from '../types';

export const INITIAL_PROJECTS: ProjectItem[] = [
  // --- PYTHON PROJECTS: 2 PROJECTS IN 30 DAYS ---
  {
    id: 'proj_py_student_mgmt_30d',
    title: 'Student Management System',
    role: 'Python',
    difficulty: 'Beginner',
    duration: 'Days 1–15',
    levelBadge: 'Beginner to Intermediate',
    concepts: ['Variables', 'Conditions', 'Loops', 'Functions', 'Lists', 'Dictionaries', 'File Handling', 'Exception Handling'],
    goal: 'Add, view, search, update and delete student records and calculate marks.',
    description:
      'Add, view, search, update and delete student records, calculate total/average/pass-fail marks, and persist data using JSON files over a 15-day milestone roadmap.',
    techStack: ['Python 3', 'Dictionaries & Lists', 'JSON Persistence', 'try/except', 'CLI Terminal Menu'],
    features: [
      'Interactive console menu with while loop and if/elif choices (Add, View, Search, Exit)',
      'Dictionary-based record model storing student ID, name, and marks',
      'Defensive input validation rejecting invalid marks and duplicate student IDs',
      'Fast linear search by unique student ID with detailed student info display',
      'Result processing calculating total marks, class average, and pass/fail verdict',
      'JSON file storage and startup loading for persistent offline records',
    ],
    architecture:
      'Modular functional Python CLI architecture separating user input, business validation, mark calculation, and JSON persistence routines.',
    learningOutcomes: [
      'Variables, conditions, loops, lists and dictionaries (Days 1–5)',
      'Search, update, delete and grade calculations (Days 6–10)',
      'JSON storage, exception handling and defensive testing (Days 11–15)',
    ],
    githubUrl: 'https://github.com/prepmate/python-student-management-system',
    completed: false,
    dailyPlan: [
      { day: 1, title: 'Set up Python', description: 'Install Python, create student_management.py and print a welcome message.' },
      { day: 2, title: 'Create the menu', description: 'Use while loops and if/elif to display available operations.' },
      { day: 3, title: 'Accept student details', description: 'Use input() to read ID, name and marks.' },
      { day: 4, title: 'Store records', description: 'Use dictionaries to represent students and a list to store multiple records.' },
      { day: 5, title: 'Add students', description: 'Create add_student() and validate IDs and marks.' },
      { day: 6, title: 'Display students', description: 'Create view_students() to display all records.' },
      { day: 7, title: 'Search students', description: 'Find a student using their unique ID.' },
      { day: 8, title: 'Update records', description: 'Modify the name or marks of an existing student.' },
      { day: 9, title: 'Delete records', description: 'Remove a student after checking the ID.' },
      { day: 10, title: 'Calculate results', description: 'Calculate total, average and pass/fail using your chosen rules.' },
      { day: 11, title: 'Save records', description: 'Write student data to a JSON file.' },
      { day: 12, title: 'Load records', description: 'Read saved data when the program starts.' },
      { day: 13, title: 'Handle errors', description: 'Handle invalid input, missing files and malformed data.' },
      { day: 14, title: 'Test all features', description: 'Test duplicate IDs, missing students and invalid marks.' },
      { day: 15, title: 'Finalize the project', description: 'Organize functions, add comments and write a README.' },
    ],
    starterCode: `students = []

def add_student():
    student_id = input("Enter student ID: ").strip()
    name = input("Enter student name: ").strip()
    try:
        marks = float(input("Enter marks (0-100): "))
    except ValueError:
        print("Invalid marks entered.")
        return
    students.append({"id": student_id, "name": name, "marks": marks})
    print("Student added successfully!")

def view_students():
    if not students:
        print("No students recorded.")
        return
    for s in students:
        print(f"ID: {s['id']}, Name: {s['name']}, Marks: {s['marks']:.1f}")

def search_student():
    student_id = input("Enter student ID to search: ").strip()
    for student in students:
        if student["id"] == student_id:
            print("Student found:", student)
            return
    print("Student not found.")

while True:
    print("\\n===== STUDENT MANAGEMENT SYSTEM =====")
    print("1. Add Student")
    print("2. View Students")
    print("3. Search Student")
    print("4. Exit")
    choice = input("Enter your choice: ").strip()
    if choice == "1":
        add_student()
    elif choice == "2":
        view_students()
    elif choice == "3":
        search_student()
    elif choice == "4":
        print("Exiting program...")
        break
    else:
        print("Invalid choice!")`,
    expectedOutput: `===== STUDENT MANAGEMENT SYSTEM =====
1. Add Student
2. View Students
3. Search Student
4. Exit
Enter your choice: 1

Enter student ID: 101
Enter student name: Kavya
Enter marks (0-100): 88
Student added successfully!

===== STUDENT MANAGEMENT SYSTEM =====
1. Add Student
2. View Students
3. Search Student
4. Exit
Enter your choice: 2

ID: 101, Name: Kavya, Marks: 88.0`,
  },
  {
    id: 'proj_py_expense_tracker_30d',
    title: 'Personal Expense Tracker',
    role: 'Python',
    difficulty: 'Intermediate',
    duration: 'Days 16–30',
    levelBadge: 'Beginner to Intermediate',
    concepts: ['Functions', 'Dictionaries', 'Lists', 'Dates', 'CSV Files', 'Calculations', 'Exception Handling'],
    goal: 'Record income and expenses, categorize spending, calculate balances and save transaction history.',
    description:
      'Record income and expenses, categorize spending, calculate real-time net balances, filter transactions, and save audit logs to CSV files over a 15-day milestone roadmap.',
    techStack: ['Python 3', 'CSV Module', 'Date Parsing', 'Financial Aggregation', 'CLI Menu'],
    features: [
      'Interactive finance menu (Add Income, Add Expense, View Transactions, Show Balance, Exit)',
      'Transaction record structure capturing type, description, category, and numerical amount',
      'Real-time balance computation summing income and subtracting expenses',
      'Transaction history log with formatted currency indicators',
      'Category classification (Savings, Education, Food, Travel, Shopping)',
      'CSV file serialization to persist transactions across sessions',
    ],
    architecture:
      'Transaction ledger architecture utilizing functional Python components, standard library csv writer/reader, and date filtering logic.',
    learningOutcomes: [
      'Functions, transactions and balance calculations (Days 16–20)',
      'Categories, transaction history and category/date filtering (Days 21–25)',
      'CSV storage, input validation and comprehensive testing (Days 26–30)',
    ],
    githubUrl: 'https://github.com/prepmate/python-expense-tracker',
    completed: false,
    dailyPlan: [
      { day: 1, title: 'Set up the project', description: 'Create expense_tracker.py and print the application title.' },
      { day: 2, title: 'Create the menu', description: 'Add options for income, expenses, transaction history and balance.' },
      { day: 3, title: 'Record income', description: 'Accept an amount, description and date.' },
      { day: 4, title: 'Record expenses', description: 'Accept expense amount, category and description.' },
      { day: 5, title: 'Store transactions', description: 'Use dictionaries and lists to manage transaction records.' },
      { day: 6, title: 'Calculate totals', description: 'Calculate total income, total expenses and remaining balance.' },
      { day: 7, title: 'Add categories', description: 'Support food, travel, education, shopping and other expenses.' },
      { day: 8, title: 'View transaction history', description: 'Display all transactions with dates and amounts.' },
      { day: 9, title: 'Filter transactions', description: 'Filter transactions by category.' },
      { day: 10, title: 'Add date filtering', description: 'Allow users to view transactions for a selected month.' },
      { day: 11, title: 'Save transactions', description: 'Write transactions to a CSV file.' },
      { day: 12, title: 'Load saved transactions', description: 'Read the CSV file when the program starts.' },
      { day: 13, title: 'Validate inputs', description: 'Reject negative amounts, empty descriptions and invalid dates.' },
      { day: 14, title: 'Test and fix errors', description: 'Test totals, file errors, empty records and filtering.' },
      { day: 15, title: 'Complete the project', description: 'Add a summary report, comments and README documentation.' },
    ],
    starterCode: `transactions = []

def add_transaction(transaction_type):
    description = input("Enter description: ").strip()
    category = input("Enter category: ").strip()
    try:
        amount = float(input("Enter amount: "))
    except ValueError:
        print("Invalid amount!")
        return
    transactions.append({
        "type": transaction_type,
        "description": description,
        "category": category,
        "amount": amount
    })
    print("Transaction added successfully!")

def view_transactions():
    if not transactions:
        print("No transactions recorded.")
        return
    for item in transactions:
        print(
            f'{item["type"]}: {item["description"]} | '
            f'{item["category"]} | Rs. {item["amount"]:.2f}'
        )

def show_balance():
    income = sum(
        t["amount"] for t in transactions
        if t["type"] == "Income"
    )
    expenses = sum(
        t["amount"] for t in transactions
        if t["type"] == "Expense"
    )
    print(f"Total Income: Rs. {income:.2f}")
    print(f"Total Expenses: Rs. {expenses:.2f}")
    print(f"Remaining Balance: Rs. {income - expenses:.2f}")

while True:
    print("\\n===== PERSONAL EXPENSE TRACKER =====")
    print("1. Add Income")
    print("2. Add Expense")
    print("3. View Transactions")
    print("4. Show Balance")
    print("5. Exit")
    choice = input("Enter your choice: ").strip()
    if choice == "1":
        add_transaction("Income")
    elif choice == "2":
        add_transaction("Expense")
    elif choice == "3":
        view_transactions()
    elif choice == "4":
        show_balance()
    elif choice == "5":
        print("Thank you for using Expense Tracker!")
        break
    else:
        print("Invalid choice!")`,
    expectedOutput: `===== PERSONAL EXPENSE TRACKER =====
1. Add Income
2. Add Expense
3. View Transactions
4. Show Balance
5. Exit

Enter your choice: 1
Enter description: Monthly savings
Enter category: Savings
Enter amount: 5000
Transaction added successfully!

Enter your choice: 2
Enter description: College books
Enter category: Education
Enter amount: 800
Transaction added successfully!

Enter your choice: 4
Total Income: Rs. 5000.00
Total Expenses: Rs. 800.00
Remaining Balance: Rs. 4200.00`,
  },
  // --- PYTHON ADVANCED & FULL-STACK PROJECTS ---
  {
    id: 'proj_py_1',
    title: 'PrepMate AI: Full-Stack Placement Platform',
    role: 'Python',
    difficulty: 'Advanced',
    description:
      'A full-stack placement portal featuring interactive syllabus tracking, dynamic Gemini AI evaluations, live code sandbox execution, and voice-assisted mock interviews.',
    techStack: ['Python', 'FastAPI', 'React', 'TypeScript', 'Tailwind CSS', 'Gemini AI API'],
    features: [
      'Multi-turn AI mentor chat with persona customization',
      'Live code runner with security sandboxing and test cases',
      'Speech-to-text recognition with audio feedback',
      'Automated readiness metrics and skill gap analytics',
    ],
    architecture:
      'Client-side SPA connected via RESTful API to Python FastAPI backend running asynchronous task runners and proxying LLM requests.',
    learningOutcomes: [
      'Asynchronous web APIs with FastAPI & Pydantic validation',
      'State management and audio SpeechSynthesis in modern React',
      'Production deployment and environment secret safeguarding',
    ],
    githubUrl: 'https://github.com/prepmate/prepmate-ai-core',
    completed: false,
  },
  {
    id: 'proj_py_2',
    title: 'Distributed In-Memory Cache & Rate Limiter',
    role: 'Python',
    difficulty: 'Advanced',
    description:
      'A high-throughput distributed caching and API rate-limiting microservice implementing Sliding Window Logs and Token Bucket algorithms.',
    techStack: ['Python', 'FastAPI', 'Redis', 'Docker', 'pytest'],
    features: [
      'Sliding Window Counter algorithm to eliminate boundary burst attacks',
      'Atomic Redis transactions using Lua scripting',
      'Custom middleware for HTTP 429 Too Many Requests response handling',
      'Unit testing suite with 95%+ code coverage using pytest-asyncio',
    ],
    architecture:
      'FastAPI ASGI middleware intercepting incoming requests, evaluating IP/token quota against Redis cluster via connection pooling.',
    learningOutcomes: [
      'Concurrency, race conditions, and atomic transactions in Python',
      'Microservice benchmarking under high load using Locust',
      'Docker multi-stage containerization',
    ],
    githubUrl: 'https://github.com/prepmate/python-rate-limiter',
    completed: false,
  },
  {
    id: 'proj_py_3',
    title: 'Async Web Crawler & Placement News Aggregator',
    role: 'Python',
    difficulty: 'Intermediate',
    description:
      'An asynchronous scraping and parsing pipeline that gathers job openings from campus portals, extracts skill keywords, and exports structured datasets.',
    techStack: ['Python', 'asyncio', 'aiohttp', 'BeautifulSoup4', 'pandas', 'SQLite'],
    features: [
      'Asynchronous concurrency handling 50+ HTTP requests simultaneously',
      'Keyword entity extraction using regex and Natural Language Processing',
      'Automated daily deduplication and CSV/JSON reporting',
      'Polite crawling with robots.txt parser and exponential backoff retry',
    ],
    architecture:
      'Async event loop managing producer-consumer queue pattern with asyncio.Queue streaming items directly into SQLite database.',
    learningOutcomes: [
      'Asynchronous I/O mechanics and coroutine lifecycle',
      'Data cleaning, transformation, and serialization with pandas',
      'Handling network errors, rate limits, and proxy rotation',
    ],
    githubUrl: 'https://github.com/prepmate/async-placement-crawler',
    completed: false,
  },
  {
    id: 'proj_py_4',
    title: 'Student Placement Analytics & Gap Predictor',
    role: 'Python',
    difficulty: 'Intermediate',
    description:
      'A machine learning and statistical analysis dashboard forecasting candidate campus placement probabilities based on CGPA, coding streaks, and quiz test scores.',
    techStack: ['Python', 'scikit-learn', 'pandas', 'NumPy', 'Matplotlib', 'Streamlit'],
    features: [
      'Data preprocessing pipeline handling missing records and outliers',
      'Binary classification using Logistic Regression and Random Forest',
      'Interactive radar charts and feature importance visualizations',
      'REST API endpoint serving real-time model inferences',
    ],
    architecture:
      'Modular ML pipeline with model training, hyperparameter tuning, model serialization with joblib, and interactive dashboard UI.',
    learningOutcomes: [
      'Supervised classification metrics (Precision, Recall, ROC-AUC)',
      'Data manipulation and exploratory data analysis (EDA)',
      'Model serialization and serving via lightweight interfaces',
    ],
    githubUrl: 'https://github.com/prepmate/placement-analytics-ml',
    completed: false,
  },

  // --- JAVA PROJECTS: 2 PROJECTS IN 30 DAYS ---
  {
    id: 'proj_java_student_mgmt_30d',
    title: 'Student Management System',
    role: 'Java',
    difficulty: 'Beginner',
    duration: 'Days 1–15',
    levelBadge: 'Beginner to Intermediate',
    concepts: ['Java Basics', 'OOP (Classes & Objects)', 'Constructors & Methods', 'ArrayList Collections', 'Scanner Input', 'Exception Handling', 'File Handling'],
    goal: 'Create an application to store and manage student records, including student ID, name, marks, and grade.',
    description:
      'Create an application to store and manage student records (ID, name, marks, grade) using Java OOP, ArrayList, Scanner, and file handling over a 15-day milestone roadmap.',
    techStack: ['Java (JDK 17+)', 'OOP (Encapsulation)', 'ArrayList', 'Scanner', 'File Handling (FileWriter/BufferedReader)'],
    features: [
      'Interactive CLI menu (Add Student, View Students, Search, Update, Delete, Exit)',
      'Student class encapsulating student ID, name, marks, and grade calculation',
      'ArrayList collection dynamic in-memory record storage',
      'Linear search and update capabilities by student ID',
      'Grade calculation based on academic score thresholds',
      'Robust input validation and exception handling for Scanner tokens',
      'File handling to persist student records to disk across executions',
    ],
    architecture:
      'Object-Oriented Java architecture featuring a Student entity model managed by a StudentManagement controller with Scanner CLI and file persistence.',
    learningOutcomes: [
      'Variables, data types, operators, and Scanner inputs (Days 1–5)',
      'Classes, objects, constructors, and ArrayList collections (Days 6–10)',
      'Searching, updating, deleting, exception handling, and file persistence (Days 11–15)',
    ],
    githubUrl: 'https://github.com/prepmate/java-student-management-system',
    completed: false,
    dailyPlan: [
      { day: 1, title: 'Install JDK and set up Java in your IDE', description: 'Install JDK and configure your preferred Java IDE/editor.' },
      { day: 2, title: 'Learn variables, data types, and operators', description: 'Practice primitive types (int, double, char), strings, and arithmetic.' },
      { day: 3, title: 'Practice input using Scanner', description: 'Use java.util.Scanner to read formatted console inputs.' },
      { day: 4, title: 'Use if-else and switch statements', description: 'Implement branching decisions and interactive menu options.' },
      { day: 5, title: 'Practice loops', description: 'Use while loops and for-each iterations for continuous menu loops.' },
      { day: 6, title: 'Create a Student class and objects', description: 'Define the Student blueprint with id, name, and marks attributes.' },
      { day: 7, title: 'Add constructors and methods', description: 'Add parameterized constructor and display() method.' },
      { day: 8, title: 'Store students using ArrayList', description: 'Use java.util.ArrayList<Student> to store dynamic student objects.' },
      { day: 9, title: 'Implement adding student records', description: 'Read student inputs and instantiate new Student instances into the list.' },
      { day: 10, title: 'Implement displaying all students', description: 'Loop through the ArrayList and call display() for every record.' },
      { day: 11, title: 'Implement searching by student ID', description: 'Scan the ArrayList to locate matching student IDs.' },
      { day: 12, title: 'Implement updating student details', description: 'Allow updating student marks and names in place.' },
      { day: 13, title: 'Implement deleting student records', description: 'Remove a student object from the ArrayList after ID verification.' },
      { day: 14, title: 'Add validation and exception handling', description: 'Shield against InputMismatchException and invalid mark boundaries.' },
      { day: 15, title: 'Test the application and prepare documentation', description: 'Combine all features, test edge cases, and write README documentation.' },
    ],
    starterCode: `import java.util.ArrayList;
import java.util.Scanner;

class Student {
    int id;
    String name;
    double marks;

    Student(int id, String name, double marks) {
        this.id = id;
        this.name = name;
        this.marks = marks;
    }

    void display() {
        System.out.println(
            "ID: " + id + ", Name: " + name +
            ", Marks: " + marks
        );
    }
}

public class StudentManagement {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<Student> students = new ArrayList<>();

        while (true) {
            System.out.println("\\n1. Add Student");
            System.out.println("2. View Students");
            System.out.println("3. Exit");
            System.out.print("Choose: ");

            int choice = sc.nextInt();
            sc.nextLine();

            if (choice == 1) {
                System.out.print("Enter ID: ");
                int id = sc.nextInt();
                sc.nextLine();

                System.out.print("Enter name: ");
                String name = sc.nextLine();

                System.out.print("Enter marks: ");
                double marks = sc.nextDouble();

                students.add(new Student(id, name, marks));
                System.out.println("Student added successfully!");

            } else if (choice == 2) {
                for (Student s : students) {
                    s.display();
                }
            } else if (choice == 3) {
                System.out.println("Exiting...");
                break;
            } else {
                System.out.println("Invalid choice!");
            }
        }

        sc.close();
    }
}`,
    expectedOutput: `1. Add Student
2. View Students
3. Exit
Choose: 1
Enter ID: 101
Enter name: Ravi
Enter marks: 85
Student added successfully!

Choose: 2
ID: 101, Name: Ravi, Marks: 85.0`,
  },
  {
    id: 'proj_java_bank_mgmt_30d',
    title: 'Banking Management System',
    role: 'Java',
    difficulty: 'Intermediate',
    duration: 'Days 16–30',
    levelBadge: 'Beginner to Intermediate',
    concepts: ['Java OOP', 'ArrayList', 'Exception Handling', 'Financial Invariants', 'File Handling', 'Switch Case Menus'],
    goal: 'Develop a banking application that allows users to create accounts, deposit money, withdraw money, and check account balances.',
    description:
      'Develop a banking application that allows users to create accounts, deposit, withdraw, check balances, track transaction history, and store account records using Java OOP and file handling over a 15-day milestone roadmap.',
    techStack: ['Java (JDK 17+)', 'OOP (Encapsulation)', 'ArrayList', 'Scanner', 'Custom Exceptions', 'File Handling'],
    features: [
      'Interactive banking console menu (Deposit, Withdraw, Check Balance, Exit)',
      'BankAccount entity tracking account holder name, account number, and balance',
      'Deposit functionality with positive amount validations',
      'Withdrawal logic with overdraft prevention and insufficient balance alerts',
      'Account details and balance enquiry display formatted with rupee denominations',
      'Extension to multi-account storage using ArrayList and transaction audit history',
      'File storage to persist account balances across sessions',
    ],
    architecture:
      'Encapsulated object-oriented domain model with BankAccount business logic guarding state invariants and Scanner CLI dispatcher.',
    learningOutcomes: [
      'Java syntax, Scanner I/O, BankAccount class design (Days 1–5)',
      'Deposit, withdrawal, balance enquiries, and ArrayList collections (Days 6–10)',
      'Transaction audit history, exception handling, and file persistence (Days 11–15)',
    ],
    githubUrl: 'https://github.com/prepmate/java-bank-management-system',
    completed: false,
    dailyPlan: [
      { day: 1, title: 'Revise Java syntax, variables, and data types', description: 'Review primitive types, method signatures, and basic operators.' },
      { day: 2, title: 'Practice Scanner input and output', description: 'Handle console input with Scanner and format currency outputs.' },
      { day: 3, title: 'Create a BankAccount class', description: 'Define name, accountNumber, and balance fields with methods.' },
      { day: 4, title: 'Implement account creation', description: 'Accept customer details and initialize fresh account instances.' },
      { day: 5, title: 'Generate unique account numbers', description: 'Auto-increment or generate distinctive numeric account IDs.' },
      { day: 6, title: 'Implement balance enquiry', description: 'Display account holder name, account number, and current balance.' },
      { day: 7, title: 'Implement deposit functionality', description: 'Validate positive amounts and credit the balance.' },
      { day: 8, title: 'Implement withdrawal functionality', description: 'Deduct authorized amounts from the account balance.' },
      { day: 9, title: 'Prevent withdrawals exceeding the balance', description: 'Reject invalid withdrawals and enforce overdraft guards.' },
      { day: 10, title: 'Display account details', description: 'Print structured account statements and status.' },
      { day: 11, title: 'Store multiple accounts using ArrayList', description: 'Manage accounts dynamically in ArrayList<BankAccount>.' },
      { day: 12, title: 'Add transaction history', description: 'Track audit logs of deposits and withdrawals with timestamps.' },
      { day: 13, title: 'Add exception handling and input validation', description: 'Throw custom InsufficientFundsException and catch format errors.' },
      { day: 14, title: 'Save account data to a file', description: 'Serialize account records to disk using file I/O streams.' },
      { day: 15, title: 'Test the application and prepare documentation', description: 'Run test cases across all functions and create a README with sample outputs.' },
    ],
    starterCode: `import java.util.Scanner;

class BankAccount {
    String name;
    int accountNumber;
    double balance;

    BankAccount(String name, int accountNumber, double balance) {
        this.name = name;
        this.accountNumber = accountNumber;
        this.balance = balance;
    }

    void deposit(double amount) {
        if (amount > 0) {
            balance += amount;
            System.out.println("Deposit successful!");
        } else {
            System.out.println("Enter a valid amount.");
        }
    }

    void withdraw(double amount) {
        if (amount <= 0) {
            System.out.println("Enter a valid amount.");
        } else if (amount > balance) {
            System.out.println("Insufficient balance!");
        } else {
            balance -= amount;
            System.out.println("Withdrawal successful!");
        }
    }

    void displayBalance() {
        System.out.println("Account Holder: " + name);
        System.out.println("Account Number: " + accountNumber);
        System.out.println("Current Balance: Rs. " + balance);
    }
}

public class BankManagement {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        BankAccount account =
            new BankAccount("Ravi", 1001, 5000);

        while (true) {
            System.out.println("\\n1. Deposit");
            System.out.println("2. Withdraw");
            System.out.println("3. Check Balance");
            System.out.println("4. Exit");
            System.out.print("Choose: ");

            int choice = sc.nextInt();

            switch (choice) {
                case 1:
                    System.out.print("Enter amount: ");
                    account.deposit(sc.nextDouble());
                    break;

                case 2:
                    System.out.print("Enter amount: ");
                    account.withdraw(sc.nextDouble());
                    break;

                case 3:
                    account.displayBalance();
                    break;

                case 4:
                    System.out.println("Thank you!");
                    sc.close();
                    return;

                default:
                    System.out.println("Invalid choice!");
            }
        }
    }
}`,
    expectedOutput: `1. Deposit
2. Withdraw
3. Check Balance
4. Exit
Choose: 1
Enter amount: 1000
Deposit successful!

Choose: 3
Account Holder: Ravi
Account Number: 1001
Current Balance: Rs. 6000.0`,
  },

  // --- C++ PROJECTS ---
  {
    id: 'proj_cpp_1',
    title: 'Custom Memory Allocator & Vector Implementation',
    role: 'C++',
    difficulty: 'Advanced',
    description:
      'A custom slab and pool memory allocator paired with a templated dynamic array container replicating std::vector with move semantics.',
    techStack: ['C++20', 'CMake', 'Valgrind', 'GoogleTest'],
    features: [
      'Arena memory management minimizing heap fragmentation',
      'RAII principles, custom iterators, and rvalue move constructors',
      'Memory leak profiling with AddressSanitizer and Valgrind',
    ],
    architecture:
      'Low-level systems code interacting directly with virtual memory via mmap/brk system calls.',
    learningOutcomes: [
      'Deep mastery of pointers, references, and move semantics',
      'Cache locality, memory layout, and compiler optimizations',
    ],
    completed: false,
  },
  {
    id: 'proj_cpp_2',
    title: 'Multi-Threaded HTTP/1.1 Web Server from Scratch',
    role: 'C++',
    difficulty: 'Advanced',
    description:
      'A native Linux TCP web server supporting static file serving, thread pool worker dispatch, and non-blocking sockets using epoll.',
    techStack: ['C++17', 'POSIX Sockets', 'Linux epoll', 'Threads'],
    features: [
      'Event-driven I/O multiplexing with Linux epoll syscalls',
      'Fixed-size worker thread pool preventing thread exhaustion',
      'HTTP request header parser handling GET, POST, and 404/500 errors',
    ],
    architecture:
      'Reactor pattern with epoll event loop dispatching ready sockets to thread-safe worker queues.',
    learningOutcomes: [
      'Socket programming, network protocols, and POSIX threads',
      'System-level debugging and throughput benchmarking',
    ],
    completed: false,
  },

  // --- JAVASCRIPT PROJECTS: 2 PROJECTS IN 30 DAYS ---
  {
    id: 'proj_js_todo_30d',
    title: 'To-Do List Application',
    role: 'JavaScript',
    difficulty: 'Beginner',
    duration: 'Days 1–15',
    levelBadge: 'Beginner to Intermediate',
    concepts: ['HTML & CSS Layout', 'DOM Selection & Events', 'Dynamic Element Creation', 'Form Validation', 'State Management', 'Local Storage', 'Keyboard Shortcuts', 'Accessibility'],
    goal: 'Build a responsive To-Do List application: add tasks, delete tasks, mark tasks completed, edit tasks, filter tasks and save tasks in local storage.',
    description:
      'A responsive To-Do List web application featuring task creation, dynamic DOM updates, task completion toggling, deletion, filtering, and localStorage persistence over a 15-day milestone roadmap.',
    techStack: ['JavaScript (ES6+)', 'HTML5', 'CSS3', 'DOM API', 'localStorage', 'Event Listeners'],
    features: [
      'Add tasks dynamically with input validation preventing empty submissions',
      'Toggle completed tasks with checkboxes and styled strike-through transitions',
      'Delete individual tasks with instant DOM updates',
      'Edit existing task descriptions in place',
      'Filter task list by All, Active, and Completed views',
      'Task counters tracking total, active, and completed items',
      'LocalStorage persistence saving tasks across browser refreshes',
      'Keyboard accessibility (Enter key to submit) and aria-live polite feedback',
    ],
    architecture:
      'Clean client-side MVC-inspired architecture with in-memory task state array rendered into DOM nodes via replaceChildren() and synced to browser localStorage.',
    learningOutcomes: [
      'Variables, functions, arrays and objects',
      'DOM manipulation and event handling',
      'Form validation and conditional logic',
      'Local storage and persistent data',
      'Error handling and responsive UI integration',
    ],
    githubUrl: 'https://github.com/prepmate/javascript-todo-list-app',
    completed: false,
    dailyPlan: [
      { day: 1, title: 'Create HTML structure', description: 'Build the title, task input, Add button and task list.' },
      { day: 2, title: 'Style the application', description: 'Use CSS for colors, spacing, cards and responsive layout.' },
      { day: 3, title: 'Read input with JavaScript', description: 'Use querySelector() and addEventListener().' },
      { day: 4, title: 'Add tasks', description: 'Create task elements dynamically with createElement().' },
      { day: 5, title: 'Validate user input', description: 'Prevent empty tasks and display helpful messages.' },
      { day: 6, title: 'Complete tasks', description: 'Add a checkbox or button to mark tasks completed.' },
      { day: 7, title: 'Delete tasks', description: 'Add a delete button for each task.' },
      { day: 8, title: 'Edit tasks', description: 'Allow users to update existing task descriptions.' },
      { day: 9, title: 'Filter tasks', description: 'Show all, active or completed tasks.' },
      { day: 10, title: 'Count tasks', description: 'Display total, active and completed task counts.' },
      { day: 11, title: 'Save tasks', description: 'Use localStorage to persist task data.' },
      { day: 12, title: 'Load saved tasks', description: 'Restore saved tasks after a browser refresh.' },
      { day: 13, title: 'Improve user experience', description: 'Add Enter-key support and clear feedback messages.' },
      { day: 14, title: 'Test the application', description: 'Test editing, filtering, deletion and saved data.' },
      { day: 15, title: 'Complete the project', description: 'Polish the design and publish it using GitHub Pages or Netlify.' },
    ],
    starterFiles: [
      {
        fileName: 'index.html',
        language: 'html',
        code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My To-Do List</title>
  <link rel="stylesheet" href="style.css">
  <script src="script.js" defer></script>
</head>
<body>
  <main class="app">
    <h1>My To-Do List</h1>

    <div class="task-input">
      <input id="taskInput" type="text"
             placeholder="Enter a new task">
      <button id="addButton">Add Task</button>
    </div>

    <p id="message" aria-live="polite"></p>
    <ul id="taskList"></ul>
  </main>
</body>
</html>`,
      },
      {
        fileName: 'style.css',
        language: 'css',
        code: `* {
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  background: #eef2ff;
  margin: 0;
  padding: 30px 15px;
}

.app {
  max-width: 550px;
  margin: 40px auto;
  background: white;
  padding: 25px;
  border-radius: 15px;
  box-shadow: 0 8px 25px #00000012;
}

h1 {
  text-align: center;
  color: #3730a3;
}

.task-input {
  display: flex;
  gap: 10px;
}

input {
  flex: 1;
  min-width: 0;
  padding: 12px;
  border: 1px solid #cbd5e1;
  border-radius: 7px;
}

button {
  padding: 12px 16px;
  border: none;
  border-radius: 7px;
  background: #4f46e5;
  color: white;
  cursor: pointer;
}

li {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 12px;
  padding: 12px;
  background: #f8fafc;
  border-radius: 7px;
  overflow-wrap: anywhere;
}

li span {
  flex: 1;
}

li.completed span {
  text-decoration: line-through;
  color: #64748b;
}

.delete-button {
  background: #dc2626;
}

#message {
  color: #b91c1c;
}

@media (max-width: 400px) {
  .task-input {
    flex-direction: column;
  }
}`,
      },
      {
        fileName: 'script.js',
        language: 'javascript',
        code: `const taskInput = document.querySelector("#taskInput");
const addButton = document.querySelector("#addButton");
const taskList = document.querySelector("#taskList");
const message = document.querySelector("#message");

let tasks = [];

function renderTasks() {
  taskList.replaceChildren();

  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = task.completed ? "completed" : "";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", "Mark task completed");

    checkbox.addEventListener("change", () => {
      task.completed = checkbox.checked;
      renderTasks();
    });

    const span = document.createElement("span");
    span.textContent = task.text;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-button";

    deleteButton.addEventListener("click", () => {
      tasks = tasks.filter((item) => item.id !== task.id);
      renderTasks();
    });

    li.append(checkbox, span, deleteButton);
    taskList.append(li);
  });
}

function addTask() {
  const text = taskInput.value.trim();

  if (!text) {
    message.textContent = "Please enter a task.";
    return;
  }

  tasks.push({
    id: Date.now() + Math.random(),
    text,
    completed: false
  });

  taskInput.value = "";
  message.textContent = "";
  renderTasks();
}

addButton.addEventListener("click", addTask);

taskInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addTask();
  }
});`,
      },
    ],
    expectedOutput: `MY TO-DO LIST

[ Enter a new task             ] [Add Task]

☐ Complete Python assignment   [Delete]
☐ Practice JavaScript          [Delete]
☑ Read HTML notes              [Delete]

This starter version supports adding, completing and deleting tasks. Editing, filtering and persistent local storage are exercises for the remaining days.`,
  },
  {
    id: 'proj_js_weather_30d',
    title: 'Weather Forecast Application',
    role: 'JavaScript',
    difficulty: 'Intermediate',
    duration: 'Days 16–30',
    levelBadge: 'Beginner to Intermediate',
    concepts: ['Asynchronous JavaScript', 'Fetch API', 'Promises & async/await', 'Public REST APIs', 'Open-Meteo Integration', 'CSS Gradients & Layouts', 'Error Handling & UI States'],
    goal: 'Search cities, display temperature, humidity, wind speed and weather conditions.',
    description:
      'A real-time weather forecasting application connecting to the Open-Meteo REST API using async/await fetch, displaying temperature, humidity, wind speed, feels-like metrics, and condition cards over a 15-day milestone roadmap.',
    techStack: ['JavaScript (ES6+)', 'Fetch API', 'async/await', 'Open-Meteo API', 'HTML5', 'CSS3 Gradients'],
    features: [
      'Free Open-Meteo API integration requiring zero private API keys',
      'Geocoding API querying city latitude & longitude coordinates',
      'Weather forecast lookup returning live temperature, humidity, apparent temperature, and wind speed',
      'Weather code mapper translating numeric WMO codes into readable conditions (Clear, Rain, Fog, Snow, Storm)',
      'Dynamic status messaging with loading feedback and error catching',
      'Responsive gradient card design with smooth result unhiding',
    ],
    architecture:
      'Two-step asynchronous pipeline: client requests geocoding data to locate city coordinates, then queries atmospheric forecast data, updating DOM elements dynamically.',
    learningOutcomes: [
      'Fetch API, promises, async and await',
      'Consuming external REST APIs and parsing JSON payloads',
      'Error handling and responsive UI integration',
      'Form validation and conditional logic',
    ],
    githubUrl: 'https://github.com/prepmate/javascript-weather-forecast-app',
    completed: false,
    dailyPlan: [
      { day: 1, title: 'Create the HTML layout', description: 'Add a city input, Search button and weather display area.' },
      { day: 2, title: 'Design the interface', description: 'Use CSS gradients, cards, spacing and responsive layouts.' },
      { day: 3, title: 'Read the city input', description: 'Capture the city name using JavaScript.' },
      { day: 4, title: 'Learn asynchronous JavaScript', description: 'Understand promises, async and await.' },
      { day: 5, title: 'Learn the Fetch API', description: 'Request data from a public weather service.' },
      { day: 6, title: 'Choose a weather API', description: 'Register for an API key if required and review its documentation.' },
      { day: 7, title: 'Search for a city', description: 'Send the city query and handle successful responses.' },
      { day: 8, title: 'Display temperature', description: 'Show the current temperature and city name.' },
      { day: 9, title: 'Display weather conditions', description: 'Show condition descriptions and weather icons.' },
      { day: 10, title: 'Display extra details', description: 'Add humidity, wind speed and feels-like temperature.' },
      { day: 11, title: 'Handle errors', description: 'Display messages for unknown cities, network errors and missing data.' },
      { day: 12, title: 'Add loading feedback', description: 'Show a loading message while a request is running.' },
      { day: 13, title: 'Improve the interface', description: 'Add responsive weather cards and keyboard support.' },
      { day: 14, title: 'Test the application', description: 'Test valid cities, invalid names and API failures.' },
      { day: 15, title: 'Publish the project', description: 'Deploy the frontend and configure the API key safely where possible.' },
    ],
    starterFiles: [
      {
        fileName: 'index.html',
        language: 'html',
        code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Weather App</title>
  <link rel="stylesheet" href="style.css">
  <script src="script.js" defer></script>
</head>
<body>
  <main class="weather-app">
    <h1>Weather Forecast</h1>

    <form id="weatherForm">
      <label for="cityInput">Enter city name</label>
      <div class="search">
        <input id="cityInput" placeholder="e.g. Hyderabad"
               required>
        <button type="submit">Search</button>
      </div>
    </form>

    <p id="status" aria-live="polite">
      Search for a city to see its weather.
    </p>

    <section id="weatherResult" hidden>
      <h2 id="cityName"></h2>
      <p id="temperature"></p>
      <p id="condition"></p>
      <p id="feelsLike"></p>
      <p id="humidity"></p>
      <p id="wind"></p>
    </section>
  </main>
</body>
</html>`,
      },
      {
        fileName: 'style.css',
        language: 'css',
        code: `* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 20px;
  font-family: Arial, sans-serif;
  background: linear-gradient(135deg, #0ea5e9, #4338ca);
  color: #1e293b;
}

.weather-app {
  width: min(100%, 480px);
  padding: 30px;
  border-radius: 20px;
  background: white;
  box-shadow: 0 15px 40px #00000025;
}

h1 {
  text-align: center;
  color: #3730a3;
}

.search {
  display: flex;
  gap: 10px;
  margin-top: 10px;
}

input {
  flex: 1;
  min-width: 0;
  padding: 12px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
}

button {
  padding: 12px 18px;
  color: white;
  background: #4f46e5;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}

#status {
  margin-top: 22px;
  color: #475569;
}

#weatherResult {
  margin-top: 20px;
  padding: 20px;
  text-align: center;
  border-radius: 12px;
  background: #eff6ff;
}

#temperature {
  font-size: 2.5rem;
  font-weight: bold;
}

@media (max-width: 380px) {
  .search {
    flex-direction: column;
  }
}`,
      },
      {
        fileName: 'script.js',
        language: 'javascript',
        code: `const form = document.querySelector("#weatherForm");
const cityInput = document.querySelector("#cityInput");
const status = document.querySelector("#status");
const result = document.querySelector("#weatherResult");

function getCondition(code) {
  if (code === 0) return "Clear sky";
  if ([1, 2, 3].includes(code)) return "Partly cloudy or cloudy";
  if ([45, 48].includes(code)) return "Fog";
  if ([51, 53, 55, 61, 63, 65].includes(code)) return "Rain";
  if ([71, 73, 75].includes(code)) return "Snow";
  if ([95, 96, 99].includes(code)) return "Thunderstorm";
  return "Variable conditions";
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const city = cityInput.value.trim();
  if (!city) return;

  status.textContent = "Loading weather...";
  result.hidden = true;

  try {
    const geoURL =
      "https://geocoding-api.open-meteo.com/v1/search?name=" +
      encodeURIComponent(city) + "&count=1&language=en&format=json";

    const geoResponse = await fetch(geoURL);
    if (!geoResponse.ok) throw new Error("Geocoding request failed.");

    const geoData = await geoResponse.json();
    const place = geoData.results?.[0];

    if (!place) throw new Error("City not found. Try another name.");

    const weatherURL =
      "https://api.open-meteo.com/v1/forecast" +
      \`?latitude=\${place.latitude}&longitude=\${place.longitude}\` +
      "&current=temperature_2m,relative_humidity_2m," +
      "apparent_temperature,wind_speed_10m,weather_code";

    const weatherResponse = await fetch(weatherURL);
    if (!weatherResponse.ok) throw new Error("Weather request failed.");

    const data = await weatherResponse.json();
    const current = data.current;

    document.querySelector("#cityName").textContent =
      \`\${place.name}, \${place.country}\`;

    document.querySelector("#temperature").textContent =
      \`\${current.temperature_2m} °C\`;

    document.querySelector("#condition").textContent =
      getCondition(current.weather_code);

    document.querySelector("#feelsLike").textContent =
      \`Feels like: \${current.apparent_temperature} °C\`;

    document.querySelector("#humidity").textContent =
      \`Humidity: \${current.relative_humidity_2m}%\`;

    document.querySelector("#wind").textContent =
      \`Wind speed: \${current.wind_speed_10m} km/h\`;

    result.hidden = false;
    status.textContent = "Current weather loaded.";
  } catch (error) {
    status.textContent = error.message ||
      "Unable to load weather. Please try again.";
  }
});`,
      },
    ],
    expectedOutput: `WEATHER FORECAST

Enter city name
[ Hyderabad                  ] [Search]

Hyderabad, India

28 °C
Partly cloudy or cloudy

Feels like: 30 °C
Humidity: 65%
Wind speed: 12 km/h

The values above are illustrative. The actual output depends on the live weather data returned by the Open-Meteo API.`,
  },

  // --- SQL & DATABASE PROJECTS ---
  {
    id: 'proj_sql_student_mgmt_30d',
    title: 'Project 1: Student Management Database',
    role: 'SQL',
    difficulty: 'Beginner',
    duration: 'Days 1–15',
    levelBadge: 'Beginner to Intermediate',
    concepts: [
      'CREATE DATABASE & TABLE',
      'Data Types (INT, VARCHAR, DATE, DECIMAL)',
      'PRIMARY KEY & FOREIGN KEY',
      'WHERE, AND, OR, NOT',
      'ORDER BY, LIMIT, DISTINCT',
      'INNER JOIN & LEFT JOIN',
      'Aggregate Functions (COUNT, SUM, AVG, MIN, MAX)',
      'GROUP BY, HAVING, Subqueries & Views',
    ],
    goal: 'Create a database to store and manage student academic information.',
    description:
      'Create a relational MySQL database to store and manage student registration, courses, departments, marks, and attendance records, complete with analytical reports, topper identification, and department-wise insights over Days 1–15.',
    techStack: ['MySQL', 'SQL DDL & DML', 'Primary & Foreign Keys', 'JOINs', 'Aggregates', 'Views & Subqueries'],
    features: [
      'Student registration with department mapping',
      'Course management across academic terms',
      'Marks management with DECIMAL/INT precision',
      'Attendance records with date and status tracking',
      'Student result reports and topper identification',
      'Department-wise student reports and low-attendance alerts',
    ],
    architecture:
      'Normalized 5-table relational database schema (Students, Departments, Courses, Marks, Attendance) connected via PRIMARY KEY and FOREIGN KEY constraints, organized into modular schema, table, query, and report SQL scripts.',
    learningOutcomes: [
      'SQL fundamentals, DDL/DML commands, filtering, sorting, and key constraints (Days 1–9)',
      'Multi-table schema creation, INNER JOIN, LEFT JOIN, and aggregate summaries (Days 10–12)',
      'GROUP BY, HAVING, subqueries, views, and end-to-end academic reporting (Days 13–15)',
    ],
    completed: false,
    dailyPlan: [
      { day: 1, title: 'Introduction to SQL, install MySQL and create database', description: 'Install MySQL Server/Workbench, understand relational databases, and initialize StudentManagementDB.' },
      { day: 2, title: 'CREATE DATABASE and CREATE TABLE', description: 'Practice creating databases and defining initial table structures.' },
      { day: 3, title: 'Data types: INT, VARCHAR, DATE, DECIMAL', description: 'Choose appropriate SQL column types for IDs, names, dates, and marks.' },
      { day: 4, title: 'INSERT INTO – add student records', description: 'Populate tables with sample student, department, and course records.' },
      { day: 5, title: 'SELECT – retrieve student details', description: 'Query full tables and specific columns using SELECT statements.' },
      { day: 6, title: 'WHERE, AND, OR, NOT', description: 'Filter student records based on age, marks, and department conditions.' },
      { day: 7, title: 'ORDER BY, LIMIT, DISTINCT', description: 'Sort student results, restrict top rows, and retrieve unique values.' },
      { day: 8, title: 'UPDATE and DELETE', description: 'Safely modify existing student details and remove test records.' },
      { day: 9, title: 'PRIMARY KEY and FOREIGN KEY', description: 'Enforce entity and referential integrity across related tables.' },
      { day: 10, title: 'Create Students, Courses and Departments tables', description: 'Build the complete Students, Departments, Courses, Marks, and Attendance schema.' },
      { day: 11, title: 'INNER JOIN and LEFT JOIN', description: 'Combine student records with department names, course titles, and marks.' },
      { day: 12, title: 'COUNT, SUM, AVG, MIN, MAX', description: 'Compute summary statistics across students, marks, and attendance.' },
      { day: 13, title: 'GROUP BY and HAVING', description: 'Aggregate course averages and department counts with grouped filters.' },
      { day: 14, title: 'Subqueries and views', description: 'Identify toppers using nested subqueries and create reusable report views.' },
      { day: 15, title: 'Complete project testing and final reports', description: 'Verify all 8 final SQL queries, test edge cases, and write README documentation.' },
    ],
    databaseStructure: `StudentManagementDB/
│
├── database/
│   └── schema.sql
│
├── tables/
│   ├── students.sql
│   ├── departments.sql
│   ├── courses.sql
│   ├── marks.sql
│   └── attendance.sql
│
├── queries/
│   ├── insert.sql
│   ├── select.sql
│   ├── update.sql
│   ├── joins.sql
│   ├── aggregate.sql
│   └── subqueries.sql
│
├── reports/
│   └── student_reports.sql
│
└── README.md`,
    tablesToCreate: [
      { table: 'Students', columns: ['student_id', 'name', 'age', 'email', 'dept_id'] },
      { table: 'Departments', columns: ['dept_id', 'dept_name'] },
      { table: 'Courses', columns: ['course_id', 'course_name'] },
      { table: 'Marks', columns: ['mark_id', 'student_id', 'course_id', 'marks'] },
      { table: 'Attendance', columns: ['attendance_id', 'student_id', 'date', 'status'] },
    ],
    finalQueries: [
      '1. Display all student details.',
      '2. Find students scoring above 80 marks.',
      '3. Find the highest-scoring student.',
      '4. Calculate average marks for each course.',
      '5. Display department-wise student counts.',
      '6. Find students with attendance below 75%.',
      '7. Display the top 5 students.',
      '8. Generate student performance reports.',
    ],
    starterFiles: [
      {
        fileName: 'database/schema.sql',
        language: 'sql',
        code: `CREATE DATABASE IF NOT EXISTS StudentManagementDB;
USE StudentManagementDB;

CREATE TABLE Departments (
    dept_id INT PRIMARY KEY AUTO_INCREMENT,
    dept_name VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE Students (
    student_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    age INT NOT NULL,
    email VARCHAR(120) NOT NULL UNIQUE,
    dept_id INT,
    FOREIGN KEY (dept_id) REFERENCES Departments(dept_id)
);

CREATE TABLE Courses (
    course_id INT PRIMARY KEY AUTO_INCREMENT,
    course_name VARCHAR(100) NOT NULL
);

CREATE TABLE Marks (
    mark_id INT PRIMARY KEY AUTO_INCREMENT,
    student_id INT NOT NULL,
    course_id INT NOT NULL,
    marks DECIMAL(5,2) NOT NULL,
    FOREIGN KEY (student_id) REFERENCES Students(student_id),
    FOREIGN KEY (course_id) REFERENCES Courses(course_id)
);

CREATE TABLE Attendance (
    attendance_id INT PRIMARY KEY AUTO_INCREMENT,
    student_id INT NOT NULL,
    date DATE NOT NULL,
    status VARCHAR(20) NOT NULL,
    FOREIGN KEY (student_id) REFERENCES Students(student_id)
);`,
      },
      {
        fileName: 'reports/student_reports.sql',
        language: 'sql',
        code: `-- 1. Display all student details
SELECT s.student_id, s.name, s.age, s.email, d.dept_name
FROM Students s
LEFT JOIN Departments d ON s.dept_id = d.dept_id;

-- 2. Find students scoring above 80 marks
SELECT s.student_id, s.name, c.course_name, m.marks
FROM Marks m
INNER JOIN Students s ON m.student_id = s.student_id
INNER JOIN Courses c ON m.course_id = c.course_id
WHERE m.marks > 80;

-- 3. Find the highest-scoring student
SELECT s.student_id, s.name, AVG(m.marks) AS avg_marks
FROM Students s
INNER JOIN Marks m ON s.student_id = m.student_id
GROUP BY s.student_id, s.name
ORDER BY avg_marks DESC
LIMIT 1;

-- 4. Calculate average marks for each course
SELECT c.course_name, ROUND(AVG(m.marks), 2) AS average_marks
FROM Courses c
LEFT JOIN Marks m ON c.course_id = m.course_id
GROUP BY c.course_id, c.course_name;

-- 5. Display department-wise student counts
SELECT d.dept_name, COUNT(s.student_id) AS total_students
FROM Departments d
LEFT JOIN Students s ON d.dept_id = s.dept_id
GROUP BY d.dept_id, d.dept_name;

-- 6. Find students with attendance below 75%
SELECT s.student_id, s.name,
       ROUND(SUM(CASE WHEN a.status = 'Present' THEN 1 ELSE 0 END) * 100.0 / COUNT(*), 2) AS attendance_pct
FROM Students s
INNER JOIN Attendance a ON s.student_id = a.student_id
GROUP BY s.student_id, s.name
HAVING attendance_pct < 75;

-- 7. Display the top 5 students
SELECT s.student_id, s.name, ROUND(AVG(m.marks), 2) AS avg_marks
FROM Students s
INNER JOIN Marks m ON s.student_id = m.student_id
GROUP BY s.student_id, s.name
ORDER BY avg_marks DESC
LIMIT 5;

-- 8. Generate student performance reports
CREATE OR REPLACE VIEW StudentPerformanceReport AS
SELECT s.student_id, s.name, d.dept_name,
       ROUND(AVG(m.marks), 2) AS avg_marks,
       CASE
           WHEN AVG(m.marks) >= 85 THEN 'Distinction'
           WHEN AVG(m.marks) >= 60 THEN 'First Class'
           WHEN AVG(m.marks) >= 40 THEN 'Pass'
           ELSE 'Needs Improvement'
       END AS performance_grade
FROM Students s
LEFT JOIN Departments d ON s.dept_id = d.dept_id
LEFT JOIN Marks m ON s.student_id = m.student_id
GROUP BY s.student_id, s.name, d.dept_name;

SELECT * FROM StudentPerformanceReport;`,
      },
    ],
    expectedOutput: `+------------+---------------+------------------+-----------+
| student_id | name          | dept_name        | avg_marks |
+------------+---------------+------------------+-----------+
|          1 | Kavya Reddy   | Computer Science |     92.50 |
|          2 | Aarav Sharma  | Information Tech |     88.00 |
|          3 | Sneha Patel   | Electronics      |     84.75 |
+------------+---------------+------------------+-----------+

Department Counts: Computer Science (42) | Information Tech (36) | Electronics (28)`,
  },
  {
    id: 'proj_sql_ecommerce_sales_30d',
    title: 'Project 2: E-Commerce Sales Analysis System',
    role: 'SQL',
    difficulty: 'Intermediate',
    duration: 'Days 16–30',
    levelBadge: 'Intermediate to Advanced',
    concepts: [
      'Multi-Table Schema Design',
      'INNER, LEFT & RIGHT JOINs',
      'GROUP BY & HAVING',
      'SUM, COUNT & AVG',
      'Subqueries & Nested Queries',
      'CASE Statements & Date Functions',
      'Views & Indexes',
      'Revenue & Cohort Sales Analytics',
    ],
    goal: 'Build a database for an online shopping platform and analyze sales information using SQL.',
    description:
      'Build a complete relational database for an online shopping platform managing customers, products, orders, order items, and payments, then perform revenue calculations, best-seller ranking, and customer purchase analysis over Days 16–30.',
    techStack: ['MySQL', 'Multi-Table JOINs', 'Subqueries', 'CASE & Date Functions', 'Views & Indexes', 'Sales Analytics'],
    features: [
      'Customer information and city segmentation',
      'Product management with pricing and categories',
      'Order management with order dates and status tracking',
      'Payment records across payment methods',
      'Sales analysis and total/monthly revenue calculation',
      'Best-selling products and category-wise sales breakdown',
      'Customer purchase analysis and inactive customer detection',
    ],
    architecture:
      '5-table transactional e-commerce schema (Customers, Products, Orders, Order_Items, Payments) indexed for analytical reporting across sales, customer lifetime value, and product performance views.',
    learningOutcomes: [
      'E-commerce relational modeling across Customers, Products, Orders, Order_Items, and Payments (Days 16–20)',
      'Multi-table INNER, LEFT, and RIGHT JOINs with GROUP BY, HAVING, and aggregate metrics (Days 21–25)',
      'Nested subqueries, CASE logic, date functions, views, indexes, and complete sales reporting (Days 26–30)',
    ],
    completed: false,
    dailyPlan: [
      { day: 16, title: 'Project introduction and create database', description: 'Define the e-commerce business requirements and initialize EcommerceSalesDB.' },
      { day: 17, title: 'Create Customers and Products tables', description: 'Design customer profiles and product catalog schemas with keys and constraints.' },
      { day: 18, title: 'Insert customer and product records', description: 'Seed realistic sample customers across cities and multi-category products.' },
      { day: 19, title: 'Create Orders and Order_Items tables', description: 'Model one-to-many customer orders and line-item quantities with foreign keys.' },
      { day: 20, title: 'Create Payments table', description: 'Store order payment amounts and payment methods linked to Orders.' },
      { day: 21, title: 'SELECT, WHERE and ORDER BY', description: 'Filter completed orders, search products by category, and sort by price.' },
      { day: 22, title: 'INNER JOIN and LEFT JOIN', description: 'Join orders with customers and identify products never ordered.' },
      { day: 23, title: 'RIGHT JOIN and multiple-table JOINs', description: 'Combine Customers, Orders, Order_Items, Products, and Payments in unified queries.' },
      { day: 24, title: 'GROUP BY and HAVING', description: 'Group sales by category and customer, filtering high-value segments.' },
      { day: 25, title: 'SUM, COUNT and AVG', description: 'Calculate total revenue, order counts, and average order value.' },
      { day: 26, title: 'Subqueries and nested queries', description: 'Identify top customers and best-selling products using nested SQL queries.' },
      { day: 27, title: 'CASE statements and date functions', description: 'Segment customer tiers with CASE and compute monthly revenue with DATE_FORMAT/MONTH.' },
      { day: 28, title: 'Views and indexes', description: 'Create reusable sales/customer/product views and add indexes for faster lookups.' },
      { day: 29, title: 'Advanced sales analysis queries', description: 'Build and verify all 10 analytical SQL queries and monthly peak reports.' },
      { day: 30, title: 'Final testing, documentation and GitHub upload', description: 'Validate query outputs, write README.md, and push EcommerceSalesDB to GitHub.' },
    ],
    databaseStructure: `EcommerceSalesDB/
│
├── database/
│   └── schema.sql
│
├── tables/
│   ├── customers.sql
│   ├── products.sql
│   ├── orders.sql
│   ├── order_items.sql
│   └── payments.sql
│
├── queries/
│   ├── insert.sql
│   ├── select.sql
│   ├── joins.sql
│   ├── aggregate.sql
│   ├── subqueries.sql
│   └── advanced_queries.sql
│
├── reports/
│   ├── sales_report.sql
│   ├── customer_report.sql
│   └── product_report.sql
│
└── README.md`,
    tablesToCreate: [
      { table: 'Customers', columns: ['customer_id', 'name', 'email', 'city'] },
      { table: 'Products', columns: ['product_id', 'product_name', 'price', 'category'] },
      { table: 'Orders', columns: ['order_id', 'customer_id', 'order_date', 'status'] },
      { table: 'Order_Items', columns: ['item_id', 'order_id', 'product_id', 'quantity'] },
      { table: 'Payments', columns: ['payment_id', 'order_id', 'amount', 'payment_method'] },
    ],
    finalQueries: [
      '1. Find total sales revenue.',
      '2. Find the best-selling product.',
      '3. Find the top 10 customers by spending.',
      '4. Calculate monthly revenue.',
      '5. Find products that have never been ordered.',
      "6. Find customers who haven't purchased anything.",
      '7. Calculate category-wise sales.',
      '8. Find the average order value.',
      '9. Find the highest revenue-generating month.',
      '10. Generate a complete sales report.',
    ],
    starterFiles: [
      {
        fileName: 'database/schema.sql',
        language: 'sql',
        code: `CREATE DATABASE IF NOT EXISTS EcommerceSalesDB;
USE EcommerceSalesDB;

CREATE TABLE Customers (
    customer_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(120) NOT NULL UNIQUE,
    city VARCHAR(80) NOT NULL
);

CREATE TABLE Products (
    product_id INT PRIMARY KEY AUTO_INCREMENT,
    product_name VARCHAR(120) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    category VARCHAR(80) NOT NULL
);

CREATE TABLE Orders (
    order_id INT PRIMARY KEY AUTO_INCREMENT,
    customer_id INT NOT NULL,
    order_date DATE NOT NULL,
    status VARCHAR(30) NOT NULL,
    FOREIGN KEY (customer_id) REFERENCES Customers(customer_id)
);

CREATE TABLE Order_Items (
    item_id INT PRIMARY KEY AUTO_INCREMENT,
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL,
    FOREIGN KEY (order_id) REFERENCES Orders(order_id),
    FOREIGN KEY (product_id) REFERENCES Products(product_id)
);

CREATE TABLE Payments (
    payment_id INT PRIMARY KEY AUTO_INCREMENT,
    order_id INT NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    payment_method VARCHAR(50) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES Orders(order_id)
);`,
      },
      {
        fileName: 'reports/sales_report.sql',
        language: 'sql',
        code: `-- 1. Find total sales revenue
SELECT ROUND(SUM(amount), 2) AS total_sales_revenue
FROM Payments;

-- 2. Find the best-selling product
SELECT p.product_id, p.product_name, SUM(oi.quantity) AS total_units_sold
FROM Products p
INNER JOIN Order_Items oi ON p.product_id = oi.product_id
GROUP BY p.product_id, p.product_name
ORDER BY total_units_sold DESC
LIMIT 1;

-- 3. Find the top 10 customers by spending
SELECT c.customer_id, c.name, c.city, ROUND(SUM(pay.amount), 2) AS total_spent
FROM Customers c
INNER JOIN Orders o ON c.customer_id = o.customer_id
INNER JOIN Payments pay ON o.order_id = pay.order_id
GROUP BY c.customer_id, c.name, c.city
ORDER BY total_spent DESC
LIMIT 10;

-- 4. Calculate monthly revenue
SELECT DATE_FORMAT(o.order_date, '%Y-%m') AS sales_month,
       ROUND(SUM(pay.amount), 2) AS monthly_revenue
FROM Orders o
INNER JOIN Payments pay ON o.order_id = pay.order_id
GROUP BY DATE_FORMAT(o.order_date, '%Y-%m')
ORDER BY sales_month;

-- 5. Find products that have never been ordered
SELECT p.product_id, p.product_name, p.category
FROM Products p
LEFT JOIN Order_Items oi ON p.product_id = oi.product_id
WHERE oi.item_id IS NULL;

-- 6. Find customers who haven't purchased anything
SELECT c.customer_id, c.name, c.email, c.city
FROM Customers c
LEFT JOIN Orders o ON c.customer_id = o.customer_id
WHERE o.order_id IS NULL;

-- 7. Calculate category-wise sales
SELECT p.category, ROUND(SUM(oi.quantity * p.price), 2) AS category_sales
FROM Products p
INNER JOIN Order_Items oi ON p.product_id = oi.product_id
GROUP BY p.category
ORDER BY category_sales DESC;

-- 8. Find the average order value
SELECT ROUND(AVG(amount), 2) AS average_order_value
FROM Payments;

-- 9. Find the highest revenue-generating month
SELECT DATE_FORMAT(o.order_date, '%Y-%m') AS peak_month,
       ROUND(SUM(pay.amount), 2) AS revenue
FROM Orders o
INNER JOIN Payments pay ON o.order_id = pay.order_id
GROUP BY DATE_FORMAT(o.order_date, '%Y-%m')
ORDER BY revenue DESC
LIMIT 1;

-- 10. Generate a complete sales report
CREATE OR REPLACE VIEW CompleteSalesReport AS
SELECT o.order_id, o.order_date, o.status, c.name AS customer_name, c.city,
       p.product_name, p.category, oi.quantity,
       (oi.quantity * p.price) AS line_total, pay.payment_method
FROM Orders o
INNER JOIN Customers c ON o.customer_id = c.customer_id
INNER JOIN Order_Items oi ON o.order_id = oi.order_id
INNER JOIN Products p ON oi.product_id = p.product_id
LEFT JOIN Payments pay ON o.order_id = pay.order_id;

SELECT * FROM CompleteSalesReport;`,
      },
    ],
    expectedOutput: `+---------------------+------------------+-----------------+
| total_sales_revenue | average_order_val| peak_month      |
+---------------------+------------------+-----------------+
|           482500.00 |          2412.50 | 2026-10         |
+---------------------+------------------+-----------------+

Best-Selling Product: Wireless Mechanical Keyboard (148 units)
Top Category: Electronics (Rs. 295,400.00)`,
  },
  {
    id: 'proj_sql_1',
    title: 'University Campus Placement Relational Database Schema',
    role: 'SQL',
    difficulty: 'Intermediate',
    description:
      'An enterprise relational database design modeling students, company drives, interview rounds, offers, and department statistics with optimized indexes.',
    techStack: ['PostgreSQL', 'SQL', 'ER Diagrams', 'Stored Procedures'],
    features: [
      'Third Normal Form (3NF) relational schema with constraints and foreign keys',
      'Complex analytic queries using Window Functions (RANK, DENSE_RANK, NTILE)',
      'Stored procedures for automated shortlisting based on CGPA and skills',
      'B-Tree and GIN indexing strategies reducing query times by 80%',
    ],
    architecture:
      'Production SQL schema with views, triggers, partitioned tables, and backup scripts.',
    learningOutcomes: [
      'Advanced SQL joins, subqueries, Common Table Expressions (WITH clause)',
      'Database normalization, query execution plans (EXPLAIN ANALYZE), and ACID transactions',
    ],
    completed: false,
  },

  // --- HTML PROJECTS ---
  {
    id: 'proj_html_1',
    title: 'Project 1: Personal Profile Website',
    role: 'HTML',
    difficulty: 'Beginner',
    description:
      'A complete personal profile website with 10 structured steps: header, about me, skills, education table, projects, contact, navigation, and footer.',
    techStack: ['HTML5', 'Semantic HTML', 'Tables', 'Hyperlinks', 'Forms'],
    features: [
      'Step 1-3: HTML5 structure, header with professional title & image, and About Me introduction',
      'Step 4-5: Skills section (HTML, CSS, JS, Python, React) and Education table (Degree, College, Year, CGPA)',
      'Step 6-7: 3 Project showcases and Contact section (Email, Phone, Location, LinkedIn, GitHub)',
      'Step 8-10: Navigation links, copyright footer, and W3C tag closure & alt text verification',
    ],
    architecture:
      'Multi-section single page document structured with semantic <header>, <nav>, <main>, <section>, and <footer> tags.',
    learningOutcomes: [
      'Document structuring, clean tag nesting, and tabular data presentation',
      'Anchor navigation jumps and accessible media metadata',
    ],
    completed: false,
  },
  {
    id: 'proj_html_2',
    title: 'Project 2: Student Registration Form',
    role: 'HTML',
    difficulty: 'Beginner',
    description:
      'A full-featured student registration form with personal details, course dropdown, hobby checkboxes, gender radios, profile upload, and HTML5 validation.',
    techStack: ['HTML5 Forms', 'Input Validation', 'Regex Patterns', 'File Upload'],
    features: [
      'Full Name, Email, Phone, and Password input fields with required validation',
      'Date of Birth, Gender (radio buttons), and Address fields',
      'Course selection dropdown (<select>), hobby checkboxes, and profile-picture file upload',
      'Submit & Reset buttons with HTML5 validation (required, type, min, max, pattern)',
    ],
    architecture:
      'Accessible form design using explicit <label for="..."> associations and constraint validation attributes.',
    learningOutcomes: [
      'Mastery of form input types, radio groups, file attachments, and client-side validation rules',
    ],
    completed: false,
  },
  {
    id: 'proj_html_3',
    title: 'Project 3: College Website',
    role: 'HTML',
    difficulty: 'Intermediate',
    description:
      'An institutional college portal featuring department navigation, about section, course catalogs, faculty table, events, image gallery, and contact form.',
    techStack: ['HTML5', 'Tables', 'Image Gallery', 'Forms', 'Semantic Layout'],
    features: [
      'Header with college name and logo with Home, About, Courses, Faculty, Contact navigation',
      'Courses section and structured Faculty table',
      'Events section and multi-image campus gallery',
      'Interactive student contact form and informative institutional footer',
    ],
    architecture:
      'Institutional portal architecture dividing campus resources into clean semantic sections.',
    learningOutcomes: [
      'Structuring complex multi-topic webpages with semantic landmarks and accessible tabular data',
    ],
    completed: false,
  },
  {
    id: 'proj_html_4',
    title: 'Project 4: Online Food Menu',
    role: 'HTML',
    difficulty: 'Intermediate',
    description:
      'A restaurant menu and ordering webpage with categories (Starters, Main Course, Desserts, Drinks), food photography, prices, customer details, and order summary table.',
    techStack: ['HTML5', 'Tables', 'Forms', 'Media', 'Semantic Tags'],
    features: [
      'Restaurant branding header and navigation (Home, Menu, About, Contact)',
      'Categorized dishes with food photos, names, descriptions, and price tags',
      'Online food ordering form collecting customer address and phone details',
      'Order summary table itemizing quantity, rate, and total balance',
    ],
    architecture:
      'Content-rich menu catalog combining structured product descriptions with checkout form fields.',
    learningOutcomes: [
      'Building e-commerce style menus and calculating tabular data alignments in HTML',
    ],
    completed: false,
  },
  {
    id: 'proj_html_5',
    title: 'Project 5: Online Clothing Store',
    role: 'HTML',
    difficulty: 'Intermediate',
    description:
      'An e-commerce clothing storefront with categories (Men, Women, Offers), product cards with size/color selections, Add to Cart buttons, customer registration, and order summary.',
    techStack: ['HTML5', 'Product Cards', 'E-commerce Forms', 'Tables'],
    features: [
      'Store header and navigation bar (Home, Men, Women, Offers, Contact)',
      'Product cards with image, product title, description, and price',
      'Size and color selection dropdowns with Add to Cart action buttons',
      'Customer registration form, order form, and itemized order summary table',
    ],
    architecture:
      'Catalog and checkout flow constructed strictly using standard HTML elements.',
    learningOutcomes: [
      'Product card composition, form controls for sizing/variants, and order summary tables',
    ],
    completed: false,
  },
  {
    id: 'proj_html_6',
    title: 'Project 6: Online Course Website',
    role: 'HTML',
    difficulty: 'Advanced',
    description:
      'An e-learning academy platform with course listings, duration/pricing badges, instructor bios, syllabus lists, embedded lecture video, registration, and enrollment forms.',
    techStack: ['HTML5 Multimedia', 'Video Player', 'Forms', 'Lists', 'Semantics'],
    features: [
      'Course catalog displaying title, thumbnail, description, duration, and price',
      'Instructor profiles and curriculum syllabus organized with nested lists',
      'Native <video> player with controls for lecture previews',
      'Student registration form, enrollment checkout form, and social footer',
    ],
    architecture:
      'Educational portal layout integrating native multimedia with student enrollment workflows.',
    learningOutcomes: [
      'HTML5 native video embedding, syllabus lists, and multi-tier enrollment forms',
    ],
    completed: false,
  },
  {
    id: 'proj_html_7',
    title: 'Project 7: Travel Website',
    role: 'HTML',
    difficulty: 'Advanced',
    description:
      'A travel agency portal with destination highlights, scenic photo galleries, package comparison tables, booking forms with date/guest counts, and destination dropdowns.',
    techStack: ['HTML5', 'Travel Forms', 'Comparison Tables', 'Galleries'],
    features: [
      'Destination showcases with scenic photography and descriptions',
      'Holiday package comparison table analyzing duration, hotel tier, and price',
      'Booking form with travel dates, number of persons, and destination dropdown',
      'Contact section, inquiry forms, and customer support footer',
    ],
    architecture:
      'Tourism portal layout balancing visual destination galleries with structured booking forms.',
    learningOutcomes: [
      'Building comparative matrices using table spanning and travel booking forms',
    ],
    completed: false,
  },
  {
    id: 'proj_html_8',
    title: 'Project 8: Job Portal',
    role: 'HTML',
    difficulty: 'Advanced',
    description:
      'A career and job opening recruitment board featuring job cards (title, company, location, skills, salary), search filters, candidate registration, resume upload, and job application forms.',
    techStack: ['HTML5', 'Job Cards', 'Resume Upload', 'Search Forms', 'Semantics'],
    features: [
      'Navigation bar with Jobs, Companies, Login, and Register links',
      'Job listings displaying title, company, location, required skills, and salary',
      'Search form with category filtering and keyword search',
      'Candidate registration form with resume file upload and job application form',
    ],
    architecture:
      'Recruitment platform skeleton coordinating job listings with applicant submission flows.',
    learningOutcomes: [
      'Job board layouts, multipart form file uploads, and search filter interfaces',
    ],
    completed: false,
  },
  {
    id: 'proj_html_9',
    title: 'Project 9: Student Placement Preparation Website',
    role: 'HTML',
    difficulty: 'Advanced',
    description:
      'A full student placement preparation platform featuring programming language catalogs, learning roadmaps (Beginner/Intermediate/Advanced), coding practice, interview prep, resume form, and job roles table.',
    techStack: ['HTML5', 'Placement System', 'Roadmaps', 'Interview Hub', 'Tables'],
    features: [
      'Programming languages list (HTML, CSS, JavaScript, Python, Java, C, C++) with descriptions & career prospects',
      'Structured Learning Roadmap across Beginner, Intermediate, and Advanced milestones',
      'Coding practice categories (Basic, Intermediate, Advanced) and Interview Prep (Technical, HR, Coding)',
      'Resume preparation form (Name, Education, Skills, Projects, Certifications) and Job Roles matrix table',
    ],
    architecture:
      'Comprehensive campus career preparation portal modeling the complete engineering placement journey.',
    learningOutcomes: [
      'End-to-end web engineering, accessible forms, structured tabular data, and career roadmap UI',
    ],
    completed: false,
  },

  // --- CSS PROJECTS: 2 PROJECTS IN 30 DAYS ---
  {
    id: 'proj_css_portfolio',
    title: 'Personal Portfolio Website',
    role: 'CSS',
    difficulty: 'Beginner',
    duration: 'Days 1–15',
    levelBadge: 'Beginner to Intermediate',
    concepts: ['HTML', 'CSS', 'Flexbox', 'Responsive Design', 'CSS Variables', 'Animations', 'Keyframes', 'Transitions', 'Gradients'],
    goal: 'Build a responsive, modern dark-themed developer portfolio showcasing Home, About Me, Skills, Projects, Education, and Contact sections with smooth animations.',
    description:
      'A responsive developer portfolio website with navigation bar, hero section, skills cards, about me, and contact sections with custom animations and media queries over a 15-day milestone plan.',
    techStack: ['HTML5', 'CSS3', 'Flexbox', 'CSS Grid', 'CSS Variables', 'Keyframes Animations', 'Media Queries'],
    features: [
      'Responsive sticky navigation bar with hover effects and brand logo',
      'Dark-themed hero banner with gradient background, fluid typography, and CTA button',
      'About section detailing biography and background with clean spacing',
      'Interactive skills cards with hover lift transitions and border highlights',
      'Education timeline and projects gallery grid',
      'Responsive mobile layout using media queries and smooth scrolling',
    ],
    architecture:
      'Pure HTML5 semantic structure linked with a modular CSS stylesheet leveraging CSS Custom Properties for theme tokens, Flexbox for layout alignment, and media queries for mobile adaptation.',
    learningOutcomes: [
      'CSS selectors, colors, typography and the CSS box model',
      'Flexbox layout, wrapping, and cross-axis alignment',
      'Smooth scrolling and subtle keyframe entrance animations',
      'Writing mobile-first responsive media queries',
    ],
    githubUrl: 'https://github.com/prepmate/css-personal-portfolio',
    completed: false,
    dailyPlan: [
      { day: 1, title: 'Create project folders', description: 'Create index.html and style.css and link the stylesheet.' },
      { day: 2, title: 'Build the navigation bar', description: 'Style your logo, navigation links and spacing.' },
      { day: 3, title: 'Design the hero section', description: 'Add your name, introduction, buttons and profile image.' },
      { day: 4, title: 'Choose fonts and colors', description: 'Use Google Fonts, CSS variables and a consistent color palette.' },
      { day: 5, title: 'Create the About section', description: 'Style your biography, background and interests.' },
      { day: 6, title: 'Design the Skills section', description: 'Create skill cards using Flexbox or Grid.' },
      { day: 7, title: 'Build the Projects section', description: 'Display project cards with images and descriptions.' },
      { day: 8, title: 'Add the Education section', description: 'Style education details and timeline elements.' },
      { day: 9, title: 'Design the Contact section', description: 'Create a contact form layout with styled inputs.' },
      { day: 10, title: 'Style buttons and links', description: 'Add hover states, transitions and focus indicators.' },
      { day: 11, title: 'Add background effects', description: 'Use gradients, shadows, borders and decorative shapes.' },
      { day: 12, title: 'Create animations', description: 'Use CSS keyframes for subtle entrance and floating effects.' },
      { day: 13, title: 'Make it responsive', description: 'Use media queries for mobile, tablet and desktop.' },
      { day: 14, title: 'Test the website', description: 'Fix alignment, overflow, font and image issues.' },
      { day: 15, title: 'Finalize the portfolio', description: 'Polish the design and publish it using GitHub Pages or Netlify.' },
    ],
    starterFiles: [
      {
        fileName: 'index.html',
        language: 'html',
        code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My Portfolio</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <nav>
      <h2 class="logo">MyPortfolio</h2>
      <ul>
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  </header>

  <section id="home" class="hero">
    <p>Hello, I'm</p>
    <h1>Your Name</h1>
    <h2>Frontend Developer</h2>
    <p>I create beautiful and responsive websites.</p>
    <a href="#about" class="btn">Explore My Portfolio</a>
  </section>

  <section id="about" class="section">
    <h2>About Me</h2>
    <p>I am learning web development and CSS design.</p>
  </section>

  <section id="skills" class="section">
    <h2>My Skills</h2>
    <div class="cards">
      <div class="card">HTML</div>
      <div class="card">CSS</div>
      <div class="card">Responsive Design</div>
    </div>
  </section>

  <section id="contact" class="section">
    <h2>Contact Me</h2>
    <p>Email: yourname@example.com</p>
  </section>
</body>
</html>`,
      },
      {
        fileName: 'style.css',
        language: 'css',
        code: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: Arial, sans-serif;
  background: #0f172a;
  color: white;
}

nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 22px 8%;
  background: #111827;
}

.logo {
  color: #60a5fa;
}

nav ul {
  display: flex;
  gap: 20px;
  list-style: none;
}

nav a {
  color: white;
  text-decoration: none;
  transition: color 0.3s;
}

nav a:hover {
  color: #60a5fa;
}

.hero {
  min-height: 75vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  gap: 18px;
  padding: 40px 20px;
  background: linear-gradient(135deg, #0f172a, #312e81);
}

.hero h1 {
  font-size: clamp(2.5rem, 7vw, 4.5rem);
  color: #60a5fa;
}

.btn {
  padding: 12px 24px;
  border-radius: 8px;
  background: #3b82f6;
  color: white;
  text-decoration: none;
  transition: transform 0.3s, background 0.3s;
}

.btn:hover {
  background: #2563eb;
  transform: translateY(-3px);
}

.section {
  padding: 70px 8%;
  text-align: center;
}

.section h2 {
  margin-bottom: 25px;
}

.cards {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 20px;
}

.card {
  padding: 25px;
  min-width: 150px;
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 12px;
  transition: transform 0.3s;
}

.card:hover {
  transform: translateY(-8px);
}

@media (max-width: 600px) {
  nav {
    flex-direction: column;
    gap: 18px;
  }

  nav ul {
    flex-wrap: wrap;
    justify-content: center;
    gap: 12px;
  }
}`,
      },
    ],
    expectedOutput: `You should see a dark portfolio website with a navigation bar, centered introduction, blue button and skills cards. The starter code includes the main layout; the other sections and effects can be improved throughout the 15 days.`,
  },
  {
    id: 'proj_css_ecommerce',
    title: 'Fashion E-commerce Website UI',
    role: 'CSS',
    difficulty: 'Intermediate',
    duration: 'Days 16–30',
    levelBadge: 'Intermediate',
    concepts: ['HTML', 'CSS Grid', 'Flexbox', 'Hover Effects', 'Card Design', 'Sale Banners', 'Responsive Grids', 'Typography'],
    goal: 'Create a stylish fashion e-commerce storefront with navigation bar, product cards, category tiles, sale banners, product grids, hover effects, and responsive design.',
    description:
      'A fashion storefront UI featuring an elegant navigation bar, hero banner, category tiles, responsive product grids with auto-fit and minmax, hover elevations, and shopping cart elements over a 15-day milestone plan.',
    techStack: ['HTML5', 'CSS3', 'CSS Grid (auto-fit, minmax)', 'Flexbox', 'Responsive Design', 'Transitions & Shadows'],
    features: [
      'Minimalist fashion brand navbar with logo, menu links, and shopping bag button',
      'Warm aesthetic hero banner with "Dress Your Style" headline and Shop Now CTA',
      'Category card tiles (Shirts, Trousers, Jackets) with styled backgrounds',
      'Responsive trending product grid using CSS Grid repeat(auto-fit, minmax(220px, 1fr))',
      'Product cards with image aspect-ratio, pricing, hover elevation, and action button',
      'Mobile-optimized navigation and stacking for small viewports',
    ],
    architecture:
      'Semantic HTML5 e-commerce layout styled with CSS Grid and modern aspect-ratio CSS properties, clean box-shadow elevations on hover, and fluid font sizing using clamp().',
    learningOutcomes: [
      'Mastering CSS Grid auto-fit and minmax patterns for fluid cards',
      'Implementing elegant hover states with box-shadows and micro-transforms',
      'Maintaining consistent aspect ratios with object-fit: cover for e-commerce products',
      'Responsive layout optimization for mobile and tablet screens',
    ],
    githubUrl: 'https://github.com/prepmate/css-fashion-ecommerce-ui',
    completed: false,
    dailyPlan: [
      { day: 1, title: 'Create the project files', description: 'Set up index.html and style.css.' },
      { day: 2, title: 'Design the navigation bar', description: 'Add brand logo, menu links and shopping bag icon.' },
      { day: 3, title: 'Create a hero banner', description: 'Add a large fashion banner, headline and Shop Now button.' },
      { day: 4, title: 'Style product categories', description: 'Create category cards for shirts, trousers, jackets and shoes.' },
      { day: 5, title: 'Build product cards', description: 'Add product images, names and prices.' },
      { day: 6, title: 'Create a responsive product grid', description: 'Use CSS Grid with auto-fit and minmax.' },
      { day: 7, title: 'Design sale banners', description: 'Style discount sections and promotional messages.' },
      { day: 8, title: 'Add product badges', description: 'Create New, Sale and Best Seller labels.' },
      { day: 9, title: 'Style buttons and links', description: 'Add hover effects, transitions and focus states.' },
      { day: 10, title: 'Design product details layout', description: 'Create an image area and product information panel.' },
      { day: 11, title: 'Create a shopping bag UI', description: 'Design a static cart summary and item rows.' },
      { day: 12, title: 'Add footer and newsletter UI', description: 'Style store information, links and an email field.' },
      { day: 13, title: 'Make it responsive', description: 'Optimize navigation, cards and banners for small screens.' },
      { day: 14, title: 'Polish the design', description: 'Improve typography, spacing, image sizes and accessibility.' },
      { day: 15, title: 'Test and publish', description: 'Check the pages and deploy the frontend.' },
    ],
    starterFiles: [
      {
        fileName: 'index.html',
        language: 'html',
        code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>StyleHub Fashion</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header class="navbar">
    <h2>STYLEHUB</h2>
    <nav>
      <a href="#home">Home</a>
      <a href="#categories">Categories</a>
      <a href="#products">Products</a>
    </nav>
    <a href="#cart" class="bag">Shopping Bag</a>
  </header>

  <section class="banner" id="home">
    <div>
      <p>NEW SEASON COLLECTION</p>
      <h1>Dress Your Style</h1>
      <p>Discover your next favorite look.</p>
      <a href="#products" class="shop-btn">Shop Now</a>
    </div>
  </section>

  <section id="categories" class="section">
    <h2>Shop Categories</h2>
    <div class="categories">
      <div class="category">Shirts</div>
      <div class="category">Trousers</div>
      <div class="category">Jackets</div>
    </div>
  </section>

  <section id="products" class="section">
    <h2>Trending Products</h2>
    <div class="products">
      <article class="product">
        <img src="https://placehold.co/400x450?text=Classic+Shirt"
             alt="Classic shirt">
        <h3>Classic Shirt</h3>
        <p>₹999</p>
        <button type="button">View Product</button>
      </article>

      <article class="product">
        <img src="https://placehold.co/400x450?text=Casual+Jacket"
             alt="Casual jacket">
        <h3>Casual Jacket</h3>
        <p>₹1,999</p>
        <button type="button">View Product</button>
      </article>

      <article class="product">
        <img src="https://placehold.co/400x450?text=Smart+Trousers"
             alt="Smart trousers">
        <h3>Smart Trousers</h3>
        <p>₹1,299</p>
        <button type="button">View Product</button>
      </article>
    </div>
  </section>

  <footer id="cart">
    <p>STYLEHUB — Find Your Style.</p>
    <p>© 2026 StyleHub</p>
  </footer>
</body>
</html>`,
      },
      {
        fileName: 'style.css',
        language: 'css',
        code: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: Arial, sans-serif;
  color: #222;
  background: #faf8f4;
}

.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 22px 6%;
  background: #fff;
}

.navbar h2 {
  letter-spacing: 3px;
}

.navbar nav {
  display: flex;
  flex-wrap: wrap;
  gap: 22px;
}

.navbar a {
  color: #222;
  text-decoration: none;
}

.navbar a:hover {
  color: #9a6845;
}

.bag {
  border: 1px solid #222;
  padding: 10px 14px;
}

.banner {
  min-height: 400px;
  padding: 60px 8%;
  display: flex;
  align-items: center;
  background: linear-gradient(110deg, #e8d8c8, #f7eee4);
}

.banner h1 {
  font-size: clamp(2.5rem, 6vw, 4.5rem);
  margin: 15px 0;
}

.banner p {
  margin-bottom: 18px;
}

.shop-btn {
  display: inline-block;
  padding: 13px 25px;
  background: #222;
  color: white;
  text-decoration: none;
  transition: background 0.3s;
}

.shop-btn:hover {
  background: #9a6845;
}

.section {
  padding: 60px 6%;
  text-align: center;
}

.section h2 {
  margin-bottom: 30px;
}

.categories,
.products {
  display: grid;
  grid-template-columns: repeat(
    auto-fit, minmax(min(100%, 220px), 1fr)
  );
  gap: 25px;
}

.category {
  padding: 55px 15px;
  background: #e8d8c8;
  font-size: 1.3rem;
  font-weight: bold;
}

.product {
  background: white;
  padding: 15px;
  text-align: left;
  transition: transform 0.3s, box-shadow 0.3s;
}

.product:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 24px #00000018;
}

.product img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 4.5;
  object-fit: cover;
}

.product h3,
.product p {
  margin-top: 12px;
}

.product button {
  width: 100%;
  margin-top: 15px;
  padding: 12px;
  border: none;
  background: #222;
  color: white;
  cursor: pointer;
}

.product button:hover {
  background: #9a6845;
}

footer {
  padding: 30px;
  background: #222;
  color: white;
  text-align: center;
}

@media (max-width: 650px) {
  .navbar {
    flex-direction: column;
  }

  .navbar nav {
    justify-content: center;
  }

  .banner {
    min-height: 320px;
  }
}`,
      },
    ],
    expectedOutput: `You should see a fashion storefront with a navigation bar, a promotional banner, category tiles, product cards with prices and buttons, and a footer.\n\nNote: These are HTML and CSS projects. Buttons and shopping features are visual only until you add JavaScript and, if needed, a backend.`,
  },

  // --- DJANGO PROJECTS ---
  {
    id: 'proj_dj_1',
    title: 'Django Placement Management & Campus Recruitment Portal',
    role: 'Django',
    difficulty: 'Advanced',
    description:
      'A full-featured web portal managing student applications, company recruitment drives, interview slot bookings, and offer rollouts built with Django MVT and PostgreSQL.',
    techStack: ['Django', 'Python', 'PostgreSQL', 'Django ORM', 'Bootstrap/Tailwind'],
    features: [
      'Role-based access control (Student, Recruiter, Placement Officer) with custom User model',
      'Optimized database queries eliminating N+1 issues using select_related and prefetch_related',
      'Automated email notifications on interview status updates using Django signals',
      'Comprehensive admin backoffice with custom filters, search, and CSV export actions',
    ],
    architecture:
      'Django MVT monolithic architecture with relational PostgreSQL database and Gunicorn WSGI server.',
    learningOutcomes: [
      'Django ORM querying, migrations, signals, and security best practices',
      'Session authentication, CSRF protection, and model form validation',
    ],
    completed: false,
  },

  // --- REACT PROJECTS ---
  {
    id: 'proj_react_1',
    title: 'Real-time Placement Prep Dashboard & Live Code Runner',
    role: 'React',
    difficulty: 'Advanced',
    description:
      'A high-performance Single Page Application (SPA) built with React, Vite, and Tailwind CSS, featuring interactive syllabus tracking, live code sandbox, and voice mock interview analysis.',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'SpeechSynthesis API'],
    features: [
      'Custom hooks for speech-to-text voice recording and audio playback',
      'Fine-grained state management with React Context API and custom reducers',
      'Optimistic UI updates, responsive design, and smooth confetti celebrations',
      'Accessible keyboard navigation with zero external UI bloat',
    ],
    architecture:
      'Component-driven React SPA built on Vite with functional components, hooks, and client-side routing.',
    learningOutcomes: [
      'Modern React hooks (useState, useEffect, useMemo, useCallback, useRef)',
      'Web Speech API integration and accessible frontend design systems',
    ],
    completed: false,
  },

  // --- C PROGRAMMING: 2 PROJECTS IN 30 DAYS ---
  {
    id: 'proj_c_1',
    title: 'Student Management System',
    role: 'C',
    difficulty: 'Beginner',
    duration: 'Days 1–15',
    levelBadge: 'Beginner to Intermediate',
    concepts: ['Variables', 'Loops', 'Functions', 'Arrays', 'Structures', 'Pointers', 'File Handling'],
    goal: 'Store student details, search records, calculate marks and manage student information.',
    description:
      'Store student details, search records, calculate marks, and manage student information using C structures, functions, pointers, and persistent file handling over a 15-day milestone roadmap.',
    techStack: ['C (C11/C17)', 'GCC Compiler', 'Structures', 'Pointers', 'File Handling (fopen, fread, fwrite)', 'stdio.h & stdlib.h'],
    features: [
      'Interactive console menu (Add, View, Search, Update, Delete, Exit)',
      'Group student records (ID, name, age, marks) into clean C structures',
      'Prevent duplicate student IDs with linear validation scans',
      'Tabular record display with formatted grade calculations and pass/fail verdicts',
      'Persistent storage to disk using binary file handling so data survives program restarts',
      'Robust error handling for invalid input buffers and boundary conditions',
    ],
    architecture:
      'Modular C console architecture separating UI menus, validation routines, memory operations, and file storage into clean reusable functions (addStudent, displayStudents, searchStudent, updateStudent, deleteStudent, saveToFile, loadFromFile).',
    learningOutcomes: [
      'Mastering C structures, arrays of structures, and pass-by-pointer semantics',
      'Implementing binary and text file persistence with error checking',
      'Defensive input handling to avoid scanf buffer overflows and infinite loops',
      'Writing professional README documentation and unit test matrices for campus placements',
    ],
    starterCode: `#include <stdio.h>

int main(void) {
    int choice;

    do {
        printf("\\n===== STUDENT MANAGEMENT SYSTEM =====\\n");
        printf("1. Add Student\\n");
        printf("2. View Students\\n");
        printf("3. Search Student\\n");
        printf("4. Update Student\\n");
        printf("5. Delete Student\\n");
        printf("6. Exit\\n");
        printf("Enter your choice: ");

        if (scanf("%d", &choice) != 1) {
            printf("Invalid input!\\n");
            return 1;
        }

        switch (choice) {
            case 1:
                printf("Add Student selected\\n");
                break;
            case 2:
                printf("View Students selected\\n");
                break;
            case 3:
                printf("Search Student selected\\n");
                break;
            case 4:
                printf("Update Student selected\\n");
                break;
            case 5:
                printf("Delete Student selected\\n");
                break;
            case 6:
                printf("Exiting program...\\n");
                break;
            default:
                printf("Invalid choice!\\n");
        }
    } while (choice != 6);

    return 0;
}`,
    expectedOutput: `===== STUDENT MANAGEMENT SYSTEM =====
1. Add Student
2. View Students
3. Search Student
4. Update Student
5. Delete Student
6. Exit
Enter your choice: 1
Add Student selected`,
    dailyPlan: [
      { day: 1, title: 'Set up the project', description: 'Install a C compiler, open VS Code or another C IDE, create main.c and print the project title.' },
      { day: 2, title: 'Create the menu', description: 'Use printf, scanf and switch to display Add, View, Search, Update and Exit options.' },
      { day: 3, title: 'Add student details', description: 'Read student ID, name, age and marks using variables.' },
      { day: 4, title: 'Use structures', description: 'Create a Student structure to group student ID, name, age and marks.' },
      { day: 5, title: 'Store multiple students', description: 'Use an array of structures to store multiple student records.' },
      { day: 6, title: 'Add student records', description: 'Write an addStudent() function and prevent duplicate student IDs.' },
      { day: 7, title: 'Display all students', description: 'Write displayStudents() to print all saved records neatly.' },
      { day: 8, title: 'Search students', description: 'Search for a student by ID and display the matching details.' },
      { day: 9, title: 'Update student details', description: 'Find a student by ID and change their name, age or marks.' },
      { day: 10, title: 'Delete student records', description: 'Delete a record by shifting array elements or marking the record inactive.' },
      { day: 11, title: 'Calculate results', description: 'Calculate total, average and pass/fail status based on your chosen rules.' },
      { day: 12, title: 'Save data to a file', description: 'Use file handling to store records so they remain available after restarting the program.' },
      { day: 13, title: 'Load data from a file', description: 'Read stored records at startup and save changes after modifications.' },
      { day: 14, title: 'Test and fix errors', description: 'Test invalid IDs, empty records, duplicate IDs, marks outside the allowed range and file errors.' },
      { day: 15, title: 'Complete the project', description: 'Combine all functions, improve the menu, add comments and prepare screenshots and a README.' },
    ],
    githubUrl: 'https://github.com/prepmate/c-student-management-system',
    completed: false,
  },
  {
    id: 'proj_c_2',
    title: 'Bank Management System',
    role: 'C',
    difficulty: 'Intermediate',
    duration: 'Days 16–30',
    levelBadge: 'Intermediate',
    concepts: ['Structures', 'Functions', 'Pointers', 'File Handling', 'Conditions', 'Transaction Logic'],
    goal: 'Create accounts, deposit money, withdraw money, check balances and view transaction history.',
    description:
      'Create accounts, deposit money, withdraw money, check balances and view transaction history with strict financial invariants and C file persistence over a 15-day milestone roadmap.',
    techStack: ['C (C11/C17)', 'GCC Compiler', 'Pointers & Dynamic Memory', 'File I/O (accounts.dat & ledger.dat)', 'Structs & Enums', 'Financial Transaction Logic'],
    features: [
      'Full banking menu (Create Account, Deposit, Withdraw, Check Balance, Search, Exit)',
      'Account structure tracking account number, customer name, account type, and balance',
      'Transaction audit ledger storing deposit and withdrawal timestamps and amounts',
      'Defensive overdraft and insufficient funds validation logic',
      'Binary file persistence ensuring account balances persist across sessions',
      'Transaction history viewer with tabular ledger formatting',
    ],
    architecture:
      'Transaction-oriented C architecture using Account and Transaction structures with pointer passing, enforcing business constraints (balance >= minimum, positive deposit values) with atomic disk writes on transaction commit.',
    learningOutcomes: [
      'Advanced pointer passing and structure mutation in C',
      'Designing robust state-machine transaction workflows without race conditions',
      'Real-world file pointer navigation (fseek, ftell, rewind) for record updates',
      'Understanding real-life differences between prototype simulations and production banking systems',
    ],
    starterCode: `#include <stdio.h>

int main(void) {
    int choice;

    do {
        printf("\\n===== BANK MANAGEMENT SYSTEM =====\\n");
        printf("1. Create Account\\n");
        printf("2. Deposit Money\\n");
        printf("3. Withdraw Money\\n");
        printf("4. Check Balance\\n");
        printf("5. Search Account\\n");
        printf("6. Exit\\n");
        printf("Enter your choice: ");

        if (scanf("%d", &choice) != 1) {
            printf("Invalid input!\\n");
            return 1;
        }

        switch (choice) {
            case 1:
                printf("Create Account selected\\n");
                break;
            case 2:
                printf("Deposit selected\\n");
                break;
            case 3:
                printf("Withdraw selected\\n");
                break;
            case 4:
                printf("Check Balance selected\\n");
                break;
            case 5:
                printf("Search Account selected\\n");
                break;
            case 6:
                printf("Thank you for using our system!\\n");
                break;
            default:
                printf("Invalid choice!\\n");
        }
    } while (choice != 6);

    return 0;
}`,
    expectedOutput: `===== BANK MANAGEMENT SYSTEM =====
1. Create Account
2. Deposit Money
3. Withdraw Money
4. Check Balance
5. Search Account
6. Exit
Enter your choice: 1
Create Account selected`,
    dailyPlan: [
      { day: 1, title: 'Set up the project', description: 'Create bank.c and print the Bank Management System title.' },
      { day: 2, title: 'Create the banking menu', description: 'Add Create Account, Deposit, Withdraw, Check Balance, Search Account and Exit.' },
      { day: 3, title: 'Design account structure', description: 'Use a structure containing account number, customer name and balance.' },
      { day: 4, title: 'Create bank accounts', description: 'Accept customer details and generate or validate a unique account number.' },
      { day: 5, title: 'Display account details', description: 'Print account number, name and current balance.' },
      { day: 6, title: 'Search accounts', description: 'Find an account by its account number.' },
      { day: 7, title: 'Deposit money', description: 'Accept a positive amount and increase the account balance.' },
      { day: 8, title: 'Withdraw money', description: 'Reject invalid amounts and withdrawals exceeding the available balance.' },
      { day: 9, title: 'Check account balance', description: 'Display the latest balance for a selected account.' },
      { day: 10, title: 'Store accounts in a file', description: 'Save account records using C file handling.' },
      { day: 11, title: 'Load saved accounts', description: 'Load account records when the program starts and persist updates.' },
      { day: 12, title: 'Record transactions', description: 'Store deposit and withdrawal details with amount and transaction type.' },
      { day: 13, title: 'View transaction history', description: 'Display the transactions recorded for an account.' },
      { day: 14, title: 'Test and improve security', description: 'Validate input, prevent duplicate accounts and handle file errors. Explain that this is a simulation, not a real banking system.' },
      { day: 15, title: 'Complete and document', description: 'Test all features, organize the code into functions and prepare a README with sample output.' },
    ],
    githubUrl: 'https://github.com/prepmate/c-bank-management-system',
    completed: false,
  },
];

// Helper to filter projects based on student's target language/role
export function getProjectsForRole(role: string): ProjectItem[] {
  const lower = role.toLowerCase();
  const matched = INITIAL_PROJECTS.filter((p) => {
    if (lower === 'c' || lower === 'c language' || lower.includes('c programming') || (lower.startsWith('c') && !lower.includes('c++') && !lower.includes('cpp') && !lower.includes('css') && !lower.includes('c#') && !lower.includes('csharp'))) return p.role === 'C';
    if (lower === 'html' || lower.includes('html')) return p.role === 'HTML';
    if (lower === 'css' || lower.includes('css')) return p.role === 'CSS';
    if (lower.includes('django')) return p.role === 'Django';
    if (lower.includes('react')) return p.role === 'React';
    if (lower.includes('python') && p.role === 'Python') return true;
    if (lower.includes('java') && !lower.includes('script') && p.role === 'Java') return true;
    if ((lower.includes('c++') || lower.includes('cpp')) && p.role === 'C++') return true;
    if ((lower.includes('javascript') || lower.includes('typescript') || lower.includes('node') || lower.includes('frontend')) && p.role === 'JavaScript') return true;
    if ((lower.includes('sql') || lower.includes('database')) && p.role === 'SQL') return true;
    return false;
  });

  if (matched.length > 0) return matched;

  // If no direct role match, return Python and general projects adapted to the role
  return INITIAL_PROJECTS.filter((p) => p.role === 'Python' || p.role === 'React' || p.role === 'JavaScript');
}
