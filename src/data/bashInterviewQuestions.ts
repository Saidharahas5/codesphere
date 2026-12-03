export interface BashInterviewQuestion {
  id: string;
  round: number;
  roundTitle: string;
  category: 'Technical' | 'HR / Behavioral';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  question: string;
  expectedKeypoints: string[];
  modelAnswer: string;
  codeSnippet?: string;
}

export interface BashInterviewRoundMeta {
  round: number;
  title: string;
  shortTitle: string;
  category: 'Technical' | 'HR / Behavioral';
  description: string;
}

export const BASH_INTERVIEW_ROUNDS: BashInterviewRoundMeta[] = [
  {
    round: 1,
    title: 'Round 1 — HR & Behavioral Interview',
    shortTitle: 'HR & Behavioral',
    category: 'HR / Behavioral',
    description: 'Culture fit, problem solving, system reliability, and behavioral questions for DevOps, Site Reliability Engineers, and Linux System Administrators.',
  },
  {
    round: 2,
    title: 'Round 2 — Shell Basics & Linux Architecture',
    shortTitle: 'Shell Basics',
    category: 'Technical',
    description: 'Foundations of Shell, Bash, kernel vs shell, shebang (#!/bin/bash), script execution, chmod permissions, and the $PATH variable.',
  },
  {
    round: 3,
    title: 'Round 3 — Essential Linux Commands',
    shortTitle: 'Linux Commands',
    category: 'Technical',
    description: 'Mastering pwd, ls, cd, mkdir, rmdir, touch, cp, mv, rm, cat, less, head, tail, and grep in production terminal environments.',
  },
  {
    round: 4,
    title: 'Round 4 — Variables, Parameters & Environment',
    shortTitle: 'Variables & Scope',
    category: 'Technical',
    description: 'Local vs environment variables, export, parameter expansions, special parameters ($?, $#, $@, $*, $0, $$, $1..$9).',
  },
  {
    round: 5,
    title: 'Round 5 — Input/Output Redirection & File Descriptors',
    shortTitle: 'I/O Redirection',
    category: 'Technical',
    description: 'Standard streams (stdin 0, stdout 1, stderr 2), >, >>, <, 2>, 2>&1, /dev/null, read command, echo vs printf.',
  },
  {
    round: 6,
    title: 'Round 6 — Operators, Test Conditions & Branching',
    shortTitle: 'Operators & Branching',
    category: 'Technical',
    description: 'Arithmetic expansion $(( )), test operators (-eq, -ne, ==, !=), file tests (-f, -d, -e, -r), if/elif/else, and case statements.',
  },
  {
    round: 7,
    title: 'Round 7 — Loops, Iteration & Functions',
    shortTitle: 'Loops & Functions',
    category: 'Technical',
    description: 'For, while, and until loops, glob iterations, break/continue, function declarations, local variable scoping, and return codes.',
  },
  {
    round: 8,
    title: 'Round 8 — Text Processing Power Tools (grep, sed, awk)',
    shortTitle: 'Text Processing',
    category: 'Technical',
    description: 'Stream editing with sed, pattern scanning and reporting with awk, regex filtering with grep, pipes, cut, sort, uniq, wc, tr, and xargs.',
  },
  {
    round: 9,
    title: 'Round 9 — Processes, Job Control & Linux Permissions',
    shortTitle: 'Processes & Permissions',
    category: 'Technical',
    description: 'Process lifecycles, PID, ps, top, kill signals, background jobs (&, fg, bg, jobs, nohup), and permission octals (chmod 755, chown, chgrp).',
  },
  {
    round: 10,
    title: 'Round 10 — Advanced Bash, Subshells & Script Architecture',
    shortTitle: 'Advanced Bash',
    category: 'Technical',
    description: 'Command substitution $(), process substitution <(), subshells, source vs exec, aliases, .bashrc, globbing, quotes, and HereDocs (<<EOF).',
  },
  {
    round: 11,
    title: 'Round 11 — Top 20 Fresher & Core Technical Essentials',
    shortTitle: 'Top 20 Essentials',
    category: 'Technical',
    description: 'Crucial rapid-fire technical questions frequently tested in campus placements and entry-level Linux/DevOps interviews.',
  },
  {
    round: 12,
    title: 'Round 12 — Practical Shell Scripting Coding Challenges',
    shortTitle: 'Scripting Challenges',
    category: 'Technical',
    description: '20 complete, production-tested Bash scripts solving classic numerical algorithms, file processing, and system monitoring tasks.',
  },
];

