// Java Coding Practice Questions (Hands-on Challenges with Hints & Solutions)

export interface JavaCodingQuestion {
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

export const JAVA_CODING_PRACTICE_QUESTIONS: JavaCodingQuestion[] = [
  {
    id: 'java_code_1',
    number: 1,
    category: 'Java Basics',
    level: 'Beginner',
    title: 'Print Hello World',
    description: 'Write a Java program that displays Hello, World! on the screen.',
    hint: 'Use the main() method and System.out.println().',
    starterCode: `public class Main {
    public static void main(String[] args) {
        // Write your code here
        
    }
}`,
    solutionCode: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}`,
    expectedOutput: 'Hello, World!',
    explanation: 'System.out.println() prints the string argument to the console along with a newline.',
  },
  {
    id: 'java_code_2',
    number: 2,
    category: 'Scanner & Input',
    level: 'Beginner',
    title: 'Read Student Details',
    description: 'Ask the user to enter their name, age, and CGPA. Display all three values.',
    hint: 'Use Scanner to read input. Use nextLine() for the name, nextInt() for age, and nextDouble() for CGPA.',
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read name, age, and CGPA
        
        sc.close();
    }
}`,
    solutionCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Enter your name: ");
        String name = sc.nextLine();

        System.out.print("Enter your age: ");
        int age = sc.nextInt();

        System.out.print("Enter your CGPA: ");
        double cgpa = sc.nextDouble();

        System.out.println("Name: " + name);
        System.out.println("Age: " + age);
        System.out.println("CGPA: " + cgpa);

        sc.close();
    }
}`,
    expectedOutput: `Enter your name: Kavya
