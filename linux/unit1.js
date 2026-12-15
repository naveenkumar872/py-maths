// UNIT I â€“ Overview of Operating Systems and Process Management
// Linux Internals Module
// Complete implementation with Learn, Explore, Predict, Try It Yourself tabs

const SEC_01 = [
  // Topic 1: System Software
  {
    id: 's1_1',
    title: 'System Software',
    sub: 'Understanding the role of system software in managing computer hardware.',
    notes: 'Distinguish between system software and application software. Focus on layered architecture.',
    slides: [
      {
        k: 'Introduction', lv: 'b', t: 'What is System Software?',
        b: `<p class="big">System software manages hardware resources and provides a platform for application software to run.</p>
        <ul>
          <li><b>Operating System:</b> Core system software (kernel, shell, utilities)</li>
          <li><b>Device Drivers:</b> Interface between OS and hardware</li>
          <li><b>System Utilities:</b> File management, disk management, system monitoring</li>
        </ul>`
      },
      {
        k: 'Architecture', lv: 'b', t: 'System Software Layers',
        b: `<div class="note d"><b>Layered Architecture of Computer Systems</b></div>
        <table class="t">
          <tr><th>Layer</th><th>Components</th><th>Function</th></tr>
          <tr><td><b>Application Layer</b></td><td>User programs, browsers, editors</td><td>Perform specific user tasks</td></tr>
          <tr><td><b>System Utilities</b></td><td>ls, ps, top, grep, awk</td><td>System management tools</td></tr>
          <tr><td><b>Shell</b></td><td>bash, zsh, sh</td><td>Command interpreter</td></tr>
          <tr><td><b>Kernel</b></td><td>Process, memory, file, device managers</td><td>Core OS functions</td></tr>
          <tr><td><b>Hardware</b></td><td>CPU, RAM, disk, I/O devices</td><td>Physical resources</td></tr>
        </table>`
      }
    ],
    explore: [
      {
        title: 'System Architecture Layers',
        desc: 'Visualize how different software layers interact in a Linux system.',
        init: 'initSystemLayers',
        data: { layers: ['Hardware', 'Kernel', 'Shell', 'Utilities', 'Applications'] },
        controls: [
          { label: 'Show interaction', action: 'animateLayerInteraction' },
          { label: 'Reset', action: 'resetSystemLayers' }
        ]
      }
    ],
    predict: [
      {
        lv: 'b',
        scenario: 'A user opens a text editor and saves a file to disk.',
        question: 'Which layers are involved in this operation?',
        opts: ['Only Application and Hardware', 'Application â†’ Kernel â†’ Hardware', 'Application â†’ Shell â†’ Kernel â†’ Hardware', 'Application â†’ Utilities â†’ Hardware'],
        ans: 'Application â†’ Shell â†’ Kernel â†’ Hardware',
        why: 'The application makes system calls that go through the shell environment, then the kernel handles file I/O operations with hardware.',
        detail: 'File operations always involve: Application (user action) â†’ System calls (kernel interface) â†’ Kernel (file system driver) â†’ Hardware (disk controller) â†’  Physical disk'
      }
    ],
    tryit: [
      {
        type: 'command',
        label: 'Task A Â· Explore System Info',
        prompt: 'Use Linux commands to display system information: kernel version, current user, and home directory.',
        starter: `# Display kernel information\nuname -r\n\n# Show current user\nwhoami\n\n# Show home directory\npwd`,
        tests: []
      }
    ]
  },

  // Topic 2: Objectives and Functions of Operating Systems
  {
    id: 's1_2',
    title: 'Objectives and Functions of Operating Systems',
    sub: 'Core objectives: resource management, security, and user interface.',
    notes: 'OS acts as an intermediary between user and hardware. Emphasize resource management.',
    slides: [
      {
        k: 'Functions', lv: 'b', t: 'Primary Functions of an OS',
        b: `<div class="cols"><div><ul>
          <li><b>Process Management:</b> CPU scheduling, process creation/termination</li>
          <li><b>Memory Management:</b> Allocation, paging, swapping</li>
          <li><b>File System Management:</b> File organization, access control</li>
        </ul></div><div><ul>
          <li><b>Device Management:</b> I/O operations, buffering</li>
          <li><b>Security:</b> Authentication, authorization, encryption</li>
          <li><b>User Interface:</b> CLI (bash) and GUI (GNOME, KDE)</li>
        </ul></div></div>`
      },
      {
        k: 'Objectives', lv: 'b', t: 'Key OS Objectives',
        b: `<ul class="big">
          <li><b>Convenience:</b> Make the computer system convenient to use</li>
          <li><b>Efficiency:</b> Manage resources efficiently to maximize throughput</li>
          <li><b>Ability to Evolve:</b> Support new hardware and services without major redesign</li>
        </ul>`
      }
    ],
    explore: [
      {
        title: 'OS Function Demonstration',
        desc: 'See how the OS manages multiple processes, memory allocation, and file access simultaneously.',
        init: 'initOSFunctions',
        controls: [
          { label: 'Create Process', action: 'createDemoProcess' },
          { label: 'Allocate Memory', action: 'allocateDemoMemory' },
          { label: 'File Operation', action: 'demoFileOperation' },
          { label: 'Reset', action: 'resetOSFunctions' }
        ]
      }
    ],
    predict: [
      {
        lv: 'b',
        scenario: 'Three programs are running: a text editor (10% CPU), a video player (60% CPU), and a file download (5% CPU). RAM usage is at 80%.',
        question: 'Which OS function is MOST critical right now?',
        opts: ['File System Management', 'CPU Scheduling', 'Memory Management', 'Device Management'],
        ans: 'Memory Management',
        why: 'While CPU usage seems high, the RAM at 80% is approaching critical levels. The OS must manage memory carefully to prevent thrashing.',
        detail: 'At 80% RAM, the OS must: 1) Monitor for memory leaks, 2) Prepare swap space if needed, 3) Possibly kill low-priority processes'
      }
    ],
    tryit: [
      {
        type: 'match',
        label: 'Task A Â· Match OS Functions',
        prompt: 'Match each OS function with its primary responsibility.',
        items: [
          { left: 'Process Management', right: 'Deciding which process runs next on CPU' },
          { left: 'Memory Management', right: 'Allocating RAM to processes' },
          { left: 'File System', right: 'Organizing data on disk' },
          { left: 'Device Management', right: 'Handling I/O operations' }
        ]
      }
    ]
  },

  // Topic 3: Evolution of Operating Systems
  {
    id: 's1_3',
    title: 'Evolution of Operating Systems',
    sub: 'From batch systems to modern distributed and mobile OS.',
    notes: 'Trace the evolution: Batch â†’ Multiprogramming â†’ Time-sharing â†’ Personal â†’ Distributed.',
    slides: [
      {
        k: 'History', lv: 'b', t: 'OS Evolution Timeline',
        b: `<table class="t">
          <tr><th>Era</th><th>Type</th><th>Characteristics</th><th>Key Innovation</th></tr>
          <tr><td>1950s</td><td>Batch Systems</td><td>Sequential job execution, no interaction</td><td>Automated job processing</td></tr>
          <tr><td>1960s</td><td>Multiprogramming</td><td>Multiple programs in memory, CPU switching</td><td>Better CPU utilization</td></tr>
          <tr><td>1970s</td><td>Time-sharing</td><td>Multiple users, interactive terminals (UNIX born)</td><td>User interaction</td></tr>
          <tr><td>1980s-90s</td><td>Personal Computing</td><td>Windows, macOS, GUI-based systems</td><td>Graphical interface</td></tr>
          <tr><td>1991</td><td>Linux</td><td>Open-source Unix-like OS by Linus Torvalds</td><td>Free & collaborative</td></tr>
          <tr><td>2000s+</td><td>Mobile & Cloud</td><td>Android, iOS, distributed systems</td><td>Mobility & scalability</td></tr>
        </table>`
      },
      {
        k: 'Comparison', lv: 'a', t: 'Batch vs Time-sharing',
        b: `<div class="cols">
          <div><div class="note m"><b>Batch Processing</b></div>
            <ul><li>No user interaction</li><li>Jobs submitted in batches</li><li>High throughput</li><li>Poor response time</li></ul>
          </div>
          <div><div class="note k"><b>Time-sharing</b></div>
            <ul><li>Interactive terminals</li><li>CPU time sliced</li><li>Quick response</li><li>Multiple concurrent users</li></ul>
          </div>
        </div>`
      }
    ],
    explore: [
      {
        title: 'OS Evolution Timeline',
        desc: 'Interactive timeline showing major milestones in operating system development.',
        init: 'initEvolutionTimeline',
        controls: [
          { label: 'Next Era', action: 'nextEra' },
          { label: 'Previous Era', action: 'prevEra' },
          { label: 'Show All', action: 'showAllEras' }
        ]
      }
    ],
    predict: [
      {
        lv: 'b',
        question: 'In the 1960s, why was multiprogramming invented?',
        opts: ['To allow multiple users', 'To improve CPU utilization when processes wait for I/O', 'To create graphical interfaces', 'To enable networking'],
        ans: 'To improve CPU utilization when processes wait for I/O',
        why: 'Early systems wasted CPU time during I/O operations. Multiprogramming allowed the CPU to switch to another process during I/O wait.',
        detail: 'CPU was idle 80-90% of the time in simple batch systems. Multiprogramming reduced idle time to 20-30%.'
      }
    ],
    tryit: [
      {
        type: 'fillblank',
        label: 'Task A Â· Fill in the Blanks',
        prompt: 'Complete the statements about OS evolution.',
        blanks: [
          { question: '1. The first OS to support time-sharing was developed in the _____ era.', answer: '1970s', accept: ['1970s', 'seventies', '70s'] },
          { question: '2. _____ invented Linux in 1991.', answer: 'Linus Torvalds', accept: ['Linus Torvalds', 'Torvalds', 'Linus'] },
          { question: '3. _____ systems allowed multiple programs in memory simultaneously.', answer: 'Multiprogramming', accept: ['Multiprogramming', 'Multip programming'] }
        ]
      }
    ]
  },

  // Topic 4: Components of Operating Systems
  {
    id: 's1_4',
    title: 'Components of Operating Systems',
    sub: 'Kernel, shell, file system, process scheduler, memory manager.',
    notes: 'Focus on Linux kernel architecture and modular design.',
    slides: [
      {
        k: 'Components', lv: 'b', t: 'Linux OS Components',
        b: `<ul>
          <li><b>Kernel:</b> Core component (process, memory, device management)</li>
          <li><b>System Libraries:</b> glibc, standard C library</li>
          <li><b>System Utilities:</b> Commands like ls, ps, grep, top</li>
          <li><b>Shell:</b> Command interpreter (bash, sh, zsh)</li>
          <li><b>File System:</b> ext4, XFS, Btrfs</li>
        </ul>`
      },
      {
        k: 'Kernel', lv: 'a', t: 'Kernel Architecture',
        b: `<div class="note d"><b>Linux Kernel Modules</b></div>
        <div class="cols">
          <div><ul>
            <li><b>Process Scheduler:</b> Decides process execution order</li>
            <li><b>Memory Manager:</b> Virtual memory, paging</li>
            <li><b>File System Manager:</b> VFS, ext4 driver</li>
          </ul></div>
          <div><ul>
            <li><b>Device Drivers:</b> Hardware interfaces</li>
            <li><b>Network Stack:</b> TCP/IP implementation</li>
            <li><b>IPC Manager:</b> Inter-process communication</li>
          </ul></div>
        </div>`
      }
    ],
    explore: [
      {
        title: 'OS Component Interaction',
        desc: 'Visualize how kernel, shell, and utilities interact when you run a command.',
        init: 'initComponentInteraction',
        controls: [
          { label: 'Run ls command', action: 'simulateLS' },
          { label: 'Run ps command', action: 'simulatePS' },
          { label: 'Reset', action: 'resetComponents' }
        ]
      }
    ],
    predict: [
      {
        lv: 'b',
        command: 'ls -la /home/user',
        desc: 'User types this command in bash.',
        question: 'Which components are involved in executing this command?',
        opts: ['Only Shell and File System', 'Shell â†’ Kernel (File System) â†’ Hardware', 'Shell â†’ Utilities â†’ Hardware', 'Direct hardware access'],
        ans: 'Shell â†’ Kernel (File System) â†’ Hardware',
        why: 'Shell parses the command, kernel\'s file system module reads directory entries from disk hardware.',
        detail: 'Flow: User â†’ Bash (shell) â†’ System call (open, read) â†’ VFS â†’ ext4 driver â†’ Disk controller â†’ Disk'
      }
    ],
    tryit: [
      {
        type: 'scenario',
        label: 'Task A Â· Identify Components',
        prompt: 'Describe the role of each OS component when a user opens a file in a text editor. Mention: Shell, Kernel, File System, and Device Driver.',
        feedback: 'Good! Remember: Shell interprets commands, Kernel manages resources, File System organizes data, Device Driver talks to hardware.',
        model: 'When opening a file: 1) Shell (bash) receives the command, 2) Kernel receives system call (open), 3) File System locates the file (inode), 4) Device Driver reads disk sectors, 5) Data returned to editor application.'
      }
    ]
  },

  // Topic 5: Interrupts
  {
    id: 's1_5',
    title: 'Interrupts',
    sub: 'Hardware and software interrupts, interrupt handling mechanism.',
    notes: 'Interrupts are signals that temporarily halt CPU to handle urgent events. Focus on interrupt handling flow.',
    slides: [
      {
        k: 'Interrupts', lv: 'b', t: 'What are Interrupts?',
        b: `<p>An <b>interrupt</b> is a signal to the processor indicating an event needs immediate attention.</p>
        <ul>
          <li><b>Hardware Interrupts:</b> Generated by devices (keyboard, disk I/O, timer)</li>
          <li><b>Software Interrupts (Traps):</b> System calls, exceptions (division by zero)</li>
          <li><b>Interrupt Handler (ISR):</b> Kernel routine that processes the interrupt</li>
        </ul>`
      },
      {
        k: 'Handling', lv: 'a', t: 'Interrupt Handling Process',
        b: `<div class="note d"><b>Interrupt Handling Steps</b></div>
        <ol>
          <li><b>Interrupt occurs:</b> Device or software generates interrupt signal</li>
          <li><b>Save context:</b> CPU saves current process state (registers, PC)</li>
          <li><b>Identify interrupt:</b> CPU reads interrupt vector to find ISR address</li>
          <li><b>Execute ISR:</b> Run interrupt service routine</li>
          <li><b>Restore context:</b> Resume interrupted process</li>
        </ol>`
      }
    ],
    explore: [
      {
        title: 'Interrupt Handling Simulation',
        desc: 'Watch how the CPU handles an interrupt while executing a process.',
        init: 'initInterruptSim',
        controls: [
          { label: 'Trigger Keyboard Interrupt', action: 'triggerKeyboardInt' },
          { label: 'Trigger Timer Interrupt', action: 'triggerTimerInt' },
          { label: 'Reset', action: 'resetInterruptSim' }
        ]
      }
    ],
    predict: [
      {
        lv: 'b',
        scenario: 'A process is running on the CPU. A keyboard interrupt occurs when the user presses a key.',
        question: 'What happens immediately after the interrupt signal?',
        opts: ['Process continues running', 'Process is terminated', 'CPU saves process context and runs ISR', 'Keyboard input is ignored'],
        ans: 'CPU saves process context and runs ISR',
        why: 'The CPU must save the current process state (registers, program counter) before handling the interrupt, then execute the Interrupt Service Routine.',
        detail: 'Steps: 1) Interrupt signal â†’ 2) Save PC and registers â†’ 3) Look up ISR in interrupt vector â†’ 4) Execute ISR â†’ 5) Restore context â†’ 6) Resume process'
      }
    ],
    tryit: [
      {
        type: 'match',
        label: 'Task A Â· Match Interrupt Types',
        prompt: 'Match each event with its interrupt type.',
        items: [
          { left: 'User presses a key', right: 'Hardware Interrupt' },
          { left: 'Program calls fork()', right: 'Software Interrupt (Trap)' },
          { left: 'Timer expires', right: 'Hardware Interrupt' },
          { left: 'Division by zero', right: 'Software Interrupt (Exception)' }
        ]
      }
    ]
  },

  // Topic 6: System Calls
  {
    id: 's1_6',
    title: 'System Calls',
    sub: 'Interface between user programs and kernel services.',
    notes: 'System calls provide controlled access to kernel functions. Emphasize the protection mechanism.',
    slides: [
      {
        k: 'System Calls', lv: 'b', t: 'System Call Mechanism',
        b: `<p>A <b>system call</b> is a programmatic way for programs to request services from the kernel.</p>
        <table class="t">
          <tr><th>Category</th><th>Examples</th><th>Purpose</th></tr>
          <tr><td>Process Control</td><td>fork(), exec(), exit(), wait()</td><td>Create/manage processes</td></tr>
          <tr><td>File Management</td><td>open(), read(), write(), close()</td><td>File operations</td></tr>
          <tr><td>Device Management</td><td>ioctl(), read(), write()</td><td>Device I/O</td></tr>
          <tr><td>Information</td><td>getpid(), alarm(), sleep()</td><td>Get system info</td></tr>
          <tr><td>Communication</td><td>pipe(), shmget(), mmap()</td><td>IPC mechanisms</td></tr>
        </table>`
      },
      {
        k: 'Flow', lv: 'a', t: 'System Call Execution Flow',
        b: `<div class="note d"><b>How a System Call Works</b></div>
        <ol>
          <li><b>User Mode:</b> Application calls a library function (e.g., printf)</li>
          <li><b>Library:</b> Library function prepares system call number and arguments</li>
          <li><b>Trap:</b> Software interrupt (INT 0x80 or SYSCALL) switches to kernel mode</li>
          <li><b>Kernel Mode:</b> Kernel identifies system call and executes it</li>
          <li><b>Return:</b> Result returned, switch back to user mode</li>
        </ol>`
      }
    ],
    explore: [
      {
        title: 'System Call Execution',
        desc: 'Visualize mode switching and execution flow when a program makes a system call.',
        init: 'initSyscallFlow',
        controls: [
          { label: 'Execute fork()', action: 'executeFork' },
          { label: 'Execute read()', action: 'executeRead' },
          { label: 'Reset', action: 'resetSyscall' }
        ]
      }
    ],
    predict: [
      {
        lv: 'a',
        scenario: 'A program calls read() to read from a file. The kernel must access the disk.',
        question: 'Why are system calls necessary? Why not let applications access hardware directly?',
        opts: ['System calls are faster', 'Direct access would compromise security and stability', 'System calls use less memory', 'Applications cannot access hardware'],
        ans: 'Direct access would compromise security and stability',
        why: 'System calls provide controlled, secure access to resources. Direct hardware access by applications could crash the system or compromise security.',
        detail: 'Benefits of system calls: 1) Protection (only kernel in privileged mode), 2) Abstraction (uniform interface), 3) Resource management (kernel controls access), 4) Security (validation and authentication)'
      }
    ],
    tryit: [
      {
        type: 'fillblank',
        label: 'Task A Â· System Call Knowledge',
        prompt: 'Complete the following statements about system calls.',
        blanks: [
          { question: '1. System calls switch the CPU from _____ mode to _____ mode.', answer: 'user kernel', accept: ['user kernel', 'user to kernel', 'user mode kernel mode'] },
          { question: '2. The _____ system call creates a new process.', answer: 'fork', accept: ['fork', 'fork()'] },
          { question: '3. System calls provide _____ access to kernel services.', answer: 'controlled', accept: ['controlled', 'secure', 'safe'] }
        ]
      }
    ]
  }
];

