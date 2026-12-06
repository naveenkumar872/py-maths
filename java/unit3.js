// Chapter 3 (UNIT-III: Exception Handling and Multithreading, Periods: 9, CO3)
const CH3_SEC_01 = [
  {
    id: 'c3_s1_1',
    title: 'Exception Hierarchy & Checked vs Unchecked',
    sub: 'Throwable, Error, Exception, RuntimeException, and compile-time vs runtime checks.',
    notes: 'Checked exceptions (IOException, SQLException) must be caught or declared; unchecked (ArithmeticException) are subclasses of RuntimeException.',
    slides: [{
      k: 'Hierarchy', lv: 'b', t: 'Throwable → Error & Exception',
      b: `<ul>
        <li><b>Throwable</b> is the root class of all errors and exceptions.</li>
        <li><b>Error:</b> Serious JVM issues (e.g., <code>OutOfMemoryError</code>) — not meant to be caught.</li>
        <li><b>Checked Exception:</b> Checked at compile time (e.g., <code>IOException</code>).</li>
        <li><b>Unchecked Exception:</b> Subclasses of <code>RuntimeException</code> (e.g., <code>ArithmeticException</code>, <code>NullPointerException</code>).</li>
      </ul>`
    }],
    examples: [{
      t: 'Catching ArithmeticException',
      code: `public class Main {
    public static void main(String[] args) {
        try {
            int x = 10 / 0;
            System.out.println(x);
        } catch (ArithmeticException e) {
            System.out.println("Cannot divide by zero!");
        }
    }
}`
    }],
    predict: [{
      lv: 'b',
      code: `public class Main {
    public static void main(String[] args) {
        try {
            int[] a = {1, 2};
            System.out.println(a[5]);
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Out of bounds");
        }
    }
}`,
      opts: ['Out of bounds', '0', '5', 'Crash'],
      ans: 'Out of bounds',
      why: 'Accessing a[5] throws ArrayIndexOutOfBoundsException, which is caught by the catch block.'
    }],
    tryit: [{
      label: 'Task A · Basic',
      prompt: 'Wrap <code>int x = 20 / 0;</code> in a <code>try-catch (ArithmeticException e)</code> and print <code>Handled</code>.',
      starter: `public class Main {\n    public static void main(String[] args) {\n        // Add try-catch\n        \n    }\n}`,
      tests: [{ label: 'Prints Handled', exact: 'Handled' }]
    }]
  },
  {
    id: 'c3_s1_2',
    title: 'try, catch, throw, throws & finally',
    sub: 'Handling exceptions, throwing explicitly, and guaranteed cleanup with finally.',
    notes: 'finally runs even if an exception is thrown or caught.',
    slides: [
      { k: 'Flow · Animated', lv: 'r', t: 'try → catch → finally Execution Flow', b: `<div class="anim" data-anim="exceptionFlow"></div>` },
      {
        k: 'Keywords', lv: 'a', t: 'throw vs throws',
        b: `<ul>
          <li><code>throw</code> — explicitly throws a single exception object inside a method.</li>
          <li><code>throws</code> — declares in the method signature that it may pass exceptions to the caller.</li>
        </ul>`
      }
    ],
    examples: [{
      t: 'try-catch-finally & throw',
      code: `public class Main {
    static void checkAge(int age) {
        if (age < 18) throw new ArithmeticException("Too young");
        System.out.println("Eligible");
    }
    public static void main(String[] args) {
        try {
            checkAge(15);
        } catch (ArithmeticException e) {
            System.out.println("Caught: " + e.getMessage());
        } finally {
            System.out.println("Cleanup done");
        }
    }
}`
    }],
    predict: [{
      lv: 'a',
      code: `public class Main {
    public static void main(String[] args) {
        try {
            System.out.print("A ");
            int x = 5 / 0;
            System.out.print("B ");
        } catch (Exception e) {
            System.out.print("C ");
        } finally {
            System.out.print("D");
        }
    }
}`,
      opts: ['A C D', 'A B C D', 'A D', 'C D'],
      ans: 'A C D',
      why: '5/0 throws after "A ", skipping "B ". catch prints "C ", and finally always prints "D".'
    }],
    tryit: [{
      label: 'Task A · Basic',
      prompt: 'Write a <code>try-catch-finally</code> block that prints <code>Try</code>, catches <code>1/0</code> and prints <code>Catch</code>, and prints <code>Finally</code>.',
      starter: `public class Main {\n    public static void main(String[] args) {\n        // Write try-catch-finally\n        \n    }\n}`,
      tests: [{ label: 'Prints Try, Catch, Finally', exact: 'Try\nCatch\nFinally' }]
    }]
  },
  {
    id: 'c3_s1_3',
    title: 'User-Defined Exceptions',
    sub: 'Creating custom exception classes by extending Exception.',
    notes: 'Pass the error message to super(msg) or store it in a field.',
    slides: [{
      k: 'Custom Exceptions', lv: 'a', t: 'Defining Your Own Exception Class',
      b: `${cb(`class LowBalanceException extends Exception {\n    LowBalanceException(String msg) {\n        super(msg);\n    }\n}`)}`
    }],
    examples: [{
      t: 'Custom InvalidMarksException',
      code: `class InvalidMarksException extends Exception {
    InvalidMarksException(String m) { super(m); }
}
public class Main {
    public static void main(String[] args) {
        int marks = -5;
        try {
            if (marks < 0) throw new InvalidMarksException("Marks cannot be negative");
        } catch (InvalidMarksException e) {
            System.out.println(e.getMessage());
        }
    }
}`
    }],
    predict: [{
      lv: 'b',
      code: `class MyEx extends Exception {
    MyEx(String m) { super(m); }
}
public class Main {
    public static void main(String[] args) {
        try { throw new MyEx("Boom"); }
        catch (MyEx e) { System.out.println(e.getMessage()); }
    }
}`,
      opts: ['Boom', 'MyEx', 'null', 'Error'],
      ans: 'Boom',
      why: 'super(m) stores the message in Exception, and e.getMessage() returns "Boom".'
    }],
    tryit: [{
      label: 'Task A · Basic',
      prompt: 'Throw <code>new AgeException("Invalid")</code> inside <code>try</code>, catch it, and print <code>e.getMessage()</code>.',
      starter: `class AgeException extends Exception {\n    AgeException(String m) { super(m); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        // Throw and catch AgeException\n        \n    }\n}`,
      tests: [{ label: 'Prints Invalid', exact: 'Invalid' }]
    }]
  }
];

