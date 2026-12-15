// UNIT II – Linux Basics and Shell Programming
// Complete implementation with 24 topics following exact syllabus

// CHAPTER 4: Introduction to Linux (8 topics)
const SEC_04 = [
  // Topic 1: Introduction to Linux
  {
    id: 's4_1',
    title: 'Introduction to Linux',
    sub: 'What is Linux, features, advantages, applications.',
    notes: 'Explain Linux as an operating system, its key features, benefits, and real-world applications.',
    slides: [
      {
        k: 'Introduction', lv: 'b', t: 'What is Linux?',
        b: `<p class="big"><b>Linux</b> is a free, open-source Unix-like operating system kernel created by Linus Torvalds in 1991.</p>
        <ul>
          <li><b>Kernel:</b> Core component managing hardware resources</li>
          <li><b>Operating System:</b> Complete system with kernel + utilities + applications</li>
          <li><b>Open Source:</b> Source code freely available and modifiable</li>
          <li><b>Multi-user & Multi-tasking:</b> Multiple users and processes simultaneously</li>
        </ul>`
      },
      {
        k: 'Features', lv: 'b', t: 'Key Features of Linux',
        b: `<div class="cols">
          <div><ul>
            <li><b>Free and Open Source:</b> No licensing fees</li>
            <li><b>Portable:</b> Runs on various hardware</li>
            <li><b>Secure:</b> Strong permission system</li>
            <li><b>Stable:</b> Minimal crashes, long uptime</li>
          </ul></div>
          <div><ul>
            <li><b>Multi-user:</b> Multiple simultaneous users</li>
            <li><b>Multitasking:</b> Run multiple programs</li>
            <li><b>Hierarchical File System:</b> Tree structure</li>
            <li><b>Shell:</b> Powerful command-line interface</li>
          </ul></div>
        </div>`
      },
      {
        k: 'Advantages', lv: 'b', t: 'Advantages of Linux',
        b: `<ul>
          <li><b>Cost:</b> Free to download, use, and modify</li>
          <li><b>Security:</b> Less vulnerable to viruses and malware</li>
          <li><b>Stability:</b> Can run for years without rebooting</li>
          <li><b>Performance:</b> Efficient resource utilization</li>
          <li><b>Flexibility:</b> Highly customizable</li>
          <li><b>Community Support:</b> Large active community</li>
          <li><b>Privacy:</b> No data collection</li>
        </ul>`
      },
      {
        k: 'Applications', lv: 'r', t: 'Applications of Linux',
        b: `<table class="t">
          <tr><th>Domain</th><th>Usage</th></tr>
          <tr><td><b>Servers</b></td><td>Web servers (Apache, Nginx), database servers</td></tr>
          <tr><td><b>Cloud Computing</b></td><td>AWS, Google Cloud, Azure infrastructure</td></tr>
          <tr><td><b>Embedded Systems</b></td><td>Routers, IoT devices, smart TVs</td></tr>
          <tr><td><b>Supercomputers</b></td><td>500 fastest supercomputers run Linux</td></tr>
          <tr><td><b>Mobile Devices</b></td><td>Android is Linux-based</td></tr>
          <tr><td><b>Development</b></td><td>Programming, DevOps, automation</td></tr>
        </table>`
      }
    ],
    explore: [
      {
        title: 'Linux Features Demo',
        desc: 'Interactive demonstration of Linux features and capabilities.',
        init: 'initLinuxFeatures',
        controls: [
          { label: 'Show Multi-user', action: 'showMultiUser' },
          { label: 'Show Multitasking', action: 'showMultitask' },
          { label: 'Reset', action: 'resetLinuxFeatures' }
        ]
      }
    ],
    predict: [
      {
        lv: 'b',
        question: 'Which statement about Linux is TRUE?',
        opts: ['Linux requires expensive licenses', 'Linux is closed-source', 'Linux is open-source and free', 'Linux only runs on Intel processors'],
        ans: 'Linux is open-source and free',
        why: 'Linux is free and open-source software, available to everyone without licensing costs.',
        detail: 'Open-source means the source code is publicly available and can be modified and redistributed.'
      }
    ],
    tryit: [
      {
        type: 'match',
        label: 'Task A · Linux Features',
        prompt: 'Match each Linux feature with its description.',
        items: [
          { left: 'Open Source', right: 'Source code freely available' },
          { left: 'Multi-user', right: 'Multiple users simultaneously' },
          { left: 'Portable', right: 'Runs on various hardware' },
          { left: 'Secure', right: 'Strong permission system' }
        ]
      }
    ]
  },

  // Topic 2: History of Linux
  {
    id: 's4_2',
    title: 'History of Linux',
    sub: 'UNIX history, development of Linux, Linus Torvalds.',
    notes: 'Trace the evolution from UNIX to Linux and the role of Linus Torvalds.',
    slides: [
      {
        k: 'UNIX', lv: 'b', t: 'UNIX History',
        b: `<p><b>UNIX</b> was developed in 1969 at AT&T Bell Labs by Ken Thompson and Dennis Ritchie.</p>
        <table class="t">
          <tr><th>Year</th><th>Event</th></tr>
          <tr><td><b>1969</b></td><td>UNIX created at Bell Labs</td></tr>
          <tr><td><b>1973</b></td><td>UNIX rewritten in C language</td></tr>
          <tr><td><b>1983</b></td><td>BSD (Berkeley Software Distribution) released</td></tr>
          <tr><td><b>1983</b></td><td>Richard Stallman starts GNU Project</td></tr>
          <tr><td><b>1991</b></td><td>Linus Torvalds creates Linux kernel</td></tr>
          <tr><td><b>1992</b></td><td>Linux adopts GPL license</td></tr>
        </table>`
      },
      {
        k: 'Linux Birth', lv: 'b', t: 'Birth of Linux',
        b: `<div class="note d"><b>Linus Torvalds and Linux</b></div>
        <p>In 1991, <b>Linus Torvalds</b>, a Finnish computer science student, created Linux as a free alternative to MINIX (a Unix-like system).</p>
        <ul>
          <li><b>Initial Release:</b> August 25, 1991 (version 0.01)</li>
          <li><b>Motivation:</b> Learning OS internals, creating free UNIX-like kernel</li>
          <li><b>Development Model:</b> Collaborative, open-source</li>
          <li><b>Naming:</b> Originally "Freax," renamed to "Linux"</li>
        </ul>
        <div class="note k">Linux combined with GNU tools created a complete free operating system (GNU/Linux).</div>`
      }
    ],
    explore: [
      {
        title: 'Linux Timeline',
        desc: 'Interactive timeline showing Linux evolution from UNIX to modern distributions.',
        init: 'initLinuxTimeline',
        controls: [
          { label: 'Show UNIX Era', action: 'showUnixEra' },
          { label: 'Show Linux Birth', action: 'showLinuxBirth' },
          { label: 'Show Modern Era', action: 'showModernEra' },
          { label: 'Reset', action: 'resetTimeline' }
        ]
      }
    ],
    predict: [
      {
        lv: 'b',
        question: 'Who created the Linux kernel in 1991?',
        opts: ['Richard Stallman', 'Ken Thompson', 'Linus Torvalds', 'Dennis Ritchie'],
        ans: 'Linus Torvalds',
        why: 'Linus Torvalds, a Finnish student, created the Linux kernel in 1991 as a free Unix-like operating system.',
        detail: 'Ken Thompson and Dennis Ritchie created UNIX; Richard Stallman founded the GNU Project.'
      }
    ],
    tryit: [
      {
        type: 'fillblank',
        label: 'Task A · Linux History',
        prompt: 'Complete the statements about Linux history.',
        blanks: [
          { question: '1. UNIX was created in _____ at Bell Labs.', answer: '1969', accept: ['1969'] },
          { question: '2. _____ Torvalds created the Linux kernel in 1991.', answer: 'Linus', accept: ['Linus'] },
          { question: '3. Linux was inspired by _____, a Unix-like educational OS.', answer: 'MINIX', accept: ['MINIX', 'Minix'] }
        ]
      }
    ]
  },

  // Topic 3: GNU Movement
  {
    id: 's4_3',
    title: 'GNU Movement',
    sub: 'GNU project, Free Software Foundation, open-source concept.',
    notes: 'Explain the GNU Project, FSF, and the philosophy of free software.',
    slides: [
      {
        k: 'GNU Project', lv: 'b', t: 'The GNU Project',
        b: `<p>The <b>GNU Project</b> was launched in 1983 by Richard Stallman to create a free Unix-like operating system.</p>
        <ul>
          <li><b>GNU:</b> "GNU's Not Unix" (recursive acronym)</li>
          <li><b>Goal:</b> Develop a complete free software operating system</li>
          <li><b>Components:</b> GCC (compiler), bash (shell), glibc (libraries)</li>
          <li><b>Missing Piece:</b> Needed a kernel → Linux kernel filled this gap</li>
        </ul>
        <div class="note k">GNU tools + Linux kernel = GNU/Linux complete operating system</div>`
      },
      {
        k: 'FSF', lv: 'b', t: 'Free Software Foundation',
        b: `<p>The <b>Free Software Foundation (FSF)</b> was founded in 1985 by Richard Stallman to support the free software movement.</p>
        <div class="note d"><b>Four Essential Freedoms</b></div>
        <ol start="0">
          <li><b>Freedom 0:</b> Run the program for any purpose</li>
          <li><b>Freedom 1:</b> Study how the program works and modify it</li>
          <li><b>Freedom 2:</b> Redistribute copies to help others</li>
          <li><b>Freedom 3:</b> Distribute modified versions to the community</li>
        </ol>`
      },
      {
        k: 'Open Source', lv: 'b', t: 'Open Source Concept',
        b: `<div class="cols">
          <div><div class="note d"><b>Free Software</b></div>
            <ul><li>Emphasizes freedom</li><li>Ethical philosophy</li><li>GPL license</li><li>FSF organization</li></ul>
          </div>
          <div><div class="note d"><b>Open Source</b></div>
            <ul><li>Emphasizes practicality</li><li>Development methodology</li><li>Various licenses</li><li>OSI organization</li></ul>
          </div>
        </div>
        <div class="note k">Both movements share similar values but differ in emphasis: freedom vs. practical benefits.</div>`
      }
    ],
    explore: [
      {
        title: 'GNU Components',
        desc: 'Visualize GNU Project components and their role in a complete Linux system.',
        init: 'initGNUComponents',
        controls: [
          { label: 'Show GNU Tools', action: 'showGNUTools' },
          { label: 'Show Linux Kernel', action: 'showKernel' },
          { label: 'Show Complete System', action: 'showComplete' },
          { label: 'Reset', action: 'resetGNU' }
        ]
      }
    ],
    predict: [
      {
        lv: 'b',
        question: 'What does "Free Software" mean in the context of FSF?',
        opts: ['Software without cost', 'Freedom to use, modify, and distribute', 'Trial software', 'Freeware applications'],
        ans: 'Freedom to use, modify, and distribute',
        why: 'Free software emphasizes user freedoms, not just zero cost. It includes freedom to run, study, modify, and share.',
        detail: 'Think "free speech," not "free beer" - it\'s about liberty, not price.'
      }
    ],
    tryit: [
      {
        type: 'match',
        label: 'Task A · GNU and Open Source',
        prompt: 'Match concepts with their descriptions.',
        items: [
          { left: 'GNU Project', right: 'Create free Unix-like OS' },
          { left: 'FSF', right: 'Support free software movement' },
          { left: 'GPL', right: 'GNU General Public License' },
          { left: 'Four Freedoms', right: 'Run, study, redistribute, modify' }
        ]
      }
    ]
  },

  // Topic 4: System Organization
  {
    id: 's4_4',
    title: 'System Organization',
    sub: 'Hardware, Kernel, Shell, Utilities, User applications.',
    notes: 'Explain the layers of a Linux system from hardware to applications.',
    slides: [
      {
        k: 'Organization', lv: 'b', t: 'Linux System Organization',
        b: `<p>A Linux system is organized in layers, with each layer providing services to the layer above it.</p>
        <table class="t">
          <tr><th>Layer</th><th>Components</th><th>Function</th></tr>
          <tr><td><b>Hardware</b></td><td>CPU, RAM, Disk, Devices</td><td>Physical resources</td></tr>
          <tr><td><b>Kernel</b></td><td>Process, memory, file management</td><td>Core OS functions</td></tr>
          <tr><td><b>Shell</b></td><td>bash, sh, zsh</td><td>Command interpreter</td></tr>
          <tr><td><b>Utilities</b></td><td>ls, ps, grep, vi</td><td>System tools</td></tr>
          <tr><td><b>User Applications</b></td><td>Firefox, LibreOffice, custom apps</td><td>End-user programs</td></tr>
        </table>`
      },
      {
        k: 'Layers', lv: 'a', t: 'Layer Interactions',
        b: `<div class="note d"><b>How Layers Interact</b></div>
        <ul>
          <li><b>Hardware ↔ Kernel:</b> Kernel controls hardware via device drivers</li>
          <li><b>Kernel ↔ Shell:</b> Shell makes system calls to kernel</li>
          <li><b>Shell ↔ Utilities:</b> Shell executes utility programs</li>
          <li><b>Utilities/Shell ↔ Applications:</b> Applications use utilities and shell features</li>
        </ul>
        <div class="note k">Users interact with the Shell or Applications, never directly with Kernel or Hardware.</div>`
      }
    ],
    explore: [
      {
        title: 'System Layers',
        desc: 'Interactive visualization of Linux system layers and their communication.',
        init: 'initLinuxSystemLayers',
        controls: [
          { label: 'Show Command Flow', action: 'showCommandFlow' },
          { label: 'Show System Call', action: 'showSystemCall' },
          { label: 'Reset', action: 'resetLinuxSystemLayers' }
        ]
      }
    ],
    predict: [
      {
        lv: 'b',
        question: 'Which layer directly manages hardware resources?',
        opts: ['Shell', 'Utilities', 'Kernel', 'Applications'],
        ans: 'Kernel',
        why: 'The kernel sits between hardware and other software, directly managing all hardware resources through device drivers.',
        detail: 'Applications and utilities must go through the kernel to access hardware.'
      }
    ],
    tryit: [
      {
        type: 'fillblank',
        label: 'Task A · System Layers',
        prompt: 'Complete the statements about Linux system organization.',
        blanks: [
          { question: '1. The _____ layer manages hardware directly.', answer: 'Kernel', accept: ['Kernel', 'kernel'] },
          { question: '2. The _____ layer provides command interpretation.', answer: 'Shell', accept: ['Shell', 'shell'] },
          { question: '3. _____ like ls and ps are system tools.', answer: 'Utilities', accept: ['Utilities', 'utilities'] }
        ]
      }
    ]
  },

  // Topic 5: Kernel and Shell
  {
    id: 's4_5',
    title: 'Kernel and Shell',
    sub: 'Definition, functions, types of shells, relationship.',
    notes: 'Explain kernel and shell roles, different shell types, and their relationship.',
    slides: [
      {
        k: 'Kernel', lv: 'b', t: 'The Linux Kernel',
        b: `<p>The <b>kernel</b> is the core component of the operating system that manages system resources.</p>
        <div class="note d"><b>Kernel Responsibilities</b></div>
        <ul>
          <li><b>Process Management:</b> Creating, scheduling, terminating processes</li>
          <li><b>Memory Management:</b> Allocating and managing RAM</li>
          <li><b>File System Management:</b> Managing files and directories</li>
          <li><b>Device Management:</b> Controlling hardware devices via drivers</li>
          <li><b>System Calls:</b> Providing interface for applications</li>
        </ul>`
      },
      {
        k: 'Shell', lv: 'b', t: 'The Shell',
        b: `<p>The <b>shell</b> is a command-line interpreter that acts as an interface between the user and the kernel.</p>
        <div class="note d"><b>Shell Functions</b></div>
        <ul>
          <li><b>Command Interpretation:</b> Parse and execute user commands</li>
          <li><b>Program Execution:</b> Launch programs and utilities</li>
          <li><b>I/O Redirection:</b> Manage input/output streams</li>
          <li><b>Scripting:</b> Support for shell scripts and automation</li>
        </ul>`
      },
      {
        k: 'Shell Types', lv: 'b', t: 'Types of Shells',
        b: `<table class="t">
          <tr><th>Shell</th><th>Name</th><th>Features</th></tr>
          <tr><td><b>sh</b></td><td>Bourne Shell</td><td>Original Unix shell, basic</td></tr>
          <tr><td><b>bash</b></td><td>Bourne Again Shell</td><td>Most popular, enhanced sh</td></tr>
          <tr><td><b>csh</b></td><td>C Shell</td><td>C-like syntax</td></tr>
          <tr><td><b>ksh</b></td><td>Korn Shell</td><td>Combines sh and csh features</td></tr>
          <tr><td><b>zsh</b></td><td>Z Shell</td><td>Advanced features, plugins</td></tr>
        </table>`
      },
      {
        k: 'Relationship', lv: 'a', t: 'Kernel-Shell Relationship',
        b: `<div class="note d"><b>How Kernel and Shell Work Together</b></div>
        <ol>
          <li><b>User Command:</b> User types command in shell</li>
          <li><b>Shell Parsing:</b> Shell interprets the command</li>
          <li><b>System Call:</b> Shell makes system call to kernel</li>
          <li><b>Kernel Execution:</b> Kernel performs requested operation</li>
          <li><b>Result:</b> Shell displays output to user</li>
        </ol>
        <div class="note k">Shell acts as an intermediary - users never interact directly with the kernel.</div>`
      }
    ],
    explore: [
      {
        title: 'Kernel-Shell Interaction',
        desc: 'Demonstrate how shell communicates with kernel to execute commands.',
        init: 'initKernelShell',
        controls: [
          { label: 'Execute Command', action: 'executeCommand' },
          { label: 'Show System Call', action: 'showSystemCall' },
          { label: 'Reset', action: 'resetKernelShell' }
        ]
      }
    ],
    predict: [
      {
        lv: 'b',
        question: 'What is the primary role of the shell?',
        opts: ['Manage hardware', 'Interpret user commands', 'Allocate memory', 'Control CPU'],
        ans: 'Interpret user commands',
        why: 'The shell is a command interpreter that takes user commands and communicates with the kernel to execute them.',
        detail: 'Hardware management, memory allocation, and CPU control are kernel responsibilities.'
      }
    ],
    tryit: [
      {
        type: 'scenario',
        label: 'Task A · Command Flow',
        prompt: 'Describe what happens when a user types "ls /home" in the bash shell. Include: shell parsing, system call, kernel action, and output.',
        model: '1) User types "ls /home" in bash. 2) bash parses the command and identifies ls program and /home argument. 3) bash makes system calls to kernel to execute ls. 4) Kernel reads /home directory structure. 5) Kernel returns data to bash. 6) bash formats and displays the directory listing.',
        feedback: 'Good! The shell acts as an intermediary between user and kernel.'
      }
    ]
  },

  // Topic 6: CLI OS vs GUI OS
  {
    id: 's4_6',
    title: 'CLI OS vs GUI OS',
    sub: 'Meaning of CLI, GUI, differences, examples.',
    notes: 'Explain command-line and graphical user interfaces with comparisons.',
    slides: [
      {
        k: 'CLI', lv: 'b', t: 'Command Line Interface (CLI)',
        b: `<p><b>CLI (Command Line Interface)</b> is a text-based interface where users type commands to interact with the operating system.</p>
        <div class="note d"><b>CLI Characteristics</b></div>
        <ul>
          <li><b>Text-based:</b> All interaction through typed commands</li>
          <li><b>Powerful:</b> Greater control and flexibility</li>
          <li><b>Fast:</b> Commands execute quickly</li>
          <li><b>Scriptable:</b> Automation through scripts</li>
          <li><b>Low Resource:</b> Minimal memory and CPU usage</li>
        </ul>
        <div class="note k">Examples: bash, PowerShell, CMD, zsh</div>`
      },
      {
        k: 'GUI', lv: 'b', t: 'Graphical User Interface (GUI)',
        b: `<p><b>GUI (Graphical User Interface)</b> uses windows, icons, menus, and pointers (WIMP) for user interaction.</p>
        <div class="note d"><b>GUI Characteristics</b></div>
        <ul>
          <li><b>Visual:</b> Icons, windows, buttons</li>
          <li><b>User-friendly:</b> Easier for beginners</li>
          <li><b>Intuitive:</b> Point-and-click interaction</li>
          <li><b>Multi-window:</b> Multiple tasks visible</li>
          <li><b>Higher Resource:</b> More memory and CPU</li>
        </ul>
        <div class="note k">Examples: GNOME, KDE, Windows Explorer, macOS Finder</div>`
      },
      {
        k: 'Comparison', lv: 'b', t: 'CLI vs GUI Comparison',
        b: `<table class="t">
          <tr><th>Aspect</th><th>CLI</th><th>GUI</th></tr>
          <tr><td><b>Interface</b></td><td>Text commands</td><td>Visual elements</td></tr>
          <tr><td><b>Speed</b></td><td>Faster for experts</td><td>Slower navigation</td></tr>
          <tr><td><b>Learning Curve</b></td><td>Steeper</td><td>Easier</td></tr>
          <tr><td><b>Automation</b></td><td>Excellent (scripting)</td><td>Limited</td></tr>
          <tr><td><b>Resources</b></td><td>Low usage</td><td>High usage</td></tr>
          <tr><td><b>Precision</b></td><td>Exact control</td><td>Less precise</td></tr>
          <tr><td><b>Multitasking</b></td><td>Command-based</td><td>Visual windows</td></tr>
        </table>`
      }
    ],
    explore: [
      {
        title: 'CLI vs GUI Demo',
        desc: 'Compare performing same task in CLI and GUI environments.',
        init: 'initCLIvsGUI',
        controls: [
          { label: 'Show CLI Task', action: 'showCLITask' },
          { label: 'Show GUI Task', action: 'showGUITask' },
          { label: 'Compare Speed', action: 'compareSpeed' },
          { label: 'Reset', action: 'resetCLIGUI' }
        ]
      }
    ],
    predict: [
      {
        lv: 'b',
        question: 'Which interface is better for automation and scripting?',
        opts: ['GUI', 'CLI', 'Both are equal', 'Neither'],
        ans: 'CLI',
        why: 'CLI excels at automation because commands can be scripted, chained with pipes, and executed in batch.',
        detail: 'GUIs require manual clicking and are difficult to automate, while CLI commands can be saved in script files.'
      }
    ],
    tryit: [
      {
        type: 'match',
        label: 'Task A · CLI vs GUI',
        prompt: 'Match each characteristic with the correct interface type.',
        items: [
          { left: 'Text-based commands', right: 'CLI' },
          { left: 'Point-and-click', right: 'GUI' },
          { left: 'Low resource usage', right: 'CLI' },
          { left: 'Easier for beginners', right: 'GUI' }
        ]
      }
    ]
  },

  // Topic 7: Windows vs Linux
  {
    id: 's4_7',
    title: 'Windows vs Linux',
    sub: 'Architecture, security, file system, commands, licensing.',
    notes: 'Compare Windows and Linux across multiple dimensions.',
    slides: [
      {
        k: 'Architecture', lv: 'b', t: 'Architecture Comparison',
        b: `<div class="cols">
          <div><div class="note d"><b>Windows</b></div>
            <ul>
              <li>Monolithic kernel (hybrid)</li>
              <li>Closed-source</li>
              <li>Registry-based configuration</li>
              <li>COM/DCOM for IPC</li>
            </ul>
          </div>
          <div><div class="note d"><b>Linux</b></div>
            <ul>
              <li>Monolithic kernel (modular)</li>
              <li>Open-source</li>
              <li>Text file configuration</li>
              <li>Pipes, sockets for IPC</li>
            </ul>
          </div>
        </div>`
      },
      {
        k: 'Comparison', lv: 'b', t: 'Key Differences',
        b: `<table class="t">
          <tr><th>Aspect</th><th>Windows</th><th>Linux</th></tr>
          <tr><td><b>Cost</b></td><td>Paid licensing</td><td>Free and open-source</td></tr>
          <tr><td><b>Security</b></td><td>Frequent virus targets</td><td>More secure, less malware</td></tr>
          <tr><td><b>File System</b></td><td>NTFS, FAT32 (C:, D:)</td><td>ext4, XFS (/, /home)</td></tr>
          <tr><td><b>Path Separator</b></td><td>Backslash (\\)</td><td>Forward slash (/)</td></tr>
          <tr><td><b>Case Sensitivity</b></td><td>Case-insensitive</td><td>Case-sensitive</td></tr>
          <tr><td><b>Updates</b></td><td>Forced updates</td><td>User-controlled updates</td></tr>
          <tr><td><b>Customization</b></td><td>Limited</td><td>Highly customizable</td></tr>
        </table>`
      },
      {
        k: 'Commands', lv: 'b', t: 'Command Comparison',
        b: `<table class="t">
          <tr><th>Task</th><th>Windows</th><th>Linux</th></tr>
          <tr><td>List files</td><td>dir</td><td>ls</td></tr>
          <tr><td>Change directory</td><td>cd</td><td>cd</td></tr>
          <tr><td>Copy file</td><td>copy</td><td>cp</td></tr>
          <tr><td>Move file</td><td>move</td><td>mv</td></tr>
          <tr><td>Delete file</td><td>del</td><td>rm</td></tr>
          <tr><td>Display file</td><td>type</td><td>cat</td></tr>
          <tr><td>Find text</td><td>find</td><td>grep</td></tr>
          <tr><td>Network config</td><td>ipconfig</td><td>ifconfig/ip</td></tr>
        </table>`
      }
    ],
    explore: [
      {
        title: 'Windows vs Linux',
        desc: 'Side-by-side comparison of Windows and Linux features.',
        init: 'initWinLinux',
        controls: [
          { label: 'Compare File Systems', action: 'compareFS' },
          { label: 'Compare Commands', action: 'compareCommands' },
          { label: 'Compare Security', action: 'compareSecurity' },
          { label: 'Reset', action: 'resetWinLinux' }
        ]
      }
    ],
    predict: [
      {
        lv: 'b',
        question: 'What is a key difference in file systems between Windows and Linux?',
        opts: ['Both use forward slash', 'Windows is case-sensitive, Linux is not', 'Linux is case-sensitive, Windows is not', 'Both use drive letters'],
        ans: 'Linux is case-sensitive, Windows is not',
        why: 'Linux file system is case-sensitive (File.txt ≠ file.txt), while Windows treats them as the same file.',
        detail: 'Linux also uses a single root (/) tree structure, while Windows uses drive letters (C:, D:).'
      }
    ],
    tryit: [
      {
        type: 'fillblank',
        label: 'Task A · Windows vs Linux',
        prompt: 'Complete the comparison statements.',
        blanks: [
          { question: '1. Windows uses _____ licensing while Linux is free.', answer: 'paid', accept: ['paid', 'commercial', 'proprietary'] },
          { question: '2. Linux uses _____ file system commonly.', answer: 'ext4', accept: ['ext4', 'ext3', 'XFS'] },
          { question: '3. The Linux command equivalent to Windows "dir" is _____.', answer: 'ls', accept: ['ls'] }
        ]
      }
    ]
  },

  // Topic 8: Importance of Linux
  {
    id: 's4_8',
    title: 'Importance of Linux',
    sub: 'Linux in servers, cloud computing, cybersecurity, embedded systems.',
    notes: 'Explain why Linux dominates servers, cloud, security, and embedded domains.',
    slides: [
      {
        k: 'Servers', lv: 'r', t: 'Linux in Servers',
        b: `<p>Over <b>90% of web servers</b> run on Linux due to stability, security, and cost.</p>
        <ul>
          <li><b>Web Servers:</b> Apache, Nginx powering websites</li>
          <li><b>Database Servers:</b> MySQL, PostgreSQL, MongoDB</li>
          <li><b>Mail Servers:</b> Postfix, Sendmail</li>
          <li><b>DNS Servers:</b> BIND</li>
          <li><b>Uptime:</b> Linux servers can run for years without reboot</li>
        </ul>
        <div class="note k">Major websites like Google, Facebook, Amazon run on Linux servers.</div>`
      },
      {
        k: 'Cloud', lv: 'r', t: 'Linux in Cloud Computing',
        b: `<p>Linux dominates cloud infrastructure with over <b>75% of cloud instances</b> running Linux.</p>
        <ul>
          <li><b>AWS:</b> Amazon Linux, Ubuntu on EC2</li>
          <li><b>Google Cloud:</b> GCP compute instances</li>
          <li><b>Microsoft Azure:</b> Linux VMs alongside Windows</li>
          <li><b>Containers:</b> Docker containers run on Linux</li>
          <li><b>Kubernetes:</b> Container orchestration on Linux</li>
        </ul>`
      },
      {
        k: 'Security', lv: 'r', t: 'Linux in Cybersecurity',
        b: `<p>Linux is the platform of choice for cybersecurity professionals.</p>
        <ul>
          <li><b>Kali Linux:</b> Penetration testing and ethical hacking</li>
          <li><b>Parrot OS:</b> Security testing and forensics</li>
          <li><b>Firewalls:</b> iptables, nftables for network security</li>
          <li><b>Security Tools:</b> Wireshark, Metasploit, Nmap</li>
          <li><b>Server Hardening:</b> SELinux, AppArmor</li>
        </ul>`
      },
      {
        k: 'Embedded', lv: 'r', t: 'Linux in Embedded Systems',
        b: `<p>Linux powers billions of embedded devices worldwide.</p>
        <table class="t">
          <tr><th>Domain</th><th>Linux Usage</th></tr>
          <tr><td><b>Mobile</b></td><td>Android (Linux-based)</td></tr>
          <tr><td><b>IoT Devices</b></td><td>Raspberry Pi, smart devices</td></tr>
          <tr><td><b>Routers</b></td><td>OpenWrt, DD-WRT</td></tr>
          <tr><td><b>Smart TVs</b></td><td>LG webOS, Samsung Tizen</td></tr>
          <tr><td><b>Automotive</b></td><td>Tesla, automotive Linux</td></tr>
        </table>`
      }
    ],
    explore: [
      {
        title: 'Linux Applications',
        desc: 'Explore different domains where Linux is the dominant platform.',
        init: 'initLinuxApps',
        controls: [
          { label: 'Show Servers', action: 'showServers' },
          { label: 'Show Cloud', action: 'showCloud' },
          { label: 'Show Security', action: 'showSecurity' },
          { label: 'Show Embedded', action: 'showEmbedded' },
          { label: 'Reset', action: 'resetLinuxApps' }
        ]
      }
    ],
    predict: [
      {
        lv: 'b',
        question: 'Which statement about Linux usage is TRUE?',
        opts: ['Linux is rarely used in production', 'Over 90% of web servers run Linux', 'Linux is not suitable for servers', 'Only personal computers use Linux'],
        ans: 'Over 90% of web servers run Linux',
        why: 'Linux dominates the server market due to its stability, security, performance, and zero licensing cost.',
        detail: 'Major tech companies like Google, Facebook, and Amazon rely on Linux for their infrastructure.'
      }
    ],
    tryit: [
      {
        type: 'match',
        label: 'Task A · Linux Importance',
        prompt: 'Match each domain with its Linux usage.',
        items: [
          { left: 'Web Servers', right: 'Apache, Nginx' },
          { left: 'Cloud', right: 'AWS, Google Cloud, Azure' },
          { left: 'Security', right: 'Kali Linux, penetration testing' },
          { left: 'Embedded', right: 'Android, IoT, routers' }
        ]
      }
    ]
  }
];