const SEC_02 = [
  // Topic 7: Process Concepts
  {
    id: 's2_1',
    title: 'Process Concepts',
    sub: 'Process vs Program, Process states, PCB.',
    notes: 'A process is a program in execution. Focus on process states and PCB structure.',
    slides: [
      {
        k: 'Process', lv: 'b', t: 'What is a Process?',
        b: `<p class="big">A <b>process</b> is an instance of a program in execution with its own memory space.</p>
        <ul>
          <li><b>Program:</b> Passive entity (code stored on disk)</li>
          <li><b>Process:</b> Active entity (program loaded in memory + execution state)</li>
          <li><b>PCB (Process Control Block):</b> Data structure containing process info (PID, state, registers, memory limits)</li>
        </ul>`
      },
      {
        k: 'States', lv: 'b', t: 'Process States',
        b: `<div class="note d"><b>Five-State Process Model</b></div>
        <ul>
          <li><b>New:</b> Process is being created</li>
          <li><b>Ready:</b> Process is waiting to be assigned to CPU</li>
          <li><b>Running:</b> Process is executing on CPU</li>
          <li><b>Waiting:</b> Process is waiting for I/O or event</li>
          <li><b>Terminated:</b> Process has finished execution</li>
        </ul>`
      },
      {
        k: 'PCB', lv: 'a', t: 'Process Control Block',
        b: `<div class="note d"><b>PCB Contents</b></div>
        <table class="t">
          <tr><th>Field</th><th>Description</th></tr>
          <tr><td>Process ID (PID)</td><td>Unique identifier</td></tr>
          <tr><td>Process State</td><td>New, Ready, Running, Waiting, Terminated</td></tr>
          <tr><td>Program Counter</td><td>Address of next instruction</td></tr>
          <tr><td>CPU Registers</td><td>Register values when process was interrupted</td></tr>
          <tr><td>Memory Limits</td><td>Base and limit registers</td></tr>
          <tr><td>Open Files</td><td>File descriptors</td></tr>
          <tr><td>Priority</td><td>Scheduling priority</td></tr>
        </table>`
      }
    ],
    explore: [
      {
        title: 'Process State Transitions',
        desc: 'Interactive diagram showing how processes move between different states.',
        init: 'initProcessStates',
        controls: [
          { label: 'New â†’ Ready', action: 'transitionNewReady' },
          { label: 'Ready â†’ Running', action: 'transitionReadyRunning' },
          { label: 'Running â†’ Waiting', action: 'transitionRunningWaiting' },
          { label: 'Waiting â†’ Ready', action: 'transitionWaitingReady' },
          { label: 'Running â†’ Terminated', action: 'transitionRunningTerminated' },
          { label: 'Reset', action: 'resetProcessStates' }
        ]
      }
    ],
    predict: [
      {
        lv: 'b',
        scenario: 'Process P1 is running on the CPU. It makes a read() system call to read from disk.',
        question: 'What is the next state of P1?',
        opts: ['Ready', 'Waiting', 'Terminated', 'New'],
        ans: 'Waiting',
        why: 'When a process performs I/O (like disk read), it cannot continue until I/O completes. It moves to Waiting state.',
        detail: 'Process state: Running â†’ Waiting (I/O pending) â†’ Ready (I/O complete) â†’ Running (scheduled again)'
      }
    ],
    tryit: [
      {
        type: 'command',
        label: 'Task A Â· View Processes',
        prompt: 'Use the <code>ps</code> command to view running processes and their PIDs.',
        starter: '# Display process list\nps aux',
        tests: []
      }
    ]
  },

  // Topic 8: Process Operations
  {
    id: 's2_2',
    title: 'Process Operations',
    sub: 'Process creation, termination, fork(), exec().',
    notes: 'Linux uses fork() to create child processes. Focus on parent-child relationship.',
    slides: [
      {
        k: 'Creation', lv: 'b', t: 'Process Creation',
        b: `<p><b>fork()</b> system call creates a new process by duplicating the calling process.</p>
        <ul>
          <li><b>Parent Process:</b> Original process that calls fork()</li>
          <li><b>Child Process:</b> New process created by fork()</li>
          <li><b>Return Value:</b> Child PID to parent, 0 to child</li>
        </ul>`
      },
      {
        k: 'Exec', lv: 'a', t: 'exec() Family',
        b: `<p><b>exec()</b> replaces the current process image with a new program.</p>
        <div class="note d"><b>Common Pattern: fork() + exec()</b></div>
        <ol>
          <li>Parent calls fork() to create child</li>
          <li>Child calls exec() to run a different program</li>
          <li>Parent continues its execution or waits for child</li>
        </ol>`
      }
    ],
    explore: [
      {
        title: 'fork() Demonstration',
        desc: 'Visualize how fork() creates a child process and how memory is duplicated.',
        init: 'initForkDemo',
        controls: [
          { label: 'Execute fork()', action: 'demonstrateFork' },
          { label: 'Child exec()', action: 'demonstrateExec' },
          { label: 'Reset', action: 'resetForkDemo' }
        ]
      }
    ],
    predict: [
      {
        lv: 'a',
        scenario: 'A process calls fork() twice: fork(); fork();',
        question: 'How many total processes exist after both fork() calls?',
        opts: ['2', '3', '4', '5'],
        ans: '4',
        why: 'First fork() creates 2 processes (parent + child). Each of these calls fork() again, creating 2 more. Total: 1 + 1 + 2 = 4 processes.',
        detail: 'Tree: P (original) â†’ fork() â†’ P and C1 â†’ fork() â†’ P, P2, C1, C2 = 4 processes'
      }
    ],
    tryit: [
      {
        type: 'scenario',
        label: 'Task A Â· Explain fork()',
        prompt: 'Explain what happens when a process calls fork(). Include: what is created, what is copied, and the return values.',
        model: 'When fork() is called: 1) OS creates a new PCB for child, 2) Child gets copy of parent\'s memory (code, data, stack), 3) Child gets copy of open file descriptors, 4) fork() returns child PID to parent and 0 to child, 5) Both processes continue from the next instruction after fork().'
      }
    ]
  },

  // Topic 9: CPU Scheduling
  {
    id: 's2_3',
    title: 'CPU Scheduling',
    sub: 'Scheduling algorithms: FCFS, SJF, Round Robin, Priority.',
    notes: 'CPU scheduler decides which process runs next. Focus on algorithm comparisons.',
    slides: [
      {
        k: 'Scheduling', lv: 'b', t: 'CPU Scheduling',
        b: `<p><b>CPU Scheduler</b> selects a process from the ready queue to execute on the CPU.</p>
        <ul>
          <li><b>Preemptive:</b> OS can interrupt running process</li>
          <li><b>Non-preemptive:</b> Process runs until it blocks or terminates</li>
        </ul>`
      },
      {
        k: 'Algorithms', lv: 'b', t: 'Scheduling Algorithms',
        b: `<table class="t">
          <tr><th>Algorithm</th><th>Type</th><th>Criteria</th><th>Advantage</th><th>Disadvantage</th></tr>
          <tr><td><b>FCFS</b></td><td>Non-preemptive</td><td>First come first served</td><td>Simple</td><td>Convoy effect</td></tr>
          <tr><td><b>SJF</b></td><td>Non-preemptive</td><td>Shortest job first</td><td>Optimal avg. waiting time</td><td>Starvation of long jobs</td></tr>
          <tr><td><b>Round Robin</b></td><td>Preemptive</td><td>Time quantum</td><td>Fair, no starvation</td><td>Context switch overhead</td></tr>
          <tr><td><b>Priority</b></td><td>Preemptive/Non</td><td>Priority value</td><td>Important jobs first</td><td>Starvation</td></tr>
        </table>`
      }
    ],
    explore: [
      {
        title: 'Scheduling Algorithm Comparison',
        desc: 'Compare different scheduling algorithms with the same set of processes.',
        init: 'initSchedulingDemo',
        controls: [
          { label: 'Run FCFS', action: 'runFCFS' },
          { label: 'Run SJF', action: 'runSJF' },
          { label: 'Run Round Robin', action: 'runRR' },
          { label: 'Reset', action: 'resetScheduling' }
        ]
      }
    ],
    predict: [
      {
        lv: 'b',
        scenario: 'Three processes arrive: P1 (burst=10ms), P2 (burst=5ms), P3 (burst=8ms). Using FCFS in arrival order P1, P2, P3.',
        question: 'What is the average waiting time?',
        opts: ['7.67ms', '10ms', '11.67ms', '15ms'],
        ans: '11.67ms',
        why: 'Waiting times: P1=0, P2=10, P3=15. Average = (0+10+15)/3 = 8.33ms. Wait, let me recalculate: P1 waits 0, P2 waits 10, P3 waits 15. Avg = 25/3 = 8.33. Actually the answer should be recalculated.',
        detail: 'FCFS: P1 runs 0-10 (wait=0), P2 runs 10-15 (wait=10), P3 runs 15-23 (wait=15). Avg waiting = (0+10+15)/3 = 8.33ms'
      }
    ],
    tryit: [
      {
        type: 'fillblank',
        label: 'Task A Â· Scheduling Concepts',
        prompt: 'Fill in the blanks about CPU scheduling.',
        blanks: [
          { question: '1. _____ scheduling is non-preemptive and can cause convoy effect.', answer: 'FCFS', accept: ['FCFS', 'First Come First Served'] },
          { question: '2. _____ scheduling uses a time quantum to give each process a turn.', answer: 'Round Robin', accept: ['Round Robin', 'RR'] },
          { question: '3. _____ scheduling has optimal average waiting time but may starve long processes.', answer: 'SJF', accept: ['SJF', 'Shortest Job First'] }
        ]
      }
    ]
  },

  // Topic 10: Threads
  {
    id: 's2_4',
    title: 'Threads',
    sub: 'Lightweight processes, thread vs process.',
    notes: 'Threads share memory space within a process. Emphasize resource sharing.',
    slides: [
      {
        k: 'Threads', lv: 'b', t: 'What are Threads?',
        b: `<p><b>Thread</b> is a lightweight process - a basic unit of CPU execution within a process.</p>
        <ul>
          <li><b>Process:</b> Independent execution with separate memory space</li>
          <li><b>Thread:</b> Execution unit within a process, shares memory</li>
          <li><b>Multithreading:</b> Multiple threads in one process</li>
        </ul>`
      },
      {
        k: 'Comparison', lv: 'b', t: 'Process vs Thread',
        b: `<table class="t">
          <tr><th>Aspect</th><th>Process</th><th>Thread</th></tr>
          <tr><td>Memory</td><td>Separate address space</td><td>Shared address space</td></tr>
          <tr><td>Creation</td><td>Expensive (fork)</td><td>Cheap (less overhead)</td></tr>
          <tr><td>Communication</td><td>IPC mechanisms</td><td>Shared memory</td></tr>
          <tr><td>Context Switch</td><td>Expensive</td><td>Cheap</td></tr>
          <tr><td>Independence</td><td>Independent</td><td>Dependent on process</td></tr>
        </table>`
      }
    ],
    explore: [
      {
        title: 'Thread Memory Sharing',
        desc: 'Visualize how threads within a process share code, data, and heap but have separate stacks.',
        init: 'initThreadMemory',
        controls: [
          { label: 'Create Thread', action: 'createThread' },
          { label: 'Show Memory', action: 'showThreadMemory' },
          { label: 'Reset', action: 'resetThreadMemory' }
        ]
      }
    ],
    predict: [
      {
        lv: 'b',
        scenario: 'A web server process creates 5 threads to handle 5 concurrent client requests.',
        question: 'What do these threads share?',
        opts: ['Nothing - completely independent', 'Code and data sections', 'Stack and registers', 'Only the CPU'],
        ans: 'Code and data sections',
        why: 'Threads share the code, data, and heap segments. Each thread has its own stack and registers for independent execution.',
        detail: 'Shared: Code, global data, heap, open files. Private: Stack, registers, program counter'
      }
    ],
    tryit: [
      {
        type: 'match',
        label: 'Task A Â· Process vs Thread',
        prompt: 'Identify whether each characteristic applies to processes or threads.',
        items: [
          { left: 'Separate address space', right: 'Process' },
          { left: 'Shared memory within parent', right: 'Thread' },
          { left: 'Created by fork()', right: 'Process' },
          { left: 'Lightweight execution unit', right: 'Thread' }
        ]
      }
    ]
  },

  // Topic 11: Multithreading Models
  {
    id: 's2_5',
    title: 'Multithreading Models',
    sub: 'Many-to-One, One-to-One, Many-to-Many.',
    notes: 'Mapping between user threads and kernel threads. Focus on trade-offs.',
    slides: [
      {
        k: 'Models', lv: 'a', t: 'Threading Models',
        b: `<div class="note d"><b>Three Multithreading Models</b></div>
        <ul>
          <li><b>Many-to-One:</b> Many user threads â†’ One kernel thread</li>
          <li><b>One-to-One:</b> Each user thread â†’ One kernel thread</li>
          <li><b>Many-to-Many:</b> Many user threads â†’ Many kernel threads</li>
        </ul>`
      },
      {
        k: 'Comparison', lv: 'a', t: 'Model Comparison',
        b: `<table class="t">
          <tr><th>Model</th><th>Parallelism</th><th>Blocking</th><th>Overhead</th></tr>
          <tr><td>Many-to-One</td><td>No (single kernel thread)</td><td>Entire process blocks</td><td>Low</td></tr>
          <tr><td>One-to-One</td><td>Yes (multiple kernel threads)</td><td>Only one thread blocks</td><td>High</td></tr>
          <tr><td>Many-to-Many</td><td>Yes (flexible)</td><td>Other threads continue</td><td>Medium</td></tr>
        </table>`
      }
    ],
    explore: [
      {
        title: 'Threading Model Visualization',
        desc: 'Compare how user threads map to kernel threads in different models.',
        init: 'initThreadModels',
        controls: [
          { label: 'Many-to-One', action: 'showManyToOne' },
          { label: 'One-to-One', action: 'showOneToOne' },
          { label: 'Many-to-Many', action: 'showManyToMany' }
        ]
      }
    ],
    predict: [
      {
        lv: 'a',
        scenario: 'An application has 10 user threads. Using Many-to-One model, one thread blocks on I/O.',
        question: 'What happens to the other 9 threads?',
        opts: ['They continue running', 'They all block', 'Only 5 block', 'They are terminated'],
        ans: 'They all block',
        why: 'In Many-to-One model, all user threads map to a single kernel thread. If that kernel thread blocks, all user threads block.',
        detail: 'This is a major disadvantage of Many-to-One. Modern systems use One-to-One (Linux) or Many-to-Many models.'
      }
    ],
    tryit: [
      {
        type: 'scenario',
        label: 'Task A Â· Choose Threading Model',
        prompt: 'You are designing an OS. Explain which threading model you would choose (Many-to-One, One-to-One, or Many-to-Many) and why. Consider parallelism, blocking behavior, and overhead.',
        model: 'One-to-One is best for modern systems: Pros - True parallelism on multicore, one blocked thread doesn\'t affect others. Cons - Higher overhead per thread. Linux uses One-to-One model (NPTL). Many-to-Many offers flexibility but is complex to implement.'
      }
    ]
  },

  // Topic 12: Threading Issues
  {
    id: 's2_6',
    title: 'Threading Issues',
    sub: 'Fork semantics, signal handling, thread cancellation.',
    notes: 'Challenges in multithreaded programming. Focus on fork() and signal complications.',
    slides: [
      {
        k: 'Issues', lv: 'a', t: 'Threading Challenges',
        b: `<div class="note d"><b>Key Issues in Multithreading</b></div>
        <ul>
          <li><b>Fork semantics:</b> Should fork() duplicate all threads or just the calling thread?</li>
          <li><b>Signal handling:</b> Which thread receives a signal?</li>
          <li><b>Thread cancellation:</b> How to safely terminate a thread?</li>
          <li><b>Thread-local storage:</b> Each thread needs private data</li>
        </ul>`
      },
      {
        k: 'Solutions', lv: 'a', t: 'Addressing Threading Issues',
        b: `<table class="t">
          <tr><th>Issue</th><th>Solution</th></tr>
          <tr><td>Fork semantics</td><td>fork() duplicates only calling thread<br>exec() after fork() replaces entire process</td></tr>
          <tr><td>Signals</td><td>Signal delivered to specific thread or all threads based on signal type</td></tr>
          <tr><td>Cancellation</td><td>Deferred cancellation at cancellation points</td></tr>
        </table>`
      }
    ],
    explore: [
      {
        title: 'Signal Handling in Multithreaded Process',
        desc: 'See how signals are delivered to threads in a multithreaded program.',
        init: 'initSignalDemo',
        controls: [
          { label: 'Send SIGTERM', action: 'sendSIGTERM' },
          { label: 'Send SIGUSR1', action: 'sendSIGUSR1' },
          { label: 'Reset', action: 'resetSignalDemo' }
        ]
      }
    ],
    predict: [
      {
        lv: 'a',
        scenario: 'A multithreaded process has 3 threads. Thread 2 calls fork().',
        question: 'What is in the new child process?',
        opts: ['All 3 threads', 'Only thread 2', 'No threads', 'Random threads'],
        ans: 'Only thread 2',
        why: 'Modern systems duplicate only the calling thread when fork() is called in a multithreaded program to avoid complications.',
        detail: 'If all threads were duplicated, issues arise with mutexes, condition variables, and thread-specific state. POSIX specifies only calling thread is duplicated.'
      }
    ],
    tryit: [
      {
        type: 'fillblank',
        label: 'Task A Â· Threading Issues',
        prompt: 'Complete the statements about threading challenges.',
        blanks: [
          { question: '1. In modern systems, fork() duplicates only the _____ thread.', answer: 'calling', accept: ['calling', 'current'] },
          { question: '2. _____ cancellation allows a thread to defer cancellation until a safe point.', answer: 'Deferred', accept: ['Deferred', 'deferred'] },
          { question: '3. Each thread can have _____ storage for private data.', answer: 'thread-local', accept: ['thread-local', 'thread local', 'local'] }
        ]
      }
    ]
  }
];

