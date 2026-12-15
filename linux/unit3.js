// UNIT III – Inter Process Communication and Socket Programming
// Complete implementation with 19 topics following exact syllabus

// CHAPTER 8: IPC Fundamentals and Critical Section (3 topics)
const SEC_08 = [
  // Topic 1: Inter Process Communication
  {
    id: 's8_1',
    title: 'Inter Process Communication',
    sub: 'Concept of IPC, need for IPC, types of IPC.',
    notes: 'Explain why processes need to communicate and the different IPC mechanisms available.',
    slides: [
      {
        k: 'Introduction', lv: 'b', t: 'What is Inter Process Communication?',
        b: `<p class="big"><b>Inter Process Communication (IPC)</b> is a mechanism that allows processes to exchange data and synchronize their actions.</p>
        <ul>
          <li><b>Independent Processes:</b> Do not affect or be affected by other processes</li>
          <li><b>Cooperating Processes:</b> Can affect or be affected by other processes</li>
          <li><b>IPC:</b> Enables cooperating processes to communicate and coordinate</li>
        </ul>`
      },
      {
        k: 'Need', lv: 'b', t: 'Why IPC is Needed',
        b: `<div class="note d"><b>Reasons for IPC</b></div>
        <ul>
          <li><b>Information Sharing:</b> Multiple processes may need same data</li>
          <li><b>Computation Speedup:</b> Break task into subtasks running in parallel</li>
          <li><b>Modularity:</b> Divide system into separate processes/modules</li>
          <li><b>Convenience:</b> User may work on many tasks simultaneously</li>
        </ul>
        <div class="note k">Example: Browser (UI process) ↔ Render engine ↔ Network process</div>`
      },
      {
        k: 'Types', lv: 'b', t: 'Types of IPC Mechanisms',
        b: `<table class="t">
          <tr><th>Mechanism</th><th>Type</th><th>Use Case</th></tr>
          <tr><td><b>Shared Memory</b></td><td>Fast, direct access</td><td>Large data transfer</td></tr>
          <tr><td><b>Message Passing</b></td><td>Kernel-mediated</td><td>Small messages, distributed systems</td></tr>
          <tr><td><b>Pipes</b></td><td>Unidirectional stream</td><td>Parent-child communication</td></tr>
          <tr><td><b>Sockets</b></td><td>Network communication</td><td>Distributed systems</td></tr>
          <tr><td><b>Signals</b></td><td>Asynchronous notifications</td><td>Event notification</td></tr>
        </table>`
      }
    ],
    explore: [
      {
        title: 'IPC Communication Flow',
        desc: 'Visualize how two processes communicate using different IPC mechanisms.',
        init: 'initIPCFlow',
        controls: [
          { label: 'Show Shared Memory', action: 'showSharedMemory' },
          { label: 'Show Message Passing', action: 'showMessagePassing' },
          { label: 'Reset', action: 'resetIPCFlow' }
        ]
      }
    ],
    predict: [
      {
        lv: 'b',
        question: 'Which IPC mechanism is fastest for large data transfer?',
        opts: ['Message Passing', 'Pipes', 'Shared Memory', 'Sockets'],
        ans: 'Shared Memory',
        why: 'Shared memory is fastest because processes directly access the same memory region without kernel intervention for each access.',
        detail: 'Message passing requires kernel involvement for each message, making it slower but more portable across systems.'
      }
    ],
    tryit: [
      {
        type: 'match',
        label: 'Task A · IPC Mechanisms',
        prompt: 'Match each IPC mechanism with its characteristic.',
        items: [
          { left: 'Shared Memory', right: 'Fastest, direct memory access' },
          { left: 'Message Passing', right: 'Kernel-mediated communication' },
          { left: 'Pipes', right: 'Unidirectional byte stream' },
          { left: 'Sockets', right: 'Network-based communication' }
        ]
      }
    ]
  },

  // Topic 2: Race Condition
  {
    id: 's8_2',
    title: 'Race Condition',
    sub: 'Definition, examples, impact on shared resources.',
    notes: 'Explain race conditions with classic examples like bank account updates.',
    slides: [
      {
        k: 'Definition', lv: 'b', t: 'What is a Race Condition?',
        b: `<p><b>Race Condition</b> occurs when multiple processes access and manipulate shared data concurrently, and the outcome depends on the particular order of execution.</p>
        <div class="note m"><b>Problem:</b> Non-deterministic behavior - same input may produce different outputs</div>
        <ul>
          <li><b>Shared Resource:</b> Data accessed by multiple processes</li>
          <li><b>Concurrent Access:</b> Processes access simultaneously</li>
          <li><b>No Synchronization:</b> No mechanism to coordinate access</li>
        </ul>`
      },
      {
        k: 'Example', lv: 'b', t: 'Classic Example: Bank Account',
        b: `<div class="note d"><b>Scenario: Joint Bank Account</b></div>
        <p>Balance = $100. Person A and Person B each try to withdraw $60 simultaneously.</p>
        <pre class="cb">Process A:         Process B:
1. Read balance    1. Read balance
   ($100)             ($100)
2. Check >= $60    2. Check >= $60
   (Yes)              (Yes)
3. Withdraw $60    3. Withdraw $60
4. Balance = $40   4. Balance = $40</pre>
        <div class="note m"><b>Result:</b> Both withdraw successfully, but balance shows $40 instead of -$20!</div>`
      },
      {
        k: 'Impact', lv: 'r', t: 'Impact of Race Conditions',
        b: `<ul>
          <li><b>Data Corruption:</b> Shared data becomes inconsistent</li>
          <li><b>Lost Updates:</b> One process's changes overwritten by another</li>
          <li><b>Incorrect Results:</b> Computation produces wrong output</li>
          <li><b>System Instability:</b> Crashes, deadlocks, hangs</li>
        </ul>
        <div class="note k">Solution: Use synchronization mechanisms (locks, semaphores, monitors)</div>`
      }
    ],
    explore: [
      {
        title: 'Race Condition Simulation',
        desc: 'Watch two processes racing to update a shared counter without synchronization.',
        init: 'initRaceCondition',
        controls: [
          { label: 'Run Without Sync', action: 'runWithoutSync' },
          { label: 'Run With Lock', action: 'runWithLock' },
          { label: 'Reset', action: 'resetRaceCondition' }
        ]
      }
    ],
    predict: [
      {
        lv: 'b',
        question: 'Two processes increment a shared counter (initially 0) 1000 times each. Without synchronization, what is the most likely result?',
        opts: ['Exactly 2000', 'Less than 2000', 'More than 2000', 'Program crashes'],
        ans: 'Less than 2000',
        why: 'Race condition causes lost updates. When both read the same value, increment it, and write back, one increment is lost.',
        detail: 'Example: Both read 5, both compute 6, both write 6. The counter increases by 1 instead of 2.'
      }
    ],
    tryit: [
      {
        type: 'scenario',
        label: 'Task A · Identify Race Condition',
        prompt: 'Explain why this code has a race condition if two threads execute it simultaneously on shared variable count:\ncount = count + 1\nDescribe the problem and suggest a solution.',
        model: 'Problem: "count + 1" is not atomic. It has 3 steps: (1) Read count, (2) Add 1, (3) Write back. If Thread A reads count=5, then Thread B reads count=5, both compute 6 and write 6, losing one increment.\nSolution: Use mutex lock around the statement to ensure atomic execution.',
        feedback: 'Correct! Always protect shared data access with synchronization primitives.'
      }
    ]
  },

  // Topic 3: Critical Section Problem
  {
    id: 's8_3',
    title: 'Critical Section Problem',
    sub: 'Critical section, entry section, exit section, requirements for solution.',
    notes: 'Define critical section and the three requirements any solution must satisfy.',
    slides: [
      {
        k: 'Critical Section', lv: 'b', t: 'What is a Critical Section?',
        b: `<p><b>Critical Section</b> is a segment of code where a process accesses shared resources that must not be concurrently accessed by other processes.</p>
        <div class="note d"><b>Structure of Process Code</b></div>
        <pre class="cb">do {
    // Entry Section
    // Request permission to enter

    // CRITICAL SECTION
    // Access shared resource

    // Exit Section
    // Release permission

    // Remainder Section
    // Other work
} while(true);</pre>`
      },
      {
        k: 'Requirements', lv: 'b', t: 'Solution Requirements',
        b: `<div class="note d"><b>Three Essential Requirements</b></div>
        <ol>
          <li><b>Mutual Exclusion:</b> At most one process in critical section at a time</li>
          <li><b>Progress:</b> Decision on who enters cannot be postponed indefinitely</li>
          <li><b>Bounded Waiting:</b> Limited wait time before a process enters critical section</li>
        </ol>
        <div class="note k">A correct solution must satisfy ALL three requirements simultaneously.</div>`
      },
      {
        k: 'Components', lv: 'a', t: 'Critical Section Components',
        b: `<table class="t">
          <tr><th>Component</th><th>Purpose</th><th>Operations</th></tr>
          <tr><td><b>Entry Section</b></td><td>Request permission</td><td>Check and wait for access</td></tr>
          <tr><td><b>Critical Section</b></td><td>Access shared resource</td><td>Read/write shared data</td></tr>
          <tr><td><b>Exit Section</b></td><td>Release permission</td><td>Signal availability</td></tr>
          <tr><td><b>Remainder Section</b></td><td>Other work</td><td>Non-critical operations</td></tr>
        </table>`
      }
    ],
    explore: [
      {
        title: 'Critical Section Visualization',
        desc: 'See how processes compete to enter critical section with different synchronization approaches.',
        init: 'initCriticalSection',
        controls: [
          { label: 'No Synchronization', action: 'showNoSync' },
          { label: 'With Mutex', action: 'showWithMutex' },
          { label: 'Reset', action: 'resetCriticalSection' }
        ]
      }
    ],
    predict: [
      {
        lv: 'a',
        question: 'Which requirement is violated if a process waits forever to enter its critical section even though no other process is in its critical section?',
        opts: ['Mutual Exclusion', 'Progress', 'Bounded Waiting', 'All three'],
        ans: 'Progress',
        why: 'Progress requirement states that if no process is in critical section, the decision on who enters cannot be postponed indefinitely.',
        detail: 'Mutual exclusion is not violated (at most one is in CS). Bounded waiting is not tested since progress itself is violated.'
      }
    ],
    tryit: [
      {
        type: 'fillblank',
        label: 'Task A · Critical Section Requirements',
        prompt: 'Complete the statements about critical section solutions.',
        blanks: [
          { 
            question: '1. _____ Exclusion ensures at most one process in critical section.', 
            answer: 'Mutual', 
            accept: ['Mutual', 'mutual'] 
          },
          { 
            question: '2. _____ requirement ensures decision on entry is not postponed indefinitely.', 
            answer: 'Progress', 
            accept: ['Progress', 'progress'] 
          },
          { 
            question: '3. _____ Waiting ensures limited wait time before entering critical section.', 
            answer: 'Bounded', 
            accept: ['Bounded', 'bounded'] 
          }
        ]
      }
    ]
  }
];


