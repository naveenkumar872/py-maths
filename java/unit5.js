// Chapter 5 (UNIT-V: GUI and JDBC, Periods: 9, CO5)
const CH5_SEC_01 = [
  {
    id: 'c5_s1_1',
    title: 'AWT Components, Controls & Event Handling',
    sub: 'Heavyweight AWT controls (Frame, Button, Label, TextField) and Delegation Event Model.',
    notes: 'AWT components depend on the native OS peer; Event Handling uses Event Source, Event Object, and Listener.',
    slides: [{
      k: 'AWT', lv: 'b', t: 'AWT Controls & Delegation Event Model',
      b: `<ul>
        <li><b>Controls:</b> <code>Frame</code>, <code>Button</code>, <code>Label</code>, <code>TextField</code>, <code>Checkbox</code>.</li>
        <li><b>Event Model:</b> Source (e.g. <code>Button</code>) → generates Event (<code>ActionEvent</code>) → handled by Listener (<code>ActionListener.actionPerformed()</code>).</li>
      </ul>`
    }],
    examples: [{
      t: 'Creating an AWT Frame with a Button',
      code: `import java.awt.*;
public class Main {
    public static void main(String[] args) {
        Frame f = new Frame("AWT App");
        f.setLayout(new FlowLayout());
        f.add(new Label("Name:"));
        f.add(new Button("Submit"));
        f.setSize(300, 200);
        f.setVisible(true);
    }
}`
    }],
    predict: [{
      lv: 'b',
      code: `import java.awt.*;
public class Main {
    public static void main(String[] args) {
        Frame f = new Frame("Demo");
        f.add(new Button("OK"));
        f.setVisible(true);
    }
}`,
      opts: ['[GUI Window "Demo" | Layout: BorderLayout | Components: Button("OK")]', 'OK', 'Demo', 'Error'],
      ans: '[GUI Window "Demo" | Layout: BorderLayout | Components: Button("OK")]',
      why: 'Frame defaults to BorderLayout and renders the added Button("OK") when setVisible(true) is called.'
    }],
    tryit: [{
      label: 'Task A · Basic',
      prompt: 'Create a <code>Frame("Login")</code>, add a <code>Button("Sign In")</code>, and call <code>setVisible(true)</code>.',
      starter: `import java.awt.*;\npublic class Main {\n    public static void main(String[] args) {\n        Frame f = new Frame("Login");\n        // Add Button("Sign In") and setVisible(true)\n        \n    }\n}`,
      tests: [{ label: 'Window contains Button("Sign In")', contains: ['Login', 'Button("Sign In")'] }]
    }]
  }
];

const CH5_QUIZ_01 = [
  { q: 'Which listener interface handles Button click events in AWT?', o: ['KeyListener', 'ActionListener', 'MouseListener', 'WindowListener'], a: 'ActionListener' },
  { q: 'What is the default LayoutManager for an AWT Frame?', o: ['FlowLayout', 'GridLayout', 'BorderLayout', 'CardLayout'], a: 'BorderLayout' }
];

const CH5_SEC_02 = [
  {
    id: 'c5_s2_1',
    title: 'Swing Components & Layout Management',
    sub: 'Lightweight JFrame, JButton, JLabel, JTextField, and FlowLayout / BorderLayout / GridLayout.',
    notes: 'Swing components start with J (JFrame, JButton) and are platform-independent (lightweight).',
    slides: [{
      k: 'Swing', lv: 'b', t: 'Swing vs AWT & Layout Managers',
      b: `<table class="t">
        <tr><th>Layout</th><th>Arrangement</th></tr>
        <tr><td><code>FlowLayout</code></td><td>Left-to-right row wrapping</td></tr>
        <tr><td><code>BorderLayout</code></td><td>5 regions: North, South, East, West, Center</td></tr>
        <tr><td><code>GridLayout</code></td><td>Equal-sized rows × columns grid</td></tr>
      </table>`
    }],
    examples: [{
      t: 'JFrame with FlowLayout & Swing controls',
      code: `import javax.swing.*;
import java.awt.*;
public class Main {
    public static void main(String[] args) {
        JFrame jf = new JFrame("Student Portal");
        jf.setLayout(new FlowLayout());
        jf.add(new JLabel("Roll No:"));
        jf.add(new JButton("Search"));
        jf.setSize(320, 180);
        jf.setVisible(true);
    }
}`
    }],
    predict: [{
      lv: 'b',
      code: `import javax.swing.*;
import java.awt.*;
public class Main {
    public static void main(String[] args) {
        JFrame f = new JFrame("Calc");
        f.setLayout(new GridLayout(2, 2));
        f.add(new JButton("1"));
        f.setVisible(true);
    }
}`,
      opts: ['[GUI Window "Calc" | Layout: GridLayout | Components: JButton("1")]', '1', 'Calc', 'Error'],
      ans: '[GUI Window "Calc" | Layout: GridLayout | Components: JButton("1")]',
      why: 'setLayout(new GridLayout(2, 2)) sets the layout manager to GridLayout.'
    }],
    tryit: [{
      label: 'Task A · Basic',
      prompt: 'Create a <code>JFrame("Quiz")</code> with <code>FlowLayout</code>, add <code>JButton("Start")</code>, and call <code>setVisible(true)</code>.',
      starter: `import javax.swing.*;\nimport java.awt.*;\npublic class Main {\n    public static void main(String[] args) {\n        JFrame jf = new JFrame("Quiz");\n        // Set FlowLayout, add JButton("Start"), setVisible(true)\n        \n    }\n}`,
      tests: [{ label: 'Window uses FlowLayout with Start button', contains: ['Quiz', 'FlowLayout', 'JButton("Start")'] }]
    }]
  }
];