const CH3_QUIZ_01 = [
  { q: 'What is the root class of all exceptions in Java?', o: ['Exception', 'Error', 'Throwable', 'Object'], a: 'Throwable' },
  { q: 'Which block always executes regardless of whether an exception occurs?', o: ['try', 'catch', 'finally', 'throw'], a: 'finally' },
  { q: 'Which keyword is used to explicitly throw an exception inside a method?', o: ['throws', 'throw', 'catch', 'raise'], a: 'throw' },
  { q: 'ArithmeticException is a subclass of:', o: ['IOException', 'RuntimeException', 'Error', 'SQLException'], a: 'RuntimeException' }
];

const CH3_SEC_02 = [
  {
    id: 'c3_s2_1',
    title: 'Thread Life Cycle & Defining Threads',
    sub: 'NEW, RUNNABLE, RUNNING, WAITING, TERMINATED; extending Thread vs implementing Runnable.',
    notes: 'Calling t.start() creates a new call stack; calling t.run() directly runs on the main thread.',
    slides: [
      { k: 'Life Cycle · Animated', lv: 'r', t: 'Thread States in Java', b: `<div class="anim" data-anim="threadCycle"></div>` },
      {
        k: 'Implementation', lv: 'b', t: 'Extending Thread vs Implementing Runnable',
        b: `<div class="cols"><div>${lab('extends Thread')}
        ${cb(`class MyThread extends Thread {\n    public void run() { System.out.println("Running"); }\n}\nnew MyThread().start();`)}</div>
        <div>${lab('implements Runnable')}
        ${cb(`class Task implements Runnable {\n    public void run() { System.out.println("Task"); }\n}\nnew Thread(new Task()).start();`)}</div></div>`
      }
    ],
    examples: [{
      t: 'Running a Thread & Runnable',
      code: `class Worker extends Thread {
    public void run() {
        System.out.println("Worker thread running");
    }
}
class Task implements Runnable {
    public void run() {
        System.out.println("Runnable task running");
    }
}
public class Main {
    public static void main(String[] args) {
        Worker w = new Worker();
        w.start();
        Thread t = new Thread(new Task());
        t.start();
    }
}`
    }],
    predict: [{
      lv: 'b',
      code: `class MyT extends Thread {
    public void run() { System.out.println("Hello Thread"); }
}
public class Main {
    public static void main(String[] args) {
        MyT t = new MyT();
        t.start();
    }
}`,
      opts: ['Hello Thread', 'MyT', 'Nothing', 'Error'],
      ans: 'Hello Thread',
      why: 't.start() invokes the overridden run() method.'
    }],
    tryit: [{
      label: 'Task A · Basic',
      prompt: 'Create a class <code>Printer extends Thread</code> whose <code>run()</code> prints <code>Printing</code>, and call <code>start()</code> in <code>main</code>.',
      starter: `class Printer extends Thread {\n    // Override run()\n    \n}\npublic class Main {\n    public static void main(String[] args) {\n        Printer p = new Printer();\n        p.start();\n    }\n}`,
      tests: [{ label: 'Prints Printing', exact: 'Printing' }]
    }]
  },
  {
    id: 'c3_s2_2',
    title: 'Thread Priorities, Synchronization & Communication',
    sub: 'MIN_PRIORITY (1) to MAX_PRIORITY (10), synchronized methods, and wait()/notify().',
    notes: 'synchronized prevents race conditions by locking the object monitor.',
    slides: [{
      k: 'Concurrency', lv: 'a', t: 'Priorities, synchronized & Inter-Thread Communication',
      b: `<ul>
        <li><b>Priorities:</b> 1 (<code>MIN_PRIORITY</code>), 5 (<code>NORM_PRIORITY</code>), 10 (<code>MAX_PRIORITY</code>).</li>
        <li><b>Synchronization:</b> <code>synchronized void inc()</code> ensures only one thread enters at a time.</li>
        <li><b>Inter-thread communication:</b> <code>wait()</code>, <code>notify()</code>, and <code>notifyAll()</code> coordinate threads inside synchronized blocks.</li>
      </ul>`
    }],
    examples: [{
      t: 'Thread priority & synchronized counter',
      code: `class Counter {
    int count = 0;
    synchronized void increment() { count++; }
}
public class Main {
    public static void main(String[] args) {
        Thread t = new Thread();
        t.setPriority(10);
        System.out.println("Priority: " + t.getPriority());
        Counter c = new Counter();
        c.increment();
        c.increment();
        System.out.println("Count: " + c.count);
    }
}`
    }],
    predict: [{
      lv: 'b',
      code: `public class Main {
    public static void main(String[] args) {
        Thread t = new Thread();
        System.out.println(t.getPriority());
    }
}`,
      opts: ['5', '1', '10', '0'],
      ans: '5',
      why: 'The default priority of a new Thread (NORM_PRIORITY) is 5.'
    }],
    tryit: [{
      label: 'Task A · Basic',
      prompt: 'Set priority of <code>Thread t</code> to <code>8</code> and print <code>t.getPriority()</code>.',
      starter: `public class Main {\n    public static void main(String[] args) {\n        Thread t = new Thread();\n        // Set priority to 8 and print it\n        \n    }\n}`,
      tests: [{ label: 'Prints 8', exact: '8' }]
    }]
  }
];

