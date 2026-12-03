// Scala Coding Practice Questions (60 Comprehensive Questions across 6 Levels)
// Level 1: Basics and Conditionals (1–15)
// Level 2: Number Logic and Patterns (16–25)
// Level 3: Lists and Collections (26–35)
// Level 4: String Programming (36–43)
// Level 5: Functions and Object-Oriented Programming (44–50)
// Level 6: Advanced Scala Programming (51–60)

export interface ScalaCodingQuestion {
  id: string;
  number: number;
  category: string;
  level:
    | 'Basics & Conditionals'
    | 'Numbers & Patterns'
    | 'Lists & Collections'
    | 'String Programming'
    | 'Functions & OOP'
    | 'Advanced Scala';
  title: string;
  description: string;
  hint: string;
  starterCode: string;
  solutionCode: string;
  expectedOutput: string;
  explanation: string;
}

export const SCALA_CODING_PRACTICE_QUESTIONS: ScalaCodingQuestion[] = [
  // ==========================================
  // LEVEL 1: BASICS & CONDITIONALS (1–15)
  // ==========================================
  {
    id: 'scala_code_01',
    number: 1,
    category: 'Basics',
    level: 'Basics & Conditionals',
    title: 'Print Hello World',
    description: 'Write a Scala program to display "Hello, World!" on standard output.',
    hint: 'Use println().',
    starterCode: `object Main {
  def main(args: Array[String]): Unit = {
    // Write your code here
  }
}`,
    solutionCode: `object Main {
  def main(args: Array[String]): Unit = {
    println("Hello, World!")
  }
}`,
    expectedOutput: `Hello, World!`,
    explanation: 'println() prints the string argument to standard output followed by a newline.',
  },
  {
    id: 'scala_code_02',
    number: 2,
    category: 'Basics',
    level: 'Basics & Conditionals',
    title: 'Print Your Details',
    description: 'Display your name, age, and college on separate lines using println().',
    hint: 'Use multiple println() statements.',
    starterCode: `object Main {
  def main(args: Array[String]): Unit = {
    // Display Name, Age, and College
  }
}`,
    solutionCode: `object Main {
  def main(args: Array[String]): Unit = {
    println("Name: Kavya")
    println("Age: 20")
    println("College: Vignan's Institute")
  }
}`,
    expectedOutput: `Name: Kavya
Age: 20
College: Vignan's Institute`,
    explanation: 'Sequential println() calls write each string on its own line.',
  },
  {
    id: 'scala_code_03',
    number: 3,
    category: 'Arithmetic',
    level: 'Basics & Conditionals',
    title: 'Add Two Numbers',
    description: 'Store two immutable values a = 10 and b = 20 and print their sum.',
    hint: 'Use val to declare variables and the + operator.',
    starterCode: `object Main {
  def main(args: Array[String]): Unit = {
    val a = 10
    val b = 20
    // Compute and print sum
  }
}`,
    solutionCode: `object Main {
  def main(args: Array[String]): Unit = {
    val a = 10
    val b = 20
    println(a + b)
  }
}`,
    expectedOutput: `30`,
    explanation: 'val creates immutable references in Scala; 10 + 20 evaluates to 30.',
  },
  {
    id: 'scala_code_04',
    number: 4,
    category: 'Arithmetic',
    level: 'Basics & Conditionals',
    title: 'Perform Arithmetic Operations',
    description: 'Given numbers 20 and 6, calculate and display their sum, difference, product, quotient, and remainder using string interpolation.',
    hint: 'Use +, -, *, /, %, and s"..." string interpolation.',
    starterCode: `object Main {
  def main(args: Array[String]): Unit = {
    val a = 20
    val b = 6
    // Print sum, difference, product, quotient, remainder
  }
}`,
    solutionCode: `object Main {
  def main(args: Array[String]): Unit = {
    val a = 20
    val b = 6

    println(s"Sum: \${a + b}")
    println(s"Difference: \${a - b}")
    println(s"Product: \${a * b}")
    println(s"Quotient: \${a / b}")
    println(s"Remainder: \${a % b}")
  }
}`,
    expectedOutput: `Sum: 26
Difference: 14
Product: 120
Quotient: 3
Remainder: 2`,
    explanation: 'Scala s"..." interpolator evaluates expressions within ${...} directly inside string literals.',
  },
  {
    id: 'scala_code_05',
    number: 5,
    category: 'Variables',
    level: 'Basics & Conditionals',
    title: 'Swap Two Variables',
    description: 'Exchange the values of two mutable variables (a = 10, b = 20) using a temporary variable.',
    hint: 'Declare mutable variables with var and store a in val temp.',
    starterCode: `object Main {
  def main(args: Array[String]): Unit = {
    var a = 10
    var b = 20
    // Swap a and b
  }
}`,
    solutionCode: `object Main {
  def main(args: Array[String]): Unit = {
    var a = 10
    var b = 20

    val temp = a
    a = b
    b = temp

    println(s"a = $a, b = $b")
  }
}`,
    expectedOutput: `a = 20, b = 10`,
    explanation: 'var declares re-assignable mutable variables in Scala.',
  },
  {
    id: 'scala_code_06',
    number: 6,
    category: 'Conditionals',
    level: 'Basics & Conditionals',
    title: 'Check Even or Odd',
    description: 'Determine whether an integer (15) is even or odd using the modulo operator.',
    hint: 'Check if n % 2 == 0.',
    starterCode: `object Main {
  def main(args: Array[String]): Unit = {
    val n = 15
    // Check if even or odd
  }
}`,
    solutionCode: `object Main {
  def main(args: Array[String]): Unit = {
    val n = 15

    if (n % 2 == 0)
      println("Even")
    else
      println("Odd")
  }
}`,
    expectedOutput: `Odd`,
    explanation: '15 % 2 yields 1, taking the else branch and printing "Odd".',
  },
  {
    id: 'scala_code_07',
    number: 7,
    category: 'Conditionals',
    level: 'Basics & Conditionals',
    title: 'Find the Largest of Two Numbers',
    description: 'Compare two numbers (a = 25, b = 40) and print the larger one.',
    hint: 'Use if (a > b) ... else ...',
    starterCode: `object Main {
  def main(args: Array[String]): Unit = {
    val a = 25
    val b = 40
    // Print larger number
  }
}`,
    solutionCode: `object Main {
  def main(args: Array[String]): Unit = {
    val a = 25
    val b = 40

    if (a > b) println(a)
    else println(b)
  }
}`,
    expectedOutput: `40`,
    explanation: '40 is strictly greater than 25.',
  },
  {
    id: 'scala_code_08',
    number: 8,
    category: 'Conditionals',
    level: 'Basics & Conditionals',
    title: 'Find the Largest of Three Numbers',
    description: 'Find the maximum value among three integers (a = 10, b = 50, c = 30) using if as an expression.',
    hint: 'In Scala, if-else is an expression that yields a value.',
    starterCode: `object Main {
  def main(args: Array[String]): Unit = {
    val a = 10
    val b = 50
    val c = 30
    // Find largest using if expression
  }
}`,
    solutionCode: `object Main {
  def main(args: Array[String]): Unit = {
    val a = 10
    val b = 50
    val c = 30

    val largest = if (a >= b && a >= c) a
                  else if (b >= c) b
                  else c

    println(largest)
  }
}`,
    expectedOutput: `50`,
    explanation: 'In Scala, if-else evaluates to a value that can be assigned directly to val largest.',
  },
  {
    id: 'scala_code_09',
    number: 9,
    category: 'Conditionals',
    level: 'Basics & Conditionals',
    title: 'Check Positive, Negative, or Zero',
    description: 'Classify an integer (-8) as "Positive", "Negative", or "Zero".',
    hint: 'Compare with 0 using if, else if, else.',
    starterCode: `object Main {
  def main(args: Array[String]): Unit = {
    val n = -8
    // Check positive, negative, or zero
  }
}`,
    solutionCode: `object Main {
  def main(args: Array[String]): Unit = {
    val n = -8

    if (n > 0) println("Positive")
    else if (n < 0) println("Negative")
    else println("Zero")
  }
}`,
    expectedOutput: `Negative`,
    explanation: '-8 is less than 0, printing "Negative".',
  },
  {
    id: 'scala_code_10',
    number: 10,
    category: 'Arithmetic',
    level: 'Basics & Conditionals',
    title: 'Calculate Simple Interest',
    description: 'Calculate simple interest using principal = 1000.0, rate = 5.0, and time = 2.0 years.',
    hint: 'Formula: (P * R * T) / 100.',
    starterCode: `object Main {
  def main(args: Array[String]): Unit = {
    val p = 1000.0
    val r = 5.0
    val t = 2.0
    // Compute interest
  }
}`,
    solutionCode: `object Main {
  def main(args: Array[String]): Unit = {
    val p = 1000.0
    val r = 5.0
    val t = 2.0

    val interest = (p * r * t) / 100
    println(interest)
  }
}`,
    expectedOutput: `100.0`,
    explanation: '(1000.0 * 5.0 * 2.0) / 100 = 100.0.',
  },
  {
    id: 'scala_code_11',
    number: 11,
    category: 'Conditionals',
    level: 'Basics & Conditionals',
    title: 'Check Voting Eligibility',
    description: 'Check whether a person of age 20 is eligible to vote (age >= 18).',
    hint: 'Use if (age >= 18).',
    starterCode: `object Main {
  def main(args: Array[String]): Unit = {
    val age = 20
    // Check voting eligibility
  }
}`,
    solutionCode: `object Main {
  def main(args: Array[String]): Unit = {
    val age = 20

    if (age >= 18) println("Eligible to vote")
    else println("Not eligible to vote")
  }
}`,
    expectedOutput: `Eligible to vote`,
    explanation: '20 is greater than or equal to 18, so the person is eligible.',
  },
  {
    id: 'scala_code_12',
    number: 12,
    category: 'Arithmetic',
    level: 'Basics & Conditionals',
    title: 'Calculate the Area of a Circle',
    description: 'Find the area of a circle with radius 5.0 using math.Pi * radius * radius.',
    hint: 'Use math.Pi and Double precision.',
    starterCode: `object Main {
  def main(args: Array[String]): Unit = {
    val radius = 5.0
    // Calculate area
  }
}`,
    solutionCode: `object Main {
  def main(args: Array[String]): Unit = {
    val radius = 5.0
    val area = math.Pi * radius * radius

    println(area)
  }
}`,
    expectedOutput: `78.53981633974483`,
    explanation: 'math.Pi * 5.0 * 5.0 evaluates to ~78.5398.',
  },
  {
    id: 'scala_code_13',
    number: 13,
    category: 'Arithmetic',
    level: 'Basics & Conditionals',
    title: 'Convert Celsius to Fahrenheit',
    description: 'Convert 25.0 degrees Celsius to Fahrenheit using formula: (C * 9 / 5) + 32.',
    hint: 'Use floating-point Double values.',
    starterCode: `object Main {
  def main(args: Array[String]): Unit = {
    val celsius = 25.0
    // Convert to Fahrenheit
  }
}`,
    solutionCode: `object Main {
  def main(args: Array[String]): Unit = {
    val celsius = 25.0
    val fahrenheit = (celsius * 9 / 5) + 32

    println(fahrenheit)
  }
}`,
    expectedOutput: `77.0`,
    explanation: '(25.0 * 9 / 5) + 32 = 45.0 + 32 = 77.0.',
  },
  {
    id: 'scala_code_14',
    number: 14,
    category: 'Loops',
    level: 'Basics & Conditionals',
    title: 'Print a Multiplication Table',
    description: 'Print the multiplication table of 5 from 1 to 10 in format "5 x i = result".',
    hint: 'Use a for comprehension: for (i <- 1 to 10).',
    starterCode: `object Main {
  def main(args: Array[String]): Unit = {
    val n = 5
    // Loop from 1 to 10
  }
}`,
    solutionCode: `object Main {
  def main(args: Array[String]): Unit = {
    val n = 5

    for (i <- 1 to 10) {
      println(s"$n x $i = \${n * i}")
    }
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
    explanation: '1 to 10 creates an inclusive Range in Scala.',
  },
  {
    id: 'scala_code_15',
    number: 15,
    category: 'Loops',
    level: 'Basics & Conditionals',
    title: 'Sum Natural Numbers',
    description: 'Calculate the sum of first n numbers (n = 10).',
    hint: 'Initialize var sum = 0 and accumulate using a loop.',
    starterCode: `object Main {
  def main(args: Array[String]): Unit = {
    val n = 10
    var sum = 0
    // Sum numbers from 1 to n
  }
}`,
    solutionCode: `object Main {
  def main(args: Array[String]): Unit = {
    val n = 10
    var sum = 0

    for (i <- 1 to n) {
      sum += i
    }

    println(sum)
  }
}`,
    expectedOutput: `55`,
    explanation: 'Sum of 1 through 10 is 55.',
  },

  // ==========================================
  // LEVEL 2: NUMBER LOGIC & PATTERNS (16–25)
  // ==========================================
  {
    id: 'scala_code_16',
    number: 16,
    category: 'Number Logic',
    level: 'Numbers & Patterns',
    title: 'Find the Factorial of a Number',
    description: 'Calculate the factorial of 5 (5! = 120).',
    hint: 'Multiply numbers from 1 to n using a loop or product.',
    starterCode: `object Main {
  def main(args: Array[String]): Unit = {
    val n = 5
    var fact = 1
    // Compute factorial
  }
}`,
    solutionCode: `object Main {
  def main(args: Array[String]): Unit = {
    val n = 5
    var fact = 1

    for (i <- 1 to n) {
      fact *= i
    }

    println(fact)
  }
}`,
    expectedOutput: `120`,
    explanation: 'Factorial 5! = 1 * 2 * 3 * 4 * 5 = 120.',
  },
  {
    id: 'scala_code_17',
    number: 17,
    category: 'Number Logic',
    level: 'Numbers & Patterns',
    title: 'Reverse a Number',
    description: 'Reverse the digits of integer 1234 to produce 4321.',
    hint: 'Use % 10 to extract the rightmost digit and / 10 to shift.',
    starterCode: `object Main {
  def main(args: Array[String]): Unit = {
    var n = 1234
    var reversed = 0
    // Reverse digits
  }
}`,
    solutionCode: `object Main {
  def main(args: Array[String]): Unit = {
    var n = 1234
    var reversed = 0

    while (n > 0) {
      reversed = reversed * 10 + n % 10
      n /= 10
    }

    println(reversed)
  }
}`,
    expectedOutput: `4321`,
    explanation: 'Extracts digits from right to left and builds the reversed integer.',
  },
  {
    id: 'scala_code_18',
    number: 18,
    category: 'Number Logic',
    level: 'Numbers & Patterns',
    title: 'Count the Digits',
    description: 'Count how many digits are present in 12345 (5 digits).',
    hint: 'Repeatedly divide by 10 and increment a counter.',
    starterCode: `object Main {
  def main(args: Array[String]): Unit = {
    var n = 12345
    var count = 0
    // Count digits
  }
}`,
    solutionCode: `object Main {
  def main(args: Array[String]): Unit = {
    var n = 12345
    var count = 0

    if (n == 0) count = 1
    else {
      n = math.abs(n)
      while (n > 0) {
        count += 1
        n /= 10
      }
    }

    println(count)
  }
}`,
    expectedOutput: `5`,
    explanation: '12345 has 5 digits.',
  },
  {
    id: 'scala_code_19',
    number: 19,
    category: 'Number Logic',
    level: 'Numbers & Patterns',
    title: 'Find the Sum of Digits',
    description: 'Calculate the sum of all digits in 123 (1 + 2 + 3 = 6).',
    hint: 'Add n % 10 to sum and divide n by 10.',
    starterCode: `object Main {
  def main(args: Array[String]): Unit = {
    var n = 123
    var sum = 0
    // Sum digits
  }
}`,
    solutionCode: `object Main {
  def main(args: Array[String]): Unit = {
    var n = 123
    var sum = 0

    while (n > 0) {
      sum += n % 10
      n /= 10
    }

    println(sum)
  }
}`,
    expectedOutput: `6`,
    explanation: '1 + 2 + 3 = 6.',
  },
  {
    id: 'scala_code_20',
    number: 20,
    category: 'Number Logic',
    level: 'Numbers & Patterns',
    title: 'Check a Palindrome Number',
    description: 'Check whether integer 121 reads the same forward and backward.',
    hint: 'Reverse the number and compare with the original value.',
    starterCode: `object Main {
  def main(args: Array[String]): Unit = {
    val n = 121
    // Check if palindrome
  }
}`,
    solutionCode: `object Main {
  def main(args: Array[String]): Unit = {
    val n = 121
    var temp = n
    var reversed = 0

    while (temp > 0) {
      reversed = reversed * 10 + temp % 10
      temp /= 10
    }

    if (n == reversed) println("Palindrome")
    else println("Not a palindrome")
  }
}`,
    expectedOutput: `Palindrome`,
    explanation: '121 reversed is 121, matching the original integer.',
  },
  {
    id: 'scala_code_21',
    number: 21,
    category: 'Number Logic',
    level: 'Numbers & Patterns',
    title: 'Check an Armstrong Number',
    description: 'Check whether 153 is an Armstrong number (1³ + 5³ + 3³ = 153).',
    hint: 'Count the digits, then sum math.pow(digit, digits).toInt.',
    starterCode: `object Main {
  def main(args: Array[String]): Unit = {
    val n = 153
    // Check if Armstrong
  }
}`,
    solutionCode: `object Main {
  def main(args: Array[String]): Unit = {
    val n = 153
    val digits = n.toString.length
    var temp = n
    var sum = 0

    while (temp > 0) {
      val digit = temp % 10
      sum += math.pow(digit, digits).toInt
      temp /= 10
    }

    if (sum == n) println("Armstrong number")
    else println("Not an Armstrong number")
  }
}`,
    expectedOutput: `Armstrong number`,
    explanation: '1^3 + 5^3 + 3^3 = 1 + 125 + 27 = 153.',
  },
  {
    id: 'scala_code_22',
    number: 22,
    category: 'Number Logic',
    level: 'Numbers & Patterns',
    title: 'Check a Prime Number',
    description: 'Determine whether 17 is a prime number.',
    hint: 'Test divisors while i * i <= n.',
    starterCode: `object Main {
  def main(args: Array[String]): Unit = {
    val n = 17
    // Check if prime
  }
}`,
    solutionCode: `object Main {
  def main(args: Array[String]): Unit = {
    val n = 17
    var prime = n > 1
    var i = 2

    while (i <= n / i && prime) {
      if (n % i == 0) prime = false
      i += 1
    }

    println(if (prime) "Prime" else "Not prime")
  }
}`,
    expectedOutput: `Prime`,
    explanation: '17 has no positive integer factors other than 1 and 17.',
  },
  {
    id: 'scala_code_23',
    number: 23,
    category: 'Number Logic',
    level: 'Numbers & Patterns',
    title: 'Print Prime Numbers in a Range',
    description: 'Display all prime numbers between 2 and 50 separated by spaces.',
    hint: 'Use an outer loop from 2 to 50 and check divisibility.',
    starterCode: `object Main {
  def main(args: Array[String]): Unit = {
    // Print primes in range 2 to 50
  }
}`,
    solutionCode: `object Main {
  def main(args: Array[String]): Unit = {
    for (n <- 2 to 50) {
      var prime = true
      var i = 2

      while (i <= n / i && prime) {
        if (n % i == 0) prime = false
        i += 1
      }

      if (prime) print(s"$n ")
    }
  }
}`,
    expectedOutput: `2 3 5 7 11 13 17 19 23 29 31 37 41 43 47 `,
    explanation: 'Filters and outputs prime numbers between 2 and 50.',
  },
  {
    id: 'scala_code_24',
    number: 24,
    category: 'Number Logic',
    level: 'Numbers & Patterns',
    title: 'Generate the Fibonacci Series',
    description: 'Print the first 10 Fibonacci numbers starting from 0, 1 separated by spaces.',
    hint: 'Start with a = 0, b = 1, and update next = a + b.',
    starterCode: `object Main {
  def main(args: Array[String]): Unit = {
    var a = 0
    var b = 1
    // Generate first 10 Fibonacci numbers
  }
}`,
    solutionCode: `object Main {
  def main(args: Array[String]): Unit = {
    var a = 0
    var b = 1

    for (i <- 1 to 10) {
      print(s"$a ")
      val next = a + b
      a = b
      b = next
    }
  }
}`,
    expectedOutput: `0 1 1 2 3 5 8 13 21 34 `,
    explanation: 'Generates sequence where F(n) = F(n-1) + F(n-2).',
  },
  {
    id: 'scala_code_25',
    number: 25,
    category: 'Patterns',
    level: 'Numbers & Patterns',
    title: 'Print a Star Triangle',
    description: 'Print a right-angled triangle with 5 rows of stars (* ).',
    hint: 'Use nested loops: outer 1 to 5, inner 1 to i.',
    starterCode: `object Main {
  def main(args: Array[String]): Unit = {
    // Print star pattern
  }
}`,
    solutionCode: `object Main {
  def main(args: Array[String]): Unit = {
    for (i <- 1 to 5) {
      for (j <- 1 to i) {
        print("* ")
      }
      println()
    }
  }
}`,
    expectedOutput: `* 
* * 
* * * 
* * * * 
* * * * * `,
    explanation: 'Outputs i asterisks per line up to row 5.',
  },

  // ==========================================
  // LEVEL 3: LISTS & COLLECTIONS (26–35)
  // ==========================================
  {
    id: 'scala_code_26',
    number: 26,
    category: 'Collections',
    level: 'Lists & Collections',
    title: 'Find the Largest Element in a List',
    description: 'Find the maximum value in List(10, 45, 23, 67, 12).',
    hint: 'Use numbers.max.',
    starterCode: `object Main {
  def main(args: Array[String]): Unit = {
    val numbers = List(10, 45, 23, 67, 12)
    // Find max
  }
}`,
    solutionCode: `object Main {
  def main(args: Array[String]): Unit = {
    val numbers = List(10, 45, 23, 67, 12)
    println(numbers.max)
  }
}`,
    expectedOutput: `67`,
    explanation: 'numbers.max returns the largest element in the collection.',
  },
  {
    id: 'scala_code_27',
    number: 27,
    category: 'Collections',
    level: 'Lists & Collections',
    title: 'Find the Smallest Element in a List',
    description: 'Find the minimum value in List(10, 45, 3, 67, 12).',
    hint: 'Use numbers.min.',
    starterCode: `object Main {
  def main(args: Array[String]): Unit = {
    val numbers = List(10, 45, 3, 67, 12)
    // Find min
  }
}`,
    solutionCode: `object Main {
  def main(args: Array[String]): Unit = {
    val numbers = List(10, 45, 3, 67, 12)
    println(numbers.min)
  }
}`,
    expectedOutput: `3`,
    explanation: 'numbers.min returns the smallest element in the collection.',
  },
  {
    id: 'scala_code_28',
    number: 28,
    category: 'Collections',
    level: 'Lists & Collections',
    title: 'Calculate the Average of a List',
    description: 'Calculate the average of all elements in List(10, 20, 30, 40) using Double precision.',
    hint: 'Divide numbers.sum.toDouble by numbers.size.',
    starterCode: `object Main {
  def main(args: Array[String]): Unit = {
    val numbers = List(10, 20, 30, 40)
    // Calculate average
  }
}`,
    solutionCode: `object Main {
  def main(args: Array[String]): Unit = {
    val numbers = List(10, 20, 30, 40)
    val average = numbers.sum.toDouble / numbers.size

    println(average)
  }
}`,
    expectedOutput: `25.0`,
    explanation: '100 / 4 = 25.0.',
  },
  {
    id: 'scala_code_29',
    number: 29,
    category: 'Collections',
    level: 'Lists & Collections',
    title: 'Reverse a List',
    description: 'Display the elements of List(1, 2, 3, 4, 5) in reverse order.',
    hint: 'Use numbers.reverse.',
    starterCode: `object Main {
  def main(args: Array[String]): Unit = {
    val numbers = List(1, 2, 3, 4, 5)
    // Reverse list
  }
}`,
    solutionCode: `object Main {
  def main(args: Array[String]): Unit = {
    val numbers = List(1, 2, 3, 4, 5)
    println(numbers.reverse)
  }
}`,
    expectedOutput: `List(5, 4, 3, 2, 1)`,
    explanation: '.reverse produces an immutable list with elements in reverse order.',
  },
  {
    id: 'scala_code_30',
    number: 30,
    category: 'Collections',
    level: 'Lists & Collections',
    title: 'Sort a List',
    description: 'Sort List(5, 2, 8, 1, 3) in ascending order.',
    hint: 'Use numbers.sorted.',
    starterCode: `object Main {
  def main(args: Array[String]): Unit = {
    val numbers = List(5, 2, 8, 1, 3)
    // Sort list
  }
}`,
    solutionCode: `object Main {
  def main(args: Array[String]): Unit = {
    val numbers = List(5, 2, 8, 1, 3)
    println(numbers.sorted)
  }
}`,
    expectedOutput: `List(1, 2, 3, 5, 8)`,
    explanation: '.sorted uses natural ordering to sort elements.',
  },
  {
    id: 'scala_code_31',
    number: 31,
    category: 'Collections',
    level: 'Lists & Collections',
    title: 'Remove Duplicate Elements',
    description: 'Create a list containing only unique elements from List(1, 2, 2, 3, 4, 4, 5).',
    hint: 'Use numbers.distinct.',
    starterCode: `object Main {
  def main(args: Array[String]): Unit = {
    val numbers = List(1, 2, 2, 3, 4, 4, 5)
    // Remove duplicates
  }
}`,
    solutionCode: `object Main {
  def main(args: Array[String]): Unit = {
    val numbers = List(1, 2, 2, 3, 4, 4, 5)
    println(numbers.distinct)
  }
}`,
    expectedOutput: `List(1, 2, 3, 4, 5)`,
    explanation: '.distinct keeps the first occurrence of each element preserving order.',
  },
  {
    id: 'scala_code_32',
    number: 32,
    category: 'Collections',
    level: 'Lists & Collections',
    title: 'Count Even and Odd Numbers',
    description: 'Count the even and odd elements in List(1, 2, 3, 4, 5, 6).',
    hint: 'Use numbers.count(_ % 2 == 0) and numbers.count(_ % 2 != 0).',
    starterCode: `object Main {
  def main(args: Array[String]): Unit = {
    val numbers = List(1, 2, 3, 4, 5, 6)
    // Count evens and odds
  }
}`,
    solutionCode: `object Main {
  def main(args: Array[String]): Unit = {
    val numbers = List(1, 2, 3, 4, 5, 6)

    val evenCount = numbers.count(_ % 2 == 0)
    val oddCount = numbers.count(_ % 2 != 0)

    println(s"Even: $evenCount")
    println(s"Odd: $oddCount")
  }
}`,
    expectedOutput: `Even: 3
Odd: 3`,
    explanation: 'There are 3 even numbers (2, 4, 6) and 3 odd numbers (1, 3, 5).',
  },
  {
    id: 'scala_code_33',
    number: 33,
    category: 'Collections',
    level: 'Lists & Collections',
    title: 'Find the Second-Largest Distinct Number',
    description: 'Find the second-largest distinct value in List(10, 30, 20, 30, 15).',
    hint: 'Remove duplicates with .distinct, sort with .sorted, and index second-last.',
    starterCode: `object Main {
  def main(args: Array[String]): Unit = {
    val numbers = List(10, 30, 20, 30, 15)
    // Find second largest distinct
  }
}`,
    solutionCode: `object Main {
  def main(args: Array[String]): Unit = {
    val numbers = List(10, 30, 20, 30, 15)
    val distinctNumbers = numbers.distinct.sorted

    if (distinctNumbers.size >= 2)
      println(distinctNumbers(distinctNumbers.size - 2))
    else
      println("No second-largest distinct number")
  }
}`,
    expectedOutput: `20`,
    explanation: 'Distinct sorted elements are 10, 15, 20, 30. Second largest is 20.',
  },
  {
    id: 'scala_code_34',
    number: 34,
    category: 'Collections',
    level: 'Lists & Collections',
    title: 'Merge Two Lists',
    description: 'Combine List(1, 2, 3) and List(4, 5, 6) using the ++ operator.',
    hint: 'Use first ++ second.',
    starterCode: `object Main {
  def main(args: Array[String]): Unit = {
    val first = List(1, 2, 3)
    val second = List(4, 5, 6)
    // Merge lists
  }
}`,
    solutionCode: `object Main {
  def main(args: Array[String]): Unit = {
    val first = List(1, 2, 3)
    val second = List(4, 5, 6)

    println(first ++ second)
  }
}`,
    expectedOutput: `List(1, 2, 3, 4, 5, 6)`,
    explanation: 'The ++ operator concatenates two iterable collections.',
  },
  {
    id: 'scala_code_35',
    number: 35,
    category: 'Collections',
    level: 'Lists & Collections',
    title: 'Find Common Elements Between Two Lists',
    description: 'Display elements appearing in both List(1, 2, 3, 4) and List(3, 4, 5, 6).',
    hint: 'Use first.filter(second.contains).distinct.',
    starterCode: `object Main {
  def main(args: Array[String]): Unit = {
    val first = List(1, 2, 3, 4)
    val second = List(3, 4, 5, 6)
    // Find intersection
  }
}`,
    solutionCode: `object Main {
  def main(args: Array[String]): Unit = {
    val first = List(1, 2, 3, 4)
    val second = List(3, 4, 5, 6)

    println(first.filter(second.contains).distinct)
  }
}`,
    expectedOutput: `List(3, 4)`,
    explanation: '3 and 4 are present in both lists.',
  },

  // ==========================================
  // LEVEL 4: STRING PROGRAMMING (36–43)
  // ==========================================
  {
    id: 'scala_code_36',
    number: 36,
    category: 'Strings',
    level: 'String Programming',
    title: 'Reverse a String',
    description: 'Reverse string "Scala" to produce "alacS".',
    hint: 'Use text.reverse.',
    starterCode: `object Main {
  def main(args: Array[String]): Unit = {
    val text = "Scala"
    // Reverse string
  }
}`,
    solutionCode: `object Main {
  def main(args: Array[String]): Unit = {
    val text = "Scala"
    println(text.reverse)
  }
}`,
    expectedOutput: `alacS`,
    explanation: 'StringOps provides .reverse method on Scala strings.',
  },
  {
    id: 'scala_code_37',
    number: 37,
    category: 'Strings',
    level: 'String Programming',
    title: 'Check a Palindrome String',
    description: 'Check whether word "madam" reads the same forward and backward.',
    hint: 'Compare text == text.reverse.',
    starterCode: `object Main {
  def main(args: Array[String]): Unit = {
    val text = "madam"
    // Check if palindrome
  }
}`,
    solutionCode: `object Main {
  def main(args: Array[String]): Unit = {
    val text = "madam"

    if (text == text.reverse)
      println("Palindrome")
    else
      println("Not a palindrome")
  }
}`,
    expectedOutput: `Palindrome`,
    explanation: '"madam" reversed is "madam", so it is a palindrome.',
  },
  {
    id: 'scala_code_38',
    number: 38,
    category: 'Strings',
    level: 'String Programming',
    title: 'Count Vowels and Consonants',
    description: 'Count vowels and consonants in "Scala Programming".',
    hint: 'Convert to lowercase and check if ch.isLetter and "aeiou".contains(ch).',
    starterCode: `object Main {
  def main(args: Array[String]): Unit = {
    val text = "Scala Programming".toLowerCase
    // Count vowels and consonants
  }
}`,
    solutionCode: `object Main {
  def main(args: Array[String]): Unit = {
    val text = "Scala Programming".toLowerCase
    var vowels = 0
    var consonants = 0

    for (ch <- text) {
      if (ch.isLetter) {
        if ("aeiou".contains(ch)) vowels += 1
        else consonants += 1
      }
    }

    println(s"Vowels: $vowels")
    println(s"Consonants: $consonants")
  }
}`,
    expectedOutput: `Vowels: 5
Consonants: 11`,
    explanation: 'Vowels: a, a, o, a, i (5). Consonants: s, c, l, p, r, g, r, m, m, n, g (11).',
  },
  {
    id: 'scala_code_39',
    number: 39,
    category: 'Strings',
    level: 'String Programming',
    title: 'Count Words in a Sentence',
    description: 'Count words in "Scala is easy to learn", ignoring extra spaces.',
    hint: 'Use trim and split("\\\\s+").length.',
    starterCode: `object Main {
  def main(args: Array[String]): Unit = {
    val sentence = "Scala is easy to learn"
    // Count words
  }
}`,
    solutionCode: `object Main {
  def main(args: Array[String]): Unit = {
    val sentence = "Scala is easy to learn"
    val trimmed = sentence.trim

    val count =
      if (trimmed.isEmpty) 0
      else trimmed.split("\\\\s+").length

    println(count)
  }
}`,
    expectedOutput: `5`,
    explanation: 'The sentence has 5 space-delimited words.',
  },
  {
    id: 'scala_code_40',
    number: 40,
    category: 'Strings',
    level: 'String Programming',
    title: 'Convert a String to Uppercase and Lowercase',
    description: 'Display "Hello Scala" in both uppercase and lowercase.',
    hint: 'Use toUpperCase and toLowerCase.',
    starterCode: `object Main {
  def main(args: Array[String]): Unit = {
    val text = "Hello Scala"
    // Print uppercase and lowercase
  }
}`,
    solutionCode: `object Main {
  def main(args: Array[String]): Unit = {
    val text = "Hello Scala"

    println(text.toUpperCase)
    println(text.toLowerCase)
  }
}`,
    expectedOutput: `HELLO SCALA
hello scala`,
    explanation: 'toUpperCase and toLowerCase transform string casing.',
  },
  {
    id: 'scala_code_41',
    number: 41,
    category: 'Strings',
    level: 'String Programming',
    title: 'Count the Occurrences of a Character',
    description: 'Count how many times character \'m\' appears in "programming".',
    hint: 'Use text.count(_ == target).',
    starterCode: `object Main {
  def main(args: Array[String]): Unit = {
    val text = "programming"
    val target = 'm'
    // Count occurrences
  }
}`,
    solutionCode: `object Main {
  def main(args: Array[String]): Unit = {
    val text = "programming"
    val target = 'm'

    println(text.count(_ == target))
  }
}`,
    expectedOutput: `2`,
    explanation: '\'m\' appears twice in "programming".',
  },
  {
    id: 'scala_code_42',
    number: 42,
    category: 'Strings',
    level: 'String Programming',
    title: 'Check Whether Two Strings Are Anagrams',
    description: 'Determine whether words "listen" and "silent" are anagrams.',
    hint: 'Sort characters of both lowercase strings and compare.',
    starterCode: `object Main {
  def main(args: Array[String]): Unit = {
    val first = "listen"
    val second = "silent"
    // Check anagrams
  }
}`,
    solutionCode: `object Main {
  def main(args: Array[String]): Unit = {
    val first = "listen"
    val second = "silent"

    val a = first.toLowerCase.sorted
    val b = second.toLowerCase.sorted

    println(if (a == b) "Anagrams" else "Not anagrams")
  }
}`,
    expectedOutput: `Anagrams`,
    explanation: 'Both words contain the same characters in identical frequencies.',
  },
  {
    id: 'scala_code_43',
    number: 43,
    category: 'Strings',
    level: 'String Programming',
    title: 'Find the Longest Word in a Sentence',
    description: 'Identify the longest word in "Scala programming is interesting".',
    hint: 'Split words and use maxBy(_.length).',
    starterCode: `object Main {
  def main(args: Array[String]): Unit = {
    val sentence = "Scala programming is interesting"
    // Find longest word
  }
}`,
    solutionCode: `object Main {
  def main(args: Array[String]): Unit = {
    val sentence = "Scala programming is interesting"
    val words = sentence.split("\\\\s+")

    println(words.maxBy(_.length))
  }
}`,
    expectedOutput: `programming`,
    explanation: '"programming" has 11 characters (tied with "interesting", maxBy returns first).',
  },

  // ==========================================
  // LEVEL 5: FUNCTIONS & OOP (44–50)
  // ==========================================
  {
    id: 'scala_code_44',
    number: 44,
    category: 'Functions',
    level: 'Functions & OOP',
    title: 'Create a Function to Check Even or Odd',
    description: 'Write a function checkNumber(n: Int): String that returns "Even" or "Odd".',
    hint: 'Use def checkNumber(n: Int): String.',
    starterCode: `object Main {
  // Define checkNumber function

  def main(args: Array[String]): Unit = {
    println(checkNumber(12))
    println(checkNumber(7))
  }
}`,
    solutionCode: `object Main {
  def checkNumber(n: Int): String = {
    if (n % 2 == 0) "Even"
    else "Odd"
  }

  def main(args: Array[String]): Unit = {
    println(checkNumber(12))
    println(checkNumber(7))
  }
}`,
    expectedOutput: `Even
Odd`,
    explanation: 'Method checkNumber evaluates modulo 2 and returns string result.',
  },
  {
    id: 'scala_code_45',
    number: 45,
    category: 'Functions',
    level: 'Functions & OOP',
    title: 'Find the GCD of Two Numbers',
    description: 'Find the greatest common divisor of 24 and 36 using Euclidean algorithm.',
    hint: 'Recursive gcd: if (b == 0) a else gcd(b, a % b).',
    starterCode: `object Main {
  // Define gcd function

  def main(args: Array[String]): Unit = {
    println(gcd(24, 36))
  }
}`,
    solutionCode: `object Main {
  def gcd(a: Int, b: Int): Int = {
    if (b == 0) a
    else gcd(b, a % b)
  }

  def main(args: Array[String]): Unit = {
    println(gcd(24, 36))
  }
}`,
    expectedOutput: `12`,
    explanation: '12 divides both 24 and 36 with remainder 0.',
  },
  {
    id: 'scala_code_46',
    number: 46,
    category: 'Functions',
    level: 'Functions & OOP',
    title: 'Find the LCM of Two Numbers',
    description: 'Calculate the least common multiple of 12 and 18 using LCM = (a / GCD) * b.',
    hint: 'Compute gcd(a, b) and evaluate (a / gcd(a, b)) * b.',
    starterCode: `object Main {
  def gcd(a: Int, b: Int): Int = {
    if (b == 0) a
    else gcd(b, a % b)
  }

  def main(args: Array[String]): Unit = {
    val a = 12
    val b = 18
    // Compute LCM
  }
}`,
    solutionCode: `object Main {
  def gcd(a: Int, b: Int): Int = {
    if (b == 0) a
    else gcd(b, a % b)
  }

  def main(args: Array[String]): Unit = {
    val a = 12
    val b = 18

    val lcm = (a / gcd(a, b)) * b
    println(lcm)
  }
}`,
    expectedOutput: `36`,
    explanation: 'GCD(12, 18) = 6. LCM = (12 / 6) * 18 = 36.',
  },
  {
    id: 'scala_code_47',
    number: 47,
    category: 'Functions',
    level: 'Functions & OOP',
    title: 'Create a Function with Default Parameters',
    description: 'Write a function totalPrice(price: Double, quantity: Int = 1): Double with default quantity.',
    hint: 'Set parameter quantity: Int = 1 in the signature.',
    starterCode: `object Main {
  // Define totalPrice function with default quantity

  def main(args: Array[String]): Unit = {
    println(totalPrice(100.0))
    println(totalPrice(100.0, 3))
  }
}`,
    solutionCode: `object Main {
  def totalPrice(price: Double, quantity: Int = 1): Double = {
    price * quantity
  }

  def main(args: Array[String]): Unit = {
    println(totalPrice(100.0))
    println(totalPrice(100.0, 3))
  }
}`,
    expectedOutput: `100.0
300.0`,
    explanation: 'Calling totalPrice(100.0) defaults quantity to 1; totalPrice(100.0, 3) yields 300.0.',
  },
  {
    id: 'scala_code_48',
    number: 48,
    category: 'OOP',
    level: 'Functions & OOP',
    title: 'Create a Student Class',
    description: 'Define a Student class with name: String and marks: Int, then display student details.',
    hint: 'Use class Student(val name: String, val marks: Int) { def display(): Unit = ... }',
    starterCode: `// Define Student class here

object Main {
  def main(args: Array[String]): Unit = {
    val student = new Student("Kavya", 90)
    student.display()
  }
}`,
    solutionCode: `class Student(val name: String, val marks: Int) {
  def display(): Unit = {
    println(s"Name: $name")
    println(s"Marks: $marks")
  }
}

object Main {
  def main(args: Array[String]): Unit = {
    val student = new Student("Kavya", 90)
    student.display()
  }
}`,
    expectedOutput: `Name: Kavya
Marks: 90`,
    explanation: 'Scala constructor parameters declared with val become public immutable properties.',
  },
  {
    id: 'scala_code_49',
    number: 49,
    category: 'OOP',
    level: 'Functions & OOP',
    title: 'Demonstrate Inheritance',
    description: 'Create an Animal base class with eat() and a Dog child class extending Animal with bark().',
    hint: 'Use extends keyword.',
    starterCode: `// Define Animal and Dog classes

object Main {
  def main(args: Array[String]): Unit = {
    val dog = new Dog()
    dog.eat()
    dog.bark()
  }
}`,
    solutionCode: `class Animal {
  def eat(): Unit = {
    println("Animal is eating")
  }
}

class Dog extends Animal {
  def bark(): Unit = {
    println("Dog is barking")
  }
}

object Main {
  def main(args: Array[String]): Unit = {
    val dog = new Dog()
    dog.eat()
    dog.bark()
  }
}`,
    expectedOutput: `Animal is eating
Dog is barking`,
    explanation: 'Subclass Dog inherits method eat() from superclass Animal.',
  },
  {
    id: 'scala_code_50',
    number: 50,
    category: 'OOP',
    level: 'Functions & OOP',
    title: 'Demonstrate Method Overriding',
    description: 'Override sound() method of base class Animal in child class Cat.',
    hint: 'Use the override keyword.',
    starterCode: `// Define Animal and Cat classes with overriding

object Main {
  def main(args: Array[String]): Unit = {
    val cat = new Cat()
    cat.sound()
  }
}`,
    solutionCode: `class Animal {
  def sound(): Unit = {
    println("Animal makes a sound")
  }
}

class Cat extends Animal {
  override def sound(): Unit = {
    println("Cat meows")
  }
}

object Main {
  def main(args: Array[String]): Unit = {
    val cat = new Cat()
    cat.sound()
  }
}`,
    expectedOutput: `Cat meows`,
    explanation: 'The override keyword enforces safe method overriding at compile-time.',
  },

  // ==========================================
  // LEVEL 6: ADVANCED SCALA PROGRAMMING (51–60)
  // ==========================================
  {
    id: 'scala_code_51',
    number: 51,
    category: 'Functional Programming',
    level: 'Advanced Scala',
    title: 'Use the map Method',
    description: 'Transform List(1, 2, 3, 4, 5) by multiplying every element by 2.',
    hint: 'Use numbers.map(_ * 2).',
    starterCode: `object Main {
  def main(args: Array[String]): Unit = {
    val numbers = List(1, 2, 3, 4, 5)
    // Transform with map
  }
}`,
    solutionCode: `object Main {
  def main(args: Array[String]): Unit = {
    val numbers = List(1, 2, 3, 4, 5)
    val result = numbers.map(_ * 2)

    println(result)
  }
}`,
    expectedOutput: `List(2, 4, 6, 8, 10)`,
    explanation: 'map applies a higher-order function to each item and returns a new list.',
  },
  {
    id: 'scala_code_52',
    number: 52,
    category: 'Functional Programming',
    level: 'Advanced Scala',
    title: 'Filter Numbers Greater Than 10',
    description: 'Filter numbers greater than 10 from List(5, 12, 18, 7, 25, 3).',
    hint: 'Use numbers.filter(_ > 10).',
    starterCode: `object Main {
  def main(args: Array[String]): Unit = {
    val numbers = List(5, 12, 18, 7, 25, 3)
    // Filter elements
  }
}`,
    solutionCode: `object Main {
  def main(args: Array[String]): Unit = {
    val numbers = List(5, 12, 18, 7, 25, 3)
    println(numbers.filter(_ > 10))
  }
}`,
    expectedOutput: `List(12, 18, 25)`,
    explanation: 'filter retains elements matching the predicate.',
  },
  {
    id: 'scala_code_53',
    number: 53,
    category: 'Functional Programming',
    level: 'Advanced Scala',
    title: 'Calculate a Sum Using reduce',
    description: 'Compute the total sum of List(10, 20, 30, 40) using reduce.',
    hint: 'Use numbers.reduce(_ + _).',
    starterCode: `object Main {
  def main(args: Array[String]): Unit = {
    val numbers = List(10, 20, 30, 40)
    // Sum with reduce
  }
}`,
    solutionCode: `object Main {
  def main(args: Array[String]): Unit = {
    val numbers = List(10, 20, 30, 40)
    val result = numbers.reduce(_ + _)

    println(result)
  }
}`,
    expectedOutput: `100`,
    explanation: 'reduce combines elements from left to right using the binary addition function.',
  },
  {
    id: 'scala_code_54',
    number: 54,
    category: 'Functional Programming',
    level: 'Advanced Scala',
    title: 'Group Words by Their Length',
    description: 'Group words List("cat", "dog", "apple", "bat", "mango") by string length.',
    hint: 'Use words.groupBy(_.length).',
    starterCode: `object Main {
  def main(args: Array[String]): Unit = {
    val words = List("cat", "dog", "apple", "bat", "mango")
    // Group words by length
  }
}`,
    solutionCode: `object Main {
  def main(args: Array[String]): Unit = {
    val words = List("cat", "dog", "apple", "bat", "mango")
    val result = words.groupBy(_.length)

    println(result)
  }
}`,
    expectedOutput: `HashMap(5 -> List(apple, mango), 3 -> List(cat, dog, bat))`,
    explanation: 'groupBy partitions a collection into a Map based on the discriminator function.',
  },
  {
    id: 'scala_code_55',
    number: 55,
    category: 'Functional Programming',
    level: 'Advanced Scala',
    title: 'Count the Frequency of Each Element',
    description: 'Count occurrences of each number in List(1, 2, 2, 3, 3, 3, 4).',
    hint: 'Use numbers.groupMapReduce(identity)(_ => 1)(_ + _).',
    starterCode: `object Main {
  def main(args: Array[String]): Unit = {
    val numbers = List(1, 2, 2, 3, 3, 3, 4)
    // Count frequencies
  }
}`,
    solutionCode: `object Main {
  def main(args: Array[String]): Unit = {
    val numbers = List(1, 2, 2, 3, 3, 3, 4)

    val frequency = numbers.groupMapReduce(identity)(_ => 1)(_ + _)
    println(frequency)
  }
}`,
    expectedOutput: `HashMap(1 -> 1, 2 -> 2, 3 -> 3, 4 -> 1)`,
    explanation: 'groupMapReduce is the high-performance idiomatic Scala method for frequency counts.',
  },
  {
    id: 'scala_code_56',
    number: 56,
    category: 'Case Classes',
    level: 'Advanced Scala',
    title: 'Use a Case Class',
    description: 'Create a Product case class with name: String and price: Double, then instantiate and print.',
    hint: 'Define case class Product(name: String, price: Double).',
    starterCode: `// Define Product case class

object Main {
  def main(args: Array[String]): Unit = {
    val product = Product("Laptop", 50000.0)
    println(product)
    println(product.name)
    println(product.price)
  }
}`,
    solutionCode: `case class Product(name: String, price: Double)

object Main {
  def main(args: Array[String]): Unit = {
    val product = Product("Laptop", 50000.0)
    println(product)
    println(product.name)
    println(product.price)
  }
}`,
    expectedOutput: `Product(Laptop,50000.0)
Laptop
50000.0`,
    explanation: 'Scala case classes generate toString, equals, hashCode, and companion apply factories automatically.',
  },
  {
    id: 'scala_code_57',
    number: 57,
    category: 'Exception Handling',
    level: 'Advanced Scala',
    title: 'Handle Exceptions',
    description: 'Catch an ArithmeticException during division by zero using try-catch.',
    hint: 'Use try { ... } catch { case e: ArithmeticException => ... }',
    starterCode: `object Main {
  def main(args: Array[String]): Unit = {
    // Try dividing 10 by 0 and catch ArithmeticException
  }
}`,
    solutionCode: `object Main {
  def main(args: Array[String]): Unit = {
    try {
      val a = 10
      val b = 0
      println(a / b)
    } catch {
      case e: ArithmeticException =>
        println("Cannot divide by zero")
    }
  }
}`,
    expectedOutput: `Cannot divide by zero`,
    explanation: 'Pattern-matching based catch block handles specific exceptions cleanly.',
  },
  {
    id: 'scala_code_58',
    number: 58,
    category: 'Pattern Matching',
    level: 'Advanced Scala',
    title: 'Use Pattern Matching',
    description: 'Display a word based on an integer value (2) using match and case.',
    hint: 'number match { case 1 => "One" case 2 => "Two" ... }',
    starterCode: `object Main {
  def main(args: Array[String]): Unit = {
    val number = 2
    // Pattern match on number
  }
}`,
    solutionCode: `object Main {
  def main(args: Array[String]): Unit = {
    val number = 2

    val result = number match {
      case 1 => "One"
      case 2 => "Two"
      case 3 => "Three"
      case _ => "Unknown number"
    }

    println(result)
  }
}`,
    expectedOutput: `Two`,
    explanation: 'Pattern matching provides powerful expressive control flow in Scala.',
  },
  {
    id: 'scala_code_59',
    number: 59,
    category: 'Tuples',
    level: 'Advanced Scala',
    title: 'Work with Tuples',
    description: 'Store ("Kavya", 20, 90) in a 3-tuple and print elements using _1, _2, and _3.',
    hint: 'student._1, student._2, student._3.',
    starterCode: `object Main {
  def main(args: Array[String]): Unit = {
    val student = ("Kavya", 20, 90)
    // Print tuple members
  }
}`,
    solutionCode: `object Main {
  def main(args: Array[String]): Unit = {
    val student = ("Kavya", 20, 90)

    println(student._1)
    println(student._2)
    println(student._3)
  }
}`,
    expectedOutput: `Kavya
20
90`,
    explanation: 'Scala tuples combine a fixed number of items of distinct types.',
  },
  {
    id: 'scala_code_60',
    number: 60,
    category: 'Options',
    level: 'Advanced Scala',
    title: 'Use Option to Handle Missing Values',
    description: 'Lookup marks in a Map using Option (returning Some(90) for "Kavya" and None for "Arun").',
    hint: 'students.get(name) returns Option[Int].',
    starterCode: `object Main {
  // Define findMarks returning Option[Int]

  def main(args: Array[String]): Unit = {
    println(findMarks("Kavya"))
    println(findMarks("Arun"))
  }
}`,
    solutionCode: `object Main {
  def findMarks(name: String): Option[Int] = {
    val students = Map(
      "Kavya" -> 90,
      "Ravi" -> 85
    )

    students.get(name)
  }

  def main(args: Array[String]): Unit = {
    println(findMarks("Kavya"))
    println(findMarks("Arun"))
  }
}`,
    expectedOutput: `Some(90)
None`,
    explanation: 'Option[A] represents optional values, avoiding NullPointerException.',
  },
];
