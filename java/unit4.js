// Chapter 4 (UNIT-IV: Collections and I/O Streams, Periods: 9, CO4)
const CH4_SEC_01 = [
  {
    id: 'c4_s1_1',
    title: 'List: ArrayList & LinkedList',
    sub: 'Ordered, index-based collections that allow duplicate elements.',
    notes: 'ArrayList is fast for random access (get); LinkedList is fast for insertions/deletions at ends.',
    slides: [
      { k: 'Collections · Animated', lv: 'r', t: 'ArrayList (Ordered) vs HashSet (Unique)', b: `<div class="anim" data-anim="collectionsAnim"></div>` },
      {
        k: 'List Implementations', lv: 'b', t: 'ArrayList vs LinkedList',
        b: `<table class="t">
          <tr><th>Class</th><th>Backing Structure</th><th>Best for</th></tr>
          <tr><td><code>ArrayList</code></td><td>Dynamic resizable array</td><td>Fast random access <code>get(i)</code></td></tr>
          <tr><td><code>LinkedList</code></td><td>Doubly-linked nodes</td><td>Frequent add/remove at ends</td></tr>
        </table>`
      }
    ],
    examples: [{
      t: 'ArrayList add, get, remove & sort',
      code: `import java.util.*;
public class Main {
    public static void main(String[] args) {
        ArrayList<String> list = new ArrayList<>();
        list.add("Java");
        list.add("Python");
        list.add("C++");
        Collections.sort(list);
        System.out.println("Sorted: " + list);
        System.out.println("First: " + list.get(0));
    }
}`
    }],
    predict: [{
      lv: 'b',
      code: `import java.util.*;
public class Main {
    public static void main(String[] args) {
        ArrayList<Integer> a = new ArrayList<>();
        a.add(10); a.add(20); a.add(10);
        System.out.println(a.size());
    }
}`,
      opts: ['3', '2', '1', 'Error'],
      ans: '3',
      why: 'ArrayList allows duplicate elements, so adding 10 twice gives size 3.'
    }],
    tryit: [{
      label: 'Task A · Basic',
      prompt: 'Create an <code>ArrayList</code>, add <code>"IT"</code> and <code>"CSE"</code>, and print <code>list.size()</code>.',
      starter: `import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        ArrayList<String> list = new ArrayList<>();\n        // Add IT, CSE and print size\n        \n    }\n}`,
      tests: [{ label: 'Prints 2', exact: '2' }]
    }]
  },
  {
    id: 'c4_s1_2',
    title: 'Set: HashSet & TreeSet',
    sub: 'Unordered vs sorted collections that store only unique elements.',
    notes: 'HashSet uses hashing (O(1)); TreeSet keeps elements in sorted ascending order.',
    slides: [{
      k: 'Set', lv: 'b', t: 'HashSet vs TreeSet',
      b: `<ul>
        <li><b>HashSet:</b> No duplicates, no guaranteed order.</li>
        <li><b>TreeSet:</b> No duplicates, automatically sorted in natural ascending order.</li>
      </ul>`
    }],
    examples: [{
      t: 'TreeSet automatically sorts & deduplicates',
      code: `import java.util.*;
public class Main {
    public static void main(String[] args) {
        TreeSet<Integer> ts = new TreeSet<>();
        ts.add(30); ts.add(10); ts.add(20); ts.add(10);
        System.out.println("TreeSet: " + ts);
    }
}`
    }],
    predict: [{
      lv: 'b',
      code: `import java.util.*;
public class Main {
    public static void main(String[] args) {
        HashSet<String> s = new HashSet<>();
        s.add("A"); s.add("B"); s.add("A");
        System.out.println(s.size());
    }
}`,
      opts: ['2', '3', '1', 'Error'],
      ans: '2',
      why: 'HashSet ignores duplicate "A", so only 2 unique elements remain.'
    }],
    tryit: [{
      label: 'Task A · Basic',
      prompt: 'Add <code>50, 10, 30, 10</code> to a <code>TreeSet</code> and print it.',
      starter: `import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        TreeSet<Integer> ts = new TreeSet<>();\n        // Add elements and print ts\n        \n    }\n}`,
      tests: [{ label: 'Prints [10, 30, 50]', exact: '[10, 30, 50]' }]
    }]
  },
  {
    id: 'c4_s1_3',
    title: 'Map (HashMap), Stack & Queue',
    sub: 'Key-value pairs (HashMap), LIFO (Stack), and FIFO (Queue).',
    notes: 'Stack = Last-In First-Out (push/pop); Queue = First-In First-Out (offer/poll).',
    slides: [{
      k: 'Data Structures', lv: 'a', t: 'HashMap, Stack & Queue',
      b: `<table class="t">
        <tr><th>Structure</th><th>Principle</th><th>Key Methods</th></tr>
        <tr><td><code>HashMap</code></td><td>Key → Value</td><td><code>put(k, v)</code>, <code>get(k)</code></td></tr>
        <tr><td><code>Stack</code></td><td>LIFO</td><td><code>push(x)</code>, <code>pop()</code>, <code>peek()</code></td></tr>
        <tr><td><code>Queue</code></td><td>FIFO</td><td><code>offer(x)</code>, <code>poll()</code></td></tr>
      </table>`
    }],
    examples: [{
      t: 'HashMap & Stack operations',
      code: `import java.util.*;
public class Main {
    public static void main(String[] args) {
        HashMap<String, Integer> marks = new HashMap<>();
        marks.put("Asha", 92);
        marks.put("Ravi", 85);
        System.out.println("Asha: " + marks.get("Asha"));
        Stack<Integer> st = new Stack<>();
        st.push(10); st.push(20);
        System.out.println("Popped: " + st.pop());
    }
}`
    }],
    predict: [{
      lv: 'b',
      code: `import java.util.*;
public class Main {
    public static void main(String[] args) {
        Stack<String> s = new Stack<>();
        s.push("First");
        s.push("Second");
        System.out.println(s.pop());
    }
}`,
      opts: ['Second', 'First', 'null', 'Error'],
      ans: 'Second',
      why: 'Stack is LIFO (Last-In First-Out), so "Second" is popped first.'
    }],
    tryit: [{
      label: 'Task A · Basic',
      prompt: 'Put <code>"Java" -> 100</code> into a <code>HashMap</code> and print <code>map.get("Java")</code>.',
      starter: `import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        HashMap<String, Integer> map = new HashMap<>();\n        // Put Java->100 and print it\n        \n    }\n}`,
      tests: [{ label: 'Prints 100', exact: '100' }]
    }]
  },
  {
    id: 'c4_s1_4',
    title: 'Lambda Expressions',
    sub: 'Concise anonymous functions introduced in Java 8: (params) -> body.',
    notes: 'Commonly used with Collections forEach() and functional interfaces.',
    slides: [{
      k: 'Java 8', lv: 'a', t: 'Lambda Syntax: (args) -> expression',
      b: `${cb(`ArrayList<Integer> nums = new ArrayList<>();\nnums.add(10); nums.add(20);\nnums.forEach(n -> System.out.println(n * 2));`)}`
    }],
    examples: [{
      t: 'Iterating an ArrayList with a Lambda',
      code: `import java.util.*;
public class Main {
    public static void main(String[] args) {
        ArrayList<Integer> nums = new ArrayList<>();
        nums.add(2); nums.add(4); nums.add(6);
        nums.forEach(n -> System.out.println(n * n));
    }
}`
    }],
    predict: [{
      lv: 'a',
      code: `import java.util.*;
public class Main {
    public static void main(String[] args) {
        ArrayList<String> list = new ArrayList<>();
        list.add("Hi"); list.add("Java");
        list.forEach(s -> System.out.print(s + "! "));
    }
}`,
      opts: ['Hi! Java! ', 'Hi Java', 's! s! ', 'Error'],
      ans: 'Hi! Java! ',
      why: 'The lambda runs for each element in list, printing "Hi! " then "Java! ".'
    }],
    tryit: [{
      label: 'Task A · Basic',
      prompt: 'Use <code>nums.forEach(n -> System.out.println(n + 1));</code> on <code>[10, 20]</code>.',
      starter: `import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        ArrayList<Integer> nums = new ArrayList<>();\n        nums.add(10); nums.add(20);\n        // Use forEach with lambda\n        \n    }\n}`,
      tests: [{ label: 'Prints 11 and 21', exact: '11\n21' }]
    }]
  }
];