// Due to length constraints, I'll continue in the next part with the remaining topics
// This message contains topics 1-8. Next will have topics 9-24, Practice, and Quiz.

// CHAPTER 5: Linux System Components (5 topics)
const SEC_05 = [
  // Topic 9: Linux Kernel
  {
    id: 's5_1',
    title: 'Linux Kernel',
    sub: 'Kernel architecture, kernel responsibilities, kernel types (overview).',
    notes: 'Explain kernel architecture, main responsibilities, and types of kernels.',
    slides: [
      {
        k: 'Architecture', lv: 'b', t: 'Linux Kernel Architecture',
        b: `<p>The <b>Linux kernel</b> is monolithic but modular, allowing dynamic loading of drivers and features.</p>
        <div class="note d"><b>Kernel Components</b></div>
        <ul>
          <li><b>Process Scheduler:</b> Decides which process runs next</li>
          <li><b>Memory Manager:</b> Manages RAM allocation</li>
          <li><b>File System Manager:</b> Handles file operations</li>
          <li><b>Device Drivers:</b> Controls hardware devices</li>
          <li><b>Network Stack:</b> Manages network communication</li>
          <li><b>System Call Interface:</b> Provides API for applications</li>
        </ul>`
      },
      {
        k: 'Types', lv: 'b', t: 'Kernel Types',
        b: `<table class="t">
          <tr><th>Type</th><th>Structure</th><th>Examples</th></tr>
          <tr><td><b>Monolithic</b></td><td>All services in kernel space</td><td>Linux, Unix</td></tr>
          <tr><td><b>Microkernel</b></td><td>Minimal kernel, services in user space</td><td>Minix, QNX</td></tr>
          <tr><td><b>Hybrid</b></td><td>Combination of both</td><td>Windows NT, macOS</td></tr>
        </table>
        <div class="note k">Linux uses a monolithic kernel with loadable modules for flexibility.</div>`
      },
      {
        k: 'Responsibilities', lv: 'a', t: 'Kernel Responsibilities',
        b: `<div class="cols">
          <div><ul>
            <li><b>Process Management:</b> Create, schedule, terminate</li>
            <li><b>Memory Management:</b> Virtual memory, paging</li>
            <li><b>File Systems:</b> ext4, XFS, Btrfs support</li>
          </ul></div>
          <div><ul>
            <li><b>Device Management:</b> Device drivers</li>
            <li><b>Network:</b> TCP/IP stack</li>
            <li><b>Security:</b> Access control, permissions</li>
          </ul></div>
        </div>`
      }
    ],
    explore: [
      {
        title: 'Kernel Architecture',
        desc: 'Visualize kernel components and their interactions.',
        init: 'initKernelArch',
        controls: [
          { label: 'Show Components', action: 'showComponents' },
          { label: 'Show System Call', action: 'showSyscall' },
          { label: 'Reset', action: 'resetKernelArch' }
        ]
      }
    ],
    predict: [
      {
        lv: 'b',
        question: 'What type of kernel does Linux use?',
        opts: ['Microkernel', 'Hybrid kernel', 'Monolithic kernel', 'Exokernel'],
        ans: 'Monolithic kernel',
        why: 'Linux uses a monolithic kernel where all core services run in kernel space, but supports loadable modules.',
        detail: 'Unlike microkernels which run services in user space, Linux kernel runs all core functions in privileged mode.'
      }
    ],
    tryit: [
      {
        type: 'fillblank',
        label: 'Task A · Kernel Knowledge',
        prompt: 'Complete the statements about the Linux kernel.',
        blanks: [
          { question: '1. The Linux kernel is _____ but modular.', answer: 'monolithic', accept: ['monolithic'] },
          { question: '2. The _____ decides which process runs next.', answer: 'scheduler', accept: ['scheduler', 'process scheduler'] },
          { question: '3. _____ provide the interface between applications and kernel.', answer: 'System calls', accept: ['System calls', 'system calls', 'Syscalls'] }
        ]
      }
    ]
  },

  // Topic 10: Files and Directories
  {
    id: 's5_2',
    title: 'Files and Directories',
    sub: 'File types, directory structure, root, home, absolute and relative paths.',
    notes: 'Explain Linux file types, directory hierarchy, and path concepts.',
    slides: [
      {
        k: 'File Types', lv: 'b', t: 'Linux File Types',
        b: `<p>In Linux, everything is treated as a file. There are several file types:</p>
        <table class="t">
          <tr><th>Type</th><th>Symbol</th><th>Description</th></tr>
          <tr><td><b>Regular File</b></td><td>-</td><td>Text files, executables, images</td></tr>
          <tr><td><b>Directory</b></td><td>d</td><td>Contains other files and directories</td></tr>
          <tr><td><b>Symbolic Link</b></td><td>l</td><td>Shortcut to another file</td></tr>
          <tr><td><b>Character Device</b></td><td>c</td><td>Character-based devices (keyboard)</td></tr>
          <tr><td><b>Block Device</b></td><td>b</td><td>Block-based devices (hard disk)</td></tr>
          <tr><td><b>Socket</b></td><td>s</td><td>Inter-process communication</td></tr>
          <tr><td><b>Pipe</b></td><td>p</td><td>Named pipe for IPC</td></tr>
        </table>`
      },
      {
        k: 'Directories', lv: 'b', t: 'Directory Structure',
        b: `<div class="note d"><b>Key Directories</b></div>
        <ul>
          <li><b>Root (/):</b> Top-level directory, parent of all directories</li>
          <li><b>Home (/home):</b> User home directories (/home/username)</li>
          <li><b>Current (~):</b> Shortcut for user's home directory</li>
          <li><b>Parent (..):</b> One level up in hierarchy</li>
          <li><b>Current (.):</b> Current working directory</li>
        </ul>`
      },
      {
        k: 'Paths', lv: 'a', t: 'Absolute vs Relative Paths',
        b: `<div class="cols">
          <div><div class="note d"><b>Absolute Path</b></div>
            <ul>
              <li>Starts from root (/)</li>
              <li>Complete path from root</li>
              <li>Always unambiguous</li>
              <li>Example: /home/user/file.txt</li>
            </ul>
          </div>
          <div><div class="note d"><b>Relative Path</b></div>
            <ul>
              <li>Relative to current directory</li>
              <li>Does not start with /</li>
              <li>Shorter, context-dependent</li>
              <li>Example: ../documents/file.txt</li>
            </ul>
          </div>
        </div>
        <pre class="cb"># Absolute path
cd /home/user/documents

# Relative path (from /home/user)
cd documents</pre>`
      }
    ],
    explore: [
      {
        title: 'Path Navigation',
        desc: 'Demonstrate absolute and relative path navigation.',
        init: 'initPathNav',
        controls: [
          { label: 'Use Absolute Path', action: 'useAbsolute' },
          { label: 'Use Relative Path', action: 'useRelative' },
          { label: 'Navigate with ..', action: 'useParent' },
          { label: 'Reset', action: 'resetPathNav' }
        ]
      }
    ],
    predict: [
      {
        lv: 'b',
        scenario: 'You are in /home/user/documents. You want to go to /home/user/pictures.',
        question: 'Which command uses a relative path?',
        opts: ['cd /home/user/pictures', 'cd ../pictures', 'cd /pictures', 'cd pictures'],
        ans: 'cd ../pictures',
        why: '../pictures goes up one level (to /home/user) then into pictures. This is relative to current location.',
        detail: 'cd /home/user/pictures is absolute (starts with /), cd ../pictures is relative.'
      }
    ],
    tryit: [
      {
        type: 'scenario',
        label: 'Task A · Path Conversion',
        prompt: 'You are in /var/log. Write both absolute and relative paths to reach /var/www/html.',
        model: 'Absolute: cd /var/www/html\nRelative: cd ../www/html (go up to /var, then into www/html)',
        feedback: 'Correct! Absolute starts with /, relative uses .. to navigate up.'
      }
    ]
  },

  // Topic 11: Open Source Software
  {
    id: 's5_3',
    title: 'Open Source Software',
    sub: 'Definition, characteristics, advantages, examples.',
    notes: 'Define open source, its characteristics, benefits, and examples.',
    slides: [
      {
        k: 'Definition', lv: 'b', t: 'What is Open Source Software?',
        b: `<p><b>Open Source Software (OSS)</b> is software whose source code is freely available for anyone to view, modify, and distribute.</p>
        <div class="note d"><b>Key Principles</b></div>
        <ul>
          <li><b>Source Code Available:</b> Code is publicly accessible</li>
          <li><b>Free Redistribution:</b> Can be shared and distributed</li>
          <li><b>Derived Works:</b> Modifications allowed</li>
          <li><b>No Discrimination:</b> Available to all users and purposes</li>
        </ul>`
      },
      {
        k: 'Characteristics', lv: 'b', t: 'Characteristics of OSS',
        b: `<ul>
          <li><b>Transparency:</b> Source code is visible and auditable</li>
          <li><b>Collaboration:</b> Community-driven development</li>
          <li><b>Peer Review:</b> Code reviewed by many developers</li>
          <li><b>Rapid Development:</b> Many contributors accelerate progress</li>
          <li><b>Flexibility:</b> Can be customized for specific needs</li>
          <li><b>Interoperability:</b> Works with other systems</li>
        </ul>`
      },
      {
        k: 'Advantages', lv: 'b', t: 'Advantages of Open Source',
        b: `<div class="cols">
          <div><ul>
            <li><b>Cost:</b> Free to use and distribute</li>
            <li><b>Security:</b> Many eyes review code</li>
            <li><b>Quality:</b> Community testing and improvement</li>
            <li><b>No Vendor Lock-in:</b> Freedom to switch</li>
          </ul></div>
          <div><ul>
            <li><b>Customization:</b> Modify to your needs</li>
            <li><b>Innovation:</b> Faster feature development</li>
            <li><b>Longevity:</b> Community support continues</li>
            <li><b>Learning:</b> Study how software works</li>
          </ul></div>
        </div>`
      },
      {
        k: 'Examples', lv: 'r', t: 'Open Source Examples',
        b: `<table class="t">
          <tr><th>Category</th><th>Examples</th></tr>
          <tr><td><b>Operating Systems</b></td><td>Linux, FreeBSD, Android</td></tr>
          <tr><td><b>Web Servers</b></td><td>Apache, Nginx</td></tr>
          <tr><td><b>Databases</b></td><td>MySQL, PostgreSQL, MongoDB</td></tr>
          <tr><td><b>Programming</b></td><td>Python, PHP, Ruby, GCC</td></tr>
          <tr><td><b>Office</b></td><td>LibreOffice, GIMP, Inkscape</td></tr>
          <tr><td><b>Browsers</b></td><td>Firefox, Chromium</td></tr>
        </table>`
      }
    ],
    explore: [
      {
        title: 'Open Source Ecosystem',
        desc: 'Explore the open source software ecosystem and contribution model.',
        init: 'initOSS',
        controls: [
          { label: 'Show Contribution Flow', action: 'showContribution' },
          { label: 'Show Examples', action: 'showExamples' },
          { label: 'Reset', action: 'resetOSS' }
        ]
      }
    ],
    predict: [
      {
        lv: 'b',
        question: 'What is a key advantage of open source software?',
        opts: ['Closed development', 'Expensive licensing', 'Source code transparency', 'Vendor lock-in'],
        ans: 'Source code transparency',
        why: 'Open source provides transparency - anyone can inspect the code for security vulnerabilities or bugs.',
        detail: 'This transparency leads to better security as vulnerabilities are found and fixed quickly by the community.'
      }
    ],
    tryit: [
      {
        type: 'match',
        label: 'Task A · Open Source',
        prompt: 'Match open source software with their categories.',
        items: [
          { left: 'Linux', right: 'Operating System' },
          { left: 'Apache', right: 'Web Server' },
          { left: 'MySQL', right: 'Database' },
          { left: 'Firefox', right: 'Web Browser' }
        ]
      }
    ]
  },

  // Topic 12: Linux Architecture
  {
    id: 's5_4',
    title: 'Linux Architecture',
    sub: 'Hardware layer, kernel layer, shell layer, application layer.',
    notes: 'Detailed explanation of Linux four-layer architecture model.',
    slides: [
      {
        k: 'Four Layers', lv: 'b', t: 'Linux Four-Layer Architecture',
        b: `<p>Linux architecture is organized into four distinct layers, each providing services to the layer above.</p>
        <table class="t">
          <tr><th>Layer</th><th>Components</th><th>Responsibility</th></tr>
          <tr><td><b>1. Hardware</b></td><td>CPU, RAM, Disk, Devices</td><td>Physical resources</td></tr>
          <tr><td><b>2. Kernel</b></td><td>Process, memory, file, device management</td><td>Core OS services</td></tr>
          <tr><td><b>3. Shell</b></td><td>bash, zsh, command interpreters</td><td>User interface to kernel</td></tr>
          <tr><td><b>4. Applications</b></td><td>User programs, utilities, GUI apps</td><td>End-user functionality</td></tr>
        </table>`
      },
      {
        k: 'Hardware Layer', lv: 'b', t: '1. Hardware Layer',
        b: `<div class="note d"><b>Physical Resources</b></div>
        <ul>
          <li><b>CPU:</b> Executes instructions</li>
          <li><b>RAM:</b> Volatile memory for running processes</li>
          <li><b>Storage:</b> Hard disk, SSD for persistent data</li>
          <li><b>I/O Devices:</b> Keyboard, mouse, network cards</li>
          <li><b>Peripherals:</b> Printers, displays, USB devices</li>
        </ul>
        <div class="note k">Kernel manages all hardware through device drivers.</div>`
      },
      {
        k: 'Kernel Layer', lv: 'a', t: '2. Kernel Layer',
        b: `<div class="note d"><b>Core Operating System</b></div>
        <ul>
          <li><b>Process Scheduler:</b> CPU time allocation</li>
          <li><b>Memory Manager:</b> RAM allocation and virtual memory</li>
          <li><b>VFS:</b> Virtual File System abstraction</li>
          <li><b>Device Drivers:</b> Hardware communication</li>
          <li><b>Network Stack:</b> TCP/IP implementation</li>
          <li><b>System Call Interface:</b> API for applications</li>
        </ul>`
      },
      {
        k: 'Shell & App', lv: 'b', t: '3. Shell and 4. Application Layers',
        b: `<div class="cols">
          <div><div class="note d"><b>Shell Layer</b></div>
            <ul>
              <li>Command interpreter</li>
              <li>bash, sh, zsh, csh</li>
              <li>Scripting capability</li>
              <li>User-kernel interface</li>
            </ul>
          </div>
          <div><div class="note d"><b>Application Layer</b></div>
            <ul>
              <li>User applications</li>
              <li>System utilities (ls, ps)</li>
              <li>GUI applications</li>
              <li>Custom programs</li>
            </ul>
          </div>
        </div>`
      }
    ],
    explore: [
      {
        title: 'Layer Communication',
        desc: 'Visualize how commands flow through all four layers.',
        init: 'initLayerComm',
        controls: [
          { label: 'Execute Command', action: 'executeCmd' },
          { label: 'Show Data Flow', action: 'showDataFlow' },
          { label: 'Reset', action: 'resetLayerComm' }
        ]
      }
    ],
    predict: [
      {
        lv: 'b',
        question: 'Which layer provides the interface between user and kernel?',
        opts: ['Hardware', 'Kernel', 'Shell', 'Application'],
        ans: 'Shell',
        why: 'The shell layer acts as a command interpreter, providing the interface between users/applications and the kernel.',
        detail: 'Users type commands in shell → shell interprets → kernel executes → result returned through shell.'
      }
    ],
    tryit: [
      {
        type: 'fillblank',
        label: 'Task A · Architecture Layers',
        prompt: 'Complete the statements about Linux architecture.',
        blanks: [
          { question: '1. The _____ layer contains physical hardware components.', answer: 'hardware', accept: ['hardware', 'Hardware'] },
          { question: '2. The _____ layer manages system resources and provides core OS functions.', answer: 'kernel', accept: ['kernel', 'Kernel'] },
          { question: '3. _____ is the command interpreter layer.', answer: 'Shell', accept: ['Shell', 'shell'] }
        ]
      }
    ]
  },

  // Topic 13: Linux File System
  {
    id: 's5_5',
    title: 'Linux File System',
    sub: 'File system hierarchy, /, /home, /etc, /bin, /var, /tmp.',
    notes: 'Explain the Filesystem Hierarchy Standard and important directories.',
    slides: [
      {
        k: 'FHS', lv: 'b', t: 'Filesystem Hierarchy Standard',
        b: `<p>Linux follows the <b>Filesystem Hierarchy Standard (FHS)</b> which defines directory structure and contents.</p>
        <div class="note k">In Linux, everything starts from the root directory (/) and branches into a tree structure.</div>
        <ul>
          <li><b>Single Root:</b> All files under / (unlike Windows C:, D:)</li>
          <li><b>Case Sensitive:</b> File.txt ≠ file.txt</li>
          <li><b>Everything is a File:</b> Devices, directories, sockets</li>
        </ul>`
      },
      {
        k: 'Directories', lv: 'b', t: 'Important Directories',
        b: `<table class="t">
          <tr><th>Directory</th><th>Purpose</th><th>Contents</th></tr>
          <tr><td><b>/</b></td><td>Root directory</td><td>Top of file system hierarchy</td></tr>
          <tr><td><b>/bin</b></td><td>Essential user binaries</td><td>ls, cp, mv, cat, bash</td></tr>
          <tr><td><b>/sbin</b></td><td>System binaries</td><td>fsck, reboot, ifconfig</td></tr>
          <tr><td><b>/etc</b></td><td>Configuration files</td><td>passwd, fstab, hosts</td></tr>
          <tr><td><b>/home</b></td><td>User home directories</td><td>/home/username</td></tr>
          <tr><td><b>/root</b></td><td>Root user home</td><td>Administrator's home</td></tr>
          <tr><td><b>/var</b></td><td>Variable data</td><td>Logs, mail, spools</td></tr>
          <tr><td><b>/tmp</b></td><td>Temporary files</td><td>Cleared on reboot</td></tr>
          <tr><td><b>/usr</b></td><td>User programs</td><td>Applications, libraries</td></tr>
          <tr><td><b>/dev</b></td><td>Device files</td><td>sda, tty, null, random</td></tr>
        </table>`
      },
      {
        k: 'More Dirs', lv: 'a', t: 'Additional Important Directories',
        b: `<table class="t">
          <tr><th>Directory</th><th>Purpose</th></tr>
          <tr><td><b>/boot</b></td><td>Boot loader files, kernel</td></tr>
          <tr><td><b>/lib</b></td><td>Shared libraries</td></tr>
          <tr><td><b>/opt</b></td><td>Optional software packages</td></tr>
          <tr><td><b>/proc</b></td><td>Process information (virtual)</td></tr>
          <tr><td><b>/sys</b></td><td>System information (virtual)</td></tr>
          <tr><td><b>/mnt</b></td><td>Temporary mount points</td></tr>
          <tr><td><b>/media</b></td><td>Removable media mount points</td></tr>
        </table>`
      }
    ],
    explore: [
      {
        title: 'File System Hierarchy',
        desc: 'Navigate through the Linux file system hierarchy.',
        init: 'initFSHierarchy',
        controls: [
          { label: 'Show /etc', action: 'showEtc' },
          { label: 'Show /home', action: 'showHome' },
          { label: 'Show /var', action: 'showVar' },
          { label: 'Show /tmp', action: 'showTmp' },
          { label: 'Reset', action: 'resetFSHierarchy' }
        ]
      }
    ],
    predict: [
      {
        lv: 'b',
        question: 'Where are system-wide configuration files stored?',
        opts: ['/bin', '/etc', '/home', '/var'],
        ans: '/etc',
        why: '/etc contains configuration files for the system and applications (e.g., /etc/passwd, /etc/hosts).',
        detail: '/bin has binaries, /home has user files, /var has variable data like logs.'
      }
    ],
    tryit: [
      {
        type: 'match',
        label: 'Task A · Directory Purpose',
        prompt: 'Match each directory with its primary purpose.',
        items: [
          { left: '/bin', right: 'Essential user commands' },
          { left: '/etc', right: 'Configuration files' },
          { left: '/home', right: 'User home directories' },
          { left: '/var', right: 'Variable data and logs' }
        ]
      }
    ]
  }
];

