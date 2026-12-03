// Ruby Coding Practice Questions (60 Comprehensive Questions across 7 Levels)
// Level 1: Basics and Conditionals (1–15)
// Level 2: Number Programs and Patterns (16–25)
// Level 3: Arrays and Collections (26–35)
// Level 4: String Programming (36–43)
// Level 5: Functions and Object-Oriented Ruby (44–50)
// Level 6: Intermediate and Advanced Ruby (51–56)
// Level 7: Ruby Mini Projects (57–60)

export interface RubyCodingQuestion {
  id: string;
  number: number;
  category: string;
  level:
    | 'Basics & Conditionals'
    | 'Numbers & Patterns'
    | 'Arrays & Collections'
    | 'String Programming'
    | 'Functions & OOP'
    | 'Advanced Ruby'
    | 'Mini Projects';
  title: string;
  description: string;
  hint: string;
  starterCode: string;
  solutionCode: string;
  expectedOutput: string;
  explanation: string;
}

export const RUBY_CODING_PRACTICE_QUESTIONS: RubyCodingQuestion[] = [
  // ==========================================
  // LEVEL 1: BASICS & CONDITIONALS (1–15)
  // ==========================================
  {
    id: 'ruby_code_01',
    number: 1,
    category: 'Basics',
    level: 'Basics & Conditionals',
    title: 'Print Hello World',
    description: 'Write a program that displays Hello, World!.',
    hint: 'Use puts.',
    starterCode: `# Write Ruby code to display "Hello, World!"
`,
    solutionCode: `puts "Hello, World!"`,
    expectedOutput: 'Hello, World!',
    explanation: 'puts outputs a string followed by a newline character to standard output in Ruby.',
  },
  {
    id: 'ruby_code_02',
    number: 2,
    category: 'Variables & Arithmetic',
    level: 'Basics & Conditionals',
    title: 'Add Two Numbers',
    description: 'Store two integers and print their sum.',
    hint: 'Use the + operator.',
    starterCode: `a = 10
b = 20
# Print "Sum: " followed by the sum of a and b using string interpolation
`,
    solutionCode: `a = 10
b = 20

puts "Sum: #{a + b}"`,
    expectedOutput: 'Sum: 30',
    explanation: 'Ruby uses #{expression} for string interpolation inside double quotes.',
  },
  {
    id: 'ruby_code_03',
    number: 3,
    category: 'Arithmetic Operations',
    level: 'Basics & Conditionals',
    title: 'Perform Arithmetic Operations',
    description: 'Calculate the sum, difference, product, and quotient of two numbers.',
    hint: 'Use arithmetic operators and check for division by zero.',
    starterCode: `a = 20.0
b = 5.0
# Print Sum, Difference, Product, and Division
`,
    solutionCode: `a = 20.0
b = 5.0

puts "Sum: #{a + b}"
puts "Difference: #{a - b}"
puts "Product: #{a * b}"
puts "Division: #{b != 0 ? a / b : 'Cannot divide by zero'}"`,
    expectedOutput: `Sum: 25.0
Difference: 15.0
Product: 100.0
Division: 4.0`,
    explanation: 'Floating point numbers evaluate standard arithmetic operations accurately with zero-division guard.',
  },
  {
    id: 'ruby_code_04',
    number: 4,
    category: 'Conditionals',
    level: 'Basics & Conditionals',
    title: 'Check Even or Odd',
    description: 'Determine whether a number is even or odd.',
    hint: 'Use the modulo operator %.',
    starterCode: `number = 17
# Check whether number is even or odd and puts "Even" or "Odd"
`,
    solutionCode: `number = 17

if number % 2 == 0
  puts "Even"
else
  puts "Odd"
end`,
    expectedOutput: 'Odd',
    explanation: 'The modulo operator % returns remainder 0 for even numbers.',
  },
  {
    id: 'ruby_code_05',
    number: 5,
    category: 'Conditionals',
    level: 'Basics & Conditionals',
    title: 'Find the Largest of Two Numbers',
    description: 'Compare two numbers and display the larger one.',
    hint: 'Use an if-else statement or ternary operator.',
    starterCode: `a = 25
b = 40
# Display the larger number
`,
    solutionCode: `a = 25
b = 40

puts a > b ? a : b`,
    expectedOutput: '40',
    explanation: 'Ternary expression (a > b ? a : b) returns the larger integer value 40.',
  },
  {
    id: 'ruby_code_06',
    number: 6,
    category: 'Conditionals',
    level: 'Basics & Conditionals',
    title: 'Find the Largest of Three Numbers',
    description: 'Identify the largest among three integers.',
    hint: "Use Ruby's max method.",
    starterCode: `a = 15
b = 35
c = 25
# Find and puts the largest number using [a, b, c].max
`,
    solutionCode: `a = 15
b = 35
c = 25

puts [a, b, c].max`,
    expectedOutput: '35',
    explanation: 'Enumerable#max on an array evaluates and returns the maximum element.',
  },
  {
    id: 'ruby_code_07',
    number: 7,
    category: 'Variables',
    level: 'Basics & Conditionals',
    title: 'Swap Two Variables',
    description: 'Exchange the values of two variables.',
    hint: 'Ruby supports parallel assignment.',
    starterCode: `a = 10
b = 20
# Swap a and b using parallel assignment and print results
`,
    solutionCode: `a = 10
b = 20

a, b = b, a

puts "a = #{a}"
puts "b = #{b}"`,
    expectedOutput: `a = 20
b = 10`,
    explanation: 'Parallel assignment (a, b = b, a) swaps variables simultaneously without temporary storage.',
  },
  {
    id: 'ruby_code_08',
    number: 8,
    category: 'Conditionals',
    level: 'Basics & Conditionals',
    title: 'Check Positive, Negative, or Zero',
    description: 'Determine whether a number is positive, negative, or zero.',
    hint: 'Compare the number with zero.',
    starterCode: `number = -8
# Put "Positive", "Negative", or "Zero" based on sign
`,
    solutionCode: `number = -8

if number > 0
  puts "Positive"
elsif number < 0
  puts "Negative"
else
  puts "Zero"
end`,
    expectedOutput: 'Negative',
    explanation: 'if-elsif-else chain evaluates the three real number sign states.',
  },
  {
    id: 'ruby_code_09',
    number: 9,
    category: 'Math & Formulas',
    level: 'Basics & Conditionals',
    title: 'Convert Celsius to Fahrenheit',
    description: 'Convert a temperature from Celsius to Fahrenheit.',
    hint: 'Formula: Fahrenheit = Celsius * 9 / 5 + 32.',
    starterCode: `celsius = 30
# Compute and puts fahrenheit
`,
    solutionCode: `celsius = 30
fahrenheit = celsius * 9.0 / 5 + 32

puts fahrenheit`,
    expectedOutput: '86.0',
    explanation: 'Converts 30°C to 86.0°F with floating-point arithmetic.',
  },
  {
    id: 'ruby_code_10',
    number: 10,
    category: 'Math & Formulas',
    level: 'Basics & Conditionals',
    title: 'Calculate Simple Interest',
    description: 'Calculate simple interest using principal, rate, and time.',
    hint: 'Interest = principal * rate * time / 100.',
    starterCode: `principal = 10_000
rate = 5
time = 2
# Calculate interest and puts "Simple Interest: #{interest}"
`,
    solutionCode: `principal = 10_000
rate = 5
time = 2

interest = principal * rate * time / 100.0

puts "Simple Interest: #{interest}"`,
    expectedOutput: 'Simple Interest: 1000.0',
    explanation: 'Computes ₹1,000.0 interest on ₹10,000 principal at 5% rate over 2 years.',
  },
  {
    id: 'ruby_code_11',
    number: 11,
    category: 'Loops',
    level: 'Basics & Conditionals',
    title: 'Print a Multiplication Table',
    description: 'Print the multiplication table of a number from 1 to 10.',
    hint: 'Use a range and times or each.',
    starterCode: `number = 5
# Iterate range (1..10) and display multiplication table
`,
    solutionCode: `number = 5

(1..10).each do |i|
  puts "#{number} x #{i} = #{number * i}"
end`,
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
    explanation: '(1..10).each iterates inclusive range values from 1 up to 10.',
  },
  {
    id: 'ruby_code_12',
    number: 12,
    category: 'Loops & Ranges',
    level: 'Basics & Conditionals',
    title: 'Calculate the Sum from 1 to N',
    description: 'Calculate the sum of all integers from 1 to a given positive number.',
    hint: 'Use sum on a range.',
    starterCode: `n = 10
# Sum range (1..n) and puts result
`,
    solutionCode: `n = 10
sum = (1..n).sum

puts sum`,
    expectedOutput: '55',
    explanation: 'The Enumerable#sum method calculates total 55 across range (1..10).',
  },
  {
    id: 'ruby_code_13',
    number: 13,
    category: 'Loops & Reductions',
    level: 'Basics & Conditionals',
    title: 'Calculate Factorial',
    description: 'Find the factorial of a non-negative integer. Example: 5! = 120.',
    hint: 'Multiply all integers from 1 to n. Remember, 0! = 1.',
    starterCode: `n = 5
# Compute factorial using (1..n).reduce(1, :*) and puts result
`,
    solutionCode: `n = 5
factorial = (1..n).reduce(1, :*)

puts factorial`,
    expectedOutput: '120',
    explanation: 'reduce(1, :*) computes the product over range 1..5 which equals 120.',
  },
  {
    id: 'ruby_code_14',
    number: 14,
    category: 'Conditionals',
    level: 'Basics & Conditionals',
    title: 'Check a Leap Year',
    description: 'Determine whether a year is a leap year.',
    hint: 'A year is a leap year if divisible by 400, or divisible by 4 but not by 100.',
    starterCode: `year = 2024
# Puts "Leap year" or "Not a leap year"
`,
    solutionCode: `year = 2024

if year % 400 == 0 || (year % 4 == 0 && year % 100 != 0)
  puts "Leap year"
else
  puts "Not a leap year"
end`,
    expectedOutput: 'Leap year',
    explanation: '2024 is divisible by 4 and not by 100, which designates it as a leap year.',
  },
  {
    id: 'ruby_code_15',
    number: 15,
    category: 'Case Statements',
    level: 'Basics & Conditionals',
    title: 'Create a Basic Calculator',
    description: 'Perform addition, subtraction, multiplication, or division based on an operator.',
    hint: 'Use case.',
    starterCode: `a = 12.0
b = 4.0
operator = "*"
# Perform arithmetic using case operator and puts result
`,
    solutionCode: `a = 12.0
b = 4.0
operator = "*"

case operator
when "+"
  puts a + b
when "-"
  puts a - b
when "*"
  puts a * b
when "/"
  puts b.zero? ? "Cannot divide by zero" : a / b
else
  puts "Invalid operator"
end`,
    expectedOutput: '48.0',
    explanation: 'case-when performs pattern matching over operator values (12.0 * 4.0 = 48.0).',
  },

  // ==========================================
  // LEVEL 2: NUMBERS & PATTERNS (16–25)
  // ==========================================
  {
    id: 'ruby_code_16',
    number: 16,
    category: 'Number Algorithms',
    level: 'Numbers & Patterns',
    title: 'Reverse a Number',
    description: 'Reverse the digits of a number. Example: 1234 becomes 4321.',
    hint: 'Extract the last digit using % 10.',
    starterCode: `number = 1234
reversed = 0
# Reverse the digits using modulo and integer division
`,
    solutionCode: `number = 1234
reversed = 0

while number > 0
  digit = number % 10
  reversed = reversed * 10 + digit
  number /= 10
end

puts reversed`,
    expectedOutput: '4321',
    explanation: 'Successive extraction modulo 10 and shifting base-10 reverses 1234 to 4321.',
  },
  {
    id: 'ruby_code_17',
    number: 17,
    category: 'Number Algorithms',
    level: 'Numbers & Patterns',
    title: 'Count the Digits',
    description: 'Count the digits in an integer.',
    hint: 'Keep dividing the absolute value by 10 until it reaches zero.',
    starterCode: `number = -58321
# Count the digits of number.abs and puts count
`,
    solutionCode: `number = -58321
n = number.abs
count = 0

begin
  count += 1
  n /= 10
end while n > 0

puts count`,
    expectedOutput: '5',
    explanation: '58321 has 5 digits, counted via begin-while successive division.',
  },
  {
    id: 'ruby_code_18',
    number: 18,
    category: 'Number Algorithms',
    level: 'Numbers & Patterns',
    title: 'Find the Sum of Digits',
    description: 'Add all the digits of a number. Example: 1234 produces 10.',
    hint: 'Use % 10 to extract each digit.',
    starterCode: `number = 1234
# Accumulate sum of digits and puts sum
`,
    solutionCode: `number = 1234
n = number.abs
sum = 0

while n > 0
  sum += n % 10
  n /= 10
end

puts sum`,
    expectedOutput: '10',
    explanation: '1 + 2 + 3 + 4 = 10.',
  },
  {
    id: 'ruby_code_19',
    number: 19,
    category: 'Number Algorithms',
    level: 'Numbers & Patterns',
    title: 'Check a Palindrome Number',
    description: 'Check whether a number reads the same forward and backward, such as 121.',
    hint: 'Reverse the digits and compare the result with the original number.',
    starterCode: `number = 121
# Check if number is a palindrome and puts "Palindrome" or "Not palindrome"
`,
    solutionCode: `number = 121
reversed = number.to_s.reverse.to_i

puts number >= 0 && number == reversed ? "Palindrome" : "Not palindrome"`,
    expectedOutput: 'Palindrome',
    explanation: 'Converting 121 to string and reversing yields 121, confirming palindrome status.',
  },
  {
    id: 'ruby_code_20',
    number: 20,
    category: 'Number Algorithms',
    level: 'Numbers & Patterns',
    title: 'Check an Armstrong Number',
    description: 'Check whether a number equals the sum of its digits raised to the number of digits. Example: 153 = 1³ + 5³ + 3³.',
    hint: 'Convert the number into a string, extract the digits, and use sum.',
    starterCode: `number = 153
# Check if number is Armstrong and puts "Armstrong" or "Not Armstrong"
`,
    solutionCode: `number = 153
digits = number.to_s.chars.map(&:to_i)

sum = digits.sum { |digit| digit**digits.length }

puts number >= 0 && sum == number ? "Armstrong" : "Not Armstrong"`,
    expectedOutput: 'Armstrong',
    explanation: '1³ + 5³ + 3³ = 1 + 125 + 27 = 153, which equals the original number.',
  },
  {
    id: 'ruby_code_21',
    number: 21,
    category: 'Primes & Factors',
    level: 'Numbers & Patterns',
    title: 'Check a Prime Number',
    description: 'Determine whether a number greater than 1 has exactly two positive divisors.',
    hint: 'Check divisors from 2 up to the square root of the number.',
    starterCode: `number = 29
# Check if number is prime and puts "Prime" or "Not prime"
`,
    solutionCode: `number = 29
prime = number > 1
i = 2

while prime && i * i <= number
  prime = false if number % i == 0
  i += 1
end

puts prime ? "Prime" : "Not prime"`,
    expectedOutput: 'Prime',
    explanation: '29 has no divisors between 2 and sqrt(29), confirming it is prime.',
  },
  {
    id: 'ruby_code_22',
    number: 22,
    category: 'Primes & Factors',
    level: 'Numbers & Patterns',
    title: 'Print Prime Numbers in a Range',
    description: 'Display all prime numbers between 1 and 50.',
    hint: 'Test each number for divisibility by smaller numbers.',
    starterCode: `// Loop from 2 to 50 and puts all prime numbers
`,
    solutionCode: `(2..50).each do |n|
  prime = true

  (2..Integer.sqrt(n)).each do |i|
    if n % i == 0
      prime = false
      break
    end
  end

  puts n if prime
end`,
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
    explanation: 'Integer.sqrt(n) limits factor search space for numbers 2 to 50.',
  },
  {
    id: 'ruby_code_23',
    number: 23,
    category: 'Series',
    level: 'Numbers & Patterns',
    title: 'Generate the Fibonacci Series',
    description: 'Print the first 10 Fibonacci numbers, where each number is the sum of the previous two.',
    hint: 'Start with 0 and 1.',
    starterCode: `a = 0
b = 1
# Print first 10 Fibonacci numbers separated by space
`,
    solutionCode: `a = 0
b = 1

10.times do
  print "#{a} "
  a, b = b, a + b
end

puts`,
    expectedOutput: '0 1 1 2 3 5 8 13 21 34 ',
    explanation: 'Parallel assignment (a, b = b, a + b) produces successive terms.',
  },
  {
    id: 'ruby_code_24',
    number: 24,
    category: 'Patterns',
    level: 'Numbers & Patterns',
    title: 'Print a Star Triangle',
    description: 'Print five rows of stars, increasing from one star to five stars.',
    hint: 'Repeat the * character for each row.',
    starterCode: `# Print 5 rows of stars (* to *****)
`,
    solutionCode: `(1..5).each do |i|
  puts "*" * i
end`,
    expectedOutput: `*
**
***
****
*****`,
    explanation: 'String multiplication ("*" * i) repeats the asterisk character i times.',
  },
  {
    id: 'ruby_code_25',
    number: 25,
    category: 'Patterns',
    level: 'Numbers & Patterns',
    title: 'Print a Number Triangle',
    description: 'Print this pattern: 1, 12, 123, 1234, 12345.',
    hint: 'Use nested ranges.',
    starterCode: `# Print number triangle for rows 1 to 5
`,
    solutionCode: `(1..5).each do |i|
  (1..i).each do |j|
    print j
  end
  puts
end`,
    expectedOutput: `1
12
123
1234
12345`,
    explanation: 'Nested ranges iterate through digits 1..i for row i without newlines.',
  },

  // ==========================================
  // LEVEL 3: ARRAYS & COLLECTIONS (26–35)
  // ==========================================
  {
    id: 'ruby_code_26',
    number: 26,
    category: 'Arrays',
    level: 'Arrays & Collections',
    title: 'Find the Largest Array Element',
    description: 'Find the largest number in an array.',
    hint: 'Use the max method.',
    starterCode: `numbers = [12, 45, 7, 89, 23]
# Puts the maximum element
`,
    solutionCode: `numbers = [12, 45, 7, 89, 23]

puts numbers.max`,
    expectedOutput: '89',
    explanation: 'Array#max finds the maximum element 89.',
  },
  {
    id: 'ruby_code_27',
    number: 27,
    category: 'Arrays',
    level: 'Arrays & Collections',
    title: 'Find the Smallest Array Element',
    description: 'Find the smallest number in an array.',
    hint: 'Use min.',
    starterCode: `numbers = [12, 45, 7, 89, 23]
# Puts the minimum element
`,
    solutionCode: `numbers = [12, 45, 7, 89, 23]

puts numbers.min`,
    expectedOutput: '7',
    explanation: 'Array#min scans the collection and returns the smallest number 7.',
  },
  {
    id: 'ruby_code_28',
    number: 28,
    category: 'Arrays',
    level: 'Arrays & Collections',
    title: 'Calculate the Array Average',
    description: 'Calculate the average of all numbers in an array.',
    hint: 'Divide the sum by the number of elements, handling an empty array.',
    starterCode: `numbers = [10, 20, 30, 40, 50]
# Calculate and puts the average
`,
    solutionCode: `numbers = [10, 20, 30, 40, 50]

if numbers.any?
  average = numbers.sum.to_f / numbers.length
  puts average
else
  puts "Array is empty"
end`,
    expectedOutput: '30.0',
    explanation: 'Sum 150.0 divided by length 5 yields average 30.0.',
  },
  {
    id: 'ruby_code_29',
    number: 29,
    category: 'Arrays',
    level: 'Arrays & Collections',
    title: 'Find the Second-Largest Distinct Number',
    description: 'Find the second-largest distinct value in an array.',
    hint: 'Remove duplicates, sort the values, and select the second-largest.',
    starterCode: `numbers = [10, 50, 30, 50, 20]
# Find and puts second-largest distinct number
`,
    solutionCode: `numbers = [10, 50, 30, 50, 20]
unique = numbers.uniq.sort

if unique.length >= 2
  puts unique[-2]
else
  puts "No second-largest distinct value"
end`,
    expectedOutput: '30',
    explanation: 'Deduplicating leaves [10, 20, 30, 50], index -2 accesses 30.',
  },
  {
    id: 'ruby_code_30',
    number: 30,
    category: 'Arrays',
    level: 'Arrays & Collections',
    title: 'Reverse an Array',
    description: 'Reverse the order of array elements.',
    hint: 'Use reverse.',
    starterCode: `numbers = [1, 2, 3, 4, 5]
# Reverse the array and output with inspect
`,
    solutionCode: `numbers = [1, 2, 3, 4, 5]

puts numbers.reverse.inspect`,
    expectedOutput: '[5, 4, 3, 2, 1]',
    explanation: 'Array#reverse inverts array element order without modifying the original array.',
  },
  {
    id: 'ruby_code_31',
    number: 31,
    category: 'Arrays & Sorting',
    level: 'Arrays & Collections',
    title: 'Sort an Array',
    description: 'Arrange an array of integers in ascending order.',
    hint: 'Use sort.',
    starterCode: `numbers = [8, 2, 5, 1, 9]
# Sort numbers and output with inspect
`,
    solutionCode: `numbers = [8, 2, 5, 1, 9]

puts numbers.sort.inspect`,
    expectedOutput: '[1, 2, 5, 8, 9]',
    explanation: 'Array#sort arranges elements in ascending order.',
  },
  {
    id: 'ruby_code_32',
    number: 32,
    category: 'Arrays',
    level: 'Arrays & Collections',
    title: 'Remove Duplicate Values',
    description: 'Remove repeated values while preserving their first-occurrence order.',
    hint: 'Use uniq.',
    starterCode: `numbers = [1, 2, 2, 3, 1, 4]
# Remove duplicates and output with inspect
`,
    solutionCode: `numbers = [1, 2, 2, 3, 1, 4]

puts numbers.uniq.inspect`,
    expectedOutput: '[1, 2, 3, 4]',
    explanation: 'Array#uniq retains only the first occurrence of each element.',
  },
  {
    id: 'ruby_code_33',
    number: 33,
    category: 'Arrays & Tally',
    level: 'Arrays & Collections',
    title: 'Count the Frequency of Each Element',
    description: 'Count how often each number occurs in an array.',
    hint: 'Use tally.',
    starterCode: `numbers = [1, 2, 2, 3, 1, 2]
# Count element frequencies with tally and output with inspect
`,
    solutionCode: `numbers = [1, 2, 2, 3, 1, 2]

puts numbers.tally.inspect`,
    expectedOutput: '{1=>2, 2=>3, 3=>1}',
    explanation: 'Enumerable#tally tallies occurrences into a hash: {1=>2, 2=>3, 3=>1}.',
  },
  {
    id: 'ruby_code_34',
    number: 34,
    category: 'Arrays',
    level: 'Arrays & Collections',
    title: 'Merge Two Arrays',
    description: 'Combine two arrays into a single array.',
    hint: 'Use the + operator.',
    starterCode: `first = [1, 2, 3]
second = [4, 5, 6]
# Concatenate arrays and output with inspect
`,
    solutionCode: `first = [1, 2, 3]
second = [4, 5, 6]

merged = first + second

puts merged.inspect`,
    expectedOutput: '[1, 2, 3, 4, 5, 6]',
    explanation: 'The + operator concatenates both arrays into a new combined array.',
  },
  {
    id: 'ruby_code_35',
    number: 35,
    category: 'Arrays & Sets',
    level: 'Arrays & Collections',
    title: 'Find Common Elements',
    description: 'Find distinct values that appear in both arrays.',
    hint: 'Use the array intersection operator &.',
    starterCode: `first = [1, 2, 3, 4, 5]
second = [3, 4, 5, 6, 7]
# Find common elements using & and output with inspect
`,
    solutionCode: `first = [1, 2, 3, 4, 5]
second = [3, 4, 5, 6, 7]

puts (first & second).inspect`,
    expectedOutput: '[3, 4, 5]',
    explanation: 'Array intersection operator (&) returns unique common elements in order.',
  },

  // ==========================================
  // LEVEL 4: STRING PROGRAMMING (36–43)
  // ==========================================
  {
    id: 'ruby_code_36',
    number: 36,
    category: 'Strings',
    level: 'String Programming',
    title: 'Reverse a String',
    description: 'Reverse a string without changing the original string.',
    hint: 'Use reverse.',
    starterCode: `text = "Programming"
# Reverse text and puts result
`,
    solutionCode: `text = "Programming"

puts text.reverse`,
    expectedOutput: 'gnimmargorP',
    explanation: 'String#reverse returns the string with characters in reverse sequence.',
  },
  {
    id: 'ruby_code_37',
    number: 37,
    category: 'Strings',
    level: 'String Programming',
    title: 'Check a Palindrome String',
    description: 'Check whether a word reads the same forward and backward, ignoring letter case.',
    hint: 'Convert the string to lowercase before comparing.',
    starterCode: `text = "Madam"
# Check if palindrome ignoring case and puts "Palindrome" or "Not palindrome"
`,
    solutionCode: `text = "Madam"
normalized = text.downcase

puts normalized == normalized.reverse ? "Palindrome" : "Not palindrome"`,
    expectedOutput: 'Palindrome',
    explanation: 'Lowercasing to "madam" matches its reversed version "madam".',
  },
  {
    id: 'ruby_code_38',
    number: 38,
    category: 'Strings',
    level: 'String Programming',
    title: 'Count Vowels and Consonants',
    description: 'Count vowels and consonants in an English sentence, ignoring spaces, numbers, and punctuation.',
    hint: 'Use count or iterate through the letters.',
    starterCode: `text = "Hello Ruby".downcase
vowels = 0
consonants = 0
# Count vowels and consonants and output counts
`,
    solutionCode: `text = "Hello Ruby".downcase
vowels = 0
consonants = 0

text.each_char do |char|
  if char.match?(/[a-z]/)
    if "aeiou".include?(char)
      vowels += 1
    else
      consonants += 1
    end
  end
end

puts "Vowels: #{vowels}"
puts "Consonants: #{consonants}"`,
    expectedOutput: `Vowels: 3
Consonants: 6`,
    explanation: 'In "hello ruby", vowels are e, o, u (3) and consonants are h, l, l, r, b, y (6).',
  },
  {
    id: 'ruby_code_39',
    number: 39,
    category: 'Strings',
    level: 'String Programming',
    title: 'Count Words in a Sentence',
    description: 'Count the words in a sentence, including when there are extra spaces.',
    hint: 'Use split.',
    starterCode: `sentence = "Ruby is easy to learn"
# Split into words and puts count
`,
    solutionCode: `sentence = "Ruby is easy to learn"

words = sentence.split

puts words.length`,
    expectedOutput: '5',
    explanation: 'String#split splits on contiguous whitespace, returning 5 words.',
  },
  {
    id: 'ruby_code_40',
    number: 40,
    category: 'Strings',
    level: 'String Programming',
    title: 'Convert a String to Uppercase and Lowercase',
    description: 'Display a string in uppercase and lowercase.',
    hint: 'Use upcase and downcase.',
    starterCode: `text = "Hello Ruby"
# Puts upcase on line 1 and downcase on line 2
`,
    solutionCode: `text = "Hello Ruby"

puts text.upcase
puts text.downcase`,
    expectedOutput: `HELLO RUBY
hello ruby`,
    explanation: 'String methods upcase and downcase convert text cases.',
  },
  {
    id: 'ruby_code_41',
    number: 41,
    category: 'Strings',
    level: 'String Programming',
    title: 'Find the First Non-Repeating Character',
    description: 'Find the first character that occurs only once in a string.',
    hint: 'Count each character and search the original string in order.',
    starterCode: `text = "swiss"
# Find and puts the first unique character
`,
    solutionCode: `text = "swiss"

result = text.chars.find do |char|
  text.count(char) == 1
end

puts result || "No unique character"`,
    expectedOutput: 'w',
    explanation: 'In "swiss", \'s\' appears 3 times, \'w\' appears once (first unique), and \'i\' appears once.',
  },
  {
    id: 'ruby_code_42',
    number: 42,
    category: 'Strings & Anagrams',
    level: 'String Programming',
    title: 'Check Whether Two Strings Are Anagrams',
    description: 'Check whether two words contain the same letters in a different order.',
    hint: 'Convert both words to lowercase, sort their characters, and compare them.',
    starterCode: `first = "listen"
second = "silent"
# Check if anagrams and puts "Anagrams" or "Not anagrams"
`,
    solutionCode: `first = "listen"
second = "silent"

a = first.downcase.chars.sort
b = second.downcase.chars.sort

puts a == b ? "Anagrams" : "Not anagrams"`,
    expectedOutput: 'Anagrams',
    explanation: 'Both sorted character arrays match: ["e", "i", "l", "n", "s", "t"].',
  },
  {
    id: 'ruby_code_43',
    number: 43,
    category: 'Strings',
    level: 'String Programming',
    title: 'Find the Longest Word',
    description: 'Find the longest word in a sentence.',
    hint: 'Split the sentence into words and use max_by.',
    starterCode: `sentence = "Ruby programming is interesting"
# Find and puts the longest word using max_by(&:length)
`,
    solutionCode: `sentence = "Ruby programming is interesting"

longest = sentence.split.max_by(&:length)

puts longest`,
    expectedOutput: 'programming',
    explanation: '"programming" (11 chars) is the first word with maximal length in the sentence.',
  },

  // ==========================================
  // LEVEL 5: FUNCTIONS & OOP (44–50)
  // ==========================================
  {
    id: 'ruby_code_44',
    number: 44,
    category: 'Methods',
    level: 'Functions & OOP',
    title: 'Create an Even-or-Odd Function',
    description: 'Create a reusable method that accepts a number and returns whether it is even or odd.',
    hint: 'Define a method using def.',
    starterCode: `# Define def check_even_odd(number)
# Call with 12 and 7 and puts results
`,
    solutionCode: `def check_even_odd(number)
  number.even? ? "Even" : "Odd"
end

puts check_even_odd(12)
puts check_even_odd(7)`,
    expectedOutput: `Even
Odd`,
    explanation: 'Integer#even? returns true for even integers, mapping cleanly to "Even" or "Odd".',
  },
  {
    id: 'ruby_code_45',
    number: 45,
    category: 'Math Methods',
    level: 'Functions & OOP',
    title: 'Find the GCD of Two Numbers',
    description: 'Find the greatest common divisor of two integers.',
    hint: "Use Ruby's built-in gcd method.",
    starterCode: `a = 24
b = 18
# Puts the greatest common divisor using gcd
`,
    solutionCode: `a = 24
b = 18

puts a.gcd(b)`,
    expectedOutput: '6',
    explanation: "Ruby's Integer#gcd returns 6 for integers 24 and 18.",
  },
  {
    id: 'ruby_code_46',
    number: 46,
    category: 'Math Methods',
    level: 'Functions & OOP',
    title: 'Find the LCM of Two Numbers',
    description: 'Find the least common multiple of two integers.',
    hint: "Use Ruby's lcm method.",
    starterCode: `a = 12
b = 18
# Puts the least common multiple using lcm
`,
    solutionCode: `a = 12
b = 18

puts a.lcm(b)`,
    expectedOutput: '36',
    explanation: "Ruby's Integer#lcm computes the least common multiple (36).",
  },
  {
    id: 'ruby_code_47',
    number: 47,
    category: 'Nil Handling',
    level: 'Functions & OOP',
    title: 'Handle Missing Values',
    description: 'Store a name that may be nil. Display the name if it exists; otherwise, display a default message.',
    hint: 'Use the || operator.',
    starterCode: `name = nil
# Puts name or "Name not provided" using ||
`,
    solutionCode: `name = nil

puts name || "Name not provided"`,
    expectedOutput: 'Name not provided',
    explanation: 'The logical OR operator || returns the right operand when the left is nil or false.',
  },
  {
    id: 'ruby_code_48',
    number: 48,
    category: 'Classes & OOP',
    level: 'Functions & OOP',
    title: 'Create a Student Class',
    description: "Create a class containing a student's name and marks, then display their details.",
    hint: 'Use initialize to set instance variables.',
    starterCode: `# Define class Student with initialize(name, marks) and display
# Instantiate Student.new("Kavya", 90) and call display
`,
    solutionCode: `class Student
  def initialize(name, marks)
    @name = name
    @marks = marks
  end

  def display
    puts "Name: #{@name}"
    puts "Marks: #{@marks}"
  end
end

student = Student.new("Kavya", 90)
student.display`,
    expectedOutput: `Name: Kavya
Marks: 90`,
    explanation: 'The initialize constructor binds @name and @marks instance variables.',
  },
  {
    id: 'ruby_code_49',
    number: 49,
    category: 'Classes & Encapsulation',
    level: 'Functions & OOP',
    title: 'Create a Bank Account Class',
    description: 'Create a bank account with deposit and withdrawal methods. Do not allow invalid withdrawals or a negative balance.',
    hint: 'Use an instance variable to store the balance.',
    starterCode: `# Define class BankAccount with deposit, withdraw, and balance methods
# Instantiate with 1000, deposit 500, withdraw 200, and puts balance
`,
    solutionCode: `class BankAccount
  def initialize(balance = 0)
    @balance = [balance, 0].max
  end

  def deposit(amount)
    @balance += amount if amount > 0
  end

  def withdraw(amount)
    if amount > 0 && amount <= @balance
      @balance -= amount
      true
    else
      false
    end
  end

  def balance
    @balance
  end
end

account = BankAccount.new(1000)
account.deposit(500)
account.withdraw(200)

puts account.balance`,
    expectedOutput: '1300',
    explanation: 'Encapsulated @balance verifies non-negative amounts, leaving 1300 balance.',
  },
  {
    id: 'ruby_code_50',
    number: 50,
    category: 'Inheritance & OOP',
    level: 'Functions & OOP',
    title: 'Implement Inheritance',
    description: 'Create a parent class Animal and a child class Dog. The dog should inherit a method from the parent.',
    hint: 'Use the < symbol for inheritance.',
    starterCode: `# Define Animal with speak and Dog < Animal with bark
# Instantiate Dog.new, call speak and bark
`,
    solutionCode: `class Animal
  def speak
    puts "Animal makes a sound"
  end
end

class Dog < Animal
  def bark
    puts "Dog barks"
  end
end

dog = Dog.new
dog.speak
dog.bark`,
    expectedOutput: `Animal makes a sound
Dog barks`,
    explanation: 'Dog < Animal inherits speak from the superclass and defines bark.',
  },

  // ==========================================
  // LEVEL 6: ADVANCED RUBY (51–56)
  // ==========================================
  {
    id: 'ruby_code_51',
    number: 51,
    category: 'Functional Programming',
    level: 'Advanced Ruby',
    title: 'Use map, select, and reject',
    description: 'Given an array, select even numbers and square them.',
    hint: 'Use select to filter values and map to transform them.',
    starterCode: `numbers = [1, 2, 3, 4, 5, 6]
# Select even numbers, square them with map, and output with inspect
`,
    solutionCode: `numbers = [1, 2, 3, 4, 5, 6]

result = numbers
  .select { |n| n.even? }
  .map { |n| n * n }

puts result.inspect`,
    expectedOutput: '[4, 16, 36]',
    explanation: 'Chaining select and map filters [2, 4, 6] and maps to [4, 16, 36].',
  },
  {
    id: 'ruby_code_52',
    number: 52,
    category: 'Algorithms',
    level: 'Advanced Ruby',
    title: 'Implement Binary Search',
    description: 'Find the index of a target in a sorted array. Return -1 if it is missing.',
    hint: 'Compare the target with the middle element and narrow the search range.',
    starterCode: `# Define binary_search(array, target)
# Search for 40 in [10, 20, 30, 40, 50] and puts index
`,
    solutionCode: `def binary_search(array, target)
  low = 0
  high = array.length - 1

  while low <= high
    mid = (low + high) / 2

    if array[mid] == target
      return mid
    elsif array[mid] < target
      low = mid + 1
    else
      high = mid - 1
    end
  end

  -1
end

puts binary_search([10, 20, 30, 40, 50], 40)`,
    expectedOutput: '3',
    explanation: 'Binary search locates 40 at index 3 in logarithmic O(log n) time.',
  },
  {
    id: 'ruby_code_53',
    number: 53,
    category: 'Sorting Algorithms',
    level: 'Advanced Ruby',
    title: 'Implement Bubble Sort',
    description: 'Sort an array in ascending order without using Ruby\'s built-in sorting method.',
    hint: 'Compare adjacent elements and swap them if they are out of order.',
    starterCode: `# Define bubble_sort(array)
# Sort [5, 2, 8, 1, 3] and output with inspect
`,
    solutionCode: `def bubble_sort(array)
  arr = array.dup
  n = arr.length

  (n - 1).times do |i|
    (n - 1 - i).times do |j|
      if arr[j] > arr[j + 1]
        arr[j], arr[j + 1] = arr[j + 1], arr[j]
      end
    end
  end

  arr
end

puts bubble_sort([5, 2, 8, 1, 3]).inspect`,
    expectedOutput: '[1, 2, 3, 5, 8]',
    explanation: 'Parallel assignment swaps adjacent inversion pairs to sort the array.',
  },
  {
    id: 'ruby_code_54',
    number: 54,
    category: 'Hashing & Algorithms',
    level: 'Advanced Ruby',
    title: 'Solve the Two Sum Problem',
    description: 'Find two distinct elements whose sum equals a target and return their indexes.',
    hint: 'Use a hash to store previously visited numbers and their indexes.',
    starterCode: `# Define two_sum(numbers, target)
# Find indexes summing to 9 in [2, 7, 11, 15] and output with inspect
`,
    solutionCode: `def two_sum(numbers, target)
  seen = {}

  numbers.each_with_index do |number, index|
    complement = target - number

    return [seen[complement], index] if seen.key?(complement)

    seen[number] = index
  end

  []
end

puts two_sum([2, 7, 11, 15], 9).inspect`,
    expectedOutput: '[0, 1]',
    explanation: 'Hash lookups identify complement 9 - 7 = 2 at index 0, returning [0, 1].',
  },
  {
    id: 'ruby_code_55',
    number: 55,
    category: 'Data Structures',
    level: 'Advanced Ruby',
    title: 'Implement a Stack',
    description: 'Create a stack supporting push, pop, and peek operations. A stack follows last-in, first-out (LIFO).',
    hint: 'Use an array and push and pop.',
    starterCode: `# Define class Stack with push, pop, and peek
# Push 10, 20 and puts peek and pop
`,
    solutionCode: `class Stack
  def initialize
    @items = []
  end

  def push(value)
    @items.push(value)
  end

  def pop
    @items.pop
  end

  def peek
    @items.last
  end
end

stack = Stack.new
stack.push(10)
stack.push(20)

puts stack.peek
puts stack.pop`,
    expectedOutput: `20
20`,
    explanation: 'Array#pop and Array#last fulfill LIFO semantics, returning the last item 20.',
  },
  {
    id: 'ruby_code_56',
    number: 56,
    category: 'Error Handling',
    level: 'Advanced Ruby',
    title: 'Handle Exceptions',
    description: 'Write a division method that handles attempts to divide by zero.',
    hint: 'Raise an exception and rescue it with begin-rescue.',
    starterCode: `# Define divide(a, b) raising ZeroDivisionError on 0
# Call with begin-rescue block and puts results/messages
`,
    solutionCode: `def divide(a, b)
  raise ZeroDivisionError, "Cannot divide by zero" if b == 0

  a.to_f / b
end

begin
  puts divide(10, 2)
  puts divide(10, 0)
rescue ZeroDivisionError => e
  puts e.message
end`,
    expectedOutput: `5.0
Cannot divide by zero`,
    explanation: 'begin-rescue handles the custom ZeroDivisionError smoothly.',
  },

  // ==========================================
  // LEVEL 7: MINI PROJECTS (57–60)
  // ==========================================
  {
    id: 'ruby_code_57',
    number: 57,
    category: 'Mini Projects',
    level: 'Mini Projects',
    title: 'To-Do List Manager',
    description: 'Build a program that adds tasks, marks tasks as completed, and displays all tasks.',
    hint: 'Store tasks as hashes inside an array.',
    starterCode: `# Implement add_task, complete_task, and show_tasks
`,
    solutionCode: `tasks = []

def add_task(tasks, title)
  tasks << { title: title, completed: false }
end

def complete_task(tasks, index)
  return unless tasks[index]

  tasks[index][:completed] = true
end

def show_tasks(tasks)
  tasks.each do |task|
    status = task[:completed] ? "Done" : "Pending"
    puts "#{task[:title]} - #{status}"
  end
end

add_task(tasks, "Learn Ruby")
add_task(tasks, "Practise coding")
complete_task(tasks, 0)
show_tasks(tasks)`,
    expectedOutput: `Learn Ruby - Done
Practise coding - Pending`,
    explanation: 'Mutating task hashes inside an array tracks completion status across runs.',
  },
  {
    id: 'ruby_code_58',
    number: 58,
    category: 'Mini Projects',
    level: 'Mini Projects',
    title: 'Expense Tracker',
    description: 'Create an expense tracker that stores expenses and calculates total spending.',
    hint: 'Store each expense as a hash and use sum.',
    starterCode: `# Implement add_expense and show_expenses
`,
    solutionCode: `expenses = []

def add_expense(expenses, title, amount)
  return unless amount > 0

  expenses << { title: title, amount: amount }
end

def show_expenses(expenses)
  expenses.each do |expense|
    puts "#{expense[:title]}: ₹#{expense[:amount]}"
  end

  total = expenses.sum { |expense| expense[:amount] }
  puts "Total: ₹#{total}"
end

add_expense(expenses, "Food", 150)
add_expense(expenses, "Travel", 80)
show_expenses(expenses)`,
    expectedOutput: `Food: ₹150
Travel: ₹80
Total: ₹230`,
    explanation: 'Enumerable#sum calculates total ₹230 across dynamic hash items.',
  },
  {
    id: 'ruby_code_59',
    number: 59,
    category: 'Mini Projects',
    level: 'Mini Projects',
    title: 'Contact Book',
    description: 'Create a contact book that stores names and phone numbers and supports searching by name.',
    hint: 'Use a hash with normalized names as keys.',
    starterCode: `# Implement add_contact and search_contact
`,
    solutionCode: `contacts = {}

def add_contact(contacts, name, phone)
  contacts[name.downcase] = {
    name: name,
    phone: phone
  }
end

def search_contact(contacts, name)
  contact = contacts[name.downcase]

  if contact
    puts "#{contact[:name]}: #{contact[:phone]}"
  else
    puts "Contact not found"
  end
end

add_contact(contacts, "Kavya", "9876543210")
search_contact(contacts, "Kavya")`,
    expectedOutput: 'Kavya: 9876543210',
    explanation: 'Downcasing keys enables case-insensitive O(1) hash contact lookup.',
  },
  {
    id: 'ruby_code_60',
    number: 60,
    category: 'Mini Projects',
    level: 'Mini Projects',
    title: 'Student Marks Management System',
    description: 'Store student names and marks, calculate their averages, and assign grades.',
    hint: "Use a hash where each student's name maps to an array of marks.",
    starterCode: `# Loop through students hash, calculate average and grade, and display details
`,
    solutionCode: `students = {
  "Kavya" => [85, 90, 88],
  "Ravi" => [70, 75, 80],
  "Anu" => [95, 92, 98]
}

students.each do |name, marks|
  next if marks.empty?

  average = marks.sum.to_f / marks.length

  grade = if average >= 90
            "A"
          elsif average >= 75
            "B"
          elsif average >= 60
            "C"
          else
            "D"
          end

  puts "#{name}: Average = #{average.round(2)}, Grade = #{grade}"
end`,
    expectedOutput: `Kavya: Average = 87.67, Grade = B
Ravi: Average = 75.0, Grade = B
Anu: Average = 95.0, Grade = A`,
    explanation: 'Iterates through structured marks data, computing rounded averages and grade thresholds.',
  },
];