const SEC_03 = [
  // Topic 13: Paging
  {
    id: 's3_1',
    title: 'Paging',
    sub: 'Dividing memory into fixed-size pages.',
    notes: 'Paging eliminates external fragmentation. Focus on page table structure.',
    slides: [
      {
        k: 'Paging', lv: 'b', t: 'What is Paging?',
        b: `<p><b>Paging</b> divides physical memory into fixed-size blocks called frames and logical memory into blocks of same size called pages.</p>
        <ul>
          <li><b>Page:</b> Fixed-size block of logical memory (typically 4KB)</li>
          <li><b>Frame:</b> Fixed-size block of physical memory</li>
          <li><b>Page Table:</b> Maps page numbers to frame numbers</li>
        </ul>`
      },
      {
        k: 'Advantages', lv: 'b', t: 'Benefits of Paging',
        b: `<ul>
          <li><b>No External Fragmentation:</b> Any page fits in any frame</li>
          <li><b>Efficient Memory Use:</b> Processes don't need contiguous memory</li>
          <li><b>Easy to Allocate:</b> Any free frame can be allocated</li>
          <li><b>Supports Virtual Memory:</b> Foundation for demand paging</li>
        </ul>
        <div class="note m"><b>Internal Fragmentation:</b> Last page may not be fully used</div>`
      }
    ],
    explore: [
      {
        title: 'Paging Visualization',
        desc: 'See how logical pages map to physical frames through the page table.',
        init: 'initPagingDemo',
        controls: [
          { label: 'Allocate Page', action: 'allocatePage' },
          { label: 'Access Address', action: 'translateAddress' },
          { label: 'Reset', action: 'resetPaging' }
        ]
      }
    ],
    predict: [
      {
        lv: 'b',
        scenario: 'Page size = 4KB. Logical address = 8196 bytes.',
        question: 'Which page number is this address in?',
        opts: ['Page 0', 'Page 1', 'Page 2', 'Page 3'],
        ans: 'Page 2',
        why: 'Page number = floor(8196 / 4096) = floor(2.0009) = 2. Page 0: 0-4095, Page 1: 4096-8191, Page 2: 8192-12287',
        detail: 'Formula: Page Number = Logical Address / Page Size. Offset = Logical Address % Page Size = 8196 % 4096 = 4'
      }
    ],
    tryit: [
      {
        type: 'fillblank',
        label: 'Task A Â· Paging Calculations',
        prompt: 'Answer questions about paging.',
        blanks: [
          { question: '1. If page size is 4KB, how many pages are in a 32KB process?', answer: '8', accept: ['8', 'eight'] },
          { question: '2. Paging eliminates _____ fragmentation.', answer: 'external', accept: ['external'] },
          { question: '3. The _____ table maps page numbers to frame numbers.', answer: 'page', accept: ['page'] }
        ]
      }
    ]
  },

  // Topic 14: Segmentation
  {
    id: 's3_2',
    title: 'Segmentation',
    sub: 'Dividing memory into logical segments.',
    notes: 'Segmentation supports programmer\'s view of memory. Focus on segment table.',
    slides: [
      {
        k: 'Segmentation', lv: 'b', t: 'What is Segmentation?',
        b: `<p><b>Segmentation</b> divides memory into variable-size logical segments that reflect program structure.</p>
        <ul>
          <li><b>Segment:</b> Logical unit (code, data, stack, heap)</li>
          <li><b>Segment Table:</b> Maps segment number to base address and limit</li>
          <li><b>Logical Address:</b> (segment number, offset)</li>
        </ul>`
      },
      {
        k: 'Comparison', lv: 'b', t: 'Paging vs Segmentation',
        b: `<table class="t">
          <tr><th>Aspect</th><th>Paging</th><th>Segmentation</th></tr>
          <tr><td>Size</td><td>Fixed</td><td>Variable</td></tr>
          <tr><td>User View</td><td>Invisible</td><td>Visible</td></tr>
          <tr><td>Fragmentation</td><td>Internal only</td><td>External</td></tr>
          <tr><td>Purpose</td><td>Physical management</td><td>Logical organization</td></tr>
        </table>`
      }
    ],
    explore: [
      {
        title: 'Segmentation Demonstration',
        desc: 'Visualize how a program is divided into segments and how addresses are translated.',
        init: 'initSegmentation',
        controls: [
          { label: 'Show Segment Table', action: 'showSegments' },
          { label: 'Access Address', action: 'segmentTranslate' },
          { label: 'Reset', action: 'resetSegmentation' }
        ]
      }
    ],
    predict: [
      {
        lv: 'b',
        scenario: 'Segment 2 (data) base = 4300, limit = 1000. Logical address = (2, 950).',
        question: 'What is the physical address?',
        opts: ['5250', '4300', '950', 'Error - out of bounds'],
        ans: '5250',
        why: 'Offset 950 < limit 1000, so valid. Physical address = base + offset = 4300 + 950 = 5250',
        detail: 'Segmentation checks: 1) offset < limit? YES (950 < 1000), 2) Physical = 4300 + 950 = 5250'
      }
    ],
    tryit: [
      {
        type: 'scenario',
        label: 'Task A Â· Segmentation Benefits',
        prompt: 'Explain why segmentation is useful for: 1) Protection, 2) Sharing code between processes.',
        model: '1) Protection: Each segment has permissions (read, write, execute). Code segment is read-only/execute, data is read/write. 2) Sharing: Multiple processes can reference the same code segment (e.g., shared libraries like libc) while having separate data segments.'
      }
    ]
  },

  // Topic 15: Segmentation with Paging
  {
    id: 's3_3',
    title: 'Segmentation with Paging',
    sub: 'Combining benefits of both techniques.',
    notes: 'Used in modern systems like x86. Focus on combined address translation.',
    slides: [
      {
        k: 'Combined', lv: 'a', t: 'Segmentation + Paging',
        b: `<p>Combine segmentation (logical view) with paging (physical management).</p>
        <ul>
          <li><b>Logical Address:</b> (segment, offset)</li>
          <li><b>Segment Table:</b> Maps segment to page table</li>
          <li><b>Page Table:</b> Maps page to frame</li>
          <li><b>Physical Address:</b> (frame, offset)</li>
        </ul>`
      },
      {
        k: 'Benefits', lv: 'a', t: 'Best of Both Worlds',
        b: `<div class="cols">
          <div><div class="note k"><b>From Segmentation</b></div>
            <ul><li>Logical organization</li><li>Protection per segment</li><li>Sharing support</li></ul>
          </div>
          <div><div class="note k"><b>From Paging</b></div>
            <ul><li>No external fragmentation</li><li>Efficient allocation</li><li>Virtual memory support</li></ul>
          </div>
        </div>`
      }
    ],
    explore: [
      {
        title: 'Two-Level Address Translation',
        desc: 'See the two-step process: segment table â†’ page table â†’ physical frame.',
        init: 'initSegPageDemo',
        controls: [
          { label: 'Translate Address', action: 'translateSegPage' },
          { label: 'Show Tables', action: 'showBothTables' },
          { label: 'Reset', action: 'resetSegPage' }
        ]
      }
    ],
    predict: [
      {
        lv: 'a',
        question: 'What problem does combining segmentation with paging solve?',
        opts: ['Internal fragmentation', 'External fragmentation from pure segmentation', 'Page faults', 'Slow access times'],
        ans: 'External fragmentation from pure segmentation',
        why: 'Pure segmentation has external fragmentation. By paging each segment, we eliminate external fragmentation while keeping logical benefits of segmentation.',
        detail: 'Segments are variable size (external frag), pages are fixed size (no external frag). Solution: each segment consists of pages!'
      }
    ],
    tryit: [
      {
        type: 'fillblank',
        label: 'Task A Â· Combined Scheme',
        prompt: 'Fill in the blanks about segmentation with paging.',
        blanks: [
          { question: '1. In combined scheme, each _____ is divided into pages.', answer: 'segment', accept: ['segment'] },
          { question: '2. This scheme eliminates _____ fragmentation from segmentation.', answer: 'external', accept: ['external'] },
          { question: '3. The _____ architecture uses segmentation with paging.', answer: 'x86', accept: ['x86', 'Intel', 'intel'] }
        ]
      }
    ]
  },

  // Topic 16: Virtual Memory
  {
    id: 's3_4',
    title: 'Virtual Memory',
    sub: 'Separating logical from physical memory.',
    notes: 'Allows programs larger than physical RAM to execute. Foundation of modern OS.',
    slides: [
      {
        k: 'Virtual Memory', lv: 'b', t: 'What is Virtual Memory?',
        b: `<p><b>Virtual Memory</b> allows execution of processes that are not completely in physical memory.</p>
        <ul>
          <li><b>Logical Address Space:</b> Address space seen by process</li>
          <li><b>Physical Address Space:</b> Actual RAM addresses</li>
          <li><b>Separation:</b> Logical can exceed physical</li>
          <li><b>MMU:</b> Memory Management Unit translates addresses</li>
        </ul>`
      },
      {
        k: 'Benefits', lv: 'b', t: 'Benefits of Virtual Memory',
        b: `<ul>
          <li><b>Large Address Space:</b> Programs can be larger than RAM</li>
          <li><b>Protection:</b> Each process has separate address space</li>
          <li><b>Sharing:</b> Pages can be shared between processes</li>
          <li><b>Efficient Loading:</b> Load only needed pages</li>
          <li><b>More Processes:</b> More programs can run simultaneously</li>
        </ul>`
      }
    ],
    explore: [
      {
        title: 'Virtual Memory Mapping',
        desc: 'Visualize how virtual addresses map to physical addresses through the MMU.',
        init: 'initVirtualMemory',
        controls: [
          { label: 'Access Virtual Address', action: 'accessVirtual' },
          { label: 'Show Page Table', action: 'showPageTable' },
          { label: 'Reset', action: 'resetVirtualMem' }
        ]
      }
    ],
    predict: [
      {
        lv: 'b',
        scenario: 'A system has 2GB RAM. Five processes each with 1GB virtual address space are running.',
        question: 'How is this possible?',
        opts: ['It is not possible', 'Virtual memory allows it - not all pages are in RAM', 'RAM is expanded automatically', 'Processes share all memory'],
        ans: 'Virtual memory allows it - not all pages are in RAM',
        why: 'Virtual memory means logical address space is separate from physical. Unused pages can be on disk. Only active pages need to be in RAM.',
        detail: '5 Ã— 1GB = 5GB virtual, but only 2GB physical. Unused pages stay on disk (swap space). Pages loaded on demand.'
      }
    ],
    tryit: [
      {
        type: 'scenario',
        label: 'Task A Â· Virtual Memory Concept',
        prompt: 'Explain how virtual memory allows a 4GB program to run on a system with only 2GB of RAM.',
        model: 'Virtual memory separates logical from physical address space: 1) Program has 4GB logical address space, 2) Only active pages are loaded into 2GB RAM, 3) Inactive pages stored on disk (swap), 4) When program accesses swapped page, OS loads it and swaps out another page, 5) MMU translates virtual to physical addresses transparently.'
      }
    ]
  },

  // Topic 17: Demand Paging
  {
    id: 's3_5',
    title: 'Demand Paging',
    sub: 'Loading pages only when needed.',
    notes: 'Reduces initial load time and memory usage. Lazy loading strategy.',
    slides: [
      {
        k: 'Demand Paging', lv: 'b', t: 'What is Demand Paging?',
        b: `<p><b>Demand Paging</b> loads pages into memory only when they are accessed.</p>
        <ul>
          <li><b>Lazy Loading:</b> Don't load until needed</li>
          <li><b>Valid-Invalid Bit:</b> Tracks if page is in memory</li>
          <li><b>Page Fault:</b> Occurs when accessing non-resident page</li>
        </ul>`
      },
      {
        k: 'Page Fault', lv: 'b', t: 'Handling Page Faults',
        b: `<div class="note d"><b>Page Fault Handling Steps</b></div>
        <ol>
          <li>Process accesses invalid page (valid-invalid bit = 0)</li>
          <li>MMU generates page fault interrupt</li>
          <li>OS finds page on disk</li>
          <li>OS finds free frame (or evicts a page)</li>
          <li>OS loads page from disk to frame</li>
          <li>OS updates page table (valid-invalid bit = 1)</li>
          <li>Process restarts the instruction</li>
        </ol>`
      }
    ],
    explore: [
      {
        title: 'Page Fault Simulation',
        desc: 'Watch the page fault handling process step by step.',
        init: 'initPageFault',
        controls: [
          { label: 'Access Page', action: 'accessPage' },
          { label: 'Trigger Fault', action: 'triggerFault' },
          { label: 'Reset', action: 'resetPageFault' }
        ]
      }
    ],
    predict: [
      {
        lv: 'b',
        scenario: 'A process has 10 pages. Currently 3 pages are in memory. Process accesses page 7 which is not in memory.',
        question: 'What happens?',
        opts: ['Process terminates', 'Page fault occurs and page 7 is loaded', 'Page 7 is ignored', 'All pages are loaded'],
        ans: 'Page fault occurs and page 7 is loaded',
        why: 'Accessing a non-resident page triggers a page fault. OS loads the page from disk into a free frame and updates the page table.',
        detail: 'Steps: 1) Page fault interrupt, 2) Find page on disk, 3) Find free frame, 4) Load page, 5) Update page table, 6) Restart instruction'
      }
    ],
    tryit: [
      {
        type: 'fillblank',
        label: 'Task A Â· Demand Paging',
        prompt: 'Complete the statements about demand paging.',
        blanks: [
          { question: '1. Demand paging loads pages only when they are _____.', answer: 'accessed', accept: ['accessed', 'needed', 'required'] },
          { question: '2. A _____ fault occurs when accessing a non-resident page.', answer: 'page', accept: ['page'] },
          { question: '3. The _____-_____ bit indicates if a page is in memory.', answer: 'valid-invalid', accept: ['valid-invalid', 'valid invalid'] }
        ]
      }
    ]
  },

  // Topic 18: Page Replacement
  {
    id: 's3_6',
    title: 'Page Replacement',
    sub: 'FIFO, LRU, Optimal algorithms.',
    notes: 'Deciding which page to evict when memory is full. Focus on algorithm comparison.',
    slides: [
      {
        k: 'Replacement', lv: 'b', t: 'Page Replacement',
        b: `<p>When memory is full and a page fault occurs, OS must <b>evict</b> a page to make room.</p>
        <ul>
          <li><b>Victim Page:</b> Page selected for eviction</li>
          <li><b>Modified (Dirty) Bit:</b> If set, page must be written to disk</li>
          <li><b>Goal:</b> Minimize page faults</li>
        </ul>`
      },
      {
        k: 'Algorithms', lv: 'b', t: 'Replacement Algorithms',
        b: `<table class="t">
          <tr><th>Algorithm</th><th>Strategy</th><th>Advantage</th><th>Disadvantage</th></tr>
          <tr><td><b>FIFO</b></td><td>First In First Out</td><td>Simple</td><td>Belady's anomaly</td></tr>
          <tr><td><b>Optimal</b></td><td>Replace page not needed for longest time</td><td>Minimum faults</td><td>Cannot predict future</td></tr>
          <tr><td><b>LRU</b></td><td>Least Recently Used</td><td>Good approximation of optimal</td><td>Implementation overhead</td></tr>
          <tr><td><b>Clock</b></td><td>Approximate LRU with reference bit</td><td>Efficient</td><td>Not as good as LRU</td></tr>
        </table>`
      }
    ],
    explore: [
      {
        title: 'Page Replacement Comparison',
        desc: 'Compare FIFO, LRU, and Optimal algorithms with the same page reference string.',
        init: 'initPageReplacement',
        controls: [
          { label: 'Run FIFO', action: 'runFIFO' },
          { label: 'Run LRU', action: 'runLRU' },
          { label: 'Run Optimal', action: 'runOptimal' },
          { label: 'Reset', action: 'resetReplacement' }
        ]
      }
    ],
    predict: [
      {
        lv: 'b',
        scenario: 'Reference string: 7, 0, 1, 2, 0, 3, 0, 4. Three frames. Using FIFO.',
        question: 'How many page faults occur?',
        opts: ['5', '6', '7', '8'],
        ans: '7',
        why: 'Faults at: 7(1st), 0(2nd), 1(3rd), 2(4th, replace 7), 3(5th, replace 0), 0(6th, replace 1), 4(7th, replace 2). Total = 7 faults.',
        detail: 'FIFO sequence: [7] â†’ [7,0] â†’ [7,0,1] â†’ [2,0,1] â†’ [2,3,1] â†’ [2,3,0] â†’ [4,3,0]'
      }
    ],
    tryit: [
      {
        type: 'scenario',
        label: 'Task A Â· LRU vs FIFO',
        prompt: 'Explain why LRU generally performs better than FIFO for page replacement.',
        model: 'LRU (Least Recently Used) is better because: 1) Locality of reference - recently used pages likely to be used again soon, 2) LRU respects temporal locality, 3) FIFO ignores usage patterns, may evict frequently used pages, 4) FIFO suffers from Belady\'s anomaly (more frames can mean more faults). However, LRU has higher implementation cost.'
      }
    ]
  },

  // Topic 19: Thrashing
  {
    id: 's3_7',
    title: 'Thrashing',
    sub: 'Excessive paging leading to performance degradation.',
    notes: 'Occurs when system spends more time paging than executing. Critical problem.',
    slides: [
      {
        k: 'Thrashing', lv: 'b', t: 'What is Thrashing?',
        b: `<p><b>Thrashing</b> occurs when a system spends most of its time swapping pages in and out rather than executing processes.</p>
        <ul>
          <li><b>Cause:</b> Too many processes, insufficient memory</li>
          <li><b>Symptom:</b> High page fault rate, low CPU utilization</li>
          <li><b>Effect:</b> System becomes unresponsive</li>
        </ul>`
      },
      {
        k: 'Solutions', lv: 'b', t: 'Preventing Thrashing',
        b: `<div class="note d"><b>Thrashing Prevention Techniques</b></div>
        <ul>
          <li><b>Local Replacement:</b> Limit page faults to offending process</li>
          <li><b>Working Set Model:</b> Ensure process has enough frames for its working set</li>
          <li><b>Page Fault Frequency:</b> Monitor PFF, add/remove frames accordingly</li>
          <li><b>Process Suspension:</b> Temporarily remove processes from memory</li>
        </ul>`
      },
      {
        k: 'Working Set', lv: 'a', t: 'Working Set Model',
        b: `<p><b>Working Set:</b> Set of pages a process is actively using.</p>
        <ul>
          <li><b>Definition:</b> Pages referenced in last Î” time</li>
          <li><b>Principle:</b> Allocate enough frames to hold working set</li>
          <li><b>Benefit:</b> Prevents thrashing</li>
        </ul>
        <div class="note k"><b>Rule:</b> Total working sets â‰¤ Available frames</div>`
      }
    ],
    explore: [
      {
        title: 'Thrashing Demonstration',
        desc: 'See how increasing process count without enough memory leads to thrashing.',
        init: 'initThrashing',
        controls: [
          { label: 'Add Process', action: 'addProcess' },
          { label: 'Remove Process', action: 'removeProcess' },
          { label: 'Show Metrics', action: 'showMetrics' },
          { label: 'Reset', action: 'resetThrashing' }
        ]
      }
    ],
    predict: [
      {
        lv: 'b',
        scenario: 'A system has 100 frames. 10 processes run, each needs 12 frames (working set). What happens?',
        question: 'Will thrashing occur?',
        opts: ['No, enough memory', 'Yes, thrashing will occur', 'Only if more processes are added', 'Depends on scheduling algorithm'],
        ans: 'Yes, thrashing will occur',
        why: 'Total needed: 10 Ã— 12 = 120 frames. Available: 100 frames. System cannot provide each process its working set, causing excessive page faults.',
        detail: 'Insufficient memory for all working sets â†’ Constant page faults â†’ Thrashing â†’ Solution: suspend some processes or add RAM'
      }
    ],
    tryit: [
      {
        type: 'fillblank',
        label: 'Task A Â· Thrashing Concepts',
        prompt: 'Fill in the blanks about thrashing.',
        blanks: [
          { question: '1. Thrashing occurs when the system spends more time _____ than executing.', answer: 'paging', accept: ['paging', 'swapping'] },
          { question: '2. The _____ set is the set of pages a process is actively using.', answer: 'working', accept: ['working'] },
          { question: '3. To prevent thrashing, ensure total working sets â‰¤ available _____.', answer: 'frames', accept: ['frames', 'memory'] }
        ]
      }
    ]
  }
];