// CHAPTER 9: Synchronization Mechanisms (5 topics)
const SEC_09 = [
  // Topic 4: Peterson's Solution
  {
    id: 's9_1',
    title: "Peterson's Solution",
    sub: "Two-process synchronization using flags and turn variable.",
    notes: "Explain Peterson's algorithm for mutual exclusion between two processes.",
    slides: [
      {
        k: 'Algorithm', lv: 'b', t: "Peterson's Solution",
        b: `<p><b>Peterson's Solution</b> is a software-based solution for the critical section problem for two processes.</p>
        <div class="note d"><b>Shared Variables</b></div>
        <pre class="cb">int turn;          // Whose turn to enter
boolean flag[2];   // flag[i] = true means Pi wants to enter</pre>
        <ul>
          <li><b>turn:</b> Indicates whose turn it is to enter critical section</li>
          <li><b>flag[i]:</b> Process i is ready to enter critical section</li>
        </ul>`
      },
      {
        k: 'Code', lv: 'b', t: "Peterson's Algorithm Code",
        b: `<div class="note d"><b>Process Pi Code</b></div>
        <pre class="cb">do {
    flag[i] = true;      // I want to enter
    turn = j;            // Give priority to other
    
    while (flag[j] && turn == j)
        ;                // Busy wait
    
    // CRITICAL SECTION
    
    flag[i] = false;     // I'm done
    
    // REMAINDER SECTION
} while (true);</pre>`
      },
      {
        k: 'Correctness', lv: 'a', t: 'Proof of Correctness',
        b: `<div class="note k"><b>Satisfies All Three Requirements</b></div>
        <ul>
          <li><b>Mutual Exclusion:</b> Pi enters only if flag[j]=false OR turn=i. If Pj is in CS, flag[j]=true and turn cannot be both i and j simultaneously.</li>
          <li><b>Progress:</b> If Pi wants to enter and Pj doesn't (flag[j]=false), Pi enters immediately.</li>
          <li><b>Bounded Waiting:</b> After Pj exits, turn becomes i, so Pi enters next (at most one waiting cycle).</li>
        </ul>`
      }
    ],
    explore: [
      {
        title: "Peterson's Solution Simulation",
        desc: "Step through Peterson's algorithm with two processes competing for critical section.",
        init: 'initPeterson',
        controls: [
          { label: 'P0 Requests Entry', action: 'p0Request' },
          { label: 'P1 Requests Entry', action: 'p1Request' },
          { label: 'Exit CS', action: 'exitCS' },
          { label: 'Reset', action: 'resetPeterson' }
        ]
      }
    ],
    predict: [
      {
        lv: 'a',
        question: "In Peterson's solution, why do we set turn=j (the other process) in the entry section?",
        opts: ['To give priority to ourselves', 'To give priority to the other process', 'To break ties', 'To signal completion'],
        ans: 'To give priority to the other process',
        why: "Setting turn=j gives the other process priority. If both want to enter, the one who set turn last will wait.",
        detail: 'This ensures progress and bounded waiting. The process that set turn last will be the one that waits.'
      }
    ],
    tryit: [
      {
        type: 'scenario',
        label: "Task A · Peterson's Solution",
        prompt: "Both P0 and P1 execute their entry sections simultaneously. P0 sets turn=1, then P1 sets turn=0. Who enters the critical section first and why?",
        model: "P0 enters first. After both set their flags to true, P1 sets turn=0 last. P1's while loop checks (flag[0] && turn==0), which is true, so P1 waits. P0's while loop checks (flag[1] && turn==1), but turn is now 0, so the condition is false and P0 enters.",
        feedback: 'Correct! The last process to set turn will be the one that waits.'
      }
    ]
  },

  // Topic 5: Semaphores
  {
    id: 's9_2',
    title: 'Semaphores',
    sub: 'Definition, types (binary, counting), wait() and signal() operations.',
    notes: 'Explain semaphores as a synchronization primitive with P and V operations.',
    slides: [
      {
        k: 'Definition', lv: 'b', t: 'What is a Semaphore?',
        b: `<p><b>Semaphore</b> is a synchronization primitive that uses an integer variable accessed through two atomic operations.</p>
        <ul>
          <li><b>wait() / P():</b> Decrements semaphore (enter/acquire)</li>
          <li><b>signal() / V():</b> Increments semaphore (exit/release)</li>
          <li><b>Atomic Operations:</b> Execute as indivisible units</li>
        </ul>
        <div class="note k">P = Proberen (Dutch: "to test"), V = Verhogen (Dutch: "to increment")</div>`
      },
      {
        k: 'Operations', lv: 'b', t: 'Semaphore Operations',
        b: `<div class="cols">
          <div><div class="note d"><b>wait(S)</b></div>
            <pre class="cb">wait(S) {
    while (S <= 0)
        ; // busy wait
    S--;
}</pre>
          </div>
          <div><div class="note d"><b>signal(S)</b></div>
            <pre class="cb">signal(S) {
    S++;
}</pre>
          </div>
        </div>
        <p>Both operations must execute atomically (no interleaving).</p>`
      },
      {
        k: 'Types', lv: 'b', t: 'Types of Semaphores',
        b: `<table class="t">
          <tr><th>Type</th><th>Values</th><th>Use Case</th></tr>
          <tr><td><b>Binary Semaphore</b></td><td>0 or 1</td><td>Mutual exclusion (mutex)</td></tr>
          <tr><td><b>Counting Semaphore</b></td><td>0 to N</td><td>Resource counting (pool of resources)</td></tr>
        </table>
        <div class="note k">Binary semaphore with value 1 acts as a mutex lock.</div>`
      },
      {
        k: 'Usage', lv: 'r', t: 'Using Semaphore for Mutual Exclusion',
        b: `<pre class="cb">Semaphore mutex = 1;  // Binary semaphore

// Process code:
do {
    wait(mutex);        // Entry section
    
    // CRITICAL SECTION
    
    signal(mutex);      // Exit section
    
    // REMAINDER SECTION
} while (true);</pre>`
      }
    ],
    explore: [
      {
        title: 'Semaphore Simulation',
        desc: 'Watch multiple processes using a semaphore to access critical section.',
        init: 'initSemaphore',
        controls: [
          { label: 'Process Requests (wait)', action: 'semaphoreWait' },
          { label: 'Process Releases (signal)', action: 'semaphoreSignal' },
          { label: 'Reset', action: 'resetSemaphore' }
        ]
      }
    ],
    predict: [
      {
        lv: 'b',
        question: 'A counting semaphore is initialized to 3. After 5 wait() operations and 2 signal() operations, what is its value?',
        opts: ['0', '-1', '1', '3'],
        ans: '0',
        why: 'Initial value: 3. After 5 wait(): 3-5=-2. After 2 signal(): -2+2=0.',
        detail: 'Negative value means 2 processes are waiting. After 2 signals, value becomes 0.'
      }
    ],
    tryit: [
      {
        type: 'fillblank',
        label: 'Task A · Semaphore Operations',
        prompt: 'Complete the semaphore statements.',
        blanks: [
          { 
            question: '1. The _____ operation decrements the semaphore value.', 
            answer: 'wait', 
            accept: ['wait', 'P', 'wait()', 'P()'] 
          },
          { 
            question: '2. A _____ semaphore can only have values 0 or 1.', 
            answer: 'binary', 
            accept: ['binary'] 
          },
          { 
            question: '3. _____ semaphores can count multiple resources.', 
            answer: 'Counting', 
            accept: ['Counting', 'counting'] 
          }
        ]
      }
    ]
  },

  // Topic 6: Mutex Locks
  {
    id: 's9_3',
    title: 'Mutex Locks',
    sub: 'Mutual exclusion locks, acquire() and release() operations.',
    notes: 'Explain mutex as the simplest synchronization mechanism.',
    slides: [
      {
        k: 'Definition', lv: 'b', t: 'What is a Mutex Lock?',
        b: `<p><b>Mutex (Mutual Exclusion) Lock</b> is a binary lock used to protect critical sections.</p>
        <ul>
          <li><b>Boolean Variable:</b> available (true = unlocked, false = locked)</li>
          <li><b>acquire():</b> Lock the mutex before entering critical section</li>
          <li><b>release():</b> Unlock the mutex after exiting critical section</li>
          <li><b>Atomic:</b> acquire() and release() must be atomic operations</li>
        </ul>
        <div class="note k">Mutex is essentially a binary semaphore with ownership.</div>`
      },
      {
        k: 'Operations', lv: 'b', t: 'Mutex Operations',
        b: `<div class="cols">
          <div><div class="note d"><b>acquire()</b></div>
            <pre class="cb">acquire() {
    while (!available)
        ; // busy wait
    available = false;
}</pre>
          </div>
          <div><div class="note d"><b>release()</b></div>
            <pre class="cb">release() {
    available = true;
}</pre>
          </div>
        </div>`
      },
      {
        k: 'Usage', lv: 'b', t: 'Using Mutex Lock',
        b: `<pre class="cb">mutex_t lock;

// Process code:
do {
    acquire(&lock);     // Lock
    
    // CRITICAL SECTION
    
    release(&lock);     // Unlock
    
    // REMAINDER SECTION
} while (true);</pre>
        <div class="note m"><b>Problem:</b> Busy waiting (spinlock) wastes CPU cycles</div>`
      },
      {
        k: 'Spinlock', lv: 'a', t: 'Spinlock vs Blocking',
        b: `<table class="t">
          <tr><th>Approach</th><th>When Locked</th><th>Advantage</th><th>Disadvantage</th></tr>
          <tr><td><b>Spinlock</b></td><td>Busy wait (loop)</td><td>No context switch</td><td>Wastes CPU</td></tr>
          <tr><td><b>Blocking</b></td><td>Sleep, wakeup</td><td>Saves CPU</td><td>Context switch overhead</td></tr>
        </table>
        <div class="note k">Spinlocks useful when wait time is very short.</div>`
      }
    ],
    explore: [
      {
        title: 'Mutex Lock Demonstration',
        desc: 'See how mutex ensures only one process accesses critical section.',
        init: 'initMutex',
        controls: [
          { label: 'Process acquire()', action: 'mutexAcquire' },
          { label: 'Process release()', action: 'mutexRelease' },
          { label: 'Reset', action: 'resetMutex' }
        ]
      }
    ],
    predict: [
      {
        lv: 'b',
        question: 'What is the main disadvantage of using spinlocks (busy waiting) for mutex locks?',
        opts: ['Not atomic', 'Wastes CPU cycles', 'Cannot guarantee mutual exclusion', 'Too complex'],
        ans: 'Wastes CPU cycles',
        why: 'While waiting, the process continuously checks the lock in a loop, consuming CPU time without doing useful work.',
        detail: 'Solution: Use blocking (sleep/wakeup) where process is removed from ready queue while waiting.'
      }
    ],
    tryit: [
      {
        type: 'scenario',
        label: 'Task A · Mutex vs Semaphore',
        prompt: 'Explain the key difference between a mutex lock and a binary semaphore.',
        model: 'Key difference: Ownership. A mutex has ownership - only the process that locked it can unlock it. A binary semaphore can be signaled by any process. Also, mutex is specifically for mutual exclusion, while binary semaphore can be used for signaling between processes.',
        feedback: 'Correct! Mutex = ownership + mutual exclusion. Semaphore = more flexible signaling.'
      }
    ]
  },

  // Topic 7: Monitors
  {
    id: 's9_4',
    title: 'Monitors',
    sub: 'High-level synchronization construct, condition variables.',
    notes: 'Explain monitors as a higher-level abstraction than semaphores.',
    slides: [
      {
        k: 'Definition', lv: 'b', t: 'What is a Monitor?',
        b: `<p><b>Monitor</b> is a high-level synchronization construct that provides mutual exclusion automatically.</p>
        <ul>
          <li><b>Abstract Data Type:</b> Encapsulates data and procedures</li>
          <li><b>Mutual Exclusion:</b> Only one process can be active inside monitor at a time</li>
          <li><b>Condition Variables:</b> Allow processes to wait for conditions</li>
          <li><b>Automatic Locking:</b> No explicit lock/unlock needed</li>
        </ul>
        <div class="note k">Monitors make synchronization easier and less error-prone than semaphores.</div>`
      },
      {
        k: 'Structure', lv: 'b', t: 'Monitor Structure',
        b: `<pre class="cb">monitor MonitorName {
    // Shared data declarations
    int sharedData;
    
    // Condition variables
    condition x, y;
    
    // Procedures
    procedure P1(...) {
        // operations on shared data
    }
    
    procedure P2(...) {
        // operations on shared data
    }
    
    // Initialization code
    {
        sharedData = 0;
    }
}</pre>`
      },
      {
        k: 'Condition Variables', lv: 'a', t: 'Condition Variables',
        b: `<p>Condition variables allow processes to wait for certain conditions and to signal when conditions are met.</p>
        <div class="cols">
          <div><div class="note d"><b>x.wait()</b></div>
            <ul><li>Process waits for condition x</li><li>Releases monitor lock</li><li>Suspends process</li></ul>
          </div>
          <div><div class="note d"><b>x.signal()</b></div>
            <ul><li>Signals that condition x is true</li><li>Wakes up one waiting process</li><li>If no process waiting, no effect</li></ul>
          </div>
        </div>`
      },
      {
        k: 'Example', lv: 'r', t: 'Producer-Consumer with Monitor',
        b: `<pre class="cb">monitor ProducerConsumer {
    int buffer[N];
    int count = 0;
    condition full, empty;
    
    procedure insert(item) {
        if (count == N)
            full.wait();     // Wait if buffer full
        buffer[count++] = item;
        empty.signal();      // Signal consumer
    }
    
    procedure remove() {
        if (count == 0)
            empty.wait();    // Wait if buffer empty
        item = buffer[--count];
        full.signal();       // Signal producer
        return item;
    }
}</pre>`
      }
    ],
    explore: [
      {
        title: 'Monitor Simulation',
        desc: 'Watch producer and consumer processes using a monitor for synchronization.',
        init: 'initMonitor',
        controls: [
          { label: 'Producer Insert', action: 'producerInsert' },
          { label: 'Consumer Remove', action: 'consumerRemove' },
          { label: 'Reset', action: 'resetMonitor' }
        ]
      }
    ],
    predict: [
      {
        lv: 'a',
        question: 'What happens when a process calls x.signal() on a condition variable and no process is waiting?',
        opts: ['System crash', 'No effect', 'Process blocks', 'All processes notified'],
        ans: 'No effect',
        why: 'Unlike semaphores, condition variable signals are not saved. If no process is waiting, the signal is simply lost.',
        detail: 'This is a key difference from semaphores where signal() increments a counter that persists.'
      }
    ],
    tryit: [
      {
        type: 'match',
        label: 'Task A · Synchronization Mechanisms',
        prompt: 'Match each mechanism with its characteristic.',
        items: [
          { left: 'Peterson\'s Solution', right: 'Software solution for 2 processes' },
          { left: 'Semaphore', right: 'Integer with P and V operations' },
          { left: 'Mutex', right: 'Binary lock with ownership' },
          { left: 'Monitor', right: 'High-level with automatic locking' }
        ]
      }
    ]
  },

  // Topic 8: Deadlocks
  {
    id: 's9_5',
    title: 'Deadlocks',
    sub: 'Definition, necessary conditions, prevention, avoidance, detection.',
    notes: 'Explain deadlock concept, four necessary conditions, and handling strategies.',
    slides: [
      {
        k: 'Definition', lv: 'b', t: 'What is a Deadlock?',
        b: `<p><b>Deadlock</b> is a situation where a set of processes are blocked because each process is holding a resource and waiting for another resource held by another process in the set.</p>
        <div class="note m"><b>Example:</b> Process P1 holds R1, waits for R2. Process P2 holds R2, waits for R1. Both wait forever!</div>
        <ul>
          <li><b>Circular Wait:</b> Processes form a cycle of resource dependencies</li>
          <li><b>No Progress:</b> None of the processes can proceed</li>
        </ul>`
      },
      {
        k: 'Conditions', lv: 'b', t: 'Four Necessary Conditions',
        b: `<div class="note d"><b>All Four Must Hold for Deadlock</b></div>
        <ol>
          <li><b>Mutual Exclusion:</b> At least one resource must be non-shareable</li>
          <li><b>Hold and Wait:</b> Process holds resource while waiting for another</li>
          <li><b>No Preemption:</b> Resources cannot be forcibly taken away</li>
          <li><b>Circular Wait:</b> Circular chain of processes waiting for resources</li>
        </ol>
        <div class="note k">If ANY one condition is prevented, deadlock cannot occur.</div>`
      },
      {
        k: 'Handling', lv: 'b', t: 'Deadlock Handling Strategies',
        b: `<table class="t">
          <tr><th>Strategy</th><th>Approach</th><th>Pros/Cons</th></tr>
          <tr><td><b>Prevention</b></td><td>Eliminate one of four conditions</td><td>Simple but inefficient</td></tr>
          <tr><td><b>Avoidance</b></td><td>Check resource allocation (Banker's)</td><td>Safe but requires advance info</td></tr>
          <tr><td><b>Detection</b></td><td>Allow deadlock, then detect and recover</td><td>Flexible but overhead</td></tr>
          <tr><td><b>Ignore</b></td><td>Assume deadlock is rare (Ostrich)</td><td>Simple but risky</td></tr>
        </table>`
      },
      {
        k: 'Prevention', lv: 'a', t: 'Deadlock Prevention',
        b: `<div class="note d"><b>Breaking Each Condition</b></div>
        <ul>
          <li><b>Mutual Exclusion:</b> Make resources shareable (not always possible)</li>
          <li><b>Hold and Wait:</b> Require process to request all resources at once</li>
          <li><b>No Preemption:</b> Allow preemption (take resources from waiting processes)</li>
          <li><b>Circular Wait:</b> Order resources, request in ascending order only</li>
        </ul>
        <div class="note k">Most practical: Eliminate circular wait by resource ordering.</div>`
      }
    ],
    explore: [
      {
        title: 'Deadlock Visualization',
        desc: 'Watch how deadlock forms when processes hold and wait for resources.',
        init: 'initDeadlock',
        controls: [
          { label: 'Create Deadlock', action: 'createDeadlock' },
          { label: 'Detect Deadlock', action: 'detectDeadlock' },
          { label: 'Reset', action: 'resetDeadlock' }
        ]
      }
    ],
    predict: [
      {
        lv: 'b',
        question: 'Which deadlock handling strategy is used by most operating systems (including Windows, Linux)?',
        opts: ['Prevention', 'Avoidance', 'Detection and Recovery', 'Ignore (Ostrich)'],
        ans: 'Ignore (Ostrich)',
        why: 'Most OS use the "Ostrich Algorithm" - ignore deadlocks because they are rare and the overhead of prevention/detection is not worth it. User manually kills processes if deadlock occurs.',
        detail: 'Prevention and avoidance are too restrictive and reduce resource utilization. Detection has overhead.'
      }
    ],
    tryit: [
      {
        type: 'fillblank',
        label: 'Task A · Deadlock Conditions',
        prompt: 'Complete the four necessary conditions for deadlock.',
        blanks: [
          { 
            question: '1. _____ Exclusion: Resource cannot be shared.', 
            answer: 'Mutual', 
            accept: ['Mutual', 'mutual'] 
          },
          { 
            question: '2. Hold and _____: Process holds resource while waiting.', 
            answer: 'Wait', 
            accept: ['Wait', 'wait', 'Waiting'] 
          },
          { 
            question: '3. No _____: Resources cannot be forcibly taken.', 
            answer: 'Preemption', 
            accept: ['Preemption', 'preemption'] 
          },
          { 
            question: '4. _____ Wait: Circular chain of waiting processes.', 
            answer: 'Circular', 
            accept: ['Circular', 'circular'] 
          }
        ]
      }
    ]
  }
];


