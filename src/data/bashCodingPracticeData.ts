// Shell / Bash Coding Practice Questions (60 Comprehensive Questions across 6 Levels)
// Level 1: Basics and Conditionals (1–15)
// Level 2: Number Logic and Patterns (16–25)
// Level 3: Arrays and Data Processing (26–35)
// Level 4: String Handling (36–43)
// Level 5: Functions and Script Logic (44–50)
// Level 6: Advanced Shell/Bash Questions (51–60)

export interface BashCodingQuestion {
  id: string;
  number: number;
  category: string;
  level:
    | 'Basics & Conditionals'
    | 'Numbers & Patterns'
    | 'Arrays & Data Processing'
    | 'String Handling'
    | 'Functions & Logic'
    | 'Advanced Bash & Systems';
  title: string;
  description: string;
  hint: string;
  starterCode: string;
  solutionCode: string;
  expectedOutput: string;
  explanation: string;
}

export const BASH_CODING_PRACTICE_QUESTIONS: BashCodingQuestion[] = [
  // ==========================================
  // LEVEL 1: BASICS & CONDITIONALS (1–15)
  // ==========================================
  {
    id: 'bash_code_01',
    number: 1,
    category: 'Basics',
    level: 'Basics & Conditionals',
    title: 'Print Hello World',
    description: 'Write a Bash script that displays "Hello, World!" on the screen.',
    hint: 'Use the echo command with double quotes.',
    starterCode: `#!/bin/bash
# Write your echo command here
`,
    solutionCode: `#!/bin/bash
echo "Hello, World!"`,
    expectedOutput: `Hello, World!`,
    explanation: 'The echo command in Bash outputs the specified string followed by a newline.',
  },
  {
    id: 'bash_code_02',
    number: 2,
    category: 'Variables',
    level: 'Basics & Conditionals',
    title: 'Display Your Name',
    description: 'Store your name in a variable and display it formatted as "My name is <name>".',
    hint: 'Assign a value using = (no spaces around =) and access it using $name.',
    starterCode: `#!/bin/bash
# Declare variable and print greeting
`,
    solutionCode: `#!/bin/bash
name="Kavya"
echo "My name is $name"`,
    expectedOutput: `My name is Kavya`,
    explanation: 'Bash variables are referenced with the dollar sign $ prefix inside double quotes for parameter expansion.',
  },
  {
    id: 'bash_code_03',
    number: 3,
    category: 'Arithmetic',
    level: 'Basics & Conditionals',
    title: 'Add Two Numbers',
    description: 'Store two integers (e.g. 10 and 20) and print their sum.',
    hint: 'Use arithmetic expansion $((a + b)).',
    starterCode: `#!/bin/bash
a=10
b=20
# Compute sum and print
`,
    solutionCode: `#!/bin/bash
a=10
b=20
sum=$((a + b))
echo "Sum: $sum"`,
    expectedOutput: `Sum: 30`,
    explanation: 'The $((expression)) syntax performs 64-bit integer arithmetic in modern Bash.',
  },
  {
    id: 'bash_code_04',
    number: 4,
    category: 'Arithmetic',
    level: 'Basics & Conditionals',
    title: 'Perform Arithmetic Operations',
    description: 'Given numbers 20 and 5, perform addition, subtraction, multiplication, and integer division.',
    hint: 'Use Bash arithmetic expansion $(( )) for each operation.',
    starterCode: `#!/bin/bash
a=20
b=5
# Print addition, subtraction, multiplication, and division
`,
    solutionCode: `#!/bin/bash
a=20
b=5

echo "Addition: $((a + b))"
echo "Subtraction: $((a - b))"
echo "Multiplication: $((a * b))"
echo "Division: $((a / b))"`,
    expectedOutput: `Addition: 25
Subtraction: 15
Multiplication: 100
Division: 4`,
    explanation: 'Standard operators +, -, *, and / operate on integer values inside $(( )).',
  },
  {
    id: 'bash_code_05',
    number: 5,
    category: 'Conditionals',
    level: 'Basics & Conditionals',
    title: 'Check Even or Odd',
    description: 'Determine whether an integer (e.g. 7) is even or odd using the remainder operator.',
    hint: 'Check the remainder using % inside if (( n % 2 == 0 )).',
    starterCode: `#!/bin/bash
n=7
# Check if n is even or odd
`,
    solutionCode: `#!/bin/bash
n=7

if (( n % 2 == 0 )); then
    echo "Even"
else
    echo "Odd"
fi`,
    expectedOutput: `Odd`,
    explanation: 'The (( ... )) compound command allows arithmetic evaluations and C-style equality comparison ==.',
  },
  {
    id: 'bash_code_06',
    number: 6,
    category: 'Conditionals',
    level: 'Basics & Conditionals',
    title: 'Find the Largest of Two Numbers',
    description: 'Compare two integers (15 and 25) and print which one is larger.',
    hint: 'Use if (( a > b )) and print formatted message.',
    starterCode: `#!/bin/bash
a=15
b=25
# Compare a and b
`,
    solutionCode: `#!/bin/bash
a=15
b=25

if (( a > b )); then
    echo "$a is larger"
else
    echo "$b is larger"
fi`,
    expectedOutput: `25 is larger`,
    explanation: 'Branching using if-else evaluates the conditional expression inside (( )).',
  },
  {
    id: 'bash_code_07',
    number: 7,
    category: 'Conditionals',
    level: 'Basics & Conditionals',
    title: 'Find the Largest of Three Numbers',
    description: 'Compare three numbers (10, 30, and 20) and find the greatest among them.',
    hint: 'Use if, elif, and else with logical AND && inside arithmetic tests.',
    starterCode: `#!/bin/bash
a=10
b=30
c=20
# Find and print the largest number
`,
    solutionCode: `#!/bin/bash
a=10
b=30
c=20

if (( a >= b && a >= c )); then
    echo "$a is largest"
elif (( b >= c )); then
    echo "$b is largest"
else
    echo "$c is largest"
fi`,
    expectedOutput: `30 is largest`,
    explanation: 'Multiple branches using elif allow checking combined boundary conditions.',
  },
  {
    id: 'bash_code_08',
    number: 8,
    category: 'Conditionals',
    level: 'Basics & Conditionals',
    title: 'Check Positive, Negative, or Zero',
    description: 'Classify an integer (-5) as positive, negative, or zero.',
    hint: 'Compare the number with zero using > and <.',
    starterCode: `#!/bin/bash
n=-5
# Classify n as Positive, Negative, or Zero
`,
    solutionCode: `#!/bin/bash
n=-5

if (( n > 0 )); then
    echo "Positive"
elif (( n < 0 )); then
    echo "Negative"
else
    echo "Zero"
fi`,
    expectedOutput: `Negative`,
    explanation: 'Evaluates negative, positive, or neutral integer state using arithmetic conditionals.',
  },
  {
    id: 'bash_code_09',
    number: 9,
    category: 'Variables',
    level: 'Basics & Conditionals',
    title: 'Swap Two Variables',
    description: 'Exchange the values of two variables (a=10, b=20) using a temporary variable.',
    hint: 'Use temp=$a, a=$b, b=$temp.',
    starterCode: `#!/bin/bash
a=10
b=20
# Swap values using temp variable
`,
    solutionCode: `#!/bin/bash
a=10
b=20

temp=$a
a=$b
b=$temp

echo "a=$a, b=$b"`,
    expectedOutput: `a=20, b=10`,
    explanation: 'Standard three-step variable swap preserving values without loss.',
  },
  {
    id: 'bash_code_10',
    number: 10,
    category: 'Arithmetic',
    level: 'Basics & Conditionals',
    title: 'Calculate Simple Interest',
    description: 'Calculate simple interest using principal=1000, rate=5, and time=2 years. Format with 2 decimal places using bc or awk.',
    hint: 'Formula: (principal * rate * time) / 100. Use echo "scale=2; ..." | bc.',
    starterCode: `#!/bin/bash
p=1000
r=5
t=2
# Compute and print interest
`,
    solutionCode: `#!/bin/bash
p=1000
r=5
t=2

interest=$(echo "scale=2; $p * $r * $t / 100" | bc)
echo "Simple interest: $interest"`,
    expectedOutput: `Simple interest: 100.00`,
    explanation: 'bc is the arbitrary-precision calculator language used in Bash for decimal floating-point arithmetic.',
  },
  {
    id: 'bash_code_11',
    number: 11,
    category: 'Loops',
    level: 'Basics & Conditionals',
    title: 'Print a Multiplication Table',
    description: 'Display the multiplication table of a number (5) from 1 to 10.',
    hint: 'Use a C-style for loop: for ((i=1; i<=10; i++)).',
    starterCode: `#!/bin/bash
n=5
# Print multiplication table for 5 from 1 to 10
`,
    solutionCode: `#!/bin/bash
n=5

for ((i=1; i<=10; i++)); do
    echo "$n x $i = $((n * i))"
done`,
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
    explanation: 'Bash supports C-style 3-expression for loops for iteration with counters.',
  },
  {
    id: 'bash_code_12',
    number: 12,
    category: 'Loops',
    level: 'Basics & Conditionals',
    title: 'Sum of Natural Numbers',
    description: 'Calculate the sum of first n natural numbers (e.g. n=10).',
    hint: 'Initialize sum=0 and accumulate each i in a loop.',
    starterCode: `#!/bin/bash
n=10
sum=0
# Loop from 1 to n and accumulate
`,
    solutionCode: `#!/bin/bash
n=10
sum=0

for ((i=1; i<=n; i++)); do
    sum=$((sum + i))
done

echo "Sum: $sum"`,
    expectedOutput: `Sum: 55`,
    explanation: 'Iterative accumulation calculates the sum of numbers from 1 to 10 = 55.',
  },
  {
    id: 'bash_code_13',
    number: 13,
    category: 'Loops',
    level: 'Basics & Conditionals',
    title: 'Find Factorial',
    description: 'Calculate the factorial of a non-negative integer (e.g. 5! = 120).',
    hint: 'Multiply numbers from 1 through n in a loop.',
    starterCode: `#!/bin/bash
n=5
fact=1
# Calculate factorial and print
`,
    solutionCode: `#!/bin/bash
n=5
fact=1

for ((i=1; i<=n; i++)); do
    fact=$((fact * i))
done

echo "Factorial: $fact"`,
    expectedOutput: `Factorial: 120`,
    explanation: 'Factorial of 5 is 1 * 2 * 3 * 4 * 5 = 120.',
  },
  {
    id: 'bash_code_14',
    number: 14,
    category: 'Conditionals',
    level: 'Basics & Conditionals',
    title: 'Check a Leap Year',
    description: 'Determine whether a given year (2024) is a leap year.',
    hint: 'A year is a leap year if (year % 400 == 0) or (year % 4 == 0 and year % 100 != 0).',
    starterCode: `#!/bin/bash
year=2024
# Check leap year condition
`,
    solutionCode: `#!/bin/bash
year=2024

if (( year % 400 == 0 || (year % 4 == 0 && year % 100 != 0) )); then
    echo "Leap year"
else
    echo "Not a leap year"
fi`,
    expectedOutput: `Leap year`,
    explanation: '2024 is divisible by 4 and not by 100, which satisfies the Gregorian leap year rule.',
  },
  {
    id: 'bash_code_15',
    number: 15,
    category: 'Control Flow',
    level: 'Basics & Conditionals',
    title: 'Create a Simple Calculator',
    description: 'Perform addition, subtraction, multiplication, or division based on an operator string using case.',
    hint: 'Use case "$op" in ... esac with pattern matching and check for division by zero.',
    starterCode: `#!/bin/bash
a=20
b=5
op="/"
# Handle operator using case statement
`,
    solutionCode: `#!/bin/bash
a=20
b=5
op="/"

case "$op" in
    "+") echo "$((a + b))" ;;
    "-") echo "$((a - b))" ;;
    "*") echo "$((a * b))" ;;
    "/")
        if (( b != 0 )); then
            echo "$((a / b))"
        else
            echo "Cannot divide by zero"
        fi
        ;;
    *) echo "Invalid operator" ;;
esac`,
    expectedOutput: `4`,
    explanation: 'The case ... in pattern matching construct in Bash provides efficient multi-way branching.',
  },

  // ==========================================
  // LEVEL 2: NUMBER LOGIC & PATTERNS (16–25)
  // ==========================================
  {
    id: 'bash_code_16',
    number: 16,
    category: 'Number Logic',
    level: 'Numbers & Patterns',
    title: 'Reverse a Number',
    description: 'Reverse the digits of an integer. Example: 1234 becomes 4321.',
    hint: 'Extract the last digit using % 10, shift reversed by * 10, and divide original by 10.',
    starterCode: `#!/bin/bash
n=1234
rev=0
# Reverse the digits using a while loop
`,
    solutionCode: `#!/bin/bash
n=1234
rev=0

while (( n > 0 )); do
    digit=$((n % 10))
    rev=$((rev * 10 + digit))
    n=$((n / 10))
done

echo "$rev"`,
    expectedOutput: `4321`,
    explanation: 'Repeatedly extracting the least significant digit via modulo 10 and multiplying by 10 reverses numeric digits.',
  },
  {
    id: 'bash_code_17',
    number: 17,
    category: 'Number Logic',
    level: 'Numbers & Patterns',
    title: 'Count the Digits',
    description: 'Count the number of digits in a positive integer (e.g. 12345 has 5 digits).',
    hint: 'Divide the number by 10 in a loop while incrementing a counter.',
    starterCode: `#!/bin/bash
n=12345
count=0
# Count digits in n
`,
    solutionCode: `#!/bin/bash
n=12345
count=0

if (( n == 0 )); then
    count=1
fi

while (( n > 0 )); do
    count=$((count + 1))
    n=$((n / 10))
done

echo "Digits: $count"`,
    expectedOutput: `Digits: 5`,
    explanation: 'Dividing by 10 truncates the last digit until the number reaches zero.',
  },
  {
    id: 'bash_code_18',
    number: 18,
    category: 'Number Logic',
    level: 'Numbers & Patterns',
    title: 'Find the Sum of Digits',
    description: 'Calculate the sum of all digits in an integer (e.g. 1234 -> 1 + 2 + 3 + 4 = 10).',
    hint: 'Add n % 10 to sum, then divide n by 10.',
    starterCode: `#!/bin/bash
n=1234
sum=0
# Add digits of n
`,
    solutionCode: `#!/bin/bash
n=1234
sum=0

while (( n > 0 )); do
    sum=$((sum + n % 10))
    n=$((n / 10))
done

echo "Sum: $sum"`,
    expectedOutput: `Sum: 10`,
    explanation: 'Sum of digits 1 + 2 + 3 + 4 is equal to 10.',
  },
  {
    id: 'bash_code_19',
    number: 19,
    category: 'Number Logic',
    level: 'Numbers & Patterns',
    title: 'Check a Palindrome Number',
    description: 'Check whether a number reads the same forwards and backwards (e.g. 121).',
    hint: 'Reverse the number and compare with the stored original value.',
    starterCode: `#!/bin/bash
n=121
original=$n
rev=0
# Check if n is a palindrome
`,
    solutionCode: `#!/bin/bash
n=121
original=$n
rev=0

while (( n > 0 )); do
    rev=$((rev * 10 + n % 10))
    n=$((n / 10))
done

if (( original == rev )); then
    echo "Palindrome"
else
    echo "Not palindrome"
fi`,
    expectedOutput: `Palindrome`,
    explanation: '121 reversed is 121, matching the original value.',
  },
  {
    id: 'bash_code_20',
    number: 20,
    category: 'Number Logic',
    level: 'Numbers & Patterns',
    title: 'Check an Armstrong Number',
    description: 'Check whether a number equals the sum of its digits each raised to the power of the number of digits (e.g. 153 = 1³ + 5³ + 3³).',
    hint: 'Find the digit count using \${#n}, then sum digit^count.',
    starterCode: `#!/bin/bash
n=153
original=$n
# Check if n is an Armstrong number
`,
    solutionCode: `#!/bin/bash
n=153
original=$n
digits=\${#n}
sum=0

while (( n > 0 )); do
    digit=$((n % 10))
    power=1

    for ((i=1; i<=digits; i++)); do
        power=$((power * digit))
    done

    sum=$((sum + power))
    n=$((n / 10))
done

if (( original == sum )); then
    echo "Armstrong number"
else
    echo "Not Armstrong"
fi`,
    expectedOutput: `Armstrong number`,
    explanation: '1^3 + 5^3 + 3^3 = 1 + 125 + 27 = 153, confirming it is an Armstrong number.',
  },
  {
    id: 'bash_code_21',
    number: 21,
    category: 'Number Logic',
    level: 'Numbers & Patterns',
    title: 'Check a Prime Number',
    description: 'Determine whether an integer (e.g. 17) is a prime number.',
    hint: 'Check for divisors from 2 while i*i <= n.',
    starterCode: `#!/bin/bash
n=17
# Determine if n is prime
`,
    solutionCode: `#!/bin/bash
n=17
prime=1

if (( n < 2 )); then
    prime=0
else
    for ((i=2; i*i<=n; i++)); do
        if (( n % i == 0 )); then
            prime=0
            break
        fi
    done
fi

if (( prime )); then
    echo "Prime"
else
    echo "Not prime"
fi`,
    expectedOutput: `Prime`,
    explanation: '17 has no positive divisors other than 1 and 17, so it is prime.',
  },
  {
    id: 'bash_code_22',
    number: 22,
    category: 'Number Logic',
    level: 'Numbers & Patterns',
    title: 'Print Prime Numbers in a Range',
    description: 'Print all prime numbers from 1 to 50 on a single line separated by spaces.',
    hint: 'Use nested loops: outer loop for n in 2..50, inner loop to test factors.',
    starterCode: `#!/bin/bash
# Print primes between 2 and 50
`,
    solutionCode: `#!/bin/bash
for ((n=2; n<=50; n++)); do
    prime=1

    for ((i=2; i*i<=n; i++)); do
        if (( n % i == 0 )); then
            prime=0
            break
        fi
    done

    if (( prime )); then
        echo -n "$n "
    fi
done
echo`,
    expectedOutput: `2 3 5 7 11 13 17 19 23 29 31 37 41 43 47 `,
    explanation: 'Tests each integer between 2 and 50 and outputs those with prime status.',
  },
  {
    id: 'bash_code_23',
    number: 23,
    category: 'Number Logic',
    level: 'Numbers & Patterns',
    title: 'Generate the Fibonacci Series',
    description: 'Print the first 10 numbers in the Fibonacci sequence separated by spaces.',
    hint: 'Start with a=0, b=1. At each step print a and set next=$((a + b)).',
    starterCode: `#!/bin/bash
a=0
b=1
# Print first 10 Fibonacci terms
`,
    solutionCode: `#!/bin/bash
a=0
b=1

for ((i=1; i<=10; i++)); do
    echo -n "$a "
    next=$((a + b))
    a=$b
    b=$next
done
echo`,
    expectedOutput: `0 1 1 2 3 5 8 13 21 34 `,
    explanation: 'Generates terms by summing the two previous values: 0, 1, 1, 2, 3, 5, 8, 13, 21, 34.',
  },
  {
    id: 'bash_code_24',
    number: 24,
    category: 'Patterns',
    level: 'Numbers & Patterns',
    title: 'Print a Star Triangle',
    description: 'Print a 5-row right-angled triangle using asterisks (* ).',
    hint: 'Use nested loops: outer from 1 to 5, inner from 1 to i with echo -n "* ".',
    starterCode: `#!/bin/bash
# Nested loops to print star triangle
`,
    solutionCode: `#!/bin/bash
for ((i=1; i<=5; i++)); do
    for ((j=1; j<=i; j++)); do
        echo -n "* "
    done
    echo
done`,
    expectedOutput: `* 
* * 
* * * 
* * * * 
* * * * * `,
    explanation: 'Each line i contains i stars followed by a space, finished with a newline.',
  },
  {
    id: 'bash_code_25',
    number: 25,
    category: 'Patterns',
    level: 'Numbers & Patterns',
    title: 'Print a Number Triangle',
    description: 'Print a 5-row triangle where row i contains numbers from 1 up to i.',
    hint: 'Use nested loops: inner loop prints $j followed by a space.',
    starterCode: `#!/bin/bash
# Nested loops to print number triangle
`,
    solutionCode: `#!/bin/bash
for ((i=1; i<=5; i++)); do
    for ((j=1; j<=i; j++)); do
        echo -n "$j "
    done
    echo
done`,
    expectedOutput: `1 
1 2 
1 2 3 
1 2 3 4 
1 2 3 4 5 `,
    explanation: 'Produces an incremental number triangle pattern using loop index j.',
  },

  // ==========================================
  // LEVEL 3: ARRAYS & DATA PROCESSING (26–35)
  // ==========================================
  {
    id: 'bash_code_26',
    number: 26,
    category: 'Arrays',
    level: 'Arrays & Data Processing',
    title: 'Find the Largest Element in an Array',
    description: 'Find the greatest integer in array (12 45 7 89 23) without using external sorting tools.',
    hint: 'Initialize largest=\${arr[0]} and iterate through "\${arr[@]}".',
    starterCode: `#!/bin/bash
arr=(12 45 7 89 23)
# Find largest element
`,
    solutionCode: `#!/bin/bash
arr=(12 45 7 89 23)
largest=\${arr[0]}

for n in "\${arr[@]}"; do
    if (( n > largest )); then
        largest=$n
    fi
done

echo "Largest: $largest"`,
    expectedOutput: `Largest: 89`,
    explanation: 'Scans the array once in linear O(n) time, updating the maximum seen.',
  },
  {
    id: 'bash_code_27',
    number: 27,
    category: 'Arrays',
    level: 'Arrays & Data Processing',
    title: 'Find the Smallest Element',
    description: 'Find the minimum value in array (12 45 7 89 23).',
    hint: 'Initialize smallest with the first element and compare each element.',
    starterCode: `#!/bin/bash
arr=(12 45 7 89 23)
# Find smallest element
`,
    solutionCode: `#!/bin/bash
arr=(12 45 7 89 23)
smallest=\${arr[0]}

for n in "\${arr[@]}"; do
    if (( n < smallest )); then
        smallest=$n
    fi
done

echo "Smallest: $smallest"`,
    expectedOutput: `Smallest: 7`,
    explanation: 'Finds the smallest element 7 by traversing array elements.',
  },
  {
    id: 'bash_code_28',
    number: 28,
    category: 'Arrays',
    level: 'Arrays & Data Processing',
    title: 'Calculate the Array Average',
    description: 'Calculate the average of array (10 20 30 40) formatted to 2 decimal places.',
    hint: 'Sum elements, count with \${#arr[@]}, and compute using awk or bc.',
    starterCode: `#!/bin/bash
arr=(10 20 30 40)
# Sum elements and print average to 2 decimal places
`,
    solutionCode: `#!/bin/bash
arr=(10 20 30 40)
sum=0

for n in "\${arr[@]}"; do
    sum=$((sum + n))
done

count=\${#arr[@]}
awk -v s="$sum" -v c="$count" \\
    'BEGIN {printf "Average: %.2f\\n", s/c}'`,
    expectedOutput: `Average: 25.00`,
    explanation: 'Total sum is 100 divided by 4 elements = 25.00.',
  },
  {
    id: 'bash_code_29',
    number: 29,
    category: 'Arrays',
    level: 'Arrays & Data Processing',
    title: 'Find the Second-Largest Distinct Element',
    description: 'Find the second-largest distinct number in (10 40 20 40 30).',
    hint: 'Track largest and second largest separately in a single pass.',
    starterCode: `#!/bin/bash
arr=(10 40 20 40 30)
# Find second-largest distinct number
`,
    solutionCode: `#!/bin/bash
arr=(10 40 20 40 30)
largest=-999999999
second=-999999999

for n in "\${arr[@]}"; do
    if (( n > largest )); then
        second=$largest
        largest=$n
    elif (( n < largest && n > second )); then
        second=$n
    fi
done

if (( second == -999999999 )); then
    echo "No second-largest distinct value"
else
    echo "Second largest: $second"
fi`,
    expectedOutput: `Second largest: 30`,
    explanation: 'Handles duplicate maximum 40 correctly to identify distinct second largest 30.',
  },
  {
    id: 'bash_code_30',
    number: 30,
    category: 'Arrays',
    level: 'Arrays & Data Processing',
    title: 'Reverse an Array',
    description: 'Display the elements of array (1 2 3 4 5) in reverse order on a single line.',
    hint: 'Loop backward using index from \${#arr[@]}-1 down to 0.',
    starterCode: `#!/bin/bash
arr=(1 2 3 4 5)
# Print array in reverse order
`,
    solutionCode: `#!/bin/bash
arr=(1 2 3 4 5)

for ((i=\${#arr[@]}-1; i>=0; i--)); do
    echo -n "\${arr[i]} "
done
echo`,
    expectedOutput: `5 4 3 2 1 `,
    explanation: 'Iterating indices from length - 1 down to 0 reverses the array.',
  },
  {
    id: 'bash_code_31',
    number: 31,
    category: 'Arrays',
    level: 'Arrays & Data Processing',
    title: 'Sort an Array',
    description: 'Sort integers (5 2 8 1 3) in ascending order using printf and sort -n.',
    hint: 'Print one number per line with printf and pipe to sort -n.',
    starterCode: `#!/bin/bash
arr=(5 2 8 1 3)
# Sort numbers ascending
`,
    solutionCode: `#!/bin/bash
arr=(5 2 8 1 3)

printf '%s\\n' "\${arr[@]}" | sort -n`,
    expectedOutput: `1
2
3
5
8`,
    explanation: 'Piping array values to the standard UNIX sort -n command sorts them numerically.',
  },
  {
    id: 'bash_code_32',
    number: 32,
    category: 'Arrays',
    level: 'Arrays & Data Processing',
    title: 'Remove Duplicate Elements',
    description: 'Print unique numbers from array (1 2 2 3 3 4) while preserving their original order.',
    hint: 'Use an associative array (declare -A seen) to remember elements already printed.',
    starterCode: `#!/bin/bash
arr=(1 2 2 3 3 4)
# Print distinct elements preserving order
`,
    solutionCode: `#!/bin/bash
arr=(1 2 2 3 3 4)
declare -A seen

for n in "\${arr[@]}"; do
    if [[ ! \${seen[$n]+exists} ]]; then
        echo -n "$n "
        seen[$n]=1
    fi
done
echo`,
    expectedOutput: `1 2 3 4 `,
    explanation: 'Bash associative array acts as a hash set for tracking visited elements.',
  },
  {
    id: 'bash_code_33',
    number: 33,
    category: 'Arrays',
    level: 'Arrays & Data Processing',
    title: 'Count Element Frequencies',
    description: 'Count how many times each number occurs in (1 2 2 3 1 2).',
    hint: 'Use declare -A freq and increment ((freq[$n]++)).',
    starterCode: `#!/bin/bash
arr=(1 2 2 3 1 2)
declare -A freq
# Count frequencies and print
`,
    solutionCode: `#!/bin/bash
arr=(1 2 2 3 1 2)
declare -A freq

for n in "\${arr[@]}"; do
    ((freq[$n]++))
done

for n in 1 2 3; do
    echo "$n occurs \${freq[$n]} times"
done`,
    expectedOutput: `1 occurs 2 times
2 occurs 3 times
3 occurs 1 times`,
    explanation: 'Maintains frequency counts of unique elements in an associative dictionary.',
  },
  {
    id: 'bash_code_34',
    number: 34,
    category: 'Arrays',
    level: 'Arrays & Data Processing',
    title: 'Merge Two Arrays',
    description: 'Combine two arrays a=(1 2 3) and b=(4 5 6) into a single merged array.',
    hint: 'Use array expansion: merged=("${a[@]}" "${b[@]}").',
    starterCode: `#!/bin/bash
a=(1 2 3)
b=(4 5 6)
# Merge arrays and print
`,
    solutionCode: `#!/bin/bash
a=(1 2 3)
b=(4 5 6)
merged=("\${a[@]}" "\${b[@]}")

echo "\${merged[@]}"`,
    expectedOutput: `1 2 3 4 5 6`,
    explanation: 'Bash allows seamless concatenation of arrays by expanding all elements.',
  },
  {
    id: 'bash_code_35',
    number: 35,
    category: 'Arrays',
    level: 'Arrays & Data Processing',
    title: 'Find Common Elements',
    description: 'Find distinct numbers that appear in both arrays a=(1 2 3 4) and b=(3 4 5 6).',
    hint: 'Store elements of b in an associative array, then check elements of a.',
    starterCode: `#!/bin/bash
a=(1 2 3 4)
b=(3 4 5 6)
# Find and print common elements
`,
    solutionCode: `#!/bin/bash
a=(1 2 3 4)
b=(3 4 5 6)
declare -A lookup
declare -A printed

for n in "\${b[@]}"; do
    lookup[$n]=1
done

for n in "\${a[@]}"; do
    if [[ \${lookup[$n]+yes} && ! \${printed[$n]+yes} ]]; then
        echo -n "$n "
        printed[$n]=1
    fi
done
echo`,
    expectedOutput: `3 4 `,
    explanation: 'Set intersection via hash lookup finds elements present in both sets: 3 and 4.',
  },

  // ==========================================
  // LEVEL 4: STRING HANDLING (36–43)
  // ==========================================
  {
    id: 'bash_code_36',
    number: 36,
    category: 'Strings',
    level: 'String Handling',
    title: 'Reverse a String',
    description: 'Reverse a string text="Bash" to produce "hsaB".',
    hint: 'Use the rev command or manual indexing.',
    starterCode: `#!/bin/bash
text="Bash"
# Reverse string and print
`,
    solutionCode: `#!/bin/bash
text="Bash"
echo "$text" | rev`,
    expectedOutput: `hsaB`,
    explanation: 'The rev utility reverses lines character by character.',
  },
  {
    id: 'bash_code_37',
    number: 37,
    category: 'Strings',
    level: 'String Handling',
    title: 'Check a String Palindrome',
    description: 'Check whether a word (e.g. "madam") reads identically forwards and backwards.',
    hint: 'Reverse the string using rev and compare with original.',
    starterCode: `#!/bin/bash
text="madam"
# Check if text is a palindrome
`,
    solutionCode: `#!/bin/bash
text="madam"
reversed=$(echo "$text" | rev)

if [[ "$text" == "$reversed" ]]; then
    echo "Palindrome"
else
    echo "Not palindrome"
fi`,
    expectedOutput: `Palindrome`,
    explanation: '"madam" matches its reversed version, confirming palindrome status.',
  },
  {
    id: 'bash_code_38',
    number: 38,
    category: 'Strings',
    level: 'String Handling',
    title: 'Count Vowels and Consonants',
    description: 'Count vowels and consonants in text="Hello Bash", ignoring whitespace and symbols.',
    hint: 'Convert to lowercase using \${text,,} and use a case match on [aeiou] vs [a-z].',
    starterCode: `#!/bin/bash
text="Hello Bash"
# Count vowels and consonants
`,
    solutionCode: `#!/bin/bash
text="Hello Bash"
text=\${text,,}
vowels=0
consonants=0

for ((i=0; i<\${#text}; i++)); do
    ch=\${text:i:1}

    case "$ch" in
        [aeiou]) ((vowels++)) ;;
        [a-z])   ((consonants++)) ;;
    esac
done

echo "Vowels: $vowels"
echo "Consonants: $consonants"`,
    expectedOutput: `Vowels: 3
Consonants: 6`,
    explanation: 'Hello Bash has 3 vowels (e, o, a) and 6 consonants (h, l, l, b, s, h).',
  },
  {
    id: 'bash_code_39',
    number: 39,
    category: 'Strings',
    level: 'String Handling',
    title: 'Count Words in a Sentence',
    description: 'Count the total number of words in sentence="Shell scripting is useful".',
    hint: 'Use wc -w with printf.',
    starterCode: `#!/bin/bash
sentence="Shell scripting is useful"
# Count words
`,
    solutionCode: `#!/bin/bash
sentence="Shell scripting is useful"
count=$(printf '%s\\n' "$sentence" | wc -w)

echo "Word count: $count"`,
    expectedOutput: `Word count: 4`,
    explanation: 'The sentence consists of 4 whitespace-delimited words.',
  },
  {
    id: 'bash_code_40',
    number: 40,
    category: 'Strings',
    level: 'String Handling',
    title: 'Convert Text to Uppercase and Lowercase',
    description: 'Display string "Hello Bash" in both all-uppercase and all-lowercase.',
    hint: 'Use Bash parameter expansions \${text^^} and \${text,,}.',
    starterCode: `#!/bin/bash
text="Hello Bash"
# Print uppercase and lowercase
`,
    solutionCode: `#!/bin/bash
text="Hello Bash"

echo "Uppercase: \${text^^}"
echo "Lowercase: \${text,,}"`,
    expectedOutput: `Uppercase: HELLO BASH
Lowercase: hello bash`,
    explanation: 'The ^^ operator converts characters to uppercase and ,, converts them to lowercase in Bash 4+.',
  },
  {
    id: 'bash_code_41',
    number: 41,
    category: 'Strings',
    level: 'String Handling',
    title: 'Find the First Non-Repeating Character',
    description: 'Find the first character that appears exactly once in "swiss".',
    hint: 'Loop through characters and check occurrences across the string.',
    starterCode: `#!/bin/bash
text="swiss"
# Find first unique character
`,
    solutionCode: `#!/bin/bash
text="swiss"
found=0

for ((i=0; i<\${#text}; i++)); do
    ch=\${text:i:1}
    count=0

    for ((j=0; j<\${#text}; j++)); do
        [[ \${text:j:1} == "$ch" ]] && ((count++))
    done

    if (( count == 1 )); then
        echo "First unique character: $ch"
        found=1
        break
    fi
done

(( found == 0 )) && echo "No unique character"`,
    expectedOutput: `First unique character: w`,
    explanation: 'In "swiss", "s" repeats 3 times, while "w" is the first character with frequency 1.',
  },
  {
    id: 'bash_code_42',
    number: 42,
    category: 'Strings',
    level: 'String Handling',
    title: 'Check Whether Two Strings Are Anagrams',
    description: 'Check whether words "listen" and "silent" contain the same letters.',
    hint: 'Sort characters of both words using fold -w1 | sort | tr -d "\\n" and compare.',
    starterCode: `#!/bin/bash
a="listen"
b="silent"
# Check if a and b are anagrams
`,
    solutionCode: `#!/bin/bash
a="listen"
b="silent"

sorted_a=$(printf '%s' "\${a,,}" | fold -w1 | sort | tr -d '\\n')
sorted_b=$(printf '%s' "\${b,,}" | fold -w1 | sort | tr -d '\\n')

if [[ "$sorted_a" == "$sorted_b" ]]; then
    echo "Anagrams"
else
    echo "Not anagrams"
fi`,
    expectedOutput: `Anagrams`,
    explanation: 'Both words contain letters e, i, l, n, s, t in identical counts.',
  },
  {
    id: 'bash_code_43',
    number: 43,
    category: 'Strings',
    level: 'String Handling',
    title: 'Find the Longest Word',
    description: 'Find the longest word in "Shell scripting is interesting".',
    hint: 'Iterate over words and track the word with max \${#word}.',
    starterCode: `#!/bin/bash
sentence="Shell scripting is interesting"
# Find longest word
`,
    solutionCode: `#!/bin/bash
sentence="Shell scripting is interesting"
longest=""

for word in $sentence; do
    if (( \${#word} > \${#longest} )); then
        longest=$word
    fi
done

echo "Longest word: $longest"`,
    expectedOutput: `Longest word: interesting`,
    explanation: '"interesting" contains 11 characters, making it the longest word.',
  },

  // ==========================================
  // LEVEL 5: FUNCTIONS & SCRIPT LOGIC (44–50)
  // ==========================================
  {
    id: 'bash_code_44',
    number: 44,
    category: 'Functions',
    level: 'Functions & Logic',
    title: 'Create an Even-or-Odd Function',
    description: 'Create a reusable function check_number that takes an integer argument ($1) and outputs whether it is Even or Odd.',
    hint: 'Define check_number() and test with 12 and 7.',
    starterCode: `#!/bin/bash
# Define check_number function and call with 12 and 7
`,
    solutionCode: `#!/bin/bash
check_number() {
    if (( $1 % 2 == 0 )); then
        echo "Even"
    else
        echo "Odd"
    fi
}

check_number 12
check_number 7`,
    expectedOutput: `Even
Odd`,
    explanation: 'Bash functions access positional parameters via $1, $2, etc.',
  },
  {
    id: 'bash_code_45',
    number: 45,
    category: 'Functions',
    level: 'Functions & Logic',
    title: 'Find the GCD of Two Numbers',
    description: 'Calculate the greatest common divisor (GCD) of 24 and 18 using the Euclidean algorithm.',
    hint: 'Inside a loop, set temp=$b, b=$((a % b)), a=$temp until b == 0.',
    starterCode: `#!/bin/bash
# Define gcd function and test with 24 and 18
`,
    solutionCode: `#!/bin/bash
gcd() {
    local a=$1 b=$2 temp

    while (( b != 0 )); do
        temp=$b
        b=$((a % b))
        a=$temp
    done

    echo "$a"
}

gcd 24 18`,
    expectedOutput: `6`,
    explanation: 'The greatest common divisor of 24 and 18 is 6.',
  },
  {
    id: 'bash_code_46',
    number: 46,
    category: 'Functions',
    level: 'Functions & Logic',
    title: 'Find the LCM of Two Numbers',
    description: 'Calculate the least common multiple of 12 and 18 using LCM = (a / GCD) * b.',
    hint: 'Calculate GCD first, then compute (a / gcd * b).',
    starterCode: `#!/bin/bash
# Calculate LCM of 12 and 18
`,
    solutionCode: `#!/bin/bash
gcd() {
    local a=$1 b=$2 temp

    while (( b != 0 )); do
        temp=$b
        b=$((a % b))
        a=$temp
    done

    echo "$a"
}

a=12
b=18
g=$(gcd "$a" "$b")
lcm=$((a / g * b))

echo "LCM: $lcm"`,
    expectedOutput: `LCM: 36`,
    explanation: 'GCD of 12 and 18 is 6. LCM = (12 * 18) / 6 = 36.',
  },
  {
    id: 'bash_code_47',
    number: 47,
    category: 'Functions',
    level: 'Functions & Logic',
    title: 'Use Default Function Arguments',
    description: 'Create a greeting function that defaults to "Guest" when no name argument is supplied.',
    hint: 'Use parameter expansion fallback: local name=\${1:-Guest}.',
    starterCode: `#!/bin/bash
# Define greet function with default argument
`,
    solutionCode: `#!/bin/bash
greet() {
    local name=\${1:-Guest}
    echo "Hello, $name!"
}

greet
greet "Kavya"`,
    expectedOutput: `Hello, Guest!
Hello, Kavya!`,
    explanation: 'The ${var:-default} syntax assigns the fallback value if the variable is unset or empty.',
  },
  {
    id: 'bash_code_48',
    number: 48,
    category: 'Functions',
    level: 'Functions & Logic',
    title: 'Use Local Variables in Functions',
    description: 'Create a function that calculates the square of a number using a local variable to prevent modifying global state.',
    hint: 'Declare variables inside functions with local n=$1.',
    starterCode: `#!/bin/bash
# Define square function using local variable
`,
    solutionCode: `#!/bin/bash
square() {
    local n=$1
    echo $((n * n))
}

result=$(square 6)
echo "Square: $result"`,
    expectedOutput: `Square: 36`,
    explanation: 'The local keyword scopes variables strictly within the current function execution.',
  },
  {
    id: 'bash_code_49',
    number: 49,
    category: 'Input Validation',
    level: 'Functions & Logic',
    title: 'Handle Invalid Input',
    description: 'Validate whether an input string is a valid integer using regex matching.',
    hint: 'Test with [[ "$n" =~ ^-?[0-9]+$ ]].',
    starterCode: `#!/bin/bash
n="42"
# Validate if n is an integer
`,
    solutionCode: `#!/bin/bash
n="42"

if [[ "$n" =~ ^-?[0-9]+$ ]]; then
    echo "Valid integer: $n"
else
    echo "Invalid input"
fi`,
    expectedOutput: `Valid integer: 42`,
    explanation: 'Regular expression matching with =~ checks that the string contains only digits and optional minus.',
  },
  {
    id: 'bash_code_50',
    number: 50,
    category: 'Arguments',
    level: 'Functions & Logic',
    title: 'Pass Multiple Arguments to a Script',
    description: 'Iterate over all command-line arguments and print each on a separate line.',
    hint: 'Loop over "$@" using for arg in "$@"; do ... done.',
    starterCode: `#!/bin/bash
set -- Apple Mango Orange
# Loop over "$@" and print each argument
`,
    solutionCode: `#!/bin/bash
set -- Apple Mango Orange

for arg in "$@"; do
    echo "$arg"
done`,
    expectedOutput: `Apple
Mango
Orange`,
    explanation: '"$@" preserves argument boundaries correctly even when arguments contain spaces.',
  },

  // ==========================================
  // LEVEL 6: ADVANCED BASH & SYSTEMS (51–60)
  // ==========================================
  {
    id: 'bash_code_51',
    number: 51,
    category: 'Loops & Filters',
    level: 'Advanced Bash & Systems',
    title: 'Filter Numbers Using a Loop',
    description: 'Filter and display only the even numbers from list (1 2 3 4 5 6 7 8).',
    hint: 'Iterate through array and print when (( n % 2 == 0 )).',
    starterCode: `#!/bin/bash
numbers=(1 2 3 4 5 6 7 8)
# Print even numbers only
`,
    solutionCode: `#!/bin/bash
numbers=(1 2 3 4 5 6 7 8)

for n in "\${numbers[@]}"; do
    if (( n % 2 == 0 )); then
        echo "$n"
    fi
done`,
    expectedOutput: `2
4
6
8`,
    explanation: 'Filters elements using modulo condition inside the loop.',
  },
  {
    id: 'bash_code_52',
    number: 52,
    category: 'File Search',
    level: 'Advanced Bash & Systems',
    title: 'Search for a Word in a File',
    description: 'Search for word "error" case-insensitively with line numbers in a text file.',
    hint: 'Use grep -n -i -- "word" "file".',
    starterCode: `#!/bin/bash
file="sample.txt"
word="error"
# Search for word in file
`,
    solutionCode: `#!/bin/bash
file="sample.txt"
word="error"

# Create sample file for demonstration
cat << 'EOF' > "$file"
[INFO] Application starting
[ERROR] Database connection failed
[INFO] Retrying connection
EOF

if [[ -f "$file" ]]; then
    grep -n -i -- "$word" "$file"
else
    echo "File not found"
fi`,
    expectedOutput: `2:[ERROR] Database connection failed`,
    explanation: 'grep -n outputs line numbers and -i matches case-insensitively.',
  },
  {
    id: 'bash_code_53',
    number: 53,
    category: 'File Processing',
    level: 'Advanced Bash & Systems',
    title: 'Count Lines, Words, and Characters in a File',
    description: 'Display the line count, word count, and byte count of a file using wc.',
    hint: 'Use wc -l -w -c "$file".',
    starterCode: `#!/bin/bash
file="sample.txt"
# Display line, word, and character counts
`,
    solutionCode: `#!/bin/bash
file="sample.txt"

cat << 'EOF' > "$file"
Hello Linux
Welcome to Bash
EOF

if [[ -f "$file" ]]; then
    wc -l -w -c "$file"
else
    echo "File not found"
fi`,
    expectedOutput: `2 5 28 sample.txt`,
    explanation: 'wc calculates newline count, word count, and total byte size of files.',
  },
  {
    id: 'bash_code_54',
    number: 54,
    category: 'Filesystem',
    level: 'Advanced Bash & Systems',
    title: 'Check Whether a File Exists',
    description: 'Check whether a path exists and classify it as a regular file, directory, or nonexistent.',
    hint: 'Use file test operators [[ -f "$path" ]] and [[ -d "$path" ]].',
    starterCode: `#!/bin/bash
path="sample.txt"
# Check if path is a file or directory
`,
    solutionCode: `#!/bin/bash
path="sample.txt"
touch "$path"

if [[ -f "$path" ]]; then
    echo "Regular file exists"
elif [[ -d "$path" ]]; then
    echo "Directory exists"
elif [[ -e "$path" ]]; then
    echo "Path exists but is not a regular file or directory"
else
    echo "Path does not exist"
fi`,
    expectedOutput: `Regular file exists`,
    explanation: '-f checks for regular files, -d for directories, and -e for general existence.',
  },
  {
    id: 'bash_code_55',
    number: 55,
    category: 'Text Processing',
    level: 'Advanced Bash & Systems',
    title: 'Find Duplicate Lines in a File',
    description: 'Find lines that appear more than once in a file using sort and uniq -d.',
    hint: 'Sort the file first, then pipe to uniq -d.',
    starterCode: `#!/bin/bash
file="sample.txt"
# Find duplicate lines
`,
    solutionCode: `#!/bin/bash
file="sample.txt"

cat << 'EOF' > "$file"
apple
banana
apple
orange
banana
EOF

if [[ -f "$file" ]]; then
    sort "$file" | uniq -d
else
    echo "File not found"
fi`,
    expectedOutput: `apple
banana`,
    explanation: 'uniq -d requires sorted input to detect consecutive duplicate lines.',
  },
  {
    id: 'bash_code_56',
    number: 56,
    category: 'Text Processing',
    level: 'Advanced Bash & Systems',
    title: 'Extract Unique Lines from a File',
    description: 'Print each distinct line from a file exactly once in sorted order using sort -u.',
    hint: 'Use sort -u "$file".',
    starterCode: `#!/bin/bash
file="sample.txt"
# Extract unique lines
`,
    solutionCode: `#!/bin/bash
file="sample.txt"

cat << 'EOF' > "$file"
apple
banana
apple
orange
EOF

if [[ -f "$file" ]]; then
    sort -u "$file"
else
    echo "File not found"
fi`,
    expectedOutput: `apple
banana
orange`,
    explanation: 'sort -u sorts lines and discards all duplicates.',
  },
  {
    id: 'bash_code_57',
    number: 57,
    category: 'Filesystem',
    level: 'Advanced Bash & Systems',
    title: 'Find Files by Extension',
    description: 'Search for all .txt files in a directory tree using find.',
    hint: 'Use find "$directory" -type f -name "*.txt".',
    starterCode: `#!/bin/bash
directory="."
# Find all .txt files
`,
    solutionCode: `#!/bin/bash
directory="."

# Setup demonstration files
mkdir -p demo_dir
touch demo_dir/notes.txt demo_dir/log.txt demo_dir/script.sh

find "$directory/demo_dir" -type f -name "*.txt" | sort`,
    expectedOutput: `./demo_dir/log.txt
./demo_dir/notes.txt`,
    explanation: 'find searches directories recursively matching by name and file type.',
  },
  {
    id: 'bash_code_58',
    number: 58,
    category: 'Process Management',
    level: 'Advanced Bash & Systems',
    title: 'Check Whether a Process Is Running',
    description: 'Check whether a named process (e.g. bash) is currently running.',
    hint: 'Use pgrep -x "$process" > /dev/null and inspect return code.',
    starterCode: `#!/bin/bash
process="bash"
# Check if process is running
`,
    solutionCode: `#!/bin/bash
process="bash"

if pgrep -x "$process" > /dev/null; then
    echo "$process is running"
else
    echo "$process is not running"
fi`,
    expectedOutput: `bash is running`,
    explanation: 'pgrep searches running processes by name, exiting 0 if found and 1 if not.',
  },
  {
    id: 'bash_code_59',
    number: 59,
    category: 'File Processing',
    level: 'Advanced Bash & Systems',
    title: 'Calculate the Sum of Numbers from a File',
    description: 'Read one integer per line from a text file and calculate their total sum.',
    hint: 'Use while IFS= read -r n; do ... done < "$file".',
    starterCode: `#!/bin/bash
file="numbers.txt"
# Read lines and calculate sum
`,
    solutionCode: `#!/bin/bash
file="numbers.txt"
sum=0

cat << 'EOF' > "$file"
10
20
30
40
EOF

if [[ -f "$file" ]]; then
    while IFS= read -r n || [[ -n "$n" ]]; do
        if [[ "$n" =~ ^-?[0-9]+$ ]]; then
            sum=$((sum + n))
        fi
    done < "$file"

    echo "Total: $sum"
else
    echo "File not found"
fi`,
    expectedOutput: `Total: 100`,
    explanation: '10 + 20 + 30 + 40 = 100 read line by line from the file.',
  },
  {
    id: 'bash_code_60',
    number: 60,
    category: 'Error Handling',
    level: 'Advanced Bash & Systems',
    title: 'Use Exit Status and Error Handling',
    description: 'Execute a command, capture exit status ($?), and display appropriate success/failure messages.',
    hint: 'Check status=$? and test if (( status == 0 )).',
    starterCode: `#!/bin/bash
# Test exit status and print success message
`,
    solutionCode: `#!/bin/bash
mkdir -p test_directory
status=$?

if (( status == 0 )); then
    echo "Directory created successfully"
else
    echo "Directory creation failed"
fi`,
    expectedOutput: `Directory created successfully`,
    explanation: 'In UNIX, exit code 0 indicates success, while non-zero represents an error code.',
  },
];
