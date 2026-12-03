// Rust Coding Practice Questions
// Level 1: Beginner Questions (1–10)
// Level 2: Intermediate Questions (11–20)
// Level 3: Advanced Questions (21–30)

export interface RustCodingQuestion {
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

export const RUST_CODING_PRACTICE_QUESTIONS: RustCodingQuestion[] = [
  // =========================================================================
  // LEVEL 1: BEGINNER QUESTIONS (1–10)
  // =========================================================================
  {
    id: 'rust_code_1',
    number: 1,
    category: 'Rust Basics & Macros',
    level: 'Beginner',
    title: 'Print a Welcome Message',
    description: 'Write a program that prints Welcome to Rust Programming!.',
    hint: 'Use println!().',
    starterCode: `fn main() {
    // Write your code here to print the welcome message
    
}`,
    solutionCode: `fn main() {
    println!("Welcome to Rust Programming!");
}`,
    expectedOutput: 'Welcome to Rust Programming!',
    explanation: 'The println!() macro prints formatted text to the console, followed by a newline.',
  },
  {
    id: 'rust_code_2',
    number: 2,
    category: 'Variables & Arithmetic',
    level: 'Beginner',
    title: 'Calculate Simple Interest',
    description: 'Calculate simple interest using principal, rate, and time.',
    hint: 'Formula: (principal * rate * time) / 100.',
    starterCode: `fn main() {
    let principal = 5000.0;
    let rate = 5.0;
    let time = 2.0;

    // Calculate interest and print "Simple Interest = <interest>"
    
}`,
    solutionCode: `fn main() {
    let principal = 5000.0;
    let rate = 5.0;
    let time = 2.0;

    let interest = principal * rate * time / 100.0;
    println!("Simple Interest = {}", interest);
}`,
    expectedOutput: 'Simple Interest = 500',
    explanation: 'Floating-point arithmetic in Rust requires consistent types like f64. The {} placeholder formats the calculated value.',
  },
  {
    id: 'rust_code_3',
    number: 3,
    category: 'Data Types & Float Conversion',
    level: 'Beginner',
    title: 'Convert Celsius to Fahrenheit',
    description: 'Convert a temperature from Celsius to Fahrenheit.',
    hint: 'Fahrenheit = Celsius × 9/5 + 32.',
    starterCode: `fn main() {
    let celsius = 30.0;

    // Convert celsius to fahrenheit and print "Fahrenheit = <fahrenheit>"
    
}`,
    solutionCode: `fn main() {
    let celsius = 30.0;
    let fahrenheit = celsius * 9.0 / 5.0 + 32.0;

    println!("Fahrenheit = {}", fahrenheit);
}`,
    expectedOutput: 'Fahrenheit = 86',
    explanation: 'Using floating point literals like 9.0 / 5.0 ensures high precision division without truncation.',
  },
  {
    id: 'rust_code_4',
    number: 4,
    category: 'Conditionals & Control Flow',
    level: 'Beginner',
    title: 'Check Positive, Negative, or Zero',
    description: 'Determine whether a number is positive, negative, or zero.',
    hint: 'Use an if-else chain.',
    starterCode: `fn main() {
    let number = -8;

    // Check whether number is Positive, Negative, or Zero
    
}`,
    solutionCode: `fn main() {
    let number = -8;

    if number > 0 {
        println!("Positive");
    } else if number < 0 {
        println!("Negative");
    } else {
        println!("Zero");
    }
}`,
    expectedOutput: 'Negative',
    explanation: 'In Rust, if-else expressions check conditions sequentially and execute the matching branch.',
  },
  {
    id: 'rust_code_5',
    number: 5,
    category: 'Loops & Digits',
    level: 'Beginner',
    title: 'Find the Sum of Digits',
    description: 'Calculate the sum of the digits of a positive integer. Example: 456 → 15.',
    hint: 'Use % 10 and / 10.',
    starterCode: `fn main() {
    let mut number = 456;
    let mut sum = 0;

    // Extract digits using a loop and compute their sum
    
}`,
    solutionCode: `fn main() {
    let mut number = 456;
    let mut sum = 0;

    while number > 0 {
        sum += number % 10;
        number /= 10;
    }

    println!("Sum of digits = {}", sum);
}`,
    expectedOutput: 'Sum of digits = 15',
    explanation: 'Variables modified inside a loop must be declared with `mut`. number % 10 gives the last digit, while number /= 10 removes it.',
  },
  {
    id: 'rust_code_6',
    number: 6,
    category: 'Nested Loops & Formatting',
    level: 'Beginner',
    title: 'Print a Number Pattern',
    description: 'Print the following pattern using loops:\n1\n12\n123\n1234\n12345',
    hint: 'Use nested for loops.',
    starterCode: `fn main() {
    // Print the number triangle pattern from 1 to 5
    
}`,
    solutionCode: `fn main() {
    for i in 1..=5 {
        for j in 1..=i {
            print!("{}", j);
        }
        println!();
    }
}`,
    expectedOutput: '1\n12\n123\n1234\n12345',
    explanation: 'print!() outputs characters without a newline, while println!() moves to the next line after each row.',
  },
  {
    id: 'rust_code_7',
    number: 7,
    category: 'Algorithms & Loops',
    level: 'Beginner',
    title: 'Find the GCD of Two Numbers',
    description: 'Find the greatest common divisor of two positive integers.',
    hint: 'Use the Euclidean algorithm.',
    starterCode: `fn main() {
    let mut a = 48;
    let mut b = 18;

    // Implement Euclidean algorithm to find and print "GCD = <a>"
    
}`,
    solutionCode: `fn main() {
    let mut a = 48;
    let mut b = 18;

    while b != 0 {
        let remainder = a % b;
        a = b;
        b = remainder;
    }

    println!("GCD = {}", a);
}`,
    expectedOutput: 'GCD = 6',
    explanation: 'The Euclidean algorithm repeatedly replaces `a` with `b` and `b` with `a % b` until `b` becomes 0.',
  },
  {
    id: 'rust_code_8',
    number: 8,
    category: 'Conditionals & Math',
    level: 'Beginner',
    title: 'Check an Armstrong Number',
    description: 'Check whether a three-digit number equals the sum of the cubes of its digits. Example: 153 = 1³ + 5³ + 3³.',
    hint: 'Extract each digit and calculate its cube.',
    starterCode: `fn main() {
    let number = 153;

    // Check if number is an Armstrong number and print result
    
}`,
    solutionCode: `fn main() {
    let number = 153;
    let mut temp = number;
    let mut sum = 0;

    while temp > 0 {
        let digit = temp % 10;
        sum += digit * digit * digit;
        temp /= 10;
    }

    println!("{}", if sum == number {
        "Armstrong number"
    } else {
        "Not an Armstrong number"
    });
}`,
    expectedOutput: 'Armstrong number',
    explanation: 'In Rust, `if-else` is an expression that yields a value directly inside `println!()`.',
  },
  {
    id: 'rust_code_9',
    number: 9,
    category: 'Functions & Number Theory',
    level: 'Beginner',
    title: 'Find the LCM of Two Numbers',
    description: 'Calculate the least common multiple of two positive integers.',
    hint: 'Use LCM = (a / GCD) * b.',
    starterCode: `fn gcd(mut a: u32, mut b: u32) -> u32 {
    // Implement GCD
    
}

fn main() {
    let a = 12;
    let b = 18;

    // Calculate LCM and print "LCM = <result>"
    
}`,
    solutionCode: `fn gcd(mut a: u32, mut b: u32) -> u32 {
    while b != 0 {
        let remainder = a % b;
        a = b;
        b = remainder;
    }
    a
}

fn main() {
    let a = 12;
    let b = 18;
    let result = (a / gcd(a, b)) * b;

    println!("LCM = {}", result);
}`,
    expectedOutput: 'LCM = 36',
    explanation: 'The relation LCM(a, b) = (a * b) / GCD(a, b) can be computed cleanly as (a / GCD(a, b)) * b to prevent overflow.',
  },
  {
    id: 'rust_code_10',
    number: 10,
    category: 'Conditionals & Loops',
    level: 'Beginner',
    title: 'Count the Digits of a Number',
    description: 'Count how many digits an integer contains.',
    hint: 'Repeatedly divide the number by 10. Handle zero separately.',
    starterCode: `fn main() {
    let mut number = 12345_i64;

    // Count the number of digits and print "Digit count = <count>"
    
}`,
    solutionCode: `fn main() {
    let mut number = 12345_i64;
    let mut count = 0;

    if number == 0 {
        count = 1;
    } else {
        while number != 0 {
            number /= 10;
            count += 1;
        }
    }

    println!("Digit count = {}", count);
}`,
    expectedOutput: 'Digit count = 5',
    explanation: 'Rust supports type suffixes such as `12345_i64` for clarity. Division by 10 counts each place value.',
  },

  // =========================================================================
  // LEVEL 2: INTERMEDIATE QUESTIONS (11–20)
  // =========================================================================
  {
    id: 'rust_code_11',
    number: 11,
    category: 'Vectors & Iterators',
    level: 'Intermediate',
    title: 'Find the Minimum and Maximum in a Vector',
    description: 'Find the smallest and largest elements in a vector.',
    hint: 'Use .iter().min() and .iter().max().',
    starterCode: `fn main() {
    let numbers = vec![32, 7, 89, 14, 50];

    // Find min and max using iterator methods and print them
    
}`,
    solutionCode: `fn main() {
    let numbers = vec![32, 7, 89, 14, 50];

    println!("Minimum: {:?}", numbers.iter().min());
    println!("Maximum: {:?}", numbers.iter().max());
}`,
    expectedOutput: 'Minimum: Some(7)\nMaximum: Some(89)',
    explanation: '.iter().min() and .iter().max() return Option<&T> to handle empty collections safely without panicking.',
  },
  {
    id: 'rust_code_12',
    number: 12,
    category: 'Vector Manipulation',
    level: 'Intermediate',
    title: 'Rotate a Vector to the Left',
    description: 'Rotate [1, 2, 3, 4, 5] left by two positions to get [3, 4, 5, 1, 2].',
    hint: 'Use rotate_left().',
    starterCode: `fn main() {
    let mut numbers = vec![1, 2, 3, 4, 5];

    // Rotate vector left by 2 positions and print with {:?}
    
}`,
    solutionCode: `fn main() {
    let mut numbers = vec![1, 2, 3, 4, 5];
    numbers.rotate_left(2);

    println!("{:?}", numbers);
}`,
    expectedOutput: '[3, 4, 5, 1, 2]',
    explanation: '`rotate_left(k)` rotates the slice in-place such that the first `k` elements move to the end.',
  },
  {
    id: 'rust_code_13',
    number: 13,
    category: 'Collections & HashSets',
    level: 'Intermediate',
    title: 'Find Common Elements',
    description: 'Find the unique elements present in both vectors.',
    hint: 'Use a HashSet for membership checks.',
    starterCode: `use std::collections::HashSet;

fn main() {
    let a = vec![1, 2, 3, 4];
    let b = vec![3, 4, 5, 6];

    // Collect b into HashSet, filter a for common elements, and print
    
}`,
    solutionCode: `use std::collections::HashSet;

fn main() {
    let a = vec![1, 2, 3, 4];
    let b = vec![3, 4, 5, 6];
    let set: HashSet<_> = b.into_iter().collect();

    let common: Vec<_> = a.into_iter()
        .filter(|n| set.contains(n))
        .collect();

    println!("{:?}", common);
}`,
    expectedOutput: '[3, 4]',
    explanation: 'HashSet provides O(1) membership lookups. .filter() retains elements matching the predicate.',
  },
  {
    id: 'rust_code_14',
    number: 14,
    category: 'Math & Vector Sums',
    level: 'Intermediate',
    title: 'Find the Missing Number',
    description: 'A vector contains distinct numbers from 1 to n, with one missing. Find the missing number.',
    hint: 'Subtract the vector\'s sum from the expected sum.',
    starterCode: `fn main() {
    let numbers = vec![1, 2, 4, 5];
    let n = 5;

    // Calculate expected sum (n * (n + 1) / 2) - actual sum
    
}`,
    solutionCode: `fn main() {
    let numbers = vec![1, 2, 4, 5];
    let n = 5;

    let expected = n * (n + 1) / 2;
    let actual: usize = numbers.iter().sum();

    println!("Missing number = {}", expected - actual);
}`,
    expectedOutput: 'Missing number = 3',
    explanation: 'Gauss\' formula n*(n+1)/2 gives the total sum of 1 through n in O(1) time.',
  },
  {
    id: 'rust_code_15',
    number: 15,
    category: 'Strings & ASCII Byte Arrays',
    level: 'Intermediate',
    title: 'Check Whether a String Is a Pangram',
    description: 'Check whether a sentence contains every letter of the English alphabet.',
    hint: 'Use a Boolean array with 26 positions.',
    starterCode: `fn main() {
    let text = "The quick brown fox jumps over the lazy dog";

    // Track seen letters in a 26-element array and print result
    
}`,
    solutionCode: `fn main() {
    let text = "The quick brown fox jumps over the lazy dog";
    let mut found = [false; 26];

    for ch in text.to_ascii_lowercase().bytes() {
        if ch.is_ascii_lowercase() {
            found[(ch - b'a') as usize] = true;
        }
    }

    println!("Pangram: {}", found.iter().all(|&x| x));
}`,
    expectedOutput: 'Pangram: true',
    explanation: '`text.to_ascii_lowercase().bytes()` processes ASCII characters without UTF-8 decode overhead.',
  },
  {
    id: 'rust_code_16',
    number: 16,
    category: 'HashMaps & Character Frequencies',
    level: 'Intermediate',
    title: 'Find the First Non-Repeating Character',
    description: 'Find the first character that appears only once in a string.',
    hint: 'Count characters with a HashMap, then inspect the original string in order.',
    starterCode: `use std::collections::HashMap;

fn main() {
    let text = "swiss";

    // Build frequency map and find first character with count == 1
    
}`,
    solutionCode: `use std::collections::HashMap;

fn main() {
    let text = "swiss";
    let mut counts = HashMap::new();

    for ch in text.chars() {
        *counts.entry(ch).or_insert(0) += 1;
    }

    let result = text.chars()
        .find(|ch| counts[ch] == 1);

    println!("First unique character: {:?}", result);
}`,
    expectedOutput: "First unique character: Some('w')",
    explanation: '`entry().or_insert(0)` provides idiomatic and safe frequency counting in Rust.',
  },
  {
    id: 'rust_code_17',
    number: 17,
    category: 'Data Structures & Stacks',
    level: 'Intermediate',
    title: 'Validate Balanced Parentheses',
    description: 'Check whether brackets in a string are correctly matched, such as ({[]}).',
    hint: 'Push opening brackets onto a stack and pop when a closing bracket appears.',
    starterCode: `fn main() {
    let text = "({[]})";

    // Use a Vec as a stack to validate balanced brackets
    
}`,
    solutionCode: `fn main() {
    let text = "({[]})";
    let mut stack = Vec::new();
    let mut valid = true;

    for ch in text.chars() {
        match ch {
            '(' | '[' | '{' => stack.push(ch),
            ')' | ']' | '}' => {
                let expected = match ch {
                    ')' => '(',
                    ']' => '[',
                    _ => '{',
                };

                if stack.pop() != Some(expected) {
                    valid = false;
                    break;
                }
            }
            _ => {}
        }
    }

    println!("Balanced: {}", valid && stack.is_empty());
}`,
    expectedOutput: 'Balanced: true',
    explanation: 'Using `Vec` as a LIFO stack allows matching bracket pairs in linear O(n) time.',
  },
  {
    id: 'rust_code_18',
    number: 18,
    category: 'Binary Search & Slices',
    level: 'Intermediate',
    title: 'Implement Binary Search',
    description: 'Search for a target number in a sorted vector and return its index.',
    hint: 'Compare the target with the middle element.',
    starterCode: `fn binary_search(numbers: &[i32], target: i32) -> Option<usize> {
    // Implement binary search algorithm
    
}

fn main() {
    let numbers = [2, 5, 8, 12, 16, 23];
    println!("{:?}", binary_search(&numbers, 12));
}`,
    solutionCode: `fn binary_search(numbers: &[i32], target: i32) -> Option<usize> {
    let mut left = 0;
    let mut right = numbers.len();

    while left < right {
        let mid = left + (right - left) / 2;

        if numbers[mid] == target {
            return Some(mid);
        } else if numbers[mid] < target {
            left = mid + 1;
        } else {
            right = mid;
        }
    }

    None
}

fn main() {
    let numbers = [2, 5, 8, 12, 16, 23];
    println!("{:?}", binary_search(&numbers, 12));
}`,
    expectedOutput: 'Some(3)',
    explanation: 'Binary search halves the search space at each iteration, achieving O(log n) time complexity.',
  },
  {
    id: 'rust_code_19',
    number: 19,
    category: 'Queues & VecDeque',
    level: 'Intermediate',
    title: 'Implement a Queue',
    description: 'Create a queue that supports adding elements and removing the oldest element.',
    hint: 'Use VecDeque.',
    starterCode: `use std::collections::VecDeque;

fn main() {
    // Create a queue with push_back and pop_front
    
}`,
    solutionCode: `use std::collections::VecDeque;

fn main() {
    let mut queue = VecDeque::new();

    queue.push_back(10);
    queue.push_back(20);
    queue.push_back(30);

    println!("Removed: {:?}", queue.pop_front());
    println!("Queue: {:?}", queue);
}`,
    expectedOutput: 'Removed: Some(10)\nQueue: [20, 30]',
    explanation: '`VecDeque` is a double-ended ring buffer queue that provides O(1) push and pop on both ends.',
  },
  {
    id: 'rust_code_20',
    number: 20,
    category: 'HashMaps & Grouping',
    level: 'Intermediate',
    title: 'Group Words by Their Length',
    description: 'Group words according to their character count.',
    hint: 'Use a HashMap<usize, Vec<&str>>.',
    starterCode: `use std::collections::HashMap;

fn main() {
    let words = ["cat", "apple", "dog", "banana", "book"];

    // Group words by word.len() in a HashMap and print
    
}`,
    solutionCode: `use std::collections::HashMap;

fn main() {
    let words = ["cat", "apple", "dog", "banana", "book"];
    let mut groups: HashMap<usize, Vec<&str>> = HashMap::new();

    for word in words {
        groups.entry(word.len()).or_default().push(word);
    }

    println!("{:?}", groups);
}`,
    expectedOutput: '{3: ["cat", "dog"], 4: ["book"], 5: ["apple"], 6: ["banana"]}',
    explanation: '`groups.entry(key).or_default()` cleanly initializes an empty `Vec` if the key does not yet exist.',
  },

  // =========================================================================
  // LEVEL 3: ADVANCED QUESTIONS (21–30)
  // =========================================================================
  {
    id: 'rust_code_21',
    number: 21,
    category: 'Traits & Custom Iterators',
    level: 'Advanced',
    title: 'Implement a Custom Iterator',
    description: 'Create an iterator that produces numbers from zero up to a specified limit.',
    hint: 'Implement the Iterator trait and its next() method.',
    starterCode: `struct Counter {
    current: u32,
    limit: u32,
}

// Implement Iterator for Counter

fn main() {
    for number in Counter { current: 0, limit: 5 } {
        print!("{} ", number);
    }
}`,
    solutionCode: `struct Counter {
    current: u32,
    limit: u32,
}

impl Iterator for Counter {
    type Item = u32;

    fn next(&mut self) -> Option<Self::Item> {
        if self.current < self.limit {
            let value = self.current;
            self.current += 1;
            Some(value)
        } else {
            None
        }
    }
}

fn main() {
    for number in (Counter { current: 0, limit: 5 }) {
        print!("{} ", number);
    }
}`,
    expectedOutput: '0 1 2 3 4 ',
    explanation: 'Implementing Rust\'s `Iterator` trait requires defining the associated `Item` type and the `next(&mut self)` method.',
  },
  {
    id: 'rust_code_22',
    number: 22,
    category: 'Generics & Structs',
    level: 'Advanced',
    title: 'Create a Generic Pair Struct',
    description: 'Create a reusable structure that stores two values of potentially different types.',
    hint: 'Define two generic parameters, T and U.',
    starterCode: `// Define generic struct Pair<T, U>

fn main() {
    // Instantiate Pair and print "{}: {}", pair.first, pair.second
    
}`,
    solutionCode: `struct Pair<T, U> {
    first: T,
    second: U,
}

fn main() {
    let pair = Pair {
        first: String::from("Score"),
        second: 95,
    };

    println!("{}: {}", pair.first, pair.second);
}`,
    expectedOutput: 'Score: 95',
    explanation: 'Generics `Pair<T, U>` allow zero-cost abstractions with monomorphization at compile time.',
  },
  {
    id: 'rust_code_23',
    number: 23,
    category: 'Enums & Pattern Matching',
    level: 'Advanced',
    title: 'Use an Enum for Payment Methods',
    description: 'Represent payment types such as cash, card, and UPI using an enum.',
    hint: 'Use match to handle each variant.',
    starterCode: `enum Payment {
    Cash,
    Card(String),
    Upi(String),
}

fn describe(payment: Payment) {
    // Match each variant and print description
    
}

fn main() {
    describe(Payment::Upi(String::from("student@upi")));
}`,
    solutionCode: `enum Payment {
    Cash,
    Card(String),
    Upi(String),
}

fn describe(payment: Payment) {
    match payment {
        Payment::Cash => println!("Cash payment"),
        Payment::Card(last_four) => {
            println!("Card ending in {}", last_four);
        }
        Payment::Upi(id) => println!("UPI payment: {}", id),
    }
}

fn main() {
    describe(Payment::Upi(String::from("student@upi")));
}`,
    expectedOutput: 'UPI payment: student@upi',
    explanation: 'Rust enums can hold data within variants, and pattern matching with `match` enforces exhaustive checking.',
  },
  {
    id: 'rust_code_24',
    number: 24,
    category: 'Structs & Vector Search',
    level: 'Advanced',
    title: 'Build a Library Book Manager',
    description: 'Store books, add new books, and search for a book by title.',
    hint: 'Create a Book struct and use a vector.',
    starterCode: `struct Book {
    title: String,
    author: String,
}

fn main() {
    // Manage books vector and find book by title
    
}`,
    solutionCode: `struct Book {
    title: String,
    author: String,
}

fn main() {
    let mut books = vec![
        Book {
            title: String::from("Rust Basics"),
            author: String::from("Anu"),
        }
    ];

    books.push(Book {
        title: String::from("Learning Rust"),
        author: String::from("Ravi"),
    });

    let search = "Learning Rust";

    match books.iter().find(|book| book.title == search) {
        Some(book) => println!("Found: {} by {}", book.title, book.author),
        None => println!("Book not found"),
    }
}`,
    expectedOutput: 'Found: Learning Rust by Ravi',
    explanation: '`books.iter().find(...)` searches linearly and yields an `Option<&Book>` reference without taking ownership.',
  },
  {
    id: 'rust_code_25',
    number: 25,
    category: 'Error Handling & Custom Errors',
    level: 'Advanced',
    title: 'Implement a Custom Error Type',
    description: 'Create a function that validates an age and returns a custom error if the age is invalid.',
    hint: 'Define an enum and implement std::fmt::Display.',
    starterCode: `use std::fmt;

#[derive(Debug)]
enum AgeError {
    TooYoung,
    InvalidAge,
}

// Implement fmt::Display for AgeError and validate_age function

fn main() {
    match validate_age(16) {
        Ok(()) => println!("Eligible"),
        Err(error) => println!("{}", error),
    }
}`,
    solutionCode: `use std::fmt;

#[derive(Debug)]
enum AgeError {
    TooYoung,
    InvalidAge,
}

impl fmt::Display for AgeError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            AgeError::TooYoung => write!(f, "Age must be at least 18"),
            AgeError::InvalidAge => write!(f, "Age cannot be negative"),
        }
    }
}

fn validate_age(age: i32) -> Result<(), AgeError> {
    if age < 0 {
        Err(AgeError::InvalidAge)
    } else if age < 18 {
        Err(AgeError::TooYoung)
    } else {
        Ok(())
    }
}

fn main() {
    match validate_age(16) {
        Ok(()) => println!("Eligible"),
        Err(error) => println!("{}", error),
    }
}`,
    expectedOutput: 'Age must be at least 18',
    explanation: 'Implementing `fmt::Display` allows custom error types to be printed cleanly using the `{}` format specifier.',
  },
  {
    id: 'rust_code_26',
    number: 26,
    category: 'Concurrency & Arc/Mutex',
    level: 'Advanced',
    title: 'Implement a Thread-Safe Counter',
    description: 'Let several threads update the same counter safely.',
    hint: 'Use Arc<Mutex<i32>>.',
    starterCode: `use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    // Create Arc<Mutex<0>> counter, spawn 10 threads, join, and print final counter
    
}`,
    solutionCode: `use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let counter = Arc::new(Mutex::new(0));
    let mut handles = vec![];

    for _ in 0..10 {
        let shared = Arc::clone(&counter);

        handles.push(thread::spawn(move || {
            *shared.lock().unwrap() += 1;
        }));
    }

    for handle in handles {
        handle.join().unwrap();
    }

    println!("Final counter: {}", *counter.lock().unwrap());
}`,
    expectedOutput: 'Final counter: 10',
    explanation: '`Arc` (Atomically Reference Counted) shares ownership across threads, while `Mutex` guarantees mutual exclusion.',
  },
  {
    id: 'rust_code_27',
    number: 27,
    category: 'Parallel Processing & Threads',
    level: 'Advanced',
    title: 'Process Numbers in Parallel',
    description: 'Split a collection into chunks, calculate each chunk\'s sum in a separate thread, and combine the results.',
    hint: 'Use thread::spawn() and join each thread.',
    starterCode: `use std::thread;

fn main() {
    let numbers: Vec<i32> = (1..=100).collect();

    // Chunk numbers into sizes of 25, compute sum per thread, and aggregate
    
}`,
    solutionCode: `use std::thread;

fn main() {
    let numbers: Vec<i32> = (1..=100).collect();

    let handles: Vec<_> = numbers
        .chunks(25)
        .map(|chunk| {
            let data = chunk.to_vec();
            thread::spawn(move || data.iter().sum::<i32>())
        })
        .collect();

    let total: i32 = handles
        .into_iter()
        .map(|handle| handle.join().unwrap())
        .sum();

    println!("Total sum: {}", total);
}`,
    expectedOutput: 'Total sum: 5050',
    explanation: 'Splitting work across worker threads and joining results demonstrates divide-and-conquer parallel computing in Rust.',
  },
  {
    id: 'rust_code_28',
    number: 28,
    category: 'Serialization & Serde JSON',
    level: 'Advanced',
    title: 'Serialize a Struct to JSON',
    description: 'Convert a Rust struct into JSON and print the result.\nAdd dependencies to Cargo.toml:\nserde = { version = "1", features = ["derive"] }\nserde_json = "1"',
    hint: 'Use the serde and serde_json crates with #[derive(Serialize)].',
    starterCode: `use serde::Serialize;

#[derive(Serialize)]
struct Student {
    name: String,
    marks: u32,
}

fn main() {
    // Instantiate Student and serialize to JSON with serde_json::to_string
    
}`,
    solutionCode: `use serde::Serialize;

#[derive(Serialize)]
struct Student {
    name: String,
    marks: u32,
}

fn main() {
    let student = Student {
        name: String::from("Kavya"),
        marks: 92,
    };

    let json = serde_json::to_string(&student).unwrap();
    println!("{}", json);
}`,
    expectedOutput: '{"name":"Kavya","marks":92}',
    explanation: 'Serde uses procedural macros to generate zero-cost serialization code without runtime reflection.',
  },
  {
    id: 'rust_code_29',
    number: 29,
    category: 'Async Rust & Axum HTTP Server',
    level: 'Advanced',
    title: 'Build a Simple HTTP Server',
    description: 'Create a server that responds with a welcome message when a browser visits the root URL.\nAdd dependencies to Cargo.toml:\naxum = "0.8"\ntokio = { version = "1", features = ["full"] }',
    hint: 'Use the axum web framework and Tokio.',
    starterCode: `use axum::{routing::get, Router};

async fn home() -> &'static str {
    "Welcome to my Rust server!"
}

#[tokio::main]
async fn main() {
    // Setup Axum router and bind TcpListener on 127.0.0.1:3000
    
}`,
    solutionCode: `use axum::{routing::get, Router};

async fn home() -> &'static str {
    "Welcome to my Rust server!"
}

#[tokio::main]
async fn main() {
    let app = Router::new().route("/", get(home));
    let listener = tokio::net::TcpListener::bind("127.0.0.1:3000")
        .await
        .unwrap();

    println!("Server running at http://127.0.0.1:3000");

    axum::serve(listener, app).await.unwrap();
}`,
    expectedOutput: 'Server running at http://127.0.0.1:3000',
    explanation: 'Axum is a ergonomic, modular web framework built on top of Tokio and Tower for high-throughput network services.',
  },
  {
    id: 'rust_code_30',
    number: 30,
    category: 'Structs & Financial Aggregations',
    level: 'Advanced',
    title: 'Build a Mini Expense Tracker',
    description: 'Store expense names and amounts, then calculate the total expense.',
    hint: 'Use a struct and iterator methods.',
    starterCode: `struct Expense {
    name: String,
    amount: f64,
}

fn main() {
    // Create expenses vector, print each, and compute total
    
}`,
    solutionCode: `struct Expense {
    name: String,
    amount: f64,
}

fn main() {
    let expenses = vec![
        Expense { name: String::from("Food"), amount: 250.0 },
        Expense { name: String::from("Travel"), amount: 100.0 },
        Expense { name: String::from("Books"), amount: 350.0 },
    ];

    for expense in &expenses {
        println!("{}: ₹{:.2}", expense.name, expense.amount);
    }

    let total: f64 = expenses.iter().map(|e| e.amount).sum();
    println!("Total expenses: ₹{:.2}", total);
}`,
    expectedOutput: 'Food: ₹250.00\nTravel: ₹100.00\nBooks: ₹350.00\nTotal expenses: ₹700.00',
    explanation: '`.iter().map(|e| e.amount).sum()` provides a functional and declarative way to accumulate numeric totals.',
  },
];