// CHAPTER 10: IPC Mechanisms (4 topics)
const SEC_10 = [
  // Topic 9: Pipes
  {
    id: 's10_1',
    title: 'Pipes',
    sub: 'Concept, types (ordinary, named), implementation in Linux.',
    notes: 'Explain pipes as a method for unidirectional communication between processes.',
    slides: [
      {
        k: 'Definition', lv: 'b', t: 'What are Pipes?',
        b: `<p><b>Pipe</b> is a unidirectional communication channel that allows one process to send data to another process.</p>
        <ul>
          <li><b>Producer-Consumer Model:</b> One writes, one reads</li>
          <li><b>FIFO:</b> First In, First Out data flow</li>
          <li><b>Byte Stream:</b> Unstructured sequence of bytes</li>
          <li><b>Buffered:</b> Kernel maintains buffer for data</li>
        </ul>
        <div class="note k">Linux command: <code>ls | grep txt</code> uses pipe to send ls output to grep input</div>`
      },
      {
        k: 'Types', lv: 'b', t: 'Types of Pipes',
        b: `<table class="t">
          <tr><th>Type</th><th>Characteristics</th><th>Use Case</th></tr>
          <tr><td><b>Ordinary Pipe</b></td><td>Unidirectional, parent-child only</td><td>Related processes (fork)</td></tr>
          <tr><td><b>Named Pipe (FIFO)</b></td><td>Bidirectional, any processes</td><td>Unrelated processes</td></tr>
        </table>
        <div class="note d"><b>Ordinary Pipe:</b> Created with pipe() system call, exists only while processes alive</div>
        <div class="note d"><b>Named Pipe:</b> Created with mkfifo(), exists as file in filesystem</div>`
      },
      {
        k: 'Implementation', lv: 'b', t: 'Pipe Implementation in Linux',
        b: `<pre class="cb">int fd[2];  // File descriptors
pipe(fd);   // Create pipe
            // fd[0] = read end
            // fd[1] = write end

if (fork() == 0) {
    // Child: writer
    close(fd[0]);        // Close read end
    write(fd[1], msg, len);
    close(fd[1]);
} else {
    // Parent: reader
    close(fd[1]);        // Close write end
    read(fd[0], buf, len);
    close(fd[0]);
}</pre>`
      },
      {
        k: 'Named Pipe', lv: 'r', t: 'Named Pipe (FIFO) Example',
        b: `<div class="note d"><b>Creating Named Pipe</b></div>
        <pre class="cb">// Create FIFO in filesystem
mkfifo("/tmp/myfifo", 0666);

// Process 1: Writer
int fd = open("/tmp/myfifo", O_WRONLY);
write(fd, "Hello", 5);
close(fd);

// Process 2: Reader
int fd = open("/tmp/myfifo", O_RDONLY);
read(fd, buffer, 100);
close(fd);</pre>
        <div class="note k">Named pipes allow unrelated processes to communicate</div>`
      }
    ],
    explore: [
      {
        title: 'Pipe Communication',
        desc: 'Visualize data flow through a pipe between parent and child processes.',
        init: 'initPipe',
        controls: [
          { label: 'Parent Writes', action: 'parentWrite' },
          { label: 'Child Reads', action: 'childRead' },
          { label: 'Reset', action: 'resetPipe' }
        ]
      }
    ],
    predict: [
      {
        lv: 'b',
        question: 'What happens if a process tries to read from an empty pipe?',
        opts: ['Returns immediately with error', 'Process blocks until data available', 'Pipe is closed', 'System crashes'],
        ans: 'Process blocks until data available',
        why: 'Reading from an empty pipe blocks the process until some process writes data to the pipe.',
        detail: 'This is synchronous communication. Use non-blocking mode (O_NONBLOCK flag) to avoid blocking.'
      }
    ],
    tryit: [
      {
        type: 'scenario',
        label: 'Task A · Pipe Communication',
        prompt: 'Explain why we close unused pipe ends in parent and child after fork(). What would happen if we don\'t close them?',
        model: 'We close unused ends to: 1) Prevent resource leaks (each file descriptor consumes resources), 2) Ensure EOF detection (reader gets EOF only when ALL write ends are closed), 3) Avoid accidental writes/reads on wrong end. If not closed: child might read its own writes, EOF never detected, resource exhaustion.',
        feedback: 'Correct! Always close unused pipe ends to prevent problems.'
      }
    ]
  },

  // Topic 10: Shared Memory
  {
    id: 's10_2',
    title: 'Shared Memory',
    sub: 'Concept, creation, attachment, synchronization requirements.',
    notes: 'Explain shared memory as fastest IPC method but requiring synchronization.',
    slides: [
      {
        k: 'Concept', lv: 'b', t: 'Shared Memory Concept',
        b: `<p><b>Shared Memory</b> is a region of memory that can be accessed by multiple processes simultaneously.</p>
        <ul>
          <li><b>Fastest IPC:</b> No kernel intervention after setup</li>
          <li><b>Direct Access:</b> Processes read/write memory directly</li>
          <li><b>Requires Synchronization:</b> No automatic protection</li>
          <li><b>Large Data:</b> Efficient for transferring large amounts of data</li>
        </ul>
        <div class="note k">Unlike pipes/messages, no data copying between processes!</div>`
      },
      {
        k: 'Operations', lv: 'b', t: 'Shared Memory Operations',
        b: `<div class="note d"><b>Four Steps to Use Shared Memory</b></div>
        <ol>
          <li><b>Create:</b> <code>shmget()</code> - Create or access shared memory segment</li>
          <li><b>Attach:</b> <code>shmat()</code> - Attach segment to process address space</li>
          <li><b>Use:</b> Read/write data as normal memory</li>
          <li><b>Detach:</b> <code>shmdt()</code> - Detach segment from process</li>
          <li><b>Remove:</b> <code>shmctl()</code> - Remove segment from system</li>
        </ol>`
      },
      {
        k: 'Example', lv: 'b', t: 'Shared Memory Example',
        b: `<pre class="cb">// Create shared memory segment
int shmid = shmget(KEY, SIZE, IPC_CREAT | 0666);

// Attach to process address space
char *shmaddr = (char*) shmat(shmid, NULL, 0);

// Write to shared memory
strcpy(shmaddr, "Hello from Process 1");

// Another process can now read
// (needs synchronization!)

// Detach
shmdt(shmaddr);

// Remove (last process)
shmctl(shmid, IPC_RMID, NULL);</pre>`
      },
      {
        k: 'Synchronization', lv: 'a', t: 'Need for Synchronization',
        b: `<div class="note m"><b>Critical Problem</b></div>
        <p>Shared memory provides NO automatic synchronization. Processes can simultaneously read/write causing race conditions.</p>
        <div class="note d"><b>Solution: Use Semaphores</b></div>
        <pre class="cb">// Protect shared memory with semaphore
sem_wait(&sem);      // Lock
// Access shared memory
strcpy(shmaddr, data);
sem_post(&sem);      // Unlock</pre>`
      }
    ],
    explore: [
      {
        title: 'Shared Memory Visualization',
        desc: 'See how multiple processes share a common memory region.',
        init: 'initSharedMemory',
        controls: [
          { label: 'P1 Writes', action: 'p1Write' },
          { label: 'P2 Reads', action: 'p2Read' },
          { label: 'Show Race Condition', action: 'showRace' },
          { label: 'Reset', action: 'resetSharedMemory' }
        ]
      }
    ],
    predict: [
      {
        lv: 'b',
        question: 'Why is shared memory faster than message passing?',
        opts: ['Uses less memory', 'No kernel involvement after setup', 'Automatic synchronization', 'Better error handling'],
        ans: 'No kernel involvement after setup',
        why: 'After initial setup, processes directly read/write memory without kernel mediation. Message passing requires kernel to copy data for each message.',
        detail: 'Trade-off: Shared memory is fast but requires explicit synchronization. Messages are slower but have built-in synchronization.'
      }
    ],
    tryit: [
      {
        type: 'fillblank',
        label: 'Task A · Shared Memory',
        prompt: 'Complete the shared memory system call names.',
        blanks: [
          { 
            question: '1. _____ creates or accesses a shared memory segment.', 
            answer: 'shmget', 
            accept: ['shmget', 'shmget()'] 
          },
          { 
            question: '2. _____ attaches segment to process address space.', 
            answer: 'shmat', 
            accept: ['shmat', 'shmat()'] 
          },
          { 
            question: '3. _____ detaches segment from process.', 
            answer: 'shmdt', 
            accept: ['shmdt', 'shmdt()'] 
          }
        ]
      }
    ]
  },

  // Topic 11: Message Queues
  {
    id: 's10_3',
    title: 'Message Queues',
    sub: 'Message-based communication, message structure, operations.',
    notes: 'Explain message queues as structured IPC mechanism.',
    slides: [
      {
        k: 'Concept', lv: 'b', t: 'Message Queue Concept',
        b: `<p><b>Message Queue</b> is a linked list of messages stored in kernel that allows processes to exchange formatted data.</p>
        <ul>
          <li><b>Structured Data:</b> Messages have type and content</li>
          <li><b>Asynchronous:</b> Sender doesn't wait for receiver</li>
          <li><b>Persistent:</b> Messages stored until read</li>
          <li><b>Priority:</b> Messages can be prioritized by type</li>
        </ul>
        <div class="note k">Unlike pipes, messages can be read selectively by type</div>`
      },
      {
        k: 'Structure', lv: 'b', t: 'Message Structure',
        b: `<pre class="cb">struct msgbuf {
    long mtype;        // Message type (must be > 0)
    char mtext[SIZE];  // Message data
};

// Example message types:
// Type 1: High priority
// Type 2: Normal priority
// Type 3: Low priority</pre>
        <div class="note d">Receiver can read messages of specific type or in FIFO order</div>`
      },
      {
        k: 'Operations', lv: 'b', t: 'Message Queue Operations',
        b: `<table class="t">
          <tr><th>Operation</th><th>System Call</th><th>Purpose</th></tr>
          <tr><td><b>Create/Get</b></td><td>msgget()</td><td>Create or access message queue</td></tr>
          <tr><td><b>Send</b></td><td>msgsnd()</td><td>Send message to queue</td></tr>
          <tr><td><b>Receive</b></td><td>msgrcv()</td><td>Receive message from queue</td></tr>
          <tr><td><b>Control</b></td><td>msgctl()</td><td>Control operations (delete, etc.)</td></tr>
        </table>`
      },
      {
        k: 'Example', lv: 'r', t: 'Message Queue Example',
        b: `<pre class="cb">// Create message queue
int msgid = msgget(KEY, IPC_CREAT | 0666);

// Send message
struct msgbuf msg;
msg.mtype = 1;  // Type 1 message
strcpy(msg.mtext, "Hello");
msgsnd(msgid, &msg, strlen(msg.mtext)+1, 0);

// Receive message of type 1
struct msgbuf rcvmsg;
msgrcv(msgid, &rcvmsg, SIZE, 1, 0);

// Delete queue
msgctl(msgid, IPC_RMID, NULL);</pre>`
      }
    ],
    explore: [
      {
        title: 'Message Queue Demonstration',
        desc: 'Watch messages being sent to and received from a message queue.',
        init: 'initMessageQueue',
        controls: [
          { label: 'Send Type 1', action: 'sendType1' },
          { label: 'Send Type 2', action: 'sendType2' },
          { label: 'Receive Specific', action: 'receiveSpecific' },
          { label: 'Reset', action: 'resetMessageQueue' }
        ]
      }
    ],
    predict: [
      {
        lv: 'b',
        question: 'What is the main advantage of message queues over pipes?',
        opts: ['Faster', 'Messages can be read selectively by type', 'Uses less memory', 'Easier to implement'],
        ans: 'Messages can be read selectively by type',
        why: 'Pipes are strictly FIFO. Message queues allow receiver to read messages of a specific type, skipping others.',
        detail: 'This allows priority-based processing: read high-priority messages first.'
      }
    ],
    tryit: [
      {
        type: 'match',
        label: 'Task A · IPC Mechanisms Comparison',
        prompt: 'Match each IPC mechanism with its key characteristic.',
        items: [
          { left: 'Pipes', right: 'Unidirectional FIFO stream' },
          { left: 'Shared Memory', right: 'Fastest, needs sync' },
          { left: 'Message Queue', right: 'Structured, selective read' },
          { left: 'Signals', right: 'Asynchronous notifications' }
        ]
      }
    ]
  },

  // Topic 12: Producer-Consumer Problem
  {
    id: 's10_4',
    title: 'Producer-Consumer Problem',
    sub: 'Problem description, bounded buffer, solution using semaphores.',
    notes: 'Explain classic synchronization problem and its solution.',
    slides: [
      {
        k: 'Problem', lv: 'b', t: 'Producer-Consumer Problem',
        b: `<p><b>Producer-Consumer Problem</b> involves coordinating producers that generate data and consumers that process data, using a shared bounded buffer.</p>
        <ul>
          <li><b>Producer:</b> Generates items and puts them in buffer</li>
          <li><b>Consumer:</b> Takes items from buffer and processes them</li>
          <li><b>Bounded Buffer:</b> Fixed-size shared buffer (e.g., size N)</li>
        </ul>
        <div class="note m"><b>Challenges:</b> Producer must wait if buffer full, Consumer must wait if buffer empty</div>`
      },
      {
        k: 'Semaphores', lv: 'b', t: 'Solution Using Semaphores',
        b: `<div class="note d"><b>Three Semaphores Needed</b></div>
        <pre class="cb">semaphore mutex = 1;    // Protects buffer access
semaphore empty = N;    // Counts empty slots
semaphore full = 0;     // Counts full slots

int buffer[N];
int in = 0, out = 0;    // Buffer pointers</pre>
        <ul>
          <li><b>mutex:</b> Ensures mutual exclusion for buffer access</li>
          <li><b>empty:</b> Tracks number of empty buffer slots</li>
          <li><b>full:</b> Tracks number of full buffer slots</li>
        </ul>`
      },
      {
        k: 'Producer Code', lv: 'b', t: 'Producer Process',
        b: `<pre class="cb">do {
    // Produce an item
    item = produceItem();
    
    wait(empty);         // Wait for empty slot
    wait(mutex);         // Lock buffer
    
    // Add item to buffer
    buffer[in] = item;
    in = (in + 1) % N;
    
    signal(mutex);       // Unlock buffer
    signal(full);        // Increment full count
    
} while (true);</pre>`
      },
      {
        k: 'Consumer Code', lv: 'b', t: 'Consumer Process',
        b: `<pre class="cb">do {
    wait(full);          // Wait for full slot
    wait(mutex);         // Lock buffer
    
    // Remove item from buffer
    item = buffer[out];
    out = (out + 1) % N;
    
    signal(mutex);       // Unlock buffer
    signal(empty);       // Increment empty count
    
    // Consume the item
    consumeItem(item);
    
} while (true);</pre>`
      }
    ],
    explore: [
      {
        title: 'Producer-Consumer Simulation',
        desc: 'Watch producers and consumers working with a bounded buffer.',
        init: 'initProducerConsumer',
        controls: [
          { label: 'Producer Produces', action: 'produce' },
          { label: 'Consumer Consumes', action: 'consume' },
          { label: 'Auto Run', action: 'autoRun' },
          { label: 'Reset', action: 'resetProducerConsumer' }
        ]
      }
    ],
    predict: [
      {
        lv: 'a',
        question: 'In the producer code, why must we call wait(empty) BEFORE wait(mutex)?',
        opts: ['For better performance', 'To prevent deadlock', 'No specific reason', 'To follow naming order'],
        ans: 'To prevent deadlock',
        why: 'If mutex is acquired first and buffer is full, producer blocks while holding mutex. Consumer cannot acquire mutex to empty buffer. Deadlock!',
        detail: 'General rule: Acquire resource-counting semaphores (empty/full) before mutual exclusion locks (mutex).'
      }
    ],
    tryit: [
      {
        type: 'scenario',
        label: 'Task A · Bounded Buffer',
        prompt: 'Buffer size N=3. Initially empty. Producer produces items A, B, C, D. After C is added, consumer takes one item. What happens when producer tries to add D?',
        model: 'Buffer state: [A, B, C], empty=0, full=3. Producer calls wait(empty), which blocks (empty=0). Consumer takes one item, buffer becomes [_, B, C], and calls signal(empty), making empty=1. Now producer unblocks, can call wait(mutex), adds D to buffer: [D, B, C].',
        feedback: 'Correct! Producer blocks when buffer full, unblocks when consumer creates space.'
      }
    ]
  }
];


