// Interactive scene animations for Unit I: Introduction to Java
// Uses the same scene(), track(), play() engine as Day 3 Maths Lab.
const ANIMS = {
  jvmFlow(h) {
    const s = scene(h, 'Write Once, Run Anywhere: from .java source to output');
    const pipe = s.track({ w: 108, lbl: true, idx: false, min: 4 });
    s.code('Hello.java  →  javac  →  Hello.class  →  JVM  →  Output');
    s.stat('Stage', 'Source');
    s.cap('You write human-readable Java code in <code>Hello.java</code>.');
    play([
      [800, () => { pipe.push('Hello.java', 'Source'); s.stat('Stage', '1. Write'); }],
      [1700, () => { pipe.push('javac', 'JDK Tool'); s.code('javac Hello.java'); s.stat('Stage', '2. Compile'); s.cap('<b>JDK</b> provides <code>javac</code>, which compiles source into platform-independent bytecode.'); }],
      [1800, () => { pipe.push('Hello.class', 'Bytecode'); pipe.hl([2]); s.stat('Stage', '3. Bytecode'); s.cap('<code>Hello.class</code> contains <b>bytecode</b> — identical on Windows, Linux, and macOS.'); }],
      [1900, () => { pipe.clear(); pipe.push('JVM (JRE)', 'Runtime'); pipe.hl([3], 'ok'); s.code('java Hello'); s.stat('Stage', '4. Execute'); s.cap('<b>JVM</b> (inside JRE) loads, verifies, and JIT-compiles bytecode to native machine code!'); }]
    ]);
  },

  dataTypes(h) {
    const s = scene(h, 'Primitive types in memory: fixed box sizes & widening');
    const mem = s.track({ w: 86, lbl: true, idx: false, min: 5 });
    s.code('int marks = 85; double avg = marks;');
    s.stat('bytes', 0);
    s.cap('Each primitive type reserves a fixed number of bytes in memory.');
    play([
      [900, () => { mem.push('85', 'int (4B)'); mem.hl([0]); s.stat('bytes', 4); s.code('int marks = 85;'); s.cap('<code>int</code> uses <b>4 bytes</b> (32 bits) for whole numbers.'); }],
      [1700, () => { mem.push('85.0', 'double (8B)'); mem.hl([1], 'ok'); s.stat('bytes', 12); s.code('double avg = marks;   // implicit widening'); s.cap('<b>Widening:</b> <code>int</code> → <code>double</code> happens automatically with zero data loss.'); }],
      [1800, () => { mem.push("'A'", 'char (2B)'); s.stat('bytes', 14); s.code("char grade = 'A';"); s.cap('<code>char</code> uses <b>2 bytes</b> (Unicode UTF-16).'); }],
      [1800, () => { mem.push('true', 'boolean'); s.stat('bytes', '15'); s.code('boolean pass = true;'); s.cap('<code>boolean</code> stores only <code>true</code> or <code>false</code>.'); }],
      [1800, () => { mem.clear(); mem.hl([0]); s.code('int x = (int) 89.7;   // x = 89'); s.cap('<b>Narrowing</b> (<code>double → int</code>) needs an explicit cast <code>(int)</code> and truncates decimals.'); }]
    ]);
  },

  controlFlow(h) {
    const s = scene(h, 'Tracing a for-loop: sum of first 5 numbers');
    const arr = s.track({ w: 56, ptr: true, min: 5 });
    arr.set([1, 2, 3, 4, 5]);
    s.code('int sum = 0; for (int i = 1; i <= 5; i++) sum += i;');
    s.stat('i', '—');
    s.stat('sum', 0);
    s.cap('The loop variable <code>i</code> steps from 1 to 5, adding each value to <code>sum</code>.');
    let sum = 0;
    const steps = [];
    [1, 2, 3, 4, 5].forEach((val, idx) => {
      steps.push([1200, () => {
        sum += val;
        arr.clear(); arr.hl([idx]); arr.ptr(idx, `i=${val}`);
        s.stat('i', val); s.stat('sum', sum);
        s.code(`i = ${val} (<= 5 true) → sum = ${sum}`);
        s.cap(`Iteration ${val}: add <b>${val}</b> to sum → <b>${sum}</b>.`);
      }]);
    });
    steps.push([1500, () => {
      arr.clear(); arr.noptr();
      s.stat('i', 6);
      s.code('i = 6 (<= 5 false) → loop exits');
      s.cap('Condition <code>i &lt;= 5</code> becomes <b>false</b>. Final <code>sum = 15</code>.');
    }]);
    play(steps);
  },

  arrayBoxes(h) {
    const s = scene(h, 'Arrays in Java: fixed-size indexed memory blocks');
    const a = s.track({ w: 60, ptr: true, min: 5 });
    s.code('int[] marks = new int[5];');
    s.stat('marks.length', 5);
    s.cap('<code>new int[5]</code> allocates 5 contiguous slots initialized to <b>0</b>.');
    play([
      [900, () => { a.set([0, 0, 0, 0, 0]); }],
      [1500, () => { a.set([78, 0, 0, 0, 0]); a.hl([0]); a.ptr(0, 'marks[0]=78'); s.code('marks[0] = 78;'); s.cap('Index <b>0</b> is always the first element.'); }],
      [1500, () => { a.set([78, 85, 92, 0, 0]); a.clear(); a.hl([1, 2]); a.ptr(2, 'marks[2]=92'); s.code('marks[1] = 85; marks[2] = 92;'); s.cap('Indices run from <code>0</code> to <code>length - 1</code>.'); }],
      [1600, () => { a.set([78, 85, 92, 67, 88]); a.clear(); a.hl([4], 'ok'); a.ptr(4, 'marks[4]=88'); s.code('marks[3] = 67; marks[4] = 88;'); s.cap('Last valid index is <code>marks.length - 1 = 4</code>.'); }],
      [1700, () => { a.clear(); a.ptr(5, 'marks[5] → Error!', true); s.code('marks[5] = 99;  // ArrayIndexOutOfBoundsException'); s.cap('Accessing index 5 throws <b>ArrayIndexOutOfBoundsException</b>!'); }]
    ]);
  },

  oopObjects(h) {
    const s = scene(h, 'Class vs Objects: one blueprint, independent heap objects');
    const st = s.track({ w: 86, lbl: true, idx: false, min: 2, label: 'Stack (References)' });
    const hp = s.track({ w: 124, lbl: true, idx: false, min: 2, label: 'Heap (Objects)' });
    s.code('Student s1 = new Student(); Student s2 = new Student();');
    s.stat('Objects', 0);
    s.cap('A <b>class</b> is a blueprint; <code>new</code> creates separate objects on the Heap.');
    play([
      [1000, () => {
        st.push('ref#1', 's1'); hp.push('name: "Asha"', 'Student #1');
        st.hl([0]); hp.hl([0]); s.stat('Objects', 1);
        s.code('Student s1 = new Student(); s1.name = "Asha";');
        s.cap('<code>s1</code> holds a reference pointing to Student #1 on the Heap.');
      }],
      [1900, () => {
        st.clear(); hp.clear();
        st.push('ref#2', 's2'); hp.push('name: "Ravi"', 'Student #2');
        st.hl([1], 'ok'); hp.hl([1], 'ok'); s.stat('Objects', 2);
        s.code('Student s2 = new Student(); s2.name = "Ravi";');
        s.cap('<code>s2</code> points to a completely separate object — changing <code>s2</code> does not affect <code>s1</code>.');
      }],
      [1800, () => {
        st.clear(); hp.clear(); hp.hl([0]);
        s.code('s1.display();');
        s.cap('Calling <code>s1.display()</code> runs the method using Student #1\'s fields.');
      }]
    ]);
  },

  ctorStatic(h) {
    const s = scene(h, 'static (shared by class) vs this (per object)');
    const cls = s.track({ w: 96, lbl: true, idx: false, min: 1, label: 'Class Area (shared)' });
    const objs = s.track({ w: 114, lbl: true, idx: false, min: 3, label: 'Heap Objects (this.name)' });
    cls.push('0', 'static count');
    s.code('class Student { static int count = 0; String name; ... }');
    s.stat('count', 0);
    s.cap('<code>static int count</code> exists once in the Class Area, shared by all objects.');
    play([
      [1300, () => {
        objs.push('Asha', 's1'); cls.set(['1'], ['static count']); cls.hl([0]); objs.hl([0]);
        s.stat('count', 1); s.code('new Student("Asha");  // this.name="Asha", count++');
        s.cap('Constructor sets <code>this.name = "Asha"</code> and increments shared <code>count</code> to <b>1</b>.');
      }],
      [1800, () => {
        objs.push('Ravi', 's2'); cls.set(['2'], ['static count']); cls.hl([0]); objs.clear(); objs.hl([1]);
        s.stat('count', 2); s.code('new Student("Ravi");  // this.name="Ravi", count++');
        s.cap('<code>s2</code> gets its own <code>name</code>, while shared <code>count</code> becomes <b>2</b>.');
      }],
      [1800, () => {
        objs.push('Meena', 's3'); cls.set(['3'], ['static count']); cls.hl([0], 'ok'); objs.clear(); objs.hl([2], 'ok');
        s.stat('count', 3); s.code('System.out.println(Student.count);  // 3');
        s.cap('Access static members via the class name: <code>Student.count</code> is <b>3</b>.');
      }]
    ]);
  },

  gcSweep(h) {
    const s = scene(h, 'Garbage Collection: unreachable objects are reclaimed');
    const st = s.track({ w: 90, lbl: true, idx: false, min: 2, label: 'Stack' });
    const hp = s.track({ w: 110, lbl: true, idx: false, min: 2, label: 'Heap' });
    st.set(['→ Obj#1', '→ Obj#2'], ['s1', 's2']);
    hp.set(['Obj#1 ("A")', 'Obj#2 ("B")'], ['0x100', '0x200']);
    s.code('Student s1 = new Student("A"); Student s2 = new Student("B");');
    s.stat('Reachable', 2);
    s.cap('Both <code>Obj#1</code> and <code>Obj#2</code> are reachable from stack variables.');
    play([
      [1800, () => {
        st.set(['→ Obj#2', '→ Obj#2'], ['s1', 's2']);
        hp.hl([0], 'dim'); hp.hl([1], 'ok');
        s.stat('Reachable', 1);
        s.code('s1 = s2;   // Obj#1 has 0 references!');
        s.cap('<code>s1</code> now points to <code>Obj#2</code>. <code>Obj#1</code> is <b>unreachable</b> (eligible for GC).');
      }],
      [2000, () => {
        hp.removeAt(0);
        s.code('System.gc();   // Garbage Collector sweeps Obj#1');
        s.cap('The Garbage Collector automatically frees <code>Obj#1</code>\'s heap memory!');
      }]
    ]);
  },

  stringPool(h) {
    const s = scene(h, 'String (immutable) vs StringBuilder (mutable)');
    const pool = s.track({ w: 112, lbl: true, idx: false, min: 2, label: 'String Pool (Immutable)' });
    const sb = s.track({ w: 136, lbl: true, idx: false, min: 1, label: 'StringBuilder (Mutable)' });
    pool.push('"Java"', 's1');
    sb.push('"Java"', 'sb');
    s.code('String s1 = "Java"; StringBuilder sb = new StringBuilder("Java");');
    s.cap('Both start holding <code>"Java"</code>.');
    play([
      [1700, () => {
        pool.push('"Java 21"', 's2'); pool.hl([0], 'dim'); pool.hl([1]);
        s.code('String s2 = s1.concat(" 21");');
        s.cap('<b>String is immutable:</b> <code>concat()</code> creates a <b>new</b> String object; <code>s1</code> is unchanged.');
      }],
      [2000, () => {
        pool.clear(); sb.set(['"Java 21"'], ['sb']); sb.hl([0], 'ok'); sb.pop(0);
        s.code('sb.append(" 21");');
        s.cap('<b>StringBuilder is mutable:</b> <code>append()</code> modifies the <b>same</b> buffer in-place — fast in loops!');
      }]
    ]);
  },

  ifElseBranch(h) {
    const s = scene(h, 'Conditional branching: only one matching path executes');
    const paths = s.track({ w: 110, lbl: true, idx: false, min: 3 });
    paths.set(['marks >= 90', 'marks >= 75', 'else'], ['Branch 1', 'Branch 2', 'Fallback']);
    s.code('int marks = 82;');
    s.stat('marks', 82);
    s.cap('Java checks each condition from top to bottom and enters the <b>first</b> true branch.');
    play([
      [1300, () => { paths.hl([0], 'dim'); s.code('if (82 >= 90)  // false'); s.cap('82 &gt;= 90 is <b>false</b> — skip Branch 1.'); }],
      [1600, () => { paths.hl([1], 'ok'); s.code('else if (82 >= 75)  // true → Grade A'); s.stat('grade', 'A'); s.cap('82 &gt;= 75 is <b>true</b>! Execute Branch 2 and skip the remaining <code>else</code>.'); }],
      [1600, () => { paths.hl([2], 'dim'); s.cap('The <code>else</code> block is skipped.'); }]
    ]);
  },

  methodCall(h) {
    const s = scene(h, 'Method call: passing arguments & returning a value');
    const st = s.track({ w: 96, lbl: true, idx: false, min: 3 });
    s.code('int res = add(12, 8);');
    s.stat('res', '?');
    s.cap('<code>main()</code> calls <code>add(12, 8)</code>.');
    play([
      [1100, () => { st.push('a = 12', 'Param 1'); st.push('b = 8', 'Param 2'); st.hl([0, 1]); s.code('int add(int a, int b) { ... }'); s.cap('Arguments <b>12</b> and <b>8</b> are copied into parameters <code>a</code> and <code>b</code>.'); }],
      [1700, () => { st.push('20', 'return'); st.clear(); st.hl([2], 'ok'); s.stat('res', 20); s.code('return a + b;  // returns 20'); s.cap('<code>return</code> sends <b>20</b> back to <code>main()</code> into <code>res</code>.'); }]
    ]);
  },

  stringMethods(h) {
    const s = scene(h, 'Indexing characters in a String (0 to length - 1)');
    const ch = s.track({ w: 48, ptr: true, min: 4 });
    ch.set(["'J'", "'a'", "'v'", "'a'"]);
    s.code('String s = "Java";');
    s.stat('s.length()', 4);
    s.cap('A String is a sequence of <code>char</code> values starting at index <b>0</b>.');
    play([
      [1300, () => { ch.hl([1]); ch.ptr(1, "charAt(1)→'a'"); s.code("s.charAt(1)  // 'a'"); s.cap('<code>charAt(1)</code> returns <code>\'a\'</code>.'); }],
      [1700, () => { ch.clear(); ch.hl([1, 2], 'ok'); ch.ptr(2, 'substring(1,3)'); s.code('s.substring(1, 3)  // "av"'); s.cap('<code>substring(1, 3)</code> takes index 1 up to <b>before</b> 3 → <code>"av"</code>.'); }]
    ]);
  },

  inheritChain(h) {
    const s = scene(h, 'Inheritance hierarchy: Child inherits Parent fields & methods');
    const c = s.track({ w: 118, lbl: true, idx: false, min: 3 });
    s.code('class Dog extends Animal { ... }');
    s.cap('A subclass (<code>Dog</code>) extends a superclass (<code>Animal</code>) with an <b>is-a</b> relationship.');
    play([
      [900, () => { c.push('eat()', 'Animal (Parent)'); c.hl([0]); s.cap('<code>Animal</code> defines common behavior: <code>eat()</code>.'); }],
      [1700, () => { c.push('eat() + bark()', 'Dog (Child)'); c.hl([1], 'ok'); s.code('Dog d = new Dog(); d.eat(); d.bark();'); s.cap('<code>Dog</code> inherits <code>eat()</code> and adds <code>bark()</code>.'); }],
      [1700, () => { c.push('super.eat()', 'super keyword'); c.hl([2]); s.code('super.eat();'); s.cap('<code>super</code> accesses the parent class constructor, fields, or overridden methods.'); }]
    ]);
  },

  autoboxing(h) {
    const s = scene(h, 'Autoboxing (int → Integer) & Auto-unboxing (Integer → int)');
    const b = s.track({ w: 110, lbl: true, idx: false, min: 2 });
    s.code('int a = 42; Integer obj = a; int b = obj;');
    s.cap('Java automatically converts between primitives and their Wrapper classes.');
    play([
      [1000, () => { b.push('42', 'primitive int'); b.hl([0]); s.code('int a = 42;'); s.cap('<code>a</code> is a raw 4-byte primitive value.'); }],
      [1700, () => { b.push('Integer(42)', 'Wrapper Object'); b.hl([1], 'ok'); s.code('Integer obj = a;  // Autoboxing'); s.cap('<b>Autoboxing:</b> compiler wraps <code>42</code> into an <code>Integer</code> object (for Collections).'); }],
      [1700, () => { b.clear(); b.hl([0], 'ok'); s.code('int b = obj;      // Auto-unboxing'); s.cap('<b>Auto-unboxing:</b> compiler extracts <code>42</code> back into primitive <code>int</code>.'); }]
    ]);
  },

  exceptionFlow(h) {
    const s = scene(h, 'Exception handling: try → catch → finally');
    const st = s.track({ w: 110, lbl: true, idx: false, min: 3 });
    st.set(['try { 10 / 0 }', 'catch (Arithmetic)', 'finally { cleanup }'], ['Step 1', 'Step 2', 'Step 3']);
    s.code('try { int x = 10 / 0; } catch (ArithmeticException e) { ... } finally { ... }');
    s.cap('Normal execution enters the <code>try</code> block.');
    play([
      [1200, () => { st.hl([0]); s.code('int x = 10 / 0;  // throws ArithmeticException!'); s.cap('Division by zero throws an <b>ArithmeticException</b> — rest of <code>try</code> is skipped.'); }],
      [1700, () => { st.clear(); st.hl([1], 'ok'); s.code('catch (ArithmeticException e) { ... }'); s.cap('JVM jumps to the matching <code>catch</code> block to handle the error gracefully.'); }],
      [1700, () => { st.clear(); st.hl([2], 'ok'); s.code('finally { System.out.println("Done"); }'); s.cap('<code>finally</code> <b>always</b> executes whether an exception occurred or not.'); }]
    ]);
  },

  threadCycle(h) {
    const s = scene(h, 'Thread Life Cycle in Java');
    const st = s.track({ w: 98, ptr: true, idx: false, min: 5 });
    st.set(['NEW', 'RUNNABLE', 'RUNNING', 'WAITING', 'TERMINATED']);
    s.code('Thread t = new Thread(); t.start();');
    s.stat('State', 'NEW');
    s.cap('A newly created <code>Thread</code> starts in the <b>NEW</b> state.');
    play([
      [1200, () => { st.hl([0]); st.ptr(0, 'new Thread()'); }],
      [1500, () => { st.clear(); st.hl([1]); st.ptr(1, 't.start()'); s.stat('State', 'RUNNABLE'); s.code('t.start();'); s.cap('<code>start()</code> moves the thread to <b>RUNNABLE</b>, ready for CPU scheduling.'); }],
      [1500, () => { st.clear(); st.hl([2], 'ok'); st.ptr(2, 'run()'); s.stat('State', 'RUNNING'); s.cap('Scheduler picks the thread → <b>RUNNING</b> executes <code>run()</code>.'); }],
      [1500, () => { st.clear(); st.hl([3]); st.ptr(3, 'wait()/sleep()'); s.stat('State', 'WAITING'); s.cap('<code>wait()</code> or <code>sleep()</code> pauses it until notified/timed out.'); }],
      [1500, () => { st.clear(); st.hl([4], 'dim'); st.ptr(4, 'done'); s.stat('State', 'TERMINATED'); s.cap('When <code>run()</code> finishes, the thread enters <b>TERMINATED</b>.'); }]
    ]);
  },

  collectionsAnim(h) {
    const s = scene(h, 'Collections: ArrayList (ordered) vs HashSet (unique)');
    const lst = s.track({ w: 68, lbl: true, idx: false, min: 4, label: 'ArrayList (allows duplicates)' });
    const set = s.track({ w: 68, lbl: true, idx: false, min: 3, label: 'HashSet (unique only)' });
    s.code('Adding: "Java", "Python", "Java"');
    s.cap('Both start empty.');
    play([
      [1000, () => { lst.push('Java'); set.push('Java'); s.cap('Add <code>"Java"</code> → added to both.'); }],
      [1400, () => { lst.push('Python'); set.push('Python'); s.cap('Add <code>"Python"</code> → added to both.'); }],
      [1500, () => { lst.push('Java'); lst.hl([2]); set.hl([0], 'ok'); s.stat('List size', 3); s.stat('Set size', 2); s.cap('Add <code>"Java"</code> again → <code>ArrayList</code> keeps the duplicate; <code>HashSet</code> ignores it!'); }]
    ]);
  },

  streamFlow(h) {
    const s = scene(h, 'I/O Streams: writing bytes/chars to a file and reading back');
    const buf = s.track({ w: 108, lbl: true, idx: false, min: 3 });
    s.code('FileWriter fw = new FileWriter("notes.txt");');
    s.cap('Output streams push data from your Java program to a destination file.');
    play([
      [1000, () => { buf.push('Program', 'Memory'); buf.hl([0]); }],
      [1500, () => { buf.push('FileWriter', 'Stream'); buf.hl([1]); s.code('fw.write("Java IO"); fw.close();'); s.cap('<code>FileWriter</code> writes character data into <code>notes.txt</code>.'); }],
      [1500, () => { buf.push('notes.txt', 'Disk File'); buf.hl([2], 'ok'); s.code('FileReader fr = new FileReader("notes.txt");'); s.cap('<code>FileReader</code> reads those characters back one by one until <code>-1</code> (EOF).'); }]
    ]);
  },

  jdbcFlow(h) {
    const s = scene(h, 'JDBC Architecture: connecting Java to a Database');
    const p = s.track({ w: 108, lbl: true, idx: false, min: 4 });
    s.code('DriverManager → Connection → Statement → ResultSet');
    s.cap('JDBC provides a standard API for Java applications to talk to any relational database.');
    play([
      [900, () => { p.push('Java App', '1. Code'); }],
      [1400, () => { p.push('DriverManager', '2. Driver'); p.hl([1]); s.code('Connection con = DriverManager.getConnection(url, user, pass);'); }],
      [1500, () => { p.push('Statement', '3. SQL'); p.hl([2]); s.code('ResultSet rs = st.executeQuery("SELECT * FROM students");'); }],
      [1500, () => { p.push('ResultSet', '4. Rows'); p.hl([3], 'ok'); s.code('while (rs.next()) { ... }'); s.cap('<code>ResultSet</code> iterates row by row through the query results!'); }]
    ]);
  }
};