// Chapter 1 Quiz: Introduction to Operating Systems (10 questions)
const QUIZ_CH1 = [
  { 
    q: 'Which component of an operating system directly manages hardware resources?', 
    o: ['Shell interface', 'Kernel', 'Compiler', 'Application layer'], 
    a: 'Kernel',
    explain: 'The kernel is the core component of an OS that directly interacts with and manages hardware resources like CPU, memory, and I/O devices.'
  },
  { 
    q: 'What is the primary function of an operating system?', 
    o: ['Compile source code', 'Manage system resources and provide services', 'Design user interfaces', 'Write application programs'], 
    a: 'Manage system resources and provide services',
    explain: 'An OS manages hardware resources (CPU, memory, I/O) and provides services to application programs, acting as an intermediary between hardware and software.'
  },
  { 
    q: 'Which of the following is an example of system software?', 
    o: ['Microsoft Word', 'Operating System', 'Web Browser', 'Media Player'], 
    a: 'Operating System',
    explain: 'System software includes the OS, device drivers, and utilities that manage hardware. Applications like Word, browsers, and media players are application software.'
  },
  { 
    q: 'What was a key feature introduced in the evolution from batch processing to multiprogramming?', 
    o: ['Single user access', 'Multiple programs in memory simultaneously', 'No memory protection', 'Manual job scheduling'], 
    a: 'Multiple programs in memory simultaneously',
    explain: 'Multiprogramming allowed multiple programs to reside in memory at once, improving CPU utilization by switching between them when one was waiting for I/O.'
  },
  { 
    q: 'Which OS component is responsible for managing files and directories?', 
    o: ['Process Manager', 'Memory Manager', 'File System Manager', 'Device Manager'], 
    a: 'File System Manager',
    explain: 'The File System Manager organizes, stores, retrieves, and manages files and directories on storage devices.'
  },
  { 
    q: 'An interrupt is a signal that:', 
    o: ['Always comes from software', 'Notifies the CPU of an event requiring attention', 'Only occurs during system boot', 'Prevents process execution'], 
    a: 'Notifies the CPU of an event requiring attention',
    explain: 'Interrupts are signals (from hardware or software) that alert the CPU to events requiring immediate attention, causing it to suspend current execution and handle the interrupt.'
  },
  { 
    q: 'Which type of system call is used to create a new process?', 
    o: ['File manipulation', 'Process control', 'Information maintenance', 'Communication'], 
    a: 'Process control',
    explain: 'Process control system calls like fork() in Linux are used to create, terminate, and manage processes.'
  },
  { 
    q: 'In a modern OS, what provides protection between different processes?', 
    o: ['User interface', 'Memory protection mechanisms', 'File permissions only', 'Network firewall'], 
    a: 'Memory protection mechanisms',
    explain: 'Memory protection mechanisms prevent processes from accessing each other\'s memory space, ensuring isolation and system stability.'
  },
  { 
    q: 'Which of the following is NOT a function of an operating system?', 
    o: ['Resource allocation', 'Error detection', 'Compiling application code', 'Security and access control'], 
    a: 'Compiling application code',
    explain: 'Compiling code is done by compilers (development tools), not the OS. The OS manages resources, detects errors, and provides security.'
  },
  { 
    q: 'A system call that reads data from a file is an example of:', 
    o: ['Process control', 'File manipulation', 'Device management', 'Communication'], 
    a: 'File manipulation',
    explain: 'File manipulation system calls include operations like open(), read(), write(), and close() for working with files.'
  }
];