const CH4_QUIZ_01 = [
  { q: 'Which collection does NOT allow duplicate elements and sorts them?', o: ['ArrayList', 'HashSet', 'TreeSet', 'LinkedList'], a: 'TreeSet' },
  { q: 'Which data structure follows LIFO (Last-In First-Out)?', o: ['Queue', 'Stack', 'HashMap', 'TreeSet'], a: 'Stack' },
  { q: 'Which method adds a key-value pair to a HashMap?', o: ['add()', 'put()', 'push()', 'insert()'], a: 'put()' },
  { q: 'Which arrow token defines a Lambda expression in Java 8?', o: ['=>', '->', '::', '<-'], a: '->' }
];

const CH4_SEC_02 = [
  {
    id: 'c4_s2_1',
    title: 'Byte Streams & Character Streams',
    sub: 'FileInputStream/FileOutputStream (8-bit bytes) vs FileReader/FileWriter (16-bit Unicode chars).',
    notes: 'Byte streams handle binary files (images, audio); Character streams handle text files.',
    slides: [
      { k: 'I/O · Animated', lv: 'r', t: 'Writing & Reading Files with Streams', b: `<div class="anim" data-anim="streamFlow"></div>` },
      {
        k: 'Comparison', lv: 'b', t: 'Byte Streams vs Character Streams',
        b: `<table class="t">
          <tr><th>Stream Type</th><th>Unit</th><th>Classes</th></tr>
          <tr><td>Byte Streams</td><td>8-bit bytes</td><td><code>FileInputStream</code>, <code>FileOutputStream</code></td></tr>
          <tr><td>Character Streams</td><td>16-bit chars</td><td><code>FileReader</code>, <code>FileWriter</code></td></tr>
        </table>`
      }
    ],
    examples: [{
      t: 'Writing & reading text with FileWriter and FileReader',
      code: `import java.io.*;
public class Main {
    public static void main(String[] args) throws IOException {
        FileWriter fw = new FileWriter("notes.txt");
        fw.write("Java IO");
        fw.close();

        FileReader fr = new FileReader("notes.txt");
        int ch;
        while ((ch = fr.read()) != -1) {
            System.out.print((char) ch);
        }
        fr.close();
    }
}`
    }],
    predict: [{
      lv: 'b',
      code: `import java.io.*;
public class Main {
    public static void main(String[] args) throws IOException {
        FileOutputStream fos = new FileOutputStream("a.txt");
        fos.write(65);
        fos.close();
        FileInputStream fis = new FileInputStream("a.txt");
        System.out.println((char) fis.read());
        fis.close();
    }
}`,
      opts: ['A', '65', '-1', 'Error'],
      ans: 'A',
      why: '65 is the ASCII code for \'A\'. Casting fis.read() to (char) prints A.'
    }],
    tryit: [{
      label: 'Task A · Basic',
      prompt: 'Write <code>"SMVEC"</code> to <code>"dept.txt"</code> using <code>FileWriter</code>, then read and print it using <code>FileReader</code>.',
      starter: `import java.io.*;\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        FileWriter fw = new FileWriter("dept.txt");\n        fw.write("SMVEC");\n        fw.close();\n        // Read with FileReader and print\n        \n    }\n}`,
      tests: [{ label: 'Prints SMVEC', exact: 'SMVEC' }]
    }]
  }
];

const CH4_QUIZ_02 = [
  { q: 'Which class is a Character Output Stream?', o: ['FileOutputStream', 'FileInputStream', 'FileWriter', 'FileReader'], a: 'FileWriter' },
  { q: 'What does FileReader.read() return at End Of File (EOF)?', o: ['0', 'null', '-1', 'false'], a: '-1' },
  { q: 'Which streams are best for reading/writing binary files like images?', o: ['Byte Streams', 'Character Streams', 'PrintWriter', 'Scanner'], a: 'Byte Streams' }
];

const CH4_SEC_03 = [{
  id: 'c4_p1',
  title: 'Practice Set · Collections & I/O',
  sub: 'Combine ArrayList and HashMap in a mini program.',
  practice: [{
    label: 'Problem 1 · HashMap Lookup',
    prompt: 'Store <code>"IT" -> 120</code> in a <code>HashMap</code> and print <code>map.get("IT")</code>.',
    starter: `import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        HashMap<String, Integer> map = new HashMap<>();\n        // Put IT -> 120 and print\n        \n    }\n}`,
    tests: [{ label: 'Prints 120', exact: '120' }]
  }]
}];

const QUIZ_CH4 = [...CH4_QUIZ_01, ...CH4_QUIZ_02];
