// Swift Coding Practice Questions (60 Comprehensive Questions across 7 Levels)
// Level 1: Basics and Conditionals (1–15)
// Level 2: Loops, Numbers, and Patterns (16–25)
// Level 3: Arrays and Collections (26–35)
// Level 4: String Programming (36–43)
// Level 5: Functions, Optionals, and Object-Oriented Programming (44–50)
// Level 6: Intermediate and Advanced Swift (51–56)
// Level 7: Swift Mini Projects (57–60)

export interface SwiftCodingQuestion {
  id: string;
  number: number;
  category: string;
  level:
    | 'Basics & Conditionals'
    | 'Loops & Patterns'
    | 'Arrays & Collections'
    | 'String Programming'
    | 'Functions & OOP'
    | 'Advanced Swift'
    | 'Mini Projects';
  title: string;
  description: string;
  hint: string;
  starterCode: string;
  solutionCode: string;
  expectedOutput: string;
  explanation: string;
}

export const SWIFT_CODING_PRACTICE_QUESTIONS: SwiftCodingQuestion[] = [
  // ==========================================
  // LEVEL 1: BASICS & CONDITIONALS (1–15)
  // ==========================================
  {
    id: 'swift_code_01',
    number: 1,
    category: 'Basics',
    level: 'Basics & Conditionals',
    title: 'Print Hello World',
    description: 'Write a program that displays Hello, World! on the screen.',
    hint: "Use Swift's print() function.",
    starterCode: `// Write Swift code to print "Hello, World!"
`,
    solutionCode: `print("Hello, World!")`,
    expectedOutput: 'Hello, World!',
    explanation: 'The print() function outputs text followed by a newline to standard output in Swift.',
  },
  {
    id: 'swift_code_02',
    number: 2,
    category: 'Variables & Arithmetic',
    level: 'Basics & Conditionals',
    title: 'Add Two Numbers',
    description: 'Store two integers and print their sum.',
    hint: 'Use the + operator.',
    starterCode: `let a = 10
let b = 20
// Print the sum of a and b
`,
    solutionCode: `let a = 10
let b = 20
print(a + b)`,
    expectedOutput: '30',
    explanation: 'Constants declared with let are immutable; the + operator performs integer addition.',
  },
  {
    id: 'swift_code_03',
    number: 3,
    category: 'Arithmetic Operations',
    level: 'Basics & Conditionals',
    title: 'Calculate Arithmetic Operations',
    description: 'Given two numbers, display their sum, difference, product, and quotient.',
    hint: 'Use +, -, *, and /. Avoid dividing by zero.',
    starterCode: `let a = 20.0
let b = 5.0
// Display sum, difference, product, and quotient
`,
    solutionCode: `let a = 20.0
let b = 5.0

print("Sum:", a + b)
print("Difference:", a - b)
print("Product:", a * b)
print("Quotient:", a / b)`,
    expectedOutput: `Sum: 25.0
Difference: 15.0
Product: 100.0
Quotient: 4.0`,
    explanation: 'Using Double allows floating point division without integer truncation.',
  },
  {
    id: 'swift_code_04',
    number: 4,
    category: 'Conditionals',
    level: 'Basics & Conditionals',
    title: 'Check Even or Odd',
    description: 'Determine whether an integer is even or odd.',
    hint: 'An even number has a remainder of zero when divided by 2.',
    starterCode: `let number = 17
// Check whether number is even or odd and print "Even" or "Odd"
`,
    solutionCode: `let number = 17

if number % 2 == 0 {
    print("Even")
} else {
    print("Odd")
}`,
    expectedOutput: 'Odd',
    explanation: 'The remainder operator % evaluates to 0 for even numbers.',
  },
  {
    id: 'swift_code_05',
    number: 5,
    category: 'Conditionals',
    level: 'Basics & Conditionals',
    title: 'Find the Largest of Two Numbers',
    description: 'Compare two numbers and print the larger one.',
    hint: 'Use an if-else statement.',
    starterCode: `let a = 25
let b = 40
// Compare a and b and print the larger one
`,
    solutionCode: `let a = 25
let b = 40

if a > b {
    print(a)
} else {
    print(b)
}`,
    expectedOutput: '40',
    explanation: 'Standard if-else comparison branch evaluates the greater integer.',
  },
  {
    id: 'swift_code_06',
    number: 6,
    category: 'Conditionals',
    level: 'Basics & Conditionals',
    title: 'Find the Largest of Three Numbers',
    description: 'Compare three integers and identify the largest.',
    hint: 'Use multiple conditions or max().',
    starterCode: `let a = 15
let b = 35
let c = 25
// Print the largest of a, b, and c
`,
    solutionCode: `let a = 15
let b = 35
let c = 25

print(max(a, b, c))`,
    expectedOutput: '35',
    explanation: "Swift's standard max() function accepts multiple comparable values.",
  },
  {
    id: 'swift_code_07',
    number: 7,
    category: 'Variables & Tuples',
    level: 'Basics & Conditionals',
    title: 'Swap Two Variables',
    description: 'Exchange the values stored in two variables.',
    hint: 'Swift supports tuple swapping.',
    starterCode: `var a = 10
var b = 20
// Swap a and b using tuple assignment and print them
`,
    solutionCode: `var a = 10
var b = 20

(a, b) = (b, a)

print(a, b)`,
    expectedOutput: '20 10',
    explanation: 'Tuple destructuring assignment (a, b) = (b, a) swaps values without a temporary variable.',
  },
  {
    id: 'swift_code_08',
    number: 8,
    category: 'Conditionals',
    level: 'Basics & Conditionals',
    title: 'Check Positive, Negative, or Zero',
    description: 'Identify whether a number is positive, negative, or zero.',
    hint: 'Compare the number with zero.',
    starterCode: `let number = -8
// Print "Positive", "Negative", or "Zero" based on number
`,
    solutionCode: `let number = -8

if number > 0 {
    print("Positive")
} else if number < 0 {
    print("Negative")
} else {
    print("Zero")
}`,
    expectedOutput: 'Negative',
    explanation: 'Chained if-else if-else checks cover all three signs of real numbers.',
  },
  {
    id: 'swift_code_09',
    number: 9,
    category: 'Math & Formulas',
    level: 'Basics & Conditionals',
    title: 'Convert Celsius to Fahrenheit',
    description: 'Convert a temperature from Celsius to Fahrenheit.',
    hint: 'Formula: F = C * 9/5 + 32.',
    starterCode: `let celsius = 30.0
// Compute and print fahrenheit
`,
    solutionCode: `let celsius = 30.0
let fahrenheit = celsius * 9 / 5 + 32

print(fahrenheit)`,
    expectedOutput: '86.0',
    explanation: 'Linear conversion converts 30°C to 86°F with Double arithmetic.',
  },
  {
    id: 'swift_code_10',
    number: 10,
    category: 'Math & Formulas',
    level: 'Basics & Conditionals',
    title: 'Calculate Simple Interest',
    description: 'Calculate interest using the principal, annual rate, and time.',
    hint: 'Simple interest = principal * rate * time / 100.',
    starterCode: `let principal = 10000.0
let rate = 5.0
let time = 2.0
// Calculate and print simple interest
`,
    solutionCode: `let principal = 10000.0
let rate = 5.0
let time = 2.0

let interest = principal * rate * time / 100
print(interest)`,
    expectedOutput: '1000.0',
    explanation: 'Simple interest formula computes ₹1,000 for 10,000 at 5% for 2 years.',
  },
  {
    id: 'swift_code_11',
    number: 11,
    category: 'Loops',
    level: 'Basics & Conditionals',
    title: 'Print a Multiplication Table',
    description: 'Print the multiplication table of a given number from 1 to 10.',
    hint: 'Use a for loop.',
    starterCode: `let number = 5
// Print the multiplication table for number from 1 to 10
`,
    solutionCode: `let number = 5

for i in 1...10 {
    print("\\(number) x \\(i) = \\(number * i)")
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
    explanation: 'Closed range 1...10 iterates inclusively, formatting string interpolation with \\().',
  },
  {
    id: 'swift_code_12',
    number: 12,
    category: 'Loops',
    level: 'Basics & Conditionals',
    title: 'Calculate the Sum from 1 to N',
    description: 'Given a positive integer n, calculate the sum of all integers from 1 to n.',
    hint: 'Start with a sum of zero and use a loop.',
    starterCode: `let n = 10
var sum = 0
// Accumulate sum from 1 to n and print it
`,
    solutionCode: `let n = 10
var sum = 0

for i in 1...n {
    sum += i
}

print(sum)`,
    expectedOutput: '55',
    explanation: 'Loop accumulation sums numbers 1 through 10 to yield 55.',
  },
  {
    id: 'swift_code_13',
    number: 13,
    category: 'Loops',
    level: 'Basics & Conditionals',
    title: 'Calculate Factorial',
    description: 'Find the factorial of a non-negative integer. For example, 5! = 120.',
    hint: 'Multiply all integers from 1 to n. Remember, 0! = 1.',
    starterCode: `let n = 5
var factorial = 1
// Calculate n! and print the result
`,
    solutionCode: `let n = 5
var factorial = 1

if n > 0 {
    for i in 1...n {
        factorial *= i
    }
}

print(factorial)`,
    expectedOutput: '120',
    explanation: 'Iterative product across range 1...5 computes 120.',
  },
  {
    id: 'swift_code_14',
    number: 14,
    category: 'Conditionals',
    level: 'Basics & Conditionals',
    title: 'Check Leap Year',
    description: 'Determine whether a year is a leap year.',
    hint: 'A year is a leap year if divisible by 400, or divisible by 4 but not by 100.',
    starterCode: `let year = 2024
// Check if year is a leap year and print "Leap year" or "Not a leap year"
`,
    solutionCode: `let year = 2024

if year % 400 == 0 ||
    (year % 4 == 0 && year % 100 != 0) {
    print("Leap year")
} else {
    print("Not a leap year")
}`,
    expectedOutput: 'Leap year',
    explanation: 'Gregorian calendar leap year logic correctly marks 2024 as a leap year.',
  },
  {
    id: 'swift_code_15',
    number: 15,
    category: 'Switch & Logic',
    level: 'Basics & Conditionals',
    title: 'Create a Basic Calculator',
    description: 'Create a calculator that performs addition, subtraction, multiplication, and division based on an operator.',
    hint: 'Use a switch statement.',
    starterCode: `let a = 12.0
let b = 4.0
let operation = "*"
// Perform arithmetic using switch on operation and print result
`,
    solutionCode: `let a = 12.0
let b = 4.0
let operation = "*"

switch operation {
case "+":
    print(a + b)
case "-":
    print(a - b)
case "*":
    print(a * b)
case "/":
    if b != 0 {
        print(a / b)
    } else {
        print("Cannot divide by zero")
    }
default:
    print("Invalid operation")
}`,
    expectedOutput: '48.0',
    explanation: 'Exhaustive pattern matching with switch provides clean operator dispatching.',
  },

  // ==========================================
  // LEVEL 2: LOOPS, NUMBERS & PATTERNS (16–25)
  // ==========================================
  {
    id: 'swift_code_16',
    number: 16,
    category: 'Number Algorithms',
    level: 'Loops & Patterns',
    title: 'Reverse a Number',
    description: 'Reverse the digits of an integer. Example: 1234 becomes 4321.',
    hint: 'Use % 10 to get the last digit and / 10 to remove it.',
    starterCode: `var number = 1234
var reversed = 0
// Reverse the digits of number and print reversed
`,
    solutionCode: `var number = 1234
var reversed = 0

while number > 0 {
    reversed = reversed * 10 + number % 10
    number /= 10
}

print(reversed)`,
    expectedOutput: '4321',
    explanation: 'Extracting remainder modulo 10 and shifting base-10 digits reverses 1234 into 4321.',
  },
  {
    id: 'swift_code_17',
    number: 17,
    category: 'Number Algorithms',
    level: 'Loops & Patterns',
    title: 'Count the Digits',
    description: 'Count how many digits an integer contains.',
    hint: 'Repeatedly divide by 10.',
    starterCode: `var number = 58321
var count = 0
// Count digits using a repeat-while loop and print count
`,
    solutionCode: `var number = 58321
var count = 0

repeat {
    count += 1
    number /= 10
} while number != 0

print(count)`,
    expectedOutput: '5',
    explanation: 'A repeat-while loop guarantees at least one iteration, correctly handling 0 or positive integers.',
  },
  {
    id: 'swift_code_18',
    number: 18,
    category: 'Number Algorithms',
    level: 'Loops & Patterns',
    title: 'Find the Sum of Digits',
    description: 'Add all the digits of a number. Example: 1234 produces 10.',
    hint: 'Extract each digit using % 10.',
    starterCode: `var number = 1234
var sum = 0
// Accumulate digit sum and print sum
`,
    solutionCode: `var number = 1234
var sum = 0

while number > 0 {
    sum += number % 10
    number /= 10
}

print(sum)`,
    expectedOutput: '10',
    explanation: '1 + 2 + 3 + 4 = 10, extracted via digit peeling.',
  },
  {
    id: 'swift_code_19',
    number: 19,
    category: 'Number Algorithms',
    level: 'Loops & Patterns',
    title: 'Check a Palindrome Number',
    description: 'Determine whether a number reads the same forward and backward, such as 121.',
    hint: 'Reverse the number and compare it with the original.',
    starterCode: `let number = 121
var temp = number
var reversed = 0
// Reverse temp and print "Palindrome" or "Not palindrome"
`,
    solutionCode: `let number = 121
var temp = number
var reversed = 0

while temp > 0 {
    reversed = reversed * 10 + temp % 10
    temp /= 10
}

print(number == reversed ? "Palindrome" : "Not palindrome")`,
    expectedOutput: 'Palindrome',
    explanation: 'Reversed 121 equals original 121, confirming palindrome property.',
  },
  {
    id: 'swift_code_20',
    number: 20,
    category: 'Number Algorithms',
    level: 'Loops & Patterns',
    title: 'Check an Armstrong Number',
    description: 'Check whether a number equals the sum of its digits, each raised to the power of the number of digits. Example: 153 = 1³ + 5³ + 3³.',
    hint: 'Count the digits and use pow() from Foundation.',
    starterCode: `import Foundation

let number = 153
// Check if number is an Armstrong number and print "Armstrong" or "Not Armstrong"
`,
    solutionCode: `import Foundation

let number = 153
let digits = String(number).compactMap { $0.wholeNumberValue }
let power = digits.count

let sum = digits.reduce(0) {
    $0 + Int(pow(Double($1), Double(power)))
}

print(sum == number ? "Armstrong" : "Not Armstrong")`,
    expectedOutput: 'Armstrong',
    explanation: '1³ + 5³ + 3³ = 1 + 125 + 27 = 153 equals the original number.',
  },
  {
    id: 'swift_code_21',
    number: 21,
    category: 'Prime & Factors',
    level: 'Loops & Patterns',
    title: 'Check a Prime Number',
    description: 'Determine whether a number greater than 1 has exactly two positive divisors.',
    hint: 'Check divisors from 2 up to the square root of the number.',
    starterCode: `let number = 29
// Check if number is prime and print "Prime" or "Not prime"
`,
    solutionCode: `let number = 29
var isPrime = number > 1

if number > 2 {
    for i in 2...Int(Double(number).squareRoot()) {
        if number % i == 0 {
            isPrime = false
            break
        }
    }
}

print(isPrime ? "Prime" : "Not prime")`,
    expectedOutput: 'Prime',
    explanation: '29 has no divisors between 2 and sqrt(29) (~5.38), so it is prime.',
  },
  {
    id: 'swift_code_22',
    number: 22,
    category: 'Prime & Factors',
    level: 'Loops & Patterns',
    title: 'Print Prime Numbers in a Range',
    description: 'Print all prime numbers between 1 and 50.',
    hint: 'Write a loop that checks whether each number is prime.',
    starterCode: `// Print all prime numbers from 2 up to 50
`,
    solutionCode: `for number in 2...50 {
    var prime = true

    for i in 2...Int(Double(number).squareRoot()) {
        if number % i == 0 {
            prime = false
            break
        }
    }

    if prime {
        print(number)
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
    explanation: 'Iterates through numbers 2 to 50, checking primality up to sqrt(n).',
  },
  {
    id: 'swift_code_23',
    number: 23,
    category: 'Series',
    level: 'Loops & Patterns',
    title: 'Generate the Fibonacci Series',
    description: 'Print the first 10 Fibonacci numbers, where each new number is the sum of the previous two.',
    hint: 'Start with 0 and 1.',
    starterCode: `var a = 0
var b = 1
// Print the first 10 Fibonacci numbers separated by space
`,
    solutionCode: `var a = 0
var b = 1

for _ in 1...10 {
    print(a, terminator: " ")
    (a, b) = (b, a + b)
}`,
    expectedOutput: '0 1 1 2 3 5 8 13 21 34 ',
    explanation: 'Prints the classic sequence beginning with 0 and 1 using tuple updates.',
  },
  {
    id: 'swift_code_24',
    number: 24,
    category: 'Patterns',
    level: 'Loops & Patterns',
    title: 'Print a Right-Angled Star Pattern',
    description: 'Print five rows of stars, increasing from one star to five stars.',
    hint: 'Use nested loops or repeat a string.',
    starterCode: `// Print a 5-row star pattern: *, **, ***, ****, *****
`,
    solutionCode: `for i in 1...5 {
    print(String(repeating: "*", count: i))
}`,
    expectedOutput: `*
**
***
****
*****`,
    explanation: 'String(repeating:count:) creates repeating character lines cleanly.',
  },
  {
    id: 'swift_code_25',
    number: 25,
    category: 'Patterns',
    level: 'Loops & Patterns',
    title: 'Print a Number Triangle',
    description: 'Display this pattern using nested loops: 1, 12, 123, 1234, 12345.',
    hint: 'Print numbers from 1 to the current row number.',
    starterCode: `// Print a number triangle for rows 1 to 5
`,
    solutionCode: `for i in 1...5 {
    for j in 1...i {
        print(j, terminator: "")
    }
    print()
}`,
    expectedOutput: `1
12
123
1234
12345`,
    explanation: 'Nested loops iterate over columns 1...i for row i without trailing newlines.',
  },

  // ==========================================
  // LEVEL 3: ARRAYS & COLLECTIONS (26–35)
  // ==========================================
  {
    id: 'swift_code_26',
    number: 26,
    category: 'Arrays',
    level: 'Arrays & Collections',
    title: 'Find the Largest Element in an Array',
    description: 'Find the largest number in an integer array.',
    hint: 'Use max() or track the largest value while iterating.',
    starterCode: `let numbers = [12, 45, 7, 89, 23]
// Print the maximum element
`,
    solutionCode: `let numbers = [12, 45, 7, 89, 23]
print(numbers.max() ?? 0)`,
    expectedOutput: '89',
    explanation: 'Collection method max() returns an optional with the maximum element.',
  },
  {
    id: 'swift_code_27',
    number: 27,
    category: 'Arrays',
    level: 'Arrays & Collections',
    title: 'Find the Smallest Element in an Array',
    description: 'Identify the smallest number in an array.',
    hint: 'Use the min() method.',
    starterCode: `let numbers = [12, 45, 7, 89, 23]
// Print the minimum element
`,
    solutionCode: `let numbers = [12, 45, 7, 89, 23]
print(numbers.min() ?? 0)`,
    expectedOutput: '7',
    explanation: 'Collection method min() returns the lowest value in the array.',
  },
  {
    id: 'swift_code_28',
    number: 28,
    category: 'Arrays',
    level: 'Arrays & Collections',
    title: 'Calculate the Average of Array Elements',
    description: 'Calculate the average of all numbers in an array.',
    hint: 'Divide the sum by the number of elements.',
    starterCode: `let numbers = [10, 20, 30, 40, 50]
// Compute and print the average
`,
    solutionCode: `let numbers = [10, 20, 30, 40, 50]

if !numbers.isEmpty {
    let average = Double(numbers.reduce(0, +)) /
                  Double(numbers.count)
    print(average)
}`,
    expectedOutput: '30.0',
    explanation: 'Sum is computed via reduce(0, +) and divided by Double(numbers.count).',
  },
  {
    id: 'swift_code_29',
    number: 29,
    category: 'Arrays',
    level: 'Arrays & Collections',
    title: 'Find the Second-Largest Distinct Number',
    description: 'Find the second-largest distinct number in an array.',
    hint: 'Remove duplicates, sort the array, and check that at least two values remain.',
    starterCode: `let numbers = [10, 50, 30, 50, 20]
// Find and print the second-largest distinct element
`,
    solutionCode: `let numbers = [10, 50, 30, 50, 20]
let unique = Array(Set(numbers)).sorted()

if unique.count >= 2 {
    print(unique[unique.count - 2])
} else {
    print("No second-largest distinct value")
}`,
    expectedOutput: '30',
    explanation: 'Deduplicating [10, 50, 30, 50, 20] leaves [10, 20, 30, 50], where 30 is second largest.',
  },
  {
    id: 'swift_code_20_rev',
    number: 30,
    category: 'Arrays',
    level: 'Arrays & Collections',
    title: 'Reverse an Array',
    description: 'Reverse the order of elements in an array.',
    hint: 'Use reversed().',
    starterCode: `let numbers = [1, 2, 3, 4, 5]
// Reverse the array and print it
`,
    solutionCode: `let numbers = [1, 2, 3, 4, 5]
print(Array(numbers.reversed()))`,
    expectedOutput: '[5, 4, 3, 2, 1]',
    explanation: 'numbers.reversed() returns a reversed collection view, converted back to [Int].',
  },
  {
    id: 'swift_code_31',
    number: 31,
    category: 'Arrays & Sorting',
    level: 'Arrays & Collections',
    title: 'Sort an Array',
    description: 'Arrange numbers in ascending order.',
    hint: 'Use sorted() to create a sorted copy.',
    starterCode: `let numbers = [8, 2, 5, 1, 9]
// Sort numbers in ascending order and print
`,
    solutionCode: `let numbers = [8, 2, 5, 1, 9]
print(numbers.sorted())`,
    expectedOutput: '[1, 2, 5, 8, 9]',
    explanation: 'The sorted() method returns a new array ordered in ascending sequence.',
  },
  {
    id: 'swift_code_32',
    number: 32,
    category: 'Arrays & Sets',
    level: 'Arrays & Collections',
    title: 'Remove Duplicates from an Array',
    description: 'Create an array containing each value only once, preserving its original order.',
    hint: 'Track values already encountered with a Set.',
    starterCode: `let numbers = [1, 2, 2, 3, 1, 4]
var seen = Set<Int>()
var result: [Int] = []
// Filter duplicates while preserving order and print result
`,
    solutionCode: `let numbers = [1, 2, 2, 3, 1, 4]
var seen = Set<Int>()
var result: [Int] = []

for number in numbers {
    if seen.insert(number).inserted {
        result.append(number)
    }
}

print(result)`,
    expectedOutput: '[1, 2, 3, 4]',
    explanation: 'Set.insert() returns a tuple with inserted: Bool to preserve the first occurrence order.',
  },
  {
    id: 'swift_code_33',
    number: 33,
    category: 'Dictionaries',
    level: 'Arrays & Collections',
    title: 'Find the Frequency of Each Element',
    description: 'Count how many times each number appears in an array.',
    hint: 'Use a dictionary where each number is a key.',
    starterCode: `let numbers = [1, 2, 2, 3, 1, 2]
var frequency: [Int: Int] = [:]
// Count occurrences and print frequency dictionary
`,
    solutionCode: `let numbers = [1, 2, 2, 3, 1, 2]
var frequency: [Int: Int] = [:]

for number in numbers {
    frequency[number, default: 0] += 1
}

print(frequency)`,
    expectedOutput: '[1: 2, 2: 3, 3: 1]',
    explanation: 'Subscripting with default value syntax (frequency[k, default: 0] += 1) aggregates item tallies.',
  },
  {
    id: 'swift_code_34',
    number: 34,
    category: 'Arrays',
    level: 'Arrays & Collections',
    title: 'Merge Two Arrays',
    description: 'Combine two arrays into one array.',
    hint: 'Use the + operator.',
    starterCode: `let first = [1, 2, 3]
let second = [4, 5, 6]
// Merge first and second and print the resulting array
`,
    solutionCode: `let first = [1, 2, 3]
let second = [4, 5, 6]

let merged = first + second
print(merged)`,
    expectedOutput: '[1, 2, 3, 4, 5, 6]',
    explanation: 'The + operator concatenates two arrays into a new combined array.',
  },
  {
    id: 'swift_code_35',
    number: 35,
    category: 'Sets & Collections',
    level: 'Arrays & Collections',
    title: 'Find Common Elements in Two Arrays',
    description: 'Find the distinct elements present in both arrays.',
    hint: 'Convert one array into a Set and use intersection.',
    starterCode: `let first = [1, 2, 3, 4, 5]
let second = [3, 4, 5, 6, 7]
// Find common elements using Set intersection and print sorted
`,
    solutionCode: `let first = [1, 2, 3, 4, 5]
let second = [3, 4, 5, 6, 7]

let common = Set(first).intersection(second).sorted()
print(common)`,
    expectedOutput: '[3, 4, 5]',
    explanation: 'Set intersection finds elements shared between both collections in O(n) time.',
  },

  // ==========================================
  // LEVEL 4: STRING PROGRAMMING (36–43)
  // ==========================================
  {
    id: 'swift_code_36',
    number: 36,
    category: 'Strings',
    level: 'String Programming',
    title: 'Reverse a String',
    description: 'Reverse a string without changing its original value.',
    hint: 'Use reversed().',
    starterCode: `let text = "Swift"
// Reverse text and print the resulting string
`,
    solutionCode: `let text = "Swift"
print(String(text.reversed()))`,
    expectedOutput: 'tfiwS',
    explanation: 'String(text.reversed()) forms a reversed character sequence and prints it.',
  },
  {
    id: 'swift_code_37',
    number: 37,
    category: 'Strings',
    level: 'String Programming',
    title: 'Check a Palindrome String',
    description: 'Check whether a word reads the same forward and backward, ignoring letter case.',
    hint: 'Normalize the text before comparing it with its reversed version.',
    starterCode: `let text = "Madam"
// Check if text is a palindrome ignoring case
`,
    solutionCode: `let text = "Madam"
let normalized = text.lowercased()

print(normalized == String(normalized.reversed())
      ? "Palindrome" : "Not palindrome")`,
    expectedOutput: 'Palindrome',
    explanation: 'Lowercasing "Madam" to "madam" matches its reversed string "madam".',
  },
  {
    id: 'swift_code_38',
    number: 38,
    category: 'Strings',
    level: 'String Programming',
    title: 'Count Vowels and Consonants',
    description: 'Count the vowels and consonants in a string containing English letters.',
    hint: 'Convert letters to lowercase and check membership in "aeiou".',
    starterCode: `let text = "Hello Swift"
var vowels = 0
var consonants = 0
// Count vowels and consonants and print the results
`,
    solutionCode: `let text = "Hello Swift"
var vowels = 0
var consonants = 0

for char in text.lowercased() {
    if char.isASCII && char.isLetter {
        if "aeiou".contains(char) {
            vowels += 1
        } else {
            consonants += 1
        }
    }
}

print("Vowels:", vowels)
print("Consonants:", consonants)`,
    expectedOutput: `Vowels: 3
Consonants: 7`,
    explanation: 'Iterates through characters, testing membership in vowels string "aeiou".',
  },
  {
    id: 'swift_code_39',
    number: 39,
    category: 'Strings',
    level: 'String Programming',
    title: 'Count Words in a Sentence',
    description: 'Count the words in a sentence, handling extra spaces.',
    hint: 'Split the string using whitespace.',
    starterCode: `let sentence = "Swift is easy to learn"
// Count and print the total number of words
`,
    solutionCode: `let sentence = "Swift is easy to learn"
let words = sentence.split(whereSeparator: { $0.isWhitespace })

print(words.count)`,
    expectedOutput: '5',
    explanation: 'split(whereSeparator: { $0.isWhitespace }) groups contiguous non-whitespace characters into 5 words.',
  },
  {
    id: 'swift_code_40',
    number: 40,
    category: 'Strings',
    level: 'String Programming',
    title: 'Convert a String to Uppercase and Lowercase',
    description: 'Display a string in both uppercase and lowercase.',
    hint: 'Use uppercased() and lowercased().',
    starterCode: `let text = "Hello Swift"
// Print uppercase and lowercase representations
`,
    solutionCode: `let text = "Hello Swift"

print(text.uppercased())
print(text.lowercased())`,
    expectedOutput: `HELLO SWIFT
hello swift`,
    explanation: 'Built-in String methods uppercased() and lowercased() transform text cases.',
  },
  {
    id: 'swift_code_41',
    number: 41,
    category: 'Strings & Maps',
    level: 'String Programming',
    title: 'Find the First Non-Repeating Character',
    description: 'Find the first character that appears exactly once in a string.',
    hint: 'Count characters, then scan the original string in order.',
    starterCode: `let text = "swiss"
var frequency: [Character: Int] = [:]
// Find and print the first non-repeating character
`,
    solutionCode: `let text = "swiss"
var frequency: [Character: Int] = [:]

for char in text {
    frequency[char, default: 0] += 1
}

if let result = text.first(where: {
    frequency[$0] == 1
}) {
    print(result)
} else {
    print("No unique character")
}`,
    expectedOutput: 'w',
    explanation: 'In "swiss", \'s\' occurs 3 times, \'w\' occurs 1 time (first unique), and \'i\' occurs 1 time.',
  },
  {
    id: 'swift_code_42',
    number: 42,
    category: 'Strings & Sorting',
    level: 'String Programming',
    title: 'Check Whether Two Strings Are Anagrams',
    description: 'Determine whether two words contain the same letters with the same frequencies.',
    hint: 'Normalize both strings and compare their sorted characters.',
    starterCode: `let first = "listen"
let second = "silent"
// Check if first and second are anagrams and print "Anagrams" or "Not anagrams"
`,
    solutionCode: `let first = "listen"
let second = "silent"

let a = first.lowercased().sorted()
let b = second.lowercased().sorted()

print(a == b ? "Anagrams" : "Not anagrams")`,
    expectedOutput: 'Anagrams',
    explanation: 'Both "listen" and "silent" sort to ["e", "i", "l", "n", "s", "t"].',
  },
  {
    id: 'swift_code_43',
    number: 43,
    category: 'Strings',
    level: 'String Programming',
    title: 'Find the Longest Word in a Sentence',
    description: 'Return the longest word in a sentence.',
    hint: 'Split the sentence into words and select the word with the greatest length.',
    starterCode: `let sentence = "Swift programming is interesting"
// Find and print the longest word
`,
    solutionCode: `let sentence = "Swift programming is interesting"
let words = sentence.split(whereSeparator: { $0.isWhitespace })

if let longest = words.max(by: { $0.count < $1.count }) {
    print(longest)
}`,
    expectedOutput: 'programming',
    explanation: '"programming" (11 chars) and "interesting" (11 chars) tie; max selects the first with highest length.',
  },

  // ==========================================
  // LEVEL 5: FUNCTIONS, OPTIONALS & OOP (44–50)
  // ==========================================
  {
    id: 'swift_code_44',
    number: 44,
    category: 'Functions',
    level: 'Functions & OOP',
    title: 'Create a Function to Check Even or Odd',
    description: 'Create a reusable function that accepts an integer and returns whether it is even or odd.',
    hint: 'Use a function with an Int parameter and a String return type.',
    starterCode: `// Define func checkEvenOdd(_ number: Int) -> String
// Call it with 12 and 7 and print results
`,
    solutionCode: `func checkEvenOdd(_ number: Int) -> String {
    return number % 2 == 0 ? "Even" : "Odd"
}

print(checkEvenOdd(12))
print(checkEvenOdd(7))`,
    expectedOutput: `Even
Odd`,
    explanation: 'Function declaration with argument label omission (_ number: Int) provides clean call sites.',
  },
  {
    id: 'swift_code_45',
    number: 45,
    category: 'Math Functions',
    level: 'Functions & OOP',
    title: 'Find the GCD of Two Numbers',
    description: 'Find the greatest common divisor (GCD) of two integers.',
    hint: 'Use the Euclidean algorithm: repeatedly replace the numbers with the divisor and remainder.',
    starterCode: `// Define func gcd(_ a: Int, _ b: Int) -> Int
// Print gcd(24, 18)
`,
    solutionCode: `func gcd(_ a: Int, _ b: Int) -> Int {
    var x = abs(a)
    var y = abs(b)

    while y != 0 {
        let remainder = x % y
        x = y
        y = remainder
    }

    return x
}

print(gcd(24, 18))`,
    expectedOutput: '6',
    explanation: 'Euclidean algorithm computes GCD(24, 18) = 6 in logarithmic time.',
  },
  {
    id: 'swift_code_46',
    number: 46,
    category: 'Math Functions',
    level: 'Functions & OOP',
    title: 'Find the LCM of Two Numbers',
    description: 'Calculate the least common multiple of two integers.',
    hint: 'Use LCM(a, b) = abs(a / GCD(a, b) * b). Handle zero separately.',
    starterCode: `// Define gcd and lcm functions and print lcm(12, 18)
`,
    solutionCode: `func gcd(_ a: Int, _ b: Int) -> Int {
    var x = abs(a)
    var y = abs(b)

    while y != 0 {
        (x, y) = (y, x % y)
    }

    return x
}

func lcm(_ a: Int, _ b: Int) -> Int {
    if a == 0 || b == 0 {
        return 0
    }

    return abs((a / gcd(a, b)) * b)
}

print(lcm(12, 18))`,
    expectedOutput: '36',
    explanation: 'LCM(12, 18) = (12 * 18) / 6 = 36.',
  },
  {
    id: 'swift_code_47',
    number: 47,
    category: 'Optionals',
    level: 'Functions & OOP',
    title: 'Work with Optionals',
    description: 'Given an optional name, display the name if it exists; otherwise, display a default message.',
    hint: 'Use if let to safely unwrap an optional value.',
    starterCode: `let name: String? = "Kavya"
// Safely unwrap name with if let and print greeting or default message
`,
    solutionCode: `let name: String? = "Kavya"

if let name = name {
    print("Hello, \\(name)")
} else {
    print("Name not provided")
}`,
    expectedOutput: 'Hello, Kavya',
    explanation: 'Optional binding if let name = name safely extracts the underlying non-nil String.',
  },
  {
    id: 'swift_code_48',
    number: 48,
    category: 'Structs',
    level: 'Functions & OOP',
    title: 'Create a Student Structure',
    description: "Create a Student structure with a name and marks. Display the student's details.",
    hint: 'Use struct to define a custom data type.',
    starterCode: `// Define struct Student with name: String, marks: Int and func display()
// Instantiate student "Kavya" with 90 marks and display
`,
    solutionCode: `struct Student {
    let name: String
    let marks: Int

    func display() {
        print("Name: \\(name)")
        print("Marks: \\(marks)")
    }
}

let student = Student(name: "Kavya", marks: 90)
student.display()`,
    expectedOutput: `Name: Kavya
Marks: 90`,
    explanation: 'Swift structs automatically synthesize memberwise initializers for properties.',
  },
  {
    id: 'swift_code_49',
    number: 49,
    category: 'Classes & OOP',
    level: 'Functions & OOP',
    title: 'Create a Bank Account Class',
    description: 'Create a bank account that supports depositing money and withdrawing money without allowing an overdraft.',
    hint: 'Use a class with a private balance and methods for transactions.',
    starterCode: `// Define class BankAccount with deposit and withdraw methods
// Create account with 1000 balance, deposit 500, withdraw 200, and print balance
`,
    solutionCode: `class BankAccount {
    private(set) var balance: Double

    init(balance: Double) {
        self.balance = max(0, balance)
    }

    func deposit(_ amount: Double) {
        if amount > 0 {
            balance += amount
        }
    }

    func withdraw(_ amount: Double) {
        if amount > 0 && amount <= balance {
            balance -= amount
        }
    }
}

let account = BankAccount(balance: 1000)
account.deposit(500)
account.withdraw(200)

print(account.balance)`,
    expectedOutput: '1300.0',
    explanation: 'private(set) allows external reads but restricts mutations to internal deposit/withdraw logic.',
  },
  {
    id: 'swift_code_50',
    number: 50,
    category: 'Protocols',
    level: 'Functions & OOP',
    title: 'Implement Protocols and Classes',
    description: 'Create a protocol called Shape with an area() method. Implement it for a rectangle.',
    hint: 'A class or structure adopts a protocol using :.',
    starterCode: `// Define protocol Shape and struct Rectangle: Shape
// Calculate and print area of Rectangle(width: 10, height: 5)
`,
    solutionCode: `protocol Shape {
    func area() -> Double
}

struct Rectangle: Shape {
    let width: Double
    let height: Double

    func area() -> Double {
        width * height
    }
}

let rectangle = Rectangle(width: 10, height: 5)
print(rectangle.area())`,
    expectedOutput: '50.0',
    explanation: 'Protocols define contracts that conforming structs or classes must implement.',
  },

  // ==========================================
  // LEVEL 6: ADVANCED SWIFT (51–56)
  // ==========================================
  {
    id: 'swift_code_51',
    number: 51,
    category: 'Functional Programming',
    level: 'Advanced Swift',
    title: 'Use Higher-Order Functions',
    description: 'Given an array of numbers, filter even numbers, square them, and return the resulting array.',
    hint: 'Combine filter() and map().',
    starterCode: `let numbers = [1, 2, 3, 4, 5, 6]
// Filter even numbers, square them with map, and print result
`,
    solutionCode: `let numbers = [1, 2, 3, 4, 5, 6]

let result = numbers
    .filter { $0 % 2 == 0 }
    .map { $0 * $0 }

print(result)`,
    expectedOutput: '[4, 16, 36]',
    explanation: 'Pipelining filter and map transforms [1, 2, 3, 4, 5, 6] -> [2, 4, 6] -> [4, 16, 36].',
  },
  {
    id: 'swift_code_52',
    number: 52,
    category: 'Algorithms',
    level: 'Advanced Swift',
    title: 'Implement Binary Search',
    description: 'Find the position of a target value in a sorted array. Return nil if it is not found.',
    hint: 'Compare the target with the middle element and repeatedly narrow the search range.',
    starterCode: `// Implement binarySearch(_ array: [Int], _ target: Int) -> Int?
// Search for 40 in [10, 20, 30, 40, 50] and print index
`,
    solutionCode: `func binarySearch(_ array: [Int], _ target: Int) -> Int? {
    var low = 0
    var high = array.count - 1

    while low <= high {
        let mid = low + (high - low) / 2

        if array[mid] == target {
            return mid
        } else if array[mid] < target {
            low = mid + 1
        } else {
            high = mid - 1
        }
    }

    return nil
}

print(binarySearch([10, 20, 30, 40, 50], 40) ?? -1)`,
    expectedOutput: '3',
    explanation: 'Binary search finds 40 at index 3 in O(log n) comparisons.',
  },
  {
    id: 'swift_code_53',
    number: 53,
    category: 'Sorting Algorithms',
    level: 'Advanced Swift',
    title: 'Implement Bubble Sort',
    description: 'Sort an array in ascending order without using the built-in sorting function.',
    hint: 'Compare adjacent elements and swap them when they are in the wrong order.',
    starterCode: `// Implement func bubbleSort(_ input: [Int]) -> [Int]
// Sort [5, 2, 8, 1, 3] and print result
`,
    solutionCode: `func bubbleSort(_ input: [Int]) -> [Int] {
    var array = input

    guard array.count > 1 else { return array }

    for i in 0..<(array.count - 1) {
        for j in 0..<(array.count - 1 - i) {
            if array[j] > array[j + 1] {
                array.swapAt(j, j + 1)
            }
        }
    }

    return array
}

print(bubbleSort([5, 2, 8, 1, 3]))`,
    expectedOutput: '[1, 2, 3, 5, 8]',
    explanation: 'swapAt(j, j + 1) exchanges adjacent items in-place over O(n²) passes.',
  },
  {
    id: 'swift_code_54',
    number: 54,
    category: 'Hashing & Algorithms',
    level: 'Advanced Swift',
    title: 'Find Two Numbers That Add to a Target',
    description: 'Find two distinct array elements whose sum equals a target number.',
    hint: 'Store previously visited numbers in a dictionary so you can find the complement quickly.',
    starterCode: `// Implement func twoSum(_ numbers: [Int], _ target: Int) -> [Int]?
// Find indices summing to 9 in [2, 7, 11, 15] and print
`,
    solutionCode: `func twoSum(_ numbers: [Int], _ target: Int) -> [Int]? {
    var seen: [Int: Int] = [:]

    for (index, number) in numbers.enumerated() {
        let complement = target - number

        if let previous = seen[complement] {
            return [previous, index]
        }

        seen[number] = index
    }

    return nil
}

print(twoSum([2, 7, 11, 15], 9) ?? [])`,
    expectedOutput: '[0, 1]',
    explanation: 'Hash map lookup finds target complement (9 - 7 = 2) at index 0, returning [0, 1].',
  },
  {
    id: 'swift_code_55',
    number: 55,
    category: 'Data Structures',
    level: 'Advanced Swift',
    title: 'Implement a Stack',
    description: 'Create a stack supporting push, pop, and peek operations. A stack follows last-in, first-out (LIFO).',
    hint: 'Use an array and its append() and popLast() methods.',
    starterCode: `// Define generic struct Stack<Element> with push, pop, and peek
// Push 10, 20 and print peek and pop
`,
    solutionCode: `struct Stack<Element> {
    private var items: [Element] = []

    mutating func push(_ item: Element) {
        items.append(item)
    }

    mutating func pop() -> Element? {
        items.popLast()
    }

    func peek() -> Element? {
        items.last
    }
}

var stack = Stack<Int>()
stack.push(10)
stack.push(20)

print(stack.peek() ?? -1)
print(stack.pop() ?? -1)`,
    expectedOutput: `20
20`,
    explanation: 'LIFO stack semantics return the last pushed element 20 for both peek and pop.',
  },
  {
    id: 'swift_code_56',
    number: 56,
    category: 'Error Handling',
    level: 'Advanced Swift',
    title: 'Handle Errors with throws',
    description: 'Create a division function that throws an error if the denominator is zero.',
    hint: 'Define an error type, use throw, and handle it with do-catch.',
    starterCode: `// Define DivisionError: Error and func divide(_ a: Double, by b: Double) throws -> Double
// Call with do-catch block and print result or error message
`,
    solutionCode: `enum DivisionError: Error {
    case divisionByZero
}

func divide(_ a: Double, by b: Double) throws -> Double {
    guard b != 0 else {
        throw DivisionError.divisionByZero
    }

    return a / b
}

do {
    print(try divide(10, by: 2))
} catch {
    print("Cannot divide by zero")
}`,
    expectedOutput: '5.0',
    explanation: 'Swift do-try-catch pattern enforces exhaustive, type-safe error management.',
  },

  // ==========================================
  // LEVEL 7: MINI PROJECTS (57–60)
  // ==========================================
  {
    id: 'swift_code_57',
    number: 57,
    category: 'Mini Projects',
    level: 'Mini Projects',
    title: 'To-Do List Manager',
    description: 'Create a simple to-do list that lets you add tasks, mark tasks as completed, and display all tasks.',
    hint: 'Create a structure for each task and store tasks in an array.',
    starterCode: `// Implement Task struct, addTask, completeTask, and showTasks
`,
    solutionCode: `struct Task {
    var title: String
    var isCompleted = false
}

var tasks: [Task] = []

func addTask(_ title: String) {
    tasks.append(Task(title: title))
}

func completeTask(at index: Int) {
    guard tasks.indices.contains(index) else { return }
    tasks[index].isCompleted = true
}

func showTasks() {
    for task in tasks {
        let status = task.isCompleted ? "Done" : "Pending"
        print("\\(task.title) - \\(status)")
    }
}

addTask("Learn Swift")
addTask("Practise coding")
completeTask(at: 0)
showTasks()`,
    expectedOutput: `Learn Swift - Done
Practise coding - Pending`,
    explanation: 'Struct-based state tracking provides simple task management with bounds-checked index completion.',
  },
  {
    id: 'swift_code_58',
    number: 58,
    category: 'Mini Projects',
    level: 'Mini Projects',
    title: 'Expense Tracker',
    description: 'Create an expense tracker that stores expenses, calculates the total amount spent, and displays individual expenses.',
    hint: 'Use a structure for each expense and reduce() to calculate the total.',
    starterCode: `// Implement Expense struct, addExpense, and showSummary
`,
    solutionCode: `struct Expense {
    let title: String
    let amount: Double
}

var expenses: [Expense] = []

func addExpense(title: String, amount: Double) {
    guard amount > 0 else { return }
    expenses.append(Expense(title: title, amount: amount))
}

func showSummary() {
    for expense in expenses {
        print("\\(expense.title): ₹\\(expense.amount)")
    }

    let total = expenses.reduce(0) {
        $0 + $1.amount
    }

    print("Total: ₹\\(total)")
}

addExpense(title: "Food", amount: 150)
addExpense(title: "Travel", amount: 80)
showSummary()`,
    expectedOutput: `Food: ₹150.0
Travel: ₹80.0
Total: ₹230.0`,
    explanation: 'Uses reduce to aggregate amounts across typed expense models with guard validation.',
  },
  {
    id: 'swift_code_59',
    number: 59,
    category: 'Mini Projects',
    level: 'Mini Projects',
    title: 'Contact Book',
    description: "Create a contact book that stores people's names and phone numbers and lets users search for a contact by name.",
    hint: 'Use a dictionary with names as keys and phone numbers as values.',
    starterCode: `// Implement addContact and searchContact using a dictionary
`,
    solutionCode: `var contacts: [String: String] = [:]

func addContact(name: String, phone: String) {
    contacts[name.lowercased()] = phone
}

func searchContact(name: String) {
    if let phone = contacts[name.lowercased()] {
        print("\\(name): \\(phone)")
    } else {
        print("Contact not found")
    }
}

addContact(name: "Kavya", phone: "9876543210")
searchContact(name: "Kavya")`,
    expectedOutput: 'Kavya: 9876543210',
    explanation: 'Dictionary lookup provides O(1) case-insensitive contact retrieval.',
  },
  {
    id: 'swift_code_60',
    number: 60,
    category: 'Mini Projects',
    level: 'Mini Projects',
    title: 'Quiz Application',
    description: "Build a quiz with multiple-choice questions. Display each question, check the user's answer, and calculate the final score.",
    hint: 'Store questions, choices, and correct answers in a structure.',
    starterCode: `// Implement Question struct, question list, and quiz grading logic
`,
    solutionCode: `struct Question {
    let text: String
    let options: [String]
    let correctAnswer: Int
}

let questions = [
    Question(
        text: "Which keyword declares a constant?",
        options: ["var", "let", "func", "class"],
        correctAnswer: 1
    ),
    Question(
        text: "Which collection stores key-value pairs?",
        options: ["Array", "Set", "Dictionary", "String"],
        correctAnswer: 2
    )
]

var score = 0

for question in questions {
    print(question.text)

    for (index, option) in question.options.enumerated() {
        print("\\(index + 1). \\(option)")
    }

    // Example answer; replace with user input.
    let answer = 2

    if answer - 1 == question.correctAnswer {
        score += 1
    }
}

print("Final score: \\(score)/\\(questions.count)")`,
    expectedOutput: `Which keyword declares a constant?
1. var
2. let
3. func
4. class
Which collection stores key-value pairs?
1. Array
2. Set
3. Dictionary
4. String
Final score: 1/2`,
    explanation: 'Iterates through structured quiz models, rendering enumerated choices and scoring selections.',
  },
];