// Continue in next part with Chapter 6 (Shell Fundamentals) and Chapter 7 (Shell Programming)
// Topics 14-24, Practice, and Quiz

// CHAPTER 6: Shell Fundamentals (5 topics)
const SEC_06 = [
  // Topic 14: Introduction to Shell Programming
  {
    id: 's6_1',
    title: 'Introduction to Shell Programming',
    sub: 'Meaning of shell scripting, advantages, creating and executing simple shell scripts.',
    notes: 'Explain what shell scripting is, its benefits, and how to create basic scripts.',
    slides: [
      {
        k: 'Shell Scripting', lv: 'b', t: 'What is Shell Scripting?',
        b: `<p><b>Shell scripting</b> is writing a series of commands for the shell to execute sequentially, enabling automation of repetitive tasks.</p>
        <ul>
          <li><b>Script:</b> Text file containing shell commands</li>
          <li><b>Interpreter:</b> Shell (bash, sh) reads and executes commands</li>
          <li><b>Automation:</b> Run multiple commands without manual intervention</li>
          <li><b>Extension:</b> Usually .sh (optional)</li>
        </ul>`
      },
      {
        k: 'Advantages', lv: 'b', t: 'Advantages of Shell Scripting',
        b: `<div class="cols">
          <div><ul>
            <li><b>Automation:</b> Automate repetitive tasks</li>
            <li><b>Time-saving:</b> Execute complex operations quickly</li>
            <li><b>Consistency:</b> Same result every time</li>
            <li><b>Simple:</b> Easy to learn and use</li>
          </ul></div>
          <div><ul>
            <li><b>Powerful:</b> Access to all system commands</li>
            <li><b>Portable:</b> Works across Unix/Linux systems</li>
            <li><b>No Compilation:</b> Interpreted, not compiled</li>
            <li><b>Maintenance:</b> System administration tasks</li>
          </ul></div>
        </div>`
      },
      {
        k: 'Simple Script', lv: 'b', t: 'Creating a Simple Script',
        b: `<div class="note d"><b>Basic Script Example</b></div>
        <pre class="cb">#!/bin/bash
# My first shell script
echo "Hello, World!"
echo "Current directory: $(pwd)"
echo "Current user: $(whoami)"</pre>
        <div class="note k"><b>Steps to Create and Execute:</b></div>
        <ol>
          <li>Create file: <code>touch script.sh</code></li>
          <li>Add shebang and commands</li>
          <li>Make executable: <code>chmod +x script.sh</code></li>
          <li>Run: <code>./script.sh</code></li>
        </ol>`
      }
    ],
    explore: [
      {
        title: 'Script Execution Flow',
        desc: 'Visualize how a shell script is created, made executable, and runs.',
        init: 'initScriptFlow',
        controls: [
          { label: 'Create Script', action: 'createScript' },
          { label: 'Make Executable', action: 'makeExec' },
          { label: 'Execute Script', action: 'execScript' },
          { label: 'Reset', action: 'resetScriptFlow' }
        ]
      }
    ],
    predict: [
      {
        lv: 'b',
        question: 'What is the purpose of #!/bin/bash at the start of a script?',
        opts: ['Comment line', 'Shebang - specifies interpreter', 'Script name', 'Variable declaration'],
        ans: 'Shebang - specifies interpreter',
        why: '#! (shebang) tells the system which interpreter to use to execute the script. /bin/bash means use bash.',
        detail: 'Without shebang, the script would use the default shell, which might not be bash.'
      }
    ],
    tryit: [
      {
        type: 'scenario',
        label: 'Task A · First Script',
        prompt: 'Write a simple shell script that displays "Hello Linux", the current date, and lists files in current directory.',
        model: '#!/bin/bash\necho "Hello Linux"\ndate\nls',
        feedback: 'Good! Remember to add #!/bin/bash at the top and make it executable with chmod +x.'
      }
    ]
  },

  // Topic 15: Shell Responsibilities
  {
    id: 's6_2',
    title: 'Shell Responsibilities',
    sub: 'Command interpretation, program execution, input/output handling.',
    notes: 'Explain the core responsibilities of a shell in detail.',
    slides: [
      {
        k: 'Responsibilities', lv: 'b', t: 'Shell Responsibilities',
        b: `<p>The shell has three primary responsibilities:</p>
        <div class="note d"><b>1. Command Interpretation</b></div>
        <ul>
          <li>Read commands from user or script</li>
          <li>Parse command syntax</li>
          <li>Identify command and arguments</li>
          <li>Handle wildcards and expansions</li>
        </ul>`
      },
      {
        k: 'Program Execution', lv: 'b', t: '2. Program Execution',
        b: `<ul>
          <li><b>Locate Program:</b> Search in PATH directories</li>
          <li><b>Fork Process:</b> Create child process</li>
          <li><b>Execute:</b> Load and run the program</li>
          <li><b>Wait:</b> Wait for completion (foreground) or continue (background)</li>
          <li><b>Return Status:</b> Capture exit code</li>
        </ul>
        <pre class="cb"># Shell searches for 'ls' in PATH
ls /home

# If not found, displays error
command_not_found: command not found</pre>`
      },
      {
        k: 'I/O Handling', lv: 'a', t: '3. Input/Output Handling',
        b: `<div class="note d"><b>Standard Streams</b></div>
        <ul>
          <li><b>stdin (0):</b> Accept input from keyboard or file</li>
          <li><b>stdout (1):</b> Display output to screen or redirect</li>
          <li><b>stderr (2):</b> Display errors separately</li>
        </ul>
        <pre class="cb"># Redirect output
command > output.txt

# Redirect input
command < input.txt

# Redirect both
command < input.txt > output.txt 2> errors.txt</pre>`
      }
    ],
    explore: [
      {
        title: 'Shell Workflow',
        desc: 'Demonstrate shell workflow from command entry to output display.',
        init: 'initShellWorkflow',
        controls: [
          { label: 'Enter Command', action: 'enterCommand' },
          { label: 'Parse Command', action: 'parseCommand' },
          { label: 'Execute Program', action: 'executeProgram' },
          { label: 'Show Output', action: 'showOutput' },
          { label: 'Reset', action: 'resetShellWorkflow' }
        ]
      }
    ],
    predict: [
      {
        lv: 'b',
        question: 'What does the shell do when you type "ls -la /home"?',
        opts: ['Directly executes without parsing', 'Parses, locates ls in PATH, executes with arguments', 'Sends to kernel immediately', 'Compiles the command'],
        ans: 'Parses, locates ls in PATH, executes with arguments',
        why: 'Shell parses the command line, identifies "ls" as the program, "-la /home" as arguments, then locates and executes ls.',
        detail: 'Steps: Parse → Find program in PATH → Fork process → Execute → Display output'
      }
    ],
    tryit: [
      {
        type: 'fillblank',
        label: 'Task A · Shell Responsibilities',
        prompt: 'Complete the statements about shell responsibilities.',
        blanks: [
          { question: '1. The shell _____ commands to understand their structure.', answer: 'parses', accept: ['parses', 'interprets'] },
          { question: '2. The shell searches for programs in the _____ environment variable.', answer: 'PATH', accept: ['PATH'] },
          { question: '3. stdin, stdout, and stderr are called standard _____.', answer: 'streams', accept: ['streams', 'I/O streams'] }
        ]
      }
    ]
  },

  // Topic 16: Pipes and Redirection
  {
    id: 's6_3',
    title: 'Pipes and Redirection',
    sub: 'Input redirection, output redirection, error redirection, pipe operator.',
    notes: 'Detailed explanation of redirection operators and pipes.',
    slides: [
      {
        k: 'Redirection', lv: 'b', t: 'I/O Redirection',
        b: `<div class="note d"><b>Redirection Operators</b></div>
        <table class="t">
          <tr><th>Operator</th><th>Description</th><th>Example</th></tr>
          <tr><td><b>></b></td><td>Redirect stdout (overwrite)</td><td>ls > file.txt</td></tr>
          <tr><td><b>>></b></td><td>Redirect stdout (append)</td><td>echo "hi" >> file.txt</td></tr>
          <tr><td><b><</b></td><td>Redirect stdin</td><td>sort < names.txt</td></tr>
          <tr><td><b>2></b></td><td>Redirect stderr</td><td>cmd 2> errors.txt</td></tr>
          <tr><td><b>&></b></td><td>Redirect both stdout & stderr</td><td>cmd &> all.txt</td></tr>
          <tr><td><b>2>&1</b></td><td>Redirect stderr to stdout</td><td>cmd > file 2>&1</td></tr>
        </table>`
      },
      {
        k: 'Input Redirection', lv: 'b', t: 'Input Redirection (<)',
        b: `<p>Input redirection (<) makes a command read from a file instead of keyboard.</p>
        <pre class="cb"># Sort names from file
sort < names.txt

# Count lines in file
wc -l < file.txt

# Mail content from file
mail user@example.com < message.txt</pre>`
      },
      {
        k: 'Output Redirection', lv: 'b', t: 'Output Redirection (>, >>)',
        b: `<pre class="cb"># Overwrite file with output
ls /home > listing.txt

# Append to file
echo "New entry" >> log.txt
date >> log.txt

# Discard output (suppress)
command > /dev/null</pre>
        <div class="note k">> creates or overwrites, >> appends to existing file</div>`
      },
      {
        k: 'Pipes', lv: 'a', t: 'Pipe Operator (|)',
        b: `<p>The <b>pipe (|)</b> connects stdout of one command to stdin of another.</p>
        <pre class="cb"># List and count files
ls | wc -l

# Search in process list
ps aux | grep firefox

# Chain multiple commands
cat file.txt | grep "error" | sort | uniq

# Complex pipeline
ls -l | grep "^d" | wc -l  # Count directories</pre>`
      }
    ],
    explore: [
      {
        title: 'Redirection Demo',
        desc: 'Interactive demonstration of I/O redirection and pipes.',
        init: 'initRedirectionDemo',
        controls: [
          { label: 'Show > (overwrite)', action: 'showOverwrite' },
          { label: 'Show >> (append)', action: 'showAppend' },
          { label: 'Show < (input)', action: 'showInput' },
          { label: 'Show | (pipe)', action: 'showPipe' },
          { label: 'Reset', action: 'resetRedirection' }
        ]
      }
    ],
    predict: [
      {
        lv: 'b',
        scenario: 'You run: echo "Line1" > file.txt then echo "Line2" >> file.txt',
        question: 'What does file.txt contain?',
        opts: ['Line1', 'Line2', 'Line1\\nLine2', 'Error'],
        ans: 'Line1\\nLine2',
        why: '> creates file with Line1, >> appends Line2. Result: both lines in file.',
        detail: '> overwrites, >> appends. First command creates, second adds to it.'
      }
    ],
    tryit: [
      {
        type: 'match',
        label: 'Task A · Redirection',
        prompt: 'Match redirection operators with their functions.',
        items: [
          { left: '>', right: 'Redirect output (overwrite)' },
          { left: '>>', right: 'Redirect output (append)' },
          { left: '<', right: 'Redirect input from file' },
          { left: '|', right: 'Pipe output to another command' }
        ]
      }
    ]
  },

  // Topic 17: Here Documents
  {
    id: 's6_4',
    title: 'Here Documents',
    sub: 'Meaning, syntax, use of << operator.',
    notes: 'Explain here documents (heredoc) for multi-line input.',
    slides: [
      {
        k: 'Here Document', lv: 'b', t: 'What is a Here Document?',
        b: `<p>A <b>here document (heredoc)</b> is a way to pass multiple lines of input to a command without using a separate file.</p>
        <div class="note d"><b>Syntax</b></div>
        <pre class="cb">command << DELIMITER
line 1
line 2
line 3
DELIMITER</pre>
        <ul>
          <li><b><<:</b> Here document operator</li>
          <li><b>DELIMITER:</b> Any word marking start and end (commonly EOF, END)</li>
          <li>All lines between delimiters sent as input</li>
        </ul>`
      },
      {
        k: 'Examples', lv: 'b', t: 'Here Document Examples',
        b: `<div class="note d"><b>Example 1: Creating a File</b></div>
        <pre class="cb">cat << EOF > newfile.txt
This is line 1
This is line 2
This is line 3
EOF</pre>
        <div class="note d"><b>Example 2: Sending Email</b></div>
        <pre class="cb">mail user@example.com << END
Subject: Meeting Reminder
Hello,
This is a reminder about tomorrow's meeting.
Regards
END</pre>
        <div class="note d"><b>Example 3: Multi-line Echo</b></div>
        <pre class="cb">cat << MESSAGE
Welcome to Linux!
Current date: $(date)
Current user: $(whoami)
MESSAGE</pre>`
      },
      {
        k: 'Variations', lv: 'a', t: 'Here Document Variations',
        b: `<table class="t">
          <tr><th>Syntax</th><th>Behavior</th></tr>
          <tr><td><b><< EOF</b></td><td>Variable expansion enabled</td></tr>
          <tr><td><b><< 'EOF'</b></td><td>No variable expansion (literal)</td></tr>
          <tr><td><b><<- EOF</b></td><td>Ignore leading tabs</td></tr>
        </table>
        <pre class="cb"># With variable expansion
USER="Alice"
cat << EOF
Hello $USER
EOF
# Output: Hello Alice

# Without expansion (literal)
cat << 'EOF'
Hello $USER
EOF
# Output: Hello $USER</pre>`
      }
    ],
    explore: [
      {
        title: 'Here Document Demo',
        desc: 'Demonstrate heredoc usage for multi-line input.',
        init: 'initHereDoc',
        controls: [
          { label: 'Create File', action: 'createWithHereDoc' },
          { label: 'With Variables', action: 'hereDocVariables' },
          { label: 'Literal Mode', action: 'hereDocLiteral' },
          { label: 'Reset', action: 'resetHereDoc' }
        ]
      }
    ],
    predict: [
      {
        lv: 'a',
        scenario: 'NAME="Bob"; cat << EOF\\nHello $NAME\\nEOF',
        question: 'What is displayed?',
        opts: ['Hello $NAME', 'Hello Bob', 'Error', 'Hello NAME'],
        ans: 'Hello Bob',
        why: 'Here documents allow variable expansion by default. $NAME is replaced with "Bob".',
        detail: 'Use << \'EOF\' (quoted delimiter) to prevent variable expansion.'
      }
    ],
    tryit: [
      {
        type: 'scenario',
        label: 'Task A · Here Document',
        prompt: 'Write a here document that creates a file welcome.txt with 3 lines: "Welcome", "To Linux", "Scripting".',
        model: 'cat << EOF > welcome.txt\nWelcome\nTo Linux\nScripting\nEOF',
        feedback: 'Correct! The << operator reads multiple lines until EOF delimiter.'
      }
    ]
  },

  // Topic 18: Running a Shell Script
  {
    id: 's6_5',
    title: 'Running a Shell Script',
    sub: 'Creating .sh file, shebang, execution permission, running scripts.',
    notes: 'Complete guide to creating and executing shell scripts.',
    slides: [
      {
        k: 'Creating Script', lv: 'b', t: 'Creating a Shell Script',
        b: `<div class="note d"><b>Step 1: Create File</b></div>
        <pre class="cb"># Using touch and editor
touch script.sh
vi script.sh

# Or direct creation
cat > script.sh
#!/bin/bash
echo "Hello World"
Ctrl+D</pre>
        <div class="note k">Use .sh extension (optional but recommended)</div>`
      },
      {
        k: 'Shebang', lv: 'b', t: 'The Shebang (#!)',
        b: `<p>The <b>shebang</b> is the first line specifying which interpreter to use.</p>
        <table class="t">
          <tr><th>Shebang</th><th>Interpreter</th><th>Use Case</th></tr>
          <tr><td><b>#!/bin/bash</b></td><td>Bash shell</td><td>Most common for Linux scripts</td></tr>
          <tr><td><b>#!/bin/sh</b></td><td>Bourne shell</td><td>POSIX compatibility</td></tr>
          <tr><td><b>#!/usr/bin/env bash</b></td><td>Bash (portable)</td><td>Finds bash in PATH</td></tr>
          <tr><td><b>#!/usr/bin/python3</b></td><td>Python 3</td><td>Python scripts</td></tr>
        </table>
        <div class="note k">Shebang must be the FIRST line, no spaces before #!</div>`
      },
      {
        k: 'Execution', lv: 'b', t: 'Making Script Executable',
        b: `<div class="note d"><b>Step 2: Set Execute Permission</b></div>
        <pre class="cb"># Add execute permission
chmod +x script.sh

# Or specific permissions
chmod 755 script.sh  # rwxr-xr-x</pre>
        <div class="note d"><b>Step 3: Run the Script</b></div>
        <pre class="cb"># Method 1: With path
./script.sh

# Method 2: Absolute path
/home/user/script.sh

# Method 3: Call interpreter explicitly (no +x needed)
bash script.sh
sh script.sh</pre>`
      },
      {
        k: 'Methods', lv: 'a', t: 'Execution Methods Comparison',
        b: `<table class="t">
          <tr><th>Method</th><th>Requires chmod +x?</th><th>Uses Shebang?</th></tr>
          <tr><td><b>./script.sh</b></td><td>Yes</td><td>Yes</td></tr>
          <tr><td><b>bash script.sh</b></td><td>No</td><td>No (bash forced)</td></tr>
          <tr><td><b>source script.sh</b></td><td>No</td><td>No (runs in current shell)</td></tr>
          <tr><td><b>. script.sh</b></td><td>No</td><td>No (same as source)</td></tr>
        </table>`
      }
    ],
    explore: [
      {
        title: 'Script Execution',
        desc: 'Step-by-step demonstration of creating and running a shell script.',
        init: 'initScriptExecution',
        controls: [
          { label: 'Create Script', action: 'createScriptFile' },
          { label: 'Add Shebang', action: 'addShebang' },
          { label: 'chmod +x', action: 'makeExecutable' },
          { label: 'Run Script', action: 'runScript' },
          { label: 'Reset', action: 'resetScriptExec' }
        ]
      }
    ],
    predict: [
      {
        lv: 'b',
        question: 'You create script.sh without chmod +x. How can you run it?',
        opts: ['./script.sh', 'bash script.sh', 'script.sh', 'Cannot run without chmod'],
        ans: 'bash script.sh',
        why: 'bash script.sh explicitly calls the bash interpreter, so execute permission is not needed.',
        detail: './script.sh requires execute permission, but bash script.sh treats it as a file argument.'
      }
    ],
    tryit: [
      {
        type: 'fillblank',
        label: 'Task A · Script Execution',
        prompt: 'Complete the script execution steps.',
        blanks: [
          { question: '1. The first line of a script should be _____ to specify interpreter.', answer: 'shebang', accept: ['shebang', '#!', '#!/bin/bash'] },
          { question: '2. Use _____ +x to make script executable.', answer: 'chmod', accept: ['chmod'] },
          { question: '3. Run script with _____ if it is in current directory.', answer: './script.sh', accept: ['./script.sh', './'] }
        ]
      }
    ]
  }
];