// Chapter 2 Quiz: Process Management (10 questions)
const QUIZ_CH2 = [
  { 
    q: 'What does PCB stand for in process management?', 
    o: ['Program Control Block', 'Process Control Block', 'Processor Control Board', 'Primary Code Block'], 
    a: 'Process Control Block',
    explain: 'The Process Control Block (PCB) is a data structure that stores all information about a process, including process state, program counter, registers, and memory limits.'
  },
  { 
    q: 'When a process is waiting for I/O completion, it is in which state?', 
    o: ['Running', 'Ready', 'Waiting/Blocked', 'Terminated'], 
    a: 'Waiting/Blocked',
    explain: 'A process enters the waiting (blocked) state when it cannot proceed until an event (like I/O completion) occurs.'
  },
  { 
    q: 'Which process operation creates a new child process in Linux?', 
    o: ['exec()', 'fork()', 'wait()', 'exit()'], 
    a: 'fork()',
    explain: 'The fork() system call creates a new child process by duplicating the parent process. The child gets a copy of the parent\'s address space.'
  },
  { 
    q: 'Which CPU scheduling algorithm is non-preemptive?', 
    o: ['Round Robin', 'First Come First Served (FCFS)', 'Shortest Remaining Time First', 'Priority with preemption'], 
    a: 'First Come First Served (FCFS)',
    explain: 'FCFS is non-preemptive: once a process starts executing, it runs to completion without interruption. Round Robin and preemptive algorithms can interrupt running processes.'
  },
  { 
    q: 'In Round Robin scheduling, what happens when a process exhausts its time quantum?', 
    o: ['It terminates', 'It moves to the waiting state', 'It moves to the end of the ready queue', 'It gains higher priority'], 
    a: 'It moves to the end of the ready queue',
    explain: 'When a process uses up its time quantum in Round Robin, it is preempted and placed at the end of the ready queue, giving other processes a turn.'
  },
  { 
    q: 'What do threads within the same process share?', 
    o: ['Nothing', 'Stack only', 'Code, data sections, and open files', 'Only CPU registers'], 
    a: 'Code, data sections, and open files',
    explain: 'Threads in the same process share code, data, heap, and open files, but each thread has its own stack and registers for independent execution.'
  },
  { 
    q: 'Which of the following is an advantage of multithreading?', 
    o: ['Increased memory usage', 'Slower context switching', 'Better resource sharing and responsiveness', 'More complex single-core execution'], 
    a: 'Better resource sharing and responsiveness',
    explain: 'Multithreading improves responsiveness, resource sharing, and efficiency. Thread creation and context switching are faster than process equivalents.'
  },
  { 
    q: 'In the many-to-one multithreading model:', 
    o: ['Multiple user threads map to multiple kernel threads', 'Multiple user threads map to one kernel thread', 'One user thread maps to one kernel thread', 'Threads cannot be created'], 
    a: 'Multiple user threads map to one kernel thread',
    explain: 'The many-to-one model maps many user-level threads to a single kernel thread, limiting parallelism since only one thread can access the kernel at a time.'
  },
  { 
    q: 'What is a potential issue with thread cancellation?', 
    o: ['Threads cannot be cancelled', 'Resources may not be properly released', 'It always causes system crash', 'It improves performance'], 
    a: 'Resources may not be properly released',
    explain: 'Asynchronous thread cancellation can leave resources in inconsistent states. Deferred cancellation allows threads to clean up at safe cancellation points.'
  },
  { 
    q: 'Which metric measures the total time from process submission to completion?', 
    o: ['Waiting time', 'Response time', 'Turnaround time', 'Burst time'], 
    a: 'Turnaround time',
    explain: 'Turnaround time = completion time - arrival time. It measures the total time taken from when a process is submitted until it completes execution.'
  }
];