const CH3_QUIZ_02 = [
  { q: 'Which method moves a newly created Thread to the RUNNABLE state?', o: ['run()', 'start()', 'sleep()', 'wait()'], a: 'start()' },
  { q: 'What is the default priority of a Java Thread?', o: ['1', '5', '10', '0'], a: '5' },
  { q: 'Which keyword ensures only one thread executes a method at a time?', o: ['volatile', 'synchronized', 'static', 'final'], a: 'synchronized' },
  { q: 'Which methods are used for inter-thread communication?', o: ['start/stop', 'wait/notify', 'sleep/wake', 'lock/unlock'], a: 'wait/notify' }
];

const CH3_SEC_03 = [{
  id: 'c3_p1',
  title: 'Practice Set · Exceptions & Threads',
  sub: 'Combine exception handling and thread creation.',
  practice: [{
    label: 'Problem 1 · Safe Division',
    prompt: 'Divide <code>100</code> by <code>0</code> inside <code>try</code>, catch <code>ArithmeticException</code> and print <code>Error handled</code>.',
    starter: `public class Main {\n    public static void main(String[] args) {\n        // Safe division\n        \n    }\n}`,
    tests: [{ label: 'Prints Error handled', exact: 'Error handled' }]
  }]
}];

const QUIZ_CH3 = [...CH3_QUIZ_01, ...CH3_QUIZ_02];