// CHAPTER 7: Shell Programming (6 topics)
const SEC_07 = [
  // Topic 19: Shell as a Programming Language
  {
    id: 's7_1',
    title: 'Shell as a Programming Language',
    sub: 'Variables, input/output, conditional statements, loops.',
    notes: 'Explain shell scripting programming constructs.',
    slides: [
      {
        k: 'Variables', lv: 'b', t: 'Shell Variables',
        b: `<pre class="cb"># Variable assignment (no spaces around =)
NAME="Alice"
AGE=25
PATH_TO_FILE="/home/user/file.txt"

# Accessing variables (use $)
echo "Hello, $NAME"
echo "Age: $AGE"

# Command substitution
CURRENT_DIR=$(pwd)
DATE=$(date)
echo "Directory: $CURRENT_DIR"</pre>
        <div class="note k">No spaces around = in assignment!</div>`
      },
      {
        k: 'Input/Output', lv: 'b', t: 'Input and Output',
        b: `<div class="note d"><b>Output</b></div>
        <pre class="cb">echo "Simple output"
echo -n "No newline"
echo -e "Tab\\there  Newline\\nhere"
printf "Formatted: %s %d\\n" "Name" 42</pre>
        <div class="note d"><b>Input</b></div>
        <pre class="cb"># Read user input
echo "Enter your name:"
read NAME
echo "Hello, $NAME"

# Read into multiple variables
echo "Enter name and age:"
read NAME AGE

# Silent input (password)
read -s PASSWORD</pre>`
      },
      {
        k: 'Conditionals', lv: 'a', t: 'Conditional Statements',
        b: `<div class="note d"><b>if-then-else</b></div>
        <pre class="cb">if [ $AGE -ge 18 ]; then
    echo "Adult"
elif [ $AGE -ge 13 ]; then
    echo "Teenager"
else
    echo "Child"
fi</pre>
        <div class="note d"><b>Test Operators</b></div>
        <ul>
          <li><b>-eq:</b> equal, <b>-ne:</b> not equal</li>
          <li><b>-gt:</b> greater than, <b>-lt:</b> less than</li>
          <li><b>-ge:</b> greater or equal, <b>-le:</b> less or equal</li>
          <li><b>-f:</b> file exists, <b>-d:</b> directory exists</li>
        </ul>`
      },
      {
        k: 'Loops', lv: 'a', t: 'Loops',
        b: `<div class="note d"><b>for Loop</b></div>
        <pre class="cb">for i in 1 2 3 4 5; do
    echo "Number: $i"
done

for file in *.txt; do
    echo "Processing $file"
done</pre>
        <div class="note d"><b>while Loop</b></div>
        <pre class="cb">COUNT=1
while [ $COUNT -le 5 ]; do
    echo "Count: $COUNT"
    COUNT=$((COUNT + 1))
done</pre>
        <div class="note d"><b>until Loop</b></div>
        <pre class="cb">until [ $COUNT -gt 5 ]; do
    echo "Count: $COUNT"
    COUNT=$((COUNT + 1))
done</pre>`
      }
    ],
    explore: [
      {
        title: 'Shell Programming',
        desc: 'Demonstrate variables, conditionals, and loops in shell scripts.',
        init: 'initShellProgramming',
        controls: [
          { label: 'Show Variables', action: 'showVariables' },
          { label: 'Show if-else', action: 'showConditional' },
          { label: 'Show for Loop', action: 'showForLoop' },
          { label: 'Show while Loop', action: 'showWhileLoop' },
          { label: 'Reset', action: 'resetShellProg' }
        ]
      }
    ],
    predict: [
      {
        lv: 'a',
        scenario: 'X=5; if [ $X -gt 3 ]; then echo "Yes"; else echo "No"; fi',
        question: 'What is the output?',
        opts: ['Yes', 'No', 'Error', '5'],
        ans: 'Yes',
        why: 'X is 5, which is greater than 3 (-gt), so the condition is true and "Yes" is printed.',
        detail: '-gt means greater than, -lt means less than, -eq means equal'
      }
    ],
    tryit: [
      {
        type: 'scenario',
        label: 'Task A · Simple Script',
        prompt: 'Write a script that asks for a name, stores it in variable NAME, then greets the user.',
        model: '#!/bin/bash\necho "Enter your name:"\nread NAME\necho "Hello, $NAME!"',
        feedback: 'Good! Use read to get input and $ to access variable value.'
      }
    ]
  },

  // Topic 20: Shell Metacharacters
  {
    id: 's7_2',
    title: 'Shell Metacharacters',
    sub: 'Special characters: *, ?, [], >, <, |, &.',
    notes: 'Explain special characters with meaning in shell.',
    slides: [
      {
        k: 'Metacharacters', lv: 'b', t: 'What are Metacharacters?',
        b: `<p><b>Metacharacters</b> are special characters with special meaning to the shell.</p>
        <table class="t">
          <tr><th>Character</th><th>Name</th><th>Meaning</th></tr>
          <tr><td><b>*</b></td><td>Asterisk</td><td>Matches zero or more characters</td></tr>
          <tr><td><b>?</b></td><td>Question</td><td>Matches exactly one character</td></tr>
          <tr><td><b>[]</b></td><td>Brackets</td><td>Matches any one character inside</td></tr>
          <tr><td><b>></b></td><td>Greater than</td><td>Output redirection</td></tr>
          <tr><td><b><</b></td><td>Less than</td><td>Input redirection</td></tr>
          <tr><td><b>|</b></td><td>Pipe</td><td>Connect commands</td></tr>
          <tr><td><b>&</b></td><td>Ampersand</td><td>Run in background</td></tr>
        </table>`
      },
      {
        k: 'Wildcards', lv: 'b', t: 'Wildcard Metacharacters',
        b: `<div class="note d"><b>* (Asterisk)</b></div>
        <pre class="cb">ls *.txt        # All files ending with .txt
rm *.log        # Remove all .log files
cp * backup/    # Copy all files to backup</pre>
        <div class="note d"><b>? (Question Mark)</b></div>
        <pre class="cb">ls file?.txt    # file1.txt, file2.txt, etc.
ls ???.txt      # All 3-char names with .txt</pre>
        <div class="note d"><b>[] (Brackets)</b></div>
        <pre class="cb">ls file[123].txt     # file1.txt, file2.txt, file3.txt
ls [a-z]*.txt        # Files starting with lowercase letter
ls [!0-9]*           # Files NOT starting with digit</pre>`
      },
      {
        k: 'Other Meta', lv: 'a', t: 'Other Metacharacters',
        b: `<table class="t">
          <tr><th>Char</th><th>Example</th><th>Meaning</th></tr>
          <tr><td><b>></b></td><td>cmd > file</td><td>Redirect output to file</td></tr>
          <tr><td><b><</b></td><td>cmd < file</td><td>Redirect input from file</td></tr>
          <tr><td><b>|</b></td><td>cmd1 | cmd2</td><td>Pipe output to another command</td></tr>
          <tr><td><b>&</b></td><td>cmd &</td><td>Run command in background</td></tr>
          <tr><td><b>;</b></td><td>cmd1 ; cmd2</td><td>Run commands sequentially</td></tr>
          <tr><td><b>&&</b></td><td>cmd1 && cmd2</td><td>Run cmd2 only if cmd1 succeeds</td></tr>
          <tr><td><b>||</b></td><td>cmd1 || cmd2</td><td>Run cmd2 only if cmd1 fails</td></tr>
        </table>`
      }
    ],
    explore: [
      {
        title: 'Metacharacter Demo',
        desc: 'Demonstrate wildcard matching and special characters.',
        init: 'initMetachar',
        controls: [
          { label: 'Show * wildcard', action: 'showAsterisk' },
          { label: 'Show ? wildcard', action: 'showQuestion' },
          { label: 'Show [] brackets', action: 'showBrackets' },
          { label: 'Show & background', action: 'showBackground' },
          { label: 'Reset', action: 'resetMetachar' }
        ]
      }
    ],
    predict: [
      {
        lv: 'b',
        scenario: 'Directory has: file1.txt, file2.txt, file10.txt, data.txt',
        question: 'What does "ls file?.txt" match?',
        opts: ['All four files', 'file1.txt and file2.txt only', 'file10.txt only', 'data.txt only'],
        ans: 'file1.txt and file2.txt only',
        why: '? matches exactly ONE character. file1 and file2 match, but file10 has two digits and data has four letters.',
        detail: 'Use file*.txt to match all including file10.txt'
      }
    ],
    tryit: [
      {
        type: 'match',
        label: 'Task A · Metacharacters',
        prompt: 'Match metacharacters with their meanings.',
        items: [
          { left: '*', right: 'Matches zero or more characters' },
          { left: '?', right: 'Matches exactly one character' },
          { left: '|', right: 'Pipe output to command' },
          { left: '&', right: 'Run in background' }
        ]
      }
    ]
  },

  // Topic 21: File-name Substitution
  {
    id: 's7_3',
    title: 'File-name Substitution',
    sub: 'Wildcards, pattern matching, globbing.',
    notes: 'Explain filename globbing and pattern matching in detail.',
    slides: [
      {
        k: 'Globbing', lv: 'b', t: 'What is Globbing?',
        b: `<p><b>Globbing</b> (filename expansion) is the shell's pattern matching mechanism for filenames.</p>
        <ul>
          <li><b>Shell expands patterns:</b> Before command execution</li>
          <li><b>Matches filenames:</b> Based on patterns</li>
          <li><b>Not regular expressions:</b> Simpler syntax</li>
        </ul>
        <div class="note k">The shell expands wildcards, not the command itself!</div>`
      },
      {
        k: 'Patterns', lv: 'b', t: 'Globbing Patterns',
        b: `<table class="t">
          <tr><th>Pattern</th><th>Matches</th><th>Example</th></tr>
          <tr><td><b>*</b></td><td>Any string (including empty)</td><td>*.txt → all .txt files</td></tr>
          <tr><td><b>?</b></td><td>Any single character</td><td>file?.txt → file1.txt</td></tr>
          <tr><td><b>[abc]</b></td><td>Any one of a, b, c</td><td>file[123].txt</td></tr>
          <tr><td><b>[a-z]</b></td><td>Any char in range a to z</td><td>[a-z]*.txt</td></tr>
          <tr><td><b>[!abc]</b></td><td>Any char except a, b, c</td><td>[!0-9]*</td></tr>
          <tr><td><b>{a,b}</b></td><td>Either a or b (brace expansion)</td><td>file.{txt,pdf}</td></tr>
        </table>`
      },
      {
        k: 'Examples', lv: 'a', t: 'Globbing Examples',
        b: `<pre class="cb"># Match all .txt files
ls *.txt

# Match file1.txt through file9.txt
ls file[1-9].txt

# Match files NOT starting with digit
ls [!0-9]*

# Match files starting with a, b, or c
ls [abc]*

# Delete all .tmp and .log files
rm *.{tmp,log}

# Copy all .c and .h files
cp *.{c,h} source/

# Match files with specific patterns
ls report-[0-9][0-9][0-9][0-9].pdf  # report-2024.pdf</pre>`
      },
      {
        k: 'Escape', lv: 'a', t: 'Escaping Wildcards',
        b: `<p>To use wildcards literally (not as patterns), escape them:</p>
        <pre class="cb"># Create file named "*.txt" (literal asterisk)
touch "*.txt"
# or
touch \\*.txt

# List file literally named "file?.txt"
ls "file?.txt"

# In quotes, wildcards are literal
echo "*.txt"      # Prints: *.txt
echo *.txt        # Expands to actual filenames</pre>`
      }
    ],
    explore: [
      {
        title: 'Globbing Patterns',
        desc: 'Demonstrate how shell expands wildcard patterns.',
        init: 'initGlobbing',
        controls: [
          { label: 'Show * expansion', action: 'expandAsterisk' },
          { label: 'Show ? expansion', action: 'expandQuestion' },
          { label: 'Show [] expansion', action: 'expandBrackets' },
          { label: 'Show {} expansion', action: 'expandBraces' },
          { label: 'Reset', action: 'resetGlobbing' }
        ]
      }
    ],
    predict: [
      {
        lv: 'a',
        scenario: 'Files: a1.txt, a2.txt, b1.txt, b2.txt, test.txt',
        question: 'What does "ls [ab][12].txt" match?',
        opts: ['All five files', 'a1.txt, a2.txt, b1.txt, b2.txt', 'test.txt only', 'Nothing'],
        ans: 'a1.txt, a2.txt, b1.txt, b2.txt',
        why: '[ab] matches a or b, [12] matches 1 or 2. So: a1, a2, b1, b2 match. test.txt does not match.',
        detail: 'Pattern requires: (a or b) followed by (1 or 2) followed by .txt'
      }
    ],
    tryit: [
      {
        type: 'fillblank',
        label: 'Task A · Globbing',
        prompt: 'Complete the globbing pattern statements.',
        blanks: [
          { question: '1. _____ matches zero or more characters.', answer: '*', accept: ['*', 'asterisk'] },
          { question: '2. [a-z] matches any single _____ letter.', answer: 'lowercase', accept: ['lowercase', 'lower case', 'lower'] },
          { question: '3. [!0-9] matches any character _____ a digit.', answer: 'except', accept: ['except', 'not', 'excluding'] }
        ]
      }
    ]
  },

  // Topic 22: Shell Variables
  {
    id: 's7_4',
    title: 'Shell Variables',
    sub: 'User-defined variables, environment variables, assigning and accessing.',
    notes: 'Detailed explanation of shell variables and environment variables.',
    slides: [
      {
        k: 'User Variables', lv: 'b', t: 'User-Defined Variables',
        b: `<div class="note d"><b>Creating Variables</b></div>
        <pre class="cb"># Assignment (NO spaces around =)
NAME="Alice"
AGE=25
FILE_PATH="/home/user/data.txt"

# Accessing variables (use $)
echo $NAME
echo "Hello, $NAME"
echo "Path: $FILE_PATH"

# Using braces (recommended)
echo "File: \${FILE_PATH}"
echo "\${NAME}123"  # Distinguish variable name</pre>
        <div class="note k">Variable names: letters, digits, underscore. Must start with letter or underscore.</div>`
      },
      {
        k: 'Environment', lv: 'b', t: 'Environment Variables',
        b: `<p><b>Environment variables</b> are available to child processes (exported).</p>
        <div class="note d"><b>Common Environment Variables</b></div>
        <table class="t">
          <tr><th>Variable</th><th>Description</th><th>Example Value</th></tr>
          <tr><td><b>HOME</b></td><td>User home directory</td><td>/home/alice</td></tr>
          <tr><td><b>PATH</b></td><td>Executable search paths</td><td>/usr/bin:/bin</td></tr>
          <tr><td><b>USER</b></td><td>Current username</td><td>alice</td></tr>
          <tr><td><b>SHELL</b></td><td>Current shell</td><td>/bin/bash</td></tr>
          <tr><td><b>PWD</b></td><td>Present working directory</td><td>/home/alice/docs</td></tr>
          <tr><td><b>LANG</b></td><td>System language</td><td>en_US.UTF-8</td></tr>
        </table>`
      },
      {
        k: 'Export', lv: 'a', t: 'export Command',
        b: `<div class="note d"><b>Local vs Environment Variables</b></div>
        <pre class="cb"># Local variable (current shell only)
VAR="value"

# Make it environment variable (available to child processes)
export VAR

# Or in one step
export VAR="value"

# View all environment variables
env
printenv

# View specific variable
echo $PATH
printenv PATH</pre>
        <div class="note k">Local variables are not passed to child processes; exported variables are.</div>`
      },
      {
        k: 'Special', lv: 'a', t: 'Special Variables',
        b: `<table class="t">
          <tr><th>Variable</th><th>Meaning</th></tr>
          <tr><td><b>$0</b></td><td>Script name</td></tr>
          <tr><td><b>$1, $2, ...</b></td><td>Positional parameters (arguments)</td></tr>
          <tr><td><b>$#</b></td><td>Number of arguments</td></tr>
          <tr><td><b>$@</b></td><td>All arguments (as separate words)</td></tr>
          <tr><td><b>$*</b></td><td>All arguments (as single word)</td></tr>
          <tr><td><b>$?</b></td><td>Exit status of last command</td></tr>
          <tr><td><b>$$</b></td><td>Current process ID (PID)</td></tr>
        </table>
        <pre class="cb"># script.sh
echo "Script: $0"
echo "First arg: $1"
echo "All args: $@"
echo "Number of args: $#"</pre>`
      }
    ],
    explore: [
      {
        title: 'Variable Scope',
        desc: 'Demonstrate local vs environment variable scope.',
        init: 'initVarScope',
        controls: [
          { label: 'Create Local Var', action: 'createLocal' },
          { label: 'Export Variable', action: 'exportVar' },
          { label: 'Test in Subshell', action: 'testSubshell' },
          { label: 'Reset', action: 'resetVarScope' }
        ]
      }
    ],
    predict: [
      {
        lv: 'a',
        scenario: 'VAR="test"; bash -c "echo $VAR"',
        question: 'What is displayed in the new bash instance?',
        opts: ['test', 'Empty (nothing)', '$VAR', 'Error'],
        ans: 'Empty (nothing)',
        why: 'VAR is local, not exported. Child processes (new bash) cannot see it. Use "export VAR" to make it available.',
        detail: 'export makes variables available to child processes. Without export, variables are local to current shell.'
      }
    ],
    tryit: [
      {
        type: 'scenario',
        label: 'Task A · Variables',
        prompt: 'Create a variable GREETING="Hello", then export it so child processes can access it. Show how to display it.',
        model: 'GREETING="Hello"\nexport GREETING\necho $GREETING',
        feedback: 'Correct! Use export to make variables available to child processes.'
      }
    ]
  },

  // Topic 23: Command Substitution
  {
    id: 's7_5',
    title: 'Command Substitution',
    sub: 'Using $() and backticks (``).',
    notes: 'Explain command substitution for capturing command output.',
    slides: [
      {
        k: 'Command Sub', lv: 'b', t: 'What is Command Substitution?',
        b: `<p><b>Command substitution</b> allows you to use the output of a command as input to another command or as a variable value.</p>
        <div class="note d"><b>Two Syntaxes</b></div>
        <ul>
          <li><b>Modern: $(command)</b> — Recommended, easier to nest</li>
          <li><b>Old: \`command\`</b> — Backticks, legacy syntax</li>
        </ul>`
      },
      {
        k: 'Modern Syntax', lv: 'b', t: 'Modern Syntax: $()',
        b: `<pre class="cb"># Capture command output in variable
CURRENT_DATE=$(date)
echo "Today is $CURRENT_DATE"

USER_COUNT=$(who | wc -l)
echo "Logged in users: $USER_COUNT"

# Use directly in commands
echo "Current directory: $(pwd)"
echo "Files: $(ls | wc -l)"

# Nested substitution (easy with $())
echo "Year: $(date +%Y)"</pre>`
      },
      {
        k: 'Backticks', lv: 'b', t: 'Legacy Syntax: Backticks',
        b: `<pre class="cb"># Using backticks (old style)
CURRENT_DATE=\`date\`
echo "Today is $CURRENT_DATE"

FILES=\`ls\`
echo "Files: $FILES"

# Harder to nest
# RESULT=\`echo \`date\`\`  # Difficult!</pre>
        <div class="note k">Use $() instead of backticks - clearer and easier to nest.</div>`
      },
      {
        k: 'Examples', lv: 'a', t: 'Command Substitution Examples',
        b: `<pre class="cb"># System information script
#!/bin/bash
echo "System Report"
echo "============="
echo "Hostname: $(hostname)"
echo "Kernel: $(uname -r)"
echo "Uptime: $(uptime -p)"
echo "Users: $(who | wc -l)"
echo "Disk usage: $(df -h / | tail -1 | awk '{print $5}')"

# Backup with timestamp
BACKUP_FILE="backup-$(date +%Y%m%d-%H%M%S).tar.gz"
tar -czf $BACKUP_FILE /home/user/

# Count specific files
TXT_COUNT=$(find . -name "*.txt" | wc -l)
echo "Found $TXT_COUNT text files"</pre>`
      }
    ],
    explore: [
      {
        title: 'Command Substitution',
        desc: 'Demonstrate capturing command output with $() and backticks.',
        init: 'initCmdSub',
        controls: [
          { label: 'Show $() syntax', action: 'showDollarParen' },
          { label: 'Show backticks', action: 'showBackticks' },
          { label: 'Show nested', action: 'showNested' },
          { label: 'Reset', action: 'resetCmdSub' }
        ]
      }
    ],
    predict: [
      {
        lv: 'b',
        scenario: 'FILES=$(ls *.txt); echo "Found: $FILES"',
        question: 'What does this do?',
        opts: ['Prints "Found: *.txt"', 'Lists .txt files and stores in FILES, then prints', 'Error', 'Counts files'],
        ans: 'Lists .txt files and stores in FILES, then prints',
        why: '$() captures the output of "ls *.txt", stores in FILES variable, then echo displays "Found: [filenames]".',
        detail: 'Command substitution executes the command and replaces it with its output.'
      }
    ],
    tryit: [
      {
        type: 'fillblank',
        label: 'Task A · Command Substitution',
        prompt: 'Complete the command substitution statements.',
        blanks: [
          { question: '1. Modern command substitution syntax uses _____ and parentheses.', answer: '$', accept: ['$', 'dollar', '$()', '$()'] },
          { question: '2. Legacy command substitution uses _____.', answer: 'backticks', accept: ['backticks', 'backtick', '`', 'grave accents'] },
          { question: '3. DATE=$(_____) captures the date command output.', answer: 'date', accept: ['date'] }
        ]
      }
    ]
  },

  // Topic 24: Shell Commands
  {
    id: 's7_6',
    title: 'Shell Commands',
    sub: 'Basic Linux commands, command syntax, options and arguments.',
    notes: 'Review of essential Linux commands and command structure.',
    slides: [
      {
        k: 'Command Structure', lv: 'b', t: 'Command Syntax',
        b: `<p>Linux commands follow a standard structure:</p>
        <pre class="cb">command [options] [arguments]</pre>
        <ul>
          <li><b>command:</b> The program to execute</li>
          <li><b>options:</b> Modify command behavior (usually - or --)</li>
          <li><b>arguments:</b> Data for the command to process</li>
        </ul>
        <div class="note d"><b>Examples</b></div>
        <pre class="cb">ls -l /home              # command=ls, option=-l, argument=/home
grep -i "error" log.txt  # command=grep, options=-i, arguments="error" log.txt
cp -r source dest        # command=cp, option=-r, arguments=source dest</pre>`
      },
      {
        k: 'Options', lv: 'b', t: 'Command Options',
        b: `<div class="note d"><b>Short Options (single dash)</b></div>
        <pre class="cb">ls -l        # Long format
ls -a        # Show hidden files
ls -la       # Combine: long format + hidden files
ls -l -a     # Same as above</pre>
        <div class="note d"><b>Long Options (double dash)</b></div>
        <pre class="cb">ls --all                # Show all files
grep --ignore-case      # Case-insensitive search
rm --recursive --force  # Recursive force delete</pre>`
      },
      {
        k: 'Essential Commands', lv: 'b', t: 'Essential Linux Commands',
        b: `<table class="t">
          <tr><th>Category</th><th>Commands</th></tr>
          <tr><td><b>Navigation</b></td><td>cd, pwd, ls</td></tr>
          <tr><td><b>File Operations</b></td><td>cp, mv, rm, touch, mkdir</td></tr>
          <tr><td><b>Viewing Files</b></td><td>cat, less, more, head, tail</td></tr>
          <tr><td><b>Searching</b></td><td>grep, find, locate</td></tr>
          <tr><td><b>Processing</b></td><td>sort, uniq, wc, cut, tr</td></tr>
          <tr><td><b>Permissions</b></td><td>chmod, chown, chgrp</td></tr>
          <tr><td><b>Processes</b></td><td>ps, top, kill, jobs, bg, fg</td></tr>
          <tr><td><b>System</b></td><td>uname, hostname, date, whoami</td></tr>
        </table>`
      },
      {
        k: 'Command Help', lv: 'a', t: 'Getting Command Help',
        b: `<pre class="cb"># Manual pages
man ls
man grep

# Brief help
ls --help
grep --help

# Command info
info ls

# Which command (find location)
which ls
whereis ls

# Command type
type ls</pre>`
      }
    ],
    explore: [
      {
        title: 'Command Syntax',
        desc: 'Break down command syntax and demonstrate options and arguments.',
        init: 'initCmdSyntax',
        controls: [
          { label: 'Show Options', action: 'showOptions' },
          { label: 'Show Arguments', action: 'showArguments' },
          { label: 'Combine Options', action: 'combineOptions' },
          { label: 'Reset', action: 'resetCmdSyntax' }
        ]
      }
    ],
    predict: [
      {
        lv: 'b',
        question: 'In the command "grep -r "error" /var/log", what is the argument?',
        opts: ['-r', '"error"', '/var/log', 'Both "error" and /var/log'],
        ans: 'Both "error" and /var/log',
        why: 'Arguments are data for the command. Here: "error" is the search pattern, /var/log is the directory. -r is an option.',
        detail: 'Options modify behavior (-r = recursive), arguments are what the command operates on.'
      }
    ],
    tryit: [
      {
        type: 'match',
        label: 'Task A · Command Components',
        prompt: 'Match command components with their descriptions.',
        items: [
          { left: 'command', right: 'Program to execute' },
          { left: 'option', right: 'Modifies command behavior' },
          { left: 'argument', right: 'Data for command to process' },
          { left: '--', right: 'Long option prefix' }
        ]
      }
    ]
  }
];