// CHAPTER 11: Socket Programming and Network Communication (7 topics)
const SEC_11 = [
  // Topic 13: Sockets
  {
    id: 's11_1',
    title: 'Sockets',
    sub: 'Definition, socket types, socket address structure.',
    notes: 'Explain sockets as endpoints for network communication.',
    slides: [
      {
        k: 'Definition', lv: 'b', t: 'What is a Socket?',
        b: `<p><b>Socket</b> is an endpoint for sending or receiving data across a computer network.</p>
        <ul>
          <li><b>Communication Endpoint:</b> Identified by IP address + port number</li>
          <li><b>Bidirectional:</b> Can send and receive simultaneously</li>
          <li><b>Protocol-based:</b> TCP or UDP communication</li>
          <li><b>File Descriptor:</b> In Unix, treated like a file</li>
        </ul>
        <div class="note k">Socket = IP Address : Port Number (e.g., 192.168.1.5:8080)</div>`
      },
      {
        k: 'Types', lv: 'b', t: 'Socket Types',
        b: `<table class="t">
          <tr><th>Type</th><th>Protocol</th><th>Characteristics</th><th>Use Case</th></tr>
          <tr><td><b>Stream Socket</b></td><td>TCP</td><td>Connection-oriented, reliable, ordered</td><td>Web, email, file transfer</td></tr>
          <tr><td><b>Datagram Socket</b></td><td>UDP</td><td>Connectionless, unreliable, fast</td><td>Video streaming, gaming</td></tr>
          <tr><td><b>Raw Socket</b></td><td>IP</td><td>Direct IP access</td><td>Network tools, ping</td></tr>
        </table>`
      },
      {
        k: 'Address Structure', lv: 'b', t: 'Socket Address Structure',
        b: `<pre class="cb">struct sockaddr_in {
    short sin_family;        // AF_INET (IPv4)
    unsigned short sin_port; // Port number
    struct in_addr sin_addr; // IP address
    char sin_zero[8];        // Padding
};

// Example
struct sockaddr_in addr;
addr.sin_family = AF_INET;
addr.sin_port = htons(8080);    // Host to network short
addr.sin_addr.s_addr = INADDR_ANY;</pre>`
      },
      {
        k: 'Comparison', lv: 'r', t: 'TCP vs UDP Sockets',
        b: `<div class="cols">
          <div><div class="note d"><b>TCP (Stream)</b></div>
            <ul><li>Connection-oriented</li><li>Reliable delivery</li><li>Ordered packets</li><li>Flow control</li><li>Slower</li></ul>
          </div>
          <div><div class="note d"><b>UDP (Datagram)</b></div>
            <ul><li>Connectionless</li><li>No delivery guarantee</li><li>Unordered packets</li><li>No flow control</li><li>Faster</li></ul>
          </div>
        </div>`
      }
    ],
    explore: [
      {
        title: 'Socket Communication',
        desc: 'Visualize client-server communication using sockets.',
        init: 'initSocket',
        controls: [
          { label: 'Create Socket', action: 'createSocket' },
          { label: 'Connect', action: 'connectSocket' },
          { label: 'Send Data', action: 'sendData' },
          { label: 'Reset', action: 'resetSocket' }
        ]
      }
    ],
    predict: [
      {
        lv: 'b',
        question: 'Which socket type should be used for real-time video streaming?',
        opts: ['TCP (Stream)', 'UDP (Datagram)', 'Raw Socket', 'All are equal'],
        ans: 'UDP (Datagram)',
        why: 'UDP is faster and slight packet loss is acceptable for video. TCP retransmissions would cause delays and buffering.',
        detail: 'Video can tolerate some lost frames, but cannot tolerate delay from retransmissions.'
      }
    ],
    tryit: [
      {
        type: 'match',
        label: 'Task A · Socket Types',
        prompt: 'Match each socket type with its protocol and characteristic.',
        items: [
          { left: 'Stream Socket', right: 'TCP, connection-oriented, reliable' },
          { left: 'Datagram Socket', right: 'UDP, connectionless, fast' },
          { left: 'Web Browser', right: 'Uses TCP sockets' },
          { left: 'Online Gaming', right: 'Uses UDP sockets' }
        ]
      }
    ]
  },

  // Topic 14: Socket System Calls
  {
    id: 's11_2',
    title: 'Socket System Calls',
    sub: 'socket(), bind(), listen(), accept(), connect(), send(), recv().',
    notes: 'Explain the system calls used for socket programming.',
    slides: [
      {
        k: 'Overview', lv: 'b', t: 'Socket System Calls',
        b: `<div class="note d"><b>Server-Side Calls</b></div>
        <ul>
          <li><b>socket():</b> Create a socket</li>
          <li><b>bind():</b> Bind socket to address</li>
          <li><b>listen():</b> Listen for connections</li>
          <li><b>accept():</b> Accept a connection</li>
        </ul>
        <div class="note d"><b>Client-Side Calls</b></div>
        <ul>
          <li><b>socket():</b> Create a socket</li>
          <li><b>connect():</b> Connect to server</li>
        </ul>
        <div class="note d"><b>Both Sides</b></div>
        <ul>
          <li><b>send() / recv():</b> Send/receive data</li>
          <li><b>close():</b> Close socket</li>
        </ul>`
      },
      {
        k: 'socket()', lv: 'b', t: 'socket() - Create Socket',
        b: `<pre class="cb">int socket(int domain, int type, int protocol);

// Parameters:
// domain: AF_INET (IPv4), AF_INET6 (IPv6)
// type: SOCK_STREAM (TCP), SOCK_DGRAM (UDP)
// protocol: 0 (auto-select)

// Example:
int sockfd = socket(AF_INET, SOCK_STREAM, 0);
if (sockfd < 0) {
    perror("Socket creation failed");
}</pre>
        <div class="note k">Returns file descriptor on success, -1 on error</div>`
      },
      {
        k: 'bind()', lv: 'b', t: 'bind() - Bind to Address',
        b: `<pre class="cb">int bind(int sockfd, struct sockaddr *addr, 
         socklen_t addrlen);

// Example:
struct sockaddr_in server_addr;
server_addr.sin_family = AF_INET;
server_addr.sin_port = htons(8080);
server_addr.sin_addr.s_addr = INADDR_ANY;

bind(sockfd, (struct sockaddr*)&server_addr, 
     sizeof(server_addr));</pre>
        <div class="note k">Server must bind() to a known port so clients can connect</div>`
      },
      {
        k: 'listen() & accept()', lv: 'a', t: 'listen() and accept()',
        b: `<pre class="cb">// listen() - Mark socket as passive
int listen(int sockfd, int backlog);
listen(sockfd, 5);  // Queue up to 5 connections

// accept() - Accept a connection
int accept(int sockfd, struct sockaddr *addr, 
           socklen_t *addrlen);

struct sockaddr_in client_addr;
socklen_t client_len = sizeof(client_addr);
int newsock = accept(sockfd, 
                     (struct sockaddr*)&client_addr,
                     &client_len);
// newsock is used for communication with client</pre>`
      }
    ],
    explore: [
      {
        title: 'Socket System Call Flow',
        desc: 'Step through the sequence of socket system calls for client and server.',
        init: 'initSocketCalls',
        controls: [
          { label: 'Server: socket()', action: 'serverSocket' },
          { label: 'Server: bind()', action: 'serverBind' },
          { label: 'Server: listen()', action: 'serverListen' },
          { label: 'Client: connect()', action: 'clientConnect' },
          { label: 'Server: accept()', action: 'serverAccept' },
          { label: 'Reset', action: 'resetSocketCalls' }
        ]
      }
    ],
    predict: [
      {
        lv: 'b',
        question: 'What is the purpose of listen() in server socket programming?',
        opts: ['Create socket', 'Bind to port', 'Mark socket as passive and set queue size', 'Send data'],
        ans: 'Mark socket as passive and set queue size',
        why: 'listen() converts an active socket to a passive socket that waits for connections. The backlog parameter sets the connection queue size.',
        detail: 'After listen(), the socket can accept incoming connection requests via accept().'
      }
    ],
    tryit: [
      {
        type: 'fillblank',
        label: 'Task A · Socket System Calls',
        prompt: 'Complete the socket system call names.',
        blanks: [
          { 
            question: '1. _____ creates a new socket and returns file descriptor.', 
            answer: 'socket', 
            accept: ['socket', 'socket()'] 
          },
          { 
            question: '2. Server uses _____ to bind socket to a specific port.', 
            answer: 'bind', 
            accept: ['bind', 'bind()'] 
          },
          { 
            question: '3. _____ extracts the first connection request from the queue.', 
            answer: 'accept', 
            accept: ['accept', 'accept()'] 
          }
        ]
      }
    ]
  },

  // Topic 15: Client-Server Model
  {
    id: 's11_3',
    title: 'Client-Server Model',
    sub: 'Architecture, roles of client and server, communication flow.',
    notes: 'Explain client-server architecture and request-response pattern.',
    slides: [
      {
        k: 'Architecture', lv: 'b', t: 'Client-Server Architecture',
        b: `<p><b>Client-Server Model</b> is a distributed application structure that partitions tasks between service providers (servers) and service requesters (clients).</p>
        <ul>
          <li><b>Server:</b> Provides services, waits for requests</li>
          <li><b>Client:</b> Requests services, initiates communication</li>
          <li><b>Request-Response:</b> Client sends request, server sends response</li>
          <li><b>Many-to-One:</b> Multiple clients connect to one server</li>
        </ul>`
      },
      {
        k: 'Roles', lv: 'b', t: 'Server and Client Roles',
        b: `<div class="cols">
          <div><div class="note d"><b>Server Responsibilities</b></div>
            <ul>
              <li>Always running (daemon)</li>
              <li>Known address (IP + port)</li>
              <li>Passive waiting for requests</li>
              <li>Handle multiple clients</li>
              <li>Process requests and respond</li>
            </ul>
          </div>
          <div><div class="note d"><b>Client Responsibilities</b></div>
            <ul>
              <li>Initiate communication</li>
              <li>Know server address</li>
              <li>Send requests</li>
              <li>Wait for responses</li>
              <li>Terminate when done</li>
            </ul>
          </div>
        </div>`
      },
      {
        k: 'Flow', lv: 'b', t: 'Communication Flow',
        b: `<div class="note d"><b>Typical Communication Sequence</b></div>
        <ol>
          <li><b>Server starts:</b> socket() → bind() → listen() → accept() [blocks]</li>
          <li><b>Client starts:</b> socket() → connect()</li>
          <li><b>Connection established:</b> accept() returns, 3-way TCP handshake complete</li>
          <li><b>Data exchange:</b> Both use send() and recv()</li>
          <li><b>Termination:</b> close() sockets</li>
        </ol>`
      },
      {
        k: 'Example', lv: 'r', t: 'Real-World Examples',
        b: `<table class="t">
          <tr><th>Application</th><th>Server</th><th>Client</th></tr>
          <tr><td><b>Web</b></td><td>Apache/Nginx (port 80/443)</td><td>Web browser</td></tr>
          <tr><td><b>Email</b></td><td>SMTP server (port 25)</td><td>Email client (Outlook)</td></tr>
          <tr><td><b>Database</b></td><td>MySQL (port 3306)</td><td>Application</td></tr>
          <tr><td><b>DNS</b></td><td>DNS server (port 53)</td><td>Operating system</td></tr>
        </table>`
      }
    ],
    explore: [
      {
        title: 'Client-Server Interaction',
        desc: 'Visualize the complete interaction between a client and server.',
        init: 'initClientServer',
        controls: [
          { label: 'Server Setup', action: 'serverSetup' },
          { label: 'Client Connects', action: 'clientConnect' },
          { label: 'Request-Response', action: 'requestResponse' },
          { label: 'Reset', action: 'resetClientServer' }
        ]
      }
    ],
    predict: [
      {
        lv: 'b',
        question: 'In client-server model, who initiates the communication?',
        opts: ['Server', 'Client', 'Both simultaneously', 'Network router'],
        ans: 'Client',
        why: 'Client always initiates communication by calling connect() to the server. Server passively waits for connections via accept().',
        detail: 'This is fundamental to client-server architecture: servers wait, clients initiate.'
      }
    ],
    tryit: [
      {
        type: 'scenario',
        label: 'Task A · Client-Server Flow',
        prompt: 'List the sequence of socket system calls for: (1) Server setup, (2) Client connection, (3) Data exchange. Include all necessary calls in order.',
        model: 'Server: 1) socket() - create, 2) bind() - bind to port, 3) listen() - mark passive, 4) accept() - wait for client.\nClient: 1) socket() - create, 2) connect() - connect to server.\nData Exchange: Both use send() and recv() alternately.\nCleanup: Both call close().',
        feedback: 'Correct! This is the standard TCP client-server flow.'
      }
    ]
  },

  // Topic 16: TCP Socket Programming
  {
    id: 's11_4',
    title: 'TCP Socket Programming',
    sub: 'Connection-oriented communication, TCP client and server implementation.',
    notes: 'Implement complete TCP client and server programs.',
    slides: [
      {
        k: 'Server Code', lv: 'b', t: 'TCP Server Implementation',
        b: `<pre class="cb">// TCP Echo Server
int main() {
    int sockfd, newsockfd;
    struct sockaddr_in server, client;
    socklen_t len = sizeof(client);
    char buffer[1024];
    
    // 1. Create socket
    sockfd = socket(AF_INET, SOCK_STREAM, 0);
    
    // 2. Bind
    server.sin_family = AF_INET;
    server.sin_port = htons(8080);
    server.sin_addr.s_addr = INADDR_ANY;
    bind(sockfd, (struct sockaddr*)&server, 
         sizeof(server));
    
    // 3. Listen
    listen(sockfd, 5);
    printf("Server listening on port 8080\\n");
    
    // 4. Accept
    newsockfd = accept(sockfd, 
                       (struct sockaddr*)&client, &len);
    
    // 5. Communicate
    recv(newsockfd, buffer, 1024, 0);
    printf("Received: %s\\n", buffer);
    send(newsockfd, buffer, strlen(buffer), 0);
    
    // 6. Close
    close(newsockfd);
    close(sockfd);
}</pre>`
      },
      {
        k: 'Client Code', lv: 'b', t: 'TCP Client Implementation',
        b: `<pre class="cb">// TCP Echo Client
int main() {
    int sockfd;
    struct sockaddr_in server;
    char buffer[1024];
    
    // 1. Create socket
    sockfd = socket(AF_INET, SOCK_STREAM, 0);
    
    // 2. Set server address
    server.sin_family = AF_INET;
    server.sin_port = htons(8080);
    inet_pton(AF_INET, "127.0.0.1", 
              &server.sin_addr);
    
    // 3. Connect
    connect(sockfd, (struct sockaddr*)&server, 
            sizeof(server));
    printf("Connected to server\\n");
    
    // 4. Send message
    strcpy(buffer, "Hello Server");
    send(sockfd, buffer, strlen(buffer), 0);
    
    // 5. Receive echo
    recv(sockfd, buffer, 1024, 0);
    printf("Echo: %s\\n", buffer);
    
    // 6. Close
    close(sockfd);
}</pre>`
      },
      {
        k: 'Features', lv: 'a', t: 'TCP Features in Action',
        b: `<div class="note d"><b>What TCP Provides</b></div>
        <ul>
          <li><b>Connection Setup:</b> 3-way handshake (SYN, SYN-ACK, ACK)</li>
          <li><b>Reliable Delivery:</b> Acknowledgments and retransmissions</li>
          <li><b>Ordered Delivery:</b> Sequence numbers ensure correct order</li>
          <li><b>Flow Control:</b> Sliding window prevents overwhelming receiver</li>
          <li><b>Congestion Control:</b> Slow start, congestion avoidance</li>
        </ul>
        <div class="note k">Application doesn't handle these - TCP layer does!</div>`
      }
    ],
    explore: [
      {
        title: 'TCP Communication',
        desc: 'Watch TCP 3-way handshake and reliable data transfer.',
        init: 'initTCP',
        controls: [
          { label: '3-Way Handshake', action: 'tcpHandshake' },
          { label: 'Send Data', action: 'tcpSend' },
          { label: 'Close Connection', action: 'tcpClose' },
          { label: 'Reset', action: 'resetTCP' }
        ]
      }
    ],
    predict: [
      {
        lv: 'a',
        question: 'What happens if send() is called but the TCP send buffer is full?',
        opts: ['Returns error immediately', 'Blocks until space available', 'Data is lost', 'Program crashes'],
        ans: 'Blocks until space available',
        why: 'By default, send() blocks if the buffer is full, waiting until TCP can transmit some data and free up space.',
        detail: 'Use non-blocking sockets (O_NONBLOCK) to avoid blocking behavior.'
      }
    ],
    tryit: [
      {
        type: 'scenario',
        label: 'Task A · TCP Error Handling',
        prompt: 'What should a server do after accept() returns to handle multiple clients? Explain the problem with the simple server code shown and suggest a solution.',
        model: 'Problem: The simple server accepts one client, communicates, closes, and exits. It cannot handle multiple clients or handle multiple requests from the same client.\nSolution: Put accept() in a loop, and for each accepted connection, either: 1) Fork a child process to handle client (multi-process), or 2) Create a thread to handle client (multi-threaded), or 3) Use non-blocking I/O with select/poll (event-driven). The parent/main continues to accept new clients.',
        feedback: 'Correct! Real servers must handle multiple concurrent clients.'
      }
    ]
  },

  // Topic 17: UDP Socket Programming
  {
    id: 's11_5',
    title: 'UDP Socket Programming',
    sub: 'Connectionless communication, UDP client and server implementation.',
    notes: 'Implement UDP client and server without connection establishment.',
    slides: [
      {
        k: 'Characteristics', lv: 'b', t: 'UDP Characteristics',
        b: `<p><b>UDP (User Datagram Protocol)</b> provides connectionless, unreliable datagram service.</p>
        <ul>
          <li><b>No Connection:</b> No handshake, just send and receive</li>
          <li><b>No Reliability:</b> Packets may be lost, duplicated, or reordered</li>
          <li><b>Lightweight:</b> Minimal protocol overhead</li>
          <li><b>Fast:</b> No connection setup delay, no retransmissions</li>
        </ul>
        <div class="note k">Use UDP when speed matters more than reliability (video, gaming, DNS)</div>`
      },
      {
        k: 'Server Code', lv: 'b', t: 'UDP Server Implementation',
        b: `<pre class="cb">// UDP Echo Server
int main() {
    int sockfd;
    struct sockaddr_in server, client;
    socklen_t len = sizeof(client);
    char buffer[1024];
    
    // 1. Create UDP socket
    sockfd = socket(AF_INET, SOCK_DGRAM, 0);
    
    // 2. Bind
    server.sin_family = AF_INET;
    server.sin_port = htons(8080);
    server.sin_addr.s_addr = INADDR_ANY;
    bind(sockfd, (struct sockaddr*)&server, 
         sizeof(server));
    
    printf("UDP Server listening on port 8080\\n");
    
    // 3. Receive (no accept needed!)
    recvfrom(sockfd, buffer, 1024, 0,
             (struct sockaddr*)&client, &len);
    printf("Received: %s\\n", buffer);
    
    // 4. Send back
    sendto(sockfd, buffer, strlen(buffer), 0,
           (struct sockaddr*)&client, len);
    
    close(sockfd);
}</pre>`
      },
      {
        k: 'Client Code', lv: 'b', t: 'UDP Client Implementation',
        b: `<pre class="cb">// UDP Echo Client
int main() {
    int sockfd;
    struct sockaddr_in server;
    socklen_t len = sizeof(server);
    char buffer[1024];
    
    // 1. Create UDP socket
    sockfd = socket(AF_INET, SOCK_DGRAM, 0);
    
    // 2. Set server address
    server.sin_family = AF_INET;
    server.sin_port = htons(8080);
    inet_pton(AF_INET, "127.0.0.1", 
              &server.sin_addr);
    
    // 3. Send (no connect needed!)
    strcpy(buffer, "Hello Server");
    sendto(sockfd, buffer, strlen(buffer), 0,
           (struct sockaddr*)&server, 
           sizeof(server));
    
    // 4. Receive
    recvfrom(sockfd, buffer, 1024, 0,
             (struct sockaddr*)&server, &len);
    printf("Echo: %s\\n", buffer);
    
    close(sockfd);
}</pre>`
      },
      {
        k: 'Comparison', lv: 'r', t: 'TCP vs UDP System Calls',
        b: `<table class="t">
          <tr><th>Operation</th><th>TCP</th><th>UDP</th></tr>
          <tr><td><b>Server Setup</b></td><td>socket, bind, listen, accept</td><td>socket, bind</td></tr>
          <tr><td><b>Client Setup</b></td><td>socket, connect</td><td>socket</td></tr>
          <tr><td><b>Send Data</b></td><td>send(sockfd, ...)</td><td>sendto(sockfd, ..., addr)</td></tr>
          <tr><td><b>Receive Data</b></td><td>recv(sockfd, ...)</td><td>recvfrom(sockfd, ..., addr)</td></tr>
        </table>
        <div class="note k">UDP doesn't need listen(), accept(), or connect()</div>`
      }
    ],
    explore: [
      {
        title: 'UDP Communication',
        desc: 'See how UDP sends datagrams without connection establishment.',
        init: 'initUDP',
        controls: [
          { label: 'Send Datagram', action: 'udpSend' },
          { label: 'Simulate Loss', action: 'udpLoss' },
          { label: 'Reset', action: 'resetUDP' }
        ]
      }
    ],
    predict: [
      {
        lv: 'b',
        question: 'Why does UDP not need listen() and accept()?',
        opts: ['UDP is simpler', 'UDP has no connections to accept', 'UDP is faster', 'UDP uses different ports'],
        ans: 'UDP has no connections to accept',
        why: 'UDP is connectionless. There is no connection to establish or accept. Each datagram is independent.',
        detail: 'TCP needs accept() because it establishes a dedicated connection. UDP just receives individual datagrams.'
      }
    ],
    tryit: [
      {
        type: 'match',
        label: 'Task A · TCP vs UDP',
        prompt: 'Match each scenario with the appropriate protocol.',
        items: [
          { left: 'Live video streaming', right: 'UDP - speed over reliability' },
          { left: 'File download', right: 'TCP - reliable delivery' },
          { left: 'DNS query', right: 'UDP - small quick request' },
          { left: 'Web page load', right: 'TCP - ordered content' }
        ]
      }
    ]
  },

  // Topic 18: Concurrent Servers
  {
    id: 's11_6',
    title: 'Concurrent Servers',
    sub: 'Handling multiple clients, forking, threading, select().',
    notes: 'Explain techniques for servers to handle multiple clients simultaneously.',
    slides: [
      {
        k: 'Need', lv: 'b', t: 'Why Concurrent Servers?',
        b: `<p><b>Problem:</b> A simple server can handle only one client at a time. While serving one client, other clients must wait.</p>
        <div class="note d"><b>Solution: Concurrent Server</b></div>
        <p>Handle multiple clients simultaneously using:</p>
        <ul>
          <li><b>Multi-Process:</b> Fork a child for each client</li>
          <li><b>Multi-Threaded:</b> Create a thread for each client</li>
          <li><b>Multiplexing:</b> Use select/poll/epoll for I/O multiplexing</li>
        </ul>`
      },
      {
        k: 'Forking', lv: 'b', t: 'Multi-Process Server (fork)',
        b: `<pre class="cb">while (1) {
    newsockfd = accept(sockfd, ...);
    
    if (fork() == 0) {
        // Child process
        close(sockfd);       // Child doesn't need listening socket
        
        // Handle client
        while (recv(newsockfd, buffer, ...) > 0) {
            // Process request
            send(newsockfd, response, ...);
        }
        
        close(newsockfd);
        exit(0);             // Child exits
    }
    
    // Parent continues
    close(newsockfd);        // Parent doesn't need client socket
}</pre>
        <div class="note k">Each client gets dedicated process</div>`
      },
      {
        k: 'Threading', lv: 'b', t: 'Multi-Threaded Server',
        b: `<pre class="cb">void* handle_client(void* arg) {
    int sockfd = *(int*)arg;
    char buffer[1024];
    
    while (recv(sockfd, buffer, 1024, 0) > 0) {
        // Process and respond
        send(sockfd, response, ...);
    }
    
    close(sockfd);
    return NULL;
}

int main() {
    // ... socket, bind, listen ...
    
    while (1) {
        int* newsock = malloc(sizeof(int));
        *newsock = accept(sockfd, ...);
        
        pthread_t thread;
        pthread_create(&thread, NULL, 
                       handle_client, newsock);
        pthread_detach(thread);  // Auto cleanup
    }
}</pre>`
      },
      {
        k: 'Comparison', lv: 'a', t: 'Concurrency Approaches',
        b: `<table class="t">
          <tr><th>Approach</th><th>Pros</th><th>Cons</th></tr>
          <tr><td><b>Fork</b></td><td>Isolation, stability</td><td>High overhead, slow</td></tr>
          <tr><td><b>Threads</b></td><td>Lightweight, fast</td><td>Shared memory issues</td></tr>
          <tr><td><b>select/poll</b></td><td>Single process, efficient</td><td>Complex code</td></tr>
        </table>
        <div class="note k">Modern servers use event-driven (epoll, kqueue) for best performance</div>`
      }
    ],
    explore: [
      {
        title: 'Concurrent Server',
        desc: 'Watch a concurrent server handling multiple clients simultaneously.',
        init: 'initConcurrent',
        controls: [
          { label: 'Client 1 Connects', action: 'client1Connect' },
          { label: 'Client 2 Connects', action: 'client2Connect' },
          { label: 'Both Send', action: 'bothSend' },
          { label: 'Reset', action: 'resetConcurrent' }
        ]
      }
    ],
    predict: [
      {
        lv: 'a',
        question: 'In a forked server, why does the parent close newsockfd after fork()?',
        opts: ['To free memory', 'Parent does not need client socket', 'To prevent errors', 'To allow reuse'],
        ans: 'Parent does not need client socket',
        why: 'The child process handles the client. The parent only needs the listening socket to accept more clients. Keeping newsockfd open would waste resources.',
        detail: 'File descriptors are reference-counted. Both parent and child have a reference after fork. Each must close what they dont need.'
      }
    ],
    tryit: [
      {
        type: 'fillblank',
        label: 'Task A · Concurrent Servers',
        prompt: 'Complete statements about concurrent servers.',
        blanks: [
          { 
            question: '1. _____ creates a new process to handle each client.', 
            answer: 'fork', 
            accept: ['fork', 'fork()', 'Forking'] 
          },
          { 
            question: '2. _____ are lighter weight than processes for concurrency.', 
            answer: 'Threads', 
            accept: ['Threads', 'threads', 'Threading'] 
          },
          { 
            question: '3. _____ allows monitoring multiple sockets in single process.', 
            answer: 'select', 
            accept: ['select', 'select()', 'poll', 'epoll'] 
          }
        ]
      }
    ]
  },

  // Topic 19: Network Byte Order
  {
    id: 's11_7',
    title: 'Network Byte Order',
    sub: 'Endianness, htons(), htonl(), ntohs(), ntohl() functions.',
    notes: 'Explain byte order conversion for network communication.',
    slides: [
      {
        k: 'Endianness', lv: 'b', t: 'What is Endianness?',
        b: `<p><b>Endianness</b> refers to the order in which bytes are stored in memory.</p>
        <div class="cols">
          <div><div class="note d"><b>Big-Endian</b></div>
            <p>Most significant byte first</p>
            <pre class="cb">0x12345678 stored as:
Address: [12][34][56][78]</pre>
          </div>
          <div><div class="note d"><b>Little-Endian</b></div>
            <p>Least significant byte first</p>
            <pre class="cb">0x12345678 stored as:
Address: [78][56][34][12]</pre>
          </div>
        </div>
        <div class="note k">x86/x64 CPUs use Little-Endian. Network uses Big-Endian (Network Byte Order)</div>`
      },
      {
        k: 'Network Order', lv: 'b', t: 'Network Byte Order',
        b: `<p><b>Network Byte Order</b> is the standard byte order for network protocols (Big-Endian).</p>
        <ul>
          <li><b>Standard:</b> All network protocols use Big-Endian</li>
          <li><b>Host Order:</b> Depends on CPU architecture</li>
          <li><b>Conversion Needed:</b> Convert between host and network order</li>
        </ul>
        <div class="note m"><b>Problem:</b> Little-endian machine sends 0x1234. Big-endian machine receives 0x3412!</div>
        <div class="note k"><b>Solution:</b> Always convert to network byte order before sending</div>`
      },
      {
        k: 'Functions', lv: 'b', t: 'Byte Order Conversion Functions',
        b: `<table class="t">
          <tr><th>Function</th><th>Meaning</th><th>Converts</th></tr>
          <tr><td><b>htons()</b></td><td>Host TO Network Short</td><td>16-bit host → network</td></tr>
          <tr><td><b>htonl()</b></td><td>Host TO Network Long</td><td>32-bit host → network</td></tr>
          <tr><td><b>ntohs()</b></td><td>Network TO Host Short</td><td>16-bit network → host</td></tr>
          <tr><td><b>ntohl()</b></td><td>Network TO Host Long</td><td>32-bit network → host</td></tr>
        </table>
        <div class="note k">Short = 16 bits (port numbers), Long = 32 bits (IP addresses)</div>`
      },
      {
        k: 'Example', lv: 'r', t: 'Using Byte Order Functions',
        b: `<pre class="cb">// Setting port number
struct sockaddr_in addr;
addr.sin_port = htons(8080);  // Convert 8080 to network order

// Setting IP address
addr.sin_addr.s_addr = htonl(INADDR_ANY);

// Reading port from received packet
uint16_t port = ntohs(addr.sin_port);

// Reading IP from received packet
uint32_t ip = ntohl(addr.sin_addr.s_addr);</pre>
        <div class="note m"><b>Critical:</b> Always use these functions for port and IP, even if host is big-endian!</div>`
      }
    ],
    explore: [
      {
        title: 'Byte Order Visualization',
        desc: 'See how byte order affects multi-byte values in memory and network.',
        init: 'initByteOrder',
        controls: [
          { label: 'Show Little-Endian', action: 'showLittleEndian' },
          { label: 'Show Big-Endian', action: 'showBigEndian' },
          { label: 'Convert to Network', action: 'convertToNetwork' },
          { label: 'Reset', action: 'resetByteOrder' }
        ]
      }
    ],
    predict: [
      {
        lv: 'b',
        question: 'On a little-endian machine, what does htons(0x1234) return?',
        opts: ['0x1234', '0x3412', '0x0000', 'Depends on network'],
        ans: '0x3412',
        why: 'htons() converts host byte order (little-endian: 0x1234) to network byte order (big-endian: 0x3412).',
        detail: 'On a big-endian machine, htons() would return 0x1234 unchanged (host = network order).'
      }
    ],
    tryit: [
      {
        type: 'scenario',
        label: 'Task A · Byte Order Problem',
        prompt: 'A client on a little-endian machine wants to send port 8080 (0x1F90) to a server. Without using htons(), what value will the big-endian server receive? Explain why htons() is necessary.',
        model: 'Without htons(): Client sends bytes [90][1F] (little-endian). Server interprets as [90][1F] in big-endian = 0x901F = 36895 (wrong port!).\nWith htons(): Client converts to [1F][90] (network order). Server receives [1F][90] = 0x1F90 = 8080 (correct!).\nhtons() ensures both sides use the same byte order (network order) regardless of their CPU architecture.',
        feedback: 'Correct! Always use htons/htonl for port/IP to ensure portability.'
      }
    ]
  }
];


