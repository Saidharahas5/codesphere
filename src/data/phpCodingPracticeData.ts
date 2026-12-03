// PHP Coding Practice Questions (60 Comprehensive Questions across 7 Levels)
// Level 1: Basics and Conditionals (1–15)
// Level 2: Number Programs and Patterns (16–25)
// Level 3: Arrays and Associative Arrays (26–35)
// Level 4: String Programming (36–43)
// Level 5: Functions and Object-Oriented PHP (44–50)
// Level 6: Intermediate and Advanced PHP (51–56)
// Level 7: PHP Mini Projects (57–60)

export interface PhpCodingQuestion {
  id: string;
  number: number;
  category: string;
  level:
    | 'Basics & Conditionals'
    | 'Numbers & Patterns'
    | 'Arrays & Associative'
    | 'String Programming'
    | 'Functions & OOP'
    | 'Advanced PHP'
    | 'Mini Projects';
  title: string;
  description: string;
  hint: string;
  starterCode: string;
  solutionCode: string;
  expectedOutput: string;
  explanation: string;
}

export const PHP_CODING_PRACTICE_QUESTIONS: PhpCodingQuestion[] = [
  // ==========================================
  // LEVEL 1: BASICS & CONDITIONALS (1–15)
  // ==========================================
  {
    id: 'php_code_01',
    number: 1,
    category: 'Basics',
    level: 'Basics & Conditionals',
    title: 'Print Hello World',
    description: 'Write a PHP program that displays Hello, World!.',
    hint: 'Use the echo statement.',
    starterCode: `<?php
// Write PHP code to display "Hello, World!"
?>`,
    solutionCode: `<?php
echo "Hello, World!";
?>`,
    expectedOutput: 'Hello, World!',
    explanation: 'The echo statement in PHP sends output to the standard output buffer.',
  },
  {
    id: 'php_code_02',
    number: 2,
    category: 'Variables & Arithmetic',
    level: 'Basics & Conditionals',
    title: 'Add Two Numbers',
    description: 'Store two numbers and print their sum.',
    hint: 'Use the + operator.',
    starterCode: `<?php
$a = 10;
$b = 20;
// Display "Sum: " followed by the sum of a and b
?>`,
    solutionCode: `<?php
$a = 10;
$b = 20;

echo "Sum: " . ($a + $b);
?>`,
    expectedOutput: 'Sum: 30',
    explanation: 'Variables in PHP begin with $. The dot (.) operator concatenates strings.',
  },
  {
    id: 'php_code_03',
    number: 3,
    category: 'Arithmetic Operations',
    level: 'Basics & Conditionals',
    title: 'Perform Arithmetic Operations',
    description: 'Calculate the sum, difference, product, and quotient of two numbers.',
    hint: 'Use arithmetic operators and check for division by zero.',
    starterCode: `<?php
$a = 20;
$b = 5;
// Output Sum, Difference, Product, and Division
?>`,
    solutionCode: `<?php
$a = 20;
$b = 5;

echo "Sum: " . ($a + $b) . "\\n";
echo "Difference: " . ($a - $b) . "\\n";
echo "Product: " . ($a * $b) . "\\n";

if ($b != 0) {
    echo "Division: " . ($a / $b);
}
?>`,
    expectedOutput: `Sum: 25
Difference: 15
Product: 100
Division: 4`,
    explanation: 'Demonstrates standard arithmetic operators +, -, *, and / with zero-division protection.',
  },
  {
    id: 'php_code_04',
    number: 4,
    category: 'Conditionals',
    level: 'Basics & Conditionals',
    title: 'Check Even or Odd',
    description: 'Determine whether a number is even or odd.',
    hint: 'Use the modulo operator %.',
    starterCode: `<?php
$number = 17;
// Check if number is even or odd and echo "Even" or "Odd"
?>`,
    solutionCode: `<?php
$number = 17;

if ($number % 2 == 0) {
    echo "Even";
} else {
    echo "Odd";
}
?>`,
    expectedOutput: 'Odd',
    explanation: 'The modulo operator % returns remainder 0 for even integers.',
  },
  {
    id: 'php_code_05',
    number: 5,
    category: 'Conditionals',
    level: 'Basics & Conditionals',
    title: 'Find the Largest of Two Numbers',
    description: 'Compare two integers and display the larger one.',
    hint: 'Use if-else or ternary operator.',
    starterCode: `<?php
$a = 25;
$b = 40;
// Display the larger number
?>`,
    solutionCode: `<?php
$a = 25;
$b = 40;

echo ($a > $b) ? $a : $b;
?>`,
    expectedOutput: '40',
    explanation: 'The ternary operator (expr ? true : false) concisely returns the maximum.',
  },
  {
    id: 'php_code_06',
    number: 6,
    category: 'Conditionals',
    level: 'Basics & Conditionals',
    title: 'Find the Largest of Three Numbers',
    description: 'Find the greatest among three numbers.',
    hint: 'Use the built-in max() function.',
    starterCode: `<?php
$a = 15;
$b = 35;
$c = 25;
// Find and echo the largest number using max()
?>`,
    solutionCode: `<?php
$a = 15;
$b = 35;
$c = 25;

echo max($a, $b, $c);
?>`,
    expectedOutput: '35',
    explanation: "PHP's standard library function max() compares any number of arguments.",
  },
  {
    id: 'php_code_07',
    number: 7,
    category: 'Variables',
    level: 'Basics & Conditionals',
    title: 'Swap Two Variables',
    description: 'Exchange the values of two variables without losing either value.',
    hint: 'Use a temporary variable.',
    starterCode: `<?php
$a = 10;
$b = 20;
// Swap a and b, then echo "$a $b"
?>`,
    solutionCode: `<?php
$a = 10;
$b = 20;

$temp = $a;
$a = $b;
$b = $temp;

echo "$a $b";
?>`,
    expectedOutput: '20 10',
    explanation: 'A temporary variable holds the first value during assignment.',
  },
  {
    id: 'php_code_08',
    number: 8,
    category: 'Conditionals',
    level: 'Basics & Conditionals',
    title: 'Check Positive, Negative, or Zero',
    description: 'Identify whether a number is positive, negative, or zero.',
    hint: 'Compare it with zero using conditional statements.',
    starterCode: `<?php
$number = -8;
// Echo "Positive", "Negative", or "Zero"
?>`,
    solutionCode: `<?php
$number = -8;

if ($number > 0) {
    echo "Positive";
} elseif ($number < 0) {
    echo "Negative";
} else {
    echo "Zero";
}
?>`,
    expectedOutput: 'Negative',
    explanation: 'Chained if-elseif-else evaluates all three mathematical signs.',
  },
  {
    id: 'php_code_09',
    number: 9,
    category: 'Math & Formulas',
    level: 'Basics & Conditionals',
    title: 'Convert Celsius to Fahrenheit',
    description: 'Convert a temperature in Celsius into Fahrenheit.',
    hint: 'Formula: Fahrenheit = Celsius * 9 / 5 + 32.',
    starterCode: `<?php
$celsius = 30;
// Calculate and echo fahrenheit
?>`,
    solutionCode: `<?php
$celsius = 30;
$fahrenheit = ($celsius * 9 / 5) + 32;

echo $fahrenheit;
?>`,
    expectedOutput: '86',
    explanation: 'Converting 30°C using (30 * 9 / 5) + 32 produces 86°F.',
  },
  {
    id: 'php_code_10',
    number: 10,
    category: 'Math & Formulas',
    level: 'Basics & Conditionals',
    title: 'Calculate Simple Interest',
    description: 'Calculate simple interest using principal, rate, and time.',
    hint: 'Interest = principal * rate * time / 100.',
    starterCode: `<?php
$principal = 10000;
$rate = 5;
$time = 2;
// Calculate and echo "Simple Interest: " . $interest
?>`,
    solutionCode: `<?php
$principal = 10000;
$rate = 5;
$time = 2;

$interest = ($principal * $rate * $time) / 100;

echo "Simple Interest: " . $interest;
?>`,
    expectedOutput: 'Simple Interest: 1000',
    explanation: 'Formula yields ₹1,000 for principal of 10,000 at 5% over 2 years.',
  },
  {
    id: 'php_code_11',
    number: 11,
    category: 'Loops',
    level: 'Basics & Conditionals',
    title: 'Print a Multiplication Table',
    description: 'Print the multiplication table of a number from 1 to 10.',
    hint: 'Use a for loop.',
    starterCode: `<?php
$number = 5;
// Print multiplication table for 5 from 1 to 10
?>`,
    solutionCode: `<?php
$number = 5;

for ($i = 1; $i <= 10; $i++) {
    echo "$number x $i = " . ($number * $i) . "\\n";
}
?>`,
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
    explanation: 'For loop increments $i from 1 to 10, formatting line outputs.',
  },
  {
    id: 'php_code_12',
    number: 12,
    category: 'Loops',
    level: 'Basics & Conditionals',
    title: 'Calculate the Sum from 1 to N',
    description: 'Calculate the sum of all integers from 1 through a given positive number.',
    hint: 'Initialize a sum variable to zero and update it in a loop.',
    starterCode: `<?php
$n = 10;
$sum = 0;
// Accumulate sum from 1 to n and echo result
?>`,
    solutionCode: `<?php
$n = 10;
$sum = 0;

for ($i = 1; $i <= $n; $i++) {
    $sum += $i;
}

echo $sum;
?>`,
    expectedOutput: '55',
    explanation: '1 + 2 + ... + 10 = 55.',
  },
  {
    id: 'php_code_13',
    number: 13,
    category: 'Loops',
    level: 'Basics & Conditionals',
    title: 'Calculate Factorial',
    description: 'Find the factorial of a non-negative integer. For example, 5! = 120.',
    hint: 'Multiply the integers from 1 to n. Remember that 0! = 1.',
    starterCode: `<?php
$n = 5;
$factorial = 1;
// Calculate n! and echo result
?>`,
    solutionCode: `<?php
$n = 5;
$factorial = 1;

for ($i = 1; $i <= $n; $i++) {
    $factorial *= $i;
}

echo $factorial;
?>`,
    expectedOutput: '120',
    explanation: 'Factorial of 5 = 1 * 2 * 3 * 4 * 5 = 120.',
  },
  {
    id: 'php_code_14',
    number: 14,
    category: 'Conditionals',
    level: 'Basics & Conditionals',
    title: 'Check a Leap Year',
    description: 'Determine whether a year is a leap year.',
    hint: 'A year is a leap year if it is divisible by 400, or divisible by 4 but not by 100.',
    starterCode: `<?php
$year = 2024;
// Echo "Leap year" or "Not a leap year"
?>`,
    solutionCode: `<?php
$year = 2024;

if ($year % 400 == 0 ||
    ($year % 4 == 0 && $year % 100 != 0)) {
    echo "Leap year";
} else {
    echo "Not a leap year";
}
?>`,
    expectedOutput: 'Leap year',
    explanation: '2024 is divisible by 4 and not by 100, which makes it a leap year.',
  },
  {
    id: 'php_code_15',
    number: 15,
    category: 'Switch & Logic',
    level: 'Basics & Conditionals',
    title: 'Create a Basic Calculator',
    description: 'Perform addition, subtraction, multiplication, or division based on a selected operator.',
    hint: 'Use switch.',
    starterCode: `<?php
$a = 12;
$b = 4;
$operator = "*";
// Perform arithmetic using switch and echo result
?>`,
    solutionCode: `<?php
$a = 12;
$b = 4;
$operator = "*";

switch ($operator) {
    case "+":
        echo $a + $b;
        break;
    case "-":
        echo $a - $b;
        break;
    case "*":
        echo $a * $b;
        break;
    case "/":
        echo $b != 0 ? $a / $b : "Cannot divide by zero";
        break;
    default:
        echo "Invalid operator";
}
?>`,
    expectedOutput: '48',
    explanation: 'Switch statement tests $operator and branches to the multiplication case (12 * 4 = 48).',
  },

  // ==========================================
  // LEVEL 2: NUMBERS & PATTERNS (16–25)
  // ==========================================
  {
    id: 'php_code_16',
    number: 16,
    category: 'Number Algorithms',
    level: 'Numbers & Patterns',
    title: 'Reverse a Number',
    description: 'Reverse the digits of an integer. Example: 1234 becomes 4321.',
    hint: 'Use % 10 to extract the last digit and intdiv() to remove it.',
    starterCode: `<?php
$number = 1234;
$reversed = 0;
// Reverse the digits and echo $reversed
?>`,
    solutionCode: `<?php
$number = 1234;
$reversed = 0;

while ($number > 0) {
    $digit = $number % 10;
    $reversed = $reversed * 10 + $digit;
    $number = intdiv($number, 10);
}

echo $reversed;
?>`,
    expectedOutput: '4321',
    explanation: 'intdiv($number, 10) performs integer division, reversing 1234 into 4321.',
  },
  {
    id: 'php_code_17',
    number: 17,
    category: 'Number Algorithms',
    level: 'Numbers & Patterns',
    title: 'Count the Digits',
    description: 'Count the number of digits in an integer.',
    hint: 'Keep dividing the absolute value by 10 until it becomes zero.',
    starterCode: `<?php
$number = 58321;
// Count digits using a do-while loop and echo $count
?>`,
    solutionCode: `<?php
$number = 58321;
$n = abs($number);
$count = 0;

do {
    $count++;
    $n = intdiv($n, 10);
} while ($n > 0);

echo $count;
?>`,
    expectedOutput: '5',
    explanation: '58321 has 5 digits, counted via successive division by 10.',
  },
  {
    id: 'php_code_18',
    number: 18,
    category: 'Number Algorithms',
    level: 'Numbers & Patterns',
    title: 'Find the Sum of Digits',
    description: 'Add all digits of a number. Example: 1234 produces 10.',
    hint: 'Extract digits using % 10.',
    starterCode: `<?php
$number = 1234;
// Calculate the sum of digits and echo $sum
?>`,
    solutionCode: `<?php
$number = 1234;
$n = abs($number);
$sum = 0;

while ($n > 0) {
    $sum += $n % 10;
    $n = intdiv($n, 10);
}

echo $sum;
?>`,
    expectedOutput: '10',
    explanation: '1 + 2 + 3 + 4 = 10.',
  },
  {
    id: 'php_code_19',
    number: 19,
    category: 'Number Algorithms',
    level: 'Numbers & Patterns',
    title: 'Check a Palindrome Number',
    description: 'Determine whether a number reads the same forward and backward, such as 121.',
    hint: 'Reverse the number and compare it with the original.',
    starterCode: `<?php
$number = 121;
// Check if number is palindrome and echo "Palindrome" or "Not palindrome"
?>`,
    solutionCode: `<?php
$number = 121;
$n = $number;
$reversed = 0;

while ($n > 0) {
    $reversed = $reversed * 10 + ($n % 10);
    $n = intdiv($n, 10);
}

echo ($number >= 0 && $number == $reversed)
    ? "Palindrome" : "Not palindrome";
?>`,
    expectedOutput: 'Palindrome',
    explanation: '121 equals its reverse 121, so it is a palindrome.',
  },
  {
    id: 'php_code_20',
    number: 20,
    category: 'Number Algorithms',
    level: 'Numbers & Patterns',
    title: 'Check an Armstrong Number',
    description: 'Check whether a number equals the sum of its digits raised to the number of digits. Example: 153 = 1³ + 5³ + 3³.',
    hint: 'Convert the number to a string to count its digits.',
    starterCode: `<?php
$number = 153;
// Check if number is Armstrong and echo "Armstrong" or "Not Armstrong"
?>`,
    solutionCode: `<?php
$number = 153;
$digits = str_split((string)$number);
$power = count($digits);
$sum = 0;

foreach ($digits as $digit) {
    $sum += (int)($digit ** $power);
}

echo ($number >= 0 && $sum == $number)
    ? "Armstrong" : "Not Armstrong";
?>`,
    expectedOutput: 'Armstrong',
    explanation: '1³ + 5³ + 3³ = 1 + 125 + 27 = 153, matching the number.',
  },
  {
    id: 'php_code_21',
    number: 21,
    category: 'Primes & Divisors',
    level: 'Numbers & Patterns',
    title: 'Check a Prime Number',
    description: 'Determine whether a number greater than 1 has exactly two positive divisors.',
    hint: 'Check possible divisors up to the square root of the number.',
    starterCode: `<?php
$number = 29;
// Check if number is prime and echo "Prime" or "Not prime"
?>`,
    solutionCode: `<?php
$number = 29;
$isPrime = $number > 1;

for ($i = 2; $i * $i <= $number; $i++) {
    if ($number % $i == 0) {
        $isPrime = false;
        break;
    }
}

echo $isPrime ? "Prime" : "Not prime";
?>`,
    expectedOutput: 'Prime',
    explanation: '29 has no divisors between 2 and sqrt(29), so it is prime.',
  },
  {
    id: 'php_code_22',
    number: 22,
    category: 'Primes & Divisors',
    level: 'Numbers & Patterns',
    title: 'Print Prime Numbers in a Range',
    description: 'Print all prime numbers between 1 and 50.',
    hint: 'For each number, check whether any smaller number greater than 1 divides it.',
    starterCode: `<?php
// Print all prime numbers from 2 to 50 separated by space
?>`,
    solutionCode: `<?php
for ($n = 2; $n <= 50; $n++) {
    $prime = true;

    for ($i = 2; $i * $i <= $n; $i++) {
        if ($n % $i == 0) {
            $prime = false;
            break;
        }
    }

    if ($prime) {
        echo $n . " ";
    }
}
?>`,
    expectedOutput: '2 3 5 7 11 13 17 19 23 29 31 37 41 43 47 ',
    explanation: 'Iterates from 2 to 50 and outputs each prime number followed by space.',
  },
  {
    id: 'php_code_23',
    number: 23,
    category: 'Series',
    level: 'Numbers & Patterns',
    title: 'Generate the Fibonacci Series',
    description: 'Print the first 10 Fibonacci numbers.',
    hint: 'Start with 0 and 1, then add the previous two numbers.',
    starterCode: `<?php
$a = 0;
$b = 1;
// Print the first 10 Fibonacci numbers separated by space
?>`,
    solutionCode: `<?php
$a = 0;
$b = 1;

for ($i = 1; $i <= 10; $i++) {
    echo $a . " ";
    $next = $a + $b;
    $a = $b;
    $b = $next;
}
?>`,
    expectedOutput: '0 1 1 2 3 5 8 13 21 34 ',
    explanation: 'Generates the first 10 terms of the Fibonacci sequence: 0, 1, 1, 2, 3, 5, 8, 13, 21, 34.',
  },
  {
    id: 'php_code_24',
    number: 24,
    category: 'Patterns',
    level: 'Numbers & Patterns',
    title: 'Print a Star Triangle',
    description: 'Print five rows of stars, increasing from one star to five.',
    hint: 'Use nested loops.',
    starterCode: `<?php
// Print five rows of stars from * to *****
?>`,
    solutionCode: `<?php
for ($i = 1; $i <= 5; $i++) {
    for ($j = 1; $j <= $i; $j++) {
        echo "*";
    }
    echo "\\n";
}
?>`,
    expectedOutput: `*
**
***
****
*****`,
    explanation: 'Outer loop iterates over 5 rows, inner loop prints $i asterisks.',
  },
  {
    id: 'php_code_25',
    number: 25,
    category: 'Patterns',
    level: 'Numbers & Patterns',
    title: 'Print a Number Triangle',
    description: 'Produce the following pattern: 1, 12, 123, 1234, 12345.',
    hint: 'Print numbers from 1 to the current row number.',
    starterCode: `<?php
// Print a number triangle from row 1 to 5
?>`,
    solutionCode: `<?php
for ($i = 1; $i <= 5; $i++) {
    for ($j = 1; $j <= $i; $j++) {
        echo $j;
    }
    echo "\\n";
}
?>`,
    expectedOutput: `1
12
123
1234
12345`,
    explanation: 'For row $i, inner loop prints integers 1 through $i.',
  },

  // ==========================================
  // LEVEL 3: ARRAYS & ASSOCIATIVE ARRAYS (26–35)
  // ==========================================
  {
    id: 'php_code_26',
    number: 26,
    category: 'Arrays',
    level: 'Arrays & Associative',
    title: 'Find the Largest Array Element',
    description: 'Find the largest number in an array.',
    hint: 'Use max().',
    starterCode: `<?php
$numbers = [12, 45, 7, 89, 23];
// Find and echo the largest number
?>`,
    solutionCode: `<?php
$numbers = [12, 45, 7, 89, 23];
echo max($numbers);
?>`,
    expectedOutput: '89',
    explanation: 'max() evaluates all elements in $numbers and returns the highest value (89).',
  },
  {
    id: 'php_code_27',
    number: 27,
    category: 'Arrays',
    level: 'Arrays & Associative',
    title: 'Find the Smallest Array Element',
    description: 'Find the smallest number in an array.',
    hint: 'Use min().',
    starterCode: `<?php
$numbers = [12, 45, 7, 89, 23];
// Find and echo the smallest number
?>`,
    solutionCode: `<?php
$numbers = [12, 45, 7, 89, 23];
echo min($numbers);
?>`,
    expectedOutput: '7',
    explanation: 'min() scans array items and returns 7.',
  },
  {
    id: 'php_code_28',
    number: 28,
    category: 'Arrays',
    level: 'Arrays & Associative',
    title: 'Calculate the Array Average',
    description: 'Calculate the average of all numbers in an array.',
    hint: 'Divide array_sum() by count() and handle an empty array.',
    starterCode: `<?php
$numbers = [10, 20, 30, 40, 50];
// Calculate and echo the average
?>`,
    solutionCode: `<?php
$numbers = [10, 20, 30, 40, 50];

if (count($numbers) > 0) {
    echo array_sum($numbers) / count($numbers);
} else {
    echo "Array is empty";
}
?>`,
    expectedOutput: '30',
    explanation: 'Sum 150 divided by count 5 yields average 30.',
  },
  {
    id: 'php_code_29',
    number: 29,
    category: 'Arrays',
    level: 'Arrays & Associative',
    title: 'Find the Second-Largest Distinct Number',
    description: 'Find the second-largest distinct number in an array.',
    hint: 'Remove duplicates, sort the values, and check that at least two remain.',
    starterCode: `<?php
$numbers = [10, 50, 30, 50, 20];
// Find and echo the second-largest distinct number
?>`,
    solutionCode: `<?php
$numbers = [10, 50, 30, 50, 20];

$unique = array_values(array_unique($numbers));
rsort($unique);

if (count($unique) >= 2) {
    echo $unique[1];
} else {
    echo "No second-largest value";
}
?>`,
    expectedOutput: '30',
    explanation: 'array_unique produces [10, 50, 30, 20], rsort orders to [50, 30, 20, 10], index 1 is 30.',
  },
  {
    id: 'php_code_30',
    number: 30,
    category: 'Arrays',
    level: 'Arrays & Associative',
    title: 'Reverse an Array',
    description: 'Reverse the order of elements in an array.',
    hint: 'Use array_reverse().',
    starterCode: `<?php
$numbers = [1, 2, 3, 4, 5];
// Reverse the array and output with print_r
?>`,
    solutionCode: `<?php
$numbers = [1, 2, 3, 4, 5];
print_r(array_reverse($numbers));
?>`,
    expectedOutput: `Array
(
    [0] => 5
    [1] => 4
    [2] => 3
    [3] => 2
    [4] => 1
)`,
    explanation: 'array_reverse() inverts index positions of the collection.',
  },
  {
    id: 'php_code_31',
    number: 31,
    category: 'Arrays & Sorting',
    level: 'Arrays & Associative',
    title: 'Sort an Array',
    description: 'Sort an array of numbers in ascending order.',
    hint: 'Use sort(). It changes the original array.',
    starterCode: `<?php
$numbers = [8, 2, 5, 1, 9];
// Sort numbers in ascending order and print_r
?>`,
    solutionCode: `<?php
$numbers = [8, 2, 5, 1, 9];

sort($numbers);
print_r($numbers);
?>`,
    expectedOutput: `Array
(
    [0] => 1
    [1] => 2
    [2] => 5
    [3] => 8
    [4] => 9
)`,
    explanation: 'sort() sorts in-place in ascending numerical order.',
  },
  {
    id: 'php_code_32',
    number: 32,
    category: 'Arrays',
    level: 'Arrays & Associative',
    title: 'Remove Duplicate Values',
    description: 'Remove repeated values from an array while preserving the original order.',
    hint: 'Use array_unique().',
    starterCode: `<?php
$numbers = [1, 2, 2, 3, 1, 4];
// Remove duplicates, re-index with array_values, and print_r
?>`,
    solutionCode: `<?php
$numbers = [1, 2, 2, 3, 1, 4];

$result = array_values(array_unique($numbers));
print_r($result);
?>`,
    expectedOutput: `Array
(
    [0] => 1
    [1] => 2
    [2] => 3
    [3] => 4
)`,
    explanation: 'array_unique() retains first occurrences; array_values reindexes keys 0..3.',
  },
  {
    id: 'php_code_33',
    number: 33,
    category: 'Arrays & Frequency',
    level: 'Arrays & Associative',
    title: 'Count the Frequency of Each Element',
    description: 'Count how many times each value appears in an array.',
    hint: 'Use array_count_values().',
    starterCode: `<?php
$numbers = [1, 2, 2, 3, 1, 2];
// Count element frequencies and print_r
?>`,
    solutionCode: `<?php
$numbers = [1, 2, 2, 3, 1, 2];

$frequency = array_count_values($numbers);
print_r($frequency);
?>`,
    expectedOutput: `Array
(
    [1] => 2
    [2] => 3
    [3] => 1
)`,
    explanation: 'array_count_values() returns an associative array mapping values to counts.',
  },
  {
    id: 'php_code_34',
    number: 34,
    category: 'Arrays',
    level: 'Arrays & Associative',
    title: 'Merge Two Arrays',
    description: 'Combine two arrays into one.',
    hint: 'Use array_merge().',
    starterCode: `<?php
$first = [1, 2, 3];
$second = [4, 5, 6];
// Merge arrays and print_r
?>`,
    solutionCode: `<?php
$first = [1, 2, 3];
$second = [4, 5, 6];

$result = array_merge($first, $second);
print_r($result);
?>`,
    expectedOutput: `Array
(
    [0] => 1
    [1] => 2
    [2] => 3
    [3] => 4
    [4] => 5
    [5] => 6
)`,
    explanation: 'array_merge() appends elements from the second array to the first.',
  },
  {
    id: 'php_code_35',
    number: 35,
    category: 'Arrays & Intersect',
    level: 'Arrays & Associative',
    title: 'Find Common Elements',
    description: 'Find the values present in both arrays.',
    hint: 'Use array_intersect().',
    starterCode: `<?php
$first = [1, 2, 3, 4, 5];
$second = [3, 4, 5, 6, 7];
// Find common elements, remove duplicates, reindex, and print_r
?>`,
    solutionCode: `<?php
$first = [1, 2, 3, 4, 5];
$second = [3, 4, 5, 6, 7];

$result = array_values(array_unique(
    array_intersect($first, $second)
));

print_r($result);
?>`,
    expectedOutput: `Array
(
    [0] => 3
    [1] => 4
    [2] => 5
)`,
    explanation: 'array_intersect() computes the intersection of values shared between arrays.',
  },

  // ==========================================
  // LEVEL 4: STRING PROGRAMMING (36–43)
  // ==========================================
  {
    id: 'php_code_36',
    number: 36,
    category: 'Strings',
    level: 'String Programming',
    title: 'Reverse a String',
    description: 'Reverse a string without changing the original variable.',
    hint: 'Use strrev().',
    starterCode: `<?php
$text = "Programming";
// Reverse text and echo the result
?>`,
    solutionCode: `<?php
$text = "Programming";
echo strrev($text);
?>`,
    expectedOutput: 'gnimmargorP',
    explanation: 'strrev() returns the string with characters in reverse order.',
  },
  {
    id: 'php_code_37',
    number: 37,
    category: 'Strings',
    level: 'String Programming',
    title: 'Check a Palindrome String',
    description: 'Determine whether a word reads the same forward and backward, ignoring letter case.',
    hint: 'Use strtolower() and strrev().',
    starterCode: `<?php
$text = "Madam";
// Check if text is a palindrome ignoring case
?>`,
    solutionCode: `<?php
$text = "Madam";
$normalized = strtolower($text);

echo ($normalized === strrev($normalized))
    ? "Palindrome" : "Not palindrome";
?>`,
    expectedOutput: 'Palindrome',
    explanation: '"madam" matches its reversed string "madam".',
  },
  {
    id: 'php_code_38',
    number: 38,
    category: 'Strings',
    level: 'String Programming',
    title: 'Count Vowels and Consonants',
    description: 'Count vowels and consonants in an English sentence, ignoring spaces and punctuation.',
    hint: 'Convert the text to lowercase and use ctype_alpha().',
    starterCode: `<?php
$text = strtolower("Hello PHP");
$vowels = 0;
$consonants = 0;
// Count vowels and consonants, then output counts
?>`,
    solutionCode: `<?php
$text = strtolower("Hello PHP");
$vowels = 0;
$consonants = 0;

foreach (str_split($text) as $char) {
    if (ctype_alpha($char)) {
        if (str_contains("aeiou", $char)) {
            $vowels++;
        } else {
            $consonants++;
        }
    }
}

echo "Vowels: $vowels\\n";
echo "Consonants: $consonants";
?>`,
    expectedOutput: `Vowels: 2
Consonants: 6`,
    explanation: 'In "hello php", vowels are e, o (2) and consonants are h, l, l, p, h, p (6).',
  },
  {
    id: 'php_code_39',
    number: 39,
    category: 'Strings',
    level: 'String Programming',
    title: 'Count Words in a Sentence',
    description: 'Count the words in a sentence, even if it contains extra spaces.',
    hint: 'Use preg_split() to split on whitespace.',
    starterCode: `<?php
$sentence = "PHP is easy to learn";
// Split by whitespace and echo word count
?>`,
    solutionCode: `<?php
$sentence = "PHP is easy to learn";

$words = preg_split('/\\s+/', trim($sentence));
$count = ($words[0] === "") ? 0 : count($words);

echo $count;
?>`,
    expectedOutput: '5',
    explanation: 'Splitting on regex whitespace matches 5 words.',
  },
  {
    id: 'php_code_40',
    number: 40,
    category: 'Strings',
    level: 'String Programming',
    title: 'Convert Text to Uppercase and Lowercase',
    description: 'Display the same string in uppercase and lowercase.',
    hint: 'Use strtoupper() and strtolower().',
    starterCode: `<?php
$text = "Hello PHP";
// Echo uppercase version on line 1 and lowercase on line 2
?>`,
    solutionCode: `<?php
$text = "Hello PHP";

echo strtoupper($text) . "\\n";
echo strtolower($text);
?>`,
    expectedOutput: `HELLO PHP
hello php`,
    explanation: 'strtoupper() and strtolower() transform character casing.',
  },
  {
    id: 'php_code_41',
    number: 41,
    category: 'Strings & Frequency',
    level: 'String Programming',
    title: 'Find the First Non-Repeating Character',
    description: 'Find the first character that appears only once in a string.',
    hint: 'Count each character and then scan the original string in order.',
    starterCode: `<?php
$text = "swiss";
// Find and echo the first character that appears only once
?>`,
    solutionCode: `<?php
$text = "swiss";
$frequency = count_chars($text, 1);
$result = null;

foreach (str_split($text) as $char) {
    if ($frequency[ord($char)] === 1) {
        $result = $char;
        break;
    }
}

echo $result ?? "No unique character";
?>`,
    expectedOutput: 'w',
    explanation: 'In "swiss", \'s\' appears 3 times, \'w\' appears once (first unique), and \'i\' appears once.',
  },
  {
    id: 'php_code_42',
    number: 42,
    category: 'Strings & Anagrams',
    level: 'String Programming',
    title: 'Check Whether Two Strings Are Anagrams',
    description: 'Determine whether two words contain the same letters in a different order.',
    hint: 'Sort the characters in both strings and compare them.',
    starterCode: `<?php
$first = "listen";
$second = "silent";
// Check if anagrams and echo "Anagrams" or "Not anagrams"
?>`,
    solutionCode: `<?php
$first = "listen";
$second = "silent";

$a = str_split(strtolower($first));
$b = str_split(strtolower($second));

sort($a);
sort($b);

echo ($a === $b) ? "Anagrams" : "Not anagrams";
?>`,
    expectedOutput: 'Anagrams',
    explanation: 'Both words contain letters e, i, l, n, s, t with identical counts.',
  },
  {
    id: 'php_code_43',
    number: 43,
    category: 'Strings',
    level: 'String Programming',
    title: 'Find the Longest Word',
    description: 'Find the longest word in a sentence.',
    hint: 'Split the sentence into words and track the longest one.',
    starterCode: `<?php
$sentence = "PHP programming is interesting";
// Find and echo the longest word
?>`,
    solutionCode: `<?php
$sentence = "PHP programming is interesting";
$words = preg_split('/\\s+/', trim($sentence));
$longest = "";

foreach ($words as $word) {
    if (strlen($word) > strlen($longest)) {
        $longest = $word;
    }
}

echo $longest;
?>`,
    expectedOutput: 'programming',
    explanation: '"programming" (11 chars) is the first word with maximum length.',
  },

  // ==========================================
  // LEVEL 5: FUNCTIONS & OOP (44–50)
  // ==========================================
  {
    id: 'php_code_44',
    number: 44,
    category: 'Functions',
    level: 'Functions & OOP',
    title: 'Create an Even-or-Odd Function',
    description: 'Write a reusable function that accepts a number and returns whether it is even or odd.',
    hint: 'Use a function parameter and return.',
    starterCode: `<?php
// Define function checkEvenOdd(int $number): string
// Call with 12 and echo result
?>`,
    solutionCode: `<?php
function checkEvenOdd(int $number): string {
    return $number % 2 === 0 ? "Even" : "Odd";
}

echo checkEvenOdd(12);
?>`,
    expectedOutput: 'Even',
    explanation: 'Type-hinted function parameters and return types enhance code clarity.',
  },
  {
    id: 'php_code_45',
    number: 45,
    category: 'Math Functions',
    level: 'Functions & OOP',
    title: 'Find the GCD of Two Numbers',
    description: 'Calculate the greatest common divisor of two integers.',
    hint: 'Apply the Euclidean algorithm using %.',
    starterCode: `<?php
// Define function gcd(int $a, int $b): int
// Call with 24, 18 and echo result
?>`,
    solutionCode: `<?php
function gcd(int $a, int $b): int {
    $a = abs($a);
    $b = abs($b);

    while ($b != 0) {
        $remainder = $a % $b;
        $a = $b;
        $b = $remainder;
    }

    return $a;
}

echo gcd(24, 18);
?>`,
    expectedOutput: '6',
    explanation: 'Euclidean algorithm repeatedly swaps $a and $b with $remainder until $b is 0.',
  },
  {
    id: 'php_code_46',
    number: 46,
    category: 'Math Functions',
    level: 'Functions & OOP',
    title: 'Find the LCM of Two Numbers',
    description: 'Calculate the least common multiple of two integers.',
    hint: 'Use LCM(a, b) = abs((a / GCD(a, b)) * b) and handle zero.',
    starterCode: `<?php
// Define gcd and lcm functions and echo lcm(12, 18)
?>`,
    solutionCode: `<?php
function gcdValue(int $a, int $b): int {
    while ($b != 0) {
        [$a, $b] = [$b, $a % $b];
    }

    return abs($a);
}

function lcm(int $a, int $b): int {
    if ($a == 0 || $b == 0) {
        return 0;
    }

    return abs(intdiv($a, gcdValue($a, $b)) * $b);
}

echo lcm(12, 18);
?>`,
    expectedOutput: '36',
    explanation: 'LCM(12, 18) = (12 * 18) / 6 = 36.',
  },
  {
    id: 'php_code_47',
    number: 47,
    category: 'Null Coalescing',
    level: 'Functions & OOP',
    title: 'Work with Nullable Values',
    description: 'Store a name that may be null. Display the name if it exists; otherwise, display a default message.',
    hint: 'Use the null coalescing operator ??.',
    starterCode: `<?php
$name = null;
// Use ?? operator to echo $name or "Name not provided"
?>`,
    solutionCode: `<?php
$name = null;

echo $name ?? "Name not provided";
?>`,
    expectedOutput: 'Name not provided',
    explanation: 'The null coalescing operator ?? returns the right-hand operand when $name is null.',
  },
  {
    id: 'php_code_48',
    number: 48,
    category: 'Classes & OOP',
    level: 'Functions & OOP',
    title: 'Create a Student Class',
    description: "Create a class with student name and marks, then display the student's details.",
    hint: 'Use a constructor and $this to access object properties.',
    starterCode: `<?php
// Define class Student with constructor property promotion and display() method
// Instantiate Student("Kavya", 90) and call display()
?>`,
    solutionCode: `<?php
class Student {
    public function __construct(
        public string $name,
        public int $marks
    ) {}

    public function display(): void {
        echo "Name: {$this->name}\\n";
        echo "Marks: {$this->marks}";
    }
}

$student = new Student("Kavya", 90);
$student->display();
?>`,
    expectedOutput: `Name: Kavya
Marks: 90`,
    explanation: 'PHP 8.0+ constructor property promotion defines and assigns class fields directly.',
  },
  {
    id: 'php_code_49',
    number: 49,
    category: 'Classes & Encapsulation',
    level: 'Functions & OOP',
    title: 'Create a Bank Account Class',
    description: 'Create a bank account that supports deposits and withdrawals without allowing the balance to become negative.',
    hint: 'Keep the balance private and validate transaction amounts.',
    starterCode: `<?php
// Define class BankAccount with deposit, withdraw, and getBalance methods
// Instantiate with 1000, deposit 500, withdraw 200, and echo balance
?>`,
    solutionCode: `<?php
class BankAccount {
    private float $balance;

    public function __construct(float $balance = 0) {
        $this->balance = max(0, $balance);
    }

    public function deposit(float $amount): void {
        if ($amount > 0) {
            $this->balance += $amount;
        }
    }

    public function withdraw(float $amount): bool {
        if ($amount <= 0 || $amount > $this->balance) {
            return false;
        }

        $this->balance -= $amount;
        return true;
    }

    public function getBalance(): float {
        return $this->balance;
    }
}

$account = new BankAccount(1000);
$account->deposit(500);
$account->withdraw(200);

echo $account->getBalance();
?>`,
    expectedOutput: '1300',
    explanation: 'Encapsulating $balance prevents unauthorized manipulation while verifying withdrawals.',
  },
  {
    id: 'php_code_50',
    number: 50,
    category: 'Interfaces',
    level: 'Functions & OOP',
    title: 'Implement an Interface',
    description: 'Create a Shape interface with an area() method. Implement it in a rectangle class.',
    hint: 'Use interface and implements.',
    starterCode: `<?php
// Define interface Shape and class Rectangle implements Shape
// Instantiate Rectangle(10, 5) and echo area()
?>`,
    solutionCode: `<?php
interface Shape {
    public function area(): float;
}

class Rectangle implements Shape {
    public function __construct(
        private float $width,
        private float $height
    ) {}

    public function area(): float {
        return $this->width * $this->height;
    }
}

$rectangle = new Rectangle(10, 5);
echo $rectangle->area();
?>`,
    expectedOutput: '50',
    explanation: 'The Rectangle class implements the Shape contract with formula $width * $height.',
  },

  // ==========================================
  // LEVEL 6: ADVANCED PHP (51–56)
  // ==========================================
  {
    id: 'php_code_51',
    number: 51,
    category: 'Functional Programming',
    level: 'Advanced PHP',
    title: 'Use Array Functions',
    description: 'Given an array, select even numbers and square them.',
    hint: 'Combine array_filter() and array_map().',
    starterCode: `<?php
$numbers = [1, 2, 3, 4, 5, 6];
// Filter even numbers, square them with array_map, and print_r re-indexed array
?>`,
    solutionCode: `<?php
$numbers = [1, 2, 3, 4, 5, 6];

$even = array_filter(
    $numbers,
    fn($n) => $n % 2 === 0
);

$squared = array_map(
    fn($n) => $n * $n,
    $even
);

print_r(array_values($squared));
?>`,
    expectedOutput: `Array
(
    [0] => 4
    [1] => 16
    [2] => 36
)`,
    explanation: 'Short arrow functions fn($n) => ... filter even numbers [2, 4, 6] and square them to [4, 16, 36].',
  },
  {
    id: 'php_code_52',
    number: 52,
    category: 'Algorithms',
    level: 'Advanced PHP',
    title: 'Implement Binary Search',
    description: 'Find the index of a target in a sorted array. Return -1 if it is not found.',
    hint: 'Repeatedly divide the search range in half.',
    starterCode: `<?php
// Define binarySearch(array $arr, int $target): int
// Search for 40 in [10, 20, 30, 40, 50] and echo index
?>`,
    solutionCode: `<?php
function binarySearch(array $arr, int $target): int {
    $low = 0;
    $high = count($arr) - 1;

    while ($low <= $high) {
        $mid = intdiv($low + $high, 2);

        if ($arr[$mid] === $target) {
            return $mid;
        } elseif ($arr[$mid] < $target) {
            $low = $mid + 1;
        } else {
            $high = $mid - 1;
        }
    }

    return -1;
}

echo binarySearch([10, 20, 30, 40, 50], 40);
?>`,
    expectedOutput: '3',
    explanation: 'Binary search finds 40 at index 3 in logarithmic O(log n) time.',
  },
  {
    id: 'php_code_53',
    number: 53,
    category: 'Sorting Algorithms',
    level: 'Advanced PHP',
    title: 'Implement Bubble Sort',
    description: 'Sort an array in ascending order without using PHP\'s built-in sorting functions.',
    hint: 'Compare adjacent elements and swap them when needed.',
    starterCode: `<?php
// Define bubbleSort(array $arr): array
// Sort [5, 2, 8, 1, 3] and print_r result
?>`,
    solutionCode: `<?php
function bubbleSort(array $arr): array {
    $n = count($arr);

    for ($i = 0; $i < $n - 1; $i++) {
        for ($j = 0; $j < $n - 1 - $i; $j++) {
            if ($arr[$j] > $arr[$j + 1]) {
                [$arr[$j], $arr[$j + 1]] =
                    [$arr[$j + 1], $arr[$j]];
            }
        }
    }

    return $arr;
}

print_r(bubbleSort([5, 2, 8, 1, 3]));
?>`,
    expectedOutput: `Array
(
    [0] => 1
    [1] => 2
    [2] => 3
    [3] => 5
    [4] => 8
)`,
    explanation: 'Array destructuring [$a, $b] = [$b, $a] swaps adjacent inversions.',
  },
  {
    id: 'php_code_54',
    number: 54,
    category: 'Hashing & Algorithms',
    level: 'Advanced PHP',
    title: 'Solve the Two Sum Problem',
    description: 'Find two distinct elements whose sum equals a target and return their indexes.',
    hint: 'Store previously visited values and indexes in an associative array.',
    starterCode: `<?php
// Define twoSum(array $numbers, int $target): array
// Find indexes summing to 9 in [2, 7, 11, 15] and print_r
?>`,
    solutionCode: `<?php
function twoSum(array $numbers, int $target): array {
    $seen = [];

    foreach ($numbers as $index => $number) {
        $complement = $target - $number;

        if (array_key_exists($complement, $seen)) {
            return [$seen[$complement], $index];
        }

        $seen[$number] = $index;
    }

    return [];
}

print_r(twoSum([2, 7, 11, 15], 9));
?>`,
    expectedOutput: `Array
(
    [0] => 0
    [1] => 1
)`,
    explanation: 'Hash map lookups find that 2 + 7 = 9 at indices [0, 1] in linear O(n) time.',
  },
  {
    id: 'php_code_55',
    number: 55,
    category: 'Data Structures',
    level: 'Advanced PHP',
    title: 'Implement a Stack',
    description: 'Build a stack supporting push, pop, and peek. A stack follows last-in, first-out (LIFO).',
    hint: 'Use an array with array_push() and array_pop().',
    starterCode: `<?php
// Define class Stack with push, pop, and peek
// Push 10, 20 and echo peek() followed by pop()
?>`,
    solutionCode: `<?php
class Stack {
    private array $items = [];

    public function push(mixed $value): void {
        $this->items[] = $value;
    }

    public function pop(): mixed {
        return array_pop($this->items);
    }

    public function peek(): mixed {
        if (empty($this->items)) {
            return null;
        }

        return $this->items[array_key_last($this->items)];
    }
}

$stack = new Stack();
$stack->push(10);
$stack->push(20);

echo $stack->peek() . "\\n";
echo $stack->pop();
?>`,
    expectedOutput: `20
20`,
    explanation: 'array_pop() and array_key_last() provide standard LIFO stack semantics.',
  },
  {
    id: 'php_code_56',
    number: 56,
    category: 'Error Handling',
    level: 'Advanced PHP',
    title: 'Handle Exceptions',
    description: 'Write a division function that throws an exception when the denominator is zero.',
    hint: 'Use throw, try, and catch.',
    starterCode: `<?php
// Define divide(float $a, float $b): float throwing InvalidArgumentException on zero
// Call inside try-catch and echo result
?>`,
    solutionCode: `<?php
function divide(float $a, float $b): float {
    if ($b == 0) {
        throw new InvalidArgumentException(
            "Cannot divide by zero"
        );
    }

    return $a / $b;
}

try {
    echo divide(10, 2);
} catch (InvalidArgumentException $e) {
    echo $e->getMessage();
}
?>`,
    expectedOutput: '5',
    explanation: 'try-catch block handles custom exception throwing without terminating the script.',
  },

  // ==========================================
  // LEVEL 7: MINI PROJECTS (57–60)
  // ==========================================
  {
    id: 'php_code_57',
    number: 57,
    category: 'Mini Projects',
    level: 'Mini Projects',
    title: 'To-Do List Application',
    description: 'Create a simple to-do list that lets users add tasks, mark tasks as completed, and display all tasks.',
    hint: 'Store tasks as associative arrays. This example keeps tasks in memory while the script runs.',
    starterCode: `<?php
// Implement addTask, completeTask, and showTasks functions
?>`,
    solutionCode: `<?php
$tasks = [];

function addTask(array &$tasks, string $title): void {
    $tasks[] = [
        "title" => $title,
        "completed" => false
    ];
}

function completeTask(array &$tasks, int $index): void {
    if (isset($tasks[$index])) {
        $tasks[$index]["completed"] = true;
    }
}

function showTasks(array $tasks): void {
    foreach ($tasks as $task) {
        $status = $task["completed"] ? "Done" : "Pending";
        echo $task["title"] . " - " . $status . "\\n";
    }
}

addTask($tasks, "Learn PHP");
addTask($tasks, "Practise coding");
completeTask($tasks, 0);
showTasks($tasks);
?>`,
    expectedOutput: `Learn PHP - Done
Practise coding - Pending`,
    explanation: 'Pass-by-reference (array &$tasks) allows functions to mutate task lists in place.',
  },
  {
    id: 'php_code_58',
    number: 58,
    category: 'Mini Projects',
    level: 'Mini Projects',
    title: 'Expense Tracker',
    description: 'Build an application that records expenses, displays each expense, and calculates total spending.',
    hint: 'Store each expense as an array and use array_sum().',
    starterCode: `<?php
// Implement addExpense and showExpenses functions
?>`,
    solutionCode: `<?php
$expenses = [];

function addExpense(
    array &$expenses,
    string $title,
    float $amount
): void {
    if ($amount <= 0) {
        return;
    }

    $expenses[] = [
        "title" => $title,
        "amount" => $amount
    ];
}

function showExpenses(array $expenses): void {
    foreach ($expenses as $expense) {
        echo $expense["title"] . ": ₹" .
            number_format($expense["amount"], 2) . "\\n";
    }

    $amounts = array_column($expenses, "amount");
    $total = array_sum($amounts);

    echo "Total: ₹" . number_format($total, 2);
}

addExpense($expenses, "Food", 150);
addExpense($expenses, "Travel", 80);
showExpenses($expenses);
?>`,
    expectedOutput: `Food: ₹150.00
Travel: ₹80.00
Total: ₹230.00`,
    explanation: 'array_column extracts "amount" keys across records, and array_sum calculates the aggregate.',
  },
  {
    id: 'php_code_59',
    number: 59,
    category: 'Mini Projects',
    level: 'Mini Projects',
    title: 'Contact Book',
    description: 'Create a contact book that stores names and phone numbers and lets users search for a contact.',
    hint: 'Use an associative array where the contact name is the key.',
    starterCode: `<?php
// Implement addContact and searchContact functions
?>`,
    solutionCode: `<?php
$contacts = [];

function addContact(
    array &$contacts,
    string $name,
    string $phone
): void {
    $contacts[strtolower($name)] = [
        "name" => $name,
        "phone" => $phone
    ];
}

function searchContact(
    array $contacts,
    string $name
): void {
    $key = strtolower($name);

    if (isset($contacts[$key])) {
        echo $contacts[$key]["name"] . ": " .
            $contacts[$key]["phone"];
    } else {
        echo "Contact not found";
    }
}

addContact($contacts, "Kavya", "9876543210");
searchContact($contacts, "Kavya");
?>`,
    expectedOutput: 'Kavya: 9876543210',
    explanation: 'Case-insensitive hashing with strtolower() provides instant O(1) contact lookup.',
  },
  {
    id: 'php_code_60',
    number: 60,
    category: 'Mini Projects',
    level: 'Mini Projects',
    title: 'Student Registration and Marks System',
    description: 'Create a system that stores student names and marks, calculates their average, and assigns a grade.',
    hint: 'Use an associative array, array_sum(), and conditional statements.',
    starterCode: `<?php
// Loop through $students array, calculate average and grade, and echo details
?>`,
    solutionCode: `<?php
$students = [
    "Kavya" => [85, 90, 88],
    "Ravi" => [70, 75, 80],
    "Anu" => [95, 92, 98]
];

foreach ($students as $name => $marks) {
    $average = array_sum($marks) / count($marks);

    if ($average >= 90) {
        $grade = "A";
    } elseif ($average >= 75) {
        $grade = "B";
    } elseif ($average >= 60) {
        $grade = "C";
    } else {
        $grade = "D";
    }

    echo "$name: Average = " .
        number_format($average, 2) .
        ", Grade = $grade\\n";
}
?>`,
    expectedOutput: `Kavya: Average = 87.67, Grade = B
Ravi: Average = 75.00, Grade = B
Anu: Average = 95.00, Grade = A`,
    explanation: 'Calculates floating point averages with number_format(..., 2) and assigns A, B, C, or D grades.',
  },
];
