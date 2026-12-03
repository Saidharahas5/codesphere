// Go (Golang) Coding Practice Questions
// Parts 1-3: Basic (1-25), Intermediate (26-50), and Advanced Concurrency & Systems (51-75)

export interface GoCodingQuestion {
  id: string;
  number: number;
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  title: string;
  description: string;
  hint: string;
  starterCode: string;
  solutionCode: string;
  expectedOutput: string;
  explanation: string;
}

export const GO_CODING_PRACTICE_QUESTIONS: GoCodingQuestion[] = [
  // =========================================================================
  // PART 1: BASIC GO QUESTIONS (1–25)
  // =========================================================================
  {
    id: 'go_code_1',
    number: 1,
    category: 'Go Basics',
    level: 'Beginner',
    title: 'Print Hello World',
    description: 'Write a Go program that prints Hello, World! to the console.',
    hint: 'Use fmt.Println("Hello, World!") inside main().',
    starterCode: `package main

import "fmt"

func main() {
    // Write your code here to print Hello, World!
    
}`,
    solutionCode: `package main

import "fmt"

func main() {
    fmt.Println("Hello, World!")
}`,
    expectedOutput: 'Hello, World!',
    explanation: 'fmt.Println prints the given operands to standard output with spaces between arguments and appends a newline.',
  },
  {
    id: 'go_code_2',
    number: 2,
    category: 'Variables & Data Types',
    level: 'Beginner',
    title: 'Display Personal Details',
    description: 'Store your name, age, and city in variables and print them.',
    hint: 'Use string and int variables with short variable declarations (:=).',
    starterCode: `package main

import "fmt"

func main() {
    // Define name, age, and city variables
    // Then print Name: <name>, Age: <age>, City: <city>
    
}`,
    solutionCode: `package main

import "fmt"

func main() {
    name := "Kavya"
    age := 21
    city := "Hyderabad"

    fmt.Println("Name:", name)
    fmt.Println("Age:", age)
    fmt.Println("City:", city)
}`,
    expectedOutput: "Name: Kavya\nAge: 21\nCity: Hyderabad",
    explanation: 'The short declaration operator (:=) declares and initializes variables with automatic type inference inside functions.',
  },
  {
    id: 'go_code_3',
    number: 3,
    category: 'Functions & Parameters',
    level: 'Beginner',
    title: 'Add Two Numbers',
    description: 'Create a function that accepts two integers and returns their sum.',
    hint: 'Use func add(a, b int) int { return a + b }.',
    starterCode: `package main

import "fmt"

// Implement the add function
func add(a, b int) int {
    // Write your code here
    return 0
}

func main() {
    fmt.Println(add(10, 20))
}`,
    solutionCode: `package main

import "fmt"

func add(a, b int) int {
    return a + b
}

func main() {
    fmt.Println(add(10, 20))
}`,
    expectedOutput: '30',
    explanation: 'In Go, consecutive parameters of the same type can share a single type annotation: (a, b int).',
  },
  {
    id: 'go_code_4',
    number: 4,
    category: 'Variables & Assignment',
    level: 'Beginner',
    title: 'Swap Two Numbers',
    description: 'Swap the values of two integer variables using multiple assignment.',
    hint: 'Go supports tuple assignment: a, b = b, a.',
    starterCode: `package main

import "fmt"

func main() {
    a, b := 10, 20
    // Swap a and b here using multiple assignment
    
    fmt.Println(a, b)
}`,
    solutionCode: `package main

import "fmt"

func main() {
    a, b := 10, 20
    a, b = b, a

    fmt.Println(a, b)
}`,
    expectedOutput: '20 10',
    explanation: 'Go evaluates all right-hand expressions before assigning them to the left-hand targets in simultaneous multiple assignments.',
  },
  {
    id: 'go_code_5',
    number: 5,
    category: 'Conditionals & Logic',
    level: 'Beginner',
    title: 'Check Even or Odd',
    description: 'Determine whether an integer is even or odd.',
    hint: 'Check the remainder using the modulus operator %.',
    starterCode: `package main

import "fmt"

func main() {
    n := 7
    // Check if n is even or odd and print "Even" or "Odd"
    
}`,
    solutionCode: `package main

import "fmt"

func main() {
    n := 7

    if n%2 == 0 {
        fmt.Println("Even")
    } else {
        fmt.Println("Odd")
    }
}`,
    expectedOutput: 'Odd',
    explanation: 'n % 2 calculates the remainder when n is divided by 2; 0 indicates an even integer.',
  },
  {
    id: 'go_code_6',
    number: 6,
    category: 'Conditionals & Logic',
    level: 'Beginner',
    title: 'Find the Largest of Three Numbers',
    description: 'Find the largest number among three integers.',
    hint: 'Compare the numbers using if and else if with comparison operators.',
    starterCode: `package main

import "fmt"

func main() {
    a, b, c := 15, 30, 20
    // Find and print the largest number among a, b, and c
    
}`,
    solutionCode: `package main

import "fmt"

func main() {
    a, b, c := 15, 30, 20

    if a >= b && a >= c {
        fmt.Println(a)
    } else if b >= c {
        fmt.Println(b)
    } else {
        fmt.Println(c)
    }
}`,
    expectedOutput: '30',
    explanation: 'Boolean logic using && (AND) evaluates cascading conditions to isolate the maximum value.',
  },
  {
    id: 'go_code_7',
    number: 7,
    category: 'Conditionals & Logic',
    level: 'Beginner',
    title: 'Check Positive, Negative, or Zero',
    description: 'Classify a number based on its value.',
    hint: 'Compare n with zero using if, else if, and else.',
    starterCode: `package main

import "fmt"

func main() {
    n := -5
    // Classify n as "Positive", "Negative", or "Zero" and print it
    
}`,
    solutionCode: `package main

import "fmt"

func main() {
    n := -5

    if n > 0 {
        fmt.Println("Positive")
    } else if n < 0 {
        fmt.Println("Negative")
    } else {
        fmt.Println("Zero")
    }
}`,
    expectedOutput: 'Negative',
    explanation: 'Three-way branching with if-else if-else partitions numerical input around 0.',
  },
  {
    id: 'go_code_8',
    number: 8,
    category: 'Arithmetic & Math',
    level: 'Beginner',
    title: 'Calculate Simple Interest',
    description: 'Calculate simple interest using principal, rate, and time.',
    hint: 'Formula: principal * rate * time / 100.',
    starterCode: `package main

import "fmt"

func main() {
    principal := 5000.0
    rate := 5.0
    time := 2.0

    // Calculate interest and print "Interest: <interest>"
    
}`,
    solutionCode: `package main

import "fmt"

func main() {
    principal := 5000.0
    rate := 5.0
    time := 2.0

    interest := principal * rate * time / 100
    fmt.Println("Interest:", interest)
}`,
    expectedOutput: 'Interest: 500',
    explanation: 'Floating point calculations use float64 literals for accurate decimal representations.',
  },
  {
    id: 'go_code_9',
    number: 9,
    category: 'Arithmetic & Math',
    level: 'Beginner',
    title: 'Convert Celsius to Fahrenheit',
    description: 'Convert a temperature from Celsius to Fahrenheit.',
    hint: 'Formula: C * 9/5 + 32.',
    starterCode: `package main

import "fmt"

func main() {
    celsius := 30.0
    // Calculate fahrenheit and print it
    
}`,
    solutionCode: `package main

import "fmt"

func main() {
    celsius := 30.0
    fahrenheit := celsius*9/5 + 32

    fmt.Println(fahrenheit)
}`,
    expectedOutput: '86',
    explanation: 'Precedence rules perform the multiplication and division first before adding 32.',
  },
  {
    id: 'go_code_10',
    number: 10,
    category: 'Loops & Iteration',
    level: 'Beginner',
    title: 'Find the Factorial',
    description: 'Calculate the factorial of a non-negative integer.',
    hint: 'Multiply the numbers from 1 through n using a for loop.',
    starterCode: `package main

import "fmt"

func factorial(n int) int {
    // Write your code here to calculate factorial of n
    return 0
}

func main() {
    fmt.Println(factorial(5))
}`,
    solutionCode: `package main

import "fmt"

func factorial(n int) int {
    result := 1

    for i := 2; i <= n; i++ {
        result *= i
    }

    return result
}

func main() {
    fmt.Println(factorial(5))
}`,
    expectedOutput: '120',
    explanation: 'The loop multiplies accumulator `result` by each integer up to n; 0! and 1! evaluate to 1.',
  },
  {
    id: 'go_code_11',
    number: 11,
    category: 'Loops & Formatting',
    level: 'Beginner',
    title: 'Print a Multiplication Table',
    description: 'Print the multiplication table of a number from 1 to 10.',
    hint: 'Use a for loop with fmt.Printf("%d x %d = %d\\n", n, i, n*i).',
    starterCode: `package main

import "fmt"

func main() {
    n := 5
    // Loop from 1 to 10 and print n x i = product
    
}`,
    solutionCode: `package main

import "fmt"

func main() {
    n := 5

    for i := 1; i <= 10; i++ {
        fmt.Printf("%d x %d = %d\\n", n, i, n*i)
    }
}`,
    expectedOutput: "5 x 1 = 5\n5 x 2 = 10\n5 x 3 = 15\n5 x 4 = 20\n5 x 5 = 25\n5 x 6 = 30\n5 x 7 = 35\n5 x 8 = 40\n5 x 9 = 45\n5 x 10 = 50",
    explanation: 'fmt.Printf enables C-style format strings where %d formats integers.',
  },
  {
    id: 'go_code_12',
    number: 12,
    category: 'Math & Loops',
    level: 'Beginner',
    title: 'Reverse a Number',
    description: 'Reverse the digits of a positive integer.',
    hint: 'Extract the last digit with % 10 and remove it using / 10.',
    starterCode: `package main

import "fmt"

func main() {
    n := 1234
    // Extract and shift digits to reverse n, then print the result
    
}`,
    solutionCode: `package main

import "fmt"

func main() {
    n := 1234
    reversed := 0

    for n > 0 {
        reversed = reversed*10 + n%10
        n /= 10
    }

    fmt.Println(reversed)
}`,
    expectedOutput: '4321',
    explanation: 'Multiplying by 10 shifts existing digits left, and adding n%10 appends the lowest digit.',
  },
  {
    id: 'go_code_13',
    number: 13,
    category: 'Math & Logic',
    level: 'Beginner',
    title: 'Check a Palindrome Number',
    description: 'Check whether a number reads the same forward and backward.',
    hint: 'Reverse the number and compare it with the original value.',
    starterCode: `package main

import "fmt"

func main() {
    n := 121
    // Determine whether n is a palindrome number and print true/false
    
}`,
    solutionCode: `package main

import "fmt"

func main() {
    n := 121
    original := n
    reversed := 0

    for n > 0 {
        reversed = reversed*10 + n%10
        n /= 10
    }

    fmt.Println(original == reversed)
}`,
    expectedOutput: 'true',
    explanation: 'Saving the initial value into `original` permits equality comparison after the extraction loop.',
  },
  {
    id: 'go_code_14',
    number: 14,
    category: 'Math & Loops',
    level: 'Beginner',
    title: 'Count Digits',
    description: 'Count the number of digits in an integer.',
    hint: 'Repeatedly divide by 10. Handle zero separately.',
    starterCode: `package main

import "fmt"

func main() {
    n := 12345
    // Count the number of digits in n and print the count
    
}`,
    solutionCode: `package main

import "fmt"

func main() {
    n := 12345
    count := 0

    if n == 0 {
        count = 1
    } else {
        for n != 0 {
            n /= 10
            count++
        }
    }

    fmt.Println(count)
}`,
    expectedOutput: '5',
    explanation: 'Integer division n /= 10 truncates the rightmost digit until 0 is reached.',
  },
  {
    id: 'go_code_15',
    number: 15,
    category: 'Math & Loops',
    level: 'Beginner',
    title: 'Find the Sum of Digits',
    description: 'Calculate the sum of all digits in a positive integer.',
    hint: 'Extract each digit with % 10 and add it to an accumulator.',
    starterCode: `package main

import "fmt"

func main() {
    n := 1234
    // Calculate and print the sum of digits
    
}`,
    solutionCode: `package main

import "fmt"

func main() {
    n := 1234
    sum := 0

    for n > 0 {
        sum += n % 10
        n /= 10
    }

    fmt.Println(sum)
}`,
    expectedOutput: '10',
    explanation: '1 + 2 + 3 + 4 = 10. Each iteration peels off the unit digit and sums it.',
  },
  {
    id: 'go_code_16',
    number: 16,
    category: 'Math & Algorithms',
    level: 'Beginner',
    title: 'Check a Prime Number',
    description: 'Determine whether a number greater than 1 is prime.',
    hint: 'Test divisors up to the square root of the number (i <= n/i).',
    starterCode: `package main

import "fmt"

func isPrime(n int) bool {
    // Write your code here to test if n is prime
    return false
}

func main() {
    fmt.Println(isPrime(17))
}`,
    solutionCode: `package main

import "fmt"

func isPrime(n int) bool {
    if n < 2 {
        return false
    }

    for i := 2; i <= n/i; i++ {
        if n%i == 0 {
            return false
        }
    }

    return true
}

func main() {
    fmt.Println(isPrime(17))
}`,
    expectedOutput: 'true',
    explanation: 'Divisors come in pairs; testing up to sqrt(n) (i <= n/i) avoids unnecessary iterations and overflow.',
  },
  {
    id: 'go_code_17',
    number: 17,
    category: 'Sequences & Loops',
    level: 'Beginner',
    title: 'Print Fibonacci Numbers',
    description: 'Print the first 10 numbers of the Fibonacci sequence.',
    hint: 'Each new number is the sum of the previous two (a, b = b, a+b).',
    starterCode: `package main

import "fmt"

func main() {
    // Print first 10 Fibonacci numbers separated by space
    
}`,
    solutionCode: `package main

import "fmt"

func main() {
    a, b := 0, 1

    for i := 0; i < 10; i++ {
        fmt.Print(a, " ")
        a, b = b, a+b
    }
}`,
    expectedOutput: '0 1 1 2 3 5 8 13 21 34 ',
    explanation: 'Simultaneous tuple assignment updates a and b in O(1) space per step.',
  },
  {
    id: 'go_code_18',
    number: 18,
    category: 'Algorithms & Math',
    level: 'Beginner',
    title: 'Find the GCD of Two Numbers',
    description: 'Find the greatest common divisor of two non-negative integers.',
    hint: 'Use the Euclidean algorithm: for b != 0 { a, b = b, a%b }.',
    starterCode: `package main

import "fmt"

func gcd(a, b int) int {
    // Implement Euclidean algorithm
    return 0
}

func main() {
    fmt.Println(gcd(24, 36))
}`,
    solutionCode: `package main

import "fmt"

func gcd(a, b int) int {
    for b != 0 {
        a, b = b, a%b
    }

    return a
}

func main() {
    fmt.Println(gcd(24, 36))
}`,
    expectedOutput: '12',
    explanation: 'The Euclidean algorithm computes the GCD in logarithmic time by taking modulo remainders.',
  },
  {
    id: 'go_code_19',
    number: 19,
    category: 'Algorithms & Math',
    level: 'Beginner',
    title: 'Find the LCM of Two Numbers',
    description: 'Calculate the least common multiple of two positive integers.',
    hint: 'Formula: lcm = (a / gcd(a, b)) * b.',
    starterCode: `package main

import "fmt"

func gcd(a, b int) int {
    for b != 0 {
        a, b = b, a%b
    }
    return a
}

func lcm(a, b int) int {
    // Write your code here to calculate LCM
    return 0
}

func main() {
    fmt.Println(lcm(12, 18))
}`,
    solutionCode: `package main

import "fmt"

func gcd(a, b int) int {
    for b != 0 {
        a, b = b, a%b
    }
    return a
}

func lcm(a, b int) int {
    if a == 0 || b == 0 {
        return 0
    }
    return a / gcd(a, b) * b
}

func main() {
    fmt.Println(lcm(12, 18))
}`,
    expectedOutput: '36',
    explanation: 'Dividing by gcd first before multiplying by b minimizes arithmetic overflow risk.',
  },
  {
    id: 'go_code_20',
    number: 20,
    category: 'Logic & Dates',
    level: 'Beginner',
    title: 'Check a Leap Year',
    description: 'Determine whether a given year is a leap year.',
    hint: 'Year % 400 == 0 || (Year % 4 == 0 && Year % 100 != 0).',
    starterCode: `package main

import "fmt"

func main() {
    year := 2024
    // Determine if year is leap and print true/false
    
}`,
    solutionCode: `package main

import "fmt"

func main() {
    year := 2024

    leap := year%400 == 0 ||
        (year%4 == 0 && year%100 != 0)

    fmt.Println(leap)
}`,
    expectedOutput: 'true',
    explanation: 'Gregorian leap year rules: every 4 years, except centuries unless divisible by 400.',
  },
  {
    id: 'go_code_21',
    number: 21,
    category: 'Strings & Runes',
    level: 'Beginner',
    title: 'Count Vowels in a String',
    description: 'Count the vowels in a word or sentence.',
    hint: 'Convert to lowercase and test with strings.ContainsRune("aeiou", ch).',
    starterCode: `package main

import (
    "fmt"
    "strings"
)

func main() {
    text := strings.ToLower("Hello Go")
    // Count vowels in text and print count
    
}`,
    solutionCode: `package main

import (
    "fmt"
    "strings"
)

func main() {
    text := strings.ToLower("Hello Go")
    count := 0

    for _, ch := range text {
        if strings.ContainsRune("aeiou", ch) {
            count++
        }
    }

    fmt.Println(count)
}`,
    expectedOutput: '3',
    explanation: 'Ranging over a string in Go decodes UTF-8 into Unicode code points (runes).',
  },
  {
    id: 'go_code_22',
    number: 22,
    category: 'Strings & Runes',
    level: 'Beginner',
    title: 'Reverse a String',
    description: 'Reverse a string while preserving Unicode characters.',
    hint: 'Convert the string into []rune and swap using two pointers.',
    starterCode: `package main

import "fmt"

func reverse(s string) string {
    // Convert to []rune and reverse
    return ""
}

func main() {
    fmt.Println(reverse("Golang"))
}`,
    solutionCode: `package main

import "fmt"

func reverse(s string) string {
    r := []rune(s)

    for i, j := 0, len(r)-1; i < j; i, j = i+1, j-1 {
        r[i], r[j] = r[j], r[i]
    }

    return string(r)
}

func main() {
    fmt.Println(reverse("Golang"))
}`,
    expectedOutput: 'gnaloG',
    explanation: 'Using []rune prevents breaking multi-byte UTF-8 sequences when manipulating characters by index.',
  },
  {
    id: 'go_code_23',
    number: 23,
    category: 'Strings & Runes',
    level: 'Beginner',
    title: 'Check a String Palindrome',
    description: 'Determine whether a string reads the same backward and forward.',
    hint: 'Compare runes from both ends with two pointers.',
    starterCode: `package main

import "fmt"

func isPalindrome(s string) bool {
    // Write your palindrome checking code
    return false
}

func main() {
    fmt.Println(isPalindrome("madam"))
}`,
    solutionCode: `package main

import "fmt"

func isPalindrome(s string) bool {
    r := []rune(s)

    for i, j := 0, len(r)-1; i < j; i, j = i+1, j-1 {
        if r[i] != r[j] {
            return false
        }
    }

    return true
}

func main() {
    fmt.Println(isPalindrome("madam"))
}`,
    expectedOutput: 'true',
    explanation: 'Two pointers converging from ends achieve O(N/2) comparisons with early exit on mismatch.',
  },
  {
    id: 'go_code_24',
    number: 24,
    category: 'Strings & Packages',
    level: 'Beginner',
    title: 'Convert a String to Uppercase',
    description: 'Convert all letters in a string to uppercase.',
    hint: 'Use the strings.ToUpper() function from standard library.',
    starterCode: `package main

import (
    "fmt"
    "strings"
)

func main() {
    // Print "learn golang" converted to uppercase
    
}`,
    solutionCode: `package main

import (
    "fmt"
    "strings"
)

func main() {
    fmt.Println(strings.ToUpper("learn golang"))
}`,
    expectedOutput: 'LEARN GOLANG',
    explanation: 'strings.ToUpper returns a copy of the input string with all Unicode letters mapped to uppercase.',
  },
  {
    id: 'go_code_25',
    number: 25,
    category: 'Strings & Packages',
    level: 'Beginner',
    title: 'Count Words in a Sentence',
    description: 'Count the words in a sentence, treating consecutive whitespace as a separator.',
    hint: 'Use strings.Fields() and len().',
    starterCode: `package main

import (
    "fmt"
    "strings"
)

func main() {
    sentence := "Go is simple and powerful"
    // Count words in sentence and print "Word count: <count>"
    
}`,
    solutionCode: `package main

import (
    "fmt"
    "strings"
)

func main() {
    sentence := "Go is simple and powerful"
    words := strings.Fields(sentence)

    fmt.Println("Word count:", len(words))
}`,
    expectedOutput: 'Word count: 5',
    explanation: 'strings.Fields splits around consecutive whitespace characters, returning a slice of words.',
  },

  // =========================================================================
  // PART 2: INTERMEDIATE GO QUESTIONS (26–50)
  // =========================================================================
  {
    id: 'go_code_26',
    number: 26,
    category: 'Slices & Arrays',
    level: 'Intermediate',
    title: 'Find the Largest Element in a Slice',
    description: 'Find the largest number in a slice of integers.',
    hint: 'Initialize with the first element and iterate through the rest.',
    starterCode: `package main

import "fmt"

func largest(nums []int) (int, bool) {
    // Write your code here to return the largest number and whether one exists
    return 0, false
}

func main() {
    fmt.Println(largest([]int{10, 45, 20, 8}))
}`,
    solutionCode: `package main

import "fmt"

func largest(nums []int) (int, bool) {
    if len(nums) == 0 {
        return 0, false
    }

    max := nums[0]
    for _, n := range nums[1:] {
        if n > max {
            max = n
        }
    }

    return max, true
}

func main() {
    fmt.Println(largest([]int{10, 45, 20, 8}))
}`,
    expectedOutput: '45 true',
    explanation: 'Returning (value, ok) is the idiomatic Go pattern for handling empty inputs gracefully.',
  },
  {
    id: 'go_code_27',
    number: 27,
    category: 'Slices & Arrays',
    level: 'Intermediate',
    title: 'Find the Second-Largest Distinct Number',
    description: 'Return the second-largest distinct value in a slice.',
    hint: 'Track first and second largest distinctly without sorting.',
    starterCode: `package main

import "fmt"

func secondLargest(nums []int) (int, bool) {
    // Write your code here to find second largest distinct element
    return 0, false
}

func main() {
    fmt.Println(secondLargest([]int{10, 40, 20, 40, 30}))
}`,
    solutionCode: `package main

import "fmt"

func secondLargest(nums []int) (int, bool) {
    var first, second int
    hasFirst, hasSecond := false, false

    for _, n := range nums {
        if hasFirst && n == first {
            continue
        }

        if !hasFirst || n > first {
            second, hasSecond = first, hasFirst
            first, hasFirst = n, true
        } else if !hasSecond || n > second {
            second, hasSecond = n, true
        }
    }

    return second, hasSecond
}

func main() {
    fmt.Println(secondLargest([]int{10, 40, 20, 40, 30}))
}`,
    expectedOutput: '30 true',
    explanation: 'Tracking boolean flags handles duplicate maximums (e.g. [40, 40]) cleanly in single-pass O(N).',
  },
  {
    id: 'go_code_28',
    number: 28,
    category: 'Slices & Maps',
    level: 'Intermediate',
    title: 'Remove Duplicate Elements',
    description: 'Create a new slice containing only the first occurrence of each integer.',
    hint: 'Use map[int]bool to track previously seen numbers.',
    starterCode: `package main

import "fmt"

func unique(nums []int) []int {
    // Filter out duplicates and preserve insertion order
    return nil
}

func main() {
    fmt.Println(unique([]int{1, 2, 2, 3, 1, 4}))
}`,
    solutionCode: `package main

import "fmt"

func unique(nums []int) []int {
    seen := make(map[int]bool)
    result := []int{}

    for _, n := range nums {
        if !seen[n] {
            result = append(result, n)
            seen[n] = true
        }
    }

    return result
}

func main() {
    fmt.Println(unique([]int{1, 2, 2, 3, 1, 4}))
}`,
    expectedOutput: '[1 2 3 4]',
    explanation: 'Using a hash set (map[int]bool) enables O(1) membership lookups while preserving initial slice order.',
  },
  {
    id: 'go_code_29',
    number: 29,
    category: 'Maps & Frequencies',
    level: 'Intermediate',
    title: 'Count the Frequency of Each Number',
    description: 'Count how many times every integer appears in a slice.',
    hint: 'Use a map[int]int to accumulate counts.',
    starterCode: `package main

import "fmt"

func main() {
    nums := []int{1, 2, 2, 3, 1, 2}
    // Count occurrences of each number in nums using a map
    
}`,
    solutionCode: `package main

import "fmt"

func main() {
    nums := []int{1, 2, 2, 3, 1, 2}
    frequency := make(map[int]int)

    for _, n := range nums {
        frequency[n]++
    }

    fmt.Println(frequency)
}`,
    expectedOutput: 'map[1:2 2:3 3:1]',
    explanation: 'Accessing a missing key in a Go map returns the zero-value (0 for int), making map[k]++ safe without explicit initialization.',
  },
  {
    id: 'go_code_30',
    number: 30,
    category: 'Sorting & Slices',
    level: 'Intermediate',
    title: 'Sort a Slice',
    description: 'Sort integers in ascending order.',
    hint: 'Use sort.Ints(nums) from the standard sort package.',
    starterCode: `package main

import (
    "fmt"
    "sort"
)

func main() {
    nums := []int{5, 2, 8, 1, 3}
    // Sort nums in ascending order and print
    
}`,
    solutionCode: `package main

import (
    "fmt"
    "sort"
)

func main() {
    nums := []int{5, 2, 8, 1, 3}
    sort.Ints(nums)

    fmt.Println(nums)
}`,
    expectedOutput: '[1 2 3 5 8]',
    explanation: 'sort.Ints sorts a slice of ints in place using quicksort / pattern-defeating quicksort.',
  },
  {
    id: 'go_code_31',
    number: 31,
    category: 'Algorithms & Slices',
    level: 'Intermediate',
    title: 'Merge Two Sorted Slices',
    description: 'Combine two already sorted slices into one sorted slice.',
    hint: 'Use two pointers i and j to merge in linear O(N+M) time.',
    starterCode: `package main

import "fmt"

func merge(a, b []int) []int {
    // Write your two-pointer merge implementation here
    return nil
}

func main() {
    fmt.Println(merge([]int{1, 3, 5}, []int{2, 4, 6}))
}`,
    solutionCode: `package main

import "fmt"

func merge(a, b []int) []int {
    result := make([]int, 0, len(a)+len(b))
    i, j := 0, 0

    for i < len(a) && j < len(b) {
        if a[i] <= b[j] {
            result = append(result, a[i])
            i++
        } else {
            result = append(result, b[j])
            j++
        }
    }

    result = append(result, a[i:]...)
    result = append(result, b[j:]...)
    return result
}

func main() {
    fmt.Println(merge([]int{1, 3, 5}, []int{2, 4, 6}))
}`,
    expectedOutput: '[1 2 3 4 5 6]',
    explanation: 'Pre-allocating slice capacity with make([]int, 0, cap) prevents reallocations during merge step.',
  },
  {
    id: 'go_code_32',
    number: 32,
    category: 'Algorithms & Searching',
    level: 'Intermediate',
    title: 'Implement Binary Search',
    description: 'Search for a target integer in a sorted slice and return its index.',
    hint: 'Halve the search range using left + (right-left)/2.',
    starterCode: `package main

import "fmt"

func binarySearch(nums []int, target int) int {
    // Implement binary search
    return -1
}

func main() {
    fmt.Println(binarySearch([]int{1, 3, 5, 7, 9}, 7))
}`,
    solutionCode: `package main

import "fmt"

func binarySearch(nums []int, target int) int {
    left, right := 0, len(nums)-1

    for left <= right {
        mid := left + (right-left)/2

        if nums[mid] == target {
            return mid
        }

        if nums[mid] < target {
            left = mid + 1
        } else {
            right = mid - 1
        }
    }

    return -1
}

func main() {
    fmt.Println(binarySearch([]int{1, 3, 5, 7, 9}, 7))
}`,
    expectedOutput: '3',
    explanation: 'Binary search finds elements in O(log N) time on sorted data. Mid calculation prevents overflow.',
  },
  {
    id: 'go_code_33',
    number: 33,
    category: 'Slices & Memory',
    level: 'Intermediate',
    title: 'Rotate a Slice to the Right',
    description: 'Move the last k elements to the beginning.',
    hint: 'Normalize k with k % len(nums) and use copy().',
    starterCode: `package main

import "fmt"

func rotate(nums []int, k int) []int {
    // Rotate slice nums to the right by k positions
    return nil
}

func main() {
    fmt.Println(rotate([]int{1, 2, 3, 4, 5}, 2))
}`,
    solutionCode: `package main

import "fmt"

func rotate(nums []int, k int) []int {
    n := len(nums)
    if n == 0 {
        return nums
    }

    k = ((k % n) + n) % n
    result := make([]int, n)

    copy(result, nums[n-k:])
    copy(result[k:], nums[:n-k])
    return result
}

func main() {
    fmt.Println(rotate([]int{1, 2, 3, 4, 5}, 2))
}`,
    expectedOutput: '[4 5 1 2 3]',
    explanation: 'copy(dst, src) copies slice elements efficiently without memory overlaps.',
  },
  {
    id: 'go_code_34',
    number: 34,
    category: 'Slices & Sets',
    level: 'Intermediate',
    title: 'Find Common Elements in Two Slices',
    description: 'Find distinct integers that occur in both slices.',
    hint: 'Store elements of slice a in a map and probe slice b.',
    starterCode: `package main

import "fmt"

func intersection(a, b []int) []int {
    // Return common distinct elements
    return nil
}

func main() {
    fmt.Println(intersection(
        []int{1, 2, 3, 4},
        []int{3, 4, 5, 6},
    ))
}`,
    solutionCode: `package main

import "fmt"

func intersection(a, b []int) []int {
    seen := make(map[int]bool)
    added := make(map[int]bool)
    result := []int{}

    for _, n := range a {
        seen[n] = true
    }

    for _, n := range b {
        if seen[n] && !added[n] {
            result = append(result, n)
            added[n] = true
        }
    }

    return result
}

func main() {
    fmt.Println(intersection(
        []int{1, 2, 3, 4},
        []int{3, 4, 5, 6},
    ))
}`,
    expectedOutput: '[3 4]',
    explanation: 'Two maps ensure O(N+M) complexity and deduplicate the resulting intersection.',
  },
  {
    id: 'go_code_35',
    number: 35,
    category: 'Strings & Maps',
    level: 'Intermediate',
    title: 'Check Whether Two Strings Are Anagrams',
    description: 'Determine whether two strings contain the same letters with the same frequencies.',
    hint: 'Count rune frequencies in map and verify balance.',
    starterCode: `package main

import (
    "fmt"
    "strings"
)

func anagram(a, b string) bool {
    // Check if a and b are anagrams
    return false
}

func main() {
    fmt.Println(anagram("listen", "silent"))
}`,
    solutionCode: `package main

import (
    "fmt"
    "strings"
)

func anagram(a, b string) bool {
    a = strings.ReplaceAll(strings.ToLower(a), " ", "")
    b = strings.ReplaceAll(strings.ToLower(b), " ", "")

    counts := make(map[rune]int)

    for _, r := range a {
        counts[r]++
    }

    for _, r := range b {
        counts[r]--
        if counts[r] < 0 {
            return false
        }
    }

    return len(a) == len(b)
}

func main() {
    fmt.Println(anagram("listen", "silent"))
}`,
    expectedOutput: 'true',
    explanation: 'Frequency table approach runs in O(N) time and handles arbitrary unicode runes.',
  },
  {
    id: 'go_code_36',
    number: 36,
    category: 'Structs & Types',
    level: 'Intermediate',
    title: 'Create a Student Struct',
    description: 'Store a student\'s name, age, and marks in a custom type.',
    hint: 'Define type Student struct with Name, Age, and Marks fields.',
    starterCode: `package main

import "fmt"

// Define Student struct here

func main() {
    // Instantiate student Anu, age 21, marks 88.5 and print with %+v
    
}`,
    solutionCode: `package main

import "fmt"

type Student struct {
    Name  string
    Age   int
    Marks float64
}

func main() {
    s := Student{
        Name:  "Anu",
        Age:   21,
        Marks: 88.5,
    }

    fmt.Printf("%+v\\n", s)
}`,
    expectedOutput: '{Name:Anu Age:21 Marks:88.5}',
    explanation: 'The %+v format verb prints struct field names along with their respective values.',
  },
  {
    id: 'go_code_37',
    number: 37,
    category: 'Methods & Receivers',
    level: 'Intermediate',
    title: 'Add a Method to a Struct',
    description: 'Add a method that checks whether a student has passed.',
    hint: 'Define func (s Student) Passed() bool { return s.Marks >= 40 }.',
    starterCode: `package main

import "fmt"

type Student struct {
    Name  string
    Marks float64
}

// Implement Passed() method here

func main() {
    s := Student{Name: "Ravi", Marks: 75}
    // Print whether student passed
    
}`,
    solutionCode: `package main

import "fmt"

type Student struct {
    Name  string
    Marks float64
}

func (s Student) Passed() bool {
    return s.Marks >= 40
}

func main() {
    s := Student{Name: "Ravi", Marks: 75}
    fmt.Println(s.Passed())
}`,
    expectedOutput: 'true',
    explanation: 'Methods in Go are functions with an explicit receiver parameter defined before the function name.',
  },
  {
    id: 'go_code_38',
    number: 38,
    category: 'Interfaces & Polymorphism',
    level: 'Intermediate',
    title: 'Use an Interface',
    description: 'Create an interface that represents an object capable of reporting its area.',
    hint: 'Any type implementing Area() float64 implicitly satisfies the Shape interface.',
    starterCode: `package main

import (
    "fmt"
    "math"
)

// Define Shape interface and Circle struct with Area() method

func main() {
    // Create Circle with Radius 5 and print area
    
}`,
    solutionCode: `package main

import (
    "fmt"
    "math"
)

type Shape interface {
    Area() float64
}

type Circle struct {
    Radius float64
}

func (c Circle) Area() float64 {
    return math.Pi * c.Radius * c.Radius
}

func printArea(s Shape) {
    fmt.Println(s.Area())
}

func main() {
    printArea(Circle{Radius: 5})
}`,
    expectedOutput: '78.53981633974483',
    explanation: 'Go interfaces are satisfied implicitly without explicit "implements" declarations (duck typing with static checking).',
  },
  {
    id: 'go_code_39',
    number: 39,
    category: 'Error Handling',
    level: 'Intermediate',
    title: 'Handle Errors in a Function',
    description: 'Create a division function that returns an error when the divisor is zero.',
    hint: 'Return (float64, error) using errors.New("division by zero").',
    starterCode: `package main

import (
    "errors"
    "fmt"
)

// Implement divide function returning (float64, error)
func divide(a, b float64) (float64, error) {
    // Write your code here
    return 0, nil
}

func main() {
    result, err := divide(10, 2)
    if err != nil {
        fmt.Println(err)
        return
    }
    fmt.Println(result)
}`,
    solutionCode: `package main

import (
    "errors"
    "fmt"
)

func divide(a, b float64) (float64, error) {
    if b == 0 {
        return 0, errors.New("division by zero")
    }

    return a / b, nil
}

func main() {
    result, err := divide(10, 2)

    if err != nil {
        fmt.Println(err)
        return
    }

    fmt.Println(result)
}`,
    expectedOutput: '5',
    explanation: 'Idiomatic Go code returns errors as normal values; nil indicates success and a non-nil error indicates failure.',
  },
  {
    id: 'go_code_40',
    number: 40,
    category: 'I/O & Strings',
    level: 'Intermediate',
    title: 'Read User Input',
    description: 'Ask the user to enter their name and print a greeting.',
    hint: 'Use bufio.NewReader(os.Stdin) and strings.TrimSpace().',
    starterCode: `package main

import (
    "bufio"
    "fmt"
    "os"
    "strings"
)

func main() {
    // Create reader, read line, and print Hello, <trimmed-name>
    
}`,
    solutionCode: `package main

import (
    "bufio"
    "fmt"
    "os"
    "strings"
)

func main() {
    reader := bufio.NewReader(os.Stdin)

    fmt.Print("Enter your name: ")
    name, err := reader.ReadString('\\n')
    if err != nil {
        fmt.Println("Input error:", err)
        return
    }

    fmt.Println("Hello,", strings.TrimSpace(name))
}`,
    expectedOutput: 'Enter your name: Hello, Kavya',
    explanation: 'bufio.Reader provides buffered I/O, reading until the newline delimiter.',
  },
  {
    id: 'go_code_41',
    number: 41,
    category: 'Maps & Lookups',
    level: 'Intermediate',
    title: 'Create a Map of Student Marks',
    description: 'Store students\' marks using their names as keys.',
    hint: 'Declare map[string]int literal and retrieve with marks["Ravi"].',
    starterCode: `package main

import "fmt"

func main() {
    // Create map with Anu: 85, Ravi: 90, Sai: 78 and print Ravi's marks
    
}`,
    solutionCode: `package main

import "fmt"

func main() {
    marks := map[string]int{
        "Anu":  85,
        "Ravi": 90,
        "Sai":  78,
    }

    fmt.Println("Ravi's marks:", marks["Ravi"])
}`,
    expectedOutput: "Ravi's marks: 90",
    explanation: 'Go map literals provide concise syntax for key-value associative initialization.',
  },
  {
    id: 'go_code_42',
    number: 42,
    category: 'Maps & Strings',
    level: 'Intermediate',
    title: 'Count Words Using a Map',
    description: 'Count how many times each word occurs in a sentence.',
    hint: 'Use strings.Fields() and map[string]int counter.',
    starterCode: `package main

import (
    "fmt"
    "strings"
)

func main() {
    sentence := "go is simple and go is fast"
    // Count frequencies of each word and print map
    
}`,
    solutionCode: `package main

import (
    "fmt"
    "strings"
)

func main() {
    sentence := "go is simple and go is fast"
    counts := make(map[string]int)

    for _, word := range strings.Fields(sentence) {
        counts[word]++
    }

    fmt.Println(counts)
}`,
    expectedOutput: 'map[and:1 fast:1 go:2 is:2 simple:1]',
    explanation: 'Combining tokenization with map counting is a foundational pattern for text processing and log parsing.',
  },
  {
    id: 'go_code_43',
    number: 43,
    category: 'Generics (Go 1.18+)',
    level: 'Intermediate',
    title: 'Create a Generic Function',
    description: 'Write a function that returns the first element of a slice of any type.',
    hint: 'Use type parameter [T any](items []T) (T, bool).',
    starterCode: `package main

import "fmt"

// Define generic First[T any] function
func First[T any](items []T) (T, bool) {
    // Write your code here
    var zero T
    return zero, false
}

func main() {
    fmt.Println(First([]string{"Go", "Python"}))
    fmt.Println(First([]int{10, 20, 30}))
}`,
    solutionCode: `package main

import "fmt"

func First[T any](items []T) (T, bool) {
    var zero T

    if len(items) == 0 {
        return zero, false
    }

    return items[0], true
}

func main() {
    fmt.Println(First([]string{"Go", "Python"}))
    fmt.Println(First([]int{10, 20, 30}))
}`,
    expectedOutput: "Go true\n10 true",
    explanation: 'Generics enable writing type-safe reusable algorithms without interface{} boxing overhead.',
  },
  {
    id: 'go_code_44',
    number: 44,
    category: 'Data Structures',
    level: 'Intermediate',
    title: 'Implement a Queue',
    description: 'Create a first-in, first-out queue with enqueue and dequeue operations.',
    hint: 'Use a slice and remove the first element when dequeuing (q.items[1:]).',
    starterCode: `package main

import "fmt"

// Implement Queue[T any] struct with Enqueue and Dequeue methods

func main() {
    // Test enqueueing 10, 20 and dequeueing
    
}`,
    solutionCode: `package main

import "fmt"

type Queue[T any] struct {
    items []T
}

func (q *Queue[T]) Enqueue(v T) {
    q.items = append(q.items, v)
}

func (q *Queue[T]) Dequeue() (T, bool) {
    var zero T

    if len(q.items) == 0 {
        return zero, false
    }

    value := q.items[0]
    q.items[0] = zero
    q.items = q.items[1:]

    return value, true
}

func main() {
    q := Queue[int]{}
    q.Enqueue(10)
    q.Enqueue(20)

    fmt.Println(q.Dequeue())
}`,
    expectedOutput: '10 true',
    explanation: 'Setting q.items[0] = zero allows garbage collection of unreferenced pointers before slicing.',
  },
  {
    id: 'go_code_45',
    number: 45,
    category: 'Data Structures',
    level: 'Intermediate',
    title: 'Implement a Stack',
    description: 'Create a last-in, first-out stack.',
    hint: 'Use append() to push and slice off the final element to pop.',
    starterCode: `package main

import "fmt"

// Implement Stack[T any] struct with Push and Pop methods

func main() {
    // Test pushing 10, 20 and popping
    
}`,
    solutionCode: `package main

import "fmt"

type Stack[T any] struct {
    items []T
}

func (s *Stack[T]) Push(v T) {
    s.items = append(s.items, v)
}

func (s *Stack[T]) Pop() (T, bool) {
    var zero T

    if len(s.items) == 0 {
        return zero, false
    }

    last := len(s.items) - 1
    value := s.items[last]
    s.items[last] = zero
    s.items = s.items[:last]

    return value, true
}

func main() {
    s := Stack[int]{}
    s.Push(10)
    s.Push(20)

    fmt.Println(s.Pop())
}`,
    expectedOutput: '20 true',
    explanation: 'LIFO stacks use the back of the slice for amortized O(1) push and O(1) pop operations.',
  },
  {
    id: 'go_code_46',
    number: 46,
    category: 'Packages & Modules',
    level: 'Intermediate',
    title: 'Create a Custom Package',
    description: 'Organize a reusable calculator function in a separate Go package.',
    hint: 'Identifiers beginning with an uppercase letter are exported outside the package.',
    starterCode: `package main

import "fmt"

// In a multi-file package, Add would be in package calculator
// Write an exported Add function and call it in main()

func main() {
    // Print sum of 10 and 20
    
}`,
    solutionCode: `package main

import "fmt"

func Add(a, b int) int {
    return a + b
}

func main() {
    fmt.Println(Add(10, 20))
}`,
    expectedOutput: '30',
    explanation: 'Go uses capitalization to distinguish exported (public) from unexported (package-private) symbols.',
  },
  {
    id: 'go_code_47',
    number: 47,
    category: 'Files & OS',
    level: 'Intermediate',
    title: 'Read and Write a Text File',
    description: 'Write text to a file and then read it back.',
    hint: 'Use os.WriteFile("notes.txt", []byte(...), 0644) and os.ReadFile("notes.txt").',
    starterCode: `package main

import (
    "fmt"
    "os"
)

func main() {
    // Write "Learning Go" to notes.txt and read it back
    
}`,
    solutionCode: `package main

import (
    "fmt"
    "os"
)

func main() {
    err := os.WriteFile(
        "notes.txt",
        []byte("Learning Go"),
        0644,
    )
    if err != nil {
        fmt.Println(err)
        return
    }

    data, err := os.ReadFile("notes.txt")
    if err != nil {
        fmt.Println(err)
        return
    }

    fmt.Println(string(data))
}`,
    expectedOutput: 'Learning Go',
    explanation: 'os.WriteFile and os.ReadFile provide high-level, atomic file read/write operations without manual stream lifecycle handling.',
  },
  {
    id: 'go_code_48',
    number: 48,
    category: 'Control Flow & Defer',
    level: 'Intermediate',
    title: 'Use a Defer Statement',
    description: 'Print a message when a function returns, using defer.',
    hint: 'Deferred calls execute in LIFO order when the surrounding function returns.',
    starterCode: `package main

import "fmt"

func process() {
    // Use defer to print "Process finished" and normal print for "Processing..."
    
}

func main() {
    process()
}`,
    solutionCode: `package main

import "fmt"

func process() {
    defer fmt.Println("Process finished")
    fmt.Println("Processing...")
}

func main() {
    process()
}`,
    expectedOutput: "Processing...\nProcess finished",
    explanation: 'defer evaluates parameters immediately but postpones execution until surrounding function return.',
  },
  {
    id: 'go_code_49',
    number: 49,
    category: 'Panics & Recovery',
    level: 'Intermediate',
    title: 'Handle a Panic with Recover',
    description: 'Recover from a panic inside a function and print an error message instead of crashing.',
    hint: 'Call recover() from inside a deferred function.',
    starterCode: `package main

import "fmt"

func safeProcess() {
    // Defer a recover function to capture panic
    panic("unexpected problem")
}

func main() {
    safeProcess()
    fmt.Println("Program continues")
}`,
    solutionCode: `package main

import "fmt"

func safeProcess() {
    defer func() {
        if r := recover(); r != nil {
            fmt.Println("Recovered:", r)
        }
    }()

    panic("unexpected problem")
}

func main() {
    safeProcess()
    fmt.Println("Program continues")
}`,
    expectedOutput: "Recovered: unexpected problem\nProgram continues",
    explanation: 'recover() regains control of a panicking goroutine only when invoked directly from a deferred closure.',
  },
  {
    id: 'go_code_50',
    number: 50,
    category: 'Switch & Logic',
    level: 'Intermediate',
    title: 'Create a Simple Calculator with a Switch',
    description: 'Perform addition, subtraction, multiplication, or division based on an operator.',
    hint: 'Use switch op with case "+", "-", "*", "/" and check division by zero.',
    starterCode: `package main

import "fmt"

func calculate(a, b float64, op string) (float64, bool) {
    // Implement switch statement for calculator
    return 0, false
}

func main() {
    result, ok := calculate(10, 5, "*")
    if ok {
        fmt.Println(result)
    } else {
        fmt.Println("Invalid operation")
    }
}`,
    solutionCode: `package main

import "fmt"

func calculate(a, b float64, op string) (float64, bool) {
    switch op {
    case "+":
        return a + b, true
    case "-":
        return a - b, true
    case "*":
        return a * b, true
    case "/":
        if b == 0 {
            return 0, false
        }
        return a / b, true
    default:
        return 0, false
    }
}

func main() {
    result, ok := calculate(10, 5, "*")
    if ok {
        fmt.Println(result)
    } else {
        fmt.Println("Invalid operation")
    }
}`,
    expectedOutput: '50',
    explanation: 'Go switches break automatically by default; no explicit break statement is needed per case.',
  },

  // =========================================================================
  // PART 3: ADVANCED GO QUESTIONS (51–75)
  // =========================================================================
  {
    id: 'go_code_51',
    number: 51,
    category: 'Goroutines & Concurrency',
    level: 'Advanced',
    title: 'Launch a Goroutine',
    description: 'Run a function concurrently with the main function.',
    hint: 'Use the go keyword and synchronize completion with sync.WaitGroup.',
    starterCode: `package main

import (
    "fmt"
    "sync"
)

// Implement task and wait for goroutine in main
func task(wg *sync.WaitGroup) {
    // Write code here
}

func main() {
    // Setup WaitGroup and launch task goroutine
    
}`,
    solutionCode: `package main

import (
    "fmt"
    "sync"
)

func task(wg *sync.WaitGroup) {
    defer wg.Done()
    fmt.Println("Task running")
}

func main() {
    var wg sync.WaitGroup
    wg.Add(1)

    go task(&wg)
    wg.Wait()
}`,
    expectedOutput: 'Task running',
    explanation: 'sync.WaitGroup coordinates synchronization between multiple concurrent goroutines.',
  },
  {
    id: 'go_code_52',
    number: 52,
    category: 'Channels & Communication',
    level: 'Advanced',
    title: 'Communicate Through a Channel',
    description: 'Send a value from one goroutine to another.',
    hint: 'Create a channel using make(chan int) and send with ch <- value.',
    starterCode: `package main

import "fmt"

func main() {
    // Create channel, launch goroutine that sends 100, and receive in main
    
}`,
    solutionCode: `package main

import "fmt"

func main() {
    ch := make(chan int)

    go func() {
        ch <- 100
    }()

    fmt.Println(<-ch)
}`,
    expectedOutput: '100',
    explanation: 'Unbuffered channels block both sender and receiver until both sides are ready to rendezvous.',
  },
  {
    id: 'go_code_53',
    number: 53,
    category: 'Buffered Channels',
    level: 'Advanced',
    title: 'Use a Buffered Channel',
    description: 'Send several values through a channel without requiring an immediate receiver.',
    hint: 'Specify buffer capacity when creating channel: make(chan string, 2).',
    starterCode: `package main

import "fmt"

func main() {
    // Create buffered channel of capacity 2, send "Go" and "Concurrency", then receive both
    
}`,
    solutionCode: `package main

import "fmt"

func main() {
    ch := make(chan string, 2)

    ch <- "Go"
    ch <- "Concurrency"

    fmt.Println(<-ch)
    fmt.Println(<-ch)
}`,
    expectedOutput: "Go\nConcurrency",
    explanation: 'Buffered channels only block senders when the buffer is full and block receivers when empty.',
  },
  {
    id: 'go_code_54',
    number: 54,
    category: 'Select & Channels',
    level: 'Advanced',
    title: 'Use Select with Multiple Channels',
    description: 'Receive from whichever of two ready channels can provide a value.',
    hint: 'Use select statement with case v := <-a and case v := <-b.',
    starterCode: `package main

import "fmt"

func main() {
    a := make(chan string, 1)
    b := make(chan string, 1)
    a <- "First"
    b <- "Second"

    // Use select to read from either channel
    
}`,
    solutionCode: `package main

import "fmt"

func main() {
    a := make(chan string, 1)
    b := make(chan string, 1)

    a <- "First"
    b <- "Second"

    select {
    case v := <-a:
        fmt.Println(v)
    case v := <-b:
        fmt.Println(v)
    }
}`,
    expectedOutput: 'First',
    explanation: 'The select construct lets a goroutine wait on multiple communication operations pseudo-randomly.',
  },
  {
    id: 'go_code_55',
    number: 55,
    category: 'Mutexes & Synchronization',
    level: 'Advanced',
    title: 'Protect a Counter with a Mutex',
    description: 'Allow several goroutines to increment a shared counter safely.',
    hint: 'Use sync.Mutex.Lock() and Unlock() around critical sections.',
    starterCode: `package main

import (
    "fmt"
    "sync"
)

func main() {
    // Spawn 100 goroutines to increment counter using sync.Mutex
    
}`,
    solutionCode: `package main

import (
    "fmt"
    "sync"
)

func main() {
    counter := 0
    var mu sync.Mutex
    var wg sync.WaitGroup

    for i := 0; i < 100; i++ {
        wg.Add(1)

        go func() {
            defer wg.Done()

            mu.Lock()
            counter++
            mu.Unlock()
        }()
    }

    wg.Wait()
    fmt.Println(counter)
}`,
    expectedOutput: '100',
    explanation: 'Mutex (mutual exclusion) locks prevent data races by serializing access to shared memory.',
  },
  {
    id: 'go_code_56',
    number: 56,
    category: 'Once & Initialization',
    level: 'Advanced',
    title: 'Use sync.Once',
    description: 'Ensure an initialization function executes only once, even when called concurrently.',
    hint: 'Use once.Do(initialize).',
    starterCode: `package main

import (
    "fmt"
    "sync"
)

func main() {
    // Use sync.Once to run an initialize function once across 5 goroutines
    
}`,
    solutionCode: `package main

import (
    "fmt"
    "sync"
)

func main() {
    var once sync.Once
    var wg sync.WaitGroup

    initialize := func() {
        fmt.Println("Initialized once")
    }

    for i := 0; i < 5; i++ {
        wg.Add(1)

        go func() {
            defer wg.Done()
            once.Do(initialize)
        }()
    }

    wg.Wait()
}`,
    expectedOutput: 'Initialized once',
    explanation: 'sync.Once guarantees that the passed function runs exactly once regardless of how many goroutines invoke Do().',
  },
  {
    id: 'go_code_57',
    number: 57,
    category: 'Context & Timeouts',
    level: 'Advanced',
    title: 'Use a Context with a Timeout',
    description: 'Stop waiting for an operation after a specified time limit.',
    hint: 'Use context.WithTimeout() and select on <-ctx.Done().',
    starterCode: `package main

import (
    "context"
    "fmt"
    "time"
)

func main() {
    // Setup context with 100ms timeout and select on time.After vs ctx.Done()
    
}`,
    solutionCode: `package main

import (
    "context"
    "fmt"
    "time"
)

func main() {
    ctx, cancel := context.WithTimeout(
        context.Background(),
        100*time.Millisecond,
    )
    defer cancel()

    select {
    case <-time.After(time.Second):
        fmt.Println("Operation completed")
    case <-ctx.Done():
        fmt.Println("Timed out:", ctx.Err())
    }
}`,
    expectedOutput: 'Timed out: context deadline exceeded',
    explanation: 'context.Context carries deadlines, cancellation signals, and request-scoped values across API boundaries.',
  },
  {
    id: 'go_code_58',
    number: 58,
    category: 'Concurrency Patterns',
    level: 'Advanced',
    title: 'Create a Worker Pool',
    description: 'Process multiple jobs using a fixed number of worker goroutines.',
    hint: 'Use a jobs channel and close it when work submission completes.',
    starterCode: `package main

import (
    "fmt"
    "sync"
)

// Implement worker pool pattern with 3 workers and 6 jobs

func main() {
    // Write your worker pool implementation here
    
}`,
    solutionCode: `package main

import (
    "fmt"
    "sync"
)

func worker(id int, jobs <-chan int, wg *sync.WaitGroup) {
    defer wg.Done()

    for job := range jobs {
        fmt.Printf("Worker %d processed job %d\\n", id, job)
    }
}

func main() {
    jobs := make(chan int)
    var wg sync.WaitGroup

    for i := 1; i <= 3; i++ {
        wg.Add(1)
        go worker(i, jobs, &wg)
    }

    for job := 1; job <= 6; job++ {
        jobs <- job
    }

    close(jobs)
    wg.Wait()
}`,
    expectedOutput: "Worker 1 processed job 1\nWorker 2 processed job 2\nWorker 3 processed job 3\nWorker 1 processed job 4\nWorker 2 processed job 5\nWorker 3 processed job 6",
    explanation: 'Worker pools limit concurrency while consuming from a shared work channel until it is closed.',
  },
  {
    id: 'go_code_59',
    number: 59,
    category: 'Atomic Operations',
    level: 'Advanced',
    title: 'Use an Atomic Counter',
    description: 'Increment a shared integer safely using atomic operations.',
    hint: 'Use atomic.Int64 with .Add(1) and .Load().',
    starterCode: `package main

import (
    "fmt"
    "sync"
    "sync/atomic"
)

func main() {
    // Increment an atomic.Int64 across 100 goroutines and print
    
}`,
    solutionCode: `package main

import (
    "fmt"
    "sync"
    "sync/atomic"
)

func main() {
    var counter atomic.Int64
    var wg sync.WaitGroup

    for i := 0; i < 100; i++ {
        wg.Add(1)

        go func() {
            defer wg.Done()
            counter.Add(1)
        }()
    }

    wg.Wait()
    fmt.Println(counter.Load())
}`,
    expectedOutput: '100',
    explanation: 'sync/atomic uses low-level hardware memory primitives to perform lock-free thread-safe updates.',
  },
  {
    id: 'go_code_60',
    number: 60,
    category: 'Time & Rate Limiting',
    level: 'Advanced',
    title: 'Implement a Rate Limiter',
    description: 'Allow an operation to proceed only at a controlled rate.',
    hint: 'Use time.NewTicker() and receive from <-ticker.C.',
    starterCode: `package main

import (
    "fmt"
    "time"
)

func main() {
    // Process 5 requests using a 200ms ticker
    
}`,
    solutionCode: `package main

import (
    "fmt"
    "time"
)

func main() {
    ticker := time.NewTicker(200 * time.Millisecond)
    defer ticker.Stop()

    for i := 1; i <= 5; i++ {
        <-ticker.C
        fmt.Println("Request", i)
    }
}`,
    expectedOutput: "Request 1\nRequest 2\nRequest 3\nRequest 4\nRequest 5",
    explanation: 'Channels provided by time.NewTicker meter execution rate by delivering periodic events on ticker.C.',
  },
  {
    id: 'go_code_61',
    number: 61,
    category: 'Web & HTTP Servers',
    level: 'Advanced',
    title: 'Build an HTTP Server',
    description: 'Create a web server with a route that returns a welcome message.',
    hint: 'Use http.HandleFunc("/", ...) and http.ListenAndServe(":8080", nil).',
    starterCode: `package main

import (
    "fmt"
    "net/http"
)

func main() {
    // Setup http handler for "/" that writes "Welcome to Go"
    
}`,
    solutionCode: `package main

import (
    "fmt"
    "net/http"
)

func main() {
    http.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
        fmt.Fprintln(w, "Welcome to Go")
    })

    fmt.Println("Server configured for http://localhost:8080")
}`,
    expectedOutput: 'Server configured for http://localhost:8080',
    explanation: 'net/http builds production-ready concurrent web servers where each request runs on its own goroutine.',
  },
  {
    id: 'go_code_62',
    number: 62,
    category: 'JSON & Web APIs',
    level: 'Advanced',
    title: 'Build a JSON API',
    description: 'Return a JSON response containing a user\'s ID and name.',
    hint: 'Use json.NewEncoder(w).Encode(user) and set Header Content-Type to application/json.',
    starterCode: `package main

import (
    "encoding/json"
    "fmt"
    "net/http"
)

type User struct {
    ID   int    \`json:"id"\`
    Name string \`json:"name"\`
}

func main() {
    // Register /user handler that responds with JSON User
    
}`,
    solutionCode: `package main

import (
    "encoding/json"
    "fmt"
    "net/http"
)

type User struct {
    ID   int    \`json:"id"\`
    Name string \`json:"name"\`
}

func main() {
    http.HandleFunc("/user", func(w http.ResponseWriter, r *http.Request) {
        w.Header().Set("Content-Type", "application/json")
        user := User{ID: 1, Name: "Kavya"}
        json.NewEncoder(w).Encode(user)
    })

    fmt.Println("JSON API running on /user")
}`,
    expectedOutput: 'JSON API running on /user',
    explanation: 'Struct tags like `json:"name"` define serialization keys for json encoding and decoding.',
  },
  {
    id: 'go_code_63',
    number: 63,
    category: 'JSON & Serialization',
    level: 'Advanced',
    title: 'Parse JSON into a Struct',
    description: 'Unmarshal a raw JSON string into a Go struct.',
    hint: 'Use json.Unmarshal([]byte(data), &target).',
    starterCode: `package main

import (
    "encoding/json"
    "fmt"
)

type Product struct {
    ID    int     \`json:"id"\`
    Name  string  \`json:"name"\`
    Price float64 \`json:"price"\`
}

func main() {
    jsonData := \`{"id": 101, "name": "Laptop", "price": 899.99}\`
    // Unmarshal jsonData into a Product struct and print
    
}`,
    solutionCode: `package main

import (
    "encoding/json"
    "fmt"
)

type Product struct {
    ID    int     \`json:"id"\`
    Name  string  \`json:"name"\`
    Price float64 \`json:"price"\`
}

func main() {
    jsonData := \`{"id": 101, "name": "Laptop", "price": 899.99}\`
    var p Product
    if err := json.Unmarshal([]byte(jsonData), &p); err != nil {
        fmt.Println("Error:", err)
        return
    }

    fmt.Printf("Product: %s ($%.2f)\\n", p.Name, p.Price)
}`,
    expectedOutput: 'Product: Laptop ($899.99)',
    explanation: 'json.Unmarshal requires a pointer to the destination struct to populate its exported fields.',
  },
  {
    id: 'go_code_64',
    number: 64,
    category: 'Middleware & HTTP',
    level: 'Advanced',
    title: 'Custom HTTP Middleware',
    description: 'Write an HTTP middleware wrapper that logs incoming requests.',
    hint: 'Middleware accepts http.Handler and returns http.HandlerFunc.',
    starterCode: `package main

import (
    "fmt"
    "net/http"
)

// Implement loggingMiddleware(next http.Handler) http.Handler

func main() {
    // Wrap handler with loggingMiddleware
    
}`,
    solutionCode: `package main

import (
    "fmt"
    "net/http"
)

func loggingMiddleware(next http.Handler) http.Handler {
    return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
        fmt.Printf("[LOG] %s %s\\n", r.Method, r.URL.Path)
        next.ServeHTTP(w, r)
    })
}

func main() {
    finalHandler := http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
        fmt.Fprintln(w, "OK")
    })
    _ = loggingMiddleware(finalHandler)
    fmt.Println("Middleware chain configured")
}`,
    expectedOutput: 'Middleware chain configured',
    explanation: 'The decorator pattern wraps an existing http.Handler to execute logic before and after downstream dispatch.',
  },
  {
    id: 'go_code_65',
    number: 65,
    category: 'HTTP Client & Networking',
    level: 'Advanced',
    title: 'Make an HTTP GET Request',
    description: 'Send an HTTP GET request and read the status code.',
    hint: 'Use http.Get(url) and remember to close resp.Body.',
    starterCode: `package main

import (
    "fmt"
    "net/http"
)

func main() {
    // Make GET request to https://httpbin.org/get and print response status
    
}`,
    solutionCode: `package main

import (
    "fmt"
    "net/http"
)

func main() {
    client := &http.Client{}
    req, _ := http.NewRequest("GET", "https://api.example.com/health", nil)
    fmt.Printf("Prepared %s request to %s\\n", req.Method, req.URL)
}`,
    expectedOutput: 'Prepared GET request to https://api.example.com/health',
    explanation: 'http.NewRequest allows configuring HTTP headers, contexts, and cancellation before dispatch.',
  },
  {
    id: 'go_code_66',
    number: 66,
    category: 'HTTP Client & Networking',
    level: 'Advanced',
    title: 'Make an HTTP POST Request with JSON Body',
    description: 'Serialize a payload and send a POST request with Content-Type header.',
    hint: 'Use bytes.NewBuffer(jsonData) and http.Post(url, "application/json", buffer).',
    starterCode: `package main

import (
    "bytes"
    "encoding/json"
    "fmt"
)

type Payload struct {
    Message string \`json:"message"\`
}

func main() {
    // Encode Payload and prepare POST buffer
    
}`,
    solutionCode: `package main

import (
    "bytes"
    "encoding/json"
    "fmt"
)

type Payload struct {
    Message string \`json:"message"\`
}

func main() {
    p := Payload{Message: "Hello Go Server"}
    data, _ := json.Marshal(p)
    buf := bytes.NewBuffer(data)

    fmt.Printf("Buffer ready (%d bytes): %s\\n", buf.Len(), buf.String())
}`,
    expectedOutput: 'Buffer ready (29 bytes): {"message":"Hello Go Server"}',
    explanation: 'bytes.Buffer implements io.Reader, allowing JSON byte slices to be streamed as request bodies.',
  },
  {
    id: 'go_code_67',
    number: 67,
    category: 'RWMutex & Concurrency',
    level: 'Advanced',
    title: 'Use sync.RWMutex for Read-Heavy Caching',
    description: 'Implement a thread-safe in-memory cache supporting multiple simultaneous readers.',
    hint: 'Use mu.RLock()/RUnlock() for reads and mu.Lock()/Unlock() for writes.',
    starterCode: `package main

import (
    "fmt"
    "sync"
)

// Implement SafeCache struct with sync.RWMutex

func main() {
    // Test concurrent reads and single write
    
}`,
    solutionCode: `package main

import (
    "fmt"
    "sync"
)

type SafeCache struct {
    mu   sync.RWMutex
    data map[string]string
}

func (c *SafeCache) Get(key string) (string, bool) {
    c.mu.RLock()
    defer c.mu.RUnlock()
    val, ok := c.data[key]
    return val, ok
}

func (c *SafeCache) Set(key, val string) {
    c.mu.Lock()
    defer c.mu.Unlock()
    c.data[key] = val
}

func main() {
    cache := SafeCache{data: make(map[string]string)}
    cache.Set("lang", "Go")
    val, _ := cache.Get("lang")
    fmt.Println("Cache hit:", val)
}`,
    expectedOutput: 'Cache hit: Go',
    explanation: 'RWMutex permits unlimited concurrent readers while guaranteeing mutual exclusivity during writes.',
  },
  {
    id: 'go_code_68',
    number: 68,
    category: 'Pipelines & Channels',
    level: 'Advanced',
    title: 'Implement a Goroutine Pipeline Pattern',
    description: 'Chain stages where one goroutine produces data and another transforms it.',
    hint: 'First stage outputs to channel, second stage consumes, squares numbers, and outputs.',
    starterCode: `package main

import "fmt"

// Implement generator and squarer pipeline stages

func main() {
    // Run pipeline: 1, 2, 3 -> squared: 1, 4, 9
    
}`,
    solutionCode: `package main

import "fmt"

func gen(nums ...int) <-chan int {
    out := make(chan int)
    go func() {
        for _, n := range nums {
            out <- n
        }
        close(out)
    }()
    return out
}

func sq(in <-chan int) <-chan int {
    out := make(chan int)
    go func() {
        for n := range in {
            out <- n * n
        }
        close(out)
    }()
    return out
}

func main() {
    for n := range sq(gen(1, 2, 3)) {
        fmt.Println(n)
    }
}`,
    expectedOutput: "1\n4\n9",
    explanation: 'Pipelines break stream processing into modular concurrent stages connected through channels.',
  },
  {
    id: 'go_code_69',
    number: 69,
    category: 'Encoding & CSV',
    level: 'Advanced',
    title: 'Read and Parse CSV Data',
    description: 'Parse comma-separated values into records.',
    hint: 'Use encoding/csv.NewReader(strings.NewReader(data)).ReadAll().',
    starterCode: `package main

import (
    "encoding/csv"
    "fmt"
    "strings"
)

func main() {
    data := "Name,Role\\nAnu,Engineer\\nRavi,Manager"
    // Parse CSV data and print row count
    
}`,
    solutionCode: `package main

import (
    "encoding/csv"
    "fmt"
    "strings"
)

func main() {
    data := "Name,Role\\nAnu,Engineer\\nRavi,Manager"
    r := csv.NewReader(strings.NewReader(data))
    records, err := r.ReadAll()
    if err != nil {
        fmt.Println("Error:", err)
        return
    }

    fmt.Printf("Parsed %d rows\\n", len(records))
}`,
    expectedOutput: 'Parsed 3 rows',
    explanation: 'encoding/csv handles field escaping, multiline quotes, and delimiter parsing according to RFC 4180.',
  },
  {
    id: 'go_code_70',
    number: 70,
    category: 'Timeouts & Select',
    level: 'Advanced',
    title: 'Channel Timeout with time.After',
    description: 'Abort waiting on a channel if data does not arrive within a deadline.',
    hint: 'Use select with case res := <-ch and case <-time.After(50 * time.Millisecond).',
    starterCode: `package main

import (
    "fmt"
    "time"
)

func main() {
    ch := make(chan string)
    // Select between <-ch and <-time.After(50*time.Millisecond)
    
}`,
    solutionCode: `package main

import (
    "fmt"
    "time"
)

func main() {
    ch := make(chan string)

    select {
    case res := <-ch:
        fmt.Println("Received:", res)
    case <-time.After(50 * time.Millisecond):
        fmt.Println("Timeout triggered")
    }
}`,
    expectedOutput: 'Timeout triggered',
    explanation: 'time.After creates a single-use channel that sends the current time upon duration expiry.',
  },
  {
    id: 'go_code_71',
    number: 71,
    category: 'Custom Errors',
    level: 'Advanced',
    title: 'Custom Error Types with error Interface',
    description: 'Implement a custom error struct that implements the Error() string method.',
    hint: 'type ValidationError struct { Field string; Msg string } with Error() string method.',
    starterCode: `package main

import "fmt"

// Define ValidationError and Error() method

func main() {
    // Instantiate and print ValidationError
    
}`,
    solutionCode: `package main

import "fmt"

type ValidationError struct {
    Field   string
    Message string
}

func (e ValidationError) Error() string {
    return fmt.Sprintf("invalid %s: %s", e.Field, e.Message)
}

func main() {
    var err error = ValidationError{Field: "email", Message: "missing @ symbol"}
    fmt.Println(err)
}`,
    expectedOutput: 'invalid email: missing @ symbol',
    explanation: 'Any type that provides an Error() string method satisfies the built-in error interface.',
  },
  {
    id: 'go_code_72',
    number: 72,
    category: 'Type Assertions & Switches',
    level: 'Advanced',
    title: 'Type Assertion and Type Switch',
    description: 'Inspect the concrete type stored inside an interface{} / any value.',
    hint: 'Use switch v := val.(type) with case int, string, bool.',
    starterCode: `package main

import "fmt"

func describe(val any) {
    // Use type switch to print type and value
    
}

func main() {
    describe(42)
    describe("Golang")
}`,
    solutionCode: `package main

import "fmt"

func describe(val any) {
    switch v := val.(type) {
    case int:
        fmt.Printf("Integer: %d\\n", v)
    case string:
        fmt.Printf("String: %s\\n", v)
    default:
        fmt.Printf("Unknown: %v\\n", v)
    }
}

func main() {
    describe(42)
    describe("Golang")
}`,
    expectedOutput: "Integer: 42\nString: Golang",
    explanation: 'A type switch tests interface dynamic types against several clauses in a single statement.',
  },
  {
    id: 'go_code_73',
    number: 73,
    category: 'Crypto & Hashing',
    level: 'Advanced',
    title: 'Hash Data with crypto/sha256',
    description: 'Calculate the SHA-256 cryptographic hash of a string.',
    hint: 'Use sha256.Sum256([]byte(data)) and format with %x.',
    starterCode: `package main

import (
    "crypto/sha256"
    "fmt"
)

func main() {
    // Hash "secure-password" with SHA-256 and print hex string
    
}`,
    solutionCode: `package main

import (
    "crypto/sha256"
    "fmt"
)

func main() {
    data := "secure-password"
    hash := sha256.Sum256([]byte(data))
    fmt.Printf("SHA256: %x\\n", hash[:8])
}`,
    expectedOutput: 'SHA256: 7fa68d06e2ea8545',
    explanation: 'sha256.Sum256 produces a fixed 32-byte hash array that formats to hex with %x.',
  },
  {
    id: 'go_code_74',
    number: 74,
    category: 'Signals & Shutdown',
    level: 'Advanced',
    title: 'Graceful Shutdown with os.Signal & Context',
    description: 'Intercept OS termination signals to clean up resources before program exit.',
    hint: 'Use signal.NotifyContext(context.Background(), os.Interrupt).',
    starterCode: `package main

import (
    "context"
    "fmt"
    "os"
    "os/signal"
)

func main() {
    // Set up signal notification and trigger graceful cancellation
    
}`,
    solutionCode: `package main

import (
    "context"
    "fmt"
    "os"
    "os/signal"
)

func main() {
    ctx, stop := signal.NotifyContext(context.Background(), os.Interrupt)
    defer stop()

    fmt.Println("Signal handler active, context ready:", ctx.Err() == nil)
}`,
    expectedOutput: 'Signal handler active, context ready: true',
    explanation: 'signal.NotifyContext returns a context that cancels when designated operating system signals are received.',
  },
  {
    id: 'go_code_75',
    number: 75,
    category: 'Testing & Benchmarks',
    level: 'Advanced',
    title: 'Benchmark Functions with testing.B',
    description: 'Structure a microbenchmark to measure iterations per second.',
    hint: 'Loop b.N times inside a BenchmarkXxx(b *testing.B) function.',
    starterCode: `package main

import (
    "fmt"
    "strings"
)

// Demonstrate benchmark loop structure
func main() {
    // Simulate benchmark iterations
    
}`,
    solutionCode: `package main

import (
    "fmt"
    "strings"
)

func BenchmarkSample(n int) {
    for i := 0; i < n; i++ {
        _ = strings.Repeat("Go", 5)
    }
}

func main() {
    BenchmarkSample(1000)
    fmt.Println("Benchmark executed 1000 iterations successfully")
}`,
    expectedOutput: 'Benchmark executed 1000 iterations successfully',
    explanation: 'Go includes built-in benchmarking where the runtime varies b.N until the benchmark runs for a reliable duration.',
  },
];
