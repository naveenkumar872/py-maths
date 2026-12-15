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
        k: 'History', lv: 'b', t: 'Origin & Evolution of Java (1991–Present)',
        b: `<p class="big">Created in <b>June 1991</b> by <b>James Gosling</b>, <b>Mike Sheridan</b>, and <b>Patrick Naughton</b> at <b>Sun Microsystems</b>.</p>
        <ul>
          <li><b>I. Origins &amp; Naming (1991–1995):</b> Started as <i>The Green Project</i> for digital devices (set-top boxes, TVs) → <b>Greentalk (<code>.gt</code>)</b> → <b>Oak</b> → renamed <b>Java</b> in <b>1995</b> (after Indonesian Java coffee).</li>
          <li><b>II. Public Launch (Jan 23, 1996):</b> <b>JDK 1.0</b> (~212 classes across 8 core packages: <code>java.lang</code>, <code>java.io</code>, <code>java.util</code>, <code>java.net</code>, <code>java.awt</code>, <code>java.applet</code>, <code>java.awt.image</code>, <code>java.awt.peer</code>).</li>
          <li><b>III. Evolution:</b> <b>Java 2 (J2SE 1.2, 1998)</b> → Open-sourced under GNU GPL (2006) &amp; Oracle acquisition (2010) → <b>Java 9 (2017)</b> Module System (<i>Project Jigsaw</i>) → LTS releases: <b>Java 8, 11, 17, 21</b>.</li>
        </ul>`
      },
      {
        k: 'Features', lv: 'b', t: 'Key Features of Java (6 Pillars)',
        b: `<div class="cols"><div><ul>
          <li><b>Core Architectural:</b> Platform-independent (WORA), OOP, <b>Architecture-Neutral</b> (fixed primitive sizes: <code>int</code> is always 4 bytes on 32/64-bit).</li>
          <li><b>Safety &amp; Reliability:</b> Automatic Garbage Collection, <b>Robust</b> (compile-time + runtime checks &amp; exceptions), <b>Secure</b> (no explicit pointers, runs in JVM sandbox).</li>
          <li><b>Execution:</b> High performance via <b>JIT</b> compiler &amp; built-in <b>Multithreading</b>.</li>
        </ul></div><div><ul>
          <li><b>Simple Syntax:</b> Clean C++-like syntax without pointer arithmetic or operator overloading.</li>
          <li><b>Distributed &amp; Rich Ecosystem:</b> Standard libraries for networking (<b>RMI</b>, <b>HTTP</b>) and database connectivity (<b>JDBC</b>).</li>
          <li><b>Modern Functional (Java 8+):</b> <b>Lambda expressions</b>, <b>Streams API</b>, and functional interfaces.</li>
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
        k: 'Comparison', lv: 'a', t: 'JDK Tools, Compile Phase & Runtime Phase',
        b: `<table class="t">
          <tr><th>Component</th><th>Role</th><th>Key Contents / Tools</th></tr>
          <tr><td><code>JVM</code></td><td>Executes <code>.class</code> bytecode</td><td>ClassLoader, Bytecode Verifier, Interpreter + JIT</td></tr>
          <tr><td><code>JRE</code></td><td>Runs Java applications</td><td>JVM + Core Libraries (<code>java.lang</code>, <code>java.util</code>, <code>java.io</code>)</td></tr>
          <tr><td><code>JDK</code></td><td>Develops &amp; compiles Java</td><td>JRE + <code>javac</code> (compiler), <code>jdb</code> (debugger), <code>jar</code> (archiver), <code>javadoc</code></td></tr>
        </table>
        <div class="cols">
          <div><b>Compile Time (JDK):</b> 1. Write <code>.java</code> → 2. Invoke <code>javac</code> → 3. Verify syntax &amp; types → 4. Generate <code>.class</code> bytecode.</div>
          <div><b>Runtime (JRE/JVM):</b> 1. Run <code>java</code> → 2. ClassLoader → 3. Bytecode Verifier → 4. Interpreter + JIT → 5. CPU execution.</div>
        </div>`
      }
    ],
    examples: [
      {
        t: 'Entry point main() & formatted output',
        code: `public class CourseInfo {
    public static void main(String[] args) {
        System.out.println("Course: 23UAI015");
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
    id: 's1_2b',
    title: 'Anatomy of a Sample Java Program',
    sub: 'Understanding class, main(), public, static, void, String[] args, comments, and braces.',
    notes: 'Explain every single keyword in public static void main(String[] args) and why filename must match the public class name.',
    slides: [
      {
        k: 'Program Structure', lv: 'b', t: 'Dissecting a Java Program Line by Line',
        b: `${cb(`// Single-line comment (ignored by javac)\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println("Hello Java");\n    }\n}`)}
        <ul>
          <li><code>public class Example</code> — Every Java program lives inside a class; the file name (<code>Example.java</code>) must match exact capitalization.</li>
          <li><code>{ ... }</code> — Curly braces group blocks of code for classes and methods.</li>
        </ul>`
      },
      {
        k: 'Entry Point', lv: 'a', t: 'Why public static void main(String[] args)?',
        b: `<table class="t">
          <tr><th>Keyword</th><th>Meaning</th></tr>
          <tr><td><code>public</code></td><td>Allows the JVM to access <code>main()</code> from outside the class.</td></tr>
          <tr><td><code>static</code></td><td>Allows JVM to run <code>main()</code> without creating an object first.</td></tr>
          <tr><td><code>void</code></td><td>Specifies that <code>main()</code> returns no value when it finishes.</td></tr>
          <tr><td><code>String[] args</code></td><td>Accepts command-line arguments as an array of text strings.</td></tr>
        </table>`
      }
    ],
    examples: [
      {
        t: 'Sample program with comments & class structure',
        code: `// A simple Java program to print a greeting
public class Example {
    public static void main(String[] args) {
        System.out.println("Hello Java");
        System.out.println("Mandatory JVM entry point!");
    }
}`
      }
    ],
    predict: [
      {
        lv: 'b',
        code: `public class Example {
    public static void main(String[] args) {
        // System.out.println("Hidden");
        System.out.println("Visible");
    }
}`,
        opts: ['Visible', 'Hidden\nVisible', 'Hidden', 'Compile error'],
        ans: 'Visible',
        why: 'Single-line comments starting with // are completely ignored by the Java compiler.'
      }
    ],
    tryit: [
      {
        label: 'Task A · Basic',
        prompt: 'Write a complete <code>public class Hello</code> with <code>main(String[] args)</code> that prints <code>Hello Java</code>.',
        starter: `public class Hello {\n    // Add main method here\n    \n}`,
        tests: [{ label: 'Prints Hello Java', exact: 'Hello Java' }]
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
        k: 'Overview & Differences', lv: 'b', t: 'Primitive vs Non-Primitive Data Types',
        b: `<div class="cols">
          <div>${lab('Primitive Data Types')}
          <p><b>Definition:</b> Built-in, basic data types predefined by Java that store a <b>single simple value directly</b> in memory with a fixed size.</p>
          <p><b>Examples:</b> <code>byte</code>, <code>short</code>, <code>int</code>, <code>long</code>, <code>float</code>, <code>double</code>, <code>char</code>, <code>boolean</code>.</p></div>
          <div>${lab('Non-Primitive (Reference) Data Types')}
          <p><b>Definition:</b> User-defined or library types (except <code>String</code>) that store a <b>memory address (reference)</b> pointing to an object on the Heap.</p>
          <p><b>Examples:</b> <code>String</code>, <code>Arrays</code>, <code>Classes</code>, <code>Objects</code>, <code>Interfaces</code>.</p></div>
        </div>
        <table class="t">
          <tr><th>Difference</th><th>Primitive</th><th>Non-Primitive (Reference)</th></tr>
          <tr><td><b>Origin</b></td><td>Predefined by Java (always lowercase)</td><td>Created by programmer / API (starts with Capital letter)</td></tr>
          <tr><td><b>Stores</b></td><td>Actual value directly</td><td>Memory address (reference) to an object</td></tr>
          <tr><td><b>Nullability</b></td><td>Cannot be <code>null</code> (has default like <code>0</code>, <code>false</code>)</td><td>Can be <code>null</code> (default is <code>null</code>)</td></tr>
          <tr><td><b>Methods</b></td><td>No built-in methods</td><td>Has built-in methods (e.g. <code>str.length()</code>)</td></tr>
        </table>`
      },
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
      },
      {
        k: 'Variables', lv: 'a', t: 'Variables & 3 Types of Variables',
        b: `<p>A <b>variable</b> is a named container in memory used to store data values (e.g. <code>int age = 25;</code>).</p>
        <ul>
          <li><b>Local Variable:</b> Declared inside a method/block; <b>no default value</b> (must initialize before use).</li>
          <li><b>Instance Variable:</b> Declared inside class, outside methods; one copy per object; default <code>0 / false / null</code>.</li>
          <li><b>Static (Class) Variable:</b> Declared with <code>static</code>; created once at program start and shared by all objects.</li>
        </ul>`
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
        k: 'Ternary & Modern Java', lv: 'a', t: '6 Expression Categories & Modern Lambdas',
        b: `<table class="t">
          <tr><th>Category</th><th>Operators / Syntax</th><th>Example</th></tr>
          <tr><td>Arithmetic</td><td><code>+ - * / %</code></td><td><code>10 + 5 * 2 → 20</code></td></tr>
          <tr><td>Relational</td><td><code>== != &lt; &lt;= &gt; &gt;=</code></td><td><code>age &gt;= 18 → true/false</code></td></tr>
          <tr><td>Logical</td><td><code>&amp;&amp; || !</code></td><td><code>(age &gt;= 18) &amp;&amp; hasLicense</code></td></tr>
          <tr><td>Assignment</td><td><code>= += -=</code></td><td><code>x = 5</code> (evaluates to 5)</td></tr>
          <tr><td>Ternary</td><td><code>cond ? a : b</code></td><td><code>(score &gt;= 50) ? "Pass" : "Fail"</code></td></tr>
          <tr><td>Modern (Java 8+)</td><td>Lambda <code>-&gt;</code> &amp; Switch expr</td><td><code>(a, b) -&gt; a + b</code></td></tr>
        </table>`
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
    id: 's1_4b',
    title: 'Input / Output: System & Scanner Class',
    sub: 'System.out, System.in, System.err, utility methods, and reading user input with java.util.Scanner.',
    notes: 'Warn students about the classic Scanner gotcha: calling nextLine() right after nextInt() reads the leftover newline unless an extra nextLine() consumes it.',
    slides: [
      {
        k: 'System Class', lv: 'b', t: 'The System Class (java.lang)',
        b: `<p><code>System</code> is built into <code>java.lang</code> (no import needed) and cannot be instantiated (<code>new System()</code> is disallowed).</p>
        <ul>
          <li><code>System.out</code> — Standard output stream (prints text to console).</li>
          <li><code>System.in</code> — Standard input stream (raw bytes from keyboard; passed to <code>Scanner</code>).</li>
          <li><code>System.err</code> — Standard error stream (displays error messages).</li>
          <li><b>Utilities:</b> <code>System.exit(0)</code> terminates the program; <code>System.currentTimeMillis()</code> returns time in milliseconds.</li>
        </ul>`
      },
      {
        k: 'Scanner Class', lv: 'a', t: 'Reading Input with java.util.Scanner',
        b: `<p><b>3 Steps:</b> (1) <code>import java.util.Scanner;</code> → (2) <code>Scanner sc = new Scanner(System.in);</code> → (3) <code>sc.close();</code></p>
        <table class="t">
          <tr><th>Method</th><th>Reads</th></tr>
          <tr><td><code>nextInt()</code> / <code>nextDouble()</code></td><td>An <code>int</code> / <code>double</code></td></tr>
          <tr><td><code>nextBoolean()</code></td><td>A <code>boolean</code> (<code>true</code> or <code>false</code>)</td></tr>
          <tr><td><code>next()</code></td><td>A single word (stops at whitespace)</td></tr>
          <tr><td><code>nextLine()</code></td><td>An entire line including spaces</td></tr>
        </table>
        <div class="note m"><b>Watch out:</b> Call an extra <code>sc.nextLine();</code> after <code>nextInt()</code> to consume the leftover newline before reading a full line!</div>`
      }
    ],
    examples: [
      {
        t: 'Reading age and full name with Scanner',
        code: `import java.util.Scanner;
public class UserInputDemo {
    public static void main(String[] args) {
        Scanner sc = new Scanner("20\\nAsha Devi\\n");
        int age = sc.nextInt();
        sc.nextLine(); // consume leftover newline
        String fullName = sc.nextLine();
        System.out.println("Hello " + fullName + ", you are " + age + " years old.");
        sc.close();
    }
}`
      }
    ],
    predict: [
      {
        lv: 'a',
        code: `import java.util.Scanner;
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner("Java 21");
        String word = sc.next();
        int ver = sc.nextInt();
        System.out.println(word + "-" + ver);
        sc.close();
    }
}`,
        opts: ['Java-21', 'Java 21-0', '21-Java', 'Error'],
        ans: 'Java-21',
        why: 'next() reads the single token "Java" (stopping at the space), and nextInt() reads 21.'
      }
    ],
    tryit: [
      {
        label: 'Task A · Basic',
        prompt: 'Use <code>Scanner sc = new Scanner("10 25");</code>, read two integers with <code>nextInt()</code>, and print their sum.',
        starter: `import java.util.Scanner;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner("10 25");\n        // Read two ints and print their sum\n        \n        sc.close();\n    }\n}`,
        tests: [{ label: 'Prints 35', exact: '35' }]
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
  { q: 'What is the last valid index of int[] a = new int[6]?', o: ['6', '5', '4', '0'], a: '5' },
  { q: 'Why is main() declared static in Java?', o: ['To return a value', 'So JVM can call it without creating an object', 'To hide it from other classes', 'To accept Scanner input'], a: 'So JVM can call it without creating an object' },
  { q: 'Which Scanner method reads an entire line of text including spaces?', o: ['next()', 'nextWord()', 'nextLine()', 'readLine()'], a: 'nextLine()' },
  { q: 'Which type of variable has NO default value and must be initialized before use?', o: ['Instance variable', 'Static variable', 'Local variable', 'Class constant'], a: 'Local variable' }
];

const SEC_02 = [
  {
    id: 's2_1',
    title: 'Class & Objects',
    sub: 'Blueprints, Heap instantiation with new, and Stack references.',
    notes: 'Use the blueprint vs house analogy; show how two references can point to the same object.',
    slides: [
      {
        k: 'OOPs · Blueprint', lv: 'b', t: 'What Is a Class vs an Object?',
        b: `<p class="big">Think of a <b>Class</b> as an architect's house blueprint, and an <b>Object</b> as an actual house built from it.</p>
        <ul>
          <li><b>Class:</b> A logical template defining <b>state</b> (fields/variables) and <b>behavior</b> (methods). Takes <b>0 memory</b> until objects are created.</li>
          <li><b>Object:</b> A real instance created in <b>Heap</b> memory using <code>new</code>. You can create many independent objects from one class.</li>
          <li><b>Reference variable:</b> Stored on the <b>Stack</b> (e.g. <code>s1</code>) and holds the memory address of the Heap object.</li>
        </ul>`
      },
      {
        k: 'OOPs · Animated', lv: 'r', t: 'Stack References & Heap Objects',
        b: `<div class="anim" data-anim="oopObjects"></div>`
      },
      {
        k: 'Syntax & Aliasing', lv: 'a', t: 'Defining a Class, Creating Objects & Reference Copying',
        b: `${cb(`class Student {\n    String name; // instance field\n    int roll;\n    void display() { System.out.println(roll + " - " + name); }\n}\nStudent s1 = new Student(); // creates object on Heap\nStudent s2 = s1;            // copies reference (both point to same object!)`)}`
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
        k: 'Methods', lv: 'b', t: 'Method Anatomy, Signature & Pass-by-Value',
        b: `<p>A <b>method</b> is a reusable block of code inside a class: <code>returnType methodName(param1, param2)</code>.</p>
        <ul>
          <li><b>Method Signature:</b> Method name + parameter list (used by Java for overloading).</li>
          <li><b>Pass-by-Value:</b> Java always passes a <i>copy</i> of primitive arguments — changing the parameter inside the method does not change the caller's variable.</li>
        </ul>`
      },
      {
        k: 'Methods · Animated', lv: 'r', t: 'Calling a Method & Returning a Value',
        b: `<div class="anim" data-anim="methodCall"></div>`
      },
      {
        k: 'Visibility', lv: 'a', t: 'Access Modifiers in Java (4 Levels)',
        b: `<table class="t">
          <tr><th>Modifier</th><th>Same Class</th><th>Same Package</th><th>Subclass</th><th>World</th></tr>
          <tr><td><code>private</code></td><td>✓</td><td>✗</td><td>✗</td><td>✗</td></tr>
          <tr><td><i>default</i> (no keyword)</td><td>✓</td><td>✓</td><td>✗</td><td>✗</td></tr>
          <tr><td><code>protected</code></td><td>✓</td><td>✓</td><td>✓</td><td>✗</td></tr>
          <tr><td><code>public</code></td><td>✓</td><td>✓</td><td>✓</td><td>✓</td></tr>
        </table>
        <div class="note d"><b>Rule of thumb:</b> Keep fields <code>private</code> and expose safe <code>public</code> methods.</div>`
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
        k: 'OOPs · Pillars', lv: 'b', t: 'Encapsulation (Data Hiding) vs Abstraction',
        b: `<div class="cols"><div><ul>
          <li><b>Encapsulation ("Protect Data"):</b> Wrap <code>private</code> fields and <code>public</code> getters/setters inside one class, validating inputs (like rejecting negative bank deposits).</li>
        </ul></div><div><ul>
          <li><b>Abstraction ("Hide Complexity"):</b> Show only <i>what</i> an object does (e.g., pressing a car brake) while hiding <i>how</i> it works internally.</li>
        </ul></div></div>
        ${cb(`class BankAccount {\n    private double balance; // hidden from outside\n    public void deposit(double amt) { if (amt > 0) balance += amt; }\n    public double getBalance() { return balance; }\n}`)}`
      },
      {
        k: 'Benefits', lv: 'a', t: 'Why Encapsulation Matters in Real Apps',
        b: `<ul>
          <li><b>Validation:</b> Prevents invalid states (e.g. negative age or negative balance).</li>
          <li><b>Read-only / Write-only control:</b> Provide only a getter for read-only fields.</li>
          <li><b>Flexibility:</b> Internal field names or formulas can change without breaking callers.</li>
        </ul>`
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
        k: 'Initialization', lv: 'b', t: 'Constructors: Rules & Types',
        b: `<p class="big">A <b>constructor</b> is a special block that initializes a new object automatically when <code>new</code> is called.</p>
        <ul>
          <li><b>3 Rules:</b> Same name as the class · <b>No return type</b> (not even <code>void</code>) · Runs once per <code>new</code>.</li>
          <li><b>Default Constructor:</b> Provided by Java automatically if you write no constructors.</li>
          <li><b>Parameterized &amp; Overloaded:</b> Multiple constructors with different parameter lists.</li>
        </ul>
        ${cb(`class Book {\n    String title; int pages;\n    Book(String t) { title = t; pages = 100; }\n    Book(String t, int p) { title = t; pages = p; }\n}`)}`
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
        k: 'Rules', lv: 'a', t: 'Deep Dive: this vs static',
        b: `<div class="cols"><div>${lab('this (Current Object)')}
        <ul>
          <li><code>this.name = name;</code> resolves parameter shadowing.</li>
          <li><code>this(args)</code> calls another constructor in the same class (constructor chaining).</li>
          <li><code>return this;</code> enables fluent method chaining.</li>
        </ul></div>
        <div>${lab('static (Belongs to Class)')}
        <ul>
          <li>Allocated once in Class Area — shared by all objects.</li>
          <li>Accessed via <code>ClassName.member</code> (e.g. <code>Math.sqrt(16)</code>).</li>
          <li><code>static</code> methods <b>cannot</b> use <code>this</code> or instance fields directly.</li>
        </ul></div></div>`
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
        k: 'Eligibility', lv: 'b', t: 'How Garbage Collection Works in Java',
        b: `<p>Unlike C/C++ (<code>free()</code>), Java's <b>Garbage Collector (GC)</b> runs automatically in the background to reclaim unused Heap memory and prevent memory leaks.</p>
        <ul>
          <li><b>1. Nullifying:</b> <code>s1 = null;</code></li>
          <li><b>2. Reassigning:</b> <code>s1 = s2;</code> (the old object of <code>s1</code> becomes unreachable)</li>
          <li><b>3. Anonymous / Out of scope:</b> <code>new Student();</code> or objects created inside a finished method.</li>
        </ul>
        <div class="note d"><code>System.gc();</code> only <i>requests</i> the JVM to run GC; the JVM decides the exact timing.</div>`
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
        k: 'Nested Classes', lv: 'a', t: 'Static Nested vs Non-Static Inner Classes',
        b: `<p>Java lets you define a class inside another class to logically group helper classes (like <code>Node</code> inside a <code>LinkedList</code>).</p>
        <div class="cols"><div>${lab('Static Nested Class')}
        <p>Does <b>not</b> need an outer object; can only access outer <code>static</code> members.</p>
        ${cb(`class Outer {\n    static class Node { int data = 10; }\n}\nOuter.Node n = new Outer.Node();`)}</div>
        <div>${lab('Inner Class (Non-static)')}
        <p>Tied to an outer instance; can access even <code>private</code> outer fields.</p>
        ${cb(`class Outer {\n    private int x = 5;\n    class Inner { int get() { return x; } }\n}\nOuter.Inner in = new Outer().new Inner();`)}</div></div>`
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
        k: 'Definition & Concept', lv: 'b', t: 'What Is String? & Mutable vs Immutable',
        b: `<p><b>Definition of <code>String</code>:</b> <code>String</code> (<code>java.lang.String</code>) is a built-in Java class that represents an <b>immutable sequence of characters</b> (text). Once created, its characters cannot be altered.</p>
        <div class="cols">
          <div>${lab('Immutable = Printed Book (Cannot Change)')}
          <p>Once written, you <b>cannot edit</b> the existing text. To change it, Java must create a <b>brand-new object</b> in memory.</p>
          <p><b>Example:</b> <code>String</code> — <code>s.concat(" 21")</code> creates a new String; the old <code>s</code> stays untouched!</p></div>
          <div>${lab('Mutable = Whiteboard (Edit In-Place)')}
          <p>You can erase, append, or modify the text on the <b>exact same object</b> without creating a new one.</p>
          <p><b>Example:</b> <code>StringBuilder</code> &amp; <code>StringBuffer</code> — fast when editing text in loops!</p></div>
        </div>
        <div class="note d"><b>Why is String immutable?</b> 1) Safe sharing in the <b>String Constant Pool</b>, 2) Security (passwords/URLs cannot be altered), 3) Automatically thread-safe.</div>`
      },
      {
        k: 'Immutability · Animated', lv: 'r', t: 'String (Immutable) vs StringBuilder (Mutable)',
        b: `<div class="anim" data-anim="stringPool"></div>`
      },
      {
        k: 'String Pool & Comparison', lv: 'a', t: 'String Pool, new String() & == vs .equals()',
        b: `<p><code>String a = "Java";</code> reuses the literal in the <b>String Constant Pool</b>, whereas <code>new String("Java")</code> forces a separate object on the Heap.</p>
        <p><code>==</code> compares <b>memory addresses</b>; <code>.equals()</code> compares <b>actual characters</b>.</p>
        ${cb(`String a = new String("Java");\nString b = new String("Java");\nSystem.out.println(a == b);       // false (different objects)\nSystem.out.println(a.equals(b));  // true  (same text)`)}`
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
        k: 'Reference', lv: 'b', t: 'Essential String Methods (0-Based Indexing)',
        b: `<table class="t">
          <tr><th>Method</th><th>What it does</th><th>Example</th></tr>
          <tr><td><code>length()</code></td><td>Total characters</td><td><code>"Java".length() → 4</code></td></tr>
          <tr><td><code>charAt(i)</code></td><td>Character at index <code>i</code></td><td><code>"Java".charAt(1) → 'a'</code></td></tr>
          <tr><td><code>substring(a, b)</code></td><td>Slice from <code>a</code> to <code>b-1</code></td><td><code>"Java".substring(1, 3) → "av"</code></td></tr>
          <tr><td><code>trim()</code></td><td>Removes leading/trailing spaces</td><td><code>" hi ".trim() → "hi"</code></td></tr>
          <tr><td><code>contains(s)</code></td><td>Checks if substring exists</td><td><code>"Java".contains("av") → true</code></td></tr>
          <tr><td><code>replace(a, b)</code></td><td>Replaces all <code>a</code> with <code>b</code></td><td><code>"Java".replace("a","o") → "Jovo"</code></td></tr>
          <tr><td><code>split(sep)</code></td><td>Splits into <code>String[]</code></td><td><code>"a,b".split(",") → ["a","b"]</code></td></tr>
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
        k: 'Mutable Strings', lv: 'b', t: 'Definition & Methods of StringBuilder',
        b: `<p><b>Definition of <code>StringBuilder</code>:</b> <code>StringBuilder</code> (<code>java.lang.StringBuilder</code>) is a <b>mutable, non-synchronized</b> class representing a growable sequence of characters. It modifies its internal buffer <b>in-place</b>, making it fast for single-threaded loops.</p>
        <ul>
          <li><code>append(x)</code> — adds text at the end</li>
          <li><code>insert(i, x)</code> — inserts text at index <code>i</code></li>
          <li><code>delete(a, b)</code> / <code>replace(a, b, x)</code> — removes or swaps a range</li>
          <li><code>reverse()</code> — reverses characters in-place</li>
        </ul>
        ${cb(`StringBuilder sb = new StringBuilder("Java");\nsb.append(" 21"); sb.insert(4, "-"); sb.reverse();\nSystem.out.println(sb.toString());`)}`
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
        k: 'Definition & Comparison', lv: 'a', t: 'Definition of StringBuffer & Comparison',
        b: `<p><b>Definition of <code>StringBuffer</code>:</b> <code>StringBuffer</code> (<code>java.lang.StringBuffer</code>) is a <b>mutable, thread-safe (synchronized)</b> class representing a modifiable sequence of characters, safe when multiple threads edit the same text concurrently.</p>
        <table class="t">
          <tr><th>Class</th><th>Mutable?</th><th>Thread-Safe?</th><th>Best When</th></tr>
          <tr><td><code>String</code></td><td>No (Immutable)</td><td>Yes</td><td>Text rarely changes (keys, names, constants)</td></tr>
          <tr><td><code>StringBuilder</code></td><td>Yes (Mutable)</td><td>No (Fastest)</td><td>Single-threaded loops &amp; heavy string building</td></tr>
          <tr><td><code>StringBuffer</code></td><td>Yes (Mutable)</td><td>Yes (Synchronized)</td><td>Multiple threads safely modifying shared text</td></tr>
        </table>
        <div class="note d"><b>Easy memory trick:</b> <code>String</code> = fixed text · <code>StringBuilder</code> = fast single-thread whiteboard · <code>StringBuffer</code> = thread-safe whiteboard with a lock!</div>`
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
