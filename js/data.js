// ---------------------------------------------------------------------------
// Single source of truth for everything about you.
// Edit this file to update the portfolio — commands, files and man pages are
// generated from it.
// ---------------------------------------------------------------------------

window.PORTFOLIO = {
  user: {
    username: 'vertigo',
    hostname: 'vfos',
    name: 'Henrique Carvalho',
    alias: 'Vertigo',
    handle: 'VertigoFromOuterSpace',
    role: 'Cybersecurity student',
    tagline: 'Penetration testing · Web & AI application security',
    location: 'Brazil',
    email: 'justhenriquecarvalho@gmail.com',
    github: 'https://github.com/VertigoFromOuterSpace',
    site: 'https://vertigofromouterspace.github.io/vertigo.github.io/',
    shell: '/bin/vsh',
    osName: 'VertigoOS'
  },

  banner: `░█░█░█▀▀░█▀▄░▀█▀░▀█▀░█▀▀░█▀█░█▀▀░█▀█░█▀▀
░▀▄▀░█▀▀░█▀▄░░█░░░█░░█░█░█░█░█▀▀░█░█░▀▀█
░░▀░░▀▀▀░▀░▀░░▀░░▀▀▀░▀▀▀░▀▀▀░▀░░░▀▀▀░▀▀▀`,

  suggestions: ['about', 'projects', 'skills', 'tree ~', 'neofetch', 'contact', 'help'],

  // Public, non-sensitive personal details used for personality in system commands.
  interests: {
    playing: 'Dark Souls, Elden Ring (perseverance & patience)',
    reading: 'e-books, manuals, and whatever rabbit hole opens next',
    building: 'Rust tools, security experiments, and this terminal',
    designing: 'a game where magic is utility, not combat'
  },

  // Little personal notes printed by hardware/system commands.
  quips: {
    free: "Plenty of free memory here — and after work, I'll have more space. Mostly in my head, but still.",
    df: 'Most of this disk is Rust build artifacts, e-books, and screenshots of things worth investigating.',
    ps: 'Some background jobs never show up in ps: curiosity, side projects, and one more idea.',
    uptime: "Load average in real life: curiosity, side projects, and whatever I'm trying to break ethically.",
    lscpu: 'CPU: mostly used for compiling Rust and wondering how many tabs are too many.',
    lsblk: 'Most of the disk is books, game saves, and Rust targets. Some things never change.',
    sensors: 'Temperature check: warm while compiling Rust, warmer in a boss fight.',
    neofetch: 'If it can be automated, rewritten in Rust, or tested for weaknesses, I am probably interested.',
    ping: 'Latency is low; curiosity is high.',
    sudo: 'Nice try. Root is reserved for sudo hire-me.'
  },

  fortunes: [
    'The best way to learn security is to break things you own.',
    'There is no patch for human curiosity.',
    'Rust: mistakes are caught before they ship.',
    'Simple systems are easier to reason about — and to secure.',
    'Try `cat projects/*.md | grep -i rust` to see this shell in action.',
    'Hidden files exist. Try `ls -la`.',
    'Type `sudo hire-me` and see what happens.',
    'Dark Souls taught me perseverance; Linux taught me patience.',
    'Patience is a stat you level up in Dark Souls — and in debugging.',
    'A good spell solves a problem; it does not always need to win a fight.',
    'After work, I will have more space. Until then: `free`.',
    'Currently accepting: interesting problems, Rust, and good e-books.'
  ]
};