const CH5_QUIZ_02 = [
  { q: 'Swing components are:', o: ['Heavyweight', 'Lightweight & platform-independent', 'OS-specific', 'Deprecated'], a: 'Lightweight & platform-independent' },
  { q: 'Which layout arranges components in 5 regions (North, South, East, West, Center)?', o: ['FlowLayout', 'GridLayout', 'BorderLayout', 'BoxLayout'], a: 'BorderLayout' }
];

const CH5_SEC_03 = [
  {
    id: 'c5_s3_1',
    title: 'JDBC Architecture & Driver Types',
    sub: 'JDBC API, DriverManager, and Types 1 to 4 (Type 4 Thin Pure-Java Driver).',
    notes: 'Type 4 (Thin Driver) communicates directly with the database using pure Java — fastest and most widely used.',
    slides: [
      { k: 'JDBC · Animated', lv: 'r', t: 'JDBC Execution Pipeline', b: `<div class="anim" data-anim="jdbcFlow"></div>` },
      {
        k: 'Drivers', lv: 'a', t: 'The 4 JDBC Driver Types',
        b: `<table class="t">
          <tr><th>Type</th><th>Name</th><th>Notes</th></tr>
          <tr><td>Type 1</td><td>JDBC-ODBC Bridge</td><td>Legacy, slow, removed in Java 8</td></tr>
          <tr><td>Type 2</td><td>Native-API Driver</td><td>Uses vendor C/C++ client libraries</td></tr>
          <tr><td>Type 3</td><td>Network Protocol Driver</td><td>Uses middleware application server</td></tr>
          <tr><td>Type 4</td><td>Thin Driver (Pure Java)</td><td>Direct socket to DB — standard in production</td></tr>
        </table>`
      }
    ],
    examples: [{
      t: 'Executing a SELECT query with JDBC',
      code: `import java.sql.*;
public class Main {
    public static void main(String[] args) throws SQLException {
        Connection con = DriverManager.getConnection("jdbc:mysql://localhost/it", "root", "");
        Statement st = con.createStatement();
        ResultSet rs = st.executeQuery("SELECT * FROM students");
        while (rs.next()) {
            System.out.println(rs.getInt("id") + " - " + rs.getString("name"));
        }
        con.close();
    }
}`
    }],
    predict: [{
      lv: 'b',
      code: `import java.sql.*;
public class Main {
    public static void main(String[] args) throws SQLException {
        Connection con = DriverManager.getConnection("jdbc:mysql://localhost/db", "u", "p");
        Statement st = con.createStatement();
        ResultSet rs = st.executeQuery("SELECT * FROM students");
        if (rs.next()) System.out.println(rs.getString("name"));
    }
}`,
      opts: ['Asha', '101', 'null', 'Error'],
      ans: 'Asha',
      why: 'rs.next() moves to the first row (101, Asha), and rs.getString("name") returns "Asha".'
    }],
    tryit: [{
      label: 'Task A · Basic',
      prompt: 'Connect via <code>DriverManager.getConnection(...)</code>, run <code>executeQuery("SELECT * FROM students")</code>, and print the first student\'s <code>marks</code> using <code>rs.getInt("marks")</code>.',
      starter: `import java.sql.*;\npublic class Main {\n    public static void main(String[] args) throws SQLException {\n        Connection con = DriverManager.getConnection("jdbc:mysql://localhost/it", "root", "");\n        Statement st = con.createStatement();\n        ResultSet rs = st.executeQuery("SELECT * FROM students");\n        if (rs.next()) {\n            // Print marks\n            \n        }\n    }\n}`,
      tests: [{ label: 'Prints 92', exact: '92' }]
    }]
  }
];

const CH5_QUIZ_03 = [
  { q: 'Which JDBC driver type is 100% Pure Java (Thin Driver)?', o: ['Type 1', 'Type 2', 'Type 3', 'Type 4'], a: 'Type 4' },
  { q: 'Which method executes a SELECT SQL query and returns a ResultSet?', o: ['executeUpdate()', 'executeQuery()', 'getConnection()', 'next()'], a: 'executeQuery()' },
  { q: 'Which class establishes the connection to a database?', o: ['Statement', 'ResultSet', 'DriverManager', 'JFrame'], a: 'DriverManager' }
];

const CH5_SEC_04 = [{
  id: 'c5_p1',
  title: 'Practice Set · GUI & JDBC',
  sub: 'Build a Swing window or query a JDBC ResultSet.',
  practice: [{
    label: 'Problem 1 · JDBC Row Count',
    prompt: 'Iterate through all rows of <code>ResultSet rs</code> with <code>while (rs.next())</code>, count them, and print the total count.',
    starter: `import java.sql.*;\npublic class Main {\n    public static void main(String[] args) throws SQLException {\n        Connection con = DriverManager.getConnection("jdbc:mysql://localhost/it", "root", "");\n        Statement st = con.createStatement();\n        ResultSet rs = st.executeQuery("SELECT * FROM students");\n        int count = 0;\n        // Count rows\n        \n        System.out.println(count);\n    }\n}`,
    tests: [{ label: 'Prints 3', exact: '3' }]
  }]
}];

const QUIZ_CH5 = [...CH5_QUIZ_01, ...CH5_QUIZ_02, ...CH5_QUIZ_03];