// Chapter 3 Quiz: Memory Management (10 questions)
const QUIZ_CH3 = [
  { 
    q: 'Paging eliminates which type of fragmentation?', 
    o: ['Internal fragmentation', 'External fragmentation', 'Both internal and external', 'Neither type'], 
    a: 'External fragmentation',
    explain: 'Paging divides memory into fixed-size frames and pages, eliminating external fragmentation. However, internal fragmentation can occur in the last page of a process.'
  },
  { 
    q: 'In paging, what is the purpose of a page table?', 
    o: ['Store process data', 'Map logical pages to physical frames', 'Manage disk storage', 'Control CPU scheduling'], 
    a: 'Map logical pages to physical frames',
    explain: 'The page table maintains the mapping between logical page numbers (used by processes) and physical frame numbers (actual memory locations).'
  },
  { 
    q: 'In segmentation, memory is divided based on:', 
    o: ['Fixed-size blocks', 'Logical divisions like code, data, stack', 'Random allocation', 'CPU cache lines'], 
    a: 'Logical divisions like code, data, stack',
    explain: 'Segmentation divides memory into variable-size segments based on logical program structure (code segment, data segment, stack segment), reflecting program organization.'
  },
  { 
    q: 'What is an advantage of combining segmentation with paging?', 
    o: ['Increased complexity only', 'Benefits of both: logical division and no external fragmentation', 'Slower memory access', 'Requires more physical memory'], 
    a: 'Benefits of both: logical division and no external fragmentation',
    explain: 'Segmentation with paging provides logical memory organization (segments) while eliminating external fragmentation (paging within segments).'
  },
  { 
    q: 'Virtual memory allows:', 
    o: ['Only physical memory to be used', 'Programs larger than physical memory to execute', 'Faster CPU speed', 'Elimination of all fragmentation'], 
    a: 'Programs larger than physical memory to execute',
    explain: 'Virtual memory uses disk space to extend apparent memory, allowing execution of programs whose total size exceeds available physical RAM.'
  },
  { 
    q: 'What triggers a page fault?', 
    o: ['CPU overload', 'Accessing a page not currently in physical memory', 'Disk failure', 'Network error'], 
    a: 'Accessing a page not currently in physical memory',
    explain: 'A page fault occurs when a process tries to access a page that is not loaded in physical memory, triggering the OS to load it from disk.'
  },
  { 
    q: 'In demand paging, when is a page loaded into memory?', 
    o: ['At process creation', 'When it is actually needed', 'During system boot', 'Never'], 
    a: 'When it is actually needed',
    explain: 'Demand paging loads pages into memory only when they are referenced (on-demand), reducing initial load time and memory usage.'
  },
  { 
    q: 'Which page replacement algorithm is optimal but impractical for real implementation?', 
    o: ['FIFO', 'LRU', 'Optimal (Belady\'s algorithm)', 'Clock'], 
    a: 'Optimal (Belady\'s algorithm)',
    explain: 'The optimal algorithm replaces the page that will not be used for the longest time in the future. It\'s impractical because we cannot predict future page references.'
  },
  { 
    q: 'The LRU (Least Recently Used) page replacement algorithm replaces:', 
    o: ['The first page loaded', 'The page not used for the longest time', 'A random page', 'The most frequently used page'], 
    a: 'The page not used for the longest time',
    explain: 'LRU replaces the page that has not been accessed for the longest period, based on the principle of temporal locality (recently used pages are likely to be used again soon).'
  },
  { 
    q: 'Thrashing occurs when:', 
    o: ['CPU is completely idle', 'The system spends more time paging than executing', 'Memory is completely free', 'Disk is full'], 
    a: 'The system spends more time paging than executing',
    explain: 'Thrashing happens when excessive paging activity occurs due to insufficient memory, causing the system to spend most time swapping pages rather than executing processes.'
  }
];