window.PORTFOLIO.projects = [
  {
    slug: 'llm-playground',
    name: 'LLM-Playground',
    language: 'JavaScript / CSS',
    year: '2025',
    status: 'Active',
    repo: 'https://github.com/VertigoFromOuterSpace/LLM-Playground',
    summary: 'Interactive playground for testing prompt injection techniques against LLMs.',
    body: [
      'A web playground for testing prompt injection techniques against large language models.',
      '',
      'How different attacks can make an LLM break its original rules — and what that means for application security.',
      '',
      'Highlights:',
      '- Uses the Gemini Flash API by default; can be pointed at other models',
      '- Demonstrates multiple prompt injection attack styles',
      '- Scoring and verification are still being improved'
    ].join('\n')
  },
  {
    slug: 'dark-souls-buddy',
    name: 'DarkSoulsBuddy',
    language: 'Python',
    year: '2025',
    status: 'Stable',
    repo: 'https://github.com/VertigoFromOuterSpace/DarkSoulsBuddy',
    summary: 'A small desktop companion that sits in the corner of your screen and gives useful tips while you play Dark Souls.',
    body: [
      'A little friend that lives in the corner of your screen and gives you tips from time to time.',
      '',
      'Highlights:',
      '- Written in Python',
      '- Folder and file layout designed for easy customization',
      '- Planned rewrite in Rust in the future'
    ].join('\n')
  },
  {
    slug: 'grimoir',
    name: 'Grimoir',
    language: 'Rust',
    year: '2026',
    status: 'Active',
    repo: 'https://github.com/VertigoFromOuterSpace/Grimoir',
    summary: 'My alternative to Foliate — an e-book reader written in Rust.',
    body: [
      'An e-book reader written in Rust, built as an alternative to Foliate.',
      '',
      'Highlights:',
      '- Rust systems programming',
      '- Reading / e-book tooling for Linux',
      '- Work in progress'
    ].join('\n')
  },
  {
    slug: 'btrp',
    name: 'BTRP (Better Print)',
    language: 'Rust',
    year: '2026',
    status: 'Experimental',
    repo: 'https://github.com/VertigoFromOuterSpace/BTRP---Better-Print',
    summary: 'Better Print — a Rust utility experiment around terminal output.',
    body: [
      'A Rust utility experiment around "better print" — cleaner, friendlier terminal output.',
      '',
      'Highlights:',
      '- Rust CLI tooling',
      '- See the repository for current status and details'
    ].join('\n')
  },
  {
    slug: 'sitexss',
    name: 'SiteXSS',
    language: 'HTML',
    year: '2025',
    status: 'Educational',
    repo: 'https://github.com/VertigoFromOuterSpace/SiteXSS',
    summary: 'A simple sandbox site for understanding XSS and its dangers.',
    body: [
      'A simple site created to understand cross-site scripting (XSS) and its dangers in practice.',
      '',
      'Highlights:',
      '- Hands-on exploration of XSS behavior',
      '- Web security fundamentals',
      '- Pair with `notes/xss.md` in this filesystem'
    ].join('\n')
  },
  {
    slug: 'ds3-damage-reduction',
    name: 'DS3DamageReduction',
    language: 'Python',
    year: '2023',
    status: 'Complete',
    repo: 'https://github.com/VertigoFromOuterSpace/DS3DamageReduction',
    summary: 'Dark Souls 3 damage reduction calculator — built to make build planning easier.',
    body: [
      'A damage reduction calculator for Dark Souls 3, built to make my own build planning easier.',
      '',
      'Highlights:',
      '- Python',
      '- Practical tool built to solve a personal problem',
      '- One of my earliest public projects'
    ].join('\n')
  },
  {
    slug: 'terminal-portfolio',
    name: 'vertigo.github.io',
    language: 'JavaScript / HTML / CSS',
    year: '2025 — now',
    status: 'Active',
    repo: 'https://github.com/VertigoFromOuterSpace/vertigo.github.io',
    summary: 'This interactive terminal portfolio — explore it like a tiny Linux machine.',
    body: [
      'The site you are using right now: a pure front-end terminal portfolio running on GitHub Pages.',
      '',
      'Highlights:',
      '- Virtual filesystem with tabs completion, pipes, redirection and persistent writes',
      '- 60+ Unix-like commands and manual pages',
      '- Profile data lives in a single file: js/data.js'
    ].join('\n')
  }
];

// ---------------------------------------------------------------------------
// Virtual filesystem — every file below is browsable from the terminal.
// ---------------------------------------------------------------------------

