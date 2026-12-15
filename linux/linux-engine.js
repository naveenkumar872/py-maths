// Linux Command Simulator & Process Visualizer for Linux Internals
// Runs 100% in the browser - simulates basic Linux commands without actual shell execution
(function (global) {
  'use strict';

  // Initial Virtual File System Template
  function createInitialVFS() {
    return {
      '/': {
        type: 'dir',
        contents: ['home', 'etc', 'var', 'usr', 'bin', 'tmp']
      },
      '/home': {
        type: 'dir',
        contents: ['user', 'student']
      },
      '/home/user': {
        type: 'dir',
        contents: ['documents', 'downloads', 'notes.txt']
      },
      '/home/user/documents': {
        type: 'dir',
        contents: []
      },
      '/home/user/downloads': {
        type: 'dir',
        contents: []
      },
      '/home/user/notes.txt': {
        type: 'file',
        content: 'This is a sample text file.\nLinux Internals Course Notes.\n'
      },
      '/home/student': {
        type: 'dir',
        contents: []
      },
      '/etc': {
        type: 'dir',
        contents: ['passwd', 'hosts', 'fstab']
      },
      '/etc/passwd': {
        type: 'file',
        content: 'root:x:0:0:root:/root:/bin/bash\nuser:x:1000:1000:User:/home/user:/bin/bash\n'
      },
      '/etc/hosts': {
        type: 'file',
        content: '127.0.0.1 localhost\n127.0.1.1 linux-lab\n'
      },
      '/etc/fstab': {
        type: 'file',
        content: '# /etc/fstab: static file system information\n'
      },
      '/bin': {
        type: 'dir',
        contents: ['ls', 'cat', 'ps', 'grep', 'mkdir', 'touch']
      },
      '/var': {
        type: 'dir',
        contents: ['log', 'tmp']
      },
      '/var/log': {
        type: 'dir',
        contents: []
      },
      '/var/tmp': {
        type: 'dir',
        contents: []
      },
      '/usr': {
        type: 'dir',
        contents: ['bin', 'lib', 'share']
      },
      '/usr/bin': {
        type: 'dir',
        contents: []
      },
      '/usr/lib': {
        type: 'dir',
        contents: []
      },
      '/usr/share': {
        type: 'dir',
        contents: []
      },
      '/tmp': {
        type: 'dir',
        contents: []
      }
    };
  }

  // Mock Process Table
  const PROCESSES = [
    { pid: 1, name: 'systemd', user: 'root', cpu: 0.1, mem: 1.2, state: 'S' },
    { pid: 234, name: 'bash', user: 'user', cpu: 0.0, mem: 0.8, state: 'S' },
    { pid: 456, name: 'firefox', user: 'user', cpu: 15.3, mem: 12.4, state: 'R' },
    { pid: 789, name: 'chrome', user: 'user', cpu: 8.2, mem: 10.1, state: 'S' },
    { pid: 1024, name: 'code', user: 'user', cpu: 5.1, mem: 8.3, state: 'S' }
  ];

  class LinuxSimulator {
    constructor(preserveFS = false) {
      this.cwd = '/home/user';
      this.user = 'user';
      this.hostname = 'linux-lab';
      this.home = '/home/user';
      this.history = [];
      
      // Use persistent VFS or create new one
      if (preserveFS && global._persistentVFS) {
        this.vfs = global._persistentVFS;
      } else {
        this.vfs = createInitialVFS();
        global._persistentVFS = this.vfs;
      }
    }

    getPrompt() {
      return `${this.user}@${this.hostname}:${this.cwd}$ `;
    }

    resolvePath(path) {
      if (!path || path === '') return this.cwd;
      
      // Absolute path
      if (path.startsWith('/')) {
        return this.normalizePath(path);
      }
      
      // Home directory
      if (path === '~') return this.home;
      if (path.startsWith('~/')) {
        return this.normalizePath(this.home + '/' + path.substring(2));
      }
      
      // Current directory
      if (path === '.') return this.cwd;
      
      // Parent directory
      if (path === '..') {
        return this.getParentPath(this.cwd);
      }
      
      // Relative path
      if (path.startsWith('../')) {
        const parent = this.getParentPath(this.cwd);
        return this.normalizePath(parent + '/' + path.substring(3));
      }
      
      if (path.startsWith('./')) {
        return this.normalizePath(this.cwd + '/' + path.substring(2));
      }
      
      // Simple relative path
      return this.normalizePath(this.cwd + '/' + path);
    }

    normalizePath(path) {
      // Remove trailing slashes except for root
      if (path.length > 1 && path.endsWith('/')) {
        path = path.substring(0, path.length - 1);
      }
      
      // Handle .. and . in path
      const parts = path.split('/').filter(p => p !== '' && p !== '.');
      const result = [];
      
      for (const part of parts) {
        if (part === '..') {
          if (result.length > 0) result.pop();
        } else {
          result.push(part);
        }
      }
      
      return '/' + result.join('/');
    }

    getParentPath(path) {
      if (path === '/') return '/';
      const parts = path.split('/').filter(p => p);
      parts.pop();
      return '/' + parts.join('/');
    }

    getFileName(path) {
      if (path === '/') return '/';
      const parts = path.split('/');
      return parts[parts.length - 1];
    }

    execute(cmdLine) {
      this.history.push(cmdLine);
      const parts = cmdLine.trim().split(/\s+/);
      const cmd = parts[0];
      const args = parts.slice(1);

      try {
        switch (cmd) {
          case 'pwd': return this.pwd();
          case 'cd': return this.cd(args);
          case 'ls': return this.ls(args);
          case 'mkdir': return this.mkdir(args);
          case 'touch': return this.touch(args);
          case 'cat': return this.cat(args);
          case 'rm': return this.rm(args);
          case 'rmdir': return this.rmdir(args);
          case 'whoami': return this.whoami();
          case 'uname': return this.uname(args);
          case 'echo': return this.echo(args);
          case 'ps': return this.ps(args);
          case 'top': return this.top();
          case 'clear': return { output: '', clear: true };
          case 'help': return this.help();
          default: return { output: `bash: ${cmd}: command not found`, error: true };
        }
      } catch (e) {
        return { output: `Error: ${e.message}`, error: true };
      }
    }

    pwd() {
      return { output: this.cwd };
    }

    cd(args) {
      let targetPath;
      
      if (args.length === 0) {
        // cd with no arguments goes to home
        targetPath = this.home;
      } else {
        targetPath = this.resolvePath(args[0]);
      }

      // Check if path exists and is a directory
      if (!this.vfs[targetPath]) {
        return { output: `cd: ${args[0] || '~'}: No such file or directory`, error: true };
      }

      if (this.vfs[targetPath].type !== 'dir') {
        return { output: `cd: ${args[0]}: Not a directory`, error: true };
      }

      const oldDir = this.cwd;
      this.cwd = targetPath;
      
      return { 
        output: '', 
        updateCwd: true,
        success: true,
        message: `Changed directory from ${oldDir} to ${this.cwd}`
      };
    }

    ls(args) {
      const showAll = args.includes('-a') || args.includes('-la') || args.includes('-al');
      const longFormat = args.includes('-l') || args.includes('-la') || args.includes('-al');
      const pathArg = args.find(a => !a.startsWith('-')) || '.';
      const resolved = this.resolvePath(pathArg);

      if (!this.vfs[resolved]) {
        return { output: `ls: cannot access '${pathArg}': No such file or directory`, error: true };
      }

      const item = this.vfs[resolved];
      
      // If it's a file, just show the filename
      if (item.type === 'file') {
        return { output: this.getFileName(resolved) };
      }

      // It's a directory - list contents
      let files = [...item.contents];
      
      if (showAll) {
        files = ['.', '..', ...files];
      }

      if (files.length === 0 && !showAll) {
        return { output: '' };
      }

      if (longFormat) {
        const lines = [];
        for (const f of files) {
          if (f === '.' || f === '..') {
            const type = 'd';
            lines.push(`${type}rwxr-xr-x 1 ${this.user} ${this.user} 4096 Dec 10 12:00 ${f}`);
          } else {
            const fullPath = resolved === '/' ? '/' + f : resolved + '/' + f;
            const type = this.vfs[fullPath]?.type === 'dir' ? 'd' : '-';
            const size = this.vfs[fullPath]?.type === 'file' 
              ? (this.vfs[fullPath].content?.length || 0) 
              : 4096;
            lines.push(`${type}rwxr-xr-x 1 ${this.user} ${this.user} ${String(size).padStart(4)} Dec 10 12:00 ${f}`);
          }
        }
        return { output: lines.join('\n') };
      }

      return { output: files.join('  ') };
    }

    mkdir(args) {
      if (args.length === 0) {
        return { output: 'mkdir: missing operand', error: true };
      }

      const createParents = args.includes('-p');
      const paths = args.filter(a => !a.startsWith('-'));

      for (const pathArg of paths) {
        const fullPath = this.resolvePath(pathArg);
        
        // Check if already exists
        if (this.vfs[fullPath]) {
          return { output: `mkdir: cannot create directory '${pathArg}': File exists`, error: true };
        }

        // Get parent directory
        const parentPath = this.getParentPath(fullPath);
        
        // Check if parent exists
        if (!this.vfs[parentPath]) {
          if (createParents) {
            // Create parent directories recursively
            this.createParentDirs(fullPath);
          } else {
            return { output: `mkdir: cannot create directory '${pathArg}': No such file or directory`, error: true };
          }
        }

        if (this.vfs[parentPath].type !== 'dir') {
          return { output: `mkdir: cannot create directory '${pathArg}': Not a directory`, error: true };
        }

        // Create the directory
        const dirName = this.getFileName(fullPath);
        this.vfs[fullPath] = { type: 'dir', contents: [] };
        
        // Add to parent's contents
        if (!this.vfs[parentPath].contents.includes(dirName)) {
          this.vfs[parentPath].contents.push(dirName);
        }
      }

      return { output: '', success: true };
    }

    createParentDirs(path) {
      const parts = path.split('/').filter(p => p);
      let currentPath = '';
      
      for (const part of parts) {
        currentPath += '/' + part;
        if (!this.vfs[currentPath]) {
          this.vfs[currentPath] = { type: 'dir', contents: [] };
          const parent = this.getParentPath(currentPath);
          if (this.vfs[parent] && !this.vfs[parent].contents.includes(part)) {
            this.vfs[parent].contents.push(part);
          }
        }
      }
    }

    touch(args) {
      if (args.length === 0) {
        return { output: 'touch: missing file operand', error: true };
      }

      for (const pathArg of args) {
        const fullPath = this.resolvePath(pathArg);
        const parentPath = this.getParentPath(fullPath);
        
        // Check if parent exists
        if (!this.vfs[parentPath]) {
          return { output: `touch: cannot touch '${pathArg}': No such file or directory`, error: true };
        }

        if (this.vfs[parentPath].type !== 'dir') {
          return { output: `touch: cannot touch '${pathArg}': Not a directory`, error: true };
        }

        const fileName = this.getFileName(fullPath);

        // If file already exists, just update timestamp (we'll just leave it)
        if (this.vfs[fullPath]) {
          if (this.vfs[fullPath].type === 'dir') {
            return { output: `touch: cannot touch '${pathArg}': Is a directory`, error: true };
          }
          // File exists, timestamp would be updated (no-op in our simulation)
          continue;
        }

        // Create new empty file
        this.vfs[fullPath] = { type: 'file', content: '' };
        
        // Add to parent's contents
        if (!this.vfs[parentPath].contents.includes(fileName)) {
          this.vfs[parentPath].contents.push(fileName);
        }
      }

      return { output: '', success: true };
    }

    cat(args) {
      if (args.length === 0) {
        return { output: 'cat: missing file operand', error: true };
      }

      let output = '';
      for (const pathArg of args) {
        const fullPath = this.resolvePath(pathArg);
        
        if (!this.vfs[fullPath]) {
          return { output: `cat: ${pathArg}: No such file or directory`, error: true };
        }

        const item = this.vfs[fullPath];
        if (item.type === 'dir') {
          return { output: `cat: ${pathArg}: Is a directory`, error: true };
        }

        output += item.content || '(empty file)\n';
      }

      return { output };
    }

    rm(args) {
      if (args.length === 0) {
        return { output: 'rm: missing operand', error: true };
      }

      const recursive = args.includes('-r') || args.includes('-rf');
      const force = args.includes('-f') || args.includes('-rf');
      const paths = args.filter(a => !a.startsWith('-'));

      for (const pathArg of paths) {
        const fullPath = this.resolvePath(pathArg);
        
        if (!this.vfs[fullPath]) {
          if (!force) {
            return { output: `rm: cannot remove '${pathArg}': No such file or directory`, error: true };
          }
          continue;
        }

        const item = this.vfs[fullPath];
        
        // Can't remove a directory without -r
        if (item.type === 'dir' && !recursive) {
          return { output: `rm: cannot remove '${pathArg}': Is a directory`, error: true };
        }

        // Remove from parent's contents
        const parentPath = this.getParentPath(fullPath);
        const fileName = this.getFileName(fullPath);
        const parent = this.vfs[parentPath];
        if (parent && parent.contents) {
          parent.contents = parent.contents.filter(f => f !== fileName);
        }

        // Delete the entry
        delete this.vfs[fullPath];
        
        // If directory, recursively delete contents
        if (item.type === 'dir' && recursive) {
          this.removeDirectoryRecursive(fullPath);
        }
      }

      return { output: '', success: true };
    }

    removeDirectoryRecursive(dirPath) {
      const keysToDelete = Object.keys(this.vfs).filter(key => key.startsWith(dirPath + '/'));
      for (const key of keysToDelete) {
        delete this.vfs[key];
      }
    }

    rmdir(args) {
      if (args.length === 0) {
        return { output: 'rmdir: missing operand', error: true };
      }

      for (const pathArg of args) {
        const fullPath = this.resolvePath(pathArg);
        
        if (!this.vfs[fullPath]) {
          return { output: `rmdir: failed to remove '${pathArg}': No such file or directory`, error: true };
        }

        const item = this.vfs[fullPath];
        
        if (item.type !== 'dir') {
          return { output: `rmdir: failed to remove '${pathArg}': Not a directory`, error: true };
        }

        if (item.contents.length > 0) {
          return { output: `rmdir: failed to remove '${pathArg}': Directory not empty`, error: true };
        }

        // Remove from parent's contents
        const parentPath = this.getParentPath(fullPath);
        const fileName = this.getFileName(fullPath);
        const parent = this.vfs[parentPath];
        if (parent && parent.contents) {
          parent.contents = parent.contents.filter(f => f !== fileName);
        }

        // Delete the directory
        delete this.vfs[fullPath];
      }

      return { output: '', success: true };
    }

    ps(args) {
      const showAll = args.includes('aux') || args.includes('-aux');
      let output = 'PID   USER     CPU%  MEM%  STATE  COMMAND\n';
      PROCESSES.forEach(p => {
        output += `${String(p.pid).padEnd(6)}${p.user.padEnd(9)}${String(p.cpu).padEnd(6)}${String(p.mem).padEnd(6)}${p.state.padEnd(7)}${p.name}\n`;
      });
      return { output };
    }

    top() {
      let output = 'Tasks: 5 total, 1 running, 4 sleeping\n';
      output += 'CPU: 28.7% user, 2.1% system, 69.2% idle\n';
      output += 'Mem: 8192M total, 6144M used, 2048M free\n\n';
      output += 'PID   USER     CPU%  MEM%  COMMAND\n';
      PROCESSES.forEach(p => {
        output += `${String(p.pid).padEnd(6)}${p.user.padEnd(9)}${String(p.cpu).padEnd(6)}${String(p.mem).padEnd(6)}${p.name}\n`;
      });
      return { output };
    }

    whoami() {
      return { output: this.user };
    }

    uname(args) {
      if (args.includes('-a')) {
        return { output: 'Linux linux-lab 5.15.0-91-generic #101-Ubuntu SMP Mon Nov 20 14:08:12 UTC 2023 x86_64 x86_64 x86_64 GNU/Linux' };
      }
      if (args.includes('-r')) {
        return { output: '5.15.0-91-generic' };
      }
      if (args.includes('-s')) {
        return { output: 'Linux' };
      }
      return { output: 'Linux' };
    }

    echo(args) {
      // Handle special variables
      const text = args.join(' ');
      
      // Replace environment variables
      let output = text
        .replace(/\$HOME/g, this.home)
        .replace(/\$USER/g, this.user)
        .replace(/\$PWD/g, this.cwd)
        .replace(/\$HOSTNAME/g, this.hostname);
      
      return { output };
    }

    help() {
      return {
        output: `Available commands:
  pwd                  - Print working directory
  cd [path]            - Change directory (cd, cd /, cd .., cd dir)
  ls [-a] [-l] [path]  - List directory contents
  mkdir [-p] <dir>     - Create directory
  touch <file>         - Create empty file or update timestamp
  cat <file>           - Display file contents
  rm [-r] [-f] <path>  - Remove files or directories
  rmdir <dir>          - Remove empty directory
  whoami               - Display current user
  uname [-a] [-r]      - Show system information
  echo <text>          - Print text (supports $HOME, $USER, $PWD)
  ps [aux]             - Show process list
  top                  - Display system resource usage
  clear                - Clear screen
  help                 - Show this help message

Environment variables:
  $HOME     - Home directory (${this.home})
  $USER     - Current user (${this.user})
  $PWD      - Current directory (${this.cwd})
  $HOSTNAME - Hostname (${this.hostname})`
      };
    }
  }

  // Export for browser
  if (typeof window !== 'undefined') {
    window.LinuxSimulator = LinuxSimulator;
    
    // Global simulator instance for persistent state across commands
    let globalSim = null;
    
    // Create LinuxEngine interface for command execution
    window.LinuxEngine = {
      runLinux: function(code) {
        // Create new simulator that preserves filesystem if one exists
        const sim = new LinuxSimulator(true);
        globalSim = sim; // Store for future runs
        
        const lines = code.trim().split('\n').filter(line => line.trim() && !line.trim().startsWith('#'));
        
        if (lines.length === 0) {
          return { out: '# No commands to execute\n# Enter Linux commands above and click Run' };
        }
        
        let output = '';
        for (const line of lines) {
          const cmd = line.trim();
          if (cmd) {
            output += sim.getPrompt() + cmd + '\n';
            const result = sim.execute(cmd);
            if (result.output) {
              output += result.output + '\n';
            }
            if (result.clear) {
              output = '';
            }
          }
        }
        
        return { out: output || '(no output)' };
      },
      
      // Reset the filesystem
      resetFS: function() {
        if (typeof window !== 'undefined') {
          delete window._persistentVFS;
          globalSim = null;
        }
        return { out: 'Filesystem reset to initial state' };
      },
      
      traceLinux: function(code) {
        const sim = new LinuxSimulator();
        const lines = code.trim().split('\n').filter(line => line.trim() && !line.trim().startsWith('#'));
        
        if (lines.length === 0) {
          return { error: 'No commands to trace', steps: [] };
        }
        
        const steps = [];
        
        // Initial state
        steps.push({
          line: 0,
          vars: {
            'Working Directory': sim.cwd,
            'Current User': sim.user,
            'Hostname': sim.hostname
          },
          out: 'Initial system state'
        });
        
        // Execute each command and capture state
        lines.forEach((cmdLine, idx) => {
          const cmd = cmdLine.trim();
          if (cmd) {
            const result = sim.execute(cmd);
            steps.push({
              line: idx + 1,
              vars: {
                'Working Directory': sim.cwd,
                'Current User': sim.user,
                'Hostname': sim.hostname,
                'Last Command': cmd
              },
              out: result.output || '(command executed)',
              error: result.error
            });
          }
        });
        
        return { error: null, steps };
      },
      
      checkLinux: function(code, tests) {
        const sim = new LinuxSimulator();
        const lines = code.trim().split('\n').filter(line => line.trim() && !line.trim().startsWith('#'));
        
        const results = [];
        let allPassed = true;
        let output = '';
        
        // Execute the user's code
        for (const line of lines) {
          const cmd = line.trim();
          if (cmd) {
            const result = sim.execute(cmd);
            output += result.output + '\n';
          }
        }
        
        // Run tests
        if (tests && tests.length > 0) {
          tests.forEach(test => {
            const testResult = sim.execute(test.cmd);
            const passed = !testResult.error && testResult.output;
            results.push({
              label: test.label,
              passed: passed,
              expected: test.label,
              actual: testResult.output || testResult.error
            });
            if (!passed) allPassed = false;
          });
        } else {
          allPassed = true;
        }
        
        return { error: null, results, allPassed, out: output };
      }
    };
    
    // Keep JavaEngine for backward compatibility (will not be used)
    window.JavaEngine = {
      runJava: function(code) {
        return { error: 'JavaEngine is not available in Linux module. Use LinuxEngine instead.' };
      },
      traceJava: function(code) {
        return { error: 'JavaEngine is not available in Linux module.', steps: [] };
      },
      checkJava: function(code, tests) {
        return { error: 'JavaEngine is not available in Linux module.', results: [], allPassed: false };
      }
    };
  }

  // Export for Node.js (testing)
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { LinuxSimulator };
  }

})(typeof window !== 'undefined' ? window : global);
