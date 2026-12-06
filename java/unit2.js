// Chapter 2 (UNIT-II: Inheritance, Interfaces and Packages, Periods: 9, CO2)
const CH2_SEC_01 = [
  {
    id: 'c2_s1_1',
    title: 'Types of Inheritance',
    sub: 'Single, multilevel, and hierarchical inheritance in Java.',
    notes: 'Java does not support multiple inheritance with classes to avoid the Diamond Problem.',
    slides: [
      { k: 'Inheritance · Animated', lv: 'r', t: 'How Subclasses Inherit from Superclasses', b: `<div class="anim" data-anim="inheritChain"></div>` },
      {
        k: 'Types', lv: 'b', t: 'Inheritance Forms in Java',
        b: `<ul>
          <li><b>Single:</b> <code>B extends A</code></li>
          <li><b>Multilevel:</b> <code>C extends B</code>, <code>B extends A</code></li>
          <li><b>Hierarchical:</b> <code>B extends A</code> and <code>C extends A</code></li>
          <li><i>Multiple inheritance of classes is disallowed</i> (achieved via Interfaces).</li>
        </ul>`
      }
    ],
    examples: [{
      t: 'Multilevel inheritance example',
      code: `class Animal { void eat() { System.out.println("Eating..."); } }
class Mammal extends Animal { void walk() { System.out.println("Walking..."); } }
class Dog extends Mammal { void bark() { System.out.println("Barking..."); } }
public class Main {
    public static void main(String[] args) {
        Dog d = new Dog();
        d.eat(); d.walk(); d.bark();
    }
}`
    }],
    predict: [{
      lv: 'b',
      code: `class A { int x = 10; }
class B extends A { int y = 20; }
public class Main {
    public static void main(String[] args) {
        B obj = new B();
        System.out.println(obj.x + obj.y);
    }
}`,
      opts: ['30', '10', '20', 'Error'],
      ans: '30',
      why: 'B inherits field x = 10 from A and adds y = 20, so obj.x + obj.y = 30.'
    }],
    tryit: [{
      label: 'Task A · Basic',
      prompt: 'Make <code>Car extends Vehicle</code> and print <code>Driving</code> from <code>Car</code> after calling <code>start()</code> from <code>Vehicle</code>.',
      starter: `class Vehicle { void start() { System.out.println("Started"); } }\nclass Car extends Vehicle {\n    void drive() { System.out.println("Driving"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Car c = new Car();\n        // Call start() and drive()\n        \n    }\n}`,
      tests: [{ label: 'Prints Started and Driving', exact: 'Started\nDriving' }]
    }]
  },
  {
    id: 'c2_s1_2',
    title: 'is-a vs has-a Relationship',
    sub: 'Inheritance (is-a) vs Composition/Aggregation (has-a).',
    notes: 'Car is-a Vehicle (extends), while Car has-a Engine (field reference).',
    slides: [
      {
        k: 'Relationships', lv: 'b', t: 'is-a (Inheritance) vs has-a (Composition)',
        b: `<div class="cols"><div>${lab('is-a (extends)')}
        ${cb(`class Vehicle {}\nclass Bike extends Vehicle {} // Bike is-a Vehicle`)}</div>
        <div>${lab('has-a (field)')}
        ${cb(`class Engine { int hp = 120; }\nclass Car {\n    Engine eng = new Engine(); // Car has-a Engine\n}`)}</div></div>`
      }
    ],
    examples: [{
      t: 'Composition (has-a) in action',
      code: `class Address {
    String city;
    Address(String city) { this.city = city; }
}
class Student {
    String name;
    Address addr; // Student has-a Address
    Student(String name, Address addr) { this.name = name; this.addr = addr; }
    void show() { System.out.println(name + " from " + addr.city); }
}
public class Main {
    public static void main(String[] args) {
        Address a = new Address("Puducherry");
        Student s = new Student("Asha", a);
        s.show();
    }
}`
    }],
    predict: [{
      lv: 'b',
      code: `class Engine { int cc = 1500; }
class Car { Engine e = new Engine(); }
public class Main {
    public static void main(String[] args) {
        Car c = new Car();
        System.out.println(c.e.cc);
    }
}`,
      opts: ['1500', '0', 'null', 'Error'],
      ans: '1500',
      why: 'Car has-a Engine object e, so c.e.cc accesses Engine\'s cc field (1500).'
    }],
    tryit: [{
      label: 'Task A · Basic',
      prompt: 'Create a <code>Book</code> with an <code>Author</code> field (<code>has-a</code>) and print <code>author.name</code>.',
      starter: `class Author { String name = "Gosling"; }\nclass Book { Author author = new Author(); }\npublic class Main {\n    public static void main(String[] args) {\n        Book b = new Book();\n        // Print author name\n        \n    }\n}`,
      tests: [{ label: 'Prints Gosling', exact: 'Gosling' }]
    }]
  },
  {
    id: 'c2_s1_3',
    title: 'super & final Keywords',
    sub: 'Calling parent constructors/methods with super, and preventing changes with final.',
    notes: 'final variable = constant, final method = cannot override, final class = cannot extend.',
    slides: [
      {
        k: 'Keywords', lv: 'a', t: 'super vs final',
        b: `<ul>
          <li><code>super(args)</code> calls the parent class constructor.</li>
          <li><code>super.method()</code> calls the parent's overridden method.</li>
          <li><code>final</code> locks a variable (constant), method (no override), or class (no inheritance).</li>
        </ul>`
      }
    ],
    examples: [{
      t: 'Using super() and super.display()',
      code: `class Person {
    String name;
    Person(String name) { this.name = name; }
    void display() { System.out.println("Person: " + name); }
}
class Faculty extends Person {
    String dept;
    Faculty(String name, String dept) {
        super(name);
        this.dept = dept;
    }
    void display() {
        super.display();
        System.out.println("Dept: " + dept);
    }
}
public class Main {
    public static void main(String[] args) {
        Faculty f = new Faculty("Dr. JM", "AI&DS");
        f.display();
    }
}`
    }],
    predict: [{
      lv: 'a',
      code: `class Parent {
    Parent() { System.out.print("P "); }
}
class Child extends Parent {
    Child() { super(); System.out.print("C"); }
}
public class Main {
    public static void main(String[] args) {
        new Child();
    }
}`,
      opts: ['P C', 'C P', 'C', 'P'],
      ans: 'P C',
      why: 'super() runs Parent() first ("P "), then Child() prints "C".'
    }],
    tryit: [{
      label: 'Task A · Basic',
      prompt: 'Use <code>super(x)</code> in <code>Sub</code> constructor to initialize <code>Base.x</code> and print <code>s.x</code>.',
      starter: `class Base { int x; Base(int x) { this.x = x; } }\nclass Sub extends Base {\n    Sub(int x) { super(x); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Sub s = new Sub(55);\n        System.out.println(s.x);\n    }\n}`,
      tests: [{ label: 'Prints 55', exact: '55' }]
    }]
  },
  {
    id: 'c2_s1_4',
    title: 'Polymorphism: Overloading & Overriding',
    sub: 'Compile-time (overloading) vs runtime (overriding) polymorphism.',
    notes: 'Overloading = same name, different parameters. Overriding = same signature in subclass.',
    slides: [
      {
        k: 'Polymorphism', lv: 'a', t: 'Method Overloading vs Method Overriding',
        b: `<table class="t">
          <tr><th>Feature</th><th>Overloading</th><th>Overriding</th></tr>
          <tr><td>Binding</td><td>Compile-time (Static)</td><td>Runtime (Dynamic)</td></tr>
          <tr><td>Where</td><td>Same class</td><td>Subclass &amp; Superclass</td></tr>
          <tr><td>Parameters</td><td>Must differ</td><td>Must be identical</td></tr>
        </table>`
      }
    ],
    examples: [{
      t: 'Runtime polymorphism with method overriding',
      code: `class Shape {
    void draw() { System.out.println("Drawing Shape"); }
}
class Circle extends Shape {
    void draw() { System.out.println("Drawing Circle"); }
}
public class Main {
    static int add(int a, int b) { return a + b; }
    static int add(int a, int b, int c) { return a + b + c; }
    public static void main(String[] args) {
        Shape s = new Circle();
        s.draw();
        System.out.println("add(2,3)=" + add(2, 3));
        System.out.println("add(2,3,4)=" + add(2, 3, 4));
    }
}`
    }],
    predict: [{
      lv: 'r',
      code: `class A { void show() { System.out.println("A"); } }
class B extends A { void show() { System.out.println("B"); } }
public class Main {
    public static void main(String[] args) {
        A ref = new B();
        ref.show();
    }
}`,
      opts: ['B', 'A', 'AB', 'Error'],
      ans: 'B',
      why: 'Runtime polymorphism dispatches ref.show() to the actual object type B.'
    }],
    tryit: [{
      label: 'Task A · Basic',
      prompt: 'Override <code>sound()</code> in <code>Cat extends Animal</code> to print <code>Meow</code>.',
      starter: `class Animal { void sound() { System.out.println("..."); } }\nclass Cat extends Animal {\n    // Override sound()\n    \n}\npublic class Main {\n    public static void main(String[] args) {\n        Animal a = new Cat();\n        a.sound();\n    }\n}`,
      tests: [{ label: 'Prints Meow', exact: 'Meow' }]
    }]
  },
  {
    id: 'c2_s1_5',
    title: 'Abstract Class',
    sub: 'Partial abstraction with abstract methods and concrete subclasses.',
    notes: 'An abstract class cannot be instantiated directly with new.',
    slides: [
      {
        k: 'Abstraction', lv: 'b', t: 'Abstract Classes & Methods',
        b: `<p class="big">An <code>abstract</code> class can have both <b>abstract</b> methods (no body) and <b>concrete</b> methods.</p>
        ${cb(`abstract class Shape {\n    abstract double area();\n}\nclass Square extends Shape {\n    double s = 4;\n    double area() { return s * s; }\n}`)}`
      }
    ],
    examples: [{
      t: 'Abstract Shape & concrete Rectangle',
      code: `abstract class Shape {
    abstract double area();
}
class Rect extends Shape {
    double w, h;
    Rect(double w, double h) { this.w = w; this.h = h; }
    double area() { return w * h; }
}
public class Main {
    public static void main(String[] args) {
        Shape s = new Rect(5, 3);
        System.out.println("Area = " + s.area());
    }
}`
    }],
    predict: [{
      lv: 'b',
      code: `abstract class Base { abstract int val(); }
class Derived extends Base { int val() { return 42; } }
public class Main {
    public static void main(String[] args) {
        Base b = new Derived();
        System.out.println(b.val());
    }
}`,
      opts: ['42', '0', 'Compile error', 'null'],
      ans: '42',
      why: 'Derived implements val(), and Base reference b calls it polymorphically.'
    }],
    tryit: [{
      label: 'Task A · Basic',
      prompt: 'Extend <code>abstract class Bank { abstract int rate(); }</code> in <code>SBI</code> returning <code>7</code>, and print <code>b.rate()</code>.',
      starter: `abstract class Bank { abstract int rate(); }\nclass SBI extends Bank {\n    // Implement rate()\n    \n}\npublic class Main {\n    public static void main(String[] args) {\n        Bank b = new SBI();\n        System.out.println(b.rate());\n    }\n}`,
      tests: [{ label: 'Prints 7', exact: '7' }]
    }]
  }
];

const CH2_QUIZ_01 = [
  { q: 'Which keyword creates an is-a inheritance relationship in Java?', o: ['implements', 'extends', 'super', 'new'], a: 'extends' },
  { q: 'Which type of inheritance is NOT supported with Java classes?', o: ['Single', 'Multilevel', 'Hierarchical', 'Multiple'], a: 'Multiple' },
  { q: 'Which keyword prevents a method from being overridden?', o: ['static', 'final', 'abstract', 'private'], a: 'final' },
  { q: 'Method overriding is an example of which polymorphism?', o: ['Compile-time', 'Runtime', 'Operator', 'Template'], a: 'Runtime' },
  { q: 'Can you instantiate an abstract class directly with new?', o: ['Yes', 'No', 'Only with static', 'Only in main'], a: 'No' }
];

const CH2_SEC_02 = [
  {
    id: 'c2_s2_1',
    title: 'Defining & Implementing Interfaces',
    sub: '100% abstraction contracts using interface and implements.',
    notes: 'Interface methods are implicitly public abstract; fields are public static final.',
    slides: [{
      k: 'Interfaces', lv: 'b', t: 'Defining & Implementing an Interface',
      b: `${cb(`interface Printable {\n    void print();\n}\nclass Report implements Printable {\n    public void print() { System.out.println("Printing..."); }\n}`)}`
    }],
    examples: [{
      t: 'Printable interface implementation',
      code: `interface Printable {
    void print();
}
class Invoice implements Printable {
    public void print() {
        System.out.println("Invoice #101");
    }
}
public class Main {
    public static void main(String[] args) {
        Printable p = new Invoice();
        p.print();
    }
}`
    }],
    predict: [{
      lv: 'b',
      code: `interface Greet { void hi(); }
class Bot implements Greet {
    public void hi() { System.out.println("Hello!"); }
}
public class Main {
    public static void main(String[] args) {
        Greet g = new Bot();
        g.hi();
    }
}`,
      opts: ['Hello!', 'Greet', 'Compile error', 'Nothing'],
      ans: 'Hello!',
      why: 'Bot implements Greet and provides hi(), which runs via the Greet reference.'
    }],
    tryit: [{
      label: 'Task A · Basic',
      prompt: 'Implement <code>Playable</code> in <code>Guitar</code> so <code>play()</code> prints <code>Playing Guitar</code>.',
      starter: `interface Playable { void play(); }\nclass Guitar implements Playable {\n    // Implement play()\n    \n}\npublic class Main {\n    public static void main(String[] args) {\n        Playable p = new Guitar();\n        p.play();\n    }\n}`,
      tests: [{ label: 'Prints Playing Guitar', exact: 'Playing Guitar' }]
    }]
  },
  {
    id: 'c2_s2_2',
    title: 'Extending Interfaces & Multiple Inheritance',
    sub: 'A class can implement multiple interfaces; interfaces can extend interfaces.',
    notes: 'This is how Java achieves multiple inheritance of type safely.',
    slides: [{
      k: 'Multiple Inheritance', lv: 'a', t: 'Implementing Multiple Interfaces',
      b: `${cb(`interface Flyable { void fly(); }\ninterface Swimmable { void swim(); }\nclass Duck implements Flyable, Swimmable {\n    public void fly() { ... }\n    public void swim() { ... }\n}`)}`
    }],
    examples: [{
      t: 'Multiple interfaces on one class',
      code: `interface Reader { void read(); }
interface Writer { void write(); }
class FileTool implements Reader, Writer {
    public void read() { System.out.println("Reading"); }
    public void write() { System.out.println("Writing"); }
}
public class Main {
    public static void main(String[] args) {
        FileTool ft = new FileTool();
        ft.read();
        ft.write();
    }
}`
    }],
    predict: [{
      lv: 'a',
      code: `interface A { int x(); }
interface B extends A { int y(); }
class C implements B {
    public int x() { return 5; }
    public int y() { return 10; }
}
public class Main {
    public static void main(String[] args) {
        B obj = new C();
        System.out.println(obj.x() + obj.y());
    }
}`,
      opts: ['15', '5', '10', 'Error'],
      ans: '15',
      why: 'Interface B extends A, so C implements both x() and y(), returning 5 + 10 = 15.'
    }],
    tryit: [{
      label: 'Task A · Basic',
      prompt: 'Implement both <code>A</code> and <code>B</code> in <code>Demo</code> and print <code>100</code>.',
      starter: `interface A { int a(); }\ninterface B { int b(); }\nclass Demo implements A, B {\n    public int a() { return 40; }\n    public int b() { return 60; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Demo d = new Demo();\n        // Print d.a() + d.b()\n        \n    }\n}`,
      tests: [{ label: 'Prints 100', exact: '100' }]
    }]
  },
  {
    id: 'c2_s2_3',
    title: 'Interfaces vs Abstract Classes',
    sub: 'When to choose an interface over an abstract class.',
    notes: 'Use abstract class for shared state/code among closely related classes; interface for capabilities.',
    slides: [{
      k: 'Comparison', lv: 'a', t: 'Interfaces vs Abstract Classes',
      b: `<table class="t">
        <tr><th>Aspect</th><th>Abstract Class</th><th>Interface</th></tr>
        <tr><td>Keyword</td><td><code>extends</code> (single)</td><td><code>implements</code> (multiple)</td></tr>
        <tr><td>Fields</td><td>Instance + static</td><td><code>public static final</code> constants only</td></tr>
        <tr><td>Constructors</td><td>Yes</td><td>No</td></tr>
      </table>`
    }],
    examples: [{
      t: 'Polymorphic Payment interface',
      code: `interface Payment { void pay(int amt); }
class UPI implements Payment {
    public void pay(int amt) { System.out.println("Paid " + amt + " via UPI"); }
}
public class Main {
    public static void main(String[] args) {
        Payment p = new UPI();
        p.pay(500);
    }
}`
    }],
    predict: [{
      lv: 'b',
      code: `interface Config { int MAX = 100; }
public class Main {
    public static void main(String[] args) {
        System.out.println(Config.MAX);
    }
}`,
      opts: ['100', '0', 'Compile error', 'null'],
      ans: '100',
      why: 'Fields in an interface are implicitly public static final, so Config.MAX is 100.'
    }],
    tryit: [{
      label: 'Task A · Basic',
      prompt: 'Print <code>Limits.MIN + Limits.MAX</code> from interface <code>Limits</code>.',
      starter: `interface Limits { int MIN = 10; int MAX = 90; }\npublic class Main {\n    public static void main(String[] args) {\n        // Print Limits.MIN + Limits.MAX\n        \n    }\n}`,
      tests: [{ label: 'Prints 100', exact: '100' }]
    }]
  }
];

const CH2_QUIZ_02 = [
  { q: 'Which keyword is used by a class to use an interface?', o: ['extends', 'implements', 'import', 'package'], a: 'implements' },
  { q: 'How many interfaces can a single Java class implement?', o: ['Only 1', 'At most 2', 'Multiple (any number)', 'None'], a: 'Multiple (any number)' },
  { q: 'Can an interface have a constructor?', o: ['Yes', 'No', 'Only private', 'Only static'], a: 'No' },
  { q: 'Interface variables are implicitly:', o: ['private', 'public static final', 'protected', 'volatile'], a: 'public static final' }
];

const CH2_SEC_03 = [
  {
    id: 'c2_s3_1',
    title: 'Packages: Define, Create, Access & Import',
    sub: 'Organizing classes into namespaces and importing java.util / custom packages.',
    notes: 'Compile with javac -d . MyClass.java to generate the package folder structure.',
    slides: [{
      k: 'Packages', lv: 'b', t: 'Creating & Importing Packages',
      b: `<p class="big">A <b>package</b> groups related classes and prevents naming conflicts.</p>
      ${cb(`package college.it;\npublic class Student { ... }\n\n// In another file:\nimport college.it.Student;`)}`
    }],
    examples: [{
      t: 'Using java.util.Arrays via import',
      code: `import java.util.Arrays;
public class Main {
    public static void main(String[] args) {
        int[] a = {30, 10, 20};
        Arrays.sort(a);
        System.out.println(Arrays.toString(a));
    }
}`
    }],
    predict: [{
      lv: 'b',
      code: `import java.lang.Math;
public class Main {
    public static void main(String[] args) {
        System.out.println(Math.max(12, 25));
    }
}`,
      opts: ['25', '12', '37', 'Error'],
      ans: '25',
      why: 'java.lang is imported automatically, and Math.max(12, 25) returns 25.'
    }],
    tryit: [{
      label: 'Task A · Basic',
      prompt: 'Use <code>Math.sqrt(81)</code> and print the result.',
      starter: `public class Main {\n    public static void main(String[] args) {\n        // Print Math.sqrt(81)\n        \n    }\n}`,
      tests: [{ label: 'Prints 9.0', exact: '9.0' }]
    }]
  },
  {
    id: 'c2_s3_2',
    title: 'Autoboxing & Auto-unboxing',
    sub: 'Automatic conversion between primitives (int, double) and Wrapper classes (Integer, Double).',
    notes: 'Essential for Java Collections like ArrayList<Integer>, which only store objects.',
    slides: [{
      k: 'Wrappers · Animated', lv: 'r', t: 'Autoboxing & Auto-unboxing',
      b: `<div class="anim" data-anim="autoboxing"></div>`
    }],
    examples: [{
      t: 'Autoboxing & parsing with Integer',
      code: `public class Main {
    public static void main(String[] args) {
        int a = 42;
        Integer obj = a; // Autoboxing
        int b = obj;     // Auto-unboxing
        int parsed = Integer.parseInt("108");
        System.out.println("b=" + b + ", parsed=" + parsed);
    }
}`
    }],
    predict: [{
      lv: 'b',
      code: `public class Main {
    public static void main(String[] args) {
        Integer x = 25;
        int y = x + 5;
        System.out.println(y);
    }
}`,
      opts: ['30', '255', 'null', 'Error'],
      ans: '30',
      why: 'x is auto-unboxed to 25 before adding 5, giving 30.'
    }],
    tryit: [{
      label: 'Task A · Basic',
      prompt: 'Parse <code>"250"</code> using <code>Integer.parseInt</code>, add <code>50</code>, and print <code>300</code>.',
      starter: `public class Main {\n    public static void main(String[] args) {\n        String s = "250";\n        // Parse and add 50\n        \n    }\n}`,
      tests: [{ label: 'Prints 300', exact: '300' }]
    }]
  }
];

const CH2_QUIZ_03 = [
  { q: 'Which package is imported automatically in every Java program?', o: ['java.util', 'java.io', 'java.lang', 'java.sql'], a: 'java.lang' },
  { q: 'Converting int to Integer automatically is called:', o: ['Casting', 'Autoboxing', 'Auto-unboxing', 'Serialization'], a: 'Autoboxing' },
  { q: 'Which method converts "123" to primitive int?', o: ['Integer.parseInt("123")', 'String.toInt("123")', 'int("123")', 'Integer.cast("123")'], a: 'Integer.parseInt("123")' }
];

const CH2_SEC_04 = [{
  id: 'c2_p1',
  title: 'Practice Set · Inheritance & Interfaces',
  sub: 'Apply inheritance, overriding, and interfaces.',
  practice: [{
    label: 'Problem 1 · Interface Calculation',
    prompt: 'Implement <code>Calc</code> interface in <code>Adder</code> so <code>compute(15, 25)</code> returns <code>40</code> and print it.',
    starter: `interface Calc { int compute(int a, int b); }\nclass Adder implements Calc {\n    // Implement compute\n    \n}\npublic class Main {\n    public static void main(String[] args) {\n        Calc c = new Adder();\n        System.out.println(c.compute(15, 25));\n    }\n}`,
    tests: [{ label: 'Prints 40', exact: '40' }]
  }]
}];

const QUIZ_CH2 = [...CH2_QUIZ_01, ...CH2_QUIZ_02, ...CH2_QUIZ_03];