(function () {
  const u = window.PORTFOLIO.user;
  const projects = window.PORTFOLIO.projects;

  const projectList = projects.map((p, i) => {
    return `${String(i + 1).padStart(2, ' ')}. ${p.name} (${p.language}, ${p.year})\n` +
      `    ${p.summary}\n` +
      `    -> ~/projects/${p.slug}.md`;
  }).join('\n\n');

  function projectFile(p) {
    return `# ${p.name}

${p.summary}

- Language: ${p.language}
- Year: ${p.year}
- Status: ${p.status}
- Repository: ${p.repo}

## About

${p.body}
`;
  }

  const files = {
    '/home/vertigo/README.md': `# Hey, I'm ${u.name} — aka ${u.alias} (${u.handle})

${u.role} focused on ${u.tagline.toLowerCase()}.
This terminal is my portfolio: a small Linux-like machine you can explore.

## Start here

- cat about.md        Who I am
- cat skills.md       What I work with
- cat timeline.md     My journey so far
- ls projects/        Things I have built
- cat contact.md      How to reach me
- ls notes/           Short security notes
- cat .plan           What I am working on now

## Tips

- Tab completes commands and paths
- Up/Down arrows walk through command history
- Pipes and redirection work: cat projects/*.md | grep -i rust
- Use man <command> for manuals, help for the command list
- Writes persist in your browser; \`reset\` restores the filesystem
`,

    '/home/vertigo/about.md': `# About me

I'm ${u.name}, known online as ${u.alias} (${u.handle}).

I'm a ${u.role.toLowerCase()} specializing in penetration testing,
web application security and AI application security.

## Quick facts

- Name:      ${u.name} (${u.alias})
- Location:  ${u.location}
- Focus:     ${u.tagline}
- Languages: Rust, Python, JavaScript/TypeScript, HTML/CSS
- Daily driver: Linux
- Currently: building tools and breaking things (ethically)

## Beyond the keyboard

I like building tools around the things I enjoy — Dark Souls, Elden Ring,
reading e-books, and poking at how LLMs can be manipulated. I keep
sketching a game where magic is for utility rather than combat: long
journeys, hidden discoveries, and spells that help instead of hurt.
If it can be automated, rewritten in Rust, or tested for weaknesses,
I'm probably interested.

Try \`ls projects/\` or \`cat timeline.md\` next.
`,

    '/home/vertigo/skills.md': `# Skills

## Languages
- Rust         CLI tools and applications (Grimoir, BTRP)
- Python       Practical tooling (DarkSoulsBuddy, DS3DamageReduction)
- JavaScript   Interactive web apps (LLM-Playground, this terminal)
- HTML / CSS   Front-end and security demos (SiteXSS, LLM-Playground)
- TypeScript   Web development

## Security
- Penetration testing (web and network fundamentals)
- Web application security — XSS fundamentals (see SiteXSS)
- AI / LLM security — prompt injection testing (see LLM-Playground)
- Understanding attacker mindset and defense in depth

## Tools & Systems
- Linux — daily driver and main environment
- Git — version control
- REST APIs — integrating LLMs such as Gemini
- Actix-web — Rust web services
- Shell scripting and terminal tooling

See \`ls projects/\` for the evidence behind each skill.
`,

    '/home/vertigo/contact.md': `# Contact

- GitHub: ${u.github}
- Email:  ${u.email}
- Site:   ${u.site}

Want to talk about security, Rust, or an opportunity?
Send an email or open an issue on GitHub. You can also try \`open github\`.
`,

    '/home/vertigo/timeline.md': `# Journey

## 2023
- DS3DamageReduction — started publishing small Python tools that solve my own problems.

## 2025
- SiteXSS — diving into web security and XSS fundamentals.
- DarkSoulsBuddy — configurable Python desktop companion.
- LLM-Playground — exploring prompt injection against LLMs.
- First version of this terminal portfolio.

## 2026
- Grimoir — e-book reader experiment in Rust.
- BTRP — more Rust CLI tooling.
- Rebuilt the portfolio into a full virtual shell (the one you're using).
- Current focus: penetration testing, web & AI application security.
`,

    '/home/vertigo/notes/README.md': `# Notes

Short notes from things I am learning and building.

- xss.md               Cross-site scripting fundamentals (related: SiteXSS)
- prompt-injection.md  LLM prompt injection notes (related: LLM-Playground)
`,

    '/home/vertigo/notes/xss.md': `# XSS — cross-site scripting

XSS happens when untrusted input ends up in a page without proper
context-aware escaping, letting attacker-controlled markup or script
execute in the victim's browser.

Types:
- Reflected  — payload comes from the current request
- Stored     — payload is persisted server-side and served to others
- DOM-based  — client-side code writes untrusted data into the DOM

Defenses:
- Escape output according to context (HTML, attribute, URL, JS)
- Sanitize rich HTML with a allow-list library
- Content Security Policy (CSP)
- HttpOnly and SameSite cookies

Related project: SiteXSS — cat projects/sitexss.md
`,

    '/home/vertigo/notes/prompt-injection.md': `# Prompt injection

Prompt injection is manipulating an LLM through untrusted input so that
it ignores or bends its original instructions.

Types:
- Direct   — the user types the malicious instruction
- Indirect — the payload arrives through content the model reads
             (web pages, files, emails, tool output)

Defenses:
- Treat model output as untrusted input
- Limit tool permissions and validate every action
- Separate instructions from untrusted data
- Add human confirmation for sensitive operations
- There is no prompt-only silver bullet

Related project: LLM-Playground — cat projects/llm-playground.md
`,

    '/home/vertigo/projects/README.md': `# Projects

${projectList}

Each project has its own file here. Try \`cat projects/llm-playground.md\`
or \`less projects/dark-souls-buddy.md\`.
`,

    '/home/vertigo/.bashrc': `# ~/.bashrc — vsh (Vertigo Shell) configuration example

# Aliases
alias ll='ls -l'
alias la='ls -la'
alias cls='clear'

# Environment
export EDITOR=nano
export LANG=en_US.UTF-8

# Note: aliases actually used by vsh are stored in your browser.
# Type \`alias\` to list them.
`,

    '/home/vertigo/.profile': `# ~/.profile
export USER=${u.username}
export HOME=/home/${u.username}
export SHELL=/bin/vsh
export PATH=/bin:/usr/bin:/usr/local/bin
export PS1='${u.username}@${u.hostname}:\\w$ '
`,

    '/home/vertigo/.plan': `# What I'm working on now

- Deepening penetration testing and web security skills
- Exploring AI / LLM security and prompt injection
- Writing more Rust (Grimoir, BTRP)
- Rewriting DarkSoulsBuddy in Rust eventually
- Sketching a game about utility magic and long journeys
- Improving this terminal portfolio

"Sooner or later, your work speaks for you."
`,

    '/etc/hostname': `${u.hostname}\n`,

    '/etc/os-release': `NAME="${u.osName}"
VERSION="1.0 (web terminal)"
ID=vertigo
ID_LIKE=debian
PRETTY_NAME="${u.osName} 1.0"
HOME_URL="${u.site}"
SUPPORT_URL="${u.github}"
BUG_REPORT_URL="${u.github}/issues"
`,

    '/etc/motd': `Welcome to ${u.osName} — an interactive terminal portfolio.
Type 'help' for commands, or 'about' to start learning about me.
`,

    '/etc/passwd': `root:x:0:0:root:/root:/bin/vsh
${u.username}:x:1000:1000:${u.name}:/home/${u.username}:/bin/vsh
`,

    '/etc/shells': `/bin/vsh
/bin/bash
/bin/sh
`,

    '/tmp/README.txt': `This is a scratch directory. Files you create here persist in your
browser via localStorage. Run \`reset\` to restore the default filesystem.
`
  };

  projects.forEach((p) => {
    files[`/home/vertigo/projects/${p.slug}.md`] = projectFile(p);
  });

  window.PORTFOLIO_FILES = files;
})();