// Continue with Practice section and Quiz in next part

// Unit II Final Quiz (20 MCQs covering all 24 topics)
const QUIZ_UNIT2_FINAL = [
  // Chapter 4: Introduction to Linux (Questions 1-5)
  {
    q: 'What does "Linux" specifically refer to?',
    o: ['Complete operating system', 'The kernel only', 'Desktop environment', 'Package manager'],
    a: 'The kernel only',
    explain: 'Linux is technically the kernel created by Linus Torvalds. The complete OS is GNU/Linux (kernel + GNU tools).'
  },
  {
    q: 'Who created the Linux kernel in 1991?',
    o: ['Richard Stallman', 'Linus Torvalds', 'Ken Thompson', 'Dennis Ritchie'],
    a: 'Linus Torvalds',
    explain: 'Linus Torvalds, a Finnish computer science student, created the Linux kernel in 1991 as a free Unix-like operating system.'
  },
  {
    q: 'What does GNU stand for?',
    o: ['General Network Utilities', 'GNU\'s Not Unix', 'Global Network Unit', 'General Numeric Unix'],
    a: 'GNU\'s Not Unix',
    explain: 'GNU is a recursive acronym meaning "GNU\'s Not Unix". It was started by Richard Stallman in 1983.'
  },
  {
    q: 'Which layer directly manages hardware resources in Linux?',
    o: ['Shell', 'Kernel', 'Utilities', 'Applications'],
    a: 'Kernel',
    explain: 'The kernel sits between hardware and other software, directly managing all hardware resources through device drivers.'
  },
  {
    q: 'What is the primary role of the shell?',
    o: ['Manage hardware', 'Interpret user commands', 'Allocate memory', 'Control CPU scheduling'],
    a: 'Interpret user commands',
    explain: 'The shell is a command-line interpreter that takes user commands and communicates with the kernel to execute them.'
  },

  // Chapter 4 continued (Questions 6-8)
  {
    q: 'Which interface requires less system resources?',
    o: ['GUI', 'CLI', 'Both are equal', 'Neither'],
    a: 'CLI',
    explain: 'CLI (Command Line Interface) is text-based and uses minimal memory and CPU compared to graphical GUI.'
  },
  {
    q: 'Linux file systems are case-sensitive, while Windows file systems are:',
    o: ['Also case-sensitive', 'Case-insensitive', 'Partially case-sensitive', 'No file system'],
    a: 'Case-insensitive',
    explain: 'Linux treats File.txt and file.txt as different files. Windows treats them as the same file.'
  },
  {
    q: 'Over 90% of web servers run on which operating system?',
    o: ['Windows', 'Linux', 'macOS', 'BSD'],
    a: 'Linux',
    explain: 'Linux dominates the server market due to its stability, security, performance, and zero licensing cost.'
  },

  // Chapter 5: System Components (Questions 9-11)
  {
    q: 'What type of kernel does Linux use?',
    o: ['Microkernel', 'Hybrid kernel', 'Monolithic kernel', 'Exokernel'],
    a: 'Monolithic kernel',
    explain: 'Linux uses a monolithic kernel where all core services run in kernel space, but supports loadable modules for flexibility.'
  },
  {
    q: 'In the path /home/user/documents/file.txt, what does ".." represent from /home/user?',
    o: ['/home', 'Current directory', '/home/user/documents', 'Root directory'],
    a: '/home',
    explain: '.. (dot dot) means parent directory. From /home/user, .. goes up one level to /home.'
  },
  {
    q: 'Which principle is NOT one of the Four Essential Freedoms of Free Software?',
    o: ['Run the program', 'Study and modify', 'Redistribute copies', 'Sell for profit'],
    a: 'Sell for profit',
    explain: 'The Four Freedoms are: (0) run, (1) study/modify, (2) redistribute, (3) distribute modified versions. Selling is allowed but not a freedom.'
  },

  // Chapter 5 continued (Questions 12-13)
  {
    q: 'Which directory contains system configuration files?',
    o: ['/bin', '/etc', '/home', '/var'],
    a: '/etc',
    explain: '/etc contains system-wide configuration files like passwd, fstab, and hosts.'
  },
  {
    q: 'Which directory contains user home directories?',
    o: ['/usr', '/home', '/root', '/bin'],
    a: '/home',
    explain: '/home contains individual user directories like /home/alice, /home/bob, etc. /root is specifically for root user.'
  },

  // Chapter 6: Shell Fundamentals (Questions 14-17)
  {
    q: 'What is the purpose of #!/bin/bash at the start of a script?',
    o: ['Comment line', 'Shebang - specifies interpreter', 'Script name', 'Variable declaration'],
    a: 'Shebang - specifies interpreter',
    explain: 'The shebang (#!) tells the system which interpreter to use. #!/bin/bash means use the bash shell.'
  },
  {
    q: 'Which stream has file descriptor 2?',
    o: ['stdin', 'stdout', 'stderr', 'stdlog'],
    a: 'stderr',
    explain: 'stdin=0 (input), stdout=1 (output), stderr=2 (errors). These are the three standard streams.'
  },
  {
    q: 'What does "command > file.txt" do?',
    o: ['Append output to file', 'Redirect output to file (overwrite)', 'Redirect input from file', 'Pipe to file'],
    a: 'Redirect output to file (overwrite)',
    explain: '> redirects stdout to file, overwriting existing content. Use >> to append instead.'
  },
  {
    q: 'In a here document (<<), what marks the end of input?',
    o: ['EOF or any specified delimiter', '<<<', 'END always', 'Ctrl+D'],
    a: 'EOF or any specified delimiter',
    explain: 'Here documents use a delimiter (commonly EOF or END) to mark start and end. The delimiter is chosen by the user.'
  },

  // Chapter 7: Shell Programming (Questions 18-20)
  {
    q: 'Which command makes a script executable?',
    o: ['chmod +x script.sh', 'exec script.sh', 'run script.sh', 'bash +x script.sh'],
    a: 'chmod +x script.sh',
    explain: 'chmod +x adds execute permission to the script file, allowing it to be run with ./script.sh'
  },
  {
    q: 'In shell scripting, what does $1 represent?',
    o: ['Exit status', 'First argument', 'Process ID', 'Script name'],
    a: 'First argument',
    explain: '$1 is the first positional parameter (argument). $0 is script name, $? is exit status, $$ is PID.'
  },
  {
    q: 'Which wildcard matches exactly ONE character?',
    o: ['*', '?', '[]', '{}'],
    a: '?',
    explain: '? matches exactly one character. * matches zero or more. [] matches any one char inside brackets.'
  }
];

