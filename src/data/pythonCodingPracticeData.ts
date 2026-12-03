export interface PythonCodingPracticeQuestion {
  id: string;
  number: number;
  title: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  level: string;
  category: string;
  description: string;
  example: {
    input?: string;
    output: string;
  };
  hints: string[];
  solutionCode: string;
  sampleOutput: string;
  starterCode: string;
}

export const PYTHON_PRACTICE_LEVELS = [
  'All Levels',
  'Level 1: Python Basics',
  'Level 2: Conditions',
  'Level 3: Loops and Numbers',
  'Level 4: Pattern Programs',
  'Level 5: String Programs',
  'Level 6: Lists and Tuples',
  'Level 7: Dictionaries and Sets',
  'Level 8: Functions and Recursion',
  'Level 9: Files, Exceptions & OOP',
  'Level 10: Advanced Challenges',
] as const;

export const PYTHON_PRACTICE_CATEGORIES = [
  'All Categories',
  'Python Basics',
  'Conditions',
  'Loops & Numbers',
  'Pattern Programs',
  'String Programs',
  'Lists & Tuples',
  'Dictionaries & Sets',
  'Functions & Recursion',
  'Files & OOP',
  'Advanced DSA',
] as const;

export const PYTHON_100_CODING_QUESTIONS: PythonCodingPracticeQuestion[] = [
  {
  "id": "py_code_1",
  "number": 1,
  "title": "Print Hello World",
  "difficulty": "Beginner",
  "level": "Level 1: Python Basics",
  "category": "Python Basics",
  "description": "Display Hello, World! on the screen.",
  "example": {
    "input": "None (Direct execution)",
    "output": "Hello, World!"
  },
  "hints": [
    "Use print()."
  ],
  "starterCode": "# Write your code below to display Hello, World!\n",
  "solutionCode": "print(\"Hello, World!\")",
  "sampleOutput": "Hello, World!"
},
  {
  "id": "py_code_2",
  "number": 2,
  "title": "Display Personal Details",
  "difficulty": "Beginner",
  "level": "Level 1: Python Basics",
  "category": "Python Basics",
  "description": "Print your name, age, and course on separate lines.",
  "example": {
    "input": "None (Direct execution)",
    "output": "Name: Kavya"
  },
  "hints": [
    "Use three print() statements."
  ],
  "starterCode": "# Print name, age, and course on separate lines\n",
  "solutionCode": "print(\"Name: Kavya\")\nprint(\"Age: 20\")\nprint(\"Course: Data Science\")",
  "sampleOutput": "Name: Kavya\nAge: 20\nCourse: Data Science"
},
  {
  "id": "py_code_3",
  "number": 3,
  "title": "Add Two Numbers",
  "difficulty": "Beginner",
  "level": "Level 1: Python Basics",
  "category": "Python Basics",
  "description": "Read two numbers and display their sum.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "Sum: 30.0"
  },
  "hints": [
    "Use input() and convert the inputs to numbers."
  ],
  "starterCode": "# Read two numbers and display their sum\n",
  "solutionCode": "a = float(input(\"Enter first number: \"))\nb = float(input(\"Enter second number: \"))\nprint(\"Sum:\", a + b)",
  "sampleOutput": "Sum: 30.0"
},
  {
  "id": "py_code_4",
  "number": 4,
  "title": "Perform Arithmetic Operations",
  "difficulty": "Beginner",
  "level": "Level 1: Python Basics",
  "category": "Python Basics",
  "description": "Accept two numbers and display their sum, difference, product, and quotient.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "Sum: 25.0"
  },
  "hints": [
    "Use +, -, *, and /. Check that the divisor is not zero."
  ],
  "starterCode": "# Perform arithmetic operations on two numbers\n",
  "solutionCode": "a = float(input(\"Enter first number: \"))\nb = float(input(\"Enter second number: \"))\nprint(\"Sum:\", a + b)\nprint(\"Difference:\", a - b)\nprint(\"Product:\", a * b)\nif b != 0:\n    print(\"Quotient:\", a / b)\nelse:\n    print(\"Cannot divide by zero\")",
  "sampleOutput": "Sum: 25.0\nDifference: 15.0\nProduct: 100.0\nQuotient: 4.0"
},
  {
  "id": "py_code_5",
  "number": 5,
  "title": "Calculate Rectangle Area",
  "difficulty": "Beginner",
  "level": "Level 1: Python Basics",
  "category": "Python Basics",
  "description": "Calculate the area using the given length and width.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "Area: 50.0"
  },
  "hints": [
    "Area = length \u00d7 width."
  ],
  "starterCode": "# Calculate rectangle area\n",
  "solutionCode": "length = float(input(\"Length: \"))\nwidth = float(input(\"Width: \"))\nprint(\"Area:\", length * width)",
  "sampleOutput": "Area: 50.0"
},
  {
  "id": "py_code_6",
  "number": 6,
  "title": "Convert Celsius to Fahrenheit",
  "difficulty": "Beginner",
  "level": "Level 1: Python Basics",
  "category": "Python Basics",
  "description": "Convert a temperature from Celsius to Fahrenheit.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "Fahrenheit: 98.6"
  },
  "hints": [
    "Multiply Celsius by 9/5 and add 32."
  ],
  "starterCode": "# Convert Celsius to Fahrenheit\n",
  "solutionCode": "c = float(input(\"Celsius: \"))\nf = c * 9 / 5 + 32\nprint(\"Fahrenheit:\", f)",
  "sampleOutput": "Fahrenheit: 98.6"
},
  {
  "id": "py_code_7",
  "number": 7,
  "title": "Swap Two Variables",
  "difficulty": "Beginner",
  "level": "Level 1: Python Basics",
  "category": "Python Basics",
  "description": "Exchange the values stored in two variables.",
  "example": {
    "input": "None (Direct execution)",
    "output": "20 10"
  },
  "hints": [
    "Use Python's multiple assignment."
  ],
  "starterCode": "a = 10\nb = 20\n# Swap variables a and b\n",
  "solutionCode": "a = 10\nb = 20\na, b = b, a\nprint(a, b)",
  "sampleOutput": "20 10"
},
  {
  "id": "py_code_8",
  "number": 8,
  "title": "Calculate Simple Interest",
  "difficulty": "Beginner",
  "level": "Level 1: Python Basics",
  "category": "Python Basics",
  "description": "Calculate interest using principal, annual rate, and time in years.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "Simple interest: 150.0"
  },
  "hints": [
    "SI = principal \u00d7 rate \u00d7 time / 100."
  ],
  "starterCode": "# Calculate simple interest\n",
  "solutionCode": "p = float(input(\"Principal: \"))\nr = float(input(\"Annual rate (%): \"))\nt = float(input(\"Time in years: \"))\nprint(\"Simple interest:\", p * r * t / 100)",
  "sampleOutput": "Simple interest: 150.0"
},
  {
  "id": "py_code_9",
  "number": 9,
  "title": "Find the Average of Three Numbers",
  "difficulty": "Beginner",
  "level": "Level 1: Python Basics",
  "category": "Python Basics",
  "description": "Accept three numbers and display their average.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "Average: 20.0"
  },
  "hints": [
    "Add the numbers and divide by 3."
  ],
  "starterCode": "# Calculate average of three numbers\n",
  "solutionCode": "a = float(input(\"First number: \"))\nb = float(input(\"Second number: \"))\nc = float(input(\"Third number: \"))\nprint(\"Average:\", (a + b + c) / 3)",
  "sampleOutput": "Average: 20.0"
},
  {
  "id": "py_code_10",
  "number": 10,
  "title": "Convert Seconds into Hours, Minutes, and Seconds",
  "difficulty": "Beginner",
  "level": "Level 1: Python Basics",
  "category": "Python Basics",
  "description": "Convert a total number of seconds into hours, minutes, and remaining seconds.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "1 hours 1 minutes 1 seconds"
  },
  "hints": [
    "Use // for division and % for the remainder."
  ],
  "starterCode": "# Convert total seconds to hours, minutes, seconds\n",
  "solutionCode": "total = int(input(\"Enter total seconds: \"))\nhours = total // 3600\nminutes = (total % 3600) // 60\nseconds = total % 60\nprint(hours, \"hours\", minutes, \"minutes\", seconds, \"seconds\")",
  "sampleOutput": "1 hours 1 minutes 1 seconds"
},
  {
  "id": "py_code_11",
  "number": 11,
  "title": "Check Even or Odd",
  "difficulty": "Beginner",
  "level": "Level 2: Conditions",
  "category": "Conditions",
  "description": "Determine whether an integer is even or odd.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "Even"
  },
  "hints": [
    "Check number % 2."
  ],
  "starterCode": "# Check if number is even or odd\n",
  "solutionCode": "n = int(input(\"Enter number: \"))\nprint(\"Even\" if n % 2 == 0 else \"Odd\")",
  "sampleOutput": "Even"
},
  {
  "id": "py_code_12",
  "number": 12,
  "title": "Check Positive, Negative, or Zero",
  "difficulty": "Beginner",
  "level": "Level 2: Conditions",
  "category": "Conditions",
  "description": "Classify a number based on its relationship with zero.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "Positive"
  },
  "hints": [
    "Use if, elif, and else."
  ],
  "starterCode": "# Classify number as positive, negative, or zero\n",
  "solutionCode": "n = float(input(\"Enter number: \"))\nif n > 0:\n    print(\"Positive\")\nelif n < 0:\n    print(\"Negative\")\nelse:\n    print(\"Zero\")",
  "sampleOutput": "Positive"
},
  {
  "id": "py_code_13",
  "number": 13,
  "title": "Find the Largest of Three Numbers",
  "difficulty": "Beginner",
  "level": "Level 2: Conditions",
  "category": "Conditions",
  "description": "Accept three numbers and display the largest.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "Largest: 30.0"
  },
  "hints": [
    "Use max()."
  ],
  "starterCode": "# Find the largest of three numbers\n",
  "solutionCode": "a = float(input(\"First: \"))\nb = float(input(\"Second: \"))\nc = float(input(\"Third: \"))\nprint(\"Largest:\", max(a, b, c))",
  "sampleOutput": "Largest: 30.0"
},
  {
  "id": "py_code_14",
  "number": 14,
  "title": "Check Leap Year",
  "difficulty": "Beginner",
  "level": "Level 2: Conditions",
  "category": "Conditions",
  "description": "Determine whether a year is a leap year.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "Leap year"
  },
  "hints": [
    "A year is a leap year if it is divisible by 400, or divisible by 4 but not by 100."
  ],
  "starterCode": "# Check leap year\n",
  "solutionCode": "year = int(input(\"Enter year: \"))\nif year % 400 == 0 or (year % 4 == 0 and year % 100 != 0):\n    print(\"Leap year\")\nelse:\n    print(\"Not a leap year\")",
  "sampleOutput": "Leap year"
},
  {
  "id": "py_code_15",
  "number": 15,
  "title": "Check Voting Eligibility",
  "difficulty": "Beginner",
  "level": "Level 2: Conditions",
  "category": "Conditions",
  "description": "Check whether a person meets the minimum voting age of 18.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "Eligible to vote"
  },
  "hints": [
    "Compare the age with 18."
  ],
  "starterCode": "# Check voting eligibility\n",
  "solutionCode": "age = int(input(\"Enter age: \"))\nprint(\"Eligible to vote\" if age >= 18 else \"Not eligible\")",
  "sampleOutput": "Eligible to vote"
},
  {
  "id": "py_code_16",
  "number": 16,
  "title": "Calculate Grade",
  "difficulty": "Intermediate",
  "level": "Level 2: Conditions",
  "category": "Conditions",
  "description": "Assign a grade based on marks out of 100: A for 90+, B for 80\u201389, C for 70\u201379, D for 60\u201369, and F below 60.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "Grade A"
  },
  "hints": [
    "Check the highest range first and reject marks outside 0\u2013100."
  ],
  "starterCode": "# Calculate letter grade from marks\n",
  "solutionCode": "marks = float(input(\"Enter marks: \"))\nif not 0 <= marks <= 100:\n    print(\"Invalid marks\")\nelif marks >= 90:\n    print(\"Grade A\")\nelif marks >= 80:\n    print(\"Grade B\")\nelif marks >= 70:\n    print(\"Grade C\")\nelif marks >= 60:\n    print(\"Grade D\")\nelse:\n    print(\"Grade F\")",
  "sampleOutput": "Grade A"
},
  {
  "id": "py_code_17",
  "number": 17,
  "title": "Build a Basic Calculator",
  "difficulty": "Intermediate",
  "level": "Level 2: Conditions",
  "category": "Conditions",
  "description": "Accept two numbers and an operator, then perform the selected calculation.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "15.0"
  },
  "hints": [
    "Use conditional statements for +, -, *, and /."
  ],
  "starterCode": "# Build a calculator\n",
  "solutionCode": "a = float(input(\"First number: \"))\nop = input(\"Operator (+, -, *, /): \")\nb = float(input(\"Second number: \"))\nif op == \"+\":\n    print(a + b)\nelif op == \"-\":\n    print(a - b)\nelif op == \"*\":\n    print(a * b)\nelif op == \"/\" and b != 0:\n    print(a / b)\nelse:\n    print(\"Invalid operator or division by zero\")",
  "sampleOutput": "15.0"
},
  {
  "id": "py_code_18",
  "number": 18,
  "title": "Check Divisibility",
  "difficulty": "Beginner",
  "level": "Level 2: Conditions",
  "category": "Conditions",
  "description": "Check whether a number is divisible by both 5 and 11.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "Divisible by both"
  },
  "hints": [
    "Both remainder conditions must equal zero."
  ],
  "starterCode": "# Check divisibility by 5 and 11\n",
  "solutionCode": "n = int(input(\"Enter number: \"))\nif n % 5 == 0 and n % 11 == 0:\n    print(\"Divisible by both\")\nelse:\n    print(\"Not divisible by both\")",
  "sampleOutput": "Divisible by both"
},
  {
  "id": "py_code_19",
  "number": 19,
  "title": "Check a Character Type",
  "difficulty": "Intermediate",
  "level": "Level 2: Conditions",
  "category": "Conditions",
  "description": "Determine whether a single character is an uppercase letter, lowercase letter, digit, or other character.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "Uppercase letter"
  },
  "hints": [
    "Use isupper(), islower(), and isdigit()."
  ],
  "starterCode": "# Determine character classification\n",
  "solutionCode": "ch = input(\"Enter one character: \")\nif len(ch) != 1:\n    print(\"Enter exactly one character\")\nelif ch.isupper():\n    print(\"Uppercase letter\")\nelif ch.islower():\n    print(\"Lowercase letter\")\nelif ch.isdigit():\n    print(\"Digit\")\nelse:\n    print(\"Other character\")",
  "sampleOutput": "Uppercase letter"
},
  {
  "id": "py_code_20",
  "number": 20,
  "title": "Calculate Electricity Charges",
  "difficulty": "Intermediate",
  "level": "Level 2: Conditions",
  "category": "Conditions",
  "description": "Calculate a sample electricity bill using these slabs: first 100 units at \u20b91.50 per unit, next 100 at \u20b92.50, and units above 200 at \u20b94.00.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "Bill: \u20b9 600.0"
  },
  "hints": [
    "Apply each rate only to the units within that slab."
  ],
  "starterCode": "# Calculate tiered electricity charges\n",
  "solutionCode": "units = float(input(\"Enter units consumed: \"))\nif units < 0:\n    print(\"Invalid units\")\nelif units <= 100:\n    bill = units * 1.50\n    print(\"Bill: \u20b9\", bill)\nelif units <= 200:\n    bill = 100 * 1.50 + (units - 100) * 2.50\n    print(\"Bill: \u20b9\", bill)\nelse:\n    bill = 100 * 1.50 + 100 * 2.50 + (units - 200) * 4.00\n    print(\"Bill: \u20b9\", bill)",
  "sampleOutput": "Bill: \u20b9 600.0"
},
  {
  "id": "py_code_21",
  "number": 21,
  "title": "Print Numbers from 1 to N",
  "difficulty": "Beginner",
  "level": "Level 3: Loops and Numbers",
  "category": "Loops & Numbers",
  "description": "Display all integers from 1 up to a number entered by the user.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "1 2 3 4 5"
  },
  "hints": [
    "Use range()."
  ],
  "starterCode": "# Print integers from 1 to N\n",
  "solutionCode": "n = int(input(\"Enter N: \"))\nfor i in range(1, n + 1):\n    print(i, end=\" \")",
  "sampleOutput": "1 2 3 4 5"
},
  {
  "id": "py_code_22",
  "number": 22,
  "title": "Find the Sum of Natural Numbers",
  "difficulty": "Beginner",
  "level": "Level 3: Loops and Numbers",
  "category": "Loops & Numbers",
  "description": "Calculate the sum of numbers from 1 to N.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "Sum: 55"
  },
  "hints": [
    "Start with total = 0 and add each number."
  ],
  "starterCode": "# Calculate sum from 1 to N\n",
  "solutionCode": "n = int(input(\"Enter N: \"))\ntotal = 0\nfor i in range(1, n + 1):\n    total += i\nprint(\"Sum:\", total)",
  "sampleOutput": "Sum: 55"
},
  {
  "id": "py_code_23",
  "number": 23,
  "title": "Print a Multiplication Table",
  "difficulty": "Beginner",
  "level": "Level 3: Loops and Numbers",
  "category": "Loops & Numbers",
  "description": "Print the multiplication table of a given number from 1 to 10.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "5 x 1 = 5"
  },
  "hints": [
    "Multiply the number by each loop value."
  ],
  "starterCode": "# Multiplication table 1 to 10\n",
  "solutionCode": "n = int(input(\"Enter number: \"))\nfor i in range(1, 11):\n    print(f\"{n} x {i} = {n * i}\")",
  "sampleOutput": "5 x 1 = 5\n5 x 2 = 10\n5 x 3 = 15"
},
  {
  "id": "py_code_24",
  "number": 24,
  "title": "Find Factorial",
  "difficulty": "Intermediate",
  "level": "Level 3: Loops and Numbers",
  "category": "Loops & Numbers",
  "description": "Calculate the factorial of a non-negative integer.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "Factorial: 120"
  },
  "hints": [
    "Multiply all integers from 1 to N. Remember that 0! = 1."
  ],
  "starterCode": "# Compute factorial of N\n",
  "solutionCode": "n = int(input(\"Enter number: \"))\nif n < 0:\n    print(\"Invalid input\")\nelse:\n    fact = 1\n    for i in range(1, n + 1):\n        fact *= i\n    print(\"Factorial:\", fact)",
  "sampleOutput": "Factorial: 120"
},
  {
  "id": "py_code_25",
  "number": 25,
  "title": "Reverse a Number",
  "difficulty": "Intermediate",
  "level": "Level 3: Loops and Numbers",
  "category": "Loops & Numbers",
  "description": "Reverse the digits of an integer, such as 1234 to 4321.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "Reversed: 4321"
  },
  "hints": [
    "Use % 10 to get the last digit and // 10 to remove it."
  ],
  "starterCode": "# Reverse an integer without string conversion\n",
  "solutionCode": "n = abs(int(input(\"Enter number: \")))\nreverse = 0\nwhile n > 0:\n    digit = n % 10\n    reverse = reverse * 10 + digit\n    n //= 10\nprint(\"Reversed:\", reverse)",
  "sampleOutput": "Reversed: 4321"
},
  {
  "id": "py_code_26",
  "number": 26,
  "title": "Count Digits",
  "difficulty": "Beginner",
  "level": "Level 3: Loops and Numbers",
  "category": "Loops & Numbers",
  "description": "Count the digits in an integer, including the special case of zero.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "Digits: 4"
  },
  "hints": [
    "Repeatedly divide by 10."
  ],
  "starterCode": "# Count digits in an integer\n",
  "solutionCode": "n = abs(int(input(\"Enter number: \")))\ncount = 0\nif n == 0:\n    count = 1\nelse:\n    while n > 0:\n        count += 1\n        n //= 10\nprint(\"Digits:\", count)",
  "sampleOutput": "Digits: 4"
},
  {
  "id": "py_code_27",
  "number": 27,
  "title": "Check a Prime Number",
  "difficulty": "Intermediate",
  "level": "Level 3: Loops and Numbers",
  "category": "Loops & Numbers",
  "description": "Determine whether an integer greater than 1 is prime.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "Prime"
  },
  "hints": [
    "Check divisors from 2 through the square root of the number."
  ],
  "starterCode": "# Check if integer is prime\n",
  "solutionCode": "n = int(input(\"Enter number: \"))\nprime = n >= 2\nfor i in range(2, int(n ** 0.5) + 1):\n    if n % i == 0:\n        prime = False\n        break\nprint(\"Prime\" if prime else \"Not prime\")",
  "sampleOutput": "Prime"
},
  {
  "id": "py_code_28",
  "number": 28,
  "title": "Print Prime Numbers in a Range",
  "difficulty": "Intermediate",
  "level": "Level 3: Loops and Numbers",
  "category": "Loops & Numbers",
  "description": "Display all prime numbers between two given limits.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "2 3 5 7 11 13 17 19"
  },
  "hints": [
    "Test each number using a loop."
  ],
  "starterCode": "# Display primes between start and end\n",
  "solutionCode": "start = int(input(\"Start: \"))\nend = int(input(\"End: \"))\nfor n in range(max(2, start), end + 1):\n    prime = True\n    for i in range(2, int(n ** 0.5) + 1):\n        if n % i == 0:\n            prime = False\n            break\n    if prime:\n        print(n, end=\" \")",
  "sampleOutput": "2 3 5 7 11 13 17 19"
},
  {
  "id": "py_code_29",
  "number": 29,
  "title": "Print the Fibonacci Sequence",
  "difficulty": "Intermediate",
  "level": "Level 3: Loops and Numbers",
  "category": "Loops & Numbers",
  "description": "Display the first N terms of the Fibonacci sequence.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "0 1 1 2 3 5 8"
  },
  "hints": [
    "The next term is the sum of the previous two."
  ],
  "starterCode": "# Display first N terms of Fibonacci sequence\n",
  "solutionCode": "n = int(input(\"Number of terms: \"))\na, b = 0, 1\nfor _ in range(max(0, n)):\n    print(a, end=\" \")\n    a, b = b, a + b",
  "sampleOutput": "0 1 1 2 3 5 8"
},
  {
  "id": "py_code_30",
  "number": 30,
  "title": "Check an Armstrong Number",
  "difficulty": "Intermediate",
  "level": "Level 3: Loops and Numbers",
  "category": "Loops & Numbers",
  "description": "Check whether a number equals the sum of its digits raised to the power of the number of digits.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "Armstrong number"
  },
  "hints": [
    "For 153, calculate 1^3 + 5^3 + 3^3."
  ],
  "starterCode": "# Check if integer is an Armstrong number\n",
  "solutionCode": "n = int(input(\"Enter number: \"))\nif n < 0:\n    print(\"Not an Armstrong number\")\nelse:\n    digits = str(n)\n    total = sum(int(d) ** len(digits) for d in digits)\n    print(\"Armstrong number\" if total == n else \"Not an Armstrong number\")",
  "sampleOutput": "Armstrong number"
},
  {
  "id": "py_code_31",
  "number": 31,
  "title": "Print a Right-Angled Star Triangle",
  "difficulty": "Beginner",
  "level": "Level 4: Pattern Programs",
  "category": "Pattern Programs",
  "description": "Print a triangle of stars using the number of rows entered by the user.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "*"
  },
  "hints": [
    "Print * repeated i times."
  ],
  "starterCode": "# Right-angled star triangle\n",
  "solutionCode": "n = int(input(\"Rows: \"))\nfor i in range(1, n + 1):\n    print(\"*\" * i)",
  "sampleOutput": "*\n**\n***\n****\n*****"
},
  {
  "id": "py_code_32",
  "number": 32,
  "title": "Print an Inverted Star Triangle",
  "difficulty": "Beginner",
  "level": "Level 4: Pattern Programs",
  "category": "Pattern Programs",
  "description": "Print a triangle that starts with N stars and decreases by one star per row.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "*****"
  },
  "hints": [
    "Count backward from N to 1."
  ],
  "starterCode": "# Inverted star triangle\n",
  "solutionCode": "n = int(input(\"Rows: \"))\nfor i in range(n, 0, -1):\n    print(\"*\" * i)",
  "sampleOutput": "*****\n****\n***\n**\n*"
},
  {
  "id": "py_code_33",
  "number": 33,
  "title": "Print a Number Triangle",
  "difficulty": "Beginner",
  "level": "Level 4: Pattern Programs",
  "category": "Pattern Programs",
  "description": "Print rows in which each row contains the same number repeated according to its row number.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "1"
  },
  "hints": [
    "Convert the row number to a string."
  ],
  "starterCode": "# Repeated digit triangle\n",
  "solutionCode": "n = int(input(\"Rows: \"))\nfor i in range(1, n + 1):\n    print(str(i) * i)",
  "sampleOutput": "1\n22\n333\n4444\n55555"
},
  {
  "id": "py_code_34",
  "number": 34,
  "title": "Print a Repeated Number Pattern",
  "difficulty": "Intermediate",
  "level": "Level 4: Pattern Programs",
  "category": "Pattern Programs",
  "description": "Print numbers from 1 to the current row number on each row.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "1 "
  },
  "hints": [
    "Use an inner loop."
  ],
  "starterCode": "# 1 to i number pattern\n",
  "solutionCode": "n = int(input(\"Rows: \"))\nfor i in range(1, n + 1):\n    for j in range(1, i + 1):\n        print(j, end=\" \")\n    print()",
  "sampleOutput": "1 \n1 2 \n1 2 3 \n1 2 3 4 "
},
  {
  "id": "py_code_35",
  "number": 35,
  "title": "Print a Pyramid",
  "difficulty": "Intermediate",
  "level": "Level 4: Pattern Programs",
  "category": "Pattern Programs",
  "description": "Print a centered pyramid of stars.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "  *"
  },
  "hints": [
    "Print leading spaces followed by an odd number of stars."
  ],
  "starterCode": "# Centered star pyramid\n",
  "solutionCode": "n = int(input(\"Rows: \"))\nfor i in range(1, n + 1):\n    spaces = n - i\n    stars = 2 * i - 1\n    print(\" \" * spaces + \"*\" * stars)",
  "sampleOutput": "  *\n ***\n*****"
},
  {
  "id": "py_code_36",
  "number": 36,
  "title": "Print a Hollow Square",
  "difficulty": "Intermediate",
  "level": "Level 4: Pattern Programs",
  "category": "Pattern Programs",
  "description": "Print a square where only the boundary contains stars.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "* * * * "
  },
  "hints": [
    "Print stars on the first and last rows and columns."
  ],
  "starterCode": "# Hollow star square\n",
  "solutionCode": "n = int(input(\"Size: \"))\nfor i in range(n):\n    for j in range(n):\n        if i == 0 or i == n - 1 or j == 0 or j == n - 1:\n            print(\"*\", end=\" \")\n        else:\n            print(\" \", end=\" \")\n    print()",
  "sampleOutput": "* * * * \n*     * \n*     * \n* * * * "
},
  {
  "id": "py_code_37",
  "number": 37,
  "title": "Print a Multiplication Grid",
  "difficulty": "Intermediate",
  "level": "Level 4: Pattern Programs",
  "category": "Pattern Programs",
  "description": "Display a multiplication grid from 1 through N.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "   1   2   3"
  },
  "hints": [
    "Use nested loops."
  ],
  "starterCode": "# Multiplication grid 1 to N\n",
  "solutionCode": "n = int(input(\"Grid size: \"))\nfor i in range(1, n + 1):\n    for j in range(1, n + 1):\n        print(f\"{i * j:4}\", end=\"\")\n    print()",
  "sampleOutput": "   1   2   3\n   2   4   6\n   3   6   9"
},
  {
  "id": "py_code_38",
  "number": 38,
  "title": "Print an Alphabet Triangle",
  "difficulty": "Intermediate",
  "level": "Level 4: Pattern Programs",
  "category": "Pattern Programs",
  "description": "Print rows containing letters from A onward, restarting from A on each row.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "A "
  },
  "hints": [
    "Use chr() and ord()."
  ],
  "starterCode": "# Alphabet triangle\n",
  "solutionCode": "n = int(input(\"Rows (1\u201326): \"))\nfor i in range(1, min(n, 26) + 1):\n    for j in range(i):\n        print(chr(ord(\"A\") + j), end=\" \")\n    print()",
  "sampleOutput": "A \nA B \nA B C "
},
  {
  "id": "py_code_39",
  "number": 39,
  "title": "Print a Diamond Pattern",
  "difficulty": "Intermediate",
  "level": "Level 4: Pattern Programs",
  "category": "Pattern Programs",
  "description": "Display a diamond made of stars with a maximum width based on N.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "  *"
  },
  "hints": [
    "Combine an increasing pyramid and a decreasing pyramid."
  ],
  "starterCode": "# Star diamond pattern\n",
  "solutionCode": "n = int(input(\"Half-height: \"))\nfor i in range(1, n + 1):\n    print(\" \" * (n - i) + \"*\" * (2 * i - 1))\nfor i in range(n - 1, 0, -1):\n    print(\" \" * (n - i) + \"*\" * (2 * i - 1))",
  "sampleOutput": "  *\n ***\n*****\n ***\n  *"
},
  {
  "id": "py_code_40",
  "number": 40,
  "title": "Print Floyd's Triangle",
  "difficulty": "Intermediate",
  "level": "Level 4: Pattern Programs",
  "category": "Pattern Programs",
  "description": "Print consecutive integers in triangular rows.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "1 "
  },
  "hints": [
    "Maintain one counter outside the loops."
  ],
  "starterCode": "# Floyd's triangle\n",
  "solutionCode": "n = int(input(\"Rows: \"))\nnum = 1\nfor i in range(1, n + 1):\n    for j in range(i):\n        print(num, end=\" \")\n        num += 1\n    print()",
  "sampleOutput": "1 \n2 3 \n4 5 6 \n7 8 9 10 "
},
  {
  "id": "py_code_41",
  "number": 41,
  "title": "Reverse a String",
  "difficulty": "Beginner",
  "level": "Level 5: String Programs",
  "category": "String Programs",
  "description": "Reverse a word or sentence.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "Reversed: olleH"
  },
  "hints": [
    "Use slicing with [::-1]."
  ],
  "starterCode": "# Reverse a string\n",
  "solutionCode": "text = input(\"Enter text: \")\nprint(\"Reversed:\", text[::-1])",
  "sampleOutput": "Reversed: olleH"
},
  {
  "id": "py_code_42",
  "number": 42,
  "title": "Check a String Palindrome",
  "difficulty": "Intermediate",
  "level": "Level 5: String Programs",
  "category": "String Programs",
  "description": "Check whether text reads the same forward and backward, ignoring letter case and spaces.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "Palindrome"
  },
  "hints": [
    "Normalize the text before comparing it with its reverse."
  ],
  "starterCode": "# Check string palindrome\n",
  "solutionCode": "text = input(\"Enter text: \")\nclean = \"\".join(text.lower().split())\nprint(\"Palindrome\" if clean == clean[::-1] else \"Not a palindrome\")",
  "sampleOutput": "Palindrome"
},
  {
  "id": "py_code_43",
  "number": 43,
  "title": "Count Vowels and Consonants",
  "difficulty": "Intermediate",
  "level": "Level 5: String Programs",
  "category": "String Programs",
  "description": "Count vowels and alphabetic consonants in a string.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "Vowels: 2"
  },
  "hints": [
    "Use isalpha() and check membership in \"aeiou\"."
  ],
  "starterCode": "# Count vowels and consonants\n",
  "solutionCode": "text = input(\"Enter text: \").lower()\nvowels = 0\nconsonants = 0\nfor ch in text:\n    if ch.isalpha():\n        if ch in \"aeiou\":\n            vowels += 1\n        else:\n            consonants += 1\nprint(\"Vowels:\", vowels)\nprint(\"Consonants:\", consonants)",
  "sampleOutput": "Vowels: 2\nConsonants: 3"
},
  {
  "id": "py_code_44",
  "number": 44,
  "title": "Count Words",
  "difficulty": "Beginner",
  "level": "Level 5: String Programs",
  "category": "String Programs",
  "description": "Count the words in a sentence.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "Word count: 5"
  },
  "hints": [
    "Use split()."
  ],
  "starterCode": "# Count words in sentence\n",
  "solutionCode": "text = input(\"Enter sentence: \")\nwords = text.split()\nprint(\"Word count:\", len(words))",
  "sampleOutput": "Word count: 5"
},
  {
  "id": "py_code_45",
  "number": 45,
  "title": "Count Character Frequency",
  "difficulty": "Beginner",
  "level": "Level 5: String Programs",
  "category": "String Programs",
  "description": "Count how many times a specified character occurs in a string.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "Occurrences: 3"
  },
  "hints": [
    "Use count()."
  ],
  "starterCode": "# Count occurrence of character\n",
  "solutionCode": "text = input(\"Enter text: \")\nch = input(\"Character to count: \")\nif len(ch) == 1:\n    print(\"Occurrences:\", text.count(ch))\nelse:\n    print(\"Enter exactly one character\")",
  "sampleOutput": "Occurrences: 3"
},
  {
  "id": "py_code_46",
  "number": 46,
  "title": "Remove Spaces from a String",
  "difficulty": "Beginner",
  "level": "Level 5: String Programs",
  "category": "String Programs",
  "description": "Remove all whitespace characters from a string.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "HelloWorld"
  },
  "hints": [
    "Use \"\".join() with split()."
  ],
  "starterCode": "# Remove spaces from string\n",
  "solutionCode": "text = input(\"Enter text: \")\nresult = \"\".join(text.split())\nprint(result)",
  "sampleOutput": "HelloWorld"
},
  {
  "id": "py_code_47",
  "number": 47,
  "title": "Check Whether Two Strings Are Anagrams",
  "difficulty": "Intermediate",
  "level": "Level 5: String Programs",
  "category": "String Programs",
  "description": "Determine whether two strings contain the same letters in a different order, ignoring spaces and case.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "Anagrams"
  },
  "hints": [
    "Sort the normalized characters."
  ],
  "starterCode": "# Check if two strings are anagrams\n",
  "solutionCode": "a = input(\"First string: \")\nb = input(\"Second string: \")\na = sorted(a.replace(\" \", \"\").lower())\nb = sorted(b.replace(\" \", \"\").lower())\nprint(\"Anagrams\" if a == b else \"Not anagrams\")",
  "sampleOutput": "Anagrams"
},
  {
  "id": "py_code_48",
  "number": 48,
  "title": "Replace a Word in a Sentence",
  "difficulty": "Beginner",
  "level": "Level 5: String Programs",
  "category": "String Programs",
  "description": "Replace every occurrence of a chosen word with another word.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "Hello World"
  },
  "hints": [
    "Use replace()."
  ],
  "starterCode": "# Replace word in string\n",
  "solutionCode": "text = input(\"Enter sentence: \")\nold = input(\"Word to replace: \")\nnew = input(\"Replacement: \")\nprint(text.replace(old, new))",
  "sampleOutput": "Hello World"
},
  {
  "id": "py_code_49",
  "number": 49,
  "title": "Find the Longest Word",
  "difficulty": "Intermediate",
  "level": "Level 5: String Programs",
  "category": "String Programs",
  "description": "Find the longest word in a sentence.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "Longest word: programming"
  },
  "hints": [
    "Use split() and max() with key=len."
  ],
  "starterCode": "# Find longest word\n",
  "solutionCode": "text = input(\"Enter sentence: \")\nwords = text.split()\nif words:\n    print(\"Longest word:\", max(words, key=len))\nelse:\n    print(\"No words entered\")",
  "sampleOutput": "Longest word: programming"
},
  {
  "id": "py_code_50",
  "number": 50,
  "title": "Count Uppercase and Lowercase Letters",
  "difficulty": "Beginner",
  "level": "Level 5: String Programs",
  "category": "String Programs",
  "description": "Count uppercase and lowercase letters in a string.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "Uppercase: 2"
  },
  "hints": [
    "Use isupper() and islower()."
  ],
  "starterCode": "# Count upper and lower case letters\n",
  "solutionCode": "text = input(\"Enter text: \")\nupper = sum(ch.isupper() for ch in text)\nlower = sum(ch.islower() for ch in text)\nprint(\"Uppercase:\", upper)\nprint(\"Lowercase:\", lower)",
  "sampleOutput": "Uppercase: 2\nLowercase: 8"
},
  {
  "id": "py_code_51",
  "number": 51,
  "title": "Find the Largest Element in a List",
  "difficulty": "Beginner",
  "level": "Level 6: Lists and Tuples",
  "category": "Lists & Tuples",
  "description": "Find the largest number in a list.",
  "example": {
    "input": "None (Direct execution)",
    "output": "Largest: 89"
  },
  "hints": [
    "Use max()."
  ],
  "starterCode": "numbers = [12, 45, 7, 89, 23]\n# Print the largest number\n",
  "solutionCode": "numbers = [12, 45, 7, 89, 23]\nprint(\"Largest:\", max(numbers))",
  "sampleOutput": "Largest: 89"
},
  {
  "id": "py_code_52",
  "number": 52,
  "title": "Find the Smallest Element",
  "difficulty": "Beginner",
  "level": "Level 6: Lists and Tuples",
  "category": "Lists & Tuples",
  "description": "Find the smallest number in a list.",
  "example": {
    "input": "None (Direct execution)",
    "output": "Smallest: 7"
  },
  "hints": [
    "Use min()."
  ],
  "starterCode": "numbers = [12, 45, 7, 89, 23]\n# Print the smallest number\n",
  "solutionCode": "numbers = [12, 45, 7, 89, 23]\nprint(\"Smallest:\", min(numbers))",
  "sampleOutput": "Smallest: 7"
},
  {
  "id": "py_code_53",
  "number": 53,
  "title": "Calculate the Sum of List Elements",
  "difficulty": "Beginner",
  "level": "Level 6: Lists and Tuples",
  "category": "Lists & Tuples",
  "description": "Add all the numbers in a list.",
  "example": {
    "input": "None (Direct execution)",
    "output": "Sum: 100"
  },
  "hints": [
    "Use sum()."
  ],
  "starterCode": "numbers = [10, 20, 30, 40]\n# Calculate sum of elements\n",
  "solutionCode": "numbers = [10, 20, 30, 40]\nprint(\"Sum:\", sum(numbers))",
  "sampleOutput": "Sum: 100"
},
  {
  "id": "py_code_54",
  "number": 54,
  "title": "Remove Duplicates from a List",
  "difficulty": "Intermediate",
  "level": "Level 6: Lists and Tuples",
  "category": "Lists & Tuples",
  "description": "Remove repeated values while preserving their original order.",
  "example": {
    "input": "None (Direct execution)",
    "output": "[1, 2, 3, 4, 5]"
  },
  "hints": [
    "Create a new list and check whether each value has already been added."
  ],
  "starterCode": "numbers = [1, 2, 2, 3, 4, 3, 5]\n# Remove duplicates preserving order\n",
  "solutionCode": "numbers = [1, 2, 2, 3, 4, 3, 5]\nresult = []\nfor n in numbers:\n    if n not in result:\n        result.append(n)\nprint(result)",
  "sampleOutput": "[1, 2, 3, 4, 5]"
},
  {
  "id": "py_code_55",
  "number": 55,
  "title": "Sort a List",
  "difficulty": "Beginner",
  "level": "Level 6: Lists and Tuples",
  "category": "Lists & Tuples",
  "description": "Arrange numbers in ascending order.",
  "example": {
    "input": "None (Direct execution)",
    "output": "[7, 12, 23, 45, 89]"
  },
  "hints": [
    "Use sorted()."
  ],
  "starterCode": "numbers = [45, 12, 89, 7, 23]\n# Sort in ascending order\n",
  "solutionCode": "numbers = [45, 12, 89, 7, 23]\nprint(sorted(numbers))",
  "sampleOutput": "[7, 12, 23, 45, 89]"
},
  {
  "id": "py_code_56",
  "number": 56,
  "title": "Find the Second-Largest Number",
  "difficulty": "Intermediate",
  "level": "Level 6: Lists and Tuples",
  "category": "Lists & Tuples",
  "description": "Find the second-largest distinct number in a list.",
  "example": {
    "input": "None (Direct execution)",
    "output": "Second largest: 30"
  },
  "hints": [
    "Remove duplicates, sort the list, and select the second-last value."
  ],
  "starterCode": "numbers = [10, 30, 20, 30, 40]\n# Find second largest distinct number\n",
  "solutionCode": "numbers = [10, 30, 20, 30, 40]\nunique = sorted(set(numbers))\nif len(unique) >= 2:\n    print(\"Second largest:\", unique[-2])\nelse:\n    print(\"Not enough distinct numbers\")",
  "sampleOutput": "Second largest: 30"
},
  {
  "id": "py_code_57",
  "number": 57,
  "title": "Separate Even and Odd Numbers",
  "difficulty": "Beginner",
  "level": "Level 6: Lists and Tuples",
  "category": "Lists & Tuples",
  "description": "Divide a list into even and odd numbers.",
  "example": {
    "input": "None (Direct execution)",
    "output": "Even: [2, 4, 6]"
  },
  "hints": [
    "Use % 2."
  ],
  "starterCode": "numbers = [1, 2, 3, 4, 5, 6]\n# Separate into even and odd\n",
  "solutionCode": "numbers = [1, 2, 3, 4, 5, 6]\neven = [n for n in numbers if n % 2 == 0]\nodd = [n for n in numbers if n % 2 != 0]\nprint(\"Even:\", even)\nprint(\"Odd:\", odd)",
  "sampleOutput": "Even: [2, 4, 6]\nOdd: [1, 3, 5]"
},
  {
  "id": "py_code_58",
  "number": 58,
  "title": "Merge Two Lists",
  "difficulty": "Beginner",
  "level": "Level 6: Lists and Tuples",
  "category": "Lists & Tuples",
  "description": "Combine two lists into a single list.",
  "example": {
    "input": "None (Direct execution)",
    "output": "[1, 2, 3, 4, 5, 6]"
  },
  "hints": [
    "Use the + operator."
  ],
  "starterCode": "a = [1, 2, 3]\nb = [4, 5, 6]\n# Merge both lists\n",
  "solutionCode": "a = [1, 2, 3]\nb = [4, 5, 6]\nmerged = a + b\nprint(merged)",
  "sampleOutput": "[1, 2, 3, 4, 5, 6]"
},
  {
  "id": "py_code_59",
  "number": 59,
  "title": "Rotate a List to the Right",
  "difficulty": "Intermediate",
  "level": "Level 6: Lists and Tuples",
  "category": "Lists & Tuples",
  "description": "Move the last element to the beginning of the list.",
  "example": {
    "input": "None (Direct execution)",
    "output": "[5, 1, 2, 3, 4]"
  },
  "hints": [
    "Use slicing."
  ],
  "starterCode": "numbers = [1, 2, 3, 4, 5]\n# Rotate right by 1 position\n",
  "solutionCode": "numbers = [1, 2, 3, 4, 5]\nrotated = numbers[-1:] + numbers[:-1]\nprint(rotated)",
  "sampleOutput": "[5, 1, 2, 3, 4]"
},
  {
  "id": "py_code_60",
  "number": 60,
  "title": "Unpack a Tuple",
  "difficulty": "Beginner",
  "level": "Level 6: Lists and Tuples",
  "category": "Lists & Tuples",
  "description": "Store tuple elements in separate variables.",
  "example": {
    "input": "None (Direct execution)",
    "output": "Name: Kavya"
  },
  "hints": [
    "Use tuple unpacking."
  ],
  "starterCode": "student = (\"Kavya\", 20, \"Data Science\")\n# Unpack tuple into name, age, course\n",
  "solutionCode": "student = (\"Kavya\", 20, \"Data Science\")\nname, age, course = student\nprint(\"Name:\", name)\nprint(\"Age:\", age)\nprint(\"Course:\", course)",
  "sampleOutput": "Name: Kavya\nAge: 20\nCourse: Data Science"
},
  {
  "id": "py_code_61",
  "number": 61,
  "title": "Create a Student Dictionary",
  "difficulty": "Beginner",
  "level": "Level 7: Dictionaries and Sets",
  "category": "Dictionaries & Sets",
  "description": "Store a student's name, age, and course.",
  "example": {
    "input": "None (Direct execution)",
    "output": "{'name': 'Kavya', 'age': 20, 'course': 'Data Science'}"
  },
  "hints": [
    "Use key-value pairs."
  ],
  "starterCode": "# Create and print student dictionary\n",
  "solutionCode": "student = {\n    \"name\": \"Kavya\",\n    \"age\": 20,\n    \"course\": \"Data Science\"\n}\nprint(student)",
  "sampleOutput": "{'name': 'Kavya', 'age': 20, 'course': 'Data Science'}"
},
  {
  "id": "py_code_62",
  "number": 62,
  "title": "Access a Dictionary Value",
  "difficulty": "Beginner",
  "level": "Level 7: Dictionaries and Sets",
  "category": "Dictionaries & Sets",
  "description": "Display a student's course using its key.",
  "example": {
    "input": "None (Direct execution)",
    "output": "Data Science"
  },
  "hints": [
    "Use get()."
  ],
  "starterCode": "student = {\n    \"name\": \"Kavya\",\n    \"course\": \"Data Science\"\n}\n# Retrieve and print course\n",
  "solutionCode": "student = {\n    \"name\": \"Kavya\",\n    \"course\": \"Data Science\"\n}\nprint(student.get(\"course\", \"Not found\"))",
  "sampleOutput": "Data Science"
},
  {
  "id": "py_code_63",
  "number": 63,
  "title": "Add and Update Dictionary Items",
  "difficulty": "Beginner",
  "level": "Level 7: Dictionaries and Sets",
  "category": "Dictionaries & Sets",
  "description": "Add a city and update the student's age.",
  "example": {
    "input": "None (Direct execution)",
    "output": "{'name': 'Kavya', 'age': 21, 'city': 'Hyderabad'}"
  },
  "hints": [
    "Assign new values using dictionary keys."
  ],
  "starterCode": "student = {\"name\": \"Kavya\", \"age\": 20}\n# Add city and update age\n",
  "solutionCode": "student = {\"name\": \"Kavya\", \"age\": 20}\nstudent[\"city\"] = \"Hyderabad\"\nstudent[\"age\"] = 21\nprint(student)",
  "sampleOutput": "{'name': 'Kavya', 'age': 21, 'city': 'Hyderabad'}"
},
  {
  "id": "py_code_64",
  "number": 64,
  "title": "Count Word Frequencies",
  "difficulty": "Intermediate",
  "level": "Level 7: Dictionaries and Sets",
  "category": "Dictionaries & Sets",
  "description": "Count how many times each word occurs in a sentence.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "{'hello': 2, 'world': 1}"
  },
  "hints": [
    "Store word counts in a dictionary."
  ],
  "starterCode": "# Count frequency of each word\n",
  "solutionCode": "text = input(\"Enter sentence: \").lower()\nfrequency = {}\nfor word in text.split():\n    frequency[word] = frequency.get(word, 0) + 1\nprint(frequency)",
  "sampleOutput": "{'hello': 2, 'world': 1}"
},
  {
  "id": "py_code_65",
  "number": 65,
  "title": "Merge Two Dictionaries",
  "difficulty": "Beginner",
  "level": "Level 7: Dictionaries and Sets",
  "category": "Dictionaries & Sets",
  "description": "Combine two dictionaries. If keys overlap, use the value from the second dictionary.",
  "example": {
    "input": "None (Direct execution)",
    "output": "{'name': 'Kavya', 'age': 21, 'city': 'Hyderabad'}"
  },
  "hints": [
    "Use dictionary unpacking."
  ],
  "starterCode": "a = {\"name\": \"Kavya\", \"age\": 20}\nb = {\"age\": 21, \"city\": \"Hyderabad\"}\n# Merge dictionaries a and b\n",
  "solutionCode": "a = {\"name\": \"Kavya\", \"age\": 20}\nb = {\"age\": 21, \"city\": \"Hyderabad\"}\nmerged = {**a, **b}\nprint(merged)",
  "sampleOutput": "{'name': 'Kavya', 'age': 21, 'city': 'Hyderabad'}"
},
  {
  "id": "py_code_66",
  "number": 66,
  "title": "Find Common Elements in Two Sets",
  "difficulty": "Beginner",
  "level": "Level 7: Dictionaries and Sets",
  "category": "Dictionaries & Sets",
  "description": "Find elements that appear in both sets.",
  "example": {
    "input": "None (Direct execution)",
    "output": "{3, 4}"
  },
  "hints": [
    "Use &."
  ],
  "starterCode": "a = {1, 2, 3, 4}\nb = {3, 4, 5, 6}\n# Find common elements\n",
  "solutionCode": "a = {1, 2, 3, 4}\nb = {3, 4, 5, 6}\nprint(a & b)",
  "sampleOutput": "{3, 4}"
},
  {
  "id": "py_code_67",
  "number": 67,
  "title": "Find Unique Values",
  "difficulty": "Beginner",
  "level": "Level 7: Dictionaries and Sets",
  "category": "Dictionaries & Sets",
  "description": "Remove duplicate values from a list.",
  "example": {
    "input": "None (Direct execution)",
    "output": "{1, 2, 3, 4, 5}"
  },
  "hints": [
    "Convert the list to a set."
  ],
  "starterCode": "numbers = [1, 2, 2, 3, 4, 4, 5]\n# Extract unique values\n",
  "solutionCode": "numbers = [1, 2, 2, 3, 4, 4, 5]\nprint(set(numbers))",
  "sampleOutput": "{1, 2, 3, 4, 5}"
},
  {
  "id": "py_code_68",
  "number": 68,
  "title": "Find the Difference Between Sets",
  "difficulty": "Beginner",
  "level": "Level 7: Dictionaries and Sets",
  "category": "Dictionaries & Sets",
  "description": "Find elements that exist in the first set but not the second.",
  "example": {
    "input": "None (Direct execution)",
    "output": "{1, 2}"
  },
  "hints": [
    "Use -."
  ],
  "starterCode": "a = {1, 2, 3, 4}\nb = {3, 4, 5}\n# Find difference a - b\n",
  "solutionCode": "a = {1, 2, 3, 4}\nb = {3, 4, 5}\nprint(a - b)",
  "sampleOutput": "{1, 2}"
},
  {
  "id": "py_code_69",
  "number": 69,
  "title": "Invert a Dictionary",
  "difficulty": "Intermediate",
  "level": "Level 7: Dictionaries and Sets",
  "category": "Dictionaries & Sets",
  "description": "Make the original values into keys and the original keys into values. Assume the values are unique.",
  "example": {
    "input": "None (Direct execution)",
    "output": "{1: 'a', 2: 'b', 3: 'c'}"
  },
  "hints": [
    "Use a dictionary comprehension."
  ],
  "starterCode": "data = {\"a\": 1, \"b\": 2, \"c\": 3}\n# Invert keys and values\n",
  "solutionCode": "data = {\"a\": 1, \"b\": 2, \"c\": 3}\ninverted = {value: key for key, value in data.items()}\nprint(inverted)",
  "sampleOutput": "{1: 'a', 2: 'b', 3: 'c'}"
},
  {
  "id": "py_code_70",
  "number": 70,
  "title": "Find the Student with the Highest Marks",
  "difficulty": "Intermediate",
  "level": "Level 7: Dictionaries and Sets",
  "category": "Dictionaries & Sets",
  "description": "Display the student who received the highest score.",
  "example": {
    "input": "None (Direct execution)",
    "output": "Sita 95"
  },
  "hints": [
    "Use max() with key=marks.get."
  ],
  "starterCode": "marks = {\n    \"Kavya\": 88,\n    \"Ravi\": 76,\n    \"Sita\": 95\n}\n# Find top scoring student\n",
  "solutionCode": "marks = {\n    \"Kavya\": 88,\n    \"Ravi\": 76,\n    \"Sita\": 95\n}\ntop_student = max(marks, key=marks.get)\nprint(top_student, marks[top_student])",
  "sampleOutput": "Sita 95"
},
  {
  "id": "py_code_71",
  "number": 71,
  "title": "Create an Addition Function",
  "difficulty": "Beginner",
  "level": "Level 8: Functions and Recursion",
  "category": "Functions & Recursion",
  "description": "Create a function that accepts two numbers and returns their sum.",
  "example": {
    "input": "None (Direct execution)",
    "output": "30"
  },
  "hints": [
    "Use def and return."
  ],
  "starterCode": "# Define add(a, b) and test it\n",
  "solutionCode": "def add(a, b):\n    return a + b\n\nprint(add(10, 20))",
  "sampleOutput": "30"
},
  {
  "id": "py_code_72",
  "number": 72,
  "title": "Check Even Numbers Using a Function",
  "difficulty": "Beginner",
  "level": "Level 8: Functions and Recursion",
  "category": "Functions & Recursion",
  "description": "Return True if a number is even and False otherwise.",
  "example": {
    "input": "None (Direct execution)",
    "output": "True"
  },
  "hints": [
    "Check the remainder when dividing by 2."
  ],
  "starterCode": "# Define is_even(n) function\n",
  "solutionCode": "def is_even(n):\n    return n % 2 == 0\n\nprint(is_even(8))",
  "sampleOutput": "True"
},
  {
  "id": "py_code_73",
  "number": 73,
  "title": "Find Factorial Using a Function",
  "difficulty": "Intermediate",
  "level": "Level 8: Functions and Recursion",
  "category": "Functions & Recursion",
  "description": "Calculate the factorial of a non-negative integer.",
  "example": {
    "input": "None (Direct execution)",
    "output": "120"
  },
  "hints": [
    "Multiply numbers from 1 through N."
  ],
  "starterCode": "# Iterative factorial function\n",
  "solutionCode": "def factorial(n):\n    if n < 0:\n        raise ValueError(\"Number must be non-negative\")\n    result = 1\n    for i in range(1, n + 1):\n        result *= i\n    return result\n\nprint(factorial(5))",
  "sampleOutput": "120"
},
  {
  "id": "py_code_74",
  "number": 74,
  "title": "Find Factorial Using Recursion",
  "difficulty": "Intermediate",
  "level": "Level 8: Functions and Recursion",
  "category": "Functions & Recursion",
  "description": "Calculate factorial using a function that calls itself.",
  "example": {
    "input": "None (Direct execution)",
    "output": "120"
  },
  "hints": [
    "The base case is n <= 1."
  ],
  "starterCode": "# Recursive factorial function\n",
  "solutionCode": "def factorial(n):\n    if n < 0:\n        raise ValueError(\"Number must be non-negative\")\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)\n\nprint(factorial(5))",
  "sampleOutput": "120"
},
  {
  "id": "py_code_75",
  "number": 75,
  "title": "Find the Greatest Common Divisor",
  "difficulty": "Intermediate",
  "level": "Level 8: Functions and Recursion",
  "category": "Functions & Recursion",
  "description": "Find the GCD of two integers.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "GCD: 6"
  },
  "hints": [
    "Use Python's math.gcd()."
  ],
  "starterCode": "# Find GCD using math.gcd\n",
  "solutionCode": "import math\na = int(input(\"First number: \"))\nb = int(input(\"Second number: \"))\nprint(\"GCD:\", math.gcd(a, b))",
  "sampleOutput": "GCD: 6"
},
  {
  "id": "py_code_76",
  "number": 76,
  "title": "Find the Least Common Multiple",
  "difficulty": "Intermediate",
  "level": "Level 8: Functions and Recursion",
  "category": "Functions & Recursion",
  "description": "Find the LCM of two integers.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "LCM: 36"
  },
  "hints": [
    "LCM = absolute product divided by GCD, when both numbers are nonzero."
  ],
  "starterCode": "# Find LCM using math.gcd\n",
  "solutionCode": "import math\na = int(input(\"First number: \"))\nb = int(input(\"Second number: \"))\nif a == 0 or b == 0:\n    lcm = 0\nelse:\n    lcm = abs(a * b) // math.gcd(a, b)\nprint(\"LCM:\", lcm)",
  "sampleOutput": "LCM: 36"
},
  {
  "id": "py_code_77",
  "number": 77,
  "title": "Use a Lambda Function",
  "difficulty": "Beginner",
  "level": "Level 8: Functions and Recursion",
  "category": "Functions & Recursion",
  "description": "Create a function that returns the square of a number.",
  "example": {
    "input": "None (Direct execution)",
    "output": "36"
  },
  "hints": [
    "Use lambda."
  ],
  "starterCode": "# Define a square lambda function\n",
  "solutionCode": "square = lambda n: n * n\nprint(square(6))",
  "sampleOutput": "36"
},
  {
  "id": "py_code_78",
  "number": 78,
  "title": "Square Numbers Using map()",
  "difficulty": "Intermediate",
  "level": "Level 8: Functions and Recursion",
  "category": "Functions & Recursion",
  "description": "Create a new list containing the squares of the numbers in an existing list.",
  "example": {
    "input": "None (Direct execution)",
    "output": "[1, 4, 9, 16, 25]"
  },
  "hints": [
    "Apply map() with a lambda function."
  ],
  "starterCode": "numbers = [1, 2, 3, 4, 5]\n# Square elements with map\n",
  "solutionCode": "numbers = [1, 2, 3, 4, 5]\nsquares = list(map(lambda n: n ** 2, numbers))\nprint(squares)",
  "sampleOutput": "[1, 4, 9, 16, 25]"
},
  {
  "id": "py_code_79",
  "number": 79,
  "title": "Filter Even Numbers",
  "difficulty": "Intermediate",
  "level": "Level 8: Functions and Recursion",
  "category": "Functions & Recursion",
  "description": "Use filter() to select only even numbers.",
  "example": {
    "input": "None (Direct execution)",
    "output": "[2, 4, 6]"
  },
  "hints": [
    "Return True when the number is divisible by 2."
  ],
  "starterCode": "numbers = [1, 2, 3, 4, 5, 6]\n# Filter even numbers\n",
  "solutionCode": "numbers = [1, 2, 3, 4, 5, 6]\nevens = list(filter(lambda n: n % 2 == 0, numbers))\nprint(evens)",
  "sampleOutput": "[2, 4, 6]"
},
  {
  "id": "py_code_80",
  "number": 80,
  "title": "Calculate a Sum Using Recursion",
  "difficulty": "Intermediate",
  "level": "Level 8: Functions and Recursion",
  "category": "Functions & Recursion",
  "description": "Calculate the sum of integers from 1 to N using recursion.",
  "example": {
    "input": "None (Direct execution)",
    "output": "15"
  },
  "hints": [
    "Return zero when N is zero."
  ],
  "starterCode": "# Recursive sum from 1 to N\n",
  "solutionCode": "def sum_n(n):\n    if n < 0:\n        raise ValueError(\"N must be non-negative\")\n    if n == 0:\n        return 0\n    return n + sum_n(n - 1)\n\nprint(sum_n(5))",
  "sampleOutput": "15"
},
  {
  "id": "py_code_81",
  "number": 81,
  "title": "Write Text to a File",
  "difficulty": "Intermediate",
  "level": "Level 9: Files, Exceptions & OOP",
  "category": "Files & OOP",
  "description": "Create a text file and write a message into it.",
  "example": {
    "input": "None (Direct execution)",
    "output": "File written successfully"
  },
  "hints": [
    "Use open() with write mode."
  ],
  "starterCode": "# Write text to message.txt\n",
  "solutionCode": "with open(\"message.txt\", \"w\", encoding=\"utf-8\") as file:\n    file.write(\"Welcome to Python programming!\")\nprint(\"File written successfully\")",
  "sampleOutput": "File written successfully"
},
  {
  "id": "py_code_82",
  "number": 82,
  "title": "Read a File",
  "difficulty": "Intermediate",
  "level": "Level 9: Files, Exceptions & OOP",
  "category": "Files & OOP",
  "description": "Read and display the contents of a text file.",
  "example": {
    "input": "None (Direct execution)",
    "output": "Welcome to Python programming!"
  },
  "hints": [
    "Use read()."
  ],
  "starterCode": "# Read and print message.txt\n",
  "solutionCode": "try:\n    with open(\"message.txt\", \"r\", encoding=\"utf-8\") as file:\n        print(file.read())\nexcept FileNotFoundError:\n    print(\"File not found\")",
  "sampleOutput": "Welcome to Python programming!"
},
  {
  "id": "py_code_83",
  "number": 83,
  "title": "Count Words in a File",
  "difficulty": "Intermediate",
  "level": "Level 9: Files, Exceptions & OOP",
  "category": "Files & OOP",
  "description": "Count the words in a text file.",
  "example": {
    "input": "None (Direct execution)",
    "output": "Word count: 4"
  },
  "hints": [
    "Read the text and use split()."
  ],
  "starterCode": "# Count words in a file\n",
  "solutionCode": "try:\n    with open(\"message.txt\", \"r\", encoding=\"utf-8\") as file:\n        text = file.read()\n    print(\"Word count:\", len(text.split()))\nexcept FileNotFoundError:\n    print(\"File not found\")",
  "sampleOutput": "Word count: 4"
},
  {
  "id": "py_code_84",
  "number": 84,
  "title": "Handle Division by Zero",
  "difficulty": "Intermediate",
  "level": "Level 9: Files, Exceptions & OOP",
  "category": "Files & OOP",
  "description": "Divide two numbers while handling invalid inputs and division by zero.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "Result: 5.0"
  },
  "hints": [
    "Use try and except."
  ],
  "starterCode": "# Handle division exceptions\n",
  "solutionCode": "try:\n    a = float(input(\"Numerator: \"))\n    b = float(input(\"Denominator: \"))\n    print(\"Result:\", a / b)\nexcept ZeroDivisionError:\n    print(\"Cannot divide by zero\")\nexcept ValueError:\n    print(\"Enter valid numbers\")",
  "sampleOutput": "Result: 5.0"
},
  {
  "id": "py_code_85",
  "number": 85,
  "title": "Create a Class and Object",
  "difficulty": "Intermediate",
  "level": "Level 9: Files, Exceptions & OOP",
  "category": "Files & OOP",
  "description": "Create a Student class with a name and course.",
  "example": {
    "input": "None (Direct execution)",
    "output": "Kavya Data Science"
  },
  "hints": [
    "Initialize attributes using __init__()."
  ],
  "starterCode": "# Define Student class and instantiate object\n",
  "solutionCode": "class Student:\n    def __init__(self, name, course):\n        self.name = name\n        self.course = course\n    def display(self):\n        print(self.name, self.course)\n\nstudent = Student(\"Kavya\", \"Data Science\")\nstudent.display()",
  "sampleOutput": "Kavya Data Science"
},
  {
  "id": "py_code_86",
  "number": 86,
  "title": "Demonstrate Inheritance",
  "difficulty": "Intermediate",
  "level": "Level 9: Files, Exceptions & OOP",
  "category": "Files & OOP",
  "description": "Create a child class that inherits a method from a parent class.",
  "example": {
    "input": "None (Direct execution)",
    "output": "Animal makes a sound"
  },
  "hints": [
    "Specify the parent class in the child class definition."
  ],
  "starterCode": "# Inheritance example\n",
  "solutionCode": "class Animal:\n    def speak(self):\n        print(\"Animal makes a sound\")\n\nclass Dog(Animal):\n    def bark(self):\n        print(\"Dog barks\")\n\ndog = Dog()\ndog.speak()\ndog.bark()",
  "sampleOutput": "Animal makes a sound\nDog barks"
},
  {
  "id": "py_code_87",
  "number": 87,
  "title": "Demonstrate Method Overriding",
  "difficulty": "Intermediate",
  "level": "Level 9: Files, Exceptions & OOP",
  "category": "Files & OOP",
  "description": "Define the same method in a parent class and a child class with different behavior.",
  "example": {
    "input": "None (Direct execution)",
    "output": "Generic animal sound"
  },
  "hints": [
    "Redefine the method in the child class."
  ],
  "starterCode": "# Method overriding example\n",
  "solutionCode": "class Animal:\n    def sound(self):\n        print(\"Generic animal sound\")\n\nclass Dog(Animal):\n    def sound(self):\n        print(\"Woof!\")\n\nAnimal().sound()\nDog().sound()",
  "sampleOutput": "Generic animal sound\nWoof!"
},
  {
  "id": "py_code_88",
  "number": 88,
  "title": "Create a Bank Account Class",
  "difficulty": "Advanced",
  "level": "Level 9: Files, Exceptions & OOP",
  "category": "Files & OOP",
  "description": "Implement deposits, withdrawals, and balance tracking.",
  "example": {
    "input": "None (Direct execution)",
    "output": "Balance: 1300"
  },
  "hints": [
    "Store the balance as an instance attribute and validate transactions."
  ],
  "starterCode": "# Implement BankAccount with deposit and withdrawal\n",
  "solutionCode": "class BankAccount:\n    def __init__(self, balance=0):\n        if balance < 0:\n            raise ValueError(\"Balance cannot be negative\")\n        self.balance = balance\n    def deposit(self, amount):\n        if amount <= 0:\n            raise ValueError(\"Amount must be positive\")\n        self.balance += amount\n    def withdraw(self, amount):\n        if amount <= 0 or amount > self.balance:\n            raise ValueError(\"Invalid withdrawal\")\n        self.balance -= amount\n\naccount = BankAccount(1000)\naccount.deposit(500)\naccount.withdraw(200)\nprint(\"Balance:\", account.balance)",
  "sampleOutput": "Balance: 1300"
},
  {
  "id": "py_code_89",
  "number": 89,
  "title": "Create a Custom Exception",
  "difficulty": "Advanced",
  "level": "Level 9: Files, Exceptions & OOP",
  "category": "Files & OOP",
  "description": "Raise a custom exception when the entered age is negative.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "Age: 20"
  },
  "hints": [
    "Inherit your exception class from Exception."
  ],
  "starterCode": "# Custom exception InvalidAgeError\n",
  "solutionCode": "class InvalidAgeError(Exception):\n    pass\n\ntry:\n    age = int(input(\"Enter age: \"))\n    if age < 0:\n        raise InvalidAgeError(\"Age cannot be negative\")\n    print(\"Age:\", age)\nexcept ValueError:\n    print(\"Enter a valid integer\")\nexcept InvalidAgeError as error:\n    print(error)",
  "sampleOutput": "Age: 20"
},
  {
  "id": "py_code_90",
  "number": 90,
  "title": "Use Class and Static Methods",
  "difficulty": "Advanced",
  "level": "Level 9: Files, Exceptions & OOP",
  "category": "Files & OOP",
  "description": "Demonstrate a class method that returns a class attribute and a static method that adds two numbers.",
  "example": {
    "input": "None (Direct execution)",
    "output": "ABC College"
  },
  "hints": [
    "Use @classmethod and @staticmethod."
  ],
  "starterCode": "# @classmethod and @staticmethod demonstration\n",
  "solutionCode": "class Student:\n    school = \"ABC College\"\n    @classmethod\n    def show_school(cls):\n        return cls.school\n    @staticmethod\n    def add(a, b):\n        return a + b\n\nprint(Student.show_school())\nprint(Student.add(10, 20))",
  "sampleOutput": "ABC College\n30"
},
  {
  "id": "py_code_91",
  "number": 91,
  "title": "Find a Missing Number",
  "difficulty": "Intermediate",
  "level": "Level 10: Advanced Challenges",
  "category": "Advanced DSA",
  "description": "A list contains distinct numbers from 1 to N with one number missing. Find the missing number.",
  "example": {
    "input": "None (Direct execution)",
    "output": "Missing number: 3"
  },
  "hints": [
    "Subtract the actual sum from the expected sum."
  ],
  "starterCode": "numbers = [1, 2, 4, 5]\nn = 5\n# Find the missing number\n",
  "solutionCode": "numbers = [1, 2, 4, 5]\nn = 5\nmissing = n * (n + 1) // 2 - sum(numbers)\nprint(\"Missing number:\", missing)",
  "sampleOutput": "Missing number: 3"
},
  {
  "id": "py_code_92",
  "number": 92,
  "title": "Find Two Numbers That Add to a Target",
  "difficulty": "Intermediate",
  "level": "Level 10: Advanced Challenges",
  "category": "Advanced DSA",
  "description": "Find a pair of numbers whose sum equals a target.",
  "example": {
    "input": "None (Direct execution)",
    "output": "2 7"
  },
  "hints": [
    "Store previously seen values in a set."
  ],
  "starterCode": "numbers = [2, 7, 11, 15]\ntarget = 9\n# Find two numbers summing to target\n",
  "solutionCode": "numbers = [2, 7, 11, 15]\ntarget = 9\nseen = set()\nfor n in numbers:\n    needed = target - n\n    if needed in seen:\n        print(needed, n)\n        break\n    seen.add(n)\nelse:\n    print(\"No pair found\")",
  "sampleOutput": "2 7"
},
  {
  "id": "py_code_93",
  "number": 93,
  "title": "Find the Most Frequent Element",
  "difficulty": "Intermediate",
  "level": "Level 10: Advanced Challenges",
  "category": "Advanced DSA",
  "description": "Find the element that occurs most frequently.",
  "example": {
    "input": "None (Direct execution)",
    "output": "Most frequent: 3"
  },
  "hints": [
    "Use Counter."
  ],
  "starterCode": "from collections import Counter\nnumbers = [1, 2, 2, 3, 3, 3, 4]\n# Find most frequent element\n",
  "solutionCode": "from collections import Counter\nnumbers = [1, 2, 2, 3, 3, 3, 4]\ncounts = Counter(numbers)\nif counts:\n    print(\"Most frequent:\", counts.most_common(1)[0][0])",
  "sampleOutput": "Most frequent: 3"
},
  {
  "id": "py_code_94",
  "number": 94,
  "title": "Check Balanced Parentheses",
  "difficulty": "Advanced",
  "level": "Level 10: Advanced Challenges",
  "category": "Advanced DSA",
  "description": "Determine whether opening and closing parentheses are balanced.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "Balanced"
  },
  "hints": [
    "Increase a counter for ( and decrease it for ). Never allow it to become negative."
  ],
  "starterCode": "# Check if parentheses are balanced\n",
  "solutionCode": "text = input(\"Enter expression: \")\nbalance = 0\nvalid = True\nfor ch in text:\n    if ch == \"(\":\n        balance += 1\n    elif ch == \")\":\n        balance -= 1\n    if balance < 0:\n        valid = False\n        break\nvalid = valid and balance == 0\nprint(\"Balanced\" if valid else \"Not balanced\")",
  "sampleOutput": "Balanced"
},
  {
  "id": "py_code_95",
  "number": 95,
  "title": "Implement Binary Search",
  "difficulty": "Advanced",
  "level": "Level 10: Advanced Challenges",
  "category": "Advanced DSA",
  "description": "Search for a target value in a sorted list and return its index.",
  "example": {
    "input": "None (Direct execution)",
    "output": "3"
  },
  "hints": [
    "Repeatedly divide the search interval in half."
  ],
  "starterCode": "# Implement binary_search(numbers, target)\n",
  "solutionCode": "def binary_search(numbers, target):\n    left, right = 0, len(numbers) - 1\n    while left <= right:\n        mid = (left + right) // 2\n        if numbers[mid] == target:\n            return mid\n        elif numbers[mid] < target:\n            left = mid + 1\n        else:\n            right = mid - 1\n    return -1\n\nprint(binary_search([1, 3, 5, 7, 9], 7))",
  "sampleOutput": "3"
},
  {
  "id": "py_code_96",
  "number": 96,
  "title": "Implement Bubble Sort",
  "difficulty": "Intermediate",
  "level": "Level 10: Advanced Challenges",
  "category": "Advanced DSA",
  "description": "Sort numbers by repeatedly swapping adjacent elements that are out of order.",
  "example": {
    "input": "None (Direct execution)",
    "output": "[1, 2, 4, 5, 8]"
  },
  "hints": [
    "Use nested loops and stop early if no swaps occur."
  ],
  "starterCode": "numbers = [5, 1, 4, 2, 8]\n# Implement bubble sort\n",
  "solutionCode": "numbers = [5, 1, 4, 2, 8]\nfor i in range(len(numbers)):\n    swapped = False\n    for j in range(len(numbers) - i - 1):\n        if numbers[j] > numbers[j + 1]:\n            numbers[j], numbers[j + 1] = numbers[j + 1], numbers[j]\n            swapped = True\n    if not swapped:\n        break\nprint(numbers)",
  "sampleOutput": "[1, 2, 4, 5, 8]"
},
  {
  "id": "py_code_97",
  "number": 97,
  "title": "Generate a Random Password",
  "difficulty": "Intermediate",
  "level": "Level 10: Advanced Challenges",
  "category": "Advanced DSA",
  "description": "Generate a password containing letters, digits, and symbols.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "k7$Pq9#m"
  },
  "hints": [
    "Use secrets for secure random selection."
  ],
  "starterCode": "# Generate random secure password\n",
  "solutionCode": "import secrets\nimport string\nalphabet = string.ascii_letters + string.digits + \"!@#$%&*\"\nlength = int(input(\"Password length (at least 8): \"))\nif length < 8:\n    print(\"Choose a length of at least 8\")\nelse:\n    password = \"\".join(secrets.choice(alphabet) for _ in range(length))\n    print(password)",
  "sampleOutput": "k7$Pq9#m"
},
  {
  "id": "py_code_98",
  "number": 98,
  "title": "Create a To-Do List Application",
  "difficulty": "Advanced",
  "level": "Level 10: Advanced Challenges",
  "category": "Advanced DSA",
  "description": "Build a menu that allows users to add tasks, view tasks, and exit.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "1. Add task"
  },
  "hints": [
    "Use a list and a while loop."
  ],
  "starterCode": "# Menu driven To-Do list\n",
  "solutionCode": "tasks = []\nwhile True:\n    print(\"\\n1. Add task\")\n    print(\"2. View tasks\")\n    print(\"3. Exit\")\n    choice = input(\"Choose: \")\n    if choice == \"1\":\n        tasks.append(input(\"Enter task: \"))\n        print(\"Task added\")\n    elif choice == \"2\":\n        if not tasks:\n            print(\"No tasks yet\")\n        for i, task in enumerate(tasks, start=1):\n            print(i, task)\n    elif choice == \"3\":\n        break\n    else:\n        print(\"Invalid choice\")",
  "sampleOutput": "1. Add task\n2. View tasks\n3. Exit"
},
  {
  "id": "py_code_99",
  "number": 99,
  "title": "Create a Contact Book",
  "difficulty": "Advanced",
  "level": "Level 10: Advanced Challenges",
  "category": "Advanced DSA",
  "description": "Store names and phone numbers, and allow users to add and search contacts.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "1. Add contact"
  },
  "hints": [
    "Use a dictionary."
  ],
  "starterCode": "# Contact book application\n",
  "solutionCode": "contacts = {}\nwhile True:\n    print(\"\\n1. Add contact\")\n    print(\"2. Search contact\")\n    print(\"3. Exit\")\n    choice = input(\"Choose: \")\n    if choice == \"1\":\n        name = input(\"Name: \")\n        phone = input(\"Phone: \")\n        contacts[name.lower()] = phone\n        print(\"Contact saved\")\n    elif choice == \"2\":\n        name = input(\"Search name: \").lower()\n        print(contacts.get(name, \"Contact not found\"))\n    elif choice == \"3\":\n        break\n    else:\n        print(\"Invalid choice\")",
  "sampleOutput": "1. Add contact\n2. Search contact\n3. Exit"
},
  {
  "id": "py_code_100",
  "number": 100,
  "title": "Create a Quiz Application",
  "difficulty": "Advanced",
  "level": "Level 10: Advanced Challenges",
  "category": "Advanced DSA",
  "description": "Ask multiple-choice questions, check answers, and calculate the user's score.",
  "example": {
    "input": "Sample standard input or parameters",
    "output": "Which language is used for Python programs?"
  },
  "hints": [
    "Store questions and answers in a list of dictionaries."
  ],
  "starterCode": "# Quiz application with multiple choice questions\n",
  "solutionCode": "questions = [\n    {\n        \"question\": \"Which language is used for Python programs?\",\n        \"options\": [\"A. HTML\", \"B. Python\", \"C. CSS\"],\n        \"answer\": \"B\"\n    },\n    {\n        \"question\": \"Which keyword defines a function?\",\n        \"options\": [\"A. class\", \"B. return\", \"C. def\"],\n        \"answer\": \"C\"\n    },\n    {\n        \"question\": \"Which type stores True or False?\",\n        \"options\": [\"A. bool\", \"B. list\", \"C. str\"],\n        \"answer\": \"A\"\n    }\n]\nscore = 0\nfor q in questions:\n    print(\"\\n\" + q[\"question\"])\n    for option in q[\"options\"]:\n        print(option)\n    answer = input(\"Your answer: \").strip().upper()\n    if answer == q[\"answer\"]:\n        print(\"Correct!\")\n        score += 1\n    else:\n        print(\"Incorrect. Answer:\", q[\"answer\"])\nprint(f\"\\nFinal score: {score}/{len(questions)}\")",
  "sampleOutput": "Which language is used for Python programs?\nFinal score: 3/3"
},
];

// Backwards-compatibility aliases
export const PYTHON_50_CODING_QUESTIONS = PYTHON_100_CODING_QUESTIONS;