Enter your age: 20
Enter your CGPA: 8.7
Name: Kavya
Age: 20
CGPA: 8.7`,
    explanation: 'Scanner from java.util reads primitive types and strings from standard input System.in.',
  },
  {
    id: 'java_code_3',
    number: 3,
    category: 'Variables & Arithmetic',
    level: 'Beginner',
    title: 'Add Two Numbers',
    description: 'Read two integers and display their sum.',
    hint: 'Store the inputs in two int variables and add them using +.',
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read two integers and print their sum
        
        sc.close();
    }
}`,
    solutionCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Enter two numbers: ");
        int a = sc.nextInt();
        int b = sc.nextInt();

        int sum = a + b;

        System.out.println("Sum = " + sum);
        sc.close();
    }
}`,
    expectedOutput: 'Sum = 20',
    explanation: 'The + operator computes the arithmetic sum of variables a and b.',
  },
  {
    id: 'java_code_4',
    number: 4,
    category: 'Conditionals (if-else)',
    level: 'Beginner',
    title: 'Check Even or Odd',
    description: 'Read an integer and determine whether it is even or odd.',
    hint: 'Use the modulus operator %. An even number has a remainder of zero when divided by 2.',
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int num = sc.nextInt();
        // Check if num is even or odd
        
        sc.close();
    }
}`,
    solutionCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Enter a number: ");
        int num = sc.nextInt();

        if (num % 2 == 0) {
            System.out.println(num + " is Even");
        } else {
            System.out.println(num + " is Odd");
        }

        sc.close();
    }
}`,
    expectedOutput: '24 is Even',
    explanation: 'Any number where num % 2 equals 0 is divisible by 2 and therefore even.',
  },
  {
    id: 'java_code_5',
    number: 5,
    category: 'Conditionals (if-else)',
    level: 'Beginner',
    title: 'Find Largest of Two Numbers',
    description: 'Read two integers from the user and display the larger number.',
    hint: 'Use an if-else statement to compare the two numbers.',
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt();
        int b = sc.nextInt();
        // Compare and print largest
        
        sc.close();
    }
}`,
    solutionCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int a = sc.nextInt();
        int b = sc.nextInt();

        if (a > b) {
            System.out.println("Largest = " + a);
        } else {
            System.out.println("Largest = " + b);
        }

        sc.close();
    }
}`,
    expectedOutput: 'Largest = 45',
    explanation: 'Comparison operator > checks if a is greater than b.',
  },
  {
    id: 'java_code_6',
    number: 6,
    category: 'Conditionals (if-else)',
    level: 'Beginner',
    title: 'Find Largest of Three Numbers',
    description: 'Read three numbers and find the largest among them using nested if or logical AND.',
    hint: 'Check if a >= b and a >= c, else check b >= c, else c.',
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Find largest of 3 numbers
        
        sc.close();
    }
}`,
    solutionCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int a = sc.nextInt();
        int b = sc.nextInt();
        int c = sc.nextInt();

        if (a >= b && a >= c) {
            System.out.println("Largest = " + a);
        } else if (b >= c) {
            System.out.println("Largest = " + b);
        } else {
            System.out.println("Largest = " + c);
        }

        sc.close();
    }
}`,
    expectedOutput: 'Largest = 85',
    explanation: 'Logical operator && ensures both conditions evaluate to true for the branch to execute.',
  },
  {
    id: 'java_code_7',
    number: 7,
    category: 'Conditionals (if-else)',
    level: 'Beginner',
    title: 'Check Leap Year',
    description: 'Determine whether a given year is a leap year.',
    hint: 'A year is a leap year if divisible by 4 and not 100, or if divisible by 400.',
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int year = sc.nextInt();
        // Check leap year
        
        sc.close();
    }
}`,
    solutionCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Enter a year: ");
        int year = sc.nextInt();

        if ((year % 4 == 0 && year % 100 != 0) || (year % 400 == 0)) {
            System.out.println(year + " is a Leap Year");
        } else {
            System.out.println(year + " is not a Leap Year");
        }

        sc.close();
    }
}`,
    expectedOutput: '2024 is a Leap Year',
    explanation: 'The Gregorian leap year formula requires (year % 4 == 0 && year % 100 != 0) || (year % 400 == 0).',
  },
  {
    id: 'java_code_8',
    number: 8,
    category: 'Conditionals (if-else)',
    level: 'Beginner',
    title: 'Check Positive, Negative, or Zero',
    description: 'Determine whether an entered integer is positive, negative, or zero.',
    hint: 'Use if (num > 0) ... else if (num < 0) ... else ...',
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int num = sc.nextInt();
        // Check positive, negative, or zero
        
        sc.close();
    }
}`,
    solutionCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int num = sc.nextInt();

        if (num > 0) {
            System.out.println("Positive");
        } else if (num < 0) {
            System.out.println("Negative");
        } else {
            System.out.println("Zero");
        }

        sc.close();
    }
}`,
    expectedOutput: 'Positive',
    explanation: 'Numbers greater than 0 are positive, less than 0 are negative, and equal to 0 are zero.',
  },
  {
    id: 'java_code_9',
    number: 9,
    category: 'Variables & Swapping',
    level: 'Beginner',
    title: 'Swap Two Numbers Using a Third Variable',
    description: 'Swap the values of two variables using a temporary variable temp.',
    hint: 'Store a in temp, assign b to a, then assign temp to b.',
    starterCode: `public class Main {
    public static void main(String[] args) {
        int a = 10, b = 20;
        // Swap using a temporary variable
        
        System.out.println("a = " + a + ", b = " + b);
    }
}`,
    solutionCode: `public class Main {
    public static void main(String[] args) {
        int a = 10, b = 20;

        int temp = a;
        a = b;
        b = temp;

        System.out.println("a = " + a + ", b = " + b);
    }
}`,
    expectedOutput: 'a = 20, b = 10',
    explanation: 'A temp variable preserves the initial value of a while b is assigned to a.',
  },
  {
    id: 'java_code_10',
    number: 10,
    category: 'Variables & Swapping',
    level: 'Beginner',
    title: 'Swap Two Numbers Without a Third Variable',
    description: 'Swap the values of two variables without creating a third variable.',
    hint: 'Use addition and subtraction: a = a + b; b = a - b; a = a - b;',
    starterCode: `public class Main {
    public static void main(String[] args) {
        int a = 15, b = 25;
        // Swap without a temporary variable
        
        System.out.println("a = " + a + ", b = " + b);
    }
}`,
    solutionCode: `public class Main {
    public static void main(String[] args) {
        int a = 15, b = 25;

        a = a + b; // 40
        b = a - b; // 15
        a = a - b; // 25

        System.out.println("a = " + a + ", b = " + b);
    }
}`,
    expectedOutput: 'a = 25, b = 15',
    explanation: 'Arithmetic operators allow swapping values in-place without auxiliary memory.',
  },
  {
    id: 'java_code_11',
    number: 11,
    category: 'Control Flow (switch-case)',
    level: 'Beginner',
    title: 'Simple Calculator Using switch-case',
    description: 'Perform addition, subtraction, multiplication, or division based on an operator character.',
    hint: 'Use switch(operator) with case \'+\', \'-\', \'*\', \'/\'.',
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read num1, operator, num2 and compute
        
        sc.close();
    }
}`,
    solutionCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int a = 20;
        char op = '+';
        int b = 10;

        int result = 0;
        switch (op) {
            case '+': result = a + b; break;
            case '-': result = a - b; break;
            case '*': result = a * b; break;
            case '/': result = a / b; break;
            default: System.out.println("Invalid Operator"); return;
        }

        System.out.println("Result = " + result);
        sc.close();
    }
}`,
    expectedOutput: 'Result = 30',
    explanation: 'The switch-case statement selects one of many code blocks to execute based on operator value.',
  },
  {
    id: 'java_code_12',
    number: 12,
    category: 'Conditionals (if-else)',
    level: 'Beginner',
    title: 'Check Vowel or Consonant',
    description: 'Check whether a character is a vowel (a, e, i, o, u) or consonant.',
    hint: 'Convert to lowercase and check if ch == \'a\' || ch == \'e\' || ...',
    starterCode: `public class Main {
    public static void main(String[] args) {
        char ch = 'E';
        // Check vowel or consonant
        
    }
}`,
    solutionCode: `public class Main {
    public static void main(String[] args) {
        char ch = 'E';
        char lower = Character.toLowerCase(ch);

        if (lower == 'a' || lower == 'e' || lower == 'i' || lower == 'o' || lower == 'u') {
            System.out.println(ch + " is a Vowel");
        } else {
            System.out.println(ch + " is a Consonant");
        }
    }
}`,
    expectedOutput: 'E is a Vowel',
    explanation: 'Vowels in English are A, E, I, O, U in both upper and lower case.',
  },
  {
    id: 'java_code_13',
    number: 13,
    category: 'Loops (for & while)',
    level: 'Beginner',
    title: 'Print Numbers from 1 to 10',
    description: 'Write a program to print numbers from 1 to 10 using a for loop.',
    hint: 'Initialize int i = 1, condition i <= 10, increment i++.',
    starterCode: `public class Main {
    public static void main(String[] args) {
        // Print 1 to 10
        
    }
}`,
    solutionCode: `public class Main {
    public static void main(String[] args) {
        for (int i = 1; i <= 10; i++) {
            System.out.print(i + " ");
        }
        System.out.println();
    }
}`,
    expectedOutput: '1 2 3 4 5 6 7 8 9 10',
    explanation: 'The for loop executes 10 iterations from i = 1 up to i = 10.',
  },
  {
    id: 'java_code_14',
    number: 14,
    category: 'Loops & Accumulation',
    level: 'Beginner',
    title: 'Sum of First N Natural Numbers',
    description: 'Calculate the sum of first N natural numbers using a loop.',
    hint: 'Initialize sum = 0 and add each number from 1 to N in a loop.',
    starterCode: `public class Main {
    public static void main(String[] args) {
        int n = 10;
        // Calculate sum 1 + 2 + ... + n
        
    }
}`,
    solutionCode: `public class Main {
    public static void main(String[] args) {
        int n = 10;
        int sum = 0;

        for (int i = 1; i <= n; i++) {
            sum += i;
        }

        System.out.println("Sum = " + sum);
    }
}`,
    expectedOutput: 'Sum = 55',
    explanation: 'Sum of numbers from 1 to 10 is 10*(11)/2 = 55.',
  },
  {
    id: 'java_code_15',
    number: 15,
    category: 'Loops (for)',
    level: 'Beginner',
    title: 'Multiplication Table of a Number',
    description: 'Display the multiplication table for an entered number from 1 to 10.',
    hint: 'Use a loop from i = 1 to 10 and print n + " x " + i + " = " + (n * i).',
    starterCode: `public class Main {
    public static void main(String[] args) {
        int num = 5;
        // Print multiplication table
        
    }
}`,
    solutionCode: `public class Main {
    public static void main(String[] args) {
        int num = 5;

        for (int i = 1; i <= 10; i++) {
            System.out.println(num + " x " + i + " = " + (num * i));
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
    explanation: 'Multiplies num by iteration counter i from 1 to 10.',
  },
  {
    id: 'java_code_16',
    number: 16,
    category: 'Loops & Accumulation',
    level: 'Beginner',
    title: 'Factorial of a Number',
    description: 'Calculate the factorial of an integer N (N! = 1 * 2 * ... * N).',
    hint: 'Initialize long fact = 1; multiply fact *= i for i from 1 to N.',
    starterCode: `public class Main {
    public static void main(String[] args) {
        int n = 5;
        // Calculate factorial
        
    }
}`,
    solutionCode: `public class Main {
    public static void main(String[] args) {
        int n = 5;
        long fact = 1;

        for (int i = 1; i <= n; i++) {
            fact *= i;
        }

        System.out.println("Factorial of " + n + " = " + fact);
    }
}`,
    expectedOutput: 'Factorial of 5 = 120',
    explanation: '5! = 5 * 4 * 3 * 2 * 1 = 120.',
  },
  {
    id: 'java_code_17',
    number: 17,
    category: 'Loops & Number Theory',
    level: 'Beginner',
    title: 'Reverse a Number',
    description: 'Reverse the digits of an integer (e.g. 1234 becomes 4321).',
    hint: 'Extract last digit with num % 10, build reversed = reversed * 10 + digit, num /= 10.',
    starterCode: `public class Main {
    public static void main(String[] args) {
        int num = 1234;
        // Reverse digits
        
    }
}`,
    solutionCode: `public class Main {
    public static void main(String[] args) {
        int num = 1234;
        int reversed = 0;

        while (num != 0) {
            int digit = num % 10;
            reversed = reversed * 10 + digit;
            num /= 10;
        }

        System.out.println("Reversed = " + reversed);
    }
}`,
    expectedOutput: 'Reversed = 4321',
    explanation: 'Extracts digits from right to left using % 10 and shifts existing digits left using * 10.',
  },
  {
    id: 'java_code_18',
    number: 18,
    category: 'Loops & Number Theory',
    level: 'Beginner',
    title: 'Check Palindrome Number',
    description: 'Check whether a number reads the same forwards and backwards.',
    hint: 'Reverse the number and check if original == reversed.',
    starterCode: `public class Main {
    public static void main(String[] args) {
        int num = 1221;
        // Check palindrome
        
    }
}`,
    solutionCode: `public class Main {
    public static void main(String[] args) {
        int num = 1221;
        int original = num;
        int reversed = 0;

        while (num > 0) {
            reversed = reversed * 10 + (num % 10);
            num /= 10;
        }

        if (original == reversed) {
            System.out.println(original + " is a Palindrome");
        } else {
            System.out.println(original + " is not a Palindrome");
        }
    }
}`,
    expectedOutput: '1221 is a Palindrome',
    explanation: 'A palindrome number equals its reversed value (1221 == 1221).',
  },
  {
    id: 'java_code_19',
    number: 19,
    category: 'Loops & Number Theory',
    level: 'Intermediate',
    title: 'Check Armstrong Number',
    description: 'Check if a 3-digit number equals the sum of cubes of its digits (e.g., 153 = 1^3 + 5^3 + 3^3).',
    hint: 'Extract each digit, cube it, and add to sum. Check if sum == original.',
    starterCode: `public class Main {
    public static void main(String[] args) {
        int num = 153;
        // Check Armstrong
        
    }
}`,
    solutionCode: `public class Main {
    public static void main(String[] args) {
        int num = 153;
        int original = num;
        int sum = 0;

        while (num > 0) {
            int digit = num % 10;
            sum += digit * digit * digit;
            num /= 10;
        }

        if (sum == original) {
            System.out.println(original + " is an Armstrong Number");
        } else {
            System.out.println(original + " is not an Armstrong Number");
        }
    }
}`,
    expectedOutput: '153 is an Armstrong Number',
    explanation: '1^3 + 5^3 + 3^3 = 1 + 125 + 27 = 153.',
  },
  {
    id: 'java_code_20',
    number: 20,
    category: 'Loops & Number Theory',
    level: 'Beginner',
    title: 'Check Prime Number',
    description: 'Determine whether a given number is a prime number.',
    hint: 'A prime number is greater than 1 and has no divisors other than 1 and itself.',
    starterCode: `public class Main {
    public static void main(String[] args) {
        int num = 29;
        // Check prime
        
    }
}`,
    solutionCode: `public class Main {
    public static void main(String[] args) {
        int num = 29;
        boolean isPrime = true;

        if (num <= 1) {
            isPrime = false;
        } else {
            for (int i = 2; i * i <= num; i++) {
                if (num % i == 0) {
                    isPrime = false;
                    break;
                }
            }
        }

        if (isPrime) {
            System.out.println(num + " is Prime");
        } else {
            System.out.println(num + " is not Prime");
        }
    }
}`,
    expectedOutput: '29 is Prime',
    explanation: 'Check for factors up to sqrt(num). 29 has no divisors other than 1 and 29.',
  },
  {
    id: 'java_code_21',
    number: 21,
    category: 'Loops & Series',
    level: 'Beginner',
    title: 'Fibonacci Series up to N Terms',
    description: 'Print the first N terms of the Fibonacci sequence: 0, 1, 1, 2, 3, 5, 8, ...',
    hint: 'Initialize a = 0, b = 1; next term = a + b, then update a = b, b = next.',
    starterCode: `public class Main {
    public static void main(String[] args) {
        int n = 8;
        // Print first n Fibonacci numbers
        
    }
}`,
    solutionCode: `public class Main {
    public static void main(String[] args) {
        int n = 8;
        int a = 0, b = 1;

        System.out.print("Fibonacci Series: ");
        for (int i = 1; i <= n; i++) {
            System.out.print(a + " ");
            int next = a + b;
            a = b;
            b = next;
        }
        System.out.println();
    }
}`,
    expectedOutput: 'Fibonacci Series: 0 1 1 2 3 5 8 13',
    explanation: 'Each Fibonacci number is the sum of the preceding two terms.',
  },
  {
    id: 'java_code_22',
    number: 22,
    category: 'Loops & Number Theory',
    level: 'Beginner',
    title: 'Count Digits in an Integer',
    description: 'Count how many digits are in an entered integer.',
    hint: 'Divide the number by 10 in a loop and increment count until num == 0.',
    starterCode: `public class Main {
    public static void main(String[] args) {
        int num = 58249;
        // Count digits
        
    }
}`,
    solutionCode: `public class Main {
    public static void main(String[] args) {
        int num = 58249;
        int count = 0;
        int temp = Math.abs(num);

        if (temp == 0) {
            count = 1;
        } else {
            while (temp > 0) {
                count++;
                temp /= 10;
            }
        }

        System.out.println("Number of digits in " + num + " = " + count);
    }
}`,
    expectedOutput: 'Number of digits in 58249 = 5',
    explanation: 'Dividing by 10 removes the rightmost digit at each iteration.',
  },
  {
    id: 'java_code_23',
    number: 23,
    category: 'Loops & Number Theory',
    level: 'Intermediate',
    title: 'Find GCD / HCF of Two Numbers',
    description: 'Find the Greatest Common Divisor (GCD) using the Euclidean algorithm.',
    hint: 'While b != 0, temp = b; b = a % b; a = temp. Then a is the GCD.',
    starterCode: `public class Main {
    public static void main(String[] args) {
        int a = 48, b = 18;
        // Find GCD
        
    }
}`,
    solutionCode: `public class Main {
    public static void main(String[] args) {
        int a = 48, b = 18;
        int n1 = a, n2 = b;

        while (n2 != 0) {
            int temp = n2;
            n2 = n1 % n2;
            n1 = temp;
        }

        System.out.println("GCD of " + a + " and " + b + " = " + n1);
    }
}`,
    expectedOutput: 'GCD of 48 and 18 = 6',
    explanation: 'Euclidean algorithm repeatedly applies modulo until remainder is 0.',
  },
  {
    id: 'java_code_24',
    number: 24,
    category: 'Loops & Number Theory',
    level: 'Intermediate',
    title: 'Find LCM of Two Numbers',
    description: 'Find the Least Common Multiple (LCM) of two integers.',
    hint: 'Use the formula LCM(a, b) = (a * b) / GCD(a, b).',
    starterCode: `public class Main {
    public static void main(String[] args) {
        int a = 12, b = 18;
        // Find LCM
        
    }
}`,
    solutionCode: `public class Main {
    public static void main(String[] args) {
        int a = 12, b = 18;
        int n1 = a, n2 = b;

        while (n2 != 0) {
            int temp = n2;
            n2 = n1 % n2;
            n1 = temp;
        }
        int gcd = n1;
        int lcm = (a * b) / gcd;

        System.out.println("LCM of " + a + " and " + b + " = " + lcm);
    }
}`,
    expectedOutput: 'LCM of 12 and 18 = 36',
    explanation: 'LCM is the smallest positive integer divisible by both a and b. Formula: (a * b) / GCD(a, b).',
  },
  {
    id: 'java_code_25',
    number: 25,
    category: 'Loops & Accumulation',
    level: 'Beginner',
    title: 'Sum of Digits of a Number',
    description: 'Calculate the sum of all digits of an entered integer (e.g. 432 -> 4+3+2 = 9).',
    hint: 'In a loop: sum += num % 10; num /= 10.',
    starterCode: `public class Main {
    public static void main(String[] args) {
        int num = 432;
        // Sum digits
        
    }
}`,
    solutionCode: `public class Main {
    public static void main(String[] args) {
        int num = 432;
        int sum = 0;
        int temp = num;

        while (temp > 0) {
            sum += temp % 10;
            temp /= 10;
        }

        System.out.println("Sum of digits = " + sum);
    }
}`,
    expectedOutput: 'Sum of digits = 9',
    explanation: 'Extracts 2, then 3, then 4, yielding 2 + 3 + 4 = 9.',
  },
  {
    id: 'java_code_26',
    number: 26,
    category: 'Patterns & Nested Loops',
    level: 'Beginner',
    title: 'Print Right-Angled Triangle Star Pattern',
    description: 'Print a right-angled triangle pattern of stars with N rows.',
    hint: 'Outer loop runs from i = 1 to N; inner loop prints i stars.',
    starterCode: `public class Main {
    public static void main(String[] args) {
        int n = 4;
        // Print star triangle
        
    }
}`,
    solutionCode: `public class Main {
    public static void main(String[] args) {
        int n = 4;

        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= i; j++) {
                System.out.print("* ");
            }
            System.out.println();
        }
    }
}`,
    expectedOutput: `* 
* * 
* * * 
* * * * `,
    explanation: 'Row i prints i stars, followed by a newline.',
  },
  {
    id: 'java_code_27',
    number: 27,
    category: 'Patterns & Nested Loops',
    level: 'Beginner',
    title: 'Print Inverted Triangle Star Pattern',
    description: 'Print an inverted right-angled triangle pattern of stars with N rows.',
    hint: 'Outer loop runs from i = N down to 1; inner loop prints i stars.',
    starterCode: `public class Main {
    public static void main(String[] args) {
        int n = 4;
        // Print inverted triangle
        
    }
}`,
    solutionCode: `public class Main {
    public static void main(String[] args) {
        int n = 4;

        for (int i = n; i >= 1; i--) {
            for (int j = 1; j <= i; j++) {
                System.out.print("* ");
            }
            System.out.println();
        }
    }
}`,
    expectedOutput: `* * * * 
* * * 
* * 
* `,
    explanation: 'Each successive row decreases the number of printed stars from n down to 1.',
  },
  {
    id: 'java_code_28',
    number: 28,
    category: 'Patterns & Nested Loops',
    level: 'Intermediate',
    title: 'Print Pyramid Star Pattern',
    description: 'Print a symmetric centered pyramid star pattern with N rows.',
    hint: 'Print (N - i) spaces followed by (2 * i - 1) stars for row i.',
    starterCode: `public class Main {
    public static void main(String[] args) {
        int n = 4;
        // Print pyramid pattern
        
    }
}`,
    solutionCode: `public class Main {
    public static void main(String[] args) {
        int n = 4;

        for (int i = 1; i <= n; i++) {
            for (int space = 1; space <= n - i; space++) {
                System.out.print(" ");
            }
            for (int star = 1; star <= (2 * i - 1); star++) {
                System.out.print("*");
            }
            System.out.println();
        }
    }
}`,
    expectedOutput: `   *
  ***
 *****
*******`,
    explanation: 'Spaces center the stars, and (2*i - 1) produces an odd count of stars per row.',
  },
  {
    id: 'java_code_29',
    number: 29,
    category: 'Arrays',
    level: 'Beginner',
    title: 'Sum and Average of Elements in an Array',
    description: 'Compute the sum and floating-point average of integers stored in an array.',
    hint: 'Iterate through the array, add elements to sum, then divide by array.length.',
    starterCode: `public class Main {
    public static void main(String[] args) {
        int[] arr = {10, 20, 30, 40, 50};
        // Calculate sum and average
        
    }
}`,
    solutionCode: `public class Main {
    public static void main(String[] args) {
        int[] arr = {10, 20, 30, 40, 50};
        int sum = 0;

        for (int val : arr) {
            sum += val;
        }
        double avg = (double) sum / arr.length;

        System.out.println("Sum = " + sum);
        System.out.println("Average = " + avg);
    }
}`,
    expectedOutput: `Sum = 150
Average = 30.0`,
    explanation: 'Enhanced for-loop iterates through all array elements. Casting sum to double prevents integer truncation.',
  },
  {
    id: 'java_code_30',
    number: 30,
    category: 'Arrays',
    level: 'Beginner',
    title: 'Find Largest Element in an Array',
    description: 'Find the maximum value present in an integer array.',
    hint: 'Initialize max = arr[0] and update max if any element is greater.',
    starterCode: `public class Main {
    public static void main(String[] args) {
        int[] arr = {23, 89, 12, 94, 45};
        // Find largest
        
    }
}`,
    solutionCode: `public class Main {
    public static void main(String[] args) {
        int[] arr = {23, 89, 12, 94, 45};
        int max = arr[0];

        for (int i = 1; i < arr.length; i++) {
            if (arr[i] > max) {
                max = arr[i];
            }
        }

        System.out.println("Largest element = " + max);
    }
}`,
    expectedOutput: 'Largest element = 94',
    explanation: 'Linear scan compares each element with the running maximum.',
  },
  {
    id: 'java_code_31',
    number: 31,
    category: 'Arrays',
    level: 'Beginner',
    title: 'Find Smallest Element in an Array',
    description: 'Find the minimum value present in an integer array.',
    hint: 'Initialize min = arr[0] and update min if any element is smaller.',
    starterCode: `public class Main {
    public static void main(String[] args) {
        int[] arr = {23, 89, 12, 94, 45};
        // Find smallest
        
    }
}`,
    solutionCode: `public class Main {
    public static void main(String[] args) {
        int[] arr = {23, 89, 12, 94, 45};
        int min = arr[0];

        for (int i = 1; i < arr.length; i++) {
            if (arr[i] < min) {
                min = arr[i];
            }
        }

        System.out.println("Smallest element = " + min);
    }
}`,
    expectedOutput: 'Smallest element = 12',
    explanation: 'Iterates through the array and stores the lowest value encountered.',
  },
  {
    id: 'java_code_32',
    number: 32,
    category: 'Arrays',
    level: 'Beginner',
    title: 'Reverse an Array',
    description: 'Reverse the elements of an integer array in place using the two-pointer technique.',
    hint: 'Swap arr[start] and arr[end] while start < end.',
    starterCode: `import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] arr = {1, 2, 3, 4, 5};
        // Reverse array in place
        
        System.out.println(Arrays.toString(arr));
    }
}`,
    solutionCode: `import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] arr = {1, 2, 3, 4, 5};

        int start = 0;
        int end = arr.length - 1;

        while (start < end) {
            int temp = arr[start];
            arr[start] = arr[end];
            arr[end] = temp;
            start++;
            end--;
        }

        System.out.println(Arrays.toString(arr));
    }
}`,
    expectedOutput: '[5, 4, 3, 2, 1]',
    explanation: 'Two pointers start at the ends and swap inward in O(N) time and O(1) space.',
  },
  {
    id: 'java_code_33',
    number: 33,
    category: 'Searching Algorithms',
    level: 'Beginner',
    title: 'Linear Search in an Array',
    description: 'Search for a target key in an array and print its index if found, else print not found.',
    hint: 'Loop through indices 0 to arr.length - 1 and compare arr[i] == target.',
    starterCode: `public class Main {
    public static void main(String[] args) {
        int[] arr = {15, 28, 42, 67, 91};
        int target = 42;
        // Perform linear search
        
    }
}`,
    solutionCode: `public class Main {
    public static void main(String[] args) {
        int[] arr = {15, 28, 42, 67, 91};
        int target = 42;
        int foundIndex = -1;

        for (int i = 0; i < arr.length; i++) {
            if (arr[i] == target) {
                foundIndex = i;
                break;
            }
        }

        if (foundIndex != -1) {
            System.out.println("Element " + target + " found at index " + foundIndex);
        } else {
            System.out.println("Element not found");
        }
    }
}`,
    expectedOutput: 'Element 42 found at index 2',
    explanation: 'Linear search scans each element sequentially in O(N) time.',
  },
  {
    id: 'java_code_34',
    number: 34,
    category: 'Searching Algorithms',
    level: 'Intermediate',
    title: 'Binary Search in a Sorted Array',
    description: 'Perform Binary Search to find a target element in a sorted array in O(log N) time.',
    hint: 'Keep low and high pointers, calculate mid = low + (high - low)/2, adjust pointers based on comparison.',
    starterCode: `public class Main {
    public static void main(String[] args) {
        int[] arr = {10, 20, 30, 40, 50, 60};
        int target = 40;
        // Perform binary search
        
    }
}`,
    solutionCode: `public class Main {
    public static void main(String[] args) {
        int[] arr = {10, 20, 30, 40, 50, 60};
        int target = 40;

        int low = 0;
        int high = arr.length - 1;
        int resultIndex = -1;

        while (low <= high) {
            int mid = low + (high - low) / 2;

            if (arr[mid] == target) {
                resultIndex = mid;
                break;
            } else if (arr[mid] < target) {
                low = mid + 1;
            } else {
                high = mid - 1;
            }
        }

        if (resultIndex != -1) {
            System.out.println("Target found at index: " + resultIndex);
        } else {
            System.out.println("Target not found");
        }
    }
}`,
    expectedOutput: 'Target found at index: 3',
    explanation: 'Binary Search divides the search interval in half every step, running in O(log N) time.',
  },
  {
    id: 'java_code_35',
    number: 35,
    category: 'Sorting Algorithms',
    level: 'Beginner',
    title: 'Bubble Sort in Ascending Order',
    description: 'Sort an integer array in ascending order using Bubble Sort.',
    hint: 'Use nested loops: if arr[j] > arr[j + 1], swap them.',
    starterCode: `import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] arr = {64, 34, 25, 12, 22, 11};
        // Sort using Bubble Sort
        
        System.out.println(Arrays.toString(arr));
    }
}`,
    solutionCode: `import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] arr = {64, 34, 25, 12, 22, 11};
        int n = arr.length;

        for (int i = 0; i < n - 1; i++) {
            for (int j = 0; j < n - i - 1; j++) {
                if (arr[j] > arr[j + 1]) {
                    int temp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = temp;
                }
            }
        }

        System.out.println(Arrays.toString(arr));
    }
}`,
    expectedOutput: '[11, 12, 22, 25, 34, 64]',
    explanation: 'Bubble Sort repeatedly steps through the list, compares adjacent elements and swaps them if out of order.',
  },
  {
    id: 'java_code_36',
    number: 36,
    category: 'Arrays',
    level: 'Beginner',
    title: 'Count Even and Odd Numbers in an Array',
    description: 'Count how many even and odd integers are present in an array.',
    hint: 'Check if (val % 2 == 0) evenCount++ else oddCount++.',
    starterCode: `public class Main {
    public static void main(String[] args) {
        int[] arr = {12, 7, 9, 24, 18, 5, 2};
        // Count even and odd
        
    }
}`,
    solutionCode: `public class Main {
    public static void main(String[] args) {
        int[] arr = {12, 7, 9, 24, 18, 5, 2};
        int evenCount = 0;
        int oddCount = 0;

        for (int val : arr) {
            if (val % 2 == 0) {
                evenCount++;
            } else {
                oddCount++;
            }
        }

        System.out.println("Even count = " + evenCount);
        System.out.println("Odd count = " + oddCount);
    }
}`,
    expectedOutput: `Even count = 4
Odd count = 3`,
    explanation: 'Even numbers have val % 2 == 0 (12, 24, 18, 2), odd numbers are 7, 9, 5.',
  },
  {
    id: 'java_code_37',
    number: 37,
    category: 'Arrays',
    level: 'Intermediate',
    title: 'Find Duplicate Elements in an Array',
    description: 'Find and print duplicate numbers present in an array.',
    hint: 'Use nested loops or a HashSet to detect numbers that appear more than once.',
    starterCode: `import java.util.HashSet;

public class Main {
    public static void main(String[] args) {
        int[] arr = {2, 5, 8, 2, 9, 5, 3};
        // Find duplicate elements
        
    }
}`,
    solutionCode: `import java.util.HashSet;

public class Main {
    public static void main(String[] args) {
        int[] arr = {2, 5, 8, 2, 9, 5, 3};
        HashSet<Integer> seen = new HashSet<>();
        HashSet<Integer> duplicates = new HashSet<>();

        for (int val : arr) {
            if (!seen.add(val)) {
                duplicates.add(val);
            }
        }

        System.out.println("Duplicates: " + duplicates);
    }
}`,
    expectedOutput: 'Duplicates: [2, 5]',
    explanation: 'seen.add(val) returns false when an element is already in the set, identifying it as a duplicate.',
  },
  {
    id: 'java_code_38',
    number: 38,
    category: 'Arrays',
    level: 'Intermediate',
    title: 'Second Largest Element in an Array',
    description: 'Find the second largest unique element in an unsorted array.',
    hint: 'Maintain two variables: largest and secondLargest. Update accordingly in a single pass.',
    starterCode: `public class Main {
    public static void main(String[] args) {
        int[] arr = {12, 35, 1, 10, 34, 1};
        // Find second largest
        
    }
}`,
    solutionCode: `public class Main {
    public static void main(String[] args) {
        int[] arr = {12, 35, 1, 10, 34, 1};
        int largest = Integer.MIN_VALUE;
        int secondLargest = Integer.MIN_VALUE;

        for (int val : arr) {
            if (val > largest) {
                secondLargest = largest;
                largest = val;
            } else if (val > secondLargest && val != largest) {
                secondLargest = val;
            }
        }

        System.out.println("Second largest = " + secondLargest);
    }
}`,
    expectedOutput: 'Second largest = 34',
    explanation: 'Single pass tracking largest and second largest runs in O(N) time without sorting.',
  },
  {
    id: 'java_code_39',
    number: 39,
    category: '2D Arrays / Matrices',
    level: 'Intermediate',
    title: 'Matrix Addition',
    description: 'Add two 2D matrices of the same dimension and display the resulting matrix.',
    hint: 'result[i][j] = a[i][j] + b[i][j] using nested loops.',
    starterCode: `public class Main {
    public static void main(String[] args) {
        int[][] a = {{1, 2}, {3, 4}};
        int[][] b = {{5, 6}, {7, 8}};
        // Add two matrices
        
    }
}`,
    solutionCode: `public class Main {
    public static void main(String[] args) {
        int[][] a = {{1, 2}, {3, 4}};
        int[][] b = {{5, 6}, {7, 8}};
        int rows = a.length;
        int cols = a[0].length;
        int[][] c = new int[rows][cols];

        for (int i = 0; i < rows; i++) {
            for (int j = 0; j < cols; j++) {
                c[i][j] = a[i][j] + b[i][j];
                System.out.print(c[i][j] + " ");
            }
            System.out.println();
        }
    }
}`,
    expectedOutput: `6 8 
10 12 `,
    explanation: 'Matrix addition computes element-wise sum c[i][j] = a[i][j] + b[i][j].',
  },
  {
    id: 'java_code_40',
    number: 40,
    category: 'Arrays & Two Pointers',
    level: 'Intermediate',
    title: 'Merge Two Sorted Arrays',
    description: 'Merge two sorted integer arrays a and b into a single sorted array in O(n + m) time.',
    hint: 'Use two pointers i and j. Compare a[i] and b[j], place the smaller in result, and advance pointers.',
    starterCode: `import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] a = {1, 3, 7};
        int[] b = {2, 4, 8};
        // Merge two sorted arrays
        
    }
}`,
    solutionCode: `import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] a = {1, 3, 7};
        int[] b = {2, 4, 8};

        int[] result = new int[a.length + b.length];
        int i = 0, j = 0, k = 0;

        while (i < a.length && j < b.length) {
            if (a[i] <= b[j]) {
                result[k++] = a[i++];
            } else {
                result[k++] = b[j++];
            }
        }

        while (i < a.length) {
            result[k++] = a[i++];
        }

        while (j < b.length) {
            result[k++] = b[j++];
        }

        System.out.println(Arrays.toString(result));
    }
}`,
    expectedOutput: '[1, 2, 3, 4, 7, 8]',
    explanation: 'Merge algorithm of merge-sort scans both arrays in parallel using two pointers in O(n + m) linear time.',
  },
];