// Unit III Final Quiz (20 MCQs covering all 19 topics)
const QUIZ_UNIT3_FINAL = [
  // IPC Fundamentals (Questions 1-3)
  {
    q: 'What is the fastest IPC mechanism for large data transfer?',
    o: ['Pipes', 'Message Passing', 'Shared Memory', 'Sockets'],
    a: 'Shared Memory',
    explain: 'Shared memory is fastest because processes directly access memory without kernel mediation after initial setup.'
  },
  {
    q: 'Which problem occurs when multiple processes access shared data concurrently without synchronization?',
    o: ['Deadlock', 'Race Condition', 'Starvation', 'Priority Inversion'],
    a: 'Race Condition',
    explain: 'Race condition occurs when outcome depends on the particular order of execution of concurrent processes accessing shared data.'
  },
  {
    q: 'What are the three requirements for a correct critical section solution?',
    o: ['Efficiency, Speed, Reliability', 'Mutual Exclusion, Progress, Bounded Waiting', 'Read, Write, Execute', 'Create, Delete, Modify'],
    a: 'Mutual Exclusion, Progress, Bounded Waiting',
    explain: 'A correct solution must ensure: (1) at most one process in CS, (2) decision on entry not postponed, (3) limited wait time.'
  },

  // Synchronization (Questions 4-8)
  {
    q: 'In Peterson\'s solution, what is the purpose of the turn variable?',
    o: ['Count processes', 'Give priority in case of tie', 'Store process ID', 'Lock the critical section'],
    a: 'Give priority in case of tie',
    explain: 'When both processes want to enter, turn determines who waits. The process that set turn last will wait.'
  },
  {
    q: 'A counting semaphore initialized to 5. After 3 wait() and 1 signal(), what is its value?',
    o: ['2', '3', '4', '5'],
    a: '3',
    explain: 'Initial: 5. After 3 wait(): 5-3=2. After 1 signal(): 2+1=3.'
  },
  {
    q: 'What is the main difference between a mutex and a binary semaphore?',
    o: ['Mutex is faster', 'Mutex has ownership, semaphore does not', 'Semaphore is newer', 'No difference'],
    a: 'Mutex has ownership, semaphore does not',
    explain: 'A mutex has ownership - only the process that locked it can unlock it. Any process can signal a semaphore.'
  },
  {
    q: 'In a monitor, what happens when x.signal() is called but no process is waiting on condition x?',
    o: ['Error occurs', 'No effect', 'All processes notified', 'Monitor locks'],
    a: 'No effect',
    explain: 'Unlike semaphores, monitor condition signals are not saved. If no process is waiting, the signal is lost.'
  },
  {
    q: 'All four of which conditions must hold simultaneously for deadlock to occur?',
    o: ['Speed, Memory, CPU, Disk', 'Mutual Exclusion, Hold and Wait, No Preemption, Circular Wait', 'Read, Write, Execute, Delete', 'Process, Thread, Semaphore, Mutex'],
    a: 'Mutual Exclusion, Hold and Wait, No Preemption, Circular Wait',
    explain: 'These are the four necessary conditions. If any one is prevented, deadlock cannot occur.'
  },

  // IPC Mechanisms (Questions 9-12)
  {
    q: 'What happens when a process tries to read from an empty pipe?',
    o: ['Returns error', 'Process blocks until data available', 'Pipe closes', 'Returns null'],
    a: 'Process blocks until data available',
    explain: 'Reading from an empty pipe blocks the process until some process writes data to the pipe.'
  },
  {
    q: 'Why does shared memory require explicit synchronization?',
    o: ['It is slower', 'Kernel does not mediate access after setup', 'It uses more memory', 'It is unreliable'],
    a: 'Kernel does not mediate access after setup',
    explain: 'After setup, processes directly access memory without kernel involvement, so no automatic synchronization.'
  },
  {
    q: 'What advantage do message queues have over pipes?',
    o: ['Faster speed', 'Messages can be read selectively by type', 'Uses less memory', 'Easier to code'],
    a: 'Messages can be read selectively by type',
    explain: 'Pipes are strictly FIFO. Message queues allow selective reading by message type, enabling priority processing.'
  },
  {
    q: 'In the producer-consumer problem with bounded buffer, what does the "empty" semaphore count?',
    o: ['Number of consumers', 'Number of empty buffer slots', 'Number of producers', 'Number of full slots'],
    a: 'Number of empty buffer slots',
    explain: 'Producer calls wait(empty) before adding item. This ensures there is an empty slot available.'
  },

  // Sockets (Questions 13-20)
  {
    q: 'Which socket type uses TCP protocol?',
    o: ['SOCK_DGRAM', 'SOCK_STREAM', 'SOCK_RAW', 'SOCK_PACKET'],
    a: 'SOCK_STREAM',
    explain: 'SOCK_STREAM provides connection-oriented, reliable, ordered communication using TCP.'
  },
  {
    q: 'What is the purpose of bind() in socket programming?',
    o: ['Create socket', 'Bind socket to specific address and port', 'Connect to server', 'Send data'],
    a: 'Bind socket to specific address and port',
    explain: 'bind() associates a socket with a specific IP address and port number so clients know where to connect.'
  },
  {
    q: 'In client-server model, who initiates the communication?',
    o: ['Server', 'Client', 'Both simultaneously', 'Router'],
    a: 'Client',
    explain: 'Client always initiates by calling connect(). Server passively waits via accept().'
  },
  {
    q: 'What is the correct sequence of server-side socket calls for TCP?',
    o: ['socket, connect, send, recv', 'socket, bind, listen, accept', 'socket, bind, connect, send', 'socket, accept, bind, listen'],
    a: 'socket, bind, listen, accept',
    explain: 'TCP server: create socket, bind to port, mark as passive (listen), then accept connections.'
  },
  {
    q: 'Which protocol is better for real-time video streaming?',
    o: ['TCP', 'UDP', 'Both equal', 'Neither'],
    a: 'UDP',
    explain: 'UDP is faster. Some packet loss is acceptable for video, but TCP retransmissions cause delays and buffering.'
  },
  {
    q: 'Why does UDP not need listen() and accept()?',
    o: ['UDP is simpler', 'UDP is connectionless - no connections to accept', 'UDP is faster', 'UDP uses broadcast'],
    a: 'UDP is connectionless - no connections to accept',
    explain: 'UDP has no connections to establish. Each datagram is independent. Server just receives datagrams via recvfrom().'
  },
  {
    q: 'In a forking server, why does the parent close newsockfd after fork()?',
    o: ['To free memory', 'Parent does not need the client socket', 'To prevent errors', 'Required by protocol'],
    a: 'Parent does not need the client socket',
    explain: 'Child handles the client. Parent only needs listening socket for accepting more clients.'
  },
  {
    q: 'What does htons() do?',
    o: ['Convert host to network byte order (16-bit)', 'Convert network to host', 'Create socket', 'Send data'],
    a: 'Convert host to network byte order (16-bit)',
    explain: 'htons() converts 16-bit values (like port numbers) from host byte order to network byte order (big-endian).'
  }
];