// Chapter metadata - Initialize with Unit I (global scope)
var CHAPTERS = [
  {
    num: 1,
    unit: 'UNIT-I',
    title: 'Operating Systems & Process Management',
    lead: 'Understanding OS fundamentals, process concepts, and memory management in Linux.',
    co: 'CO1',
    coText: 'Understand the structure and functions of operating systems, process management, and memory management techniques.',
    bt: 'K2',
    sections: [
      { 
        id: 'ch1', 
        num: '1', 
        title: 'Introduction to OS', 
        lessons: SEC_01, 
        about: 'System software, OS functions, evolution, components, interrupts & system calls'
      },
      { 
        id: 'ch2', 
        num: '2', 
        title: 'Process Management', 
        lessons: SEC_02, 
        about: 'Process concepts, operations, CPU scheduling, threads & multithreading'
      },
      { 
        id: 'ch3', 
        num: '3', 
        title: 'Memory Management', 
        lessons: SEC_03, 
        about: 'Paging, segmentation, virtual memory, demand paging & page replacement'
      }
    ],
    quiz: QUIZ_UNIT1_FINAL,
    qkey: 'quiz_unit1_final',
    practice: [
      // Unit I Practice exercises (14 exercises from previous implementation)
      {
        label: 'Chapter 1 Review',
        type: 'match',
        prompt: 'Match each OS concept with its description.',
        items: [
          { left: 'Kernel', right: 'Core OS component managing hardware' },
          { left: 'Shell', right: 'Command interpreter interface' },
          { left: 'System Call', right: 'Interface for requesting OS services' },
          { left: 'Interrupt', right: 'Signal requiring CPU attention' }
        ]
      },
      {
        label: 'OS Evolution',
        type: 'fillblank',
        prompt: 'Complete the statements about operating system evolution.',
        blanks: [
          { 
            question: '1. _____ systems allowed multiple programs in memory simultaneously.', 
            answer: 'Multiprogramming', 
            accept: ['Multiprogramming', 'multiprogramming'] 
          },
          { 
            question: '2. _____ systems introduced interactive terminals and multiple concurrent users.', 
            answer: 'Time-sharing', 
            accept: ['Time-sharing', 'time-sharing', 'Time sharing', 'timesharing'] 
          },
          { 
            question: '3. Linux was created by _____ in 1991.', 
            answer: 'Linus Torvalds', 
            accept: ['Linus Torvalds', 'Torvalds', 'Linus'] 
          }
        ]
      },
      {
        label: 'Process States',
        type: 'match',
        prompt: 'Match each process state with the correct transition.',
        items: [
          { left: 'New → Ready', right: 'Process admitted to memory' },
          { left: 'Ready → Running', right: 'Scheduler selects process' },
          { left: 'Running → Waiting', right: 'Process requests I/O' },
          { left: 'Waiting → Ready', right: 'I/O operation completes' }
        ]
      },
      {
        label: 'Process Operations',
        type: 'fillblank',
        prompt: 'Answer questions about process operations in Linux.',
        blanks: [
          { 
            question: '1. The _____ system call creates a new child process.', 
            answer: 'fork', 
            accept: ['fork', 'fork()'] 
          },
          { 
            question: '2. The _____ system call replaces the current process image with a new program.', 
            answer: 'exec', 
            accept: ['exec', 'exec()'] 
          },
          { 
            question: '3. fork() returns _____ to the child process.', 
            answer: '0', 
            accept: ['0', 'zero'] 
          }
        ]
      },
      {
        label: 'CPU Scheduling',
        type: 'scenario',
        prompt: 'Three processes arrive at time 0: P1 (burst=8), P2 (burst=4), P3 (burst=10). Calculate the average waiting time for FCFS scheduling (in order P1, P2, P3).',
        feedback: 'Correct! Now think about which algorithm would minimize waiting time.',
        model: 'FCFS waiting times: P1=0, P2=8, P3=12. Average = (0+8+12)/3 = 6.67 ms. SJF would order as P2, P1, P3 for better average waiting time (4.67 ms).'
      },
      {
        label: 'Threads',
        type: 'match',
        prompt: 'Match thread concepts with their descriptions.',
        items: [
          { left: 'Code Segment', right: 'Shared among threads' },
          { left: 'Stack', right: 'Separate for each thread' },
          { left: 'Heap', right: 'Shared among threads' },
          { left: 'Registers', right: 'Private to each thread' }
        ]
      },
      {
        label: 'Threading Models',
        type: 'fillblank',
        prompt: 'Answer questions about multithreading models.',
        blanks: [
          { 
            question: '1. In the _____-to-_____ model, all user threads map to a single kernel thread.', 
            answer: 'Many-to-One', 
            accept: ['Many-to-One', 'many-to-one', 'Many to One'] 
          },
          { 
            question: '2. The _____-to-_____ model is used by Linux (NPTL).', 
            answer: 'One-to-One', 
            accept: ['One-to-One', 'one-to-one', 'One to One'] 
          },
          { 
            question: '3. Modern fork() duplicates only the _____ thread in a multithreaded process.', 
            answer: 'calling', 
            accept: ['calling', 'current'] 
          }
        ]
      },
      {
        label: 'Paging Concepts',
        type: 'scenario',
        prompt: 'A system uses 4KB pages. A logical address is 12300 bytes. Calculate: (1) Page number, (2) Offset within page.',
        feedback: 'Good! Remember: Page Number = Address ÷ Page Size, Offset = Address % Page Size.',
        model: 'Page Number = floor(12300 / 4096) = 3. Offset = 12300 % 4096 = 12. So logical address 12300 = Page 3, Offset 12.'
      },
      {
        label: 'Address Translation',
        type: 'fillblank',
        prompt: 'Complete the paging calculations.',
        blanks: [
          { 
            question: '1. If page size is 1KB, how many pages are needed for a 5KB process? _____ pages', 
            answer: '5', 
            accept: ['5', 'five'] 
          },
          { 
            question: '2. Paging eliminates _____ fragmentation.', 
            answer: 'external', 
            accept: ['external'] 
          },
          { 
            question: '3. The _____ is a hardware cache for page table entries.', 
            answer: 'TLB', 
            accept: ['TLB', 'Translation Lookaside Buffer'] 
          }
        ]
      },
      {
        label: 'Segmentation',
        type: 'scenario',
        prompt: 'Segment 2 has base=5000, limit=2000. Translate logical address (2, 1500) to physical address. If the offset exceeds the limit, state "Segmentation Fault".',
        feedback: 'Correct! Always check bounds before translation.',
        model: 'Check: offset 1500 < limit 2000 ✓ Valid. Physical = base + offset = 5000 + 1500 = 6500.'
      },
      {
        label: 'Virtual Memory',
        type: 'match',
        prompt: 'Match virtual memory concepts with descriptions.',
        items: [
          { left: 'Page Fault', right: 'Access to non-resident page' },
          { left: 'Demand Paging', right: 'Load pages only when needed' },
          { left: 'Valid Bit', right: 'Indicates page in memory' },
          { left: 'Working Set', right: 'Recently referenced pages' }
        ]
      },
      {
        label: 'Page Replacement',
        type: 'scenario',
        prompt: 'Reference string: 1, 2, 3, 4, 1, 2, 5, 1, 2, 3. Three frames. Using FIFO, how many page faults occur? Show your work.',
        feedback: 'Great! Now compare this with LRU.',
        model: 'FIFO sequence: [1] → [1,2] → [1,2,3] → [4,2,3] → [4,1,3] → [4,1,2] → [5,1,2] → [5,3,2]. Faults at: 1,2,3,4,5 (positions 0,1,2,3,6) = 7 faults total.'
      },
      {
        label: 'Memory Management',
        type: 'fillblank',
        prompt: 'Complete statements about memory management.',
        blanks: [
          { 
            question: '1. The _____ algorithm replaces the page not used for the longest time in the past.', 
            answer: 'LRU', 
            accept: ['LRU', 'Least Recently Used'] 
          },
          { 
            question: '2. _____ occurs when the system spends more time paging than executing.', 
            answer: 'Thrashing', 
            accept: ['Thrashing', 'thrashing'] 
          },
          { 
            question: '3. FIFO may suffer from _____\'s anomaly.', 
            answer: 'Belady', 
            accept: ['Belady', "Belady's", 'Beladys'] 
          }
        ]
      },
      {
        label: 'Comprehensive Review',
        type: 'scenario',
        prompt: 'Explain the complete flow: A process makes a system call to read a file that causes a page fault. Describe what happens from start to finish, including: (1) System call handling, (2) Page fault detection, (3) Page loading, (4) Process continuation.',
        feedback: 'Excellent! You understand the complete flow.',
        model: '1) Process makes read() system call, switches to kernel mode. 2) Kernel accesses file data, triggers page fault (page not in memory). 3) OS locates page on disk, finds free frame (or evicts page), loads page from disk to frame, updates page table (valid bit=1). 4) OS returns to file read operation, completes read, returns to user mode, process continues.'
      }
    ]
  }
];