export const BASH_MOCK_INTERVIEW_QUESTIONS: BashInterviewQuestion[] = [
  // ==========================================
  // ROUND 1: HR & BEHAVIORAL
  // ==========================================
  {
    id: 'bash-hr-1',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Interview',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'Tell me about yourself.',
    expectedKeypoints: [
      'Concise elevator pitch highlighting software, DevOps, and Linux systems background',
      'Experience with command-line automation, scripting, and CI/CD pipelines',
      'Demonstrated enthusiasm for building reliable, self-healing infrastructure',
    ],
    modelAnswer:
      "Hello! I am a software engineer with a deep passion for Linux systems, automation, and DevOps. Over the course of my projects and coursework, I've specialized in building clean, resilient shell scripts and automation workflows—from provisioning local server environments and configuring Docker containers to automating CI/CD pipelines and production log parsers. I take pride in understanding what happens under the hood of an operating system, optimizing I/O performance, and diagnosing complex production issues directly in the terminal.",
  },
  {
    id: 'bash-hr-2',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Interview',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'Why should we hire you?',
    expectedKeypoints: [
      'Bridge between development and systems infrastructure',
      'Troubleshooting mindset with strong command-line debugging speed',
      'Focus on automation, idempotency, and minimizing manual operational toil',
    ],
    modelAnswer:
      "You should hire me because I combine strong programming fundamentals with practical command-line mastery and a proactive automation mindset. When repetitive tasks or infrastructure bottlenecks arise, my immediate instinct is to automate them with well-documented, fail-safe scripts with proper error handling and logging (`set -euo pipefail`). I can jump directly into production servers via SSH, quickly triage outages using native Linux utilities like `top`, `ps`, and `journalctl`, and deliver immediate reliability improvements.",
  },
  {
    id: 'bash-hr-3',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Interview',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'What are your strengths and weaknesses?',
    expectedKeypoints: [
      'Strengths: Methodical debugging, deep command-line proficiency, automation discipline',
      'Weakness: Tendency to over-automate edge cases early, counteracted with MVP discipline',
    ],
    modelAnswer:
      "My greatest strength is systematic debugging and root cause analysis. When an issue occurs, I don't guess—I verify system metrics, inspect process states, and parse logs with precision using regex, `awk`, and `sed`. My weakness was previously a tendency to spend too much time over-engineering a script for hypothetical edge cases before verifying immediate operational needs. I've addressed this by adopting strict MVP principles: I write clean, modular scripts for the current requirements first, add monitoring, and iterate only when real data justifies added complexity.",
  },
  {
    id: 'bash-hr-4',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Interview',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'Why do you want to join our company?',
    expectedKeypoints: [
      'Admiration for company engineering culture, high-scale architecture, and reliability standards',
      'Alignment of role with candidate’s passion for cloud infrastructure and automation',
    ],
    modelAnswer:
      "I want to join your team because your engineering organization operates at high scale with an enviable reputation for uptime, resilience, and engineering rigor. I love tackling problems where automation directly impacts customer experience and developer velocity. Working alongside experienced engineers here will allow me to contribute directly to mission-critical infrastructure while continuously elevating my skills in cloud architecture and distributed systems.",
  },
  {
    id: 'bash-hr-5',
    round: 1,
    roundTitle: 'Round 1 — HR & Behavioral Interview',
    category: 'HR / Behavioral',
    difficulty: 'Beginner',
    question: 'Where do you see yourself in 5 years?',
    expectedKeypoints: [
      'Growth into Senior SRE, Cloud Infrastructure Architect, or DevOps Lead',
      'Driving automation strategy, mentoring junior engineers, and architecting resilient platforms',
    ],
    modelAnswer:
      "In five years, I see myself as a Senior Systems / DevOps Engineer or Site Reliability Engineer who designs and scales cloud-native platforms. I want to be recognized as a go-to authority on infrastructure resilience, guiding architectural decisions, implementing zero-downtime deployment pipelines, and mentoring newer developers in Linux internals and systems automation.",
  },

  // ==========================================
  // ROUND 2: SHELL BASICS (Q1 - 15)
  // ==========================================
  {
    id: 'bash-basics-1',
    round: 2,
    roundTitle: 'Round 2 — Shell Basics & Linux Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is Shell?',
    expectedKeypoints: [
      'A command-line interpreter that acts as an interface between user and the operating system kernel',
      'Accepts human-readable commands from standard input (or scripts) and translates them into kernel system calls',
      'Provides programming constructs like variables, loops, conditionals, and functions',
    ],
    modelAnswer:
      "A Shell is a command-line interpreter (CLI) and environment that acts as an intermediary layer between the user (or programs) and the operating system kernel. It reads user commands, interprets them, executes the corresponding programs or system calls via the kernel, and outputs the results. Popular shells include `sh`, `bash`, `zsh`, `ksh`, and `fish`.",
  },
  {
    id: 'bash-basics-2',
    round: 2,
    roundTitle: 'Round 2 — Shell Basics & Linux Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is Bash?',
    expectedKeypoints: [
      'Stands for Bourne Again SHell, developed by Brian Fox for the GNU Project',
      'An enhanced superset of the original Unix Bourne Shell (`sh`)',
      'The default login shell on most Linux distributions for decades',
    ],
    modelAnswer:
      "Bash stands for 'Bourne Again SHell'. It was created in 1989 by Brian Fox as an open-source replacement and superset of the classic Unix Bourne Shell (`/bin/sh`). It conforms to the POSIX standard while adding features such as command history, tab completion, associative arrays, command editing, and arithmetic evaluation.",
  },
  {
    id: 'bash-basics-3',
    round: 2,
    roundTitle: 'Round 2 — Shell Basics & Linux Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is the difference between Shell and Bash?',
    expectedKeypoints: [
      'Shell is the generic concept/category (interface to the OS kernel)',
      'Bash is a specific, feature-rich implementation of a shell',
      'All Bash instances are shells, but not all shells are Bash (e.g., Dash, Zsh, Fish)',
    ],
    modelAnswer:
      "'Shell' is the broad category and abstract concept of a command interpreter (just like 'car' or 'browser'). 'Bash' is one specific, highly popular implementation of a shell (like 'Tesla' or 'Chrome'). While generic POSIX `sh` has limited syntax, Bash introduces advanced arrays, `[[ ]]` test constructs, process substitution, and brace expansion.",
  },
  {
    id: 'bash-basics-4',
    round: 2,
    roundTitle: 'Round 2 — Shell Basics & Linux Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are the different types of shells?',
    expectedKeypoints: [
      'sh (Bourne Shell): Original Unix shell',
      'bash (Bourne Again Shell): GNU standard shell',
      'zsh (Z Shell): Modern default on macOS, highly customizable',
      'csh / tcsh: C-syntax style shells',
      'ksh (Korn Shell): Bell Labs shell combining Bourne and C shell features',
      'dash: Debian Almquist Shell, lightweight POSIX shell for fast system boot',
      'fish: Friendly Interactive Shell with rich out-of-the-box syntax highlighting',
    ],
    modelAnswer:
      "Common Unix/Linux shells include:\n1. `sh` (Bourne Shell): The foundational Unix standard shell.\n2. `bash` (Bourne Again Shell): Standard Linux shell with rich programming features.\n3. `zsh` (Z Shell): Popular interactive shell, default on macOS with Oh-My-Zsh plugin ecosystem.\n4. `csh` / `tcsh` (C Shell): Uses syntax resembling C language.\n5. `ksh` (Korn Shell): Combines sh compatibility with csh features.\n6. `dash`: Lightweight, minimal POSIX shell used in Debian/Ubuntu for `/bin/sh` boots.\n7. `fish`: Modern, syntax-highlighted interactive shell.",
  },
  {
    id: 'bash-basics-5',
    round: 2,
    roundTitle: 'Round 2 — Shell Basics & Linux Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a shell script?',
    expectedKeypoints: [
      'A plain-text file containing a sequence of commands executed sequentially by a shell interpreter',
      'Includes control structures, functions, variables, and external program calls',
      'Typically has `.sh` extension and starts with a shebang line',
    ],
    modelAnswer:
      "A shell script is a plain-text file containing a sequence of commands that a shell interpreter executes in order, exactly as if they were entered manually into the terminal. Shell scripts allow developers to automate repetitive system tasks, compile code, execute backups, deploy services, and manage files without manual human intervention.",
    codeSnippet:
      "#!/bin/bash\necho \"Deployment started at: $(date)\"\nmkdir -p /var/log/myapp\necho \"Complete!\"",
  },
  {
    id: 'bash-basics-6',
    round: 2,
    roundTitle: 'Round 2 — Shell Basics & Linux Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Why is shell scripting used?',
    expectedKeypoints: [
      'Automates repetitive and error-prone administration workflows',
      'Orchestrates native OS commands, binaries, and system tools seamlessly',
      'Ideal for DevOps, CI/CD pipeline stages, cron jobs, and server provisioning',
      'No compiler required; portable across Unix/Linux environments',
    ],
    modelAnswer:
      "Shell scripting is used because it provides rapid, frictionless automation using built-in operating system tools without requiring installation of heavy runtime compilers. It is the industry standard for:\n- Automating database backups and log rotation\n- Server provisioning and configuration management\n- CI/CD build scripts (GitHub Actions, GitLab CI, Jenkins)\n- Batch file renaming and data cleansing\n- System health checks and daemon monitoring",
  },
  {
    id: 'bash-basics-7',
    round: 2,
    roundTitle: 'Round 2 — Shell Basics & Linux Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is the shebang (`#!/bin/bash`)?',
    expectedKeypoints: [
      'A two-character magic number sequence `#!` at the very first line of a script',
      'Directs the OS program loader (`execve`) to use the specified interpreter binary',
      'Alternative portable version: `#!/usr/bin/env bash`',
    ],
    modelAnswer:
      "The shebang (also called hashbang or sha-bang) is the character sequence `#!` placed at the very first line of a script file. When the kernel's `execve` system call encounters this line, it parses the path immediately following `#!` and invokes that binary as the interpreter, passing the script path as an argument.\n- Direct path: `#!/bin/bash`\n- Portable path: `#!/usr/bin/env bash` (locates `bash` in current user `$PATH`).",
    codeSnippet:
      "#!/bin/bash\n# Kernel will invoke /bin/bash to interpret this script\necho \"Hello from Bash\"",
  },
  {
    id: 'bash-basics-8',
    round: 2,
    roundTitle: 'Round 2 — Shell Basics & Linux Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do you create and execute a shell script?',
    expectedKeypoints: [
      'Create file: `touch script.sh` or edit with `nano`/`vim`',
      'Add shebang `#!/bin/bash` and commands',
      'Grant execute permission: `chmod +x script.sh`',
      'Run directly: `./script.sh` or pass to shell: `bash script.sh`',
    ],
    modelAnswer:
      "To create and execute a shell script:\n1. Create the file: `nano script.sh`\n2. Add the shebang and commands:\n   ```bash\n   #!/bin/bash\n   echo 'Hello World'\n   ```\n3. Grant execute permission: `chmod +x script.sh`\n4. Execute directly from the current directory: `./script.sh`\n(Alternatively, run without permissions by calling the interpreter: `bash script.sh`).",
  },
  {
    id: 'bash-basics-9',
    round: 2,
    roundTitle: 'Round 2 — Shell Basics & Linux Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do you give execute permission to a shell script?',
    expectedKeypoints: [
      'Use the `chmod` command (change mode)',
      'Symbolic mode: `chmod +x script.sh` or `chmod u+x script.sh`',
      'Octal numeric mode: `chmod 755 script.sh` (read, write, execute for user; read, execute for others)',
    ],
    modelAnswer:
      "You grant execute permission using the `chmod` command:\n- `chmod +x script.sh`: Grants execution right to owner, group, and others.\n- `chmod u+x script.sh`: Grants execution right strictly to the file owner.\n- `chmod 755 script.sh`: Octal permission setting `rwxr-xr-x`.",
  },
  {
    id: 'bash-basics-10',
    round: 2,
    roundTitle: 'Round 2 — Shell Basics & Linux Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is the difference between Bash and Command Prompt?',
    expectedKeypoints: [
      'Bash is native to Linux/Unix systems; Command Prompt (cmd.exe) is legacy Windows',
      'Bash supports rich POSIX utilities, pipelines, sed/awk, and advanced globbing',
      'Command Prompt uses DOS-style syntax (`dir`, `copy`) with limited scripting capabilities',
      'Bash is case-sensitive; cmd.exe is case-insensitive',
    ],
    modelAnswer:
      "Key differences:\n1. Operating System: Bash is native to Unix/Linux/macOS; CMD is legacy Windows CLI.\n2. Case Sensitivity: Bash commands and paths are strictly case-sensitive; CMD is case-insensitive.\n3. Scripting Power: Bash provides rich pipes, stream editors, arrays, and functions; CMD has rudimentary batch `.bat` commands (now largely superseded on Windows by PowerShell).\n4. Path Separator: Bash uses forward slash `/`; CMD uses backslash `\\`.",
  },
  {
    id: 'bash-basics-11',
    round: 2,
    roundTitle: 'Round 2 — Shell Basics & Linux Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is Linux?',
    expectedKeypoints: [
      'An open-source, monolithic Unix-like operating system kernel created by Linus Torvalds in 1991',
      'Combined with GNU utilities to form complete distributions (Ubuntu, RHEL, Debian, Alpine)',
      'Powers the majority of cloud servers, containers, supercomputers, and Android devices',
    ],
    modelAnswer:
      "Linux is an open-source, Unix-like operating system kernel created by Linus Torvalds in 1991. In common usage, 'Linux' refers to complete operating systems (distributions or distros) created by packaging the Linux kernel with GNU userland utilities, system libraries, package managers (apt, yum, pacman), and desktop environments. Linux is renowned for stability, security, and multi-user performance.",
  },
  {
    id: 'bash-basics-12',
    round: 2,
    roundTitle: 'Round 2 — Shell Basics & Linux Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is the difference between Linux and Unix?',
    expectedKeypoints: [
      'Unix was developed by AT&T Bell Labs in the early 1970s; proprietary commercial OS',
      'Linux is an independent, open-source kernel clone created from scratch in 1991',
      'Unix distributions: Solaris, AIX, HP-UX, macOS (certified Unix)',
      'Linux distributions: Ubuntu, Red Hat Enterprise Linux, Debian, Arch',
    ],
    modelAnswer:
      "Unix was developed in 1969–1970 at AT&T Bell Labs (by Ken Thompson, Dennis Ritchie) as a proprietary operating system. Linux was created in 1991 by Linus Torvalds as a free, open-source kernel that behaves like Unix (Unix-like) without using proprietary AT&T source code. While official Unix systems (like macOS, Solaris, AIX) require expensive Single UNIX Specification certification, Linux is freely redistributable under the GNU GPL.",
  },
  {
    id: 'bash-basics-13',
    round: 2,
    roundTitle: 'Round 2 — Shell Basics & Linux Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is the current working directory?',
    expectedKeypoints: [
      'The directory in the filesystem hierarchy where the current process is currently located',
      'All relative paths are resolved relative to this directory',
      'Stored in the `$PWD` environment variable and inspected via the `pwd` command',
    ],
    modelAnswer:
      "The current working directory (CWD) is the specific directory folder in the filesystem tree where the shell session or active process is currently situated. Any relative file paths passed to commands (like `./data.txt` or `src/index.js`) are resolved starting from the CWD. It is stored in the environment variable `$PWD`.",
  },
  {
    id: 'bash-basics-14',
    round: 2,
    roundTitle: 'Round 2 — Shell Basics & Linux Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is the `$PATH` variable?',
    expectedKeypoints: [
      'A colon-separated environment variable listing directories searched by the shell for executable binaries',
      'Prevents users from having to type full absolute paths for every command',
      'Order matters: first matching binary found in left-to-right directory traversal is executed',
    ],
    modelAnswer:
      "`$PATH` is a crucial environment variable containing a colon-delimited (`:`) list of directory paths. When you type a command (like `python` or `git`) without a full path, the shell searches each directory listed in `$PATH` from left to right until it finds an executable matching that name.\nExample:\n`PATH=/usr/local/bin:/usr/bin:/bin`\nTo add a custom directory:\n`export PATH=\"$HOME/bin:$PATH\"`",
  },
  {
    id: 'bash-basics-15',
    round: 2,
    roundTitle: 'Round 2 — Shell Basics & Linux Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do you display the current directory?',
    expectedKeypoints: [
      'Using the `pwd` command (Print Working Directory)',
      'Checking the `$PWD` environment variable via `echo "$PWD"`',
    ],
    modelAnswer:
      "You can display the current directory using either:\n1. The `pwd` (print working directory) command: `pwd`\n2. Inspecting the `$PWD` shell variable: `echo \"$PWD\"`\nOptions for `pwd` include `-L` (logical, resolves symlinks) and `-P` (physical, prints physical canonical filesystem path).",
  },

  // ==========================================
  // ROUND 3: BASIC LINUX COMMANDS (Q16 - 30)
  // ==========================================
  {
    id: 'bash-cmds-16',
    round: 3,
    roundTitle: 'Round 3 — Essential Linux Commands',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What does `pwd` do?',
    expectedKeypoints: [
      'Stands for "Print Working Directory"',
      'Prints the full absolute path of the current directory from the root `/`',
    ],
    modelAnswer:
      "`pwd` stands for 'Print Working Directory'. It prints the full absolute path of the directory you are currently in, starting from the root directory (`/`).",
    codeSnippet: "$ pwd\n/home/ubuntu/project",
  },
  {
    id: 'bash-cmds-17',
    round: 3,
    roundTitle: 'Round 3 — Essential Linux Commands',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What does `ls` do?',
    expectedKeypoints: [
      'Lists directory contents (files and subdirectories)',
      'Displays names in alphabetical order by default with color coding',
    ],
    modelAnswer:
      "`ls` lists the contents of the current or specified directory. By default, it displays visible files and subdirectories without metadata.",
    codeSnippet: "$ ls\napp.py  config.json  README.md  tests",
  },
  {
    id: 'bash-cmds-18',
    round: 3,
    roundTitle: 'Round 3 — Essential Linux Commands',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Difference between `ls`, `ls -l`, and `ls -a`.',
    expectedKeypoints: [
      '`ls`: Simple list of non-hidden files',
      '`ls -l`: Long format showing permissions, owner, group, file size, timestamp, and filename',
      '`ls -a`: Shows all files including hidden files starting with a dot (`.` and `..`)',
      '`ls -la`: Combines both long format and hidden files',
    ],
    modelAnswer:
      "- `ls`: Lists only visible files in brief multi-column format.\n- `ls -l`: Long listing format showing file mode/permissions (`-rwxr-xr-x`), number of hard links, owner, group, size in bytes, last modified date/time, and file name.\n- `ls -a`: Lists all files including hidden dotfiles (`.bashrc`, `.git`, `.env`) and special directory entries `.` (current) and `..` (parent).\n- `ls -la` (or `ls -lah`): Combines long format, hidden files, and human-readable file sizes (K, M, G).",
  },
  {
    id: 'bash-cmds-19',
    round: 3,
    roundTitle: 'Round 3 — Essential Linux Commands',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What does `cd` do?',
    expectedKeypoints: [
      'Stands for "Change Directory"',
      '`cd ..` moves to parent directory',
      '`cd ~` or just `cd` moves to user home directory',
      '`cd -` switches back to previous working directory',
    ],
    modelAnswer:
      "`cd` stands for 'Change Directory'. It changes the shell's current working directory:\n- `cd /var/log`: Navigates to absolute path\n- `cd ..`: Moves up one level to parent directory\n- `cd ~` or `cd`: Moves to the current user's home directory (`$HOME`)\n- `cd -`: Jumps back to the previous directory (`$OLDPWD`).",
  },
  {
    id: 'bash-cmds-20',
    round: 3,
    roundTitle: 'Round 3 — Essential Linux Commands',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What does `mkdir` do?',
    expectedKeypoints: [
      'Creates one or more new directories',
      '`-p` flag creates nested parent directories without throwing errors if they already exist',
    ],
    modelAnswer:
      "`mkdir` stands for 'make directory'. It creates new folders in the filesystem. The `-p` (parents) flag creates intermediate directories recursively if they don't already exist and suppresses error messages if the target directory already exists.",
    codeSnippet: "mkdir -p src/components/ui",
  },
  {
    id: 'bash-cmds-21',
    round: 3,
    roundTitle: 'Round 3 — Essential Linux Commands',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What does `rmdir` do?',
    expectedKeypoints: [
      'Removes empty directories only',
      'Fails with error `Directory not empty` if files or subdirectories are inside',
      'For non-empty directories, `rm -r` must be used instead',
    ],
    modelAnswer:
      "`rmdir` removes empty directories. If the directory contains any files or subdirectories, `rmdir` refuses to delete it and returns an error. This serves as a safety guard to prevent accidental data loss. To recursively delete non-empty directories, use `rm -r directory_name`.",
  },
  {
    id: 'bash-cmds-22',
    round: 3,
    roundTitle: 'Round 3 — Essential Linux Commands',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What does `touch` do?',
    expectedKeypoints: [
      'Creates a new empty file if it does not already exist',
      'Updates access and modification timestamps if the file already exists without modifying contents',
    ],
    modelAnswer:
      "`touch` has two purposes:\n1. If the specified file does not exist, it creates a new 0-byte empty file.\n2. If the file already exists, it updates its access and modification timestamps to the current system time without altering the file's content.",
    codeSnippet: "touch notes.txt\ntouch -d \"2 hours ago\" existing.log",
  },
  {
    id: 'bash-cmds-23',
    round: 3,
    roundTitle: 'Round 3 — Essential Linux Commands',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What does `cp` do?',
    expectedKeypoints: [
      'Copies files and directories from source to destination',
      '`-r` or `-R` copies directories recursively',
      '`-i` asks before overwriting',
      '`-p` preserves timestamps, mode, and ownership attributes',
    ],
    modelAnswer:
      "`cp` copies files or directories:\n- `cp source.txt backup.txt`: Copies a single file.\n- `cp -r src/ dist/`: Recursively copies an entire directory structure.\n- `cp -p source.txt backup.txt`: Preserves original file attributes (timestamps, mode).\n- `cp -i source.txt dest.txt`: Interactive confirmation prompt before overwriting.",
  },
  {
    id: 'bash-cmds-24',
    round: 3,
    roundTitle: 'Round 3 — Essential Linux Commands',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What does `mv` do?',
    expectedKeypoints: [
      'Moves or renames files and directories',
      'If destination is a directory, moves the file inside; if destination is a new name, renames the file',
      'Atomic operation on the same filesystem (updates inode entry without moving data blocks)',
    ],
    modelAnswer:
      "`mv` (move) is used to move files/directories from one location to another or to rename them. Unlike `cp`, it does not require a `-r` flag to move directories. On the same filesystem, `mv` is instantaneous because it simply updates the directory pointer to the file's existing inode.",
    codeSnippet: "# Renaming\nmv old_name.txt new_name.txt\n# Moving into a directory\nmv report.pdf /var/www/reports/",
  },
  {
    id: 'bash-cmds-25',
    round: 3,
    roundTitle: 'Round 3 — Essential Linux Commands',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What does `rm` do?',
    expectedKeypoints: [
      'Removes (deletes) files or directories permanently',
      '`-r` or `-R`: Recursive deletion of directories',
      '`-f`: Force deletion without confirmation or warnings for non-existent files',
      'Warning: Files deleted with `rm` do not go to a recycle bin',
    ],
    modelAnswer:
      "`rm` removes (deletes) files from the filesystem permanently.\n- `rm file.txt`: Deletes a file.\n- `rm -r my_folder/`: Recursively deletes a directory and all nested contents.\n- `rm -rf my_folder/`: Forcefully and recursively deletes everything without interactive prompts.\nCaution: Unix does not have a default trash bin for `rm`; deleted files cannot be easily recovered.",
  },
  {
    id: 'bash-cmds-26',
    round: 3,
    roundTitle: 'Round 3 — Essential Linux Commands',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What does `cat` do?',
    expectedKeypoints: [
      'Stands for "concatenate"',
      'Displays entire file content to standard output',
      'Can concatenate multiple files together: `cat file1 file2 > combined`',
      '`-n` flag numbers all output lines',
    ],
    modelAnswer:
      "`cat` (concatenate) reads files sequentially and writes them to standard output:\n- Viewing: `cat /etc/os-release`\n- Concatenating: `cat part1.txt part2.txt > full.txt`\n- Line numbers: `cat -n script.sh`\nFor large files, `less` or `more` is preferred to avoid overflowing the terminal buffer.",
  },
  {
    id: 'bash-cmds-27',
    round: 3,
    roundTitle: 'Round 3 — Essential Linux Commands',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What does `less` do?',
    expectedKeypoints: [
      'A terminal pager program for viewing file contents one screen at a time',
      'Allows forward and backward scrolling without loading the entire file into memory',
      'Search with `/pattern` (forward) and `?pattern` (backward); quit with `q`',
    ],
    modelAnswer:
      "`less` is a terminal pager utility that allows backward and forward navigation through large text files. Unlike `cat`, `less` does not read the entire file into memory before starting, making it blazing fast on multi-gigabyte log files.\nNavigation keys:\n- `Space` / `b`: Page down / Page up\n- `/word` and `n`: Search forward for `word` and go to next match\n- `G` and `g`: Jump to end / beginning of file\n- `q`: Quit",
  },
  {
    id: 'bash-cmds-28',
    round: 3,
    roundTitle: 'Round 3 — Essential Linux Commands',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What does `head` do?',
    expectedKeypoints: [
      'Prints the first 10 lines of a file by default',
      '`-n N` prints the first N lines',
    ],
    modelAnswer:
      "`head` outputs the beginning portion of files. By default, it prints the first 10 lines of standard input or file.\nExamples:\n- `head filename.txt` (first 10 lines)\n- `head -n 25 filename.txt` (first 25 lines)\n- `head -c 100 filename.txt` (first 100 bytes)",
  },
  {
    id: 'bash-cmds-29',
    round: 3,
    roundTitle: 'Round 3 — Essential Linux Commands',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What does `tail` do?',
    expectedKeypoints: [
      'Prints the last 10 lines of a file by default',
      '`-n N` prints the last N lines',
      '`-f` (follow) monitors file growth in real time (crucial for live log analysis)',
    ],
    modelAnswer:
      "`tail` outputs the final lines of a file. By default, it prints the last 10 lines.\nKey options:\n- `tail -n 50 /var/log/syslog`: Prints the last 50 lines.\n- `tail -f /var/log/nginx/access.log`: Follow mode; continuously monitors and prints newly appended lines in real time (press Ctrl+C to exit).",
  },
  {
    id: 'bash-cmds-30',
    round: 3,
    roundTitle: 'Round 3 — Essential Linux Commands',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What does `grep` do?',
    expectedKeypoints: [
      'Stands for "Global Regular Expression Print"',
      'Searches for patterns (regular expressions) inside files or piped standard input and prints matching lines',
      'Common flags: `-i` (case-insensitive), `-r` (recursive), `-v` (invert match), `-n` (line numbers), `-c` (count)',
    ],
    modelAnswer:
      "`grep` (Global Regular Expression Print) searches text files or input streams for lines matching a specified string or regular expression and prints matching lines to stdout.\nEssential flags:\n- `grep -i \"error\" app.log`: Case-insensitive search.\n- `grep -rn \"TODO\" src/`: Recursively search all files in `src/` showing line numbers.\n- `grep -v \"DEBUG\" app.log`: Invert match (print lines NOT containing 'DEBUG').\n- `grep -c \"404\" access.log`: Count matching lines.",
  },

  // ==========================================
  // ROUND 4: VARIABLES (Q31 - 45)
  // ==========================================
  {
    id: 'bash-vars-31',
    round: 4,
    roundTitle: 'Round 4 — Variables, Parameters & Environment',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a variable in Bash?',
    expectedKeypoints: [
      'A named container in memory storing a string or numeric value',
      'Typeless by default: Bash treats all variables as character strings unless evaluated in arithmetic context',
      'Case-sensitive; variable names conventionally alphanumeric with underscores',
    ],
    modelAnswer:
      "A variable in Bash is a named memory location used to store data that scripts can reference and manipulate. In Bash, variables are essentially untyped strings by default—though Bash can treat values as integers when evaluated within arithmetic expansions (`$(( ))`). Variable names are case-sensitive and by convention, environment variables are UPPERCASE while internal script variables are lowercase.",
  },
  {
    id: 'bash-vars-32',
    round: 4,
    roundTitle: 'Round 4 — Variables, Parameters & Environment',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do you declare a variable?',
    expectedKeypoints: [
      'Assign with `=` without ANY spaces around the equal sign: `name=value`',
      'If spaces are included (`name = value`), Bash attempts to execute `name` as a command with arguments',
    ],
    modelAnswer:
      "You declare a variable by writing its name immediately followed by `=` and the value, with **NO spaces** on either side of the `=` sign:\n```bash\nNAME=\"Alice\"\nCOUNT=42\n```\nIf you write `NAME = \"Alice\"`, Bash will attempt to execute a command named `NAME` passing `=` and `\"Alice\"` as arguments, resulting in a `command not found` error.",
  },
  {
    id: 'bash-vars-33',
    round: 4,
    roundTitle: 'Round 4 — Variables, Parameters & Environment',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do you access a variable?',
    expectedKeypoints: [
      'Prefix the variable name with `$` or `${name}`',
      'Always quote variable expansions `\"$name\"` to prevent accidental word splitting and glob expansion',
    ],
    modelAnswer:
      "You access the value stored in a variable by prefixing the variable name with the `$` dollar sign, or by wrapping it in curly braces `${var}`.\n```bash\ngreet=\"Hello\"\necho \"$greet, World!\"\n```\nIt is a best practice to quote variables (`\"$var\"`) to prevent word splitting and pathname expansion when variables contain spaces.",
  },
  {
    id: 'bash-vars-34',
    round: 4,
    roundTitle: 'Round 4 — Variables, Parameters & Environment',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is the difference between `$var` and `${var}`?',
    expectedKeypoints: [
      '`$var` is shorthand for simple expansions',
      '`${var}` disambiguates variable names from adjacent characters (e.g., `${var}_suffix`)',
      '`${var}` enables parameter expansions (defaults `${var:-default}`, substring `${var:0:3}`, length `${#var}`)',
    ],
    modelAnswer:
      "`$var` and `${var}` return the same value in simple cases, but `${var}` is required for:\n1. Disambiguation: `echo \"${prefix}_test\"` (without braces, `$prefix_test` looks for a variable named `prefix_test`).\n2. Parameter expansion operators:\n   - Default fallback: `${PORT:-8080}`\n   - String length: `${#var}`\n   - Substring extraction: `${var:0:4}`\n   - Search and replace: `${var//foo/bar}`",
  },
  {
    id: 'bash-vars-35',
    round: 4,
    roundTitle: 'Round 4 — Variables, Parameters & Environment',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are environment variables?',
    expectedKeypoints: [
      'Variables available system-wide to the current shell and inherited by child processes and subprocesses',
      'Created or promoted using the `export` keyword',
      'Standard examples: `PATH`, `USER`, `HOME`, `SHELL`, `LANG`',
    ],
    modelAnswer:
      "Environment variables are global variables maintained by the operating system that are inherited by all child processes, subshells, and commands spawned by that shell. They configure system behavior, system paths, localization, and user credentials across multiple running applications.",
  },
  {
    id: 'bash-vars-36',
    round: 4,
    roundTitle: 'Round 4 — Variables, Parameters & Environment',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is the difference between local and environment variables?',
    expectedKeypoints: [
      'Local variables exist only within the current shell session (or function) and are NOT inherited by child processes',
      'Environment variables are exported and automatically passed to child processes spawned by that shell',
    ],
    modelAnswer:
      "- **Shell / Local Variable**: Defined as `my_var=\"123\"`. Available only in the current shell process. Any command or script executed from this shell will NOT see `my_var`.\n- **Environment Variable**: Defined with `export my_var=\"123\"`. Placed in the process environment table; all child processes spawned by the shell inherit a copy of this variable.",
  },
  {
    id: 'bash-vars-37',
    round: 4,
    roundTitle: 'Round 4 — Variables, Parameters & Environment',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What does `export` do?',
    expectedKeypoints: [
      'Marks a shell variable to be exported to the environment of subsequently executed child commands',
      'Without export, child scripts or binaries cannot read the parent shell variable',
    ],
    modelAnswer:
      "The `export` built-in command marks a shell variable so that it is included in the environment table passed to any child processes or subshells executed by the current shell.\n```bash\nAPI_KEY=\"secret123\"\nexport API_KEY\n# Or in one line:\nexport API_KEY=\"secret123\"\n```",
  },
  {
    id: 'bash-vars-38',
    round: 4,
    roundTitle: 'Round 4 — Variables, Parameters & Environment',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are `$HOME`, `$USER`, `$PATH`, and `$PWD`?',
    expectedKeypoints: [
      '`$HOME`: Path to current user home directory (e.g. `/home/ubuntu`)',
      '`$USER`: Logged-in username',
      '`$PATH`: Colon-separated executable search path',
      '`$PWD`: Current working directory',
    ],
    modelAnswer:
      "Standard predefined environment variables:\n- `$HOME`: The absolute path to the current user's home directory (`/home/username` or `/root`).\n- `$USER`: The username of the currently logged-in account.\n- `$PATH`: Colon-separated list of directories searched when running commands.\n- `$PWD`: The current working directory.",
  },
  {
    id: 'bash-vars-39',
    round: 4,
    roundTitle: 'Round 4 — Variables, Parameters & Environment',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is `$?`?',
    expectedKeypoints: [
      'Stores the exit status (return code) of the most recently executed foreground command or pipeline',
      '`0` indicates success',
      'Non-zero (1 to 255) indicates failure or an error code',
    ],
    modelAnswer:
      "`$?` holds the exit status (return code) of the most recently executed foreground command or pipeline.\n- `0`: Success / OK.\n- `1-255`: Error or abnormal termination (e.g. 1 for general error, 127 for command not found, 130 for script terminated by Ctrl+C).",
    codeSnippet: "grep \"root\" /etc/passwd\nif [ $? -eq 0 ]; then\n  echo \"Found root entry!\"\nfi",
  },
  {
    id: 'bash-vars-40',
    round: 4,
    roundTitle: 'Round 4 — Variables, Parameters & Environment',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is `$#`?',
    expectedKeypoints: [
      'The number of positional parameters (command-line arguments) passed to the script or function',
      'Excludes `$0` (the script name itself)',
    ],
    modelAnswer:
      "`$#` expands to the total count of positional arguments passed to the script or function. If a script is called as `./deploy.sh staging us-east-1`, `$#` equals `2`.",
    codeSnippet: "if [ \"$#\" -lt 2 ]; then\n  echo \"Usage: $0 <environment> <region>\"\n  exit 1\nfi",
  },
  {
    id: 'bash-vars-41',
    round: 4,
    roundTitle: 'Round 4 — Variables, Parameters & Environment',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is `$@`?',
    expectedKeypoints: [
      'Expands to all positional parameters passed to the script/function',
      'When quoted `\"$@\"`, expands to each parameter as a separate quoted word (`\"$1\" \"$2\" ...`) preserving internal whitespace',
    ],
    modelAnswer:
      "`$@` expands to all positional arguments passed to the script or function. When enclosed in double quotes (`\"$@\"`), it preserves arguments with embedded spaces as distinct, individual quoted strings (`\"$1\" \"$2\" \"$3\"`). This makes `\"$@\"` the standard, safest idiom for iterating over arguments.",
  },
  {
    id: 'bash-vars-42',
    round: 4,
    roundTitle: 'Round 4 — Variables, Parameters & Environment',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is `$*`?',
    expectedKeypoints: [
      'Expands to all positional parameters',
      'When quoted `\"$*\"`, concatenates all parameters into a single string separated by the first character of `$IFS` (space by default)',
    ],
    modelAnswer:
      "`$*` expands to all positional arguments. When enclosed in double quotes (`\"$*\"`), it merges all arguments into a single combined string separated by the first character of `$IFS` (typically space): `\"$1 $2 $3\"`. In contrast, `\"$@\"` preserves them as separate tokens.",
  },
  {
    id: 'bash-vars-43',
    round: 4,
    roundTitle: 'Round 4 — Variables, Parameters & Environment',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is `$0`?',
    expectedKeypoints: [
      'The name or file path used to invoke the script or shell itself',
      'In an interactive shell, expands to `-bash` or `bash`',
    ],
    modelAnswer:
      "`$0` holds the name of the script or the command used to invoke the current shell session. It is commonly used in error messages and help menus: `echo \"Usage: $0 <input_file>\"`.",
  },
  {
    id: 'bash-vars-44',
    round: 4,
    roundTitle: 'Round 4 — Variables, Parameters & Environment',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is `$1`, `$2`, etc.?',
    expectedKeypoints: [
      'Positional parameters representing command-line arguments',
      '`$1` is the first argument, `$2` is the second argument',
      'For arguments beyond 9, curly braces are required: `${10}`, `${11}`',
    ],
    modelAnswer:
      "`$1`, `$2`, `$3`... are positional parameters containing the arguments passed to a script or function from left to right. Note that for arguments 10 and above, you must enclose the number in curly braces (e.g. `${10}`) because `$10` is interpreted as `$1` followed by literal `0`.",
  },
  {
    id: 'bash-vars-45',
    round: 4,
    roundTitle: 'Round 4 — Variables, Parameters & Environment',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is `$$`?',
    expectedKeypoints: [
      'The Process ID (PID) of the currently running shell or script process',
      'Commonly used to create uniquely named temporary files: `/tmp/tempfile_$$`',
    ],
    modelAnswer:
      "`$$` expands to the Process ID (PID) of the current shell or script process. It is frequently used to generate unique temporary file names that will not conflict with concurrent runs: `TEMP_FILE=\"/tmp/backup_$$.tmp\"`.",
  },

  // ==========================================
  // ROUND 5: INPUT & OUTPUT (Q46 - 57)
  // ==========================================
  {
    id: 'bash-io-46',
    round: 5,
    roundTitle: 'Round 5 — Input/Output Redirection & File Descriptors',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do you take user input in Bash?',
    expectedKeypoints: [
      'Using the built-in `read` command',
      'Optionally display prompt with `-p`: `read -p "Enter name: " name`',
      'Silent/password input with `-s`: `read -sp "Password: " password`',
    ],
    modelAnswer:
      "You take user input using the `read` command:\n```bash\necho \"Please enter your name:\"\nread user_name\necho \"Hello, $user_name\"\n```\nOr more concisely with the `-p` prompt flag:\n```bash\nread -p \"Enter your name: \" user_name\n```",
  },
  {
    id: 'bash-io-47',
    round: 5,
    roundTitle: 'Round 5 — Input/Output Redirection & File Descriptors',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What does the `read` command do?',
    expectedKeypoints: [
      'Reads a line from standard input (or file descriptor) and splits it into fields stored in variables',
      'Key flags: `-p` (prompt), `-s` (silent mode for passwords), `-t` (timeout in seconds), `-r` (raw, do not interpret backslash escapes), `-a` (read into array)',
    ],
    modelAnswer:
      "The `read` built-in reads a single line from standard input, splits it into words according to `$IFS`, and assigns them to the specified variable names.\nKey flags:\n- `-r`: Prevents backslashes from acting as escape characters (recommended default).\n- `-p \"prompt\"`: Displays prompt text before waiting for input.\n- `-s`: Suppresses terminal echo (for secure password entry).\n- `-t 10`: Times out after 10 seconds if no input is provided.\n- `-a my_array`: Reads words into an array.",
  },
  {
    id: 'bash-io-48',
    round: 5,
    roundTitle: 'Round 5 — Input/Output Redirection & File Descriptors',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do you print output in Bash?',
    expectedKeypoints: [
      'Using `echo` or `printf`',
      '`echo` is convenient for simple output',
      '`printf` provides formatted, reliable C-style output',
    ],
    modelAnswer:
      "You print output using either `echo` or `printf`:\n```bash\necho \"System initialized successfully\"\nprintf \"User: %s | Port: %d\\n\" \"admin\" 8080\n```",
  },
  {
    id: 'bash-io-49',
    round: 5,
    roundTitle: 'Round 5 — Input/Output Redirection & File Descriptors',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between `echo` and `printf`.',
    expectedKeypoints: [
      '`echo` automatically appends a trailing newline; implementation varies across UNIX systems (-e, -n flags inconsistent)',
      '`printf` requires explicit `\\n` for newlines; POSIX standard, consistent formatting with format specifiers (%s, %d, %f)',
    ],
    modelAnswer:
      "Differences:\n1. Trailing Newline: `echo` appends a newline by default; `printf` only prints a newline when you explicitly write `\\n`.\n2. Portability: `echo` options like `-e` (enable escape characters) or `-n` (omit newline) behave differently across BSD, macOS, and Linux. `printf` behavior is strictly standardized by POSIX.\n3. Formatting: `printf` supports format specifiers (`%s`, `%10d`, `%.2f`), padding, and alignment just like C.",
  },
  {
    id: 'bash-io-50',
    round: 5,
    roundTitle: 'Round 5 — Input/Output Redirection & File Descriptors',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is input redirection?',
    expectedKeypoints: [
      'Directing data from a file into a command standard input (stdin / fd 0) using `<`',
      'Replaces interactive keyboard input with file contents',
    ],
    modelAnswer:
      "Input redirection redirects a command's standard input (file descriptor 0) so that it reads its input from a file rather than from the keyboard/terminal. It is performed using the `<` symbol.\nExample:\n`wc -l < servers.txt` (counts lines in `servers.txt`).",
  },
  {
    id: 'bash-io-51',
    round: 5,
    roundTitle: 'Round 5 — Input/Output Redirection & File Descriptors',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is output redirection?',
    expectedKeypoints: [
      'Directing data produced by a command (stdout / fd 1) to a file or stream instead of displaying on screen',
      'Uses `>` to overwrite or `>>` to append',
    ],
    modelAnswer:
      "Output redirection sends a program's standard output (file descriptor 1) to a file or another stream instead of printing it to the terminal screen. This is used to save program output, generate reports, and write logs.",
  },
  {
    id: 'bash-io-52',
    round: 5,
    roundTitle: 'Round 5 — Input/Output Redirection & File Descriptors',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What does `>` do?',
    expectedKeypoints: [
      'Redirects standard output (stdout) to a file, overwriting the file if it already exists or creating it if it does not',
    ],
    modelAnswer:
      "`>` redirects stdout (file descriptor 1) to the specified file, **truncating and overwriting** any existing file content. If the file does not exist, it creates it.",
    codeSnippet: "date > last_run.txt\n# Overwrites last_run.txt with current timestamp",
  },
  {
    id: 'bash-io-53',
    round: 5,
    roundTitle: 'Round 5 — Input/Output Redirection & File Descriptors',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What does `>>` do?',
    expectedKeypoints: [
      'Redirects standard output (stdout) to a file in append mode',
      'Preserves existing file contents and appends new output to the end',
    ],
    modelAnswer:
      "`>>` redirects stdout to a file in **append mode**. If the target file already exists, new output is added to the end without erasing earlier data.",
    codeSnippet: "echo \"$(date) - Job completed\" >> /var/log/app.log",
  },
  {
    id: 'bash-io-54',
    round: 5,
    roundTitle: 'Round 5 — Input/Output Redirection & File Descriptors',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What does `<` do?',
    expectedKeypoints: [
      'Redirects standard input (stdin) from a file into a command',
    ],
    modelAnswer:
      "`<` redirects standard input (file descriptor 0) from the specified file into the command.",
    codeSnippet: "sort < names.txt > sorted_names.txt",
  },
  {
    id: 'bash-io-55',
    round: 5,
    roundTitle: 'Round 5 — Input/Output Redirection & File Descriptors',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What does `2>` do?',
    expectedKeypoints: [
      'Redirects standard error (stderr, file descriptor 2) to a file',
      'Separates error messages from normal standard output (stdout, fd 1)',
    ],
    modelAnswer:
      "`2>` redirects standard error (file descriptor 2) to a file. In Linux, standard input is fd 0, standard output is fd 1, and standard error is fd 2. Using `2>` lets you capture error output separately from regular command output.",
    codeSnippet: "find / -name \"nginx.conf\" 2> errors.log",
  },
  {
    id: 'bash-io-56',
    round: 5,
    roundTitle: 'Round 5 — Input/Output Redirection & File Descriptors',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is `2>&1`?',
    expectedKeypoints: [
      'Redirects file descriptor 2 (stderr) to file descriptor 1 (stdout)',
      'Merges error messages into the standard output stream so both go to the same file or pipe',
      'Modern Bash shorthand: `&> file.log`',
    ],
    modelAnswer:
      "`2>&1` redirects standard error (file descriptor 2) to wherever standard output (file descriptor 1) is currently directed. This combines both normal output and error output into the same destination file or pipe.\n```bash\n./deploy.sh > deploy.log 2>&1\n```\nIn modern Bash, this can also be written with the shorthand `&>`:\n```bash\n./deploy.sh &> deploy.log\n```",
  },
  {
    id: 'bash-io-57',
    round: 5,
    roundTitle: 'Round 5 — Input/Output Redirection & File Descriptors',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is `/dev/null`?',
    expectedKeypoints: [
      'A special virtual device file ("bit bucket" or black hole) that discards all data written to it',
      'Reading from `/dev/null` returns EOF (End of File) immediately',
      'Commonly used to silence unwanted command output or error messages',
    ],
    modelAnswer:
      "`/dev/null` is a special pseudo-device file known as the 'null device' or black hole. Any data written to `/dev/null` is immediately discarded by the kernel, and reading from it yields an immediate End-Of-File (EOF). It is commonly used to silence command output and errors completely: `command > /dev/null 2>&1`.",
  },

  // ==========================================
  // ROUND 6: OPERATORS, CONDITIONS & BRANCHING (Q58 - 75)
  // ==========================================
  {
    id: 'bash-ops-58',
    round: 6,
    roundTitle: 'Round 6 — Operators, Test Conditions & Branching',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are arithmetic operators in Bash?',
    expectedKeypoints: [
      'Addition `+`, subtraction `-`, multiplication `*`, division `/`, modulo `%`, exponentiation `**`',
      'Increment `++`, decrement `--`',
      'Evaluated inside `$(( ))` or with `expr` or `let`',
    ],
    modelAnswer:
      "Bash supports standard arithmetic operators:\n- Addition: `+`\n- Subtraction: `-`\n- Multiplication: `*`\n- Division: `/` (integer division, rounds down)\n- Modulo (remainder): `%`\n- Exponentiation: `**`\n- Increment / Decrement: `++`, `--`",
  },
  {
    id: 'bash-ops-59',
    round: 6,
    roundTitle: 'Round 6 — Operators, Test Conditions & Branching',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do you perform arithmetic operations in Bash?',
    expectedKeypoints: [
      'Arithmetic expansion `$(( expression ))` (modern, standard approach)',
      'Built-in `let` statement: `let count=count+1`',
      'External utility `expr`: `expr 5 + 3`',
      'For floating-point math, pipe to `bc`: `echo "scale=2; 5/2" | bc`',
    ],
    modelAnswer:
      "The preferred, standard way to perform arithmetic in Bash is arithmetic expansion `$(( expression ))`:\n```bash\na=10\nb=3\nsum=$((a + b))      # 13\nprod=$((a * b))     # 30\nmod=$((a % b))      # 1\n```\nNote: Bash only supports integer arithmetic. For floating-point operations, use `bc`:\n```bash\nresult=$(echo \"scale=2; 10 / 3\" | bc)\n```",
  },
  {
    id: 'bash-ops-60',
    round: 6,
    roundTitle: 'Round 6 — Operators, Test Conditions & Branching',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is `$(( ))`?',
    expectedKeypoints: [
      'Bash arithmetic expansion syntax',
      'Evaluates the enclosed arithmetic expression and replaces it with the numeric result',
      'Variables inside do not require the `$` prefix',
    ],
    modelAnswer:
      "`$(( ))` is the Bash arithmetic expansion syntax. The shell evaluates the mathematical expression inside the double parentheses and substitutes the result. Within `$(( ))`, variable names do not strictly require the leading `$` sign (e.g. `$((x + 5))` works identically to `$(( $x + 5 ))`).",
  },
  {
    id: 'bash-ops-61',
    round: 6,
    roundTitle: 'Round 6 — Operators, Test Conditions & Branching',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are comparison operators in Bash?',
    expectedKeypoints: [
      'Integer comparisons: `-eq` (equal), `-ne` (not equal), `-gt` (greater than), `-ge` (greater or equal), `-lt` (less than), `-le` (less or equal)',
      'String comparisons: `==` or `=` (equal), `!=` (not equal), `-z` (string is empty), `-n` (string is non-empty)',
    ],
    modelAnswer:
      "Bash distinguishes between numeric comparisons and string comparisons:\n- **Numeric Comparison**: `-eq` (equal), `-ne` (not equal), `-lt` (less than), `-le` (less equal), `-gt` (greater than), `-ge` (greater equal).\n- **String Comparison**: `==` or `=` (strings match), `!=` (strings differ), `-z` (string length is 0), `-n` (string length is non-zero).",
  },
  {
    id: 'bash-ops-62',
    round: 6,
    roundTitle: 'Round 6 — Operators, Test Conditions & Branching',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Difference between `=` and `==` in Bash.',
    expectedKeypoints: [
      '`=` is used for variable assignment (`x=5`) when outside test brackets',
      'Inside `[ ]` single brackets, `=` is the POSIX standard string equality operator',
      'Inside `[[ ]]` double brackets, both `=` and `==` test string equality, and `==` supports pattern matching',
    ],
    modelAnswer:
      "Outside test conditions, `=` is used for assignment (`x=10`). Inside test expressions:\n- In standard POSIX single brackets `[ \"$a\" = \"$b\" ]`, `=` is the standard string equality operator (though `==` works in Bash).\n- In Bash double brackets `[[ \"$a\" == \"$b\" ]]`, `==` performs string equality and supports pattern matching (e.g. `[[ $file == *.txt ]]`).",
  },
  {
    id: 'bash-ops-63',
    round: 6,
    roundTitle: 'Round 6 — Operators, Test Conditions & Branching',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is the difference between `-eq` and `==`?',
    expectedKeypoints: [
      '`-eq` performs numeric integer comparison (`05 -eq 5` is TRUE)',
      '`==` performs lexical string comparison (`"05" == "5"` is FALSE)',
    ],
    modelAnswer:
      "- `-eq` is an **arithmetic integer equality** operator. It treats operands as numbers (`[ 05 -eq 5 ]` evaluates to true).\n- `==` is a **lexical string equality** operator. It compares character by character (`[ \"05\" == \"5\" ]` evaluates to false).",
  },
  {
    id: 'bash-ops-64',
    round: 6,
    roundTitle: 'Round 6 — Operators, Test Conditions & Branching',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are file test operators in Bash?',
    expectedKeypoints: [
      'Unary operators used inside test brackets to inspect filesystem status and permissions of a file path',
      'Returns exit code 0 (true) if condition holds, 1 (false) otherwise',
    ],
    modelAnswer:
      "File test operators are unary test flags used within `[` or `[[` constructs to check file existence, file type, file size, or permissions.",
  },
  {
    id: 'bash-ops-65',
    round: 6,
    roundTitle: 'Round 6 — Operators, Test Conditions & Branching',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What do `-f`, `-d`, `-e`, and `-r` mean?',
    expectedKeypoints: [
      '`-e file`: Path exists (any type)',
      '`-f file`: Exists AND is a regular file (not directory or socket)',
      '`-d file`: Exists AND is a directory',
      '`-r file`: Exists AND is readable by the current user',
      'Bonus: `-w` (writable), `-x` (executable), `-s` (file size > 0 bytes)',
    ],
    modelAnswer:
      "- `-e path`: True if `path` exists (file, directory, pipe, device, etc.).\n- `-f path`: True if `path` exists and is a **regular file**.\n- `-d path`: True if `path` exists and is a **directory**.\n- `-r path`: True if `path` exists and is **readable** by the current process.",
  },
  {
    id: 'bash-ops-66',
    round: 6,
    roundTitle: 'Round 6 — Operators, Test Conditions & Branching',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do you check whether a file exists in Bash?',
    expectedKeypoints: [
      'Using `if [ -f "$file" ]; then ... fi` (regular file)',
      'Or `if [ -e "$file" ]; then ... fi` (any file type)',
    ],
    modelAnswer:
      "You check if a regular file exists using the `-f` file test operator:\n```bash\nFILE=\"/etc/hosts\"\nif [ -f \"$FILE\" ]; then\n  echo \"File $FILE exists!\"\nelse\n  echo \"File $FILE does not exist.\"\nfi\n```",
  },
  {
    id: 'bash-ops-67',
    round: 6,
    roundTitle: 'Round 6 — Operators, Test Conditions & Branching',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do you check whether a directory exists in Bash?',
    expectedKeypoints: [
      'Using `if [ -d "$dir" ]; then ... fi`',
    ],
    modelAnswer:
      "You check if a directory exists using the `-d` operator:\n```bash\nDIR=\"/var/log/nginx\"\nif [ -d \"$DIR\" ]; then\n  echo \"Directory $DIR exists!\"\nelse\n  echo \"Directory not found, creating it...\"\n  mkdir -p \"$DIR\"\nfi\n```",
  },
  {
    id: 'bash-ops-68',
    round: 6,
    roundTitle: 'Round 6 — Operators, Test Conditions & Branching',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is an `if` statement?',
    expectedKeypoints: [
      'Conditional control flow construct in Bash',
      'Executes commands in `then` block only if the test command returns exit code 0',
      'Terminated with `fi`',
    ],
    modelAnswer:
      "An `if` statement evaluates a command or test expression. If the command returns an exit status of `0` (success), the statements inside the `then` block are executed. If it returns non-zero, the execution skips to `elif`, `else`, or after `fi`.\n```bash\nif [ \"$status\" == \"active\" ]; then\n  echo \"Service is running\"\nfi\n```",
  },
  {
    id: 'bash-ops-69',
    round: 6,
    roundTitle: 'Round 6 — Operators, Test Conditions & Branching',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do you write `if-else` in Bash?',
    expectedKeypoints: [
      'Syntax: `if [ condition ]; then ... else ... fi`',
      'Note spaces inside brackets and semicolons before `then`',
    ],
    modelAnswer:
      "The basic `if-else` syntax:\n```bash\nif [ \"$age\" -ge 18 ]; then\n  echo \"Eligible to vote\"\nelse\n  echo \"Not eligible to vote\"\nfi\n```",
  },
  {
    id: 'bash-ops-70',
    round: 6,
    roundTitle: 'Round 6 — Operators, Test Conditions & Branching',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is `elif` in Bash?',
    expectedKeypoints: [
      'Short for "else if"',
      'Allows chaining multiple sequential condition checks before the fallback `else`',
    ],
    modelAnswer:
      "`elif` (short for 'else if') allows you to test multiple sequential conditions if the initial `if` test fails:\n```bash\nif [ \"$score\" -ge 90 ]; then\n  grade=\"A\"\nelif [ \"$score\" -ge 80 ]; then\n  grade=\"B\"\nelif [ \"$score\" -ge 70 ]; then\n  grade=\"C\"\nelse\n  grade=\"F\"\nfi\n```",
  },
  {
    id: 'bash-ops-71',
    round: 6,
    roundTitle: 'Round 6 — Operators, Test Conditions & Branching',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'How does `case` work in Bash?',
    expectedKeypoints: [
      'Multi-way branching construct matching a value against shell wildcard patterns',
      'Pattern cases terminate with `;;`',
      'Wildcard `*)` acts as the default fallback clause',
      'Closed with `esac` (case spelled backwards)',
    ],
    modelAnswer:
      "A `case` statement compares a variable or expression against multiple pattern branches. Each pattern branch ends with `)` and its commands terminate with double semicolons `;;`. The entire block concludes with `esac`.\n```bash\ncase \"$1\" in\n  start)\n    systemctl start myapp ;;\n  stop)\n    systemctl stop myapp ;;\n  restart|reload)\n    systemctl restart myapp ;;\n  *)\n    echo \"Usage: $0 {start|stop|restart}\" ;;\nesac\n```",
  },
  {
    id: 'bash-ops-72',
    round: 6,
    roundTitle: 'Round 6 — Operators, Test Conditions & Branching',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between `if` and `case`.',
    expectedKeypoints: [
      '`if` tests arbitrary complex boolean expressions and exit codes',
      '`case` matches a single value against pattern expressions (cleaner for menus and CLI action arguments)',
      '`case` avoids long repetitive `elif` chains',
    ],
    modelAnswer:
      "- `if` statements can evaluate arbitrary conditions, exit codes, and complex logical combinations (`&&`, `||`, file tests, arithmetic).\n- `case` statements compare a single variable against multiple string or glob patterns (`start|begin`, `*.tar.gz`). It is much cleaner and more readable than deeply nested `if/elif` ladders for menu options and command-line flags.",
  },
  {
    id: 'bash-ops-73',
    round: 6,
    roundTitle: 'Round 6 — Operators, Test Conditions & Branching',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'How do you check multiple conditions in Bash?',
    expectedKeypoints: [
      'In `[[ ]]`: `[[ $a -gt 0 && $b -lt 10 ]]` or `[[ $a -gt 0 || $b -lt 10 ]]`',
      'In `[ ]`: `[ "$a" -gt 0 ] && [ "$b" -lt 10 ]` (or older `-a` and `-o`)',
    ],
    modelAnswer:
      "Multiple conditions can be checked using logical AND (`&&`) and OR (`||`):\n```bash\n# Modern double brackets (recommended):\nif [[ -f \"$config\" && -r \"$config\" ]]; then\n  echo \"Config exists and is readable\"\nfi\n\n# Or chaining single brackets:\nif [ -f \"$config\" ] && [ -r \"$config\" ]; then\n  echo \"Valid config\"\nfi\n```",
  },
  {
    id: 'bash-ops-74',
    round: 6,
    roundTitle: 'Round 6 — Operators, Test Conditions & Branching',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are `&&` and `||`?',
    expectedKeypoints: [
      '`&&` (logical AND / short-circuit): executes second command ONLY IF first command succeeds (exit code 0)',
      '`||` (logical OR / short-circuit): executes second command ONLY IF first command fails (non-zero exit code)',
    ],
    modelAnswer:
      "- `cmd1 && cmd2`: 'Short-circuit AND'. `cmd2` executes only if `cmd1` succeeds (returns exit code 0).\n  Example: `mkdir build && cd build`\n- `cmd1 || cmd2`: 'Short-circuit OR'. `cmd2` executes only if `cmd1` fails (returns non-zero).\n  Example: `ping -c 1 8.8.8.8 || echo 'Network down'`",
  },
  {
    id: 'bash-ops-75',
    round: 6,
    roundTitle: 'Round 6 — Operators, Test Conditions & Branching',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What does `!` mean in a condition?',
    expectedKeypoints: [
      'Logical NOT operator',
      'Inverts the boolean result of a test condition or command exit code',
    ],
    modelAnswer:
      "`!` is the logical NOT operator. It inverts the result of a condition: if a test returns false, `!` makes it true, and vice-versa.\n```bash\nif [ ! -f \"/etc/app.conf\" ]; then\n  echo \"Error: Configuration file is missing!\"\n  exit 1\nfi\n```",
  },

  // ==========================================
  // ROUND 7: LOOPS, ITERATION & FUNCTIONS (Q76 - 92)
  // ==========================================
  {
    id: 'bash-loops-76',
    round: 7,
    roundTitle: 'Round 7 — Loops, Iteration & Functions',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a `for` loop in Bash?',
    expectedKeypoints: [
      'Iterates over a list of items, words, ranges, or files',
      'Also supports C-style 3-expression for loops `for ((i=0; i<n; i++))`',
      'Block delimited by `do` and `done`',
    ],
    modelAnswer:
      "A `for` loop iterates through a list of values or a sequence of numbers, executing the commands between `do` and `done` for each item.\n```bash\n# List / Range iteration:\nfor item in apple banana orange; do\n  echo \"Fruit: $item\"\ndone\n\n# Range expansion:\nfor i in {1..5}; do\n  echo \"Count: $i\"\ndone\n\n# C-style loop:\nfor ((i=1; i<=5; i++)); do\n  echo \"Index: $i\"\ndone\n```",
  },
  {
    id: 'bash-loops-77',
    round: 7,
    roundTitle: 'Round 7 — Loops, Iteration & Functions',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a `while` loop in Bash?',
    expectedKeypoints: [
      'Repeats a block of code as long as the specified test condition returns exit status 0 (true)',
      'Commonly used for reading files line-by-line using `while IFS= read -r line; do ... done < file`',
    ],
    modelAnswer:
      "A `while` loop repeatedly executes its body as long as the test condition evaluates to true (returns exit code 0).\n```bash\ncount=1\nwhile [ $count -le 5 ]; do\n  echo \"Count is $count\"\n  ((count++))\ndone\n```\nIt is also the standard mechanism for reading files line by line:\n```bash\nwhile IFS= read -r line; do\n  echo \"Line: $line\"\ndone < input.txt\n```",
  },
  {
    id: 'bash-loops-78',
    round: 7,
    roundTitle: 'Round 7 — Loops, Iteration & Functions',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is an `until` loop in Bash?',
    expectedKeypoints: [
      'Repeats as long as the test condition evaluates to FALSE (non-zero)',
      'Terminates as soon as the condition becomes TRUE (zero)',
      'Opposite logic of `while` loop',
    ],
    modelAnswer:
      "An `until` loop executes repeatedly as long as the condition evaluates to **false** (non-zero exit code). It halts execution as soon as the condition becomes true.\n```bash\ncount=1\nuntil [ $count -gt 5 ]; do\n  echo \"Number: $count\"\n  ((count++))\ndone\n```",
  },
  {
    id: 'bash-loops-79',
    round: 7,
    roundTitle: 'Round 7 — Loops, Iteration & Functions',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Difference between `while` and `until`.',
    expectedKeypoints: [
      '`while` executes WHILE the condition is TRUE',
      '`until` executes UNTIL the condition becomes TRUE (runs while false)',
    ],
    modelAnswer:
      "- `while [ condition ]`: Executes its loop body as long as the condition evaluates to **true** (status code 0).\n- `until [ condition ]`: Executes its loop body as long as the condition evaluates to **false** (non-zero) and terminates when the condition evaluates to true.",
  },
  {
    id: 'bash-loops-80',
    round: 7,
    roundTitle: 'Round 7 — Loops, Iteration & Functions',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'How do you loop through files in a directory?',
    expectedKeypoints: [
      'Using shell globbing: `for file in /path/*.txt; do ... done`',
      'Check `[ -e "$file" ]` to handle cases where no files match the glob',
      'Never parse output of `ls` in loops',
    ],
    modelAnswer:
      "The safest and most idiomatic way to loop through files is using shell glob expansion:\n```bash\nfor file in /var/log/*.log; do\n  # Guard against case where no matching files exist\n  [ -e \"$file\" ] || continue\n  echo \"Processing log: $file\"\n  gzip \"$file\"\ndone\n```\n*Best practice warning:* Never use `for file in $(ls *.log)` because files with spaces or newlines will break into multiple incorrect words.",
  },
  {
    id: 'bash-loops-81',
    round: 7,
    roundTitle: 'Round 7 — Loops, Iteration & Functions',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What does `break` do in Bash?',
    expectedKeypoints: [
      'Immediately terminates execution of the enclosing loop (`for`, `while`, or `until`)',
      'Supports an optional numeric argument to break out of nested loops: `break 2`',
    ],
    modelAnswer:
      "`break` immediately terminates the innermost enclosing loop (`for`, `while`, or `until`) and jumps to the statement following `done`.\nExample:\n```bash\nfor n in {1..10}; do\n  if [ $n -eq 6 ]; then\n    break\n  fi\n  echo $n\ndone\n```\nYou can pass a number like `break 2` to break out of multiple levels of nested loops.",
  },
  {
    id: 'bash-loops-82',
    round: 7,
    roundTitle: 'Round 7 — Loops, Iteration & Functions',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What does `continue` do in Bash?',
    expectedKeypoints: [
      'Skips the remaining statements in the current iteration of the loop and proceeds immediately to the next iteration',
    ],
    modelAnswer:
      "`continue` skips the remainder of the current loop iteration and jumps immediately to the next evaluation of the loop condition.",
    codeSnippet: "for i in {1..5}; do\n  if [ $i -eq 3 ]; then\n    continue\n  fi\n  echo $i\ndone\n# Prints 1, 2, 4, 5 (skips 3)",
  },
  {
    id: 'bash-loops-83',
    round: 7,
    roundTitle: 'Round 7 — Loops, Iteration & Functions',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'How do you create an infinite loop in Bash?',
    expectedKeypoints: [
      'Using `while true; do ... done` or `while :; do ... done` (`:` is the null command returning 0)',
    ],
    modelAnswer:
      "You create an infinite loop using `while true` or the built-in null command `:`:\n```bash\nwhile true; do\n  echo \"Daemon checking health at $(date)...\"\n  sleep 5\ndone\n```\nOr using `:`:\n```bash\nwhile :; do\n  # Infinite loop\n  sleep 10\ndone\n```",
  },
  {
    id: 'bash-loops-84',
    round: 7,
    roundTitle: 'Round 7 — Loops, Iteration & Functions',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'How do you loop through command-line arguments?',
    expectedKeypoints: [
      'Using `for arg in "$@"; do ... done`',
      'Or using `shift` in a while loop',
    ],
    modelAnswer:
      "There are two standard approaches:\n1. Quoted positional expansion:\n```bash\nfor arg in \"$@\"; do\n  echo \"Argument: $arg\"\ndone\n```\n2. Using `shift` in a `while` loop (standard for parsing CLI flags):\n```bash\nwhile [ $# -gt 0 ]; do\n  echo \"Processing: $1\"\n  shift\ndone\n```",
  },
  {
    id: 'bash-fn-85',
    round: 7,
    roundTitle: 'Round 7 — Loops, Iteration & Functions',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a function in Bash?',
    expectedKeypoints: [
      'A reusable named block of shell commands executed in the current shell environment',
      'Accepts arguments via positional parameters `$1`, `$2`, etc.',
      'Returns an integer exit code (0 to 255)',
    ],
    modelAnswer:
      "A function in Bash is a named block of code that groups together commands to perform a specific task. Once defined, calling the function runs the block within the current shell context without spawning a separate subshell process, making it fast and modular.",
  },
  {
    id: 'bash-fn-86',
    round: 7,
    roundTitle: 'Round 7 — Loops, Iteration & Functions',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do you define a function in Bash?',
    expectedKeypoints: [
      'Syntax 1: `function_name() { ... }` (POSIX standard, preferred)',
      'Syntax 2: `function function_name { ... }` (Bash specific)',
    ],
    modelAnswer:
      "You define a function using either:\n```bash\n# POSIX standard syntax (recommended):\ngreet() {\n  echo \"Hello, $1!\"\n}\n\n# Alternative Bash syntax:\nfunction greet {\n  echo \"Hello, $1!\"\n}\n```",
  },
  {
    id: 'bash-fn-87',
    round: 7,
    roundTitle: 'Round 7 — Loops, Iteration & Functions',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do you call a function in Bash?',
    expectedKeypoints: [
      'Call simply by typing the function name followed by space-separated arguments',
      'Do NOT use parentheses `()` when invoking a function',
    ],
    modelAnswer:
      "You call a function simply by writing its name followed by arguments, just like any standard terminal command. **Do NOT use parentheses** when calling a function:\n```bash\ngreet \"Alice\" \"Bob\"\n```",
  },
  {
    id: 'bash-fn-88',
    round: 7,
    roundTitle: 'Round 7 — Loops, Iteration & Functions',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'How do you pass arguments to a function?',
    expectedKeypoints: [
      'Pass space-separated values after the function name',
      'Inside the function, access arguments using positional parameters `$1`, `$2`, `$@`, `$#`',
      'The function has its own localized positional parameters independent of the script arguments',
    ],
    modelAnswer:
      "You pass arguments by listing them after the function name:\n```bash\ncalculate_sum() {\n  local a=$1\n  local b=$2\n  echo $((a + b))\n}\n\nresult=$(calculate_sum 10 20)\necho \"Sum is $result\"  # 30\n```",
  },
  {
    id: 'bash-fn-89',
    round: 7,
    roundTitle: 'Round 7 — Loops, Iteration & Functions',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'How do you return a value from a function?',
    expectedKeypoints: [
      'Numeric status: Use `return N` where N is an integer from 0 to 255 (inspected via `$?`)',
      'String / data return: Print to stdout using `echo` and capture using command substitution `val=$(my_func)`',
    ],
    modelAnswer:
      "In Bash, the `return` statement can only return an **integer exit code between 0 and 255**.\nTo return strings or complex values, print the data to standard output inside the function and capture it using command substitution:\n```bash\nget_timestamp() {\n  date +\"%Y-%m-%d_%H-%M-%S\"\n}\n\ncurrent_time=$(get_timestamp)\necho \"Timestamp: $current_time\"\n```",
  },
  {
    id: 'bash-fn-90',
    round: 7,
    roundTitle: 'Round 7 — Loops, Iteration & Functions',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is the difference between `return` and `echo` in a function?',
    expectedKeypoints: [
      '`return`: Sets the function exit status (0-255), retrieved via `$?`; does NOT produce text output',
      '`echo`: Writes text to stdout, which can be captured by the caller via `$()` or piped to other commands',
    ],
    modelAnswer:
      "- `return N`: Exits the function with an integer exit code (0 = success, non-zero = failure). It does not output any text to the terminal or caller.\n- `echo \"string\"`: Sends text data to stdout. This is how functions return actual data to callers through command substitution `result=$(my_func)`.",
  },
  {
    id: 'bash-fn-91',
    round: 7,
    roundTitle: 'Round 7 — Loops, Iteration & Functions',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is variable scope in Bash?',
    expectedKeypoints: [
      'By default, all variables in Bash are global across the script, even if declared inside a function',
      'Local scoping requires the explicit `local` keyword inside functions',
    ],
    modelAnswer:
      "In Bash, variables declared anywhere in a script (including inside functions) have **global scope** by default. Any variable assigned inside a function will overwrite existing variables of the same name outside the function, unless explicitly declared using the `local` keyword.",
  },
  {
    id: 'bash-fn-92',
    round: 7,
    roundTitle: 'Round 7 — Loops, Iteration & Functions',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What does `local` do in Bash?',
    expectedKeypoints: [
      'Restricts variable scope strictly to the enclosing function and its child function calls',
      'Prevents function variables from polluting or overwriting global script state',
      'Only valid inside functions',
    ],
    modelAnswer:
      "The `local` keyword declares a variable whose scope is strictly restricted to the enclosing function. It prevents accidental mutation of global variables and side effects.\n```bash\ncount=100\n\ntest_scope() {\n  local count=10\n  echo \"Inside function: $count\"  # 10\n}\n\ntest_scope\necho \"Outside function: $count\"    # 100\n```",
  },

  // ==========================================
  // ROUND 8: TEXT PROCESSING (Q93 - 104)
  // ==========================================
  {
    id: 'bash-text-93',
    round: 8,
    roundTitle: 'Round 8 — Text Processing Power Tools (grep, sed, awk)',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is `grep`?',
    expectedKeypoints: [
      'Global Regular Expression Print',
      'Searches files or standard input for lines matching a pattern or regular expression',
      'Outputs matching lines to standard output',
    ],
    modelAnswer:
      "`grep` is a command-line tool for searching plain-text data sets for lines matching a regular expression. It parses files line by line and prints lines that match the search pattern.",
    codeSnippet: "# Search for IP addresses in access log:\ngrep -E \"[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\" access.log",
  },
  {
    id: 'bash-text-94',
    round: 8,
    roundTitle: 'Round 8 — Text Processing Power Tools (grep, sed, awk)',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is `sed`?',
    expectedKeypoints: [
      'Stream Editor',
      'Performs non-interactive text transformations on an input stream (substitution, deletion, insertion)',
      'Most common usage: `sed \'s/old/new/g\' file` for search and replace',
      '`-i` flag edits files in-place',
    ],
    modelAnswer:
      "`sed` stands for Stream Editor. It reads input stream line by line, applies specified editing commands, and outputs the transformed text. It is most famous for find-and-replace substitutions (`sed 's/foo/bar/g' file.txt`) and in-place file modifications (`sed -i 's/8080/443/g' config.env`).",
  },
  {
    id: 'bash-text-95',
    round: 8,
    roundTitle: 'Round 8 — Text Processing Power Tools (grep, sed, awk)',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'What is `awk`?',
    expectedKeypoints: [
      'A powerful pattern-scanning and field-processing programming language (Aho, Weinberger, Kernighan)',
      'Breaks input into records (lines, `$0`) and fields (columns, `$1`, `$2`)',
      'Supports variables, loops, arithmetic calculations, and formatted reporting',
    ],
    modelAnswer:
      "`awk` is a complete, Turing-complete pattern scanning and processing language designed for extracting data from columnar text and generating structured reports. It automatically splits each line into whitespace-separated columns referenced as `$1`, `$2`, `$3` (with `$0` representing the entire line).\n```bash\n# Print username and shell from /etc/passwd:\nawk -F: '{print $1, $7}' /etc/passwd\n```",
  },
  {
    id: 'bash-text-96',
    round: 8,
    roundTitle: 'Round 8 — Text Processing Power Tools (grep, sed, awk)',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'Difference between `grep`, `sed`, and `awk`.',
    expectedKeypoints: [
      '`grep`: Filter lines based on regex (selection only)',
      '`sed`: Modify / substitute / transform lines (stream editing)',
      '`awk`: Columnar data extraction, formatting, and arithmetic calculations (full reporting language)',
    ],
    modelAnswer:
      "- `grep`: Best for **filtering and searching**. It finds matching lines without modifying them.\n- `sed`: Best for **stream editing and transformations**. It substitutes words, deletes lines, and formats text.\n- `awk`: Best for **column extraction and data analysis**. It treats text like a database table with rows and columns, performing calculations, aggregations, and formatted summaries.",
  },
  {
    id: 'bash-text-97',
    round: 8,
    roundTitle: 'Round 8 — Text Processing Power Tools (grep, sed, awk)',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What does `cut` do?',
    expectedKeypoints: [
      'Extracts specific sections (columns/fields or byte ranges) from each line of a file',
      '`-d` sets the delimiter (delimiter defaults to tab)',
      '`-f` specifies field numbers: `cut -d: -f1 /etc/passwd`',
    ],
    modelAnswer:
      "`cut` extracts selected fields, characters, or byte ranges from lines of text.\n```bash\n# Extract first column from CSV:\ncut -d, -f1 data.csv\n\n# Extract usernames from /etc/passwd (delimiter ':'):\ncut -d: -f1 /etc/passwd\n```",
  },
  {
    id: 'bash-text-98',
    round: 8,
    roundTitle: 'Round 8 — Text Processing Power Tools (grep, sed, awk)',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What does `sort` do?',
    expectedKeypoints: [
      'Sorts lines of text files',
      '`-n` sorts numerically instead of alphabetically',
      '`-r` sorts in reverse order',
      '`-k N` sorts by column N',
      '`-u` outputs only unique lines',
    ],
    modelAnswer:
      "`sort` sorts lines of text alphabetically or numerically.\nCommon options:\n- `sort -n`: Numeric sort (`1, 2, 10` instead of `1, 10, 2`).\n- `sort -r`: Reverse order.\n- `sort -k 2 -t, data.csv`: Sort by second column using comma delimiter.\n- `sort -u`: Deduplicate while sorting.",
  },
  {
    id: 'bash-text-99',
    round: 8,
    roundTitle: 'Round 8 — Text Processing Power Tools (grep, sed, awk)',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What does `uniq` do?',
    expectedKeypoints: [
      'Filters or reports repeated adjacent lines',
      'Requires input to be pre-sorted with `sort` to catch all duplicates',
      '`-c` prefixes lines by the number of occurrences',
      '`-d` prints only duplicate lines',
    ],
    modelAnswer:
      "`uniq` detects and removes duplicate adjacent lines from sorted input.\nImportant: `uniq` only checks adjacent lines, so input should be sorted first: `sort input.txt | uniq`.\nFlags:\n- `uniq -c`: Counts occurrences of each line.\n- `uniq -d`: Displays only lines that appear more than once.\n- `uniq -u`: Displays only unique lines that appear exactly once.",
  },
  {
    id: 'bash-text-100',
    round: 8,
    roundTitle: 'Round 8 — Text Processing Power Tools (grep, sed, awk)',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What does `wc` do?',
    expectedKeypoints: [
      'Word Count utility',
      '`-l` counts lines',
      '`-w` counts words',
      '`-c` counts bytes / characters',
    ],
    modelAnswer:
      "`wc` (word count) prints line, word, and byte counts for files or stdin.\nFlags:\n- `wc -l file.txt`: Counts lines.\n- `wc -w file.txt`: Counts words.\n- `wc -c file.txt`: Counts bytes.\n- `wc -m file.txt`: Counts characters.",
    codeSnippet: "# Count number of processes currently running:\nps aux | wc -l",
  },
  {
    id: 'bash-text-101',
    round: 8,
    roundTitle: 'Round 8 — Text Processing Power Tools (grep, sed, awk)',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What does `tr` do?',
    expectedKeypoints: [
      'Translate or delete characters from standard input',
      'Converts lowercase to uppercase `tr \'[:lower:]\' \'[:upper:]\'`',
      '`-d` deletes specific characters (e.g. carriage returns `\\r`)',
      '`-s` squeezes repeating characters into one',
    ],
    modelAnswer:
      "`tr` (translate) translates, deletes, or squeezes characters from standard input.\nExamples:\n- Lowercase to uppercase: `echo \"hello\" | tr 'a-z' 'A-Z'`\n- Delete digits: `echo \"user123\" | tr -d '0-9'`\n- Strip Windows CRLF carriage returns: `tr -d '\\r' < win.txt > unix.txt`\n- Squeeze consecutive spaces: `tr -s ' ' < file.txt`",
  },
  {
    id: 'bash-text-102',
    round: 8,
    roundTitle: 'Round 8 — Text Processing Power Tools (grep, sed, awk)',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'What does `xargs` do?',
    expectedKeypoints: [
      'Builds and executes command lines from standard input items',
      'Converts piped multi-line output into space-separated command-line arguments',
      'Prevents "Argument list too long" errors by batching commands',
      '`-I {}` sets replacement placeholder',
    ],
    modelAnswer:
      "`xargs` reads items from standard input (delimited by blanks or newlines) and executes a specified command passing those items as arguments. It solves the problem where commands don't accept standard input directly.\n```bash\n# Find all .bak files and delete them:\nfind . -name \"*.bak\" | xargs rm -f\n\n# Parallel execution (4 concurrent jobs):\ncat urls.txt | xargs -n 1 -P 4 curl -O\n```",
  },
  {
    id: 'bash-text-103',
    round: 8,
    roundTitle: 'Round 8 — Text Processing Power Tools (grep, sed, awk)',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a pipe (`|`) in Bash?',
    expectedKeypoints: [
      'Connects the standard output (stdout) of the left-hand command directly to the standard input (stdin) of the right-hand command',
      'Commands run concurrently in subshells linked by an inter-process communication (IPC) pipe buffer',
    ],
    modelAnswer:
      "A pipe (`|`) redirects the standard output (stdout) of one command directly into the standard input (stdin) of another command. It enables Unix philosophy: chaining together simple, focused tools to accomplish sophisticated tasks.",
    codeSnippet: "# Count unique IP addresses accessing a web server:\ncat access.log | cut -d' ' -f1 | sort | uniq -c | sort -nr",
  },
  {
    id: 'bash-text-104',
    round: 8,
    roundTitle: 'Round 8 — Text Processing Power Tools (grep, sed, awk)',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do you search for a particular word in a file?',
    expectedKeypoints: [
      'Using `grep "word" filename`',
      'Add `-i` for case-insensitive search',
      'Add `-n` to display matching line numbers',
      'Add `-w` to match exact whole words only',
    ],
    modelAnswer:
      "You search for a word using `grep`:\n```bash\n# Basic search:\ngrep \"DatabaseError\" /var/log/app.log\n\n# Case-insensitive with line numbers and exact word match:\ngrep -inw \"error\" /var/log/app.log\n```",
  },

  // ==========================================
  // ROUND 9: PROCESSES, JOBS & PERMISSIONS (Q105 - 124)
  // ==========================================
  {
    id: 'bash-proc-105',
    round: 9,
    roundTitle: 'Round 9 — Processes, Job Control & Linux Permissions',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a process in Linux?',
    expectedKeypoints: [
      'An instance of a running computer program in memory',
      'Allocated its own virtual address space, memory pages, file descriptors, and unique Process ID (PID)',
    ],
    modelAnswer:
      "A process is an executing instance of a program in memory. Each process has its own unique Process ID (PID), memory space, user and group ownership, environment variables, priority, and list of open file descriptors.",
  },
  {
    id: 'bash-proc-106',
    round: 9,
    roundTitle: 'Round 9 — Processes, Job Control & Linux Permissions',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is the difference between a process and a job?',
    expectedKeypoints: [
      'Process is an OS kernel-level concept tracked across the entire system by PID',
      'Job is a shell-level concept tracked by the current interactive shell session with a job number (`%1`, `%2`)',
      'A single job can consist of multiple processes in a pipeline (e.g. `cat file | grep word` is 1 job with 2 processes)',
    ],
    modelAnswer:
      "- **Process**: A system-wide operating system entity tracked by the kernel with a unique PID.\n- **Job**: A shell-managed task started within a specific interactive shell session (e.g. `[1] Running`). A single shell job can encompass multiple processes joined by pipes (`ps aux | grep node` is one job comprising two distinct PIDs).",
  },
  {
    id: 'bash-proc-107',
    round: 9,
    roundTitle: 'Round 9 — Processes, Job Control & Linux Permissions',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What does `ps` do?',
    expectedKeypoints: [
      'Process Status utility',
      'Takes a static snapshot of current running processes',
      '`ps aux`: BSD syntax listing all processes on the system with CPU/memory usage',
      '`ps -ef`: Standard POSIX syntax showing PID and PPID (parent PID)',
    ],
    modelAnswer:
      "`ps` (Process Status) reports a snapshot of currently running processes.\nCommon invocations:\n- `ps aux`: Displays all processes for all users including CPU%, MEM%, and command line.\n- `ps -ef`: Displays full process hierarchy including PPID (Parent PID).\n- `ps -u username`: Displays processes owned by a specific user.",
  },
  {
    id: 'bash-proc-108',
    round: 9,
    roundTitle: 'Round 9 — Processes, Job Control & Linux Permissions',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What does `top` do?',
    expectedKeypoints: [
      'Displays a real-time, dynamic view of running system processes',
      'Shows system uptime, load averages, memory/swap usage, and top CPU-consuming tasks',
      'Modern enhanced alternative: `htop`',
    ],
    modelAnswer:
      "`top` provides a live, interactive, real-time dashboard of system resource usage and running processes. It dynamically updates every 3 seconds, showing CPU load averages, RAM and swap utilization, process states (running, sleeping, zombie), and process rankings sorted by CPU or memory usage.",
  },
  {
    id: 'bash-proc-109',
    round: 9,
    roundTitle: 'Round 9 — Processes, Job Control & Linux Permissions',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What does `kill` do?',
    expectedKeypoints: [
      'Sends a termination signal to a process by PID',
      'Default signal is SIGTERM (15), which asks the process to terminate gracefully',
      'SIGKILL (9) forces immediate kernel termination without cleanup',
      'SIGHUP (1) asks daemons to reload configuration files',
    ],
    modelAnswer:
      "`kill` sends signals to processes by their PID. Contrary to its name, it does not just terminate—it transmits any POSIX signal.\nCommon signals:\n- `kill 1234` or `kill -15 1234`: Sends `SIGTERM` (graceful shutdown, allows closing files/connections).\n- `kill -9 1234`: Sends `SIGKILL` (immediate uncatchable force kill by the kernel).\n- `kill -1 1234`: Sends `SIGHUP` (hangup/reload configuration).",
  },
  {
    id: 'bash-proc-110',
    round: 9,
    roundTitle: 'Round 9 — Processes, Job Control & Linux Permissions',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a process ID (PID)?',
    expectedKeypoints: [
      'A unique positive integer assigned by the Linux kernel to identify an active process',
      'PID 1 is typically systemd or init (the root ancestor of all processes)',
    ],
    modelAnswer:
      "A Process ID (PID) is a unique numeric identifier assigned by the Linux kernel to each process when it is created. PID 1 is reserved for the initial system daemon (typically `systemd` or `init`), from which all other user and system processes inherit.",
  },
  {
    id: 'bash-proc-111',
    round: 9,
    roundTitle: 'Round 9 — Processes, Job Control & Linux Permissions',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What does `&` do in Bash?',
    expectedKeypoints: [
      'Placed at the end of a command to run it asynchronously in the background',
      'Returns shell prompt immediately without waiting for the command to finish',
    ],
    modelAnswer:
      "Placing an ampersand `&` at the end of a command tells the shell to run the command asynchronously in the **background**. The shell prints the job number and PID, and immediately gives control back to the prompt without blocking.",
    codeSnippet: "./long_backup.sh &",
  },
  {
    id: 'bash-proc-112',
    round: 9,
    roundTitle: 'Round 9 — Processes, Job Control & Linux Permissions',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a background process?',
    expectedKeypoints: [
      'A process that executes without holding standard input (the terminal prompt remains free for user interaction)',
      'Spawned with `&` or moved to background using `Ctrl+Z` followed by `bg`',
    ],
    modelAnswer:
      "A background process is a process that runs independently of the terminal's foreground input. It does not wait for user input from the keyboard, freeing up the terminal prompt so you can continue executing other commands while the task completes.",
  },
  {
    id: 'bash-proc-113',
    round: 9,
    roundTitle: 'Round 9 — Processes, Job Control & Linux Permissions',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'How do you bring a process to the foreground?',
    expectedKeypoints: [
      'Using the `fg` command',
      'Can specify job ID: `fg %1`',
    ],
    modelAnswer:
      "You bring a background or suspended process to the foreground using the `fg` command:\n```bash\n# Bring most recent background job to foreground:\nfg\n# Bring specific job number to foreground:\nfg %2\n```",
  },
  {
    id: 'bash-proc-114',
    round: 9,
    roundTitle: 'Round 9 — Processes, Job Control & Linux Permissions',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are `jobs`, `fg`, and `bg`?',
    expectedKeypoints: [
      '`jobs`: Lists all active background and stopped tasks in the current shell session',
      '`fg`: Brings a background/suspended job into the foreground',
      '`bg`: Resumes a paused/suspended process (`Ctrl+Z`) in the background',
    ],
    modelAnswer:
      "- `jobs`: Displays the status of jobs started in the current shell session (showing job ID `[1]`, state `Running` or `Stopped`, and command).\n- `fg %n`: Moves background job `n` into the foreground.\n- `bg %n`: Resumes a job suspended with `Ctrl+Z` to continue running in the background.",
  },
  {
    id: 'bash-proc-115',
    round: 9,
    roundTitle: 'Round 9 — Processes, Job Control & Linux Permissions',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is `nohup`?',
    expectedKeypoints: [
      'Stands for "No Hangup"',
      'Prevents a command from being terminated when the terminal closes or user logs out (ignores `SIGHUP` signal)',
      'Redirects stdout and stderr to `nohup.out` by default',
    ],
    modelAnswer:
      "`nohup` (No Hang Up) runs a command while ignoring the `SIGHUP` (hangup) signal. Normally, when you disconnect an SSH session or close a terminal, the shell sends `SIGHUP` to all child processes, terminating them. `nohup` prevents this termination, allowing background jobs to continue running after logout.\n```bash\nnohup ./server_daemon.sh > server.log 2>&1 &\n```",
  },
  {
    id: 'bash-perm-116',
    round: 9,
    roundTitle: 'Round 9 — Processes, Job Control & Linux Permissions',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are Linux file permissions?',
    expectedKeypoints: [
      'Access rights assigned to three entities: Owner (u), Group (g), and Others (o)',
      'Three primary permission types: Read (r), Write (w), and Execute (x)',
      'Represented in `ls -l` as a 10-character string (e.g. `-rwxr-xr--`)',
    ],
    modelAnswer:
      "Linux file permissions control which users can read, write, or execute files. They are divided into three user tiers:\n1. User / Owner (`u`)\n2. Group (`g`)\n3. Others (`o`)\nEach tier has three permissions: `r` (read), `w` (write), and `x` (execute). In `ls -l`, this is represented as 10 characters (e.g., `-rwxr-xr--`, where the first character denotes file type).",
  },
  {
    id: 'bash-perm-117',
    round: 9,
    roundTitle: 'Round 9 — Processes, Job Control & Linux Permissions',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What do `r`, `w`, and `x` mean for files vs directories?',
    expectedKeypoints: [
      'File: `r` (view content), `w` (modify/truncate), `x` (execute as binary/script)',
      'Directory: `r` (list contents via `ls`), `w` (create/delete files inside), `x` (enter directory via `cd` and access file metadata)',
    ],
    modelAnswer:
      "- **For Files**:\n  - `r` (Read): Permission to view file contents.\n  - `w` (Write): Permission to modify or overwrite file contents.\n  - `x` (Execute): Permission to run the file as a program/script.\n- **For Directories**:\n  - `r` (Read): Permission to list filenames inside (`ls`).\n  - `w` (Write): Permission to create, rename, or delete files inside the directory.\n  - `x` (Execute): Permission to enter (`cd`) and access files inside.",
  },
  {
    id: 'bash-perm-118',
    round: 9,
    roundTitle: 'Round 9 — Processes, Job Control & Linux Permissions',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What does `chmod` do?',
    expectedKeypoints: [
      'Stands for "Change Mode"',
      'Modifies file/directory read, write, and execute permissions',
      'Supports symbolic syntax (`chmod u+x`) and octal numeric syntax (`chmod 755`)',
    ],
    modelAnswer:
      "`chmod` (Change Mode) changes the access permissions of files or directories.\n- Symbolic: `chmod u+x script.sh` (add execute to user)\n- Numeric: `chmod 644 file.txt` (owner read/write; group and others read-only)\n- Recursive: `chmod -R 755 /var/www/html`",
  },
  {
    id: 'bash-perm-119',
    round: 9,
    roundTitle: 'Round 9 — Processes, Job Control & Linux Permissions',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What does `chown` do?',
    expectedKeypoints: [
      'Stands for "Change Owner"',
      'Changes the user and/or group ownership of a file or directory',
      'Syntax: `chown user:group file`',
      'Requires root/sudo privileges',
    ],
    modelAnswer:
      "`chown` changes user and group ownership of files or directories.\n```bash\n# Change owner only:\nsudo chown ubuntu app.py\n\n# Change owner and group simultaneously:\nsudo chown nginx:www-data /var/www/html/index.html\n\n# Recursively:\nsudo chown -R deploy:deploy /opt/myapp\n```",
  },
  {
    id: 'bash-perm-120',
    round: 9,
    roundTitle: 'Round 9 — Processes, Job Control & Linux Permissions',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What does `chgrp` do?',
    expectedKeypoints: [
      'Stands for "Change Group"',
      'Changes group ownership of files or directories',
    ],
    modelAnswer:
      "`chgrp` changes the group ownership of files or directories. (Note that `chown :groupname file` can also accomplish the same task).\n```bash\nchgrp developers project.tar.gz\n```",
  },
  {
    id: 'bash-perm-121',
    round: 9,
    roundTitle: 'Round 9 — Processes, Job Control & Linux Permissions',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Difference between owner, group, and others in Linux.',
    expectedKeypoints: [
      'Owner (u): The specific user account that owns the file',
      'Group (g): A collection of users who share identical permission access to the file',
      'Others (o): Everyone else on the system (public access)',
    ],
    modelAnswer:
      "- **Owner (`u`)**: The individual user account who created or owns the file. Has primary rights.\n- **Group (`g`)**: A group of multiple user accounts. All members belonging to this group inherit group-level permissions.\n- **Others (`o`)**: Any other user account on the operating system who is neither the owner nor a member of the group.",
  },
  {
    id: 'bash-perm-122',
    round: 9,
    roundTitle: 'Round 9 — Processes, Job Control & Linux Permissions',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What does `chmod 755` mean?',
    expectedKeypoints: [
      'Numeric octal values: 4 = Read, 2 = Write, 1 = Execute',
      '7 (4+2+1) = rwx for Owner',
      '5 (4+0+1) = r-x for Group',
      '5 (4+0+1) = r-x for Others',
      'Standard permission for executable scripts and directories',
    ],
    modelAnswer:
      "Permissions in octal notation:\n- `r` (Read) = 4\n- `w` (Write) = 2\n- `x` (Execute) = 1\n`chmod 755` breaks down as:\n- **Owner**: `7` (`4 + 2 + 1` = `rwx`) -> Read, write, execute\n- **Group**: `5` (`4 + 0 + 1` = `r-x`) -> Read and execute\n- **Others**: `5` (`4 + 0 + 1` = `r-x`) -> Read and execute\nThis is the industry standard for shell scripts and directories.",
  },
  {
    id: 'bash-perm-123',
    round: 9,
    roundTitle: 'Round 9 — Processes, Job Control & Linux Permissions',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What does `chmod 777` mean?',
    expectedKeypoints: [
      'Full Read, Write, and Execute permissions for Owner, Group, and Others',
      '`rwxrwxrwx`',
      'Severe security anti-pattern in production environments',
    ],
    modelAnswer:
      "`chmod 777` grants full Read, Write, and Execute permissions (`rwxrwxrwx`) to **everyone on the system** (Owner, Group, and Others). Any local user or rogue process can view, modify, overwrite, or delete the file. It is considered a dangerous security vulnerability in production.",
  },
  {
    id: 'bash-perm-124',
    round: 9,
    roundTitle: 'Round 9 — Processes, Job Control & Linux Permissions',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do you make a shell script executable?',
    expectedKeypoints: [
      'Run `chmod +x script.sh`',
      'Execute with `./script.sh`',
    ],
    modelAnswer:
      "You make a script executable with:\n```bash\nchmod +x script.sh\n```\nAfter granting the execute bit, you can run it directly: `./script.sh`.",
  },

  // ==========================================
  // ROUND 10: ADVANCED BASH (Q125 - 140)
  // ==========================================
  {
    id: 'bash-adv-125',
    round: 10,
    roundTitle: 'Round 10 — Advanced Bash, Subshells & Script Architecture',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is command substitution in Bash?',
    expectedKeypoints: [
      'Allows the output of a command to replace the command itself inside a command line or variable assignment',
      'Modern syntax: `$(command)`',
      'Legacy syntax: `` `command` `` (backticks)',
    ],
    modelAnswer:
      "Command substitution executes a command in a subshell environment and replaces the command string with the command's standard output.\n```bash\nCURRENT_DATE=$(date +%Y-%m-%d)\necho \"Today is $CURRENT_DATE\"\nFILE_COUNT=$(ls -1 | wc -l)\n```",
  },
  {
    id: 'bash-adv-126',
    round: 10,
    roundTitle: 'Round 10 — Advanced Bash, Subshells & Script Architecture',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between `$()` and backticks in command substitution.',
    expectedKeypoints: [
      '`$()` can be nested cleanly without escaping: `$(cat $(find . -name "*.txt"))`',
      'Backticks require complex and error-prone backslash escaping for nesting: `` `cat \\`find ...\\`` ``',
      '`$()` is POSIX standard and significantly more readable',
    ],
    modelAnswer:
      "- `$()` is the modern, readable POSIX standard syntax. It supports effortless nesting: `a=$(dirname $(which node))`.\n- Backticks (``` `cmd` ```) are legacy syntax. Nesting requires cumbersome backslash escapes (``` `dirname \\`which node\\`` ```) that are prone to parsing errors.",
  },
  {
    id: 'bash-adv-127',
    round: 10,
    roundTitle: 'Round 10 — Advanced Bash, Subshells & Script Architecture',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'What is process substitution in Bash?',
    expectedKeypoints: [
      'Allows a process standard input or output to appear as a temporary file descriptor / FIFO path',
      'Syntax: `<(command)` (input) and `>(command)` (output)',
      'Enables commands that require file arguments (like `diff`) to compare streaming command outputs without creating temporary files on disk',
    ],
    modelAnswer:
      "Process substitution allows a command's output or input to be referenced as a temporary FIFO named pipe or `/dev/fd/<n>` file descriptor. This lets you pass the output of commands directly into programs that require file path arguments (like `diff`).\n```bash\n# Compare output of two commands without writing temp files to disk:\ndiff <(sort file1.txt) <(sort file2.txt)\n```",
  },
  {
    id: 'bash-adv-128',
    round: 10,
    roundTitle: 'Round 10 — Advanced Bash, Subshells & Script Architecture',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'What is a subshell in Bash?',
    expectedKeypoints: [
      'A separate child instance of the shell process spawned to execute commands',
      'Created explicitly using parentheses `( cd /tmp && ls )` or automatically in pipes and command substitutions',
      'Environment changes (like `cd` or variable modifications) in a subshell do NOT affect the parent shell',
    ],
    modelAnswer:
      "A subshell is a separate child process of the current shell. It inherits the parent's environment, but any variable modifications, directory changes, or environment tweaks made inside the subshell are isolated and discarded when the subshell terminates.\n```bash\n# Parent is in /home/user\n( cd /tmp && touch test.txt )\n# Parent is STILL in /home/user (unaffected!)\n```",
  },
  {
    id: 'bash-adv-129',
    round: 10,
    roundTitle: 'Round 10 — Advanced Bash, Subshells & Script Architecture',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What does `source` (or `.`) do?',
    expectedKeypoints: [
      'Executes commands from a file within the CURRENT shell environment instead of launching a child subshell',
      'Variables, functions, and environment changes in the sourced file remain active in the caller session',
      'Dot `.` is the POSIX alias for `source`',
    ],
    modelAnswer:
      "`source` (or its POSIX synonym `.`) reads and executes commands from a file inside the **current active shell environment**, rather than launching a child subshell. Any variables defined or functions created in the sourced script remain in the caller's memory session.\n```bash\nsource ~/.bashrc\n. ./set_env.sh\n```",
  },
  {
    id: 'bash-adv-130',
    round: 10,
    roundTitle: 'Round 10 — Advanced Bash, Subshells & Script Architecture',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between `source script.sh` and `./script.sh`.',
    expectedKeypoints: [
      '`./script.sh`: Spawns a new child subshell; variables exported inside vanish when script exits',
      '`source script.sh`: Runs inside the current shell; variables and functions persist in the current session',
    ],
    modelAnswer:
      "- `./script.sh`: Executes the script in a brand new child subshell process. Any environment variables, functions, or working directory changes (`cd`) made inside are destroyed upon script exit.\n- `source script.sh`: Executes the commands directly inside the current shell session. Variables and environment changes persist in your active terminal.",
  },
  {
    id: 'bash-adv-131',
    round: 10,
    roundTitle: 'Round 10 — Advanced Bash, Subshells & Script Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is an alias in Bash?',
    expectedKeypoints: [
      'A user-defined shortcut or abbreviation for a longer command with flags',
      'Created with `alias name="command"`',
      'Removed with `unalias name`',
    ],
    modelAnswer:
      "An alias is a shortcut or abbreviation for a longer command string. Aliases are commonly defined in `~/.bashrc` to save keystrokes:\n```bash\nalias ll='ls -lah'\nalias gs='git status'\nalias update='sudo apt update && sudo apt upgrade -y'\n```",
  },
  {
    id: 'bash-adv-132',
    round: 10,
    roundTitle: 'Round 10 — Advanced Bash, Subshells & Script Architecture',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is `.bashrc`?',
    expectedKeypoints: [
      'Shell configuration script executed whenever a new interactive non-login bash shell starts',
      'Located in `$HOME/.bashrc`',
      'Used to define aliases, environment variables, prompt (`PS1`), and shell functions',
    ],
    modelAnswer:
      "`.bashrc` is a shell script located in the user's home directory (`~/.bashrc`). It is automatically executed whenever an **interactive, non-login Bash shell** is launched (such as opening a new terminal tab). It is typically used to set aliases, custom shell prompts (`$PS1`), color settings, and tool completions.",
  },
  {
    id: 'bash-adv-133',
    round: 10,
    roundTitle: 'Round 10 — Advanced Bash, Subshells & Script Architecture',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is `.bash_profile`?',
    expectedKeypoints: [
      'Configuration script executed for interactive LOGIN shells (e.g. logging in via SSH or physical console)',
      'Usually sources `~/.bashrc` to share configurations',
    ],
    modelAnswer:
      "`.bash_profile` (or `~/.profile`) is executed once when you log into a system as an **interactive login shell** (such as logging in over SSH or upon initial Linux console login). It typically configures persistent environment variables like `$PATH` and sources `~/.bashrc`.",
  },
  {
    id: 'bash-adv-134',
    round: 10,
    roundTitle: 'Round 10 — Advanced Bash, Subshells & Script Architecture',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is shell expansion in Bash?',
    expectedKeypoints: [
      'The process where Bash modifies command strings before executing them',
      'Includes brace expansion, tilde expansion, parameter expansion, command substitution, arithmetic expansion, word splitting, and pathname expansion (globbing)',
    ],
    modelAnswer:
      "Shell expansion is the order of operations by which Bash scans and expands tokens before passing arguments to commands. The order of expansion is:\n1. Brace expansion: `mkdir -p project/{src,bin,doc}`\n2. Tilde expansion: `~` -> `/home/user`\n3. Parameter & variable expansion: `$VAR`\n4. Command substitution: `$(cmd)`\n5. Arithmetic expansion: `$(( 2 + 2 ))`\n6. Word splitting\n7. Pathname expansion (globbing): `*.log`",
  },
  {
    id: 'bash-adv-135',
    round: 10,
    roundTitle: 'Round 10 — Advanced Bash, Subshells & Script Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is wildcard / globbing in Bash?',
    expectedKeypoints: [
      'Pattern matching using special characters to match file and path names',
      '`*` matches zero or more characters',
      '`?` matches exactly one character',
      '`[abc]` or `[0-9]` matches any character within the brackets',
    ],
    modelAnswer:
      "Globbing is filename expansion using wildcard characters:\n- `*`: Matches any string of characters (e.g. `*.json`).\n- `?`: Matches any single character (e.g. `file?.txt`).\n- `[0-9]`: Matches any single character in a specified range or set.\n- `**`: Recursive globbing (when `shopt -s globstar` is enabled).",
  },
  {
    id: 'bash-adv-136',
    round: 10,
    roundTitle: 'Round 10 — Advanced Bash, Subshells & Script Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are quotes in Bash?',
    expectedKeypoints: [
      'Quoting mechanisms used to remove the special meaning of characters or words to the shell',
      'Types: Single quotes `\' \'`, Double quotes `" "`, Backslash `\\\\`',
    ],
    modelAnswer:
      "Quotes control how Bash interprets special characters, whitespace, and variable expansions:\n- Single quotes (`' '`): Strong/literal quoting. Prevents ALL expansions.\n- Double quotes (`\" \"`): Weak quoting. Preserves whitespace but permits variable expansions (`$VAR`), command substitutions (`$(cmd)`), and arithmetic (`$(( ))`).\n- Backslash (`\\`): Escapes the single immediate following character.",
  },
  {
    id: 'bash-adv-137',
    round: 10,
    roundTitle: 'Round 10 — Advanced Bash, Subshells & Script Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Difference between single quotes and double quotes in Bash.',
    expectedKeypoints: [
      'Single quotes: Preserve literal value of every character inside; no `$var` or `$(cmd)` expansion',
      'Double quotes: Allow variable expansion `$var`, command substitution `$(cmd)`, and arithmetic, while preserving spaces',
    ],
    modelAnswer:
      "- **Single Quotes (`'...'`)**: Everything is treated as a pure literal string. No variables or command substitutions are expanded:\n  `echo '$USER'` prints literally `$USER`.\n- **Double Quotes (`\"...\"`)**: Expands variables and command substitutions while preserving spaces:\n  `echo \"$USER\"` prints the logged-in username (e.g., `ubuntu`).",
  },
  {
    id: 'bash-adv-138',
    round: 10,
    roundTitle: 'Round 10 — Advanced Bash, Subshells & Script Architecture',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is escaping in Bash?',
    expectedKeypoints: [
      'Using the backslash character `\\` to strip the special shell meaning from the following character',
    ],
    modelAnswer:
      "Escaping is the act of prefixing a special character with a backslash `\\` so the shell treats it as a literal character rather than an instruction:\n```bash\necho \"The price is \\$100\"\n# Prints: The price is $100\n```",
  },
  {
    id: 'bash-adv-139',
    round: 10,
    roundTitle: 'Round 10 — Advanced Bash, Subshells & Script Architecture',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a here document (`<<EOF`)?',
    expectedKeypoints: [
      'A type of I/O redirection that feeds a multi-line block of text directly into a command standard input',
      'Delimiter word (often `EOF` or `END`) marks the beginning and end of the block',
      'Quoting the delimiter (`<<\'EOF\'`) disables variable expansion',
    ],
    modelAnswer:
      "A Here Document (HereDoc) is a multi-line input redirection construct that feeds text into an interactive command or file without requiring multiple `echo` statements.\n```bash\ncat <<EOF > /etc/nginx/conf.d/app.conf\nserver {\n    listen 80;\n    server_name example.com;\n    root /var/www/html;\n}\nEOF\n```\nIf you quote the delimiter (`<<'EOF'`), variables inside will NOT be expanded.",
  },
  {
    id: 'bash-adv-140',
    round: 10,
    roundTitle: 'Round 10 — Advanced Bash, Subshells & Script Architecture',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is a here string (`<<<`) in Bash?',
    expectedKeypoints: [
      'Feeds a single string or variable expansion directly into a command standard input without needing an `echo ... |` pipe',
      'More lightweight than a pipeline subshell',
    ],
    modelAnswer:
      "A Here String (`<<<`) redirects a single string or variable directly into a command's standard input, eliminating the need to spawn a pipeline subshell with `echo |`.\n```bash\n# Instead of: echo \"$data\" | tr 'a-z' 'A-Z'\ntr 'a-z' 'A-Z' <<< \"$data\"\n\n# Count words in a variable:\nwc -w <<< \"This is an awesome sentence\"\n```",
  },

  // ==========================================
  // ROUND 11: TOP 20 FRESHER & CORE TECHNICAL ESSENTIALS
  // ==========================================
  {
    id: 'bash-top20-1',
    round: 11,
    roundTitle: 'Round 11 — Top 20 Fresher & Core Technical Essentials',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is Shell and what is Bash?',
    expectedKeypoints: [
      'Shell is the generic CLI interface to the OS kernel',
      'Bash (Bourne Again SHell) is the GNU implementation with tab-completion, history, and scripting extensions',
    ],
    modelAnswer:
      "A Shell is an interface program between user and OS kernel that interprets commands. Bash (Bourne Again Shell) is an open-source GNU implementation of the POSIX shell offering advanced command line editing, history, functions, and arrays.",
  },
  {
    id: 'bash-top20-2',
    round: 11,
    roundTitle: 'Round 11 — Top 20 Fresher & Core Technical Essentials',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Difference between Bash and Shell.',
    expectedKeypoints: [
      'Shell is the broad concept / POSIX standard specification (`/bin/sh`)',
      'Bash is a specific enhanced implementation (`/bin/bash`)',
    ],
    modelAnswer:
      "Shell is the generic specification (like `/bin/sh`), whereas Bash is a specific, superset implementation featuring advanced programmable completions, array types, `[[ ]]` test constructs, and history expansion.",
  },
  {
    id: 'bash-top20-3',
    round: 11,
    roundTitle: 'Round 11 — Top 20 Fresher & Core Technical Essentials',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is shell scripting?',
    expectedKeypoints: [
      'Writing automated batches of commands into an executable script file',
      'Includes loops, logic, conditionals, and error handling',
    ],
    modelAnswer:
      "Shell scripting is writing automated sequences of Linux commands inside an executable text file to perform system administration, file processing, and deployments automatically without manual intervention.",
  },
  {
    id: 'bash-top20-4',
    round: 11,
    roundTitle: 'Round 11 — Top 20 Fresher & Core Technical Essentials',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is the shebang?',
    expectedKeypoints: [
      '`#!/bin/bash` or `#!/usr/bin/env bash` on line 1',
      'Tells the OS kernel which binary should interpret this script file',
    ],
    modelAnswer:
      "The shebang (`#!`) is a magic number at the top of a script that specifies the path to the interpreter binary used by the kernel `execve` system call to execute the script.",
  },
  {
    id: 'bash-top20-5',
    round: 11,
    roundTitle: 'Round 11 — Top 20 Fresher & Core Technical Essentials',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do you execute a shell script?',
    expectedKeypoints: [
      'Method 1: `chmod +x script.sh && ./script.sh`',
      'Method 2: `bash script.sh`',
      'Method 3: `source script.sh` (in current environment)',
    ],
    modelAnswer:
      "1. Direct execution: `chmod +x script.sh` followed by `./script.sh`.\n2. Through interpreter: `bash script.sh`.\n3. Sourcing into current shell: `source script.sh` or `. script.sh`.",
  },
  {
    id: 'bash-top20-6',
    round: 11,
    roundTitle: 'Round 11 — Top 20 Fresher & Core Technical Essentials',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are environment variables?',
    expectedKeypoints: [
      'Variables exported to the process environment table inherited by child processes',
      'Examples: `$PATH`, `$USER`, `$HOME`',
    ],
    modelAnswer:
      "Environment variables are global variables maintained by the operating system and inherited by child processes to convey system paths, user identities, and runtime settings.",
  },
  {
    id: 'bash-top20-7',
    round: 11,
    roundTitle: 'Round 11 — Top 20 Fresher & Core Technical Essentials',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Explain `$0`, `$1`, `$@`, `$#`, and `$?`.',
    expectedKeypoints: [
      '`$0`: Script name',
      '`$1`: First argument',
      '`$@`: All arguments as separate quoted words',
      '`$#`: Total argument count',
      '`$?`: Exit status of last command (0=success)',
    ],
    modelAnswer:
      "- `$0`: Name or path of the script.\n- `$1`: First argument passed to script/function.\n- `$@`: All arguments preserved individually.\n- `$#`: Total count of arguments.\n- `$?`: Exit code of last executed command (0 is success).",
  },
  {
    id: 'bash-top20-8',
    round: 11,
    roundTitle: 'Round 11 — Top 20 Fresher & Core Technical Essentials',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between `echo` and `printf`.',
    expectedKeypoints: [
      '`echo` appends newline automatically; flags vary across platforms',
      '`printf` is POSIX standard with C-style format strings; requires explicit `\\n`',
    ],
    modelAnswer:
      "`echo` automatically appends a newline and has inconsistent flag support across Unix flavors. `printf` is POSIX compliant, supports format specifiers (`%s`, `%d`), and requires explicit `\\n` for newlines.",
  },
  {
    id: 'bash-top20-9',
    round: 11,
    roundTitle: 'Round 11 — Top 20 Fresher & Core Technical Essentials',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Explain input/output redirection.',
    expectedKeypoints: [
      'Standard streams: stdin (0), stdout (1), stderr (2)',
      'Input redirection `<` takes input from a file',
      'Output redirection `>` (overwrite) and `>>` (append) send output to a file',
    ],
    modelAnswer:
      "I/O redirection routes standard streams (stdin 0, stdout 1, stderr 2). Input redirection (`< file`) feeds file contents into a command. Output redirection (`> file` or `>> file`) writes or appends standard output to a file.",
  },
  {
    id: 'bash-top20-10',
    round: 11,
    roundTitle: 'Round 11 — Top 20 Fresher & Core Technical Essentials',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What is a pipe (`|`)?',
    expectedKeypoints: [
      'Connects stdout of one process to stdin of another process in a concurrent pipeline',
    ],
    modelAnswer:
      "A pipe (`|`) feeds the output (stdout) of the preceding command directly into the input (stdin) of the succeeding command, enabling powerful compositional workflows like `ps aux | grep node`.",
  },
  {
    id: 'bash-top20-11',
    round: 11,
    roundTitle: 'Round 11 — Top 20 Fresher & Core Technical Essentials',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Difference between `>` and `>>`.',
    expectedKeypoints: [
      '`>` overwrites existing file contents',
      '`>>` appends to the end of the file without deleting existing data',
    ],
    modelAnswer:
      "`>` creates or overwrites the target file, discarding any existing content. `>>` creates or appends to the end of the file, preserving existing data.",
  },
  {
    id: 'bash-top20-12',
    round: 11,
    roundTitle: 'Round 11 — Top 20 Fresher & Core Technical Essentials',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'How do `if-else` statements work?',
    expectedKeypoints: [
      'Evaluates command exit code (0 is true)',
      'Syntax: `if [ condition ]; then ... elif [ condition ]; then ... else ... fi`',
    ],
    modelAnswer:
      "`if-else` evaluates condition expressions or command exit codes. If exit code is 0 (success), `then` block executes; otherwise execution branches to `elif`, `else`, or exits at `fi`.",
  },
  {
    id: 'bash-top20-13',
    round: 11,
    roundTitle: 'Round 11 — Top 20 Fresher & Core Technical Essentials',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Explain `for`, `while`, and `until` loops.',
    expectedKeypoints: [
      '`for`: Iterates through a fixed set of items or ranges',
      '`while`: Repeats as long as condition evaluates to TRUE',
      '`until`: Repeats as long as condition evaluates to FALSE',
    ],
    modelAnswer:
      "- `for`: Iterates through a fixed sequence, array, or range of elements.\n- `while`: Continues looping while the test condition returns 0 (true).\n- `until`: Continues looping while the condition is non-zero (false), stopping once it becomes true.",
  },
  {
    id: 'bash-top20-14',
    round: 11,
    roundTitle: 'Round 11 — Top 20 Fresher & Core Technical Essentials',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are functions in Bash?',
    expectedKeypoints: [
      'Modular named blocks of commands run in current shell process',
      'Declared as `func_name() { ... }`',
      'Use `local` for scoped variables',
    ],
    modelAnswer:
      "Functions in Bash group reusable code blocks under a name. They execute in the current shell process, take positional arguments `$1..$n`, and return numeric status codes via `return`.",
  },
  {
    id: 'bash-top20-15',
    round: 11,
    roundTitle: 'Round 11 — Top 20 Fresher & Core Technical Essentials',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What are `grep`, `sed`, and `awk`?',
    expectedKeypoints: [
      'The classic Linux text triad: grep for filtering, sed for stream substitution, awk for column extraction & reporting',
    ],
    modelAnswer:
      "`grep` is for pattern searching and filtering lines. `sed` is a stream editor for find-and-replace transformations. `awk` is a columnar pattern-processing programming language for data extraction and calculations.",
  },
  {
    id: 'bash-top20-16',
    round: 11,
    roundTitle: 'Round 11 — Top 20 Fresher & Core Technical Essentials',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is `chmod` and what does `chmod 755` mean?',
    expectedKeypoints: [
      '`chmod` changes file permissions',
      '755 = Owner (rwx = 7), Group (r-x = 5), Others (r-x = 5)',
    ],
    modelAnswer:
      "`chmod` modifies access permissions. `chmod 755` grants read, write, and execute (`rwx` = 4+2+1=7) to the owner, and read and execute (`r-x` = 4+0+1=5) to group and others.",
  },
  {
    id: 'bash-top20-17',
    round: 11,
    roundTitle: 'Round 11 — Top 20 Fresher & Core Technical Essentials',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'What are processes and PIDs?',
    expectedKeypoints: [
      'Process: Active executing program instance in memory',
      'PID: Unique numeric identifier assigned to each process by the kernel',
    ],
    modelAnswer:
      "A process is a program in execution occupying system RAM and resources. The Process ID (PID) is a unique integer assigned by the kernel to track and control the process.",
  },
  {
    id: 'bash-top20-18',
    round: 11,
    roundTitle: 'Round 11 — Top 20 Fresher & Core Technical Essentials',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Difference between foreground and background processes.',
    expectedKeypoints: [
      'Foreground: Takes over terminal input; user must wait for completion',
      'Background (with `&`): Runs asynchronously without blocking terminal input',
    ],
    modelAnswer:
      "A foreground process holds terminal control and waits for completion before showing another prompt. A background process (`&`) runs asynchronously in the background, allowing the user to immediately enter more commands.",
  },
  {
    id: 'bash-top20-19',
    round: 11,
    roundTitle: 'Round 11 — Top 20 Fresher & Core Technical Essentials',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'What is command substitution?',
    expectedKeypoints: [
      'Replaces a command with its standard output using `$(command)` syntax',
    ],
    modelAnswer:
      "Command substitution (`$(command)`) runs a command in a subshell and substitutes the standard output of that command in place of the call, e.g., `LOG_FILE=\"backup_$(date +%F).tar.gz\"`.",
  },
  {
    id: 'bash-top20-20',
    round: 11,
    roundTitle: 'Round 11 — Top 20 Fresher & Core Technical Essentials',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Difference between `source` and executing a script.',
    expectedKeypoints: [
      'Executing (`./script.sh`) runs inside an isolated child subshell',
      '`source script.sh` runs commands in the CURRENT active shell process, retaining exported variables and directory changes',
    ],
    modelAnswer:
      "Executing `./script.sh` spawns a child subshell whose variables vanish on exit. `source script.sh` (or `. script.sh`) executes commands in the current shell session, keeping environment variables and functions intact.",
  },

  // ==========================================
  // ROUND 12: PRACTICAL SHELL SCRIPTING CODING CHALLENGES (20 COMPLETE SCRIPTS)
  // ==========================================
  {
    id: 'bash-code-1',
    round: 12,
    roundTitle: 'Round 12 — Practical Shell Scripting Coding Challenges',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Write a script to check whether a number is even or odd.',
    expectedKeypoints: [
      'Accept number from input or argument',
      'Use modulo operator `%` within `$((num % 2))`',
      'Conditional check for 0 or 1',
    ],
    modelAnswer:
      "The script uses arithmetic expansion with the modulo operator (`$((num % 2))`). If the remainder is 0, the number is even; otherwise, it is odd.",
    codeSnippet:
      "#!/bin/bash\nread -p \"Enter a number: \" num\n\nif (( num % 2 == 0 )); then\n  echo \"$num is Even\"\nelse\n  echo \"$num is Odd\"\nfi",
  },
  {
    id: 'bash-code-2',
    round: 12,
    roundTitle: 'Round 12 — Practical Shell Scripting Coding Challenges',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Write a script to check whether a number is prime.',
    expectedKeypoints: [
      'Handle numbers <= 1 (not prime)',
      'Loop from 2 up to sqrt(n) or n/2',
      'Check if any divisor gives remainder 0',
    ],
    modelAnswer:
      "The script checks whether a number is prime by verifying that no integer between 2 and `num / 2` divides the input evenly.",
    codeSnippet:
      "#!/bin/bash\nread -p \"Enter an integer: \" n\n\nif [ \"$n\" -le 1 ]; then\n  echo \"$n is NOT a prime number\"\n  exit 0\nfi\n\nis_prime=1\nfor (( i=2; i*i<=n; i++ )); do\n  if (( n % i == 0 )); then\n    is_prime=0\n    break\n  fi\ndone\n\nif [ $is_prime -eq 1 ]; then\n  echo \"$n is a Prime number\"\nelse\n  echo \"$n is NOT a prime number\"\nfi",
  },
  {
    id: 'bash-code-3',
    round: 12,
    roundTitle: 'Round 12 — Practical Shell Scripting Coding Challenges',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Write a script to find factorial.',
    expectedKeypoints: [
      'Initialize fact=1',
      'Loop from 1 to n multiplying fact',
      'Handle 0! = 1',
    ],
    modelAnswer:
      "The script computes factorial iteratively using an accumulator variable initialized to 1.",
    codeSnippet:
      "#!/bin/bash\nread -p \"Enter a non-negative number: \" n\nfact=1\n\nfor (( i=1; i<=n; i++ )); do\n  fact=$(( fact * i ))\ndone\n\necho \"Factorial of $n is: $fact\"",
  },
  {
    id: 'bash-code-4',
    round: 12,
    roundTitle: 'Round 12 — Practical Shell Scripting Coding Challenges',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Write a script to generate Fibonacci series.',
    expectedKeypoints: [
      'Initialize a=0, b=1',
      'Loop N times, print a, update next=a+b, a=b, b=next',
    ],
    modelAnswer:
      "The script prints the first N terms of the Fibonacci sequence starting with 0 and 1.",
    codeSnippet:
      "#!/bin/bash\nread -p \"Enter number of terms: \" n\na=0\nb=1\n\necho -n \"Fibonacci Series: \"\nfor (( i=0; i<n; i++ )); do\n  echo -n \"$a \"\n  fn=$((a + b))\n  a=$b\n  b=$fn\ndone\necho \"\"",
  },
  {
    id: 'bash-code-5',
    round: 12,
    roundTitle: 'Round 12 — Practical Shell Scripting Coding Challenges',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Write a script to reverse a number.',
    expectedKeypoints: [
      'Extract last digit using `% 10`',
      'Append digit to reversed accumulator `rev = rev * 10 + digit`',
      'Integer divide number by 10 `num = num / 10`',
    ],
    modelAnswer:
      "The script reverses the digits of an integer using arithmetic modulo and integer division.",
    codeSnippet:
      "#!/bin/bash\nread -p \"Enter an integer: \" num\nrev=0\ntemp=$num\n\nwhile [ $temp -gt 0 ]; do\n  rem=$(( temp % 10 ))\n  rev=$(( rev * 10 + rem ))\n  temp=$(( temp / 10 ))\ndone\n\necho \"Reversed number of $num is: $rev\"",
  },
  {
    id: 'bash-code-6',
    round: 12,
    roundTitle: 'Round 12 — Practical Shell Scripting Coding Challenges',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Write a script to check whether a string is palindrome.',
    expectedKeypoints: [
      'Reverse string using `rev` command or loop',
      'Compare original string with reversed string',
    ],
    modelAnswer:
      "The script checks whether a string reads identically forward and backward using the Linux `rev` utility.",
    codeSnippet:
      "#!/bin/bash\nread -p \"Enter a string: \" str\nrev_str=$(echo \"$str\" | rev)\n\nif [ \"$str\" == \"$rev_str\" ]; then\n  echo \"'$str' is a Palindrome\"\nelse\n  echo \"'$str' is NOT a Palindrome\"\nfi",
  },
  {
    id: 'bash-code-7',
    round: 12,
    roundTitle: 'Round 12 — Practical Shell Scripting Coding Challenges',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Write a script to find the largest of three numbers.',
    expectedKeypoints: [
      'Read 3 numbers',
      'Compare using `-ge` or `(( a >= b ))`',
      'Print maximum value',
    ],
    modelAnswer:
      "The script compares three numbers using nested or logical conditions to identify the largest value.",
    codeSnippet:
      "#!/bin/bash\nread -p \"Enter three numbers separated by space: \" a b c\n\nif (( a >= b && a >= c )); then\n  max=$a\nelif (( b >= a && b >= c )); then\n  max=$b\nelse\n  max=$c\nfi\n\necho \"The largest number is: $max\"",
  },
  {
    id: 'bash-code-8',
    round: 12,
    roundTitle: 'Round 12 — Practical Shell Scripting Coding Challenges',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Write a script to count lines in a file.',
    expectedKeypoints: [
      'Check file exists with `[ -f "$file" ]`',
      'Use `wc -l < "$file"` to print line count without filename',
    ],
    modelAnswer:
      "The script verifies file existence and uses `wc -l < file` to output line count cleanly.",
    codeSnippet:
      "#!/bin/bash\nFILE=\"$1\"\n\nif [ ! -f \"$FILE\" ]; then\n  echo \"Error: File '$FILE' does not exist.\"\n  exit 1\nfi\n\nlines=$(wc -l < \"$FILE\")\necho \"File '$FILE' contains $lines lines.\"",
  },
  {
    id: 'bash-code-9',
    round: 12,
    roundTitle: 'Round 12 — Practical Shell Scripting Coding Challenges',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Write a script to count words in a file.',
    expectedKeypoints: [
      'Check file existence',
      'Use `wc -w < "$file"` to count words',
    ],
    modelAnswer:
      "The script uses `wc -w` to compute the total word count of a target file.",
    codeSnippet:
      "#!/bin/bash\nFILE=\"$1\"\n\nif [ ! -f \"$FILE\" ]; then\n  echo \"Usage: $0 <filename>\"\n  exit 1\nfi\n\nwords=$(wc -w < \"$FILE\")\necho \"File '$FILE' contains $words words.\"",
  },
  {
    id: 'bash-code-10',
    round: 12,
    roundTitle: 'Round 12 — Practical Shell Scripting Coding Challenges',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Write a script to count characters in a file.',
    expectedKeypoints: [
      'Use `wc -m < "$file"` for characters or `wc -c` for bytes',
    ],
    modelAnswer:
      "The script uses `wc -m` to count Unicode characters in the specified file.",
    codeSnippet:
      "#!/bin/bash\nFILE=\"$1\"\n\nif [ ! -f \"$FILE\" ]; then\n  echo \"Usage: $0 <filename>\"\n  exit 1\nfi\n\nchars=$(wc -m < \"$FILE\")\necho \"File '$FILE' contains $chars characters.\"",
  },
  {
    id: 'bash-code-11',
    round: 12,
    roundTitle: 'Round 12 — Practical Shell Scripting Coding Challenges',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Write a script to find a particular word in a file.',
    expectedKeypoints: [
      'Use `grep -n` to show matching lines with line numbers',
      'Check exit code `$?` to report if found or not',
    ],
    modelAnswer:
      "The script searches for a target keyword in a file and prints matching line numbers.",
    codeSnippet:
      "#!/bin/bash\nWORD=\"$1\"\nFILE=\"$2\"\n\nif [ -z \"$WORD\" ] || [ ! -f \"$FILE\" ]; then\n  echo \"Usage: $0 <word> <file>\"\n  exit 1\nfi\n\nif grep -qiw \"$WORD\" \"$FILE\"; then\n  echo \"Found occurrences of '$WORD' in $FILE:\"\n  grep -niw \"$WORD\" \"$FILE\"\nelse\n  echo \"The word '$WORD' was not found in $FILE.\"\nfi",
  },
  {
    id: 'bash-code-12',
    round: 12,
    roundTitle: 'Round 12 — Practical Shell Scripting Coding Challenges',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Write a script to find all `.txt` files in a directory.',
    expectedKeypoints: [
      'Use `find "$DIR" -maxdepth 1 -name "*.txt"` or recursive `find`',
      'Handle empty directories cleanly',
    ],
    modelAnswer:
      "The script lists all `.txt` files located in a specified target directory.",
    codeSnippet:
      "#!/bin/bash\nTARGET_DIR=\"${1:-.}\"\n\nif [ ! -d \"$TARGET_DIR\" ]; then\n  echo \"Directory '$TARGET_DIR' does not exist.\"\n  exit 1\nfi\n\necho \"Text files in '$TARGET_DIR':\"\nfind \"$TARGET_DIR\" -type f -name \"*.txt\"",
  },
  {
    id: 'bash-code-13',
    round: 12,
    roundTitle: 'Round 12 — Practical Shell Scripting Coding Challenges',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Write a script to check whether a file exists.',
    expectedKeypoints: [
      'Use `[ -f "$file" ]` condition check',
    ],
    modelAnswer:
      "The script verifies whether a specific file exists on disk and is a regular file.",
    codeSnippet:
      "#!/bin/bash\nread -p \"Enter file path: \" filepath\n\nif [ -f \"$filepath\" ]; then\n  echo \"File '$filepath' exists! Size: $(ls -lh \"$filepath\" | awk '{print $5}')\"\nelse\n  echo \"File '$filepath' does NOT exist.\"\nfi",
  },
  {
    id: 'bash-code-14',
    round: 12,
    roundTitle: 'Round 12 — Practical Shell Scripting Coding Challenges',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Write a script to check whether a directory exists.',
    expectedKeypoints: [
      'Use `[ -d "$dir" ]` condition check',
    ],
    modelAnswer:
      "The script checks if a folder exists and offers to create it if missing.",
    codeSnippet:
      "#!/bin/bash\nDIR=\"$1\"\n\nif [ -z \"$DIR\" ]; then\n  echo \"Usage: $0 <directory_path>\"\n  exit 1\nfi\n\nif [ -d \"$DIR\" ]; then\n  echo \"Directory '$DIR' exists.\"\nelse\n  echo \"Directory '$DIR' does not exist.\"\nfi",
  },
  {
    id: 'bash-code-15',
    round: 12,
    roundTitle: 'Round 12 — Practical Shell Scripting Coding Challenges',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Write a script to rename multiple files.',
    expectedKeypoints: [
      'Loop over files matching pattern',
      'Use parameter expansion or `sed` to replace prefix/suffix',
      'Use `mv` to rename',
    ],
    modelAnswer:
      "The script renames all `.txt` files in a folder to `.bak` files using Bash parameter expansion.",
    codeSnippet:
      "#!/bin/bash\nfor file in *.txt; do\n  [ -e \"$file\" ] || continue\n  new_name=\"${file%.txt}.bak\"\n  mv \"$file\" \"$new_name\"\n  echo \"Renamed: $file -> $new_name\"\ndone",
  },
  {
    id: 'bash-code-16',
    round: 12,
    roundTitle: 'Round 12 — Practical Shell Scripting Coding Challenges',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Write a script to find duplicate lines in a file.',
    expectedKeypoints: [
      'Sort file with `sort`',
      'Pipe to `uniq -d` (display duplicates) or `uniq -c` (with counts)',
    ],
    modelAnswer:
      "The script identifies duplicate lines by sorting the input file and piping to `uniq -d`.",
    codeSnippet:
      "#!/bin/bash\nFILE=\"$1\"\n\nif [ ! -f \"$FILE\" ]; then\n  echo \"Usage: $0 <filename>\"\n  exit 1\nfi\n\necho \"Duplicate lines with occurrences:\"\nsort \"$FILE\" | uniq -c | awk '$1 > 1 {print $0}'",
  },
  {
    id: 'bash-code-17',
    round: 12,
    roundTitle: 'Round 12 — Practical Shell Scripting Coding Challenges',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Write a script to display the top 10 largest files.',
    expectedKeypoints: [
      'Use `find` or `du -ah`',
      'Sort numerically in reverse order with `sort -rh`',
      'Take first 10 with `head -n 10`',
    ],
    modelAnswer:
      "The script finds and lists the 10 largest files in a given directory.",
    codeSnippet:
      "#!/bin/bash\nTARGET_DIR=\"${1:-.}\"\n\necho \"Top 10 largest files in '$TARGET_DIR':\"\nfind \"$TARGET_DIR\" -type f -exec du -h {} + 2>/dev/null | sort -rh | head -n 10",
  },
  {
    id: 'bash-code-18',
    round: 12,
    roundTitle: 'Round 12 — Practical Shell Scripting Coding Challenges',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Write a script to monitor whether a process is running.',
    expectedKeypoints: [
      'Use `pgrep -x "$process_name"`',
      'Check exit status and report or restart service',
    ],
    modelAnswer:
      "The script monitors whether a critical daemon (e.g. `nginx`) is running, outputting an alert if stopped.",
    codeSnippet:
      "#!/bin/bash\nPROCESS=\"${1:-nginx}\"\n\nif pgrep -x \"$PROCESS\" > /dev/null; then\n  echo \"[OK] Process '$PROCESS' is active and running (PID: $(pgrep -d, -x \"$PROCESS\")).\"\nelse\n  echo \"[ALERT] Process '$PROCESS' is NOT running!\"\n  # Optional: systemctl restart \"$PROCESS\"\nfi",
  },
  {
    id: 'bash-code-19',
    round: 12,
    roundTitle: 'Round 12 — Practical Shell Scripting Coding Challenges',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'Write a script to back up a directory.',
    expectedKeypoints: [
      'Generate timestamped archive name using `date +%Y%m%d_%H%M%S`',
      'Create `.tar.gz` archive with `tar -czf`',
      'Verify archive creation and print file size',
    ],
    modelAnswer:
      "The script compresses and archives a source folder with a clean ISO timestamp.",
    codeSnippet:
      "#!/bin/bash\nSOURCE_DIR=\"$1\"\nBACKUP_DIR=\"${2:-/tmp/backups}\"\n\nif [ ! -d \"$SOURCE_DIR\" ]; then\n  echo \"Usage: $0 <source_directory> [backup_destination]\"\n  exit 1\nfi\n\nmkdir -p \"$BACKUP_DIR\"\nTIMESTAMP=$(date +\"%Y%m%d_%H%M%S\")\nARCHIVE_NAME=\"$(basename \"$SOURCE_DIR\")_backup_${TIMESTAMP}.tar.gz\"\nDEST_FILE=\"${BACKUP_DIR}/${ARCHIVE_NAME}\"\n\necho \"Archiving $SOURCE_DIR -> $DEST_FILE...\"\ntar -czf \"$DEST_FILE\" -C \"$(dirname \"$SOURCE_DIR\")\" \"$(basename \"$SOURCE_DIR\")\"\n\nif [ $? -eq 0 ]; then\n  echo \"Backup successful! Size: $(du -h \"$DEST_FILE\" | cut -f1)\"\nelse\n  echo \"Backup failed!\"\n  exit 1\nfi",
  },
  {
    id: 'bash-code-20',
    round: 12,
    roundTitle: 'Round 12 — Practical Shell Scripting Coding Challenges',
    category: 'Technical',
    difficulty: 'Advanced',
    question: 'Write a script to display disk usage and warn when it exceeds a limit.',
    expectedKeypoints: [
      'Inspect `df -h` or `df -P` for filesystem capacity',
      'Extract percentage number using `awk`',
      'Compare against threshold limit (e.g. 80%) and print warning message',
    ],
    modelAnswer:
      "The script checks root filesystem disk space percentage and prints an urgent warning if usage exceeds a specified threshold (e.g. 80%).",
    codeSnippet:
      "#!/bin/bash\nTHRESHOLD=80\n\n# Check root partition usage\nUSAGE=$(df / | awk 'NR==2 {gsub(\"%\", \"\", $5); print $5}')\n\necho \"Current root partition disk usage: ${USAGE}%\"\n\nif [ \"$USAGE\" -ge \"$THRESHOLD\" ]; then\n  echo \"[WARNING] Disk usage on / has reached ${USAGE}%! Threshold is ${THRESHOLD}%.\"\n  # Send notification, log to syslog, or trigger alert\nelse\n  echo \"[OK] Disk space is healthy.\"\nfi",
  },
];