// Add Unit III to existing CHAPTERS array
CHAPTERS.push({
  num: 3,
  unit: 'UNIT-III',
  title: 'Inter Process Communication and Socket Programming',
  lead: 'Master IPC mechanisms, synchronization, and network programming with sockets.',
  co: 'CO3',
  coText: 'Understand inter-process communication, synchronization primitives, and implement client-server programs using sockets.',
  bt: 'K2',
  sections: [
    {
      id: 'ch8',
      num: '8',
      title: 'IPC Fundamentals and Critical Section',
      lessons: SEC_08,
      about: 'Inter process communication, race condition, critical section problem'
    },
    {
      id: 'ch9',
      num: '9',
      title: 'Synchronization Mechanisms',
      lessons: SEC_09,
      about: 'Peterson\'s solution, semaphores, mutex locks, monitors, deadlocks'
    },
    {
      id: 'ch10',
      num: '10',
      title: 'IPC Mechanisms',
      lessons: SEC_10,
      about: 'Pipes, shared memory, message queues, producer-consumer problem'
    },
    {
      id: 'ch11',
      num: '11',
      title: 'Socket Programming and Network Communication',
      lessons: SEC_11,
      about: 'Sockets, socket system calls, client-server model, TCP/UDP programming, concurrent servers, byte order'
    }
  ],
  quiz: QUIZ_UNIT3_FINAL,
  qkey: 'quiz_unit3_final',
  practice: [
    // Unit III Practice exercises covering all 19 topics
    {
      label: 'IPC Concepts',
      type: 'match',
      prompt: 'Match IPC mechanisms with their characteristics.',
      items: [
        { left: 'Shared Memory', right: 'Fastest, direct access' },
        { left: 'Message Passing', right: 'Kernel-mediated' },
        { left: 'Pipes', right: 'Unidirectional stream' },
        { left: 'Sockets', right: 'Network communication' }
      ]
    },
    {
      label: 'Race Conditions',
      type: 'scenario',
      prompt: 'Two threads increment shared counter (initially 0) 100 times each without synchronization. Explain why final value might be less than 200 and suggest a solution.',
      model: 'Problem: count++ has 3 steps: read, increment, write. If Thread A reads count=5, then Thread B reads count=5, both compute 6 and write 6, losing one increment. Final value < 200.\nSolution: Use mutex lock around count++ to make it atomic: pthread_mutex_lock(&mutex); count++; pthread_mutex_unlock(&mutex);',
      feedback: 'Correct! Always protect shared data with synchronization.'
    },
    {
      label: 'Critical Section',
      type: 'fillblank',
      prompt: 'Complete statements about critical section solutions.',
      blanks: [
        { question: '1. _____ Exclusion ensures only one process in critical section.', answer: 'Mutual', accept: ['Mutual', 'mutual'] },
        { question: '2. _____ requirement prevents indefinite postponement of entry decision.', answer: 'Progress', accept: ['Progress', 'progress'] },
        { question: '3. _____ Waiting ensures limited wait time before entry.', answer: 'Bounded', accept: ['Bounded', 'bounded'] }
      ]
    },
    {
      label: 'Peterson\'s Solution',
      type: 'scenario',
      prompt: 'In Peterson\'s solution, both processes execute entry section simultaneously. P0 sets turn=1, then P1 sets turn=0. Who enters critical section and why?',
      model: 'P0 enters. After both set flags=true, turn=0 (P1 set it last). P1 checks (flag[0] && turn==0) which is true, so P1 waits. P0 checks (flag[1] && turn==1) which is false (turn is now 0), so P0 enters.',
      feedback: 'Correct! Last to set turn waits.'
    },
    {
      label: 'Semaphores',
      type: 'fillblank',
      prompt: 'Answer questions about semaphores.',
      blanks: [
        { question: '1. wait() operation _____ the semaphore value.', answer: 'decrements', accept: ['decrements', 'decreases', 'decrement'] },
        { question: '2. signal() operation _____ the semaphore value.', answer: 'increments', accept: ['increments', 'increases', 'increment'] },
        { question: '3. A _____ semaphore can only be 0 or 1.', answer: 'binary', accept: ['binary'] }
      ]
    },
    {
      label: 'Mutex and Monitors',
      type: 'match',
      prompt: 'Match synchronization mechanisms with their properties.',
      items: [
        { left: 'Mutex', right: 'Binary lock with ownership' },
        { left: 'Monitor', right: 'High-level, automatic locking' },
        { left: 'Condition Variable', right: 'wait() and signal() in monitor' },
        { left: 'Spinlock', right: 'Busy-waiting mutex' }
      ]
    },
    {
      label: 'Deadlock',
      type: 'fillblank',
      prompt: 'Complete deadlock conditions.',
      blanks: [
        { question: '1. _____ Exclusion: Resource cannot be shared.', answer: 'Mutual', accept: ['Mutual', 'mutual'] },
        { question: '2. Hold and _____: Hold resource while waiting.', answer: 'Wait', accept: ['Wait', 'wait'] },
        { question: '3. _____ Wait: Circular chain of waiting.', answer: 'Circular', accept: ['Circular', 'circular'] }
      ]
    },
    {
      label: 'Pipes',
      type: 'scenario',
      prompt: 'After fork(), why must we close unused pipe ends in parent and child? What problems occur if we don\'t?',
      model: 'Reasons to close: 1) Resource leak - file descriptors are limited. 2) EOF detection - reader gets EOF only when ALL write ends closed. 3) Avoid errors - child might read its own writes.\nIf not closed: Resource exhaustion, EOF never detected (reader blocks forever), potential data corruption.',
      feedback: 'Correct! Always close unused pipe ends.'
    },
    {
      label: 'Shared Memory',
      type: 'fillblank',
      prompt: 'Complete shared memory system calls.',
      blanks: [
        { question: '1. _____ creates or accesses shared memory segment.', answer: 'shmget', accept: ['shmget', 'shmget()'] },
        { question: '2. _____ attaches segment to process address space.', answer: 'shmat', accept: ['shmat', 'shmat()'] },
        { question: '3. Shared memory requires _____ for safe concurrent access.', answer: 'synchronization', accept: ['synchronization', 'semaphores', 'mutex'] }
      ]
    },
    {
      label: 'Producer-Consumer',
      type: 'scenario',
      prompt: 'In producer-consumer with buffer size 3: Producer calls wait(empty), wait(mutex), adds item, signal(mutex), signal(empty). Why is order of wait() calls critical?',
      model: 'Correct order: wait(empty) BEFORE wait(mutex). If reversed: When buffer full, producer acquires mutex then blocks on empty semaphore while holding mutex. Consumer cannot acquire mutex to remove items. DEADLOCK!\nRule: Acquire resource semaphores (empty/full) before mutual exclusion locks (mutex).',
      feedback: 'Correct! Wrong order causes deadlock.'
    },
    {
      label: 'Socket Types',
      type: 'match',
      prompt: 'Match socket types with protocols and uses.',
      items: [
        { left: 'SOCK_STREAM', right: 'TCP, connection-oriented' },
        { left: 'SOCK_DGRAM', right: 'UDP, connectionless' },
        { left: 'Web browser', right: 'Uses TCP sockets' },
        { left: 'Video streaming', right: 'Uses UDP sockets' }
      ]
    },
    {
      label: 'Socket System Calls',
      type: 'fillblank',
      prompt: 'Complete socket system call sequence.',
      blanks: [
        { question: '1. TCP server sequence: socket, _____, listen, accept.', answer: 'bind', accept: ['bind', 'bind()'] },
        { question: '2. TCP client sequence: socket, _____.', answer: 'connect', accept: ['connect', 'connect()'] },
        { question: '3. _____ converts port number to network byte order.', answer: 'htons', accept: ['htons', 'htons()'] }
      ]
    },
    {
      label: 'TCP vs UDP',
      type: 'match',
      prompt: 'Match characteristics with correct protocol.',
      items: [
        { left: 'Connection-oriented', right: 'TCP' },
        { left: 'Connectionless', right: 'UDP' },
        { left: 'Reliable, ordered delivery', right: 'TCP' },
        { left: 'Fast, no guarantees', right: 'UDP' }
      ]
    },
    {
      label: 'Concurrent Servers',
      type: 'scenario',
      prompt: 'Compare three approaches for handling multiple clients: forking, threading, and select(). Give pros and cons of each.',
      model: 'Fork: Pros - process isolation, stability. Cons - high overhead, slow creation.\nThreads: Pros - lightweight, fast, shared memory. Cons - synchronization needed, one crash affects all.\nSelect/epoll: Pros - single process, efficient for many connections. Cons - complex code, callback-based.\nChoice depends on: number of clients, isolation needs, performance requirements.',
      feedback: 'Excellent! Each approach has tradeoffs.'
    }
  ]
});


// Explicitly expose CHAPTERS to global scope for browser access
if (typeof window !== 'undefined') {
  window.CHAPTERS = CHAPTERS;
}