// Add Unit II to CHAPTERS array
CHAPTERS.push({
    num: 2,
    unit: 'UNIT-II',
    title: 'Linux Basics and Shell Programming',
    lead: 'Master Linux fundamentals, file systems, shell concepts, and shell programming.',
    co: 'CO2',
    coText: 'Understand Linux basics, shell programming, and command-line operations for system administration and automation.',
    bt: 'K2',
    sections: [
      {
        id: 'ch4',
        num: '4',
        title: 'Introduction to Linux',
        lessons: SEC_04,
        about: 'What is Linux, history, GNU movement, system organization, kernel & shell, CLI vs GUI, Windows vs Linux, importance'
      },
      {
        id: 'ch5',
        num: '5',
        title: 'Linux System Components',
        lessons: SEC_05,
        about: 'Linux kernel, files & directories, open source, Linux architecture, file system hierarchy'
      },
      {
        id: 'ch6',
        num: '6',
        title: 'Shell Fundamentals',
        lessons: SEC_06,
        about: 'Shell programming intro, shell responsibilities, pipes & redirection, here documents, running scripts'
      },
      {
        id: 'ch7',
        num: '7',
        title: 'Shell Programming',
        lessons: SEC_07,
        about: 'Shell as programming language, metacharacters, file-name substitution, shell variables, command substitution, shell commands'
      }
    ],
    quiz: QUIZ_UNIT2_FINAL,
    qkey: 'quiz_unit2_final',
    practice: [
      // Unit II Practice exercises covering all 24 topics
      {
        label: 'Linux Introduction',
        type: 'match',
        prompt: 'Match Linux concepts with their descriptions.',
        items: [
          { left: 'Open Source', right: 'Source code freely available' },
          { left: 'Multi-user', right: 'Multiple users simultaneously' },
          { left: 'Kernel', right: 'Core OS managing hardware' },
          { left: 'GNU/Linux', right: 'Complete OS with kernel + tools' }
        ]
      },
      {
        label: 'Linux History & GNU',
        type: 'fillblank',
        prompt: 'Complete statements about Linux history and GNU.',
        blanks: [
          { question: '1. Linux was created by _____ Torvalds in 1991.', answer: 'Linus', accept: ['Linus'] },
          { question: '2. GNU stands for "GNU\'s Not _____".', answer: 'Unix', accept: ['Unix', 'UNIX'] },
          { question: '3. The _____ Software Foundation supports free software movement.', answer: 'Free', accept: ['Free', 'FSF'] }
        ]
      },
      {
        label: 'System Architecture',
        type: 'match',
        prompt: 'Match system layers with their functions.',
        items: [
          { left: 'Hardware Layer', right: 'Physical resources like CPU, RAM' },
          { left: 'Kernel Layer', right: 'Core OS services' },
          { left: 'Shell Layer', right: 'Command interpretation' },
          { left: 'Application Layer', right: 'User programs' }
        ]
      },
      {
        label: 'CLI vs GUI',
        type: 'fillblank',
        prompt: 'Answer questions about CLI and GUI.',
        blanks: [
          { question: '1. CLI stands for Command _____ Interface.', answer: 'Line', accept: ['Line', 'line'] },
          { question: '2. _____ interface uses less system resources.', answer: 'CLI', accept: ['CLI'] },
          { question: '3. GUI is easier for _____ users.', answer: 'beginners', accept: ['beginners', 'beginner', 'new'] }
        ]
      },
      {
        label: 'File System',
        type: 'match',
        prompt: 'Match directories with their purposes.',
        items: [
          { left: '/bin', right: 'Essential user binaries' },
          { left: '/etc', right: 'Configuration files' },
          { left: '/home', right: 'User home directories' },
          { left: '/var', right: 'Variable data and logs' }
        ]
      },
      {
        label: 'Paths and Files',
        type: 'scenario',
        prompt: 'You are in /home/user. Write an absolute and a relative path to reach /etc/hosts.',
        model: 'Absolute: /etc/hosts\nRelative: ../../etc/hosts (up two levels to /, then into etc/hosts)',
        feedback: 'Correct! Absolute starts from /, relative uses .. to navigate.'
      },
      {
        label: 'Shell Scripting Basics',
        type: 'fillblank',
        prompt: 'Complete shell scripting statements.',
        blanks: [
          { question: '1. Shell scripts usually start with _____ to specify interpreter.', answer: 'shebang', accept: ['shebang', '#!', '#!/bin/bash'] },
          { question: '2. Use _____ to make a script executable.', answer: 'chmod +x', accept: ['chmod +x', 'chmod'] },
          { question: '3. Run a script in current directory with _____.', answer: './script.sh', accept: ['./script.sh', './'] }
        ]
      },
      {
        label: 'I/O Redirection',
        type: 'match',
        prompt: 'Match redirection operators with their functions.',
        items: [
          { left: '>', right: 'Redirect output (overwrite)' },
          { left: '>>', right: 'Redirect output (append)' },
          { left: '<', right: 'Redirect input' },
          { left: '|', right: 'Pipe output to command' }
        ]
      },
      {
        label: 'Here Documents',
        type: 'scenario',
        prompt: 'Write a here document that creates file.txt with two lines: "Line 1" and "Line 2".',
        model: 'cat << EOF > file.txt\nLine 1\nLine 2\nEOF',
        feedback: 'Good! << starts heredoc, EOF marks the end.'
      },
      {
        label: 'Variables',
        type: 'fillblank',
        prompt: 'Complete variable-related statements.',
        blanks: [
          { question: '1. Create variable: NAME=_____', answer: '"value"', accept: ['"value"', 'value', '"Alice"'] },
          { question: '2. Access variable: echo $_____', answer: 'NAME', accept: ['NAME', 'VAR'] },
          { question: '3. Make variable available to child processes: _____ VAR', answer: 'export', accept: ['export'] }
        ]
      },
      {
        label: 'Conditional Logic',
        type: 'scenario',
        prompt: 'Write an if statement that checks if variable AGE is greater than or equal to 18, then echoes "Adult", else echoes "Minor".',
        model: 'if [ $AGE -ge 18 ]; then\n  echo "Adult"\nelse\n  echo "Minor"\nfi',
        feedback: 'Correct! Use -ge for greater than or equal.'
      },
      {
        label: 'Wildcards',
        type: 'match',
        prompt: 'Match wildcards with their matching behavior.',
        items: [
          { left: '*', right: 'Zero or more characters' },
          { left: '?', right: 'Exactly one character' },
          { left: '[abc]', right: 'Any of a, b, or c' },
          { left: '[!0-9]', right: 'Any non-digit' }
        ]
      },
      {
        label: 'Command Substitution',
        type: 'fillblank',
        prompt: 'Complete command substitution statements.',
        blanks: [
          { question: '1. Modern syntax for command substitution: _____', answer: '$()', accept: ['$()', '$()'] },
          { question: '2. Legacy syntax uses _____.', answer: 'backticks', accept: ['backticks', '`'] },
          { question: '3. DATE=$(_____) captures date output.', answer: 'date', accept: ['date'] }
        ]
      },
      {
        label: 'Comprehensive Script',
        type: 'scenario',
        prompt: 'Write a script that: (1) asks for user name, (2) stores in NAME variable, (3) displays current date, (4) greets user with name.',
        model: '#!/bin/bash\necho "Enter your name:"\nread NAME\necho "Date: $(date)"\necho "Hello, $NAME!"',
        feedback: 'Excellent! You combined input, variables, command substitution, and output.'
      }
    ]
});
