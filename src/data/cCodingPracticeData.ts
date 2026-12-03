// C Coding Practice Questions (Hands-on Challenges with Hints & Solutions)

export interface CCodingQuestion {
  id: string;
  number: number;
  category: string;
  level?: string;
  title: string;
  description: string;
  hint: string;
  starterCode: string;
  solutionCode: string;
  expectedOutput?: string;
  explanation?: string;
}

export const C_CODING_PRACTICE_QUESTIONS: CCodingQuestion[] = [
  {
    id: 'c_code_1',
    number: 1,
    category: 'C Basics',
    level: 'Beginner',
    title: 'Print Hello World',
    description: 'Write a C program that displays Hello World on the screen.',
    hint: 'Use printf() to display text.',
    starterCode: `#include <stdio.h>

int main() {
    // Write your code here
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    printf("Hello World");
    return 0;
}`,
    expectedOutput: 'Hello World',
    explanation: 'The printf() function from stdio.h outputs the formatted string to the console screen.',
  },
  {
    id: 'c_code_2',
    number: 2,
    category: 'C Basics',
    level: 'Beginner',
    title: 'Print Your Name',
    description: 'Write a program to display your name on the screen.',
    hint: 'Pass your name as a string to printf().',
    starterCode: `#include <stdio.h>

int main() {
    // Write your code here
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    printf("My name is Kavya");
    return 0;
}`,
    expectedOutput: 'My name is Kavya',
    explanation: 'printf() can print any string literal surrounded by double quotation marks.',
  },
  {
    id: 'c_code_3',
    number: 3,
    category: 'Variables & Arithmetic',
    level: 'Beginner',
    title: 'Add Two Numbers',
    description: 'Create a program that stores two numbers and prints their sum.',
    hint: 'Use two integer variables and the + operator.',
    starterCode: `#include <stdio.h>

int main() {
    int a = 10, b = 20;
    // Calculate and print the sum
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int a = 10, b = 20;
    int sum = a + b;

    printf("Sum = %d", sum);
    return 0;
}`,
    expectedOutput: 'Sum = 30',
    explanation: 'Variables a and b store the values 10 and 20. The + operator adds them, and %d formats the integer in printf().',
  },
  {
    id: 'c_code_4',
    number: 4,
    category: 'User Input',
    level: 'Beginner',
    title: 'Take Input from the User',
    description: 'Ask the user to enter an integer and display the entered number.',
    hint: 'Use scanf() with %d.',
    starterCode: `#include <stdio.h>

int main() {
    int num;
    // Read and print num using scanf and printf
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int num;

    printf("Enter a number: ");
    scanf("%d", &num);

    printf("Number = %d", num);
    return 0;
}`,
    expectedOutput: 'Enter a number: 42\nNumber = 42',
    explanation: 'scanf("%d", &num) reads a decimal integer from standard input and stores it at the memory address of num (&num).',
  },
  {
    id: 'c_code_5',
    number: 5,
    category: 'User Input & Arithmetic',
    level: 'Beginner',
    title: 'Add Two User-Entered Numbers',
    description: 'Read two integers from the user and display their sum.',
    hint: 'Read both numbers using scanf() and add them.',
    starterCode: `#include <stdio.h>

int main() {
    int a, b;
    // Read two integers and print their sum
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int a, b;

    printf("Enter two numbers: ");
    scanf("%d %d", &a, &b);

    printf("Sum = %d", a + b);
    return 0;
}`,
    expectedOutput: 'Enter two numbers: 15 25\nSum = 40',
    explanation: 'scanf("%d %d", &a, &b) reads two whitespace-separated integers into memory locations a and b.',
  },
  {
    id: 'c_code_6',
    number: 6,
    category: 'Arithmetic Operators',
    level: 'Beginner',
    title: 'Find the Difference Between Two Numbers',
    description: 'Read two numbers and print the result of subtracting the second from the first.',
    hint: 'Use the - operator.',
    starterCode: `#include <stdio.h>

int main() {
    int a, b;
    // Read two numbers and print the difference
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int a, b;

    printf("Enter two numbers: ");
    scanf("%d %d", &a, &b);

    printf("Difference = %d", a - b);
    return 0;
}`,
    expectedOutput: 'Enter two numbers: 50 18\nDifference = 32',
    explanation: 'The subtraction operator (-) calculates the arithmetic difference between the first and second variable.',
  },
  {
    id: 'c_code_7',
    number: 7,
    category: 'Arithmetic Operators',
    level: 'Beginner',
    title: 'Multiply Two Numbers',
    description: 'Read two integers and display their product.',
    hint: 'Use the * operator.',
    starterCode: `#include <stdio.h>

int main() {
    int a, b;
    // Read two numbers and print their product
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int a, b;

    printf("Enter two numbers: ");
    scanf("%d %d", &a, &b);

    printf("Product = %d", a * b);
    return 0;
}`,
    expectedOutput: 'Enter two numbers: 6 7\nProduct = 42',
    explanation: 'The asterisk (*) operator multiplies the two integers.',
  },
  {
    id: 'c_code_8',
    number: 8,
    category: 'Arithmetic Operators',
    level: 'Beginner',
    title: 'Divide Two Numbers',
    description: 'Read two integers and display the quotient of dividing the first by the second.',
    hint: 'Use the / operator.',
    starterCode: `#include <stdio.h>

int main() {
    int a, b;
    // Read two numbers and print their quotient
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int a, b;

    printf("Enter two numbers: ");
    scanf("%d %d", &a, &b);

    printf("Quotient = %d", a / b);
    return 0;
}`,
    expectedOutput: 'Enter two numbers: 20 4\nQuotient = 5',
    explanation: 'The forward slash (/) operator performs integer division when both operands are integers.',
  },
  {
    id: 'c_code_9',
    number: 9,
    category: 'Arithmetic Operators',
    level: 'Beginner',
    title: 'Find the Remainder of Two Numbers',
    description: 'Find the remainder when one integer is divided by another.',
    hint: 'Use the modulus operator %.',
    starterCode: `#include <stdio.h>

int main() {
    int a, b;
    // Calculate and print the remainder
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int a, b;

    printf("Enter two numbers: ");
    scanf("%d %d", &a, &b);

    printf("Remainder = %d", a % b);
    return 0;
}`,
    expectedOutput: 'Enter two numbers: 29 5\nRemainder = 4',
    explanation: 'The modulus operator (%) returns the remainder after integer division.',
  },
  {
    id: 'c_code_10',
    number: 10,
    category: 'Formulas & Float',
    level: 'Beginner',
    title: 'Calculate the Area of a Rectangle',
    description: 'Write a C program to calculate the area of a rectangle given length and width.',
    hint: 'Multiply length and width (area = length * width).',
    starterCode: `#include <stdio.h>

int main() {
    float length, width, area;
    // Calculate area = length * width
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    float length, width, area;

    printf("Enter length and width: ");
    scanf("%f %f", &length, &width);

    area = length * width;
    printf("Area = %.2f", area);
    return 0;
}`,
    expectedOutput: 'Enter length and width: 12.5 4.0\nArea = 50.00',
    explanation: 'Uses float data types with %f in scanf and %.2f in printf to format numbers to 2 decimal places.',
  },
  {
    id: 'c_code_11',
    number: 11,
    category: 'Formulas & Float',
    level: 'Beginner',
    title: 'Calculate the Area of a Circle',
    description: 'Write a program to calculate the area of a circle given its radius.',
    hint: 'Use the formula 3.14159 * radius * radius.',
    starterCode: `#include <stdio.h>

int main() {
    float radius, area;
    // Calculate circle area
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    float radius, area;

    printf("Enter radius: ");
    scanf("%f", &radius);

    area = 3.14159 * radius * radius;
    printf("Area = %.2f", area);
    return 0;
}`,
    expectedOutput: 'Enter radius: 7\nArea = 153.94',
    explanation: 'Area of circle = PI * r * r. Floating point arithmetic provides high accuracy.',
  },
  {
    id: 'c_code_12',
    number: 12,
    category: 'Formulas & Conversions',
    level: 'Beginner',
    title: 'Convert Celsius to Fahrenheit',
    description: 'Convert a temperature given in Celsius to Fahrenheit.',
    hint: 'Formula: F = (C * 9/5) + 32.',
    starterCode: `#include <stdio.h>

int main() {
    float celsius, fahrenheit;
    // Convert Celsius to Fahrenheit
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    float celsius, fahrenheit;

    printf("Enter temperature in Celsius: ");
    scanf("%f", &celsius);

    fahrenheit = (celsius * 9 / 5) + 32;
    printf("Fahrenheit = %.2f", fahrenheit);
    return 0;
}`,
    expectedOutput: 'Enter temperature in Celsius: 37\nFahrenheit = 98.60',
    explanation: 'The formula F = (C * 9/5) + 32 accurately converts temperature scales.',
  },
  {
    id: 'c_code_13',
    number: 13,
    category: 'Variables & Swapping',
    level: 'Beginner',
    title: 'Swap Two Numbers Using a Third Variable',
    description: 'Exchange the values of two variables using a temporary variable.',
    hint: 'Store the value of a in temp, then assign b to a, and temp to b.',
    starterCode: `#include <stdio.h>

int main() {
    int a = 5, b = 10, temp;
    // Swap a and b using temp
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int a = 5, b = 10, temp;

    temp = a;
    a = b;
    b = temp;

    printf("a = %d, b = %d", a, b);
    return 0;
}`,
    expectedOutput: 'a = 10, b = 5',
    explanation: 'A 3-step swap: 1) Save a into temp, 2) Copy b into a, 3) Copy temp into b.',
  },
  {
    id: 'c_code_14',
    number: 14,
    category: 'Variables & Swapping',
    level: 'Intermediate',
    title: 'Swap Two Numbers Without a Third Variable',
    description: 'Swap the values of two variables without using any temporary variable.',
    hint: 'Use arithmetic addition and subtraction (a = a + b; b = a - b; a = a - b;).',
    starterCode: `#include <stdio.h>

int main() {
    int a = 15, b = 25;
    // Swap a and b without extra variable
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int a = 15, b = 25;

    a = a + b;
    b = a - b;
    a = a - b;

    printf("a = %d, b = %d", a, b);
    return 0;
}`,
    expectedOutput: 'a = 25, b = 15',
    explanation: 'By adding both values into a, we can reconstruct the original value of a in b, and original b in a without extra memory.',
  },
  {
    id: 'c_code_15',
    number: 15,
    category: 'Conditionals (if-else)',
    level: 'Beginner',
    title: 'Check Even or Odd Number',
    description: 'Check whether an entered integer is even or odd.',
    hint: 'Use the modulus operator % 2. If num % 2 == 0, it is even.',
    starterCode: `#include <stdio.h>

int main() {
    int num;
    // Read num and check even or odd
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int num;

    printf("Enter an integer: ");
    scanf("%d", &num);

    if (num % 2 == 0) {
        printf("%d is Even", num);
    } else {
        printf("%d is Odd", num);
    }
    return 0;
}`,
    expectedOutput: 'Enter an integer: 14\n14 is Even',
    explanation: 'An even number leaves remainder 0 when divided by 2; odd numbers leave a remainder of 1 or -1.',
  },
  {
    id: 'c_code_16',
    number: 16,
    category: 'Conditionals (if-else)',
    level: 'Beginner',
    title: 'Check Positive, Negative, or Zero',
    description: 'Determine whether an entered number is positive, negative, or zero.',
    hint: 'Use if-else if-else statements comparing with 0.',
    starterCode: `#include <stdio.h>

int main() {
    int num;
    // Check positive, negative, or zero
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int num;

    printf("Enter a number: ");
    scanf("%d", &num);

    if (num > 0) {
        printf("Positive");
    } else if (num < 0) {
        printf("Negative");
    } else {
        printf("Zero");
    }
    return 0;
}`,
    expectedOutput: 'Enter a number: -9\nNegative',
    explanation: 'A 3-way conditional branch checking if the value is greater than 0, less than 0, or equal to 0.',
  },
  {
    id: 'c_code_17',
    number: 17,
    category: 'Conditionals (if-else)',
    level: 'Beginner',
    title: 'Find the Largest of Two Numbers',
    description: 'Read two numbers and print the larger one.',
    hint: 'Use if (a > b).',
    starterCode: `#include <stdio.h>

int main() {
    int a, b;
    // Find largest of two numbers
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int a, b;

    printf("Enter two numbers: ");
    scanf("%d %d", &a, &b);

    if (a > b) {
        printf("Largest = %d", a);
    } else {
        printf("Largest = %d", b);
    }
    return 0;
}`,
    expectedOutput: 'Enter two numbers: 45 78\nLargest = 78',
    explanation: 'Compares a and b directly with relational operator >.',
  },
  {
    id: 'c_code_18',
    number: 18,
    category: 'Conditionals (if-else)',
    level: 'Intermediate',
    title: 'Find the Largest of Three Numbers',
    description: 'Read three integers and display the largest among them.',
    hint: 'Use nested if or logical AND (&&) conditions.',
    starterCode: `#include <stdio.h>

int main() {
    int a, b, c;
    // Find largest among three numbers
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int a, b, c;

    printf("Enter three numbers: ");
    scanf("%d %d %d", &a, &b, &c);

    if (a >= b && a >= c) {
        printf("Largest = %d", a);
    } else if (b >= a && b >= c) {
        printf("Largest = %d", b);
    } else {
        printf("Largest = %d", c);
    }
    return 0;
}`,
    expectedOutput: 'Enter three numbers: 14 92 63\nLargest = 92',
    explanation: 'Uses compound logical conditions (&&) to verify whether one operand is greater than or equal to both peers.',
  },
  {
    id: 'c_code_19',
    number: 19,
    category: 'Conditionals & Logic',
    level: 'Intermediate',
    title: 'Check Leap Year',
    description: 'Determine whether a given year is a leap year.',
    hint: 'A year is leap if (year % 400 == 0) || (year % 4 == 0 && year % 100 != 0).',
    starterCode: `#include <stdio.h>

int main() {
    int year;
    // Check if year is a leap year
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int year;

    printf("Enter year: ");
    scanf("%d", &year);

    if ((year % 400 == 0) || (year % 4 == 0 && year % 100 != 0)) {
        printf("%d is a Leap Year", year);
    } else {
        printf("%d is not a Leap Year", year);
    }
    return 0;
}`,
    expectedOutput: 'Enter year: 2024\n2024 is a Leap Year',
    explanation: 'Leap years occur every 4 years except century years unless divisible by 400.',
  },
  {
    id: 'c_code_20',
    number: 20,
    category: 'Conditionals & Logic',
    level: 'Beginner',
    title: 'Check Voting Eligibility',
    description: 'Check if a person is eligible to vote based on age (18 or older).',
    hint: 'Check if age >= 18.',
    starterCode: `#include <stdio.h>

int main() {
    int age;
    // Check voting eligibility
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int age;

    printf("Enter your age: ");
    scanf("%d", &age);

    if (age >= 18) {
        printf("Eligible to vote");
    } else {
        printf("Not eligible to vote");
    }
    return 0;
}`,
    expectedOutput: 'Enter your age: 19\nEligible to vote',
    explanation: 'Simple relational threshold checking age >= 18.',
  },
  {
    id: 'c_code_21',
    number: 21,
    category: 'Loops (while)',
    level: 'Beginner',
    title: 'Print Numbers from 1 to 10 Using a while Loop',
    description: 'Print numbers 1 through 10 on the screen using a while loop.',
    hint: 'Initialize i = 1, loop while i <= 10, and increment i++.',
    starterCode: `#include <stdio.h>

int main() {
    // Print 1 to 10 with a while loop
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int i = 1;

    while (i <= 10) {
        printf("%d ", i);
        i++;
    }
    return 0;
}`,
    expectedOutput: '1 2 3 4 5 6 7 8 9 10 ',
    explanation: 'The while loop tests the condition before each iteration and stops when i becomes 11.',
  },
  {
    id: 'c_code_22',
    number: 22,
    category: 'Loops (for)',
    level: 'Beginner',
    title: 'Print Numbers from 1 to 10 Using a for Loop',
    description: 'Write a C program to print numbers from 1 to 10 using a for loop.',
    hint: 'Use for (int i = 1; i <= 10; i++).',
    starterCode: `#include <stdio.h>

int main() {
    // Print 1 to 10 with a for loop
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    for (int i = 1; i <= 10; i++) {
        printf("%d ", i);
    }
    return 0;
}`,
    expectedOutput: '1 2 3 4 5 6 7 8 9 10 ',
    explanation: 'A concise for loop combines initialization, condition, and increment in one statement.',
  },
  {
    id: 'c_code_23',
    number: 23,
    category: 'Loops (for)',
    level: 'Beginner',
    title: 'Print Numbers in Reverse from 10 to 1',
    description: 'Print numbers from 10 down to 1 in decreasing order.',
    hint: 'Initialize i = 10, condition i >= 1, decrement i--.',
    starterCode: `#include <stdio.h>

int main() {
    // Print 10 down to 1
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    for (int i = 10; i >= 1; i--) {
        printf("%d ", i);
    }
    return 0;
}`,
    expectedOutput: '10 9 8 7 6 5 4 3 2 1 ',
    explanation: 'Decrements the loop variable with i-- after each iteration until i drops below 1.',
  },
  {
    id: 'c_code_24',
    number: 24,
    category: 'Loops & Accumulation',
    level: 'Beginner',
    title: 'Calculate Sum of First N Natural Numbers',
    description: 'Read an integer N and calculate the sum from 1 to N.',
    hint: 'Use a loop to add i to sum, or formula n * (n + 1) / 2.',
    starterCode: `#include <stdio.h>

int main() {
    int n, sum = 0;
    // Calculate sum of 1 to N
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int n, sum = 0;

    printf("Enter N: ");
    scanf("%d", &n);

    for (int i = 1; i <= n; i++) {
        sum += i;
    }

    printf("Sum = %d", sum);
    return 0;
}`,
    expectedOutput: 'Enter N: 10\nSum = 55',
    explanation: 'Accumulator pattern: sum += i repeatedly adds consecutive numbers up to N.',
  },
  {
    id: 'c_code_25',
    number: 25,
    category: 'Loops (for)',
    level: 'Beginner',
    title: 'Print Multiplication Table of a Number',
    description: 'Generate the multiplication table for an entered integer from 1 to 10.',
    hint: 'Loop from 1 to 10 printing num * i.',
    starterCode: `#include <stdio.h>

int main() {
    int num;
    // Print multiplication table for num
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int num;

    printf("Enter number: ");
    scanf("%d", &num);

    for (int i = 1; i <= 10; i++) {
        printf("%d x %d = %d\\n", num, i, num * i);
    }
    return 0;
}`,
    expectedOutput: 'Enter number: 5\n5 x 1 = 5\n5 x 2 = 10\n...\n5 x 10 = 50',
    explanation: 'Iterates through multipliers 1 through 10, computing and printing num * i at each step.',
  },
  {
    id: 'c_code_26',
    number: 26,
    category: 'Loops & Factorials',
    level: 'Intermediate',
    title: 'Calculate Factorial of a Number',
    description: 'Find the factorial of a given positive integer (N!).',
    hint: 'Multiply integers from 1 up to N using a loop.',
    starterCode: `#include <stdio.h>

int main() {
    int n;
    long long fact = 1;
    // Compute factorial
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int n;
    long long fact = 1;

    printf("Enter a number: ");
    scanf("%d", &n);

    for (int i = 1; i <= n; i++) {
        fact *= i;
    }

    printf("Factorial = %lld", fact);
    return 0;
}`,
    expectedOutput: 'Enter a number: 5\nFactorial = 120',
    explanation: 'Multiplies 1 * 2 * ... * N. Uses long long to accommodate larger values.',
  },
  {
    id: 'c_code_27',
    number: 27,
    category: 'Loops & Number Theory',
    level: 'Intermediate',
    title: 'Reverse a Number',
    description: 'Read an integer from user and display its digits in reversed order.',
    hint: 'Extract last digit with % 10, append with rev = rev * 10 + rem, and remove last digit with /= 10.',
    starterCode: `#include <stdio.h>

int main() {
    int num, rev = 0, rem;
    // Reverse the digits of num
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int num, rev = 0, rem;

    printf("Enter an integer: ");
    scanf("%d", &num);

    while (num != 0) {
        rem = num % 10;
        rev = rev * 10 + rem;
        num /= 10;
    }

    printf("Reversed Number = %d", rev);
    return 0;
}`,
    expectedOutput: 'Enter an integer: 12345\nReversed Number = 54321',
    explanation: 'Repeatedly pops the last digit using modulus 10 and pushes it onto rev multiplied by 10.',
  },
  {
    id: 'c_code_28',
    number: 28,
    category: 'Loops & Palindromes',
    level: 'Intermediate',
    title: 'Check Palindrome Number',
    description: 'Check whether a given integer is equal to its reverse.',
    hint: 'Store the original number in a temp variable, reverse the number, and compare with temp.',
    starterCode: `#include <stdio.h>

int main() {
    int num, original, rev = 0, rem;
    // Check if palindrome
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int num, original, rev = 0, rem;

    printf("Enter a number: ");
    scanf("%d", &num);

    original = num;
    while (num != 0) {
        rem = num % 10;
        rev = rev * 10 + rem;
        num /= 10;
    }

    if (original == rev) {
        printf("%d is a Palindrome", original);
    } else {
        printf("%d is not a Palindrome", original);
    }
    return 0;
}`,
    expectedOutput: 'Enter a number: 121\n121 is a Palindrome',
    explanation: 'A palindrome reads the same forward and backwards. Reversing and comparing with the preserved original confirms it.',
  },
  {
    id: 'c_code_29',
    number: 29,
    category: 'Control Flow (switch-case)',
    level: 'Intermediate',
    title: 'Simple Calculator Using switch-case',
    description: 'Create a menu-driven calculator that performs addition, subtraction, multiplication, or division based on an operator character.',
    hint: 'Use switch(operator) with cases \'+\', \'-\', \'*\', \'/\'.',
    starterCode: `#include <stdio.h>

int main() {
    char op;
    double a, b;
    // Implement calculator using switch-case
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    char op;
    double a, b;

    printf("Enter operator (+, -, *, /): ");
    scanf(" %c", &op);
    printf("Enter two operands: ");
    scanf("%lf %lf", &a, &b);

    switch (op) {
        case '+':
            printf("Result = %.2lf", a + b);
            break;
        case '-':
            printf("Result = %.2lf", a - b);
            break;
        case '*':
            printf("Result = %.2lf", a * b);
            break;
        case '/':
            if (b != 0)
                printf("Result = %.2lf", a / b);
            else
                printf("Error: Division by zero");
            break;
        default:
            printf("Invalid operator");
    }
    return 0;
}`,
    expectedOutput: 'Enter operator (+, -, *, /): *\nEnter two operands: 6 7\nResult = 42.00',
    explanation: 'The switch-case statement routes execution depending on the character operator input.',
  },
  {
    id: 'c_code_30',
    number: 30,
    category: 'Loop Control (break & continue)',
    level: 'Intermediate',
    title: 'Demonstrate break and continue in a Loop',
    description: 'Write a C program that loops from 1 to 20, skipping all multiples of 3, and terminates the loop when the number reaches 17.',
    hint: 'Use continue when i % 3 == 0 and break when i == 17.',
    starterCode: `#include <stdio.h>

int main() {
    // Loop 1 to 20, skip multiples of 3, break at 17
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    for (int i = 1; i <= 20; i++) {
        if (i == 17) {
            break;
        }
        if (i % 3 == 0) {
            continue;
        }
        printf("%d ", i);
    }
    return 0;
}`,
    expectedOutput: '1 2 4 5 7 8 10 11 13 14 16 ',
    explanation: '- continue skips printing when i is a multiple of 3 (3, 6, 9, 12, 15).\n- break stops the loop when i becomes 17.\n- Therefore, the program prints numbers from 1 to 16, excluding multiples of 3.',
  },
  {
    id: 'c_code_31',
    number: 31,
    category: 'Character I/O',
    level: 'Beginner',
    title: 'Character Input Using getchar() and putchar()',
    description: 'Write a C program that reads one character from the keyboard using getchar() and prints that character using putchar().',
    hint: 'getchar() reads a character, and putchar() displays it.',
    starterCode: `#include <stdio.h>

int main() {
    char ch;
    // Read character using getchar and display using putchar
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    char ch;

    printf("Enter a character: ");
    ch = getchar();

    printf("You entered: ");
    putchar(ch);

    return 0;
}`,
    expectedOutput: 'Enter a character: K\nYou entered: K',
    explanation: 'getchar() reads a single character from the standard input stream (stdin), and putchar() outputs that character directly to stdout.',
  },
  {
    id: 'c_code_32',
    number: 32,
    category: 'Loops & Characters',
    level: 'Beginner',
    title: 'Print ASCII Values of A to Z',
    description: 'Write a program that displays every uppercase English letter from A to Z along with its ASCII value.',
    hint: 'Use a for loop and convert each character to an integer.',
    starterCode: `#include <stdio.h>

int main() {
    // Loop through characters A to Z and print each with its ASCII value
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    char ch;

    for (ch = 'A'; ch <= 'Z'; ch++) {
        printf("%c = %d\n", ch, ch);
    }

    return 0;
}`,
    expectedOutput: 'A = 65\nB = 66\nC = 67\n...\nZ = 90',
    explanation: 'In C, characters are backed by integer ASCII values. In printf(), %c renders the character glyph while %d outputs its integer ASCII code.',
  },
  {
    id: 'c_code_33',
    number: 33,
    category: 'Logical Operators',
    level: 'Beginner',
    title: 'Logical Operators (Range Check)',
    description: 'Read a number and check whether it lies between 10 and 50, including both limits.',
    hint: 'Use the logical AND operator &&.',
    starterCode: `#include <stdio.h>

int main() {
    int n;
    // Read number and check if it lies between 10 and 50
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int n;

    printf("Enter a number: ");
    scanf("%d", &n);

    if (n >= 10 && n <= 50) {
        printf("Number is within the range");
    } else {
        printf("Number is outside the range");
    }

    return 0;
}`,
    expectedOutput: 'Enter a number: 25\nNumber is within the range',
    explanation: 'The logical AND operator (&&) returns true only when both conditions (n >= 10 and n <= 50) are true simultaneously.',
  },
  {
    id: 'c_code_34',
    number: 34,
    category: 'Ternary Operator',
    level: 'Beginner',
    title: 'Largest of Three Numbers Using the Ternary Operator',
    description: 'Read three integers and find the largest using the ternary operator ?:, without using if-else.',
    hint: 'Compare the first two numbers, then compare their larger value with the third.',
    starterCode: `#include <stdio.h>

int main() {
    int a, b, c, largest;
    // Read three numbers and find the largest using ?:
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int a, b, c, largest;

    printf("Enter three numbers: ");
    scanf("%d %d %d", &a, &b, &c);

    largest = (a > b) ? a : b;
    largest = (largest > c) ? largest : c;

    printf("Largest = %d", largest);

    return 0;
}`,
    expectedOutput: 'Enter three numbers: 12 45 30\nLargest = 45',
    explanation: 'The conditional (ternary) operator condition ? expr1 : expr2 provides a concise expression-based branching mechanism.',
  },
  {
    id: 'c_code_35',
    number: 35,
    category: 'Increment Operators',
    level: 'Beginner',
    title: 'Pre-Increment and Post-Increment',
    description: 'Write a program demonstrating the difference between ++x and x++.',
    hint: 'Pre-increment increases the value before its expression is evaluated. Post-increment uses the current value before increasing it.',
    starterCode: `#include <stdio.h>

int main() {
    int x = 5;
    int y = 5;
    // Demonstrate difference between ++x and y++
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int x = 5;
    int y = 5;

    printf("Pre-increment: %d\n", ++x);
    printf("Post-increment: %d\n", y++);
    printf("Value of y after increment: %d\n", y);

    return 0;
}`,
    expectedOutput: 'Pre-increment: 6\nPost-increment: 5\nValue of y after increment: 6',
    explanation: '++x increments x immediately before the surrounding expression is evaluated. y++ yields y first, then increments y in memory afterwards.',
  },
  {
    id: 'c_code_36',
    number: 36,
    category: 'Decrement Operators',
    level: 'Beginner',
    title: 'Pre-Decrement and Post-Decrement',
    description: 'Write a program demonstrating the difference between --x and x--.',
    hint: 'Pre-decrement decreases the value before its expression is evaluated. Post-decrement uses the current value before decreasing it.',
    starterCode: `#include <stdio.h>

int main() {
    int x = 10;
    int y = 10;
    // Demonstrate difference between --x and y--
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int x = 10;
    int y = 10;

    printf("Pre-decrement: %d\n", --x);
    printf("Post-decrement: %d\n", y--);
    printf("Value of y after decrement: %d\n", y);

    return 0;
}`,
    expectedOutput: 'Pre-decrement: 9\nPost-decrement: 10\nValue of y after decrement: 9',
    explanation: '--x subtracts 1 before returning the result. y-- returns the existing value first, then decrements y.',
  },
  {
    id: 'c_code_37',
    number: 37,
    category: 'Operator Precedence',
    level: 'Beginner',
    title: 'Operator Precedence',
    description: 'Write a program demonstrating arithmetic operator precedence in C expressions.',
    hint: 'Multiplication has higher precedence than addition. Parentheses can override operator precedence.',
    starterCode: `#include <stdio.h>

int main() {
    int a = 10, b = 5, c = 2;
    // Compute results with and without parentheses
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int a = 10, b = 5, c = 2;
    int res1 = a + b * c;
    int res2 = (a + b) * c;

    printf("a + b * c = %d\n", res1);
    printf("(a + b) * c = %d\n", res2);

    return 0;
}`,
    expectedOutput: 'a + b * c = 20\n(a + b) * c = 30',
    explanation: 'b * c evaluates first (5 * 2 = 10), then 10 + 10 = 20. In (a + b) * c, parentheses force addition first: 15 * 2 = 30.',
  },
  {
    id: 'c_code_38',
    number: 38,
    category: 'Type Conversion',
    level: 'Beginner',
    title: 'Implicit Type Conversion (Type Promotion)',
    description: 'Write a C program that demonstrates implicit type promotion when an integer and a float are added together.',
    hint: 'When an integer and a float are added, the integer is promoted to float automatically.',
    starterCode: `#include <stdio.h>

int main() {
    int i = 7;
    float f = 2.5f;
    // Add int and float together and print result
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int i = 7;
    float f = 2.5f;
    float result = i + f;

    printf("Result = %.2f\n", result);

    return 0;
}`,
    expectedOutput: 'Result = 9.50',
    explanation: 'C automatically promotes the integer i to float during arithmetic with a floating point operand.',
  },
  {
    id: 'c_code_39',
    number: 39,
    category: 'sizeof Operator',
    level: 'Beginner',
    title: 'Find Memory Size Using the sizeof Operator',
    description: 'Write a program to display the memory size (in bytes) occupied by fundamental C data types.',
    hint: 'Use the sizeof operator with %zu.',
    starterCode: `#include <stdio.h>

int main() {
    // Print sizeof(char), sizeof(int), sizeof(float), sizeof(double)
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    printf("Size of char: %zu byte\n", sizeof(char));
    printf("Size of int: %zu bytes\n", sizeof(int));
    printf("Size of float: %zu bytes\n", sizeof(float));
    printf("Size of double: %zu bytes\n", sizeof(double));

    return 0;
}`,
    expectedOutput: 'Size of char: 1 byte\nSize of int: 4 bytes\nSize of float: 4 bytes\nSize of double: 8 bytes',
    explanation: 'The compile-time sizeof operator returns the byte size of data types or variables according to machine architecture.',
  },
  {
    id: 'c_code_40',
    number: 40,
    category: 'Constants (const)',
    level: 'Beginner',
    title: 'Define and Use Constants with const Keyword',
    description: 'Write a C program that defines constant values using the const keyword (e.g. PI) and calculates the circumference of a circle.',
    hint: 'Use const double PI = 3.14159; Circumference = 2 * PI * radius.',
    starterCode: `#include <stdio.h>

int main() {
    const double PI = 3.14159;
    double radius = 7.0;
    // Calculate circumference using PI and radius
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    const double PI = 3.14159;
    double radius = 7.0;
    double circumference = 2 * PI * radius;

    printf("Circumference = %.2f\n", circumference);

    return 0;
}`,
    expectedOutput: 'Circumference = 43.98',
    explanation: 'The const qualifier marks a variable as read-only, preventing reassignment during program runtime.',
  },
  {
    id: 'c_code_41',
    number: 41,
    category: 'Multiple Conditions',
    level: 'Intermediate',
    title: 'Evaluate Multiple Conditions with Logical Operators',
    description: 'Read a student score and print whether the student passed with distinction (>= 75), passed (>= 40), or failed.',
    hint: 'Chain if, else if, and else statements with comparison operators.',
    starterCode: `#include <stdio.h>

int main() {
    int score;
    // Read score and check distinction, pass, or fail
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int score;

    printf("Enter marks (0-100): ");
    scanf("%d", &score);

    if (score >= 75 && score <= 100) {
        printf("Passed with Distinction");
    } else if (score >= 40 && score < 75) {
        printf("Passed");
    } else if (score >= 0 && score < 40) {
        printf("Failed");
    } else {
        printf("Invalid marks");
    }

    return 0;
}`,
    expectedOutput: 'Enter marks (0-100): 82\nPassed with Distinction',
    explanation: 'Compound boolean logic using && enables precise interval verification across grade thresholds.',
  },
  {
    id: 'c_code_42',
    number: 42,
    category: 'Nested if Statements',
    level: 'Intermediate',
    title: 'Nested if Statements (Eligibility & Age Verification)',
    description: 'Read an applicant age and driving test score. An applicant is eligible only if age >= 18 and test score >= 60.',
    hint: 'Check age first with an outer if; inside its block, check score with an inner if.',
    starterCode: `#include <stdio.h>

int main() {
    int age, testScore;
    // Check eligibility using nested if statements
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int age, testScore;

    printf("Enter age and test score: ");
    scanf("%d %d", &age, &testScore);

    if (age >= 18) {
        if (testScore >= 60) {
            printf("Eligible for Driving License");
        } else {
            printf("Not eligible: Test score below 60");
        }
    } else {
        printf("Not eligible: Under 18 years old");
    }

    return 0;
}`,
    expectedOutput: 'Enter age and test score: 20 75\nEligible for Driving License',
    explanation: 'Nested if structures establish conditional checks that depend directly on the outcome of previous conditions.',
  },
  {
    id: 'c_code_43',
    number: 43,
    category: 'Jump Statements (goto)',
    level: 'Intermediate',
    title: 'Jump to a Label Using the goto Statement',
    description: 'Write a C program that prints numbers from 1 to 5 using a label and the goto statement without using while or for.',
    hint: 'Define a label like start: and use goto start; when condition i <= 5 holds true.',
    starterCode: `#include <stdio.h>

int main() {
    int i = 1;
    // Print 1 to 5 using a label and goto
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int i = 1;

start:
    if (i <= 5) {
        printf("%d ", i);
        i++;
        goto start;
    }

    return 0;
}`,
    expectedOutput: '1 2 3 4 5 ',
    explanation: 'The goto statement transfers execution control unconditionally to the designated label within the same function scope.',
  },
  {
    id: 'c_code_44',
    number: 44,
    category: 'Loop Control',
    level: 'Intermediate',
    title: 'Break Out of an Infinite Loop',
    description: 'Create an intentional infinite while loop (while(1)) and terminate it gracefully using break when the counter reaches 5.',
    hint: 'Use while (1) and if (count == 5) break;.',
    starterCode: `#include <stdio.h>

int main() {
    int count = 1;
    // Write an infinite while (1) loop and break when count reaches 5
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int count = 1;

    while (1) {
        printf("%d ", count);
        if (count == 5) {
            break;
        }
        count++;
    }

    return 0;
}`,
    expectedOutput: '1 2 3 4 5 ',
    explanation: 'while(1) creates an infinite loop that continues until an explicit break statement terminates it.',
  },
  {
    id: 'c_code_45',
    number: 45,
    category: 'Multiple Inputs',
    level: 'Beginner',
    title: 'Take Multiple Inputs in a Single scanf()',
    description: 'Read a character, an integer, and a float in a single scanf() statement and print them with custom formatting.',
    hint: 'Use scanf(" %c %d %f", &ch, &num, &flt); note the leading space before %c.',
    starterCode: `#include <stdio.h>

int main() {
    char ch;
    int num;
    float flt;
    // Read character, int, float in a single scanf
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    char ch;
    int num;
    float flt;

    printf("Enter char, int, and float: ");
    scanf(" %c %d %f", &ch, &num, &flt);

    printf("Char: %c, Int: %d, Float: %.2f\n", ch, num, flt);

    return 0;
}`,
    expectedOutput: 'Enter char, int, and float: Z 42 3.14\nChar: Z, Int: 42, Float: 3.14',
    explanation: 'A single scanf() call can accept multiple format specifiers to read multiple values separated by whitespace.',
  },
  {
    id: 'c_code_46',
    number: 46,
    category: 'Formatted Output',
    level: 'Beginner',
    title: 'Escape Sequences and Formatted Printing',
    description: 'Write a program demonstrating newline (\n), horizontal tab (\t), quotes (\"), and backslash (\\) escape sequences in C.',
    hint: 'Use \n for newline, \t for tab, \" for double quotes, and \\ for backslash.',
    starterCode: `#include <stdio.h>

int main() {
    // Print text demonstrating newline, tab, quotes, and backslash escape sequences
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    printf("Line 1\nLine 2\n");
    printf("Item1\tItem2\tItem3\n");
    printf("He said: \"Learning C is fun!\"\n");
    printf("Path: C:\\workspace\\main.c\n");

    return 0;
}`,
    expectedOutput: 'Line 1\nLine 2\nItem1\tItem2\tItem3\nHe said: "Learning C is fun!"\nPath: C:\\workspace\\main.c',
    explanation: 'Escape sequences starting with backslash (\\) permit outputting special characters such as tabs, quotes, and newlines.',
  },
  {
    id: 'c_code_47',
    number: 47,
    category: 'Character Classification',
    level: 'Intermediate',
    title: 'Classify Character (Alphabet, Digit, or Special Symbol)',
    description: 'Read a single character and determine whether it is an alphabet, digit, or special symbol.',
    hint: 'Check if character is in range a-z / A-Z for alphabet, 0-9 for digit, or otherwise a special symbol.',
    starterCode: `#include <stdio.h>

int main() {
    char ch;
    // Read character and classify as alphabet, digit, or special symbol
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    char ch;

    printf("Enter a character: ");
    scanf(" %c", &ch);

    if ((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z')) {
        printf("Alphabet");
    } else if (ch >= '0' && ch <= '9') {
        printf("Digit");
    } else {
        printf("Special Symbol");
    }

    return 0;
}`,
    expectedOutput: 'Enter a character: @\nSpecial Symbol',
    explanation: 'Character range comparisons evaluate ASCII ordering to determine character classification.',
  },
  {
    id: 'c_code_48',
    number: 48,
    category: 'Comparison & Branches',
    level: 'Beginner',
    title: 'Compare Two Numbers (Greater, Smaller, or Equal)',
    description: 'Read two integers a and b. Print whether a is greater than b, b is greater than a, or both are equal.',
    hint: 'Use if, else if, and else to compare a and b.',
    starterCode: `#include <stdio.h>

int main() {
    int a, b;
    // Compare two numbers and print result
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int a, b;

    printf("Enter two numbers: ");
    scanf("%d %d", &a, &b);

    if (a > b) {
        printf("%d is greater than %d", a, b);
    } else if (b > a) {
        printf("%d is greater than %d", b, a);
    } else {
        printf("Both numbers are equal");
    }

    return 0;
}`,
    expectedOutput: 'Enter two numbers: 15 25\n25 is greater than 15',
    explanation: 'Multi-way conditional branching distinguishes strictly greater, strictly lesser, or equal numbers.',
  },
];
