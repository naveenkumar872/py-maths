// Chapter 1 (UNIT-I: Introduction, Periods: 9, CO1)
// Organized into Topic Sections (01..04) with Sub-topics + Section Quizzes, matching Day 3 Maths Lab.

const SEC_01 = [
  {
    id: 's1_1',
    title: 'History & Features of Java',
    sub: 'From Oak (1991) to Write Once, Run Anywhere (WORA).',
    notes: 'Highlight why Java removed pointers and manual memory management compared to C++.',
    slides: [
      {
        k: 'History', lv: 'b', t: 'Origin & Evolution of Java',
        b: `<p class="big">Java was created by <b>James Gosling</b> and the Green Team at Sun Microsystems in <b>1991</b> (originally named <b>Oak</b>, renamed <b>Java</b> in 1995).</p>
        <ul>
          <li><b>Motto:</b> <i>Write Once, Run Anywhere (WORA)</i>.</li>
          <li><b>Milestones:</b> Java 1.0 (1996) → Java 5 (Generics) → Java 8 (Lambdas) → Java 17 &amp; 21 (LTS).</li>
        </ul>`
      },
      {
        k: 'Features', lv: 'b', t: 'Key Features of Java',
        b: `<div class="cols"><div><ul>
          <li><b>Simple &amp; Object-Oriented:</b> Clean syntax, everything inside classes.</li>
          <li><b>Platform Independent:</b> Compiles to bytecode, not OS-specific machine code.</li>
          <li><b>Robust &amp; Secure:</b> Strong typing + automatic Garbage Collection.</li>
        </ul></div><div><ul>
          <li><b>Multithreaded:</b> Built-in concurrent execution.</li>
          <li><b>High Performance:</b> JIT compiler optimizes hot code at runtime.</li>
          <li><b>Portable &amp; Distributed:</b> Standardised sizes across all platforms.</li>
        </ul></div></div>`
      }
    ],
    examples: [
      {
        t: 'First Java program',
        code: `public class Welcome {
    public static void main(String[] args) {
        System.out.println("Welcome to Programming in Java!");
        System.out.println("Write Once, Run Anywhere");
    }
}`
      }
    ],
    predict: [
      {
        lv: 'b',
        code: `public class Main {
    public static void main(String[] args) {
        System.out.print("Java ");
        System.out.println("1995");
    }
}`,
        opts: ['Java 1995', 'Java\n1995', '1995 Java', 'Error'],
        ans: 'Java 1995',
        why: 'print() stays on the same line, so "1995" is printed immediately after "Java ".'
      }
    ],
    tryit: [
      {
        label: 'Task A · Basic',
        prompt: 'Print <code>Hello Java</code> on line 1 and <code>WORA</code> on line 2.',
        starter: `public class Main {\n    public static void main(String[] args) {\n        // Print the two lines\n        \n    }\n}`,
        tests: [{ label: 'Prints Hello Java and WORA', exact: 'Hello Java\nWORA' }]
      }
    ]
  },

  {
    id: 's1_2',
    title: 'JVM, JRE & JDK',
    sub: 'How Java source code compiles to bytecode and executes on any OS.',
    notes: 'Draw the nested relationship: JDK ⊃ JRE ⊃ JVM.',
    slides: [
      {
        k: 'Architecture · Animated', lv: 'r', t: 'From .java Source to JVM Execution',
        b: `<div class="anim" data-anim="jvmFlow"></div>`
      },
      {
        k: 'Comparison', lv: 'a', t: 'JDK vs JRE vs JVM',
        b: `<table class="t">
          <tr><th>Component</th><th>Role</th><th>Contains</th></tr>
          <tr><td><code>JVM</code></td><td>Executes <code>.class</code> bytecode</td><td>ClassLoader, Bytecode Verifier, Interpreter + JIT</td></tr>
          <tr><td><code>JRE</code></td><td>Runs Java applications</td><td>JVM + Core Class Libraries</td></tr>
          <tr><td><code>JDK</code></td><td>Develops &amp; compiles Java</td><td>JRE + <code>javac</code> compiler + dev tools</td></tr>
        </table>`
      }
    ],
    examples: [
      {
        t: 'Entry point main() & formatted output',
        code: `public class CourseInfo {
    public static void main(String[] args) {
        System.out.println("Course: U23ITTCO2");
        System.out.printf("Credits: %d%n", 3);
    }
}`
      }
    ],
    predict: [
      {
        lv: 'a',
        code: `public class Main {
    public static void main(String[] args) {
        System.out.println("JDK=" + 1 + 7);
    }
}`,
        opts: ['JDK=17', 'JDK=8', '17JDK=', 'Error'],
        ans: 'JDK=17',
        why: 'Left-to-right evaluation turns "JDK=" + 1 into "JDK=1", then + 7 into "JDK=17".'
      }
    ],
    tryit: [
      {
        label: 'Task A · Basic',
        prompt: 'Print <code>JVM executes bytecode</code> using <code>System.out.println</code>.',
        starter: `public class Main {\n    public static void main(String[] args) {\n        // Write your code here\n        \n    }\n}`,
        tests: [{ label: 'Matches output', exact: 'JVM executes bytecode' }]
      }
    ]
  },

  {
    id: 's1_3',
    title: 'Data Types & Variables',
    sub: 'The 8 primitive types, variable declarations, and type casting.',
    notes: 'Explain fixed primitive sizes in Java (e.g., int is always 4 bytes on every OS).',
    slides: [
      {
        k: 'Primitives', lv: 'b', t: 'The 8 Primitive Data Types',
        b: `<table class="t">
          <tr><th>Type</th><th>Size</th><th>Example</th></tr>
          <tr><td><code>byte</code> / <code>short</code></td><td>1 B / 2 B</td><td><code>byte b = 100;</code></td></tr>
          <tr><td><code>int</code> / <code>long</code></td><td>4 B / 8 B</td><td><code>int n = 42;</code></td></tr>
          <tr><td><code>float</code> / <code>double</code></td><td>4 B / 8 B</td><td><code>double pi = 3.14;</code></td></tr>
          <tr><td><code>char</code></td><td>2 B</td><td><code>char g = 'A';</code></td></tr>
          <tr><td><code>boolean</code></td><td>1 bit</td><td><code>boolean ok = true;</code></td></tr>
        </table>`
      },
      {
        k: 'Memory · Animated', lv: 'r', t: 'Memory Boxes, Widening & Narrowing',
        b: `<div class="anim" data-anim="dataTypes"></div>`
      }
    ],
    examples: [
      {
        t: 'Primitives & explicit narrowing cast',
        code: `public class TypesDemo {
    public static void main(String[] args) {
        int marks = 89;
        double avg = marks; // widening
        int truncated = (int) 92.8; // narrowing
        System.out.println("avg = " + avg);
        System.out.println("truncated = " + truncated);
    }
}`
      }
    ],
    predict: [
      {
        lv: 'b',
        code: `public class Main {
    public static void main(String[] args) {
        double d = 7.9;
        int n = (int) d;
        System.out.println(n);
    }
}`,
        opts: ['7', '8', '7.9', 'Error'],
        ans: '7',
        why: 'Casting (int) truncates the decimal part without rounding.'
      }
    ],
    tryit: [
      {
        label: 'Task A · Basic',
        prompt: 'Declare <code>int a = 15</code> and <code>int b = 4</code>. Print the exact double result <code>3.75</code> using casting.',
        starter: `public class Main {\n    public static void main(String[] args) {\n        int a = 15, b = 4;\n        // Print 3.75\n        \n    }\n}`,
        tests: [{ label: 'Prints 3.75', exact: '3.75' }]
      }
    ]
  },

  {
    id: 's1_4',
    title: 'Expressions & Assignment Statements',
    sub: 'Arithmetic, relational, logical, ternary, and compound assignment operators.',
    notes: 'Highlight integer division (7 / 2 == 3) and pre/post increment (++x vs x++).',
    slides: [
      {
        k: 'Operators', lv: 'b', t: 'Expressions & Compound Assignment',
        b: `<div class="cols"><div>${lab('Arithmetic & Division')}
        ${cb(`int a = 7 / 2;         // 3\ndouble b = 7.0 / 2;    // 3.5\nint rem = 7 % 2;       // 1`)}</div>
        <div>${lab('Assignment & Increment')}
        ${cb(`int x = 10;\nx += 5;    // 15\nx++;       // 16`)}</div></div>`
      },
      {
        k: 'Ternary', lv: 'a', t: 'Ternary Operator & Precedence',
        b: `<p>The ternary operator <code>cond ? val1 : val2</code> is a compact expression for choosing between two values.</p>
        ${cb(`int a = 15, b = 20;\nint max = (a > b) ? a : b; // 20`)}`
      }
    ],
    examples: [
      {
        t: 'Pre-increment, post-increment & ternary',
        code: `public class ExprDemo {
    public static void main(String[] args) {
        int x = 5;
        int a = x++;
        int b = ++x;
        int max = (a > b) ? a : b;
        System.out.println("a=" + a + ", b=" + b + ", max=" + max);
    }
}`
      }
    ],
    predict: [
      {
        lv: 'a',
        code: `public class Main {
    public static void main(String[] args) {
        int x = 10;
        System.out.println(x++ + ++x);
    }
}`,
        opts: ['22', '21', '20', '23'],
        ans: '22',
        why: 'x++ gives 10 (x becomes 11), then ++x makes x=12 and gives 12. 10 + 12 = 22.'
      }
    ],
    tryit: [
      {
        label: 'Task A · Basic',
        prompt: 'Convert <code>double c = 37.0</code> to Fahrenheit using <code>(c * 9.0 / 5.0) + 32</code> and print it.',
        starter: `public class Main {\n    public static void main(String[] args) {\n        double c = 37.0;\n        // Compute and print Fahrenheit\n        \n    }\n}`,
        tests: [{ label: 'Prints 98.6', exact: '98.6' }]
      }
    ]
  },

  {
    id: 's1_5',
    title: 'Conditional Control Structures',
    sub: 'Making decisions with if, else-if, else, and switch.',
    notes: 'Remind students that switch cases fall through if break is omitted.',
    slides: [
      {
        k: 'Branching · Animated', lv: 'r', t: 'How if-else-if Evaluates Branches',
        b: `<div class="anim" data-anim="ifElseBranch"></div>`
      },
      {
        k: 'Multi-way Branch', lv: 'b', t: 'The switch Statement',
        b: `${cb(`int day = 2;\nswitch (day) {\n    case 1: System.out.println("Mon"); break;\n    case 2: System.out.println("Tue"); break;\n    default: System.out.println("Other");\n}`)}`
      }
    ],
    examples: [
      {
        t: 'Grade calculation with if-else-if',
        code: `public class GradeDemo {
    public static void main(String[] args) {
        int marks = 84;
        if (marks >= 90) System.out.println("O");
        else if (marks >= 80) System.out.println("A+");
        else System.out.println("Pass");
    }
}`
      }
    ],
    predict: [
      {
        lv: 'r',
        code: `public class Main {
    public static void main(String[] args) {
        int n = 2;
        switch (n) {
            case 1: System.out.print("A");
            case 2: System.out.print("B");
            case 3: System.out.print("C"); break;
        }
    }
}`,
        opts: ['BC', 'B', 'ABC', 'C'],
        ans: 'BC',
        why: 'case 2 has no break, so execution falls through into case 3 and prints "C" before hitting break.'
      }
    ],
    tryit: [
      {
        label: 'Task A · Basic',
        prompt: 'Check <code>int n = 17</code>: print <code>Odd</code> if <code>n % 2 != 0</code>, otherwise print <code>Even</code>.',
        starter: `public class Main {\n    public static void main(String[] args) {\n        int n = 17;\n        // Check odd or even\n        \n    }\n}`,
        tests: [{ label: 'Prints Odd', exact: 'Odd' }]
      }
    ]
  },

  {
    id: 's1_6',
    title: 'Iterative Control Structures',
    sub: 'Repeating blocks with for, while, do-while, break, and continue.',
    notes: 'Contrast entry-controlled (for/while) vs exit-controlled (do-while) loops.',
    slides: [
      {
        k: 'Loops · Animated', lv: 'r', t: 'Tracing a for-loop Step by Step',
        b: `<div class="anim" data-anim="controlFlow"></div>`
      },
      {
        k: 'Comparison', lv: 'b', t: 'for, while, do-while & Jump Statements',
        b: `<table class="t">
          <tr><th>Loop</th><th>Check Time</th><th>Use Case</th></tr>
          <tr><td><code>for</code></td><td>Before body</td><td>Fixed count / index iteration</td></tr>
          <tr><td><code>while</code></td><td>Before body</td><td>Unknown count, condition-driven</td></tr>
          <tr><td><code>do-while</code></td><td>After body</td><td>Runs at least once</td></tr>
        </table>
        <p><code>break</code> exits the loop; <code>continue</code> skips to the next iteration.</p>`
      }
    ],
    examples: [
      {
        t: 'Factorial using a for loop',
        code: `public class FactDemo {
    public static void main(String[] args) {
        int fact = 1;
        for (int i = 1; i <= 5; i++) {
            fact *= i;
        }
        System.out.println("5! = " + fact);
    }
}`
      }
    ],
    predict: [
      {
        lv: 'b',
        code: `public class Main {
    public static void main(String[] args) {
        int i = 10;
        do {
            System.out.println(i);
            i++;
        } while (i < 5);
    }
}`,
        opts: ['10', 'Nothing', '10\n11', 'Infinite loop'],
        ans: '10',
        why: 'do-while executes the body once before checking i < 5.'
      }
    ],
    tryit: [
      {
        label: 'Task A · Basic',
        prompt: 'Compute and print the sum of even numbers from <code>2</code> to <code>10</code> using a <code>for</code> loop.',
        starter: `public class Main {\n    public static void main(String[] args) {\n        int sum = 0;\n        // Loop 2 to 10\n        \n        System.out.println(sum);\n    }\n}`,
        tests: [{ label: 'Prints 30', exact: '30' }]
      }
    ]
  },

  {
    id: 's1_7',
    title: 'Arrays (1D & 2D)',
    sub: 'Fixed-size indexed sequences, enhanced for-each, and 2D matrices.',
    notes: 'Arrays use .length (a field, no parentheses) and throw ArrayIndexOutOfBoundsException on invalid indices.',
    slides: [
      {
        k: 'Memory · Animated', lv: 'r', t: '1D Array Indexing & Bounds',
        b: `<div class="anim" data-anim="arrayBoxes"></div>`
      },
      {
        k: '2D Arrays', lv: 'a', t: 'Enhanced for-each & 2D Matrices',
        b: `${cb(`int[][] mat = { {1, 2, 3}, {4, 5, 6} };\nfor (int[] row : mat) {\n    for (int val : row) System.out.print(val + " ");\n}`)}`
      }
    ],
    examples: [
      {
        t: 'Finding maximum & average in an array',
        code: `public class ArrayMax {
    public static void main(String[] args) {
        int[] marks = {78, 92, 85, 67, 88};
        int max = marks[0], sum = 0;
        for (int m : marks) {
            if (m > max) max = m;
            sum += m;
        }
        System.out.println("Max = " + max);
        System.out.println("Avg = " + (double) sum / marks.length);
    }
}`
      }
    ],
    predict: [
      {
        lv: 'b',
        code: `public class Main {
    public static void main(String[] args) {
        int[] a = new int[4];
        System.out.println(a[2] + " " + a.length);
    }
}`,
        opts: ['0 4', 'null 4', '0 3', 'Error'],
        ans: '0 4',
        why: 'new int[4] initializes all elements to 0, and a.length is 4.'
      }
    ],
    tryit: [
      {
        label: 'Task A · Basic',
        prompt: 'Given <code>int[] nums = {5, 10, 15, 20}</code>, print the sum of all elements.',
        starter: `public class Main {\n    public static void main(String[] args) {\n        int[] nums = {5, 10, 15, 20};\n        int sum = 0;\n        // Sum elements\n        \n        System.out.println(sum);\n    }\n}`,
        tests: [{ label: 'Prints 50', exact: '50' }]
      }
    ]
  }
];

const QUIZ_01 = [
  { q: 'Which JDK tool compiles .java files into .class bytecode?', o: ['java', 'javac', 'javadoc', 'jdb'], a: 'javac' },
  { q: 'What is the size of int in Java?', o: ['2 bytes', '4 bytes', '8 bytes', 'OS dependent'], a: '4 bytes' },
  { q: 'What does 9 / 4 evaluate to in Java?', o: ['2.25', '2', '2.0', '3'], a: '2' },
  { q: 'Which loop is guaranteed to run at least once?', o: ['for', 'while', 'do-while', 'for-each'], a: 'do-while' },
  { q: 'What is the last valid index of int[] a = new int[6]?', o: ['6', '5', '4', '0'], a: '5' }
];

const SEC_02 = [
  {
    id: 's2_1',
    title: 'Class & Objects',
    sub: 'Blueprints, Heap instantiation with new, and Stack references.',
    notes: 'Use the blueprint vs house analogy; show how two references can point to the same object.',
    slides: [
      {
        k: 'OOPs · Animated', lv: 'r', t: 'Stack References & Heap Objects',
        b: `<div class="anim" data-anim="oopObjects"></div>`
      },
      {
        k: 'Syntax', lv: 'b', t: 'Defining a Class & Creating Objects',
        b: `${cb(`class Student {\n    String name;\n    int roll;\n}\nStudent s1 = new Student();\ns1.name = "Asha"; s1.roll = 101;`)}`
      }
    ],
    examples: [
      {
        t: 'Creating two independent Student objects',
        code: `class Student {
    String name;
    int roll;
    void display() { System.out.println(roll + " - " + name); }
}
public class Main {
    public static void main(String[] args) {
        Student s1 = new Student();
        s1.roll = 101; s1.name = "Asha";
        Student s2 = new Student();
        s2.roll = 102; s2.name = "Ravi";
        s1.display();
        s2.display();
    }
}`
      }
    ],
    predict: [
      {
        lv: 'b',
        code: `class Box { int size = 10; }
public class Main {
    public static void main(String[] args) {
        Box b1 = new Box();
        Box b2 = b1;
        b2.size = 99;
        System.out.println(b1.size);
    }
}`,
        opts: ['99', '10', '0', 'Error'],
        ans: '99',
        why: 'b1 and b2 point to the same Heap object, so modifying b2.size updates b1.size too.'
      }
    ],
    tryit: [
      {
        label: 'Task A · Basic',
        prompt: 'Create a <code>Rectangle</code> object with <code>w = 6</code>, <code>h = 4</code> and print <code>w * h</code>.',
        starter: `class Rectangle { int w, h; }\npublic class Main {\n    public static void main(String[] args) {\n        Rectangle r = new Rectangle();\n        // Set w=6, h=4 and print area\n        \n    }\n}`,
        tests: [{ label: 'Prints 24', exact: '24' }]
      }
    ]
  },

  {
    id: 's2_2',
    title: 'Methods & Access Modifiers',
    sub: 'Parameters, return values, and private/default/protected/public visibility.',
    notes: 'Show how parameters are passed by value in Java.',
    slides: [
      {
        k: 'Methods · Animated', lv: 'r', t: 'Calling a Method & Returning a Value',
        b: `<div class="anim" data-anim="methodCall"></div>`
      },
      {
        k: 'Visibility', lv: 'a', t: 'Access Modifiers in Java',
        b: `<table class="t">
          <tr><th>Modifier</th><th>Class</th><th>Package</th><th>Subclass</th><th>World</th></tr>
          <tr><td><code>private</code></td><td>✓</td><td>✗</td><td>✗</td><td>✗</td></tr>
          <tr><td><i>default</i></td><td>✓</td><td>✓</td><td>✗</td><td>✗</td></tr>
          <tr><td><code>protected</code></td><td>✓</td><td>✓</td><td>✓</td><td>✗</td></tr>
          <tr><td><code>public</code></td><td>✓</td><td>✓</td><td>✓</td><td>✓</td></tr>
        </table>`
      }
    ],
    examples: [
      {
        t: 'Methods with parameters & return values',
        code: `public class Calc {
    static int add(int a, int b) { return a + b; }
    static int square(int n) { return n * n; }
    public static void main(String[] args) {
        System.out.println("Sum = " + add(12, 8));
        System.out.println("Sq = " + square(7));
    }
}`
      }
    ],
    predict: [
      {
        lv: 'a',
        code: `public class Main {
    static void change(int x) { x = 50; }
    public static void main(String[] args) {
        int a = 10;
        change(a);
        System.out.println(a);
    }
}`,
        opts: ['10', '50', '0', 'Error'],
        ans: '10',
        why: 'Primitives are passed by value; changing x inside change() does not affect a.'
      }
    ],
    tryit: [
      {
        label: 'Task A · Basic',
        prompt: 'Write a method <code>double circumference()</code> on <code>Circle</code> returning <code>2 * 3.14 * radius</code>, and print it for radius <code>5.0</code>.',
        starter: `class Circle {\n    double radius;\n    // Add circumference()\n    \n}\npublic class Main {\n    public static void main(String[] args) {\n        Circle c = new Circle();\n        c.radius = 5.0;\n        System.out.println(c.circumference());\n    }\n}`,
        tests: [{ label: 'Prints 31.4', exact: '31.4' }]
      }
    ]
  },

  {
    id: 's2_3',
    title: 'Abstraction & Encapsulation',
    sub: 'Hiding data with private fields and exposing safe public getters/setters.',
    notes: 'Contrast encapsulation (data hiding) with abstraction (hiding implementation complexity).',
    slides: [
      {
        k: 'OOPs · Pillars', lv: 'b', t: 'Encapsulation & Abstraction',
        b: `<ul>
          <li><b>Encapsulation:</b> Bundling <code>private</code> fields with <code>public</code> getters/setters so invalid state is prevented.</li>
          <li><b>Abstraction:</b> Showing <i>what</i> an object does while hiding <i>how</i> it does it.</li>
        </ul>
        ${cb(`class BankAccount {\n    private double balance;\n    public void deposit(double amt) { if (amt > 0) balance += amt; }\n    public double getBalance() { return balance; }\n}`)}`
      }
    ],
    examples: [
      {
        t: 'BankAccount with validated deposit',
        code: `class BankAccount {
    private double balance = 1000;
    public void deposit(double amt) {
        if (amt > 0) balance += amt;
    }
    public double getBalance() { return balance; }
}
public class Main {
    public static void main(String[] args) {
        BankAccount acc = new BankAccount();
        acc.deposit(500);
        acc.deposit(-200); // ignored
        System.out.println("Balance: " + acc.getBalance());
    }
}`
      }
    ],
    predict: [
      {
        lv: 'b',
        code: `class Safe {
    private int pin = 1234;
    public int getPin() { return pin; }
}
public class Main {
    public static void main(String[] args) {
        Safe s = new Safe();
        System.out.println(s.getPin());
    }
}`,
        opts: ['1234', '0', 'Compile error', 'null'],
        ans: '1234',
        why: 'getPin() is public inside Safe, so it can safely return the private field pin.'
      }
    ],
    tryit: [
      {
        label: 'Task A · Basic',
        prompt: 'Complete <code>Person</code> with <code>private int age</code>, <code>setAge(int a)</code> (only update if <code>a > 0</code>), and <code>getAge()</code>.',
        starter: `class Person {\n    private int age = 18;\n    // Add setAge and getAge\n    \n}\npublic class Main {\n    public static void main(String[] args) {\n        Person p = new Person();\n        p.setAge(21);\n        p.setAge(-5);\n        System.out.println(p.getAge());\n    }\n}`,
        tests: [{ label: 'Prints 21', exact: '21' }]
      }
    ]
  },

  {
    id: 's2_4',
    title: 'Constructors',
    sub: 'Default, parameterized, and overloaded constructors.',
    notes: 'Remind students that a constructor has no return type (not even void) and matches the class name.',
    slides: [
      {
        k: 'Initialization', lv: 'b', t: 'Constructors & Overloading',
        b: `<p class="big">A <b>constructor</b> runs automatically when <code>new</code> creates an object.</p>
        ${cb(`class Book {\n    String title;\n    int pages;\n    Book(String t) { title = t; pages = 100; }\n    Book(String t, int p) { title = t; pages = p; }\n}`)}`
      }
    ],
    examples: [
      {
        t: 'Constructor overloading',
        code: `class Employee {
    String name;
    double salary;
    Employee(String n) { name = n; salary = 30000; }
    Employee(String n, double s) { name = n; salary = s; }
    void show() { System.out.println(name + ": " + salary); }
}
public class Main {
    public static void main(String[] args) {
        new Employee("Asha").show();
        new Employee("Ravi", 55000).show();
    }
}`
      }
    ],
    predict: [
      {
        lv: 'b',
        code: `class Item {
    int price;
    Item(int p) { price = p; }
}
public class Main {
    public static void main(String[] args) {
        Item i = new Item(250);
        System.out.println(i.price);
    }
}`,
        opts: ['250', '0', 'null', 'Error'],
        ans: '250',
        why: 'The constructor Item(250) sets price to 250 during object creation.'
      }
    ],
    tryit: [
      {
        label: 'Task A · Basic',
        prompt: 'Add a constructor <code>Point(int px, int py)</code> to <code>Point</code> and print <code>x + y</code> for <code>new Point(3, 7)</code>.',
        starter: `class Point {\n    int x, y;\n    // Add constructor\n    \n}\npublic class Main {\n    public static void main(String[] args) {\n        Point p = new Point(3, 7);\n        System.out.println(p.x + p.y);\n    }\n}`,
        tests: [{ label: 'Prints 10', exact: '10' }]
      }
    ]
  },

  {
    id: 's2_5',
    title: 'The this & static Keywords',
    sub: 'Current-object reference (this) vs class-level shared members (static).',
    notes: 'Show how static fields are shared across all instances while this refers to the current object.',
    slides: [
      {
        k: 'Keywords · Animated', lv: 'r', t: 'static (Shared) vs this (Per-Object)',
        b: `<div class="anim" data-anim="ctorStatic"></div>`
      },
      {
        k: 'Rules', lv: 'a', t: 'Key Rules for this & static',
        b: `<ul>
          <li><code>this.field = field;</code> resolves parameter shadowing.</li>
          <li><code>static</code> fields/methods belong to the class and can be accessed as <code>ClassName.member</code>.</li>
          <li><code>static</code> methods cannot use <code>this</code>.</li>
        </ul>`
      }
    ],
    examples: [
      {
        t: 'Using this and a static counter',
        code: `class Student {
    static int count = 0;
    String name;
    Student(String name) {
        this.name = name;
        count++;
    }
}
public class Main {
    public static void main(String[] args) {
        Student s1 = new Student("Asha");
        Student s2 = new Student("Ravi");
        System.out.println(s1.name + ", " + s2.name);
        System.out.println("Total = " + Student.count);
    }
}`
      }
    ],
    predict: [
      {
        lv: 'a',
        code: `class Demo {
    int x = 10;
    void setX(int x) { x = x; }
}
public class Main {
    public static void main(String[] args) {
        Demo d = new Demo();
        d.setX(99);
        System.out.println(d.x);
    }
}`,
        opts: ['10', '99', '0', 'Error'],
        ans: '10',
        why: 'Without this.x = x, x = x assigns the parameter to itself, leaving d.x = 10.'
      }
    ],
    tryit: [
      {
        label: 'Task A · Basic',
        prompt: 'Complete <code>Account(double balance)</code> using <code>this.balance = balance;</code> and print <code>a.balance</code> for <code>new Account(1500.0)</code>.',
        starter: `class Account {\n    double balance;\n    // Add constructor using this\n    \n}\npublic class Main {\n    public static void main(String[] args) {\n        Account a = new Account(1500.0);\n        System.out.println(a.balance);\n    }\n}`,
        tests: [{ label: 'Prints 1500.0', exact: '1500.0' }]
      }
    ]
  },

  {
    id: 's2_6',
    title: 'Garbage Collection',
    sub: 'Automatic Heap reclamation and System.gc().',
    notes: 'Explain nullifying, reassigning, and out-of-scope objects.',
    slides: [
      {
        k: 'GC · Animated', lv: 'r', t: 'Reachable vs Unreachable Objects',
        b: `<div class="anim" data-anim="gcSweep"></div>`
      },
      {
        k: 'Eligibility', lv: 'b', t: 'When Is an Object Eligible for GC?',
        b: `<ul>
          <li>Reference set to <code>null</code> (<code>obj = null;</code>).</li>
          <li>Reference reassigned (<code>obj1 = obj2;</code>).</li>
          <li>Local object goes out of scope when a method returns.</li>
        </ul>`
      }
    ],
    examples: [
      {
        t: 'Reassigning references & System.gc()',
        code: `class Node {
    int val;
    Node(int val) { this.val = val; }
}
public class Main {
    public static void main(String[] args) {
        Node n1 = new Node(10);
        Node n2 = new Node(20);
        n1 = n2; // Node(10) is now unreachable
        System.gc();
        System.out.println("Active node: " + n1.val);
    }
}`
      }
    ],
    predict: [
      {
        lv: 'b',
        code: `public class Main {
    public static void main(String[] args) {
        String s1 = new String("A");
        String s2 = new String("B");
        s1 = s2;
        s2 = null;
        System.out.println(s1);
    }
}`,
        opts: ['B', 'A', 'null', 'Error'],
        ans: 'B',
        why: 's1 still holds a live reference to "B" even after s2 is set to null.'
      }
    ],
    tryit: [
      {
        label: 'Task A · Basic',
        prompt: 'Create two <code>String</code> variables <code>a = "First"</code> and <code>b = "Second"</code>. Point <code>a = b;</code>, call <code>System.gc();</code>, and print <code>a</code>.',
        starter: `public class Main {\n    public static void main(String[] args) {\n        String a = new String("First");\n        String b = new String("Second");\n        // Reassign a, call System.gc(), and print a\n        \n    }\n}`,
        tests: [{ label: 'Prints Second', exact: 'Second' }]
      }
    ]
  },

  {
    id: 's2_7',
    title: 'Nested Classes',
    sub: 'Static nested classes and non-static inner classes.',
    notes: 'Show how static nested classes are instantiated without an outer object: new Outer.Inner().',
    slides: [
      {
        k: 'Nested Classes', lv: 'a', t: 'Static Nested vs Inner Classes',
        b: `<div class="cols"><div>${lab('Static Nested Class')}
        ${cb(`class Outer {\n    static class Node {\n        int data = 10;\n    }\n}\nOuter.Node n = new Outer.Node();`)}</div>
        <div>${lab('Inner Class')}
        ${cb(`class Outer {\n    private int x = 5;\n    class Inner { int get() { return x; } }\n}`)}</div></div>`
      }
    ],
    examples: [
      {
        t: 'Static nested Pair class',
        code: `public class Main {
    static class Pair {
        int a, b;
        Pair(int a, int b) { this.a = a; this.b = b; }
    }
    public static void main(String[] args) {
        Pair p = new Pair(7, 8);
        System.out.println("Sum = " + (p.a + p.b));
    }
}`
      }
    ],
    predict: [
      {
        lv: 'a',
        code: `public class Main {
    static class Box { int v = 42; }
    public static void main(String[] args) {
        Main.Box b = new Main.Box();
        System.out.println(b.v);
    }
}`,
        opts: ['42', '0', 'null', 'Error'],
        ans: '42',
        why: 'A static nested class can be instantiated directly via Outer.Nested.'
      }
    ],
    tryit: [
      {
        label: 'Task A · Basic',
        prompt: 'Create a <code>Main.Pair(12, 18)</code> using the static nested class and print <code>p.a + p.b</code>.',
        starter: `public class Main {\n    static class Pair {\n        int a, b;\n        Pair(int a, int b) { this.a = a; this.b = b; }\n    }\n    public static void main(String[] args) {\n        // Instantiate Pair(12, 18) and print a + b\n        \n    }\n}`,
        tests: [{ label: 'Prints 30', exact: '30' }]
      }
    ]
  }
];

const QUIZ_02 = [
  { q: 'Which keyword allocates a new object in Heap memory?', o: ['class', 'new', 'this', 'static'], a: 'new' },
  { q: 'Which access modifier restricts access strictly to the declaring class?', o: ['public', 'protected', 'default', 'private'], a: 'private' },
  { q: 'What does "this" refer to inside a constructor?', o: ['Parent class', 'Current object being created', 'Static field', 'main()'], a: 'Current object being created' },
  { q: 'When does an object become eligible for Garbage Collection?', o: ['At creation', 'When no live reference points to it', 'When static changes', 'Never'], a: 'When no live reference points to it' },
  { q: 'How is a static nested class Node inside Outer instantiated?', o: ['new Outer.Node()', 'new Outer().Node()', 'Outer.new Node()', 'Node()'], a: 'new Outer.Node()' }
];

const SEC_03 = [
  {
    id: 's3_1',
    title: 'The String Class & String Pool',
    sub: 'Immutability, String Constant Pool, and == vs .equals().',
    notes: 'Emphasise why s.concat("x") without reassignment leaves s unchanged.',
    slides: [
      {
        k: 'Immutability · Animated', lv: 'r', t: 'String (Immutable) vs StringBuilder (Mutable)',
        b: `<div class="anim" data-anim="stringPool"></div>`
      },
      {
        k: 'Comparison', lv: 'a', t: '== vs .equals()',
        b: `<p><code>==</code> compares <b>memory references</b>, while <code>.equals()</code> compares <b>character contents</b>.</p>
        ${cb(`String a = new String("Java");\nString b = new String("Java");\nSystem.out.println(a == b);       // false\nSystem.out.println(a.equals(b));  // true`)}`
      }
    ],
    examples: [
      {
        t: 'String immutability demo',
        code: `public class Main {
    public static void main(String[] args) {
        String s = "Java";
        s.concat(" 21"); // ignored!
        System.out.println("Without assign: " + s);
        s = s.concat(" 21");
        System.out.println("With assign: " + s);
    }
}`
      }
    ],
    predict: [
      {
        lv: 'b',
        code: `public class Main {
    public static void main(String[] args) {
        String s = "Hello";
        s.toUpperCase();
        System.out.println(s);
    }
}`,
        opts: ['Hello', 'HELLO', 'hello', 'Error'],
        ans: 'Hello',
        why: 'String is immutable: toUpperCase() returns a new String, leaving s as "Hello".'
      }
    ],
    tryit: [
      {
        label: 'Task A · Basic',
        prompt: 'Compare <code>s1 = new String("IT")</code> and <code>s2 = new String("IT")</code> using <code>.equals()</code> and print the boolean result.',
        starter: `public class Main {\n    public static void main(String[] args) {\n        String s1 = new String("IT");\n        String s2 = new String("IT");\n        // Print s1.equals(s2)\n        \n    }\n}`,
        tests: [{ label: 'Prints true', exact: 'true' }]
      }
    ]
  },

  {
    id: 's3_2',
    title: 'Built-in String Methods',
    sub: 'length(), charAt(), substring(), trim(), replace(), contains(), and split().',
    notes: 'Point out that substring(a, b) is inclusive of a and exclusive of b.',
    slides: [
      {
        k: 'Methods · Animated', lv: 'r', t: 'Character Indexing & Substrings',
        b: `<div class="anim" data-anim="stringMethods"></div>`
      },
      {
        k: 'Reference', lv: 'b', t: 'Essential String Methods',
        b: `<table class="t">
          <tr><th>Method</th><th>Example</th><th>Result</th></tr>
          <tr><td><code>length()</code></td><td><code>"Java".length()</code></td><td><code>4</code></td></tr>
          <tr><td><code>charAt(i)</code></td><td><code>"Java".charAt(1)</code></td><td><code>'a'</code></td></tr>
          <tr><td><code>substring(a, b)</code></td><td><code>"Java".substring(1, 3)</code></td><td><code>"av"</code></td></tr>
          <tr><td><code>contains(s)</code></td><td><code>"Java".contains("av")</code></td><td><code>true</code></td></tr>
          <tr><td><code>replace(a, b)</code></td><td><code>"Java".replace("a","o")</code></td><td><code>"Jovo"</code></td></tr>
        </table>`
      }
    ],
    examples: [
      {
        t: 'Trim, uppercase & substring',
        code: `public class StringMethodsDemo {
    public static void main(String[] args) {
        String s = "  B.Tech IT Java  ";
        String clean = s.trim();
        System.out.println("Length: " + clean.length());
        System.out.println("Upper: " + clean.toUpperCase());
        System.out.println("Sub: " + clean.substring(0, 6));
    }
}`
      }
    ],
    predict: [
      {
        lv: 'b',
        code: `public class Main {
    public static void main(String[] args) {
        String s = "Programming";
        System.out.println(s.substring(0, 4));
    }
}`,
        opts: ['Prog', 'Progr', 'gram', 'Error'],
        ans: 'Prog',
        why: 'substring(0, 4) extracts characters at indices 0, 1, 2, 3 → "Prog".'
      }
    ],
    tryit: [
      {
        label: 'Task A · Basic',
        prompt: 'Given <code>String s = "Information Technology"</code>, print its length on line 1 and <code>s.toUpperCase()</code> on line 2.',
        starter: `public class Main {\n    public static void main(String[] args) {\n        String s = "Information Technology";\n        // Print length and uppercase\n        \n    }\n}`,
        tests: [{ label: 'Prints 22 and INFORMATION TECHNOLOGY', exact: '22\nINFORMATION TECHNOLOGY' }]
      }
    ]
  },

  {
    id: 's3_3',
    title: 'StringBuilder (Mutable Strings)',
    sub: 'In-place append, insert, delete, and reverse without creating extra objects.',
    notes: 'Best choice for building strings inside loops in single-threaded code.',
    slides: [
      {
        k: 'Mutable Strings', lv: 'b', t: 'Why Use StringBuilder?',
        b: `<p class="big"><code>StringBuilder</code> modifies its internal character buffer <b>in-place</b>, avoiding temporary String objects.</p>
        ${cb(`StringBuilder sb = new StringBuilder("Java");\nsb.append(" 21");\nsb.insert(4, "-");\nsb.reverse();\nSystem.out.println(sb.toString());`)}`
      }
    ],
    examples: [
      {
        t: 'Palindrome check with StringBuilder.reverse()',
        code: `public class Palindrome {
    public static void main(String[] args) {
        String word = "madam";
        String rev = new StringBuilder(word).reverse().toString();
        System.out.println("Palindrome? " + word.equals(rev));
    }
}`
      }
    ],
    predict: [
      {
        lv: 'a',
        code: `public class Main {
    public static void main(String[] args) {
        StringBuilder sb = new StringBuilder("Hello");
        sb.append(" World");
        sb.delete(5, 11);
        System.out.println(sb.toString());
    }
}`,
        opts: ['Hello', 'Hello World', 'World', 'Hello '],
        ans: 'Hello',
        why: 'delete(5, 11) removes " World" (indices 5..10), leaving "Hello".'
      }
    ],
    tryit: [
      {
        label: 'Task A · Basic',
        prompt: 'Use <code>StringBuilder</code> to append <code>"-21"</code> to <code>"Java"</code>, reverse it, and print the result.',
        starter: `public class Main {\n    public static void main(String[] args) {\n        StringBuilder sb = new StringBuilder("Java");\n        // Append "-21", reverse, and print\n        \n    }\n}`,
        tests: [{ label: 'Prints 12-avaJ', exact: '12-avaJ' }]
      }
    ]
  },

  {
    id: 's3_4',
    title: 'StringBuffer (Thread-Safe Strings)',
    sub: 'Synchronized mutable strings and choosing between String, StringBuilder & StringBuffer.',
    notes: 'Compare StringBuffer (synchronized, thread-safe) vs StringBuilder (faster, non-synchronized).',
    slides: [
      {
        k: 'Comparison', lv: 'a', t: 'String vs StringBuilder vs StringBuffer',
        b: `<table class="t">
          <tr><th>Class</th><th>Mutable?</th><th>Thread-Safe?</th><th>Performance</th></tr>
          <tr><td><code>String</code></td><td>No</td><td>Yes (immutable)</td><td>Fast for constants</td></tr>
          <tr><td><code>StringBuilder</code></td><td>Yes</td><td>No</td><td>Fastest for loops</td></tr>
          <tr><td><code>StringBuffer</code></td><td>Yes</td><td>Yes (synchronized)</td><td>Safe for shared threads</td></tr>
        </table>`
      }
    ],
    examples: [
      {
        t: 'StringBuffer append & replace',
        code: `public class BufferDemo {
    public static void main(String[] args) {
        StringBuffer sbf = new StringBuffer("SMVEC");
        sbf.append(" IT Dept");
        sbf.replace(6, 8, "B.Tech IT");
        System.out.println(sbf.toString());
    }
}`
      }
    ],
    predict: [
      {
        lv: 'b',
        code: `public class Main {
    public static void main(String[] args) {
        StringBuffer sb = new StringBuffer("Java");
        sb.insert(0, "Core ");
        System.out.println(sb.toString());
    }
}`,
        opts: ['Core Java', 'Java Core', 'CoreJava', 'Error'],
        ans: 'Core Java',
        why: 'insert(0, "Core ") inserts "Core " at the start of the buffer.'
      }
    ],
    tryit: [
      {
        label: 'Task A · Basic',
        prompt: 'Create a <code>StringBuffer("Unit")</code>, append <code>" 1"</code>, and print <code>sb.toString()</code>.',
        starter: `public class Main {\n    public static void main(String[] args) {\n        StringBuffer sb = new StringBuffer("Unit");\n        // Append " 1" and print\n        \n    }\n}`,
        tests: [{ label: 'Prints Unit 1', exact: 'Unit 1' }]
      }
    ]
  }
];

const QUIZ_03 = [
  { q: 'Which class is immutable in Java?', o: ['StringBuilder', 'StringBuffer', 'String', 'CharSequence'], a: 'String' },
  { q: 'Which method compares the text content of two Strings?', o: ['==', 'equals()', 'same()', 'match()'], a: 'equals()' },
  { q: 'What does "Java".substring(1, 3) return?', o: ['"Ja"', '"av"', '"ava"', '"va"'], a: '"av"' },
  { q: 'Which mutable string class is NOT synchronized (fastest in single thread)?', o: ['String', 'StringBuilder', 'StringBuffer', 'Object'], a: 'StringBuilder' },
  { q: 'Which mutable string class is thread-safe (synchronized)?', o: ['String', 'StringBuilder', 'StringBuffer', 'Arrays'], a: 'StringBuffer' }
];

const SEC_04 = [
  {
    id: 'p4_1',
    title: 'Practice Set 1 · Fundamentals & Arrays',
    sub: 'Mixed problems on loops, casting, and 1D arrays.',
    practice: [
      {
        label: 'Problem 1 · Array Average',
        prompt: 'Compute the average of <code>int[] a = {10, 20, 30, 40}</code> as a <code>double</code> and print it.',
        starter: `public class Main {\n    public static void main(String[] args) {\n        int[] a = {10, 20, 30, 40};\n        // Print 25.0\n        \n    }\n}`,
        tests: [{ label: 'Prints 25.0', exact: '25.0' }]
      },
      {
        label: 'Problem 2 · Reverse Array',
        prompt: 'Reverse <code>int[] a = {1, 2, 3, 4}</code> and print <code>Arrays.toString(a)</code>.',
        starter: `import java.util.Arrays;\npublic class Main {\n    public static void main(String[] args) {\n        int[] a = {1, 2, 3, 4};\n        // Reverse and print\n        \n    }\n}`,
        tests: [{ label: 'Prints [4, 3, 2, 1]', exact: '[4, 3, 2, 1]' }]
      }
    ]
  },
  {
    id: 'p4_2',
    title: 'Practice Set 2 · OOPs & Strings',
    sub: 'Classes, constructors, static counters, and StringBuilder.',
    practice: [
      {
        label: 'Problem 1 · Static Counter',
        prompt: 'Create a <code>Student</code> class with <code>static int count</code> incremented in its constructor. Create 3 objects and print <code>Student.count</code>.',
        starter: `class Student {\n    static int count = 0;\n    Student() { count++; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        // Create 3 Student objects and print Student.count\n        \n    }\n}`,
        tests: [{ label: 'Prints 3', exact: '3' }]
      }
    ]
  }
];

const QUIZ_CH1 = [
  ...QUIZ_01,
  ...QUIZ_02,
  ...QUIZ_03
];