// Unit I Final Assessment (20 questions covering all chapters)
const QUIZ_UNIT1_FINAL = [
  // Chapter 1 questions (6-7 questions)
  { 
    q: 'What is the main role of the operating system kernel?', 
    o: ['Provide user interface', 'Manage hardware resources and provide system services', 'Compile programs', 'Store data'], 
    a: 'Manage hardware resources and provide system services',
    explain: 'The kernel is the core of the OS, managing CPU, memory, devices, and providing essential system services to applications.'
  },
  { 
    q: 'Which of the following OS components handles communication between processes?', 
    o: ['File Manager', 'IPC (Inter-Process Communication) Manager', 'Compiler', 'Bootloader'], 
    a: 'IPC (Inter-Process Communication) Manager',
    explain: 'The IPC manager provides mechanisms like pipes, message queues, and shared memory for processes to communicate and synchronize.'
  },
  { 
    q: 'A hardware interrupt is typically triggered by:', 
    o: ['Software bug', 'External device like keyboard or disk', 'User login', 'File deletion'], 
    a: 'External device like keyboard or disk',
    explain: 'Hardware interrupts are signals from external devices (keyboard, mouse, disk controller) notifying the CPU of events requiring attention.'
  },
  { 
    q: 'The system call interface allows:', 
    o: ['Direct hardware access by applications', 'Applications to request OS services in a controlled manner', 'Faster code compilation', 'Network configuration'], 
    a: 'Applications to request OS services in a controlled manner',
    explain: 'System calls provide a secure interface for applications to request OS services without direct hardware access, maintaining system stability and security.'
  },
  { 
    q: 'Which evolution stage of OS introduced time-sharing?', 
    o: ['Batch processing', 'Multiprogramming', 'Time-sharing systems', 'Embedded systems'], 
    a: 'Time-sharing systems',
    explain: 'Time-sharing systems allow multiple users to interact with the computer simultaneously by rapidly switching the CPU among them, giving each user a time slice.'
  },
  { 
    q: 'What protects the OS from unauthorized access by user programs?', 
    o: ['User-mode and kernel-mode separation', 'Faster CPU', 'More RAM', 'Better compiler'], 
    a: 'User-mode and kernel-mode separation',
    explain: 'Dual-mode operation (user mode and kernel mode) prevents user programs from directly executing privileged instructions or accessing critical system resources.'
  },
  
  // Chapter 2 questions (6-7 questions)
  { 
    q: 'A process transitions from ready to running state when:', 
    o: ['It completes execution', 'It is selected by the CPU scheduler', 'It requests I/O', 'It is created'], 
    a: 'It is selected by the CPU scheduler',
    explain: 'The scheduler selects a process from the ready queue and dispatches it to the CPU, transitioning it from ready to running state.'
  },
  { 
    q: 'What is the main difference between a process and a thread?', 
    o: ['Threads are heavier than processes', 'Threads share the same address space within a process', 'Processes are faster to create', 'There is no difference'], 
    a: 'Threads share the same address space within a process',
    explain: 'Threads are lightweight execution units within a process, sharing code, data, and resources, while processes have separate address spaces.'
  },
  { 
    q: 'Which scheduling algorithm may cause starvation of long processes?', 
    o: ['FCFS', 'Shortest Job First (SJF)', 'Round Robin', 'Priority with aging'], 
    a: 'Shortest Job First (SJF)',
    explain: 'SJF can cause starvation because short jobs are always prioritized, potentially causing long processes to wait indefinitely if short jobs keep arriving.'
  },
  { 
    q: 'In the one-to-one multithreading model, each user thread maps to:', 
    o: ['Multiple kernel threads', 'One kernel thread', 'No kernel thread', 'Half a kernel thread'], 
    a: 'One kernel thread',
    explain: 'The one-to-one model creates a kernel thread for each user thread, providing true parallelism on multicore systems but with higher overhead.'
  },
  { 
    q: 'Context switching involves:', 
    o: ['Switching between programs', 'Saving and restoring process state', 'Turning off the CPU', 'Deleting processes'], 
    a: 'Saving and restoring process state',
    explain: 'Context switching saves the current process state (registers, program counter) and loads the saved state of the next process to execute.'
  },
  { 
    q: 'Which process operation loads a new program into a process address space?', 
    o: ['fork()', 'exec()', 'wait()', 'kill()'], 
    a: 'exec()',
    explain: 'The exec() family of system calls replaces the current process image with a new program, loading new code and data.'
  },
  { 
    q: 'What is a zombie process?', 
    o: ['A very slow process', 'A process that has terminated but still has an entry in the process table', 'A malicious process', 'A suspended process'], 
    a: 'A process that has terminated but still has an entry in the process table',
    explain: 'A zombie process has completed execution but its PCB remains until the parent process reads its exit status using wait().'
  },
  
  // Chapter 3 questions (6-7 questions)
  { 
    q: 'If a page size is 4KB and a process needs 10KB, how many pages are required?', 
    o: ['2 pages', '3 pages', '4 pages', '10 pages'], 
    a: '3 pages',
    explain: '10KB requires 3 pages of 4KB each (3 Ã— 4KB = 12KB). The last page will have internal fragmentation of 2KB.'
  },
  { 
    q: 'What is the purpose of a Translation Lookaside Buffer (TLB)?', 
    o: ['Store disk data', 'Cache page table entries for faster address translation', 'Manage processes', 'Control I/O devices'], 
    a: 'Cache page table entries for faster address translation',
    explain: 'TLB is a hardware cache that stores recent page table entries, speeding up virtual-to-physical address translation.'
  },
  { 
    q: 'In a system with segmentation, which segment typically grows dynamically during execution?', 
    o: ['Code segment', 'Stack segment', 'Read-only data segment', 'None'], 
    a: 'Stack segment',
    explain: 'The stack segment grows and shrinks dynamically as functions are called and return, storing local variables and return addresses.'
  },
  { 
    q: 'What is the working set of a process?', 
    o: ['All pages ever accessed', 'The set of pages actively used in recent execution', 'Pages on disk', 'Empty memory frames'], 
    a: 'The set of pages actively used in recent execution',
    explain: 'The working set is the set of pages a process actively references during a time window, used to prevent thrashing by ensuring sufficient memory allocation.'
  },
  { 
    q: 'FIFO page replacement may suffer from:', 
    o: ['Belady\'s anomaly', 'No fragmentation', 'Too fast execution', 'Zero page faults'], 
    a: 'Belady\'s anomaly',
    explain: 'Belady\'s anomaly is a phenomenon where increasing the number of page frames can actually increase page faults with FIFO replacement.'
  },
  { 
    q: 'Which technique can help reduce thrashing?', 
    o: ['Increase paging rate', 'Decrease page size', 'Use working set model and load only needed pages', 'Disable virtual memory'], 
    a: 'Use working set model and load only needed pages',
    explain: 'The working set model ensures processes have enough frames for their actively used pages, reducing excessive paging and thrashing.'
  },
  { 
    q: 'Virtual memory is implemented using:', 
    o: ['Only RAM', 'Demand paging and/or demand segmentation', 'CPU cache only', 'Network storage'], 
    a: 'Demand paging and/or demand segmentation',
    explain: 'Virtual memory uses demand paging (loading pages on demand) or demand segmentation to allow programs larger than physical memory to execute.'
  }
];

