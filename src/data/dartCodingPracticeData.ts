// Dart Coding Practice Questions (60 Comprehensive Questions across 7 Levels)
// Level 1: Basics and Conditionals (1–15)
// Level 2: Number Logic and Patterns (16–25)
// Level 3: Lists and Collections (26–35)
// Level 4: String Coding Questions (36–43)
// Level 5: Functions and Object-Oriented Programming (44–50)
// Level 6: Intermediate and Advanced Dart (51–56)
// Level 7: Dart Mini Projects (57–60)

export interface DartCodingQuestion {
  id: string;
  number: number;
  category: string;
  level:
    | 'Basics & Conditionals'
    | 'Numbers & Patterns'
    | 'Lists & Collections'
    | 'String Programming'
    | 'Functions & OOP'
    | 'Advanced Dart'
    | 'Mini Projects';
  title: string;
  description: string;
  hint: string;
  starterCode: string;
  solutionCode: string;
  expectedOutput: string;
  explanation: string;
}

export const DART_CODING_PRACTICE_QUESTIONS: DartCodingQuestion[] = [
  // ==========================================
  // LEVEL 1: BASICS & CONDITIONALS (1–15)
  // ==========================================
  {
    id: 'dart_code_01',
    number: 1,
    category: 'Basics',
    level: 'Basics & Conditionals',
    title: 'Print Hello World',
    description: 'Write a program that displays Hello, World! on the screen.',
    hint: 'Use the print() function.',
    starterCode: `void main() {
  // Write Dart code to display "Hello, World!"
}
`,
    solutionCode: `void main() {
  print("Hello, World!");
}`,
    expectedOutput: 'Hello, World!',
    explanation: 'The print() function outputs the string followed by a newline in Dart.',
  },
  {
    id: 'dart_code_02',
    number: 2,
    category: 'Variables & Arithmetic',
    level: 'Basics & Conditionals',
    title: 'Add Two Numbers',
    description: 'Store two numbers and print their sum.',
    hint: 'Use the + operator.',
    starterCode: `void main() {
  int a = 10;
  int b = 20;
  // Print "Sum: " followed by the sum of a and b using string interpolation
}
`,
    solutionCode: `void main() {
  int a = 10;
  int b = 20;
  print("Sum: \${a + b}");
}`,
    expectedOutput: 'Sum: 30',
    explanation: 'Dart uses \${expression} for string interpolation inside double quotes.',
  },
  {
    id: 'dart_code_03',
    number: 3,
    category: 'Arithmetic Operations',
    level: 'Basics & Conditionals',
    title: 'Perform Arithmetic Operations',
    description: 'Perform addition, subtraction, multiplication, and division on two numbers.',
    hint: 'Use +, -, *, and /.',
    starterCode: `void main() {
  double a = 20;
  double b = 5;
  // Print sum, difference, product, and quotient
}
`,
    solutionCode: `void main() {
  double a = 20;
  double b = 5;

  print(a + b);
  print(a - b);
  print(a * b);
  print(a / b);
}`,
    expectedOutput: `25.0
15.0
100.0
4.0`,
    explanation: 'In Dart, double division (/) always yields a double result.',
  },
  {
    id: 'dart_code_04',
    number: 4,
    category: 'Conditionals',
    level: 'Basics & Conditionals',
    title: 'Check Even or Odd',
    description: 'Determine whether a number is even or odd.',
    hint: 'Use the remainder operator %.',
    starterCode: `void main() {
  int n = 7;
  // Check if n is even or odd and print "Even" or "Odd"
}
`,
    solutionCode: `void main() {
  int n = 7;

  if (n % 2 == 0) {
    print("Even");
  } else {
    print("Odd");
  }
}`,
    expectedOutput: 'Odd',
    explanation: 'The remainder operator % evaluates to 0 for even numbers and 1 for odd numbers.',
  },
  {
    id: 'dart_code_05',
    number: 5,
    category: 'Conditionals',
    level: 'Basics & Conditionals',
    title: 'Find the Largest of Two Numbers',
    description: 'Compare two numbers and print the larger one.',
    hint: 'Use an if-else statement or ternary operator.',
    starterCode: `void main() {
  int a = 15;
  int b = 25;
  // Print the larger number using ternary operator
}
`,
    solutionCode: `void main() {
  int a = 15;
  int b = 25;

  print(a > b ? a : b);
}`,
    expectedOutput: '25',
    explanation: 'The ternary operator (condition ? expr1 : expr2) evaluates to 25.',
  },
  {
    id: 'dart_code_06',
    number: 6,
    category: 'Conditionals',
    level: 'Basics & Conditionals',
    title: 'Find the Largest of Three Numbers',
    description: 'Compare three numbers and print the greatest.',
    hint: 'Use if-else if-else.',
    starterCode: `void main() {
  int a = 10, b = 30, c = 20;
  // Compare a, b, and c and print the greatest
}
`,
    solutionCode: `void main() {
  int a = 10, b = 30, c = 20;

  if (a >= b && a >= c) {
    print(a);
  } else if (b >= c) {
    print(b);
  } else {
    print(c);
  }
}`,
    expectedOutput: '30',
    explanation: 'Logical operators && test bounds across three integers to identify 30 as largest.',
  },
  {
    id: 'dart_code_07',
    number: 7,
    category: 'Conditionals',
    level: 'Basics & Conditionals',
    title: 'Check Positive, Negative, or Zero',
    description: 'Identify whether a given number is positive, negative, or zero.',
    hint: 'Compare the number with 0.',
    starterCode: `void main() {
  int n = -5;
  // Print "Positive", "Negative", or "Zero"
}
`,
    solutionCode: `void main() {
  int n = -5;

  if (n > 0) {
    print("Positive");
  } else if (n < 0) {
    print("Negative");
  } else {
    print("Zero");
  }
}`,
    expectedOutput: 'Negative',
    explanation: 'Branching logic checks if n > 0, n < 0, or zero.',
  },
  {
    id: 'dart_code_08',
    number: 8,
    category: 'Variables',
    level: 'Basics & Conditionals',
    title: 'Swap Two Variables',
    description: 'Exchange the values of two variables.',
    hint: 'Use a temporary variable.',
    starterCode: `void main() {
  int a = 10, b = 20;
  // Swap values using a temp variable and print "\$a \$b"
}
`,
    solutionCode: `void main() {
  int a = 10, b = 20;
  int temp = a;

  a = b;
  b = temp;

  print("\$a \$b");
}`,
    expectedOutput: '20 10',
    explanation: 'Temporary storage preserves the initial value during reassignment.',
  },
  {
    id: 'dart_code_09',
    number: 9,
    category: 'Math & Formulas',
    level: 'Basics & Conditionals',
    title: 'Convert Celsius to Fahrenheit',
    description: 'Convert a temperature from Celsius to Fahrenheit.',
    hint: 'Formula: F = (C * 9/5) + 32.',
    starterCode: `void main() {
  double celsius = 25;
  // Calculate and print fahrenheit
}
`,
    solutionCode: `void main() {
  double celsius = 25;
  double fahrenheit = (celsius * 9 / 5) + 32;

  print(fahrenheit);
}`,
    expectedOutput: '77.0',
    explanation: 'Converts 25°C to 77.0°F with floating-point arithmetic.',
  },
  {
    id: 'dart_code_10',
    number: 10,
    category: 'Math & Formulas',
    level: 'Basics & Conditionals',
    title: 'Calculate Simple Interest',
    description: 'Calculate interest using principal, rate, and time.',
    hint: 'Formula: SI = (P * R * T) / 100.',
    starterCode: `void main() {
  double p = 1000, r = 5, t = 2;
  // Calculate and print simple interest
}
`,
    solutionCode: `void main() {
  double p = 1000, r = 5, t = 2;
  double interest = (p * r * t) / 100;

  print(interest);
}`,
    expectedOutput: '100.0',
    explanation: 'Formula computes ₹100.0 on principal 1000 at 5% rate for 2 years.',
  },
  {
    id: 'dart_code_11',
    number: 11,
    category: 'Loops',
    level: 'Basics & Conditionals',
    title: 'Print a Multiplication Table',
    description: 'Print the multiplication table of a number from 1 to 10.',
    hint: 'Use a for loop.',
    starterCode: `void main() {
  int n = 5;
  // Print multiplication table for 5 from 1 to 10
}
`,
    solutionCode: `void main() {
  int n = 5;

  for (int i = 1; i <= 10; i++) {
    print("\$n x \$i = \${n * i}");
  }
}`,
    expectedOutput: `5 x 1 = 5
5 x 2 = 10
5 x 3 = 15
5 x 4 = 20
5 x 5 = 25
5 x 6 = 30
5 x 7 = 35
5 x 8 = 40
5 x 9 = 45
5 x 10 = 50`,
    explanation: 'Standard for loop iterates indices 1 through 10, interpolating the product.',
  },
  {
    id: 'dart_code_12',
    number: 12,
    category: 'Loops',
    level: 'Basics & Conditionals',
    title: 'Sum of Natural Numbers',
    description: 'Find the sum of numbers from 1 to n.',
    hint: 'Add each number inside a loop.',
    starterCode: `void main() {
  int n = 10;
  int sum = 0;
  // Accumulate sum from 1 to n and print sum
}
`,
    solutionCode: `void main() {
  int n = 10;
  int sum = 0;

  for (int i = 1; i <= n; i++) {
    sum += i;
  }

  print(sum);
}`,
    expectedOutput: '55',
    explanation: 'Sum of natural numbers 1 through 10 evaluates to 55.',
  },
  {
    id: 'dart_code_13',
    number: 13,
    category: 'Loops',
    level: 'Basics & Conditionals',
    title: 'Find the Factorial of a Number',
    description: 'Calculate the factorial of a non-negative integer.',
    hint: 'Multiply all integers from 1 to n. Remember, 0! = 1.',
    starterCode: `void main() {
  int n = 5;
  int factorial = 1;
  // Multiply integers from 1 to n and print factorial
}
`,
    solutionCode: `void main() {
  int n = 5;
  int factorial = 1;

  for (int i = 1; i <= n; i++) {
    factorial *= i;
  }

  print(factorial);
}`,
    expectedOutput: '120',
    explanation: 'Factorial 5! = 1 * 2 * 3 * 4 * 5 = 120.',
  },
  {
    id: 'dart_code_14',
    number: 14,
    category: 'Conditionals',
    level: 'Basics & Conditionals',
    title: 'Check a Leap Year',
    description: 'Determine whether a year is a leap year.',
    hint: 'A year is a leap year if divisible by 400, or divisible by 4 but not by 100.',
    starterCode: `void main() {
  int year = 2024;
  // Print "Leap year" or "Not a leap year"
}
`,
    solutionCode: `void main() {
  int year = 2024;

  if (year % 400 == 0 ||
      (year % 4 == 0 && year % 100 != 0)) {
    print("Leap year");
  } else {
    print("Not a leap year");
  }
}`,
    expectedOutput: 'Leap year',
    explanation: '2024 is divisible by 4 and not by 100, marking it as a leap year.',
  },
  {
    id: 'dart_code_15',
    number: 15,
    category: 'Switch & Logic',
    level: 'Basics & Conditionals',
    title: 'Create a Simple Calculator',
    description: 'Perform an arithmetic operation based on a chosen operator.',
    hint: 'Use a switch statement.',
    starterCode: `void main() {
  double a = 10, b = 5;
  String op = "+";
  // Evaluate arithmetic operation using switch and print result
}
`,
    solutionCode: `void main() {
  double a = 10, b = 5;
  String op = "+";

  switch (op) {
    case "+":
      print(a + b);
      break;
    case "-":
      print(a - b);
      break;
    case "*":
      print(a * b);
      break;
    case "/":
      print(b != 0 ? a / b : "Cannot divide by zero");
      break;
    default:
      print("Invalid operator");
  }
}`,
    expectedOutput: '15.0',
    explanation: 'Switch statement on op selects the addition case (10 + 5 = 15.0).',
  },

  // ==========================================
  // LEVEL 2: NUMBER LOGIC & PATTERNS (16–25)
  // ==========================================
  {
    id: 'dart_code_16',
    number: 16,
    category: 'Number Algorithms',
    level: 'Numbers & Patterns',
    title: 'Reverse a Number',
    description: 'Reverse the digits of an integer. Example: 1234 becomes 4321.',
    hint: 'Use % 10 to get the last digit and ~/ 10 to remove it.',
    starterCode: `void main() {
  int n = 1234;
  int reversed = 0;
  // Reverse the digits and print reversed
}
`,
    solutionCode: `void main() {
  int n = 1234;
  int reversed = 0;

  while (n > 0) {
    reversed = reversed * 10 + n % 10;
    n ~/= 10;
  }

  print(reversed);
}`,
    expectedOutput: '4321',
    explanation: 'Dart uses ~/ for truncating integer division, correctly reversing 1234 to 4321.',
  },
  {
    id: 'dart_code_17',
    number: 17,
    category: 'Number Algorithms',
    level: 'Numbers & Patterns',
    title: 'Count the Digits',
    description: 'Count the number of digits in an integer.',
    hint: 'Repeatedly divide by 10. Handle zero separately.',
    starterCode: `void main() {
  int n = 12345;
  int count = 0;
  // Count digits using while loop with ~/ 10
}
`,
    solutionCode: `void main() {
  int n = 12345;
  int count = 0;

  if (n == 0) count = 1;

  while (n != 0) {
    count++;
    n ~/= 10;
  }

  print(count);
}`,
    expectedOutput: '5',
    explanation: '12345 has 5 digits, accumulated through repeated integer division.',
  },
  {
    id: 'dart_code_18',
    number: 18,
    category: 'Number Algorithms',
    level: 'Numbers & Patterns',
    title: 'Sum of Digits',
    description: 'Calculate the sum of all digits. Example: 123 gives 6.',
    hint: 'Extract each digit using % 10.',
    starterCode: `void main() {
  int n = 123;
  int sum = 0;
  // Sum digits using % 10 and ~/= 10
}
`,
    solutionCode: `void main() {
  int n = 123;
  int sum = 0;

  while (n > 0) {
    sum += n % 10;
    n ~/= 10;
  }

  print(sum);
}`,
    expectedOutput: '6',
    explanation: '1 + 2 + 3 = 6.',
  },
  {
    id: 'dart_code_19',
    number: 19,
    category: 'Number Algorithms',
    level: 'Numbers & Patterns',
    title: 'Check a Palindrome Number',
    description: 'Check whether a number reads the same forward and backward.',
    hint: 'Reverse the number and compare it with the original.',
    starterCode: `void main() {
  int n = 121;
  // Check if n is a palindrome and print "Palindrome" or "Not palindrome"
}
`,
    solutionCode: `void main() {
  int n = 121;
  int original = n;
  int reversed = 0;

  while (n > 0) {
    reversed = reversed * 10 + n % 10;
    n ~/= 10;
  }

  print(original == reversed ? "Palindrome" : "Not palindrome");
}`,
    expectedOutput: 'Palindrome',
    explanation: 'Reversed 121 equals original 121, so it is a palindrome.',
  },
  {
    id: 'dart_code_20',
    number: 20,
    category: 'Number Algorithms',
    level: 'Numbers & Patterns',
    title: 'Check an Armstrong Number',
    description: 'Check whether a number equals the sum of its digits, each raised to the power of the number of digits. Example: 153 = 1³ + 5³ + 3³.',
    hint: 'Count the digits and use math.pow().',
    starterCode: `import 'dart:math';

void main() {
  int n = 153;
  // Check if n is Armstrong and print "Armstrong" or "Not Armstrong"
}
`,
    solutionCode: `import 'dart:math';

void main() {
  int n = 153;
  int original = n;
  int digits = n.toString().length;
  int sum = 0;

  while (n > 0) {
    int digit = n % 10;
    sum += pow(digit, digits).toInt();
    n ~/= 10;
  }

  print(original == sum ? "Armstrong" : "Not Armstrong");
}`,
    expectedOutput: 'Armstrong',
    explanation: '1³ + 5³ + 3³ = 1 + 125 + 27 = 153 equals the original number.',
  },
  {
    id: 'dart_code_21',
    number: 21,
    category: 'Primes & Divisors',
    level: 'Numbers & Patterns',
    title: 'Check a Prime Number',
    description: 'Determine whether a number has exactly two positive divisors.',
    hint: 'Check divisors from 2 through the square root of the number.',
    starterCode: `void main() {
  int n = 17;
  // Check if n is prime and print "Prime" or "Not prime"
}
`,
    solutionCode: `void main() {
  int n = 17;
  bool isPrime = n >= 2;

  for (int i = 2; i * i <= n; i++) {
    if (n % i == 0) {
      isPrime = false;
      break;
    }
  }

  print(isPrime ? "Prime" : "Not prime");
}`,
    expectedOutput: 'Prime',
    explanation: '17 is divisible only by 1 and itself, confirming it is prime.',
  },
  {
    id: 'dart_code_22',
    number: 22,
    category: 'Primes & Divisors',
    level: 'Numbers & Patterns',
    title: 'Print Prime Numbers in a Range',
    description: 'Print all prime numbers between 1 and 50.',
    hint: 'Use an outer loop for the range and an inner loop to check divisors.',
    starterCode: `void main() {
  // Loop from 2 to 50 and print prime numbers
}
`,
    solutionCode: `void main() {
  for (int n = 2; n <= 50; n++) {
    bool prime = true;

    for (int i = 2; i * i <= n; i++) {
      if (n % i == 0) {
        prime = false;
        break;
      }
    }

    if (prime) print(n);
  }
}`,
    expectedOutput: `2
3
5
7
11
13
17
19
23
29
31
37
41
43
47`,
    explanation: 'Generates primes between 2 and 50 by checking divisor bounds.',
  },
  {
    id: 'dart_code_23',
    number: 23,
    category: 'Series',
    level: 'Numbers & Patterns',
    title: 'Generate the Fibonacci Series',
    description: 'Print the first 10 Fibonacci numbers, where each new number is the sum of the previous two.',
    hint: 'Start with 0 and 1, then update both values in each iteration.',
    starterCode: `void main() {
  // Print the first 10 Fibonacci numbers
}
`,
    solutionCode: `void main() {
  int a = 0, b = 1;

  for (int i = 0; i < 10; i++) {
    print(a);
    int next = a + b;
    a = b;
    b = next;
  }
}`,
    expectedOutput: `0
1
1
2
3
5
8
13
21
34`,
    explanation: 'Prints the classic Fibonacci series starting with 0 and 1 for 10 terms.',
  },
  {
    id: 'dart_code_24',
    number: 24,
    category: 'Patterns',
    level: 'Numbers & Patterns',
    title: 'Print a Star Triangle',
    description: 'Display a triangle containing five rows of stars.',
    hint: 'Use nested loops.',
    starterCode: `void main() {
  // Print a 5-row star triangle with "* "
}
`,
    solutionCode: `void main() {
  for (int i = 1; i <= 5; i++) {
    String row = "";

    for (int j = 1; j <= i; j++) {
      row += "* ";
    }

    print(row);
  }
}`,
    expectedOutput: `* 
* * 
* * * 
* * * * 
* * * * * `,
    explanation: 'Builds a row string with "* " repeated i times per row.',
  },
  {
    id: 'dart_code_25',
    number: 25,
    category: 'Patterns',
    level: 'Numbers & Patterns',
    title: 'Print a Number Triangle',
    description: 'Print a pattern where each row contains numbers from 1 up to the row number.',
    hint: 'Use an inner loop that prints numbers from 1 to i.',
    starterCode: `void main() {
  // Print 5 rows of number pattern: 1 , 1 2 , 1 2 3 ...
}
`,
    solutionCode: `void main() {
  for (int i = 1; i <= 5; i++) {
    String row = "";

    for (int j = 1; j <= i; j++) {
      row += "\$j ";
    }

    print(row);
  }
}`,
    expectedOutput: `1 
1 2 
1 2 3 
1 2 3 4 
1 2 3 4 5 `,
    explanation: 'Nested loops concatenate space-separated integers 1..i on each line.',
  },

  // ==========================================
  // LEVEL 3: LISTS & COLLECTIONS (26–35)
  // ==========================================
  {
    id: 'dart_code_26',
    number: 26,
    category: 'Lists',
    level: 'Lists & Collections',
    title: 'Find the Largest Element in a List',
    description: 'Find the greatest number in a list without using a built-in maximum function.',
    hint: 'Assume the first element is largest and compare the remaining elements.',
    starterCode: `void main() {
  List<int> numbers = [12, 45, 7, 89, 23];
  // Find and print the largest element
}
`,
    solutionCode: `void main() {
  List<int> numbers = [12, 45, 7, 89, 23];
  int largest = numbers[0];

  for (int n in numbers) {
    if (n > largest) largest = n;
  }

  print(largest);
}`,
    expectedOutput: '89',
    explanation: 'Iterates through the list, tracking and printing the maximum value 89.',
  },
  {
    id: 'dart_code_27',
    number: 27,
    category: 'Lists',
    level: 'Lists & Collections',
    title: 'Find the Smallest Element',
    description: 'Find the smallest number in a list.',
    hint: 'Initialize smallest with the first element.',
    starterCode: `void main() {
  List<int> numbers = [12, 45, 7, 89, 23];
  // Find and print the smallest element
}
`,
    solutionCode: `void main() {
  List<int> numbers = [12, 45, 7, 89, 23];
  int smallest = numbers[0];

  for (int n in numbers) {
    if (n < smallest) smallest = n;
  }

  print(smallest);
}`,
    expectedOutput: '7',
    explanation: 'Scans the list and isolates the minimum value 7.',
  },
  {
    id: 'dart_code_28',
    number: 28,
    category: 'Lists',
    level: 'Lists & Collections',
    title: 'Calculate the Average',
    description: 'Find the average of all numbers in a list.',
    hint: 'Calculate the sum and divide it by the list length.',
    starterCode: `void main() {
  List<int> numbers = [10, 20, 30, 40];
  // Calculate and print the average
}
`,
    solutionCode: `void main() {
  List<int> numbers = [10, 20, 30, 40];
  int sum = 0;

  for (int n in numbers) {
    sum += n;
  }

  print(sum / numbers.length);
}`,
    expectedOutput: '25.0',
    explanation: 'Sum 100 divided by length 4 yields double average 25.0.',
  },
  {
    id: 'dart_code_29',
    number: 29,
    category: 'Lists',
    level: 'Lists & Collections',
    title: 'Find the Second-Largest Distinct Number',
    description: 'Find the second-largest distinct value in a list.',
    hint: 'Remove duplicates, sort the list, and check that at least two distinct values remain.',
    starterCode: `void main() {
  List<int> numbers = [10, 40, 20, 40, 30];
  // Remove duplicates with toSet(), sort, and print second-largest
}
`,
    solutionCode: `void main() {
  List<int> numbers = [10, 40, 20, 40, 30];
  List<int> unique = numbers.toSet().toList();

  unique.sort();

  if (unique.length >= 2) {
    print(unique[unique.length - 2]);
  } else {
    print("No second-largest distinct value");
  }
}`,
    expectedOutput: '30',
    explanation: 'Deduplicated unique list is [10, 20, 30, 40], where second largest is 30.',
  },
  {
    id: 'dart_code_30',
    number: 30,
    category: 'Lists',
    level: 'Lists & Collections',
    title: 'Reverse a List',
    description: 'Reverse the order of elements in a list.',
    hint: 'Use the reversed property.',
    starterCode: `void main() {
  List<int> numbers = [1, 2, 3, 4, 5];
  // Reverse list using .reversed.toList() and print
}
`,
    solutionCode: `void main() {
  List<int> numbers = [1, 2, 3, 4, 5];

  print(numbers.reversed.toList());
}`,
    expectedOutput: '[5, 4, 3, 2, 1]',
    explanation: 'The reversed getter produces an iterable reversed view converted back to a list.',
  },
  {
    id: 'dart_code_31',
    number: 31,
    category: 'Lists & Sorting',
    level: 'Lists & Collections',
    title: 'Sort a List',
    description: 'Arrange numbers in ascending order.',
    hint: 'Use sort().',
    starterCode: `void main() {
  List<int> numbers = [5, 2, 8, 1, 3];
  // Sort numbers in-place and print
}
`,
    solutionCode: `void main() {
  List<int> numbers = [5, 2, 8, 1, 3];

  numbers.sort();

  print(numbers);
}`,
    expectedOutput: '[1, 2, 3, 5, 8]',
    explanation: 'List.sort() sorts the collection in-place in ascending order.',
  },
  {
    id: 'dart_code_32',
    number: 32,
    category: 'Lists & Sets',
    level: 'Lists & Collections',
    title: 'Remove Duplicate Elements',
    description: 'Create a list containing only unique elements.',
    hint: 'Convert the list to a Set.',
    starterCode: `void main() {
  List<int> numbers = [1, 2, 2, 3, 3, 4];
  // Remove duplicates using toSet().toList() and print
}
`,
    solutionCode: `void main() {
  List<int> numbers = [1, 2, 2, 3, 3, 4];

  print(numbers.toSet().toList());
}`,
    expectedOutput: '[1, 2, 3, 4]',
    explanation: 'Converting to a Set eliminates duplicate numbers.',
  },
  {
    id: 'dart_code_33',
    number: 33,
    category: 'Maps',
    level: 'Lists & Collections',
    title: 'Count Element Frequencies',
    description: 'Count how many times each number occurs.',
    hint: 'Use a Map to store each number and its count.',
    starterCode: `void main() {
  List<int> numbers = [1, 2, 2, 3, 1, 2];
  // Count frequency using Map<int, int> and print
}
`,
    solutionCode: `void main() {
  List<int> numbers = [1, 2, 2, 3, 1, 2];
  Map<int, int> frequency = {};

  for (int n in numbers) {
    frequency[n] = (frequency[n] ?? 0) + 1;
  }

  print(frequency);
}`,
    expectedOutput: '{1: 2, 2: 3, 3: 1}',
    explanation: 'Map counts frequencies: 1 appears 2 times, 2 appears 3 times, 3 appears 1 time.',
  },
  {
    id: 'dart_code_34',
    number: 34,
    category: 'Lists',
    level: 'Lists & Collections',
    title: 'Merge Two Lists',
    description: 'Combine two lists into one list.',
    hint: 'Use the spread operator ....',
    starterCode: `void main() {
  List<int> a = [1, 2, 3];
  List<int> b = [4, 5, 6];
  // Merge a and b using spread operator [...a, ...b] and print
}
`,
    solutionCode: `void main() {
  List<int> a = [1, 2, 3];
  List<int> b = [4, 5, 6];

  List<int> merged = [...a, ...b];

  print(merged);
}`,
    expectedOutput: '[1, 2, 3, 4, 5, 6]',
    explanation: 'Dart spread operator (...) inserts elements of both collections into a new list.',
  },
  {
    id: 'dart_code_35',
    number: 35,
    category: 'Lists & Sets',
    level: 'Lists & Collections',
    title: 'Find Common Elements',
    description: 'Find values that occur in both lists.',
    hint: 'Use contains() to check whether the second list includes each value from the first.',
    starterCode: `void main() {
  List<int> a = [1, 2, 3, 4];
  List<int> b = [3, 4, 5, 6];
  // Filter common elements and print
}
`,
    solutionCode: `void main() {
  List<int> a = [1, 2, 3, 4];
  List<int> b = [3, 4, 5, 6];

  List<int> common = a
      .where((n) => b.contains(n))
      .toSet()
      .toList();

  print(common);
}`,
    expectedOutput: '[3, 4]',
    explanation: 'where() filters elements of a that are contained in b: [3, 4].',
  },

  // ==========================================
  // LEVEL 4: STRING CODING QUESTIONS (36–43)
  // ==========================================
  {
    id: 'dart_code_36',
    number: 36,
    category: 'Strings',
    level: 'String Programming',
    title: 'Reverse a String',
    description: 'Reverse a given string. Example: Dart becomes traD.',
    hint: 'Use split(), reversed, and join().',
    starterCode: `void main() {
  String text = "Dart";
  // Reverse text and print
}
`,
    solutionCode: `void main() {
  String text = "Dart";
  String reversed = text.split('').reversed.join();

  print(reversed);
}`,
    expectedOutput: 'traD',
    explanation: 'Splits string into chars, reverses the iterable, and joins back into "traD".',
  },
  {
    id: 'dart_code_37',
    number: 37,
    category: 'Strings',
    level: 'String Programming',
    title: 'Check a String Palindrome',
    description: 'Check whether a word reads the same backward and forward, ignoring letter case.',
    hint: 'Convert the string to lowercase before comparing it with its reverse.',
    starterCode: `void main() {
  String text = "Madam";
  // Check if text is a palindrome ignoring case
}
`,
    solutionCode: `void main() {
  String text = "Madam".toLowerCase();
  String reversed = text.split('').reversed.join();

  print(text == reversed ? "Palindrome" : "Not palindrome");
}`,
    expectedOutput: 'Palindrome',
    explanation: '"madam" matches its reversed string "madam".',
  },
  {
    id: 'dart_code_38',
    number: 38,
    category: 'Strings & Regex',
    level: 'String Programming',
    title: 'Count Vowels and Consonants',
    description: 'Count vowels and consonants in a string. Ignore spaces, digits, and symbols.',
    hint: 'Check each letter against aeiou.',
    starterCode: `void main() {
  String text = "Hello Dart".toLowerCase();
  // Count vowels and consonants and print counts
}
`,
    solutionCode: `void main() {
  String text = "Hello Dart".toLowerCase();
  int vowels = 0, consonants = 0;

  for (int i = 0; i < text.length; i++) {
    String ch = text[i];

    if (RegExp(r'[a-z]').hasMatch(ch)) {
      if ("aeiou".contains(ch)) {
        vowels++;
      } else {
        consonants++;
      }
    }
  }

  print("Vowels: \$vowels");
  print("Consonants: \$consonants");
}`,
    expectedOutput: `Vowels: 3
Consonants: 6`,
    explanation: 'In "hello dart", vowels are e, o, a (3) and consonants are h, l, l, d, r, t (6).',
  },
  {
    id: 'dart_code_39',
    number: 39,
    category: 'Strings',
    level: 'String Programming',
    title: 'Count Words in a Sentence',
    description: 'Count how many words are present in a sentence.',
    hint: 'Trim the sentence and split it using whitespace.',
    starterCode: `void main() {
  String text = "Dart is easy to learn";
  // Split on whitespace and print word count
}
`,
    solutionCode: `void main() {
  String text = "Dart is easy to learn";
  String trimmed = text.trim();

  int count = trimmed.isEmpty
      ? 0
      : trimmed.split(RegExp(r'\\s+')).length;

  print(count);
}`,
    expectedOutput: '5',
    explanation: 'Splitting on regex \\s+ separates 5 words.',
  },
  {
    id: 'dart_code_40',
    number: 40,
    category: 'Strings',
    level: 'String Programming',
    title: 'Convert Uppercase and Lowercase',
    description: 'Display a string in uppercase and lowercase.',
    hint: 'Use toUpperCase() and toLowerCase().',
    starterCode: `void main() {
  String text = "Hello Dart";
  // Print uppercase version on line 1 and lowercase on line 2
}
`,
    solutionCode: `void main() {
  String text = "Hello Dart";

  print(text.toUpperCase());
  print(text.toLowerCase());
}`,
    expectedOutput: `HELLO DART
hello dart`,
    explanation: 'toUpperCase() and toLowerCase() convert character casing.',
  },
  {
    id: 'dart_code_41',
    number: 41,
    category: 'Strings & Frequency',
    level: 'String Programming',
    title: 'Find the First Non-Repeating Character',
    description: 'Find the first character that appears only once in a string.',
    hint: 'Count character frequencies, then scan the string from the beginning.',
    starterCode: `void main() {
  String text = "swiss";
  // Find and print the first non-repeating character
}
`,
    solutionCode: `void main() {
  String text = "swiss";
  Map<String, int> count = {};

  for (int i = 0; i < text.length; i++) {
    String ch = text[i];
    count[ch] = (count[ch] ?? 0) + 1;
  }

  String? result;

  for (int i = 0; i < text.length; i++) {
    if (count[text[i]] == 1) {
      result = text[i];
      break;
    }
  }

  print(result ?? "No unique character");
}`,
    expectedOutput: 'w',
    explanation: 'In "swiss", \'s\' has frequency 3, while \'w\' appears once and is first.',
  },
  {
    id: 'dart_code_42',
    number: 42,
    category: 'Strings & Anagrams',
    level: 'String Programming',
    title: 'Check Whether Two Strings Are Anagrams',
    description: 'Determine whether two strings contain the same letters in a different order. Example: listen and silent.',
    hint: 'Convert both strings into sorted character lists.',
    starterCode: `void main() {
  String a = "listen";
  String b = "silent";
  // Check if a and b are anagrams and print "Anagrams" or "Not anagrams"
}
`,
    solutionCode: `void main() {
  String a = "listen";
  String b = "silent";

  String normalize(String s) {
    var chars = s.toLowerCase().split('')..sort();
    return chars.join();
  }

  print(normalize(a) == normalize(b) ? "Anagrams" : "Not anagrams");
}`,
    expectedOutput: 'Anagrams',
    explanation: 'Both words contain characters e, i, l, n, s, t in identical counts.',
  },
  {
    id: 'dart_code_43',
    number: 43,
    category: 'Strings',
    level: 'String Programming',
    title: 'Find the Longest Word',
    description: 'Find the longest word in a sentence.',
    hint: 'Split the sentence into words and keep track of the longest one.',
    starterCode: `void main() {
  String sentence = "Dart programming is interesting";
  // Find and print the longest word
}
`,
    solutionCode: `void main() {
  String sentence = "Dart programming is interesting";
  List<String> words = sentence.split(' ');
  String longest = "";

  for (String word in words) {
    if (word.length > longest.length) {
      longest = word;
    }
  }

  print(longest);
}`,
    expectedOutput: 'programming',
    explanation: '"programming" (11 chars) is the first maximal-length word.',
  },

  // ==========================================
  // LEVEL 5: FUNCTIONS & OOP (44–50)
  // ==========================================
  {
    id: 'dart_code_44',
    number: 44,
    category: 'Functions',
    level: 'Functions & OOP',
    title: 'Create an Even-or-Odd Function',
    description: 'Create a reusable function that accepts a number and returns whether it is even or odd.',
    hint: 'Use a function parameter and return a String.',
    starterCode: `// Define String checkNumber(int n)
void main() {
  // Call checkNumber with 12 and print result
}
`,
    solutionCode: `String checkNumber(int n) {
  return n % 2 == 0 ? "Even" : "Odd";
}

void main() {
  print(checkNumber(12));
}`,
    expectedOutput: 'Even',
    explanation: 'Reusable typed function returns "Even" for 12.',
  },
  {
    id: 'dart_code_45',
    number: 45,
    category: 'Math Functions',
    level: 'Functions & OOP',
    title: 'Find the GCD of Two Numbers',
    description: 'Find the greatest common divisor (GCD) of two integers.',
    hint: 'Use the Euclidean algorithm.',
    starterCode: `// Define int gcd(int a, int b)
void main() {
  // Call gcd with 24, 18 and print result
}
`,
    solutionCode: `int gcd(int a, int b) {
  while (b != 0) {
    int temp = b;
    b = a % b;
    a = temp;
  }
  return a.abs();
}

void main() {
  print(gcd(24, 18));
}`,
    expectedOutput: '6',
    explanation: 'Euclidean algorithm determines GCD(24, 18) = 6.',
  },
  {
    id: 'dart_code_46',
    number: 46,
    category: 'Math Functions',
    level: 'Functions & OOP',
    title: 'Find the LCM of Two Numbers',
    description: 'Find the least common multiple of two nonzero integers.',
    hint: 'Use LCM(a, b) = |a * b| / GCD(a, b).',
    starterCode: `// Define gcd and int lcm(int a, int b)
void main() {
  // Call lcm with 12, 18 and print result
}
`,
    solutionCode: `int gcd(int a, int b) {
  while (b != 0) {
    int temp = b;
    b = a % b;
    a = temp;
  }
  return a.abs();
}

int lcm(int a, int b) {
  if (a == 0 || b == 0) return 0;
  return (a ~/ gcd(a, b) * b).abs();
}

void main() {
  print(lcm(12, 18));
}`,
    expectedOutput: '36',
    explanation: 'LCM(12, 18) = (12 / 6) * 18 = 36.',
  },
  {
    id: 'dart_code_47',
    number: 47,
    category: 'Null Safety',
    level: 'Functions & OOP',
    title: 'Understand Null Safety with Optionals',
    description: 'Create a nullable variable and provide a default value when it is null.',
    hint: 'Dart uses ? for nullable types and ?? for fallback values.',
    starterCode: `void main() {
  // Declare nullable String? name, print with ?? fallback "Guest", then assign "Kavya" and print
}
`,
    solutionCode: `void main() {
  String? name;

  print(name ?? "Guest");

  name = "Kavya";
  print(name ?? "Guest");
}`,
    expectedOutput: `Guest
Kavya`,
    explanation: 'The null-aware coalescing operator ?? returns "Guest" when name is null, then "Kavya".',
  },
  {
    id: 'dart_code_48',
    number: 48,
    category: 'Classes & OOP',
    level: 'Functions & OOP',
    title: 'Create a Student Class',
    description: "Create a Student class with a name and marks. Display the student's details.",
    hint: 'Use a constructor and instance method.',
    starterCode: `// Define class Student with this.name, this.marks and void display()
void main() {
  // Instantiate Student("Anu", 90) and call display()
}
`,
    solutionCode: `class Student {
  String name;
  int marks;

  Student(this.name, this.marks);

  void display() {
    print("Name: \$name");
    print("Marks: \$marks");
  }
}

void main() {
  Student student = Student("Anu", 90);
  student.display();
}`,
    expectedOutput: `Name: Anu
Marks: 90`,
    explanation: "Dart's initializing formal syntax (this.name, this.marks) sets properties concisely.",
  },
  {
    id: 'dart_code_49',
    number: 49,
    category: 'Classes & Encapsulation',
    level: 'Functions & OOP',
    title: 'Create a Bank Account Class',
    description: 'Create a bank account with deposit, withdrawal, and balance-display methods.',
    hint: 'Keep the balance private and prevent withdrawals beyond the available balance.',
    starterCode: `// Define class BankAccount with _balance, deposit, withdraw, and showBalance
void main() {
  // Instantiate, deposit 1000, withdraw 250, and call showBalance
}
`,
    solutionCode: `class BankAccount {
  double _balance = 0;

  void deposit(double amount) {
    if (amount > 0) _balance += amount;
  }

  void withdraw(double amount) {
    if (amount > 0 && amount <= _balance) {
      _balance -= amount;
    } else {
      print("Invalid withdrawal");
    }
  }

  void showBalance() {
    print("Balance: \$_balance");
  }
}

void main() {
  var account = BankAccount();
  account.deposit(1000);
  account.withdraw(250);
  account.showBalance();
}`,
    expectedOutput: 'Balance: 750.0',
    explanation: 'Prefixing an identifier with underscore (_balance) designates library-private visibility.',
  },
  {
    id: 'dart_code_50',
    number: 50,
    category: 'Inheritance & OOP',
    level: 'Functions & OOP',
    title: 'Implement Inheritance',
    description: "Create a parent class Animal and a child class Dog. The dog should inherit the parent's behavior and add its own behavior.",
    hint: 'Use the extends keyword.',
    starterCode: `// Define Animal with eat() and Dog extends Animal with bark()
void main() {
  // Instantiate Dog and call eat() and bark()
}
`,
    solutionCode: `class Animal {
  void eat() {
    print("Animal is eating");
  }
}

class Dog extends Animal {
  void bark() {
    print("Dog is barking");
  }
}

void main() {
  Dog dog = Dog();
  dog.eat();
  dog.bark();
}`,
    expectedOutput: `Animal is eating
Dog is barking`,
    explanation: 'Class Dog extends Animal, inheriting eat() and introducing bark().',
  },

  // ==========================================
  // LEVEL 6: ADVANCED DART (51–56)
  // ==========================================
  {
    id: 'dart_code_51',
    number: 51,
    category: 'Functional Programming',
    level: 'Advanced Dart',
    title: 'Use Higher-Order Functions',
    description: 'Given a list of numbers, create a new list containing the squares of even numbers only.',
    hint: 'Use where() to filter and map() to transform.',
    starterCode: `void main() {
  List<int> numbers = [1, 2, 3, 4, 5, 6];
  // Filter even numbers with where(), square with map(), and print
}
`,
    solutionCode: `void main() {
  List<int> numbers = [1, 2, 3, 4, 5, 6];

  List<int> result = numbers
      .where((n) => n % 2 == 0)
      .map((n) => n * n)
      .toList();

  print(result);
}`,
    expectedOutput: '[4, 16, 36]',
    explanation: 'Pipelining where and map transforms [1, 2, 3, 4, 5, 6] -> [2, 4, 6] -> [4, 16, 36].',
  },
  {
    id: 'dart_code_52',
    number: 52,
    category: 'Algorithms',
    level: 'Advanced Dart',
    title: 'Implement Binary Search',
    description: 'Search for a target number in a sorted list and return its index, or -1 if it is not found.',
    hint: 'Compare the target with the middle element and reduce the search range.',
    starterCode: `// Define int binarySearch(List<int> list, int target)
void main() {
  // Search for 40 in [10, 20, 30, 40, 50] and print index
}
`,
    solutionCode: `int binarySearch(List<int> list, int target) {
  int low = 0;
  int high = list.length - 1;

  while (low <= high) {
    int mid = low + (high - low) ~/ 2;

    if (list[mid] == target) return mid;

    if (list[mid] < target) {
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }

  return -1;
}

void main() {
  print(binarySearch([10, 20, 30, 40, 50], 40));
}`,
    expectedOutput: '3',
    explanation: 'Binary search finds target 40 at index 3 in O(log n) comparisons.',
  },
  {
    id: 'dart_code_53',
    number: 53,
    category: 'Sorting Algorithms',
    level: 'Advanced Dart',
    title: 'Implement Bubble Sort',
    description: 'Sort a list in ascending order without using the built-in sort() method.',
    hint: 'Compare adjacent elements and swap them if they are in the wrong order.',
    starterCode: `void main() {
  List<int> numbers = [5, 3, 8, 1, 2];
  // Sort numbers using bubble sort and print
}
`,
    solutionCode: `void main() {
  List<int> numbers = [5, 3, 8, 1, 2];

  for (int i = 0; i < numbers.length - 1; i++) {
    for (int j = 0; j < numbers.length - i - 1; j++) {
      if (numbers[j] > numbers[j + 1]) {
        int temp = numbers[j];
        numbers[j] = numbers[j + 1];
        numbers[j + 1] = temp;
      }
    }
  }

  print(numbers);
}`,
    expectedOutput: '[1, 2, 3, 5, 8]',
    explanation: 'Compares adjacent items and swaps them in O(n²) time.',
  },
  {
    id: 'dart_code_54',
    number: 54,
    category: 'Hashing & Algorithms',
    level: 'Advanced Dart',
    title: 'Solve the Two Sum Problem',
    description: 'Find the indices of two different elements whose sum equals a target value.',
    hint: 'Store previously seen numbers and their indices in a map.',
    starterCode: `// Define List<int> twoSum(List<int> nums, int target)
void main() {
  // Find indices summing to 9 in [2, 7, 11, 15] and print
}
`,
    solutionCode: `List<int> twoSum(List<int> nums, int target) {
  Map<int, int> seen = {};

  for (int i = 0; i < nums.length; i++) {
    int needed = target - nums[i];

    if (seen.containsKey(needed)) {
      return [seen[needed]!, i];
    }

    seen[nums[i]] = i;
  }

  return [];
}

void main() {
  print(twoSum([2, 7, 11, 15], 9));
}`,
    expectedOutput: '[0, 1]',
    explanation: 'Map lookup retrieves complement index in linear O(n) time, yielding [0, 1].',
  },
  {
    id: 'dart_code_55',
    number: 55,
    category: 'Data Structures',
    level: 'Advanced Dart',
    title: 'Implement a Stack',
    description: 'Create a stack that supports push, pop, and peek. A stack follows LIFO: last in, first out.',
    hint: 'Use a Dart List and its add() and removeLast() methods.',
    starterCode: `// Define class Stack with push, pop, and peek
void main() {
  // Push 10, 20 and print peek() followed by pop() calls
}
`,
    solutionCode: `class Stack {
  final List<int> _items = [];

  void push(int value) => _items.add(value);

  int? pop() {
    return _items.isEmpty ? null : _items.removeLast();
  }

  int? peek() {
    return _items.isEmpty ? null : _items.last;
  }
}

void main() {
  var stack = Stack();

  stack.push(10);
  stack.push(20);

  print(stack.peek());
  print(stack.pop());
  print(stack.pop());
  print(stack.pop());
}`,
    expectedOutput: `20
20
10
null`,
    explanation: 'LIFO stack semantics return the last pushed element first, then null when empty.',
  },
  {
    id: 'dart_code_56',
    number: 56,
    category: 'Error Handling',
    level: 'Advanced Dart',
    title: 'Handle Exceptions',
    description: 'Divide two numbers and handle errors such as division by zero.',
    hint: 'Use try, catch, and finally.',
    starterCode: `void main() {
  // Divide 10 by 0 inside try-catch-finally block and print errors
}
`,
    solutionCode: `void main() {
  try {
    int a = 10;
    int b = 0;

    if (b == 0) {
      throw ArgumentError("Cannot divide by zero");
    }

    print(a / b);
  } catch (e) {
    print("Error: \$e");
  } finally {
    print("Operation completed");
  }
}`,
    expectedOutput: `Error: Invalid argument(s): Cannot divide by zero
Operation completed`,
    explanation: 'The catch block intercepts the ArgumentError, and finally runs unconditionally.',
  },

  // ==========================================
  // LEVEL 7: MINI PROJECTS (57–60)
  // ==========================================
  {
    id: 'dart_code_57',
    number: 57,
    category: 'Mini Projects',
    level: 'Mini Projects',
    title: 'To-Do List Application',
    description: 'Build a console application that allows users to add tasks, view tasks, and mark them as completed.',
    hint: 'Use a List<String> and a loop to display and complete tasks.',
    starterCode: `// Implement tasks list, addTask, completeTask, and showTasks
void main() {
  // Demonstrate task management
}
`,
    solutionCode: `void main() {
  List<Map<String, dynamic>> tasks = [];

  void addTask(String title) {
    tasks.add({"title": title, "completed": false});
  }

  void completeTask(int index) {
    if (index >= 0 && index < tasks.length) {
      tasks[index]["completed"] = true;
    }
  }

  void showTasks() {
    for (int i = 0; i < tasks.length; i++) {
      String status = tasks[i]["completed"] ? "Done" : "Pending";
      print("\${i + 1}. \${tasks[i]['title']} - \$status");
    }
  }

  addTask("Learn Dart");
  addTask("Practise coding");
  completeTask(0);
  showTasks();
}`,
    expectedOutput: `1. Learn Dart - Done
2. Practise coding - Pending`,
    explanation: 'Map-backed items store task titles and dynamic completion flags.',
  },
  {
    id: 'dart_code_58',
    number: 58,
    category: 'Mini Projects',
    level: 'Mini Projects',
    title: 'Expense Tracker',
    description: 'Create a program that records expenses, displays each expense, and calculates the total amount spent.',
    hint: 'Use a map for expense descriptions and amounts.',
    starterCode: `void main() {
  // Define expenses map, iterate categories, and print total expenses
}
`,
    solutionCode: `void main() {
  Map<String, double> expenses = {
    "Food": 150,
    "Travel": 100,
    "Books": 250,
  };

  double total = 0;

  expenses.forEach((category, amount) {
    print("\$category: ₹\$amount");
    total += amount;
  });

  print("Total expenses: ₹\$total");
}`,
    expectedOutput: `Food: ₹150.0
Travel: ₹100.0
Books: ₹250.0
Total expenses: ₹500.0`,
    explanation: 'forEach traverses key-value entries, accumulating the double total ₹500.0.',
  },
  {
    id: 'dart_code_59',
    number: 59,
    category: 'Mini Projects',
    level: 'Mini Projects',
    title: 'Contact Book',
    description: 'Build a contact book that stores names and phone numbers and allows searching by name.',
    hint: 'Use Map<String, String>.',
    starterCode: `void main() {
  // Define contacts map, search for "Anu", and print contact details
}
`,
    solutionCode: `void main() {
  Map<String, String> contacts = {
    "Anu": "9876543210",
    "Ravi": "9123456780",
  };

  String searchName = "Anu";

  if (contacts.containsKey(searchName)) {
    print("\$searchName: \${contacts[searchName]}");
  } else {
    print("Contact not found");
  }
}`,
    expectedOutput: 'Anu: 9876543210',
    explanation: 'containsKey enables instant O(1) contact lookup by name.',
  },
  {
    id: 'dart_code_60',
    number: 60,
    category: 'Mini Projects',
    level: 'Mini Projects',
    title: 'Student Marks Management System',
    description: 'Store students\' marks, calculate their average, and display whether each student passed or failed. In this example, 40 is the minimum passing mark.',
    hint: 'Use a map to store names and marks, and calculate the average using the total marks.',
    starterCode: `void main() {
  // Define students map, print status, and calculate class average
}
`,
    solutionCode: `void main() {
  Map<String, int> students = {
    "Anu": 85,
    "Ravi": 35,
    "Kiran": 72,
  };

  int total = 0;

  students.forEach((name, marks) {
    String result = marks >= 40 ? "Pass" : "Fail";

    print("\$name: \$marks - \$result");
    total += marks;
  });

  double average = total / students.length;
  print("Class average: \${average.toStringAsFixed(2)}");
}`,
    expectedOutput: `Anu: 85 - Pass
Ravi: 35 - Fail
Kiran: 72 - Pass
Class average: 64.00`,
    explanation: 'Evaluates each student mark against threshold 40 and formats average with toStringAsFixed(2).',
  },
];
