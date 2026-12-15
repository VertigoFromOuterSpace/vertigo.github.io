// ---------------------------------------------------------------------------
// Single source of truth for everything about you.
// Edit this file to update the portfolio — terminal commands, virtual files
// and man pages are generated from it.
//
// NOTE: keep the links below in sync with index.html (or let terminal.js
// hydrate [data-link] elements from these values at load time).
// ---------------------------------------------------------------------------

window.PORTFOLIO = {
  user: {
    username: 'vertigo',
    hostname: 'vfos',
    name: 'Henrique Carvalho',
    legalName: 'Henrique Lopes Carvalho',
    alias: 'Vertigo',
    handle: 'VertigoFromOuterSpace',
    role: 'Security Engineer',
    tagline: 'Incident Response · Infrastructure & AI Security',
    company: 'ClasseTech',
    companyRole: 'Security Engineer (CISO)',
    location: 'Brazil',
    relocationStatus: 'Open to relocation to Europe',
    timezone: 'America/Sao_Paulo',
    email: 'justhenriquecarvalho@gmail.com',
    github: 'https://github.com/VertigoFromOuterSpace',
    // TODO: verify / replace with your exact LinkedIn profile URL.
    linkedin: 'https://www.linkedin.com/in/henrique-lopes-carvalho/',
    site: 'https://vertigofromouterspace.github.io/vertigo.github.io/',
    cv: 'https://vertigofromouterspace.github.io/vertigo.github.io/assets/Henrique-Carvalho-CV.pdf',
    shell: '/bin/vsh',
    osName: 'VertigoOS'
  },

  relocation: {
    status: 'Open to relocating to Europe',
    workAuthorization: 'Visa sponsorship required',
    currentLocation: 'Brazil',
    timezone: 'America/Sao_Paulo (UTC−3)',
    timezoneIana: 'America/Sao_Paulo',
    availability: 'Open to security engineering roles in Europe',
    languages: [
      { language: 'Portuguese', level: 'Native' },
      { language: 'English', level: 'Working proficiency' },
      { language: 'German', level: 'Beginner' }
    ]
  },

  education: {
    degree: 'Bachelor’s degree',
    institution: '',
    completed: 'August 2026'
  },

  // Quantified, public-safe proof points. No client names, secrets or live
  // vulnerability details belong here.
  proof: [
    {
      value: '12',
      label: 'AI assistants in production',
      detail: 'Built and operated 12 AI assistants in production across real workflows.'
    },
    {
      value: '138',
      label: 'rules in the security baseline',
      detail: 'Authored a 138-rule security standard for multi-branch infrastructure; public summary sanitized.'
    },
    {
      value: '28 / 9',
      label: 'domains / servers in pentest scope',
      detail: 'Black-box and gray-box web and infrastructure assessment across 28 domains and 9 servers. No client data published.'
    },
    {
      value: '1',
      label: 'production intrusion investigated',
      detail: 'Forensic analysis and reverse engineering of a production VoIP server compromise, including attack path and IOC reconstruction.'
    }
  ],

  experience: [
    {
      company: 'ClasseTech',
      role: 'Security Engineer (CISO)',
      period: '2026 — Present',
      location: 'Brazil',
      summary: 'Run security engineering at ClasseTech across incident response, infrastructure and AI systems.',
      highlights: [
        'Built and operated 12 AI assistants in production, covering automation and security-sensitive workflows.',
        'Led forensic analysis and reverse engineering of a production VoIP server intrusion; reconstructed the attack path and indicators of compromise.',
        'Authored a 138-rule security baseline for multi-branch infrastructure, turning recurring hardening checks into a repeatable standard (public details sanitized).',
        'Led black-box and gray-box web/infrastructure pentests across 28 domains and 9 servers, producing remediation-focused findings without exposing client data.'
      ]
    }
  ],

  // TODO: update url with the live Gumroad permalink after publishing the kit.
  shop: {
    name: 'Security Starter Kit',
    price: 49,
    priceLabel: '$49',
    currency: 'USD',
    url: 'https://vertigofromouterspace.gumroad.com/l/security-kit',
    summary: 'Practical security notes, checklists and templates for hardening web applications, infrastructure and AI assistants — distilled from real production work.',
    includes: [
      'Hardening checklists for web and infrastructure',
      'AI assistant / prompt-injection security notes',
      'Incident-response field notes and templates',
      'Instant download · one-time purchase on Gumroad'
    ],
    note: 'Client data, employer secrets and live credentials are not included.'
  },

  banner: `░█░█░█▀▀░█▀▄░▀█▀░▀█▀░█▀▀░█▀█░█▀▀░█▀█░█▀▀
░▀▄▀░█▀▀░█▀▄░░█░░░█░░█░█░█░█░█▀▀░█░█░▀▀█
░░▀░░▀▀▀░▀░▀░░▀░░▀▀▀░▀▀▀░▀▀▀░▀░░░▀▀▀░▀▀▀`,

  suggestions: ['about', 'resume', 'projects', 'relocation', 'shop', 'contact', 'neofetch', 'help'],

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
    'Need the short version? Type `resume`.',
    'Open to Europe? Type `relocation` or `open linkedin`.',
    'Dark Souls taught me perseverance; Linux taught me patience.',
    'Patience is a stat you level up in Dark Souls — and in debugging.',
    'A good spell solves a problem; it does not always need to win a fight.',
    'After work, I will have more space. Until then: `free`.',
    'Curious about the kit? Type `shop` or `open shop`.'
  ]
};

window.PORTFOLIO.projects = [
  {
    slug: 'llm-playground',
    name: 'LLM-Playground',
    language: 'JavaScript / CSS',
    year: '2025',
    updated: '2025-09-17',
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
    updated: '2025-09-05',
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
    slug: 'grimoire',
    name: 'Grimoire',
    language: 'Rust',
    year: '2026',
    updated: '2026-11-05',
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
    updated: '2026-10-27',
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
    updated: '2025-09-06',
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
    updated: '2023-09-12',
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
    updated: '2026-12-15',
    status: 'Active',
    repo: 'https://github.com/VertigoFromOuterSpace/vertigo.github.io',
    summary: 'This static-first portfolio with a tiny Linux-like terminal inside.',
    body: [
      'The site you are using right now: a readable static portfolio with an interactive terminal running on GitHub Pages.',
      '',
      'Highlights:',
      '- Virtual filesystem with tab completion, pipes, redirection and persistent writes',
      '- 70+ Unix-like commands and manual pages',
      '- Static page mirrors the terminal for recruiters, ATS, SEO and mobile',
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
  const relocation = window.PORTFOLIO.relocation;
  const education = window.PORTFOLIO.education;
  const experience = window.PORTFOLIO.experience;
  const shop = window.PORTFOLIO.shop;
  const proof = window.PORTFOLIO.proof;

  const UPDATED = Date.UTC(2026, 11, 15, 12, 0, 0);
  const times = {};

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

  const resumeText = `# ${u.legalName} — ${experience[0].role}

${u.email} · ${u.linkedin}
${u.github} · ${u.site}

## Summary

Security Engineer running security at ${u.company}. Hands-on across incident response and forensics,
infrastructure security and AI/LLM security. Graduated in ${education.completed}; open to relocating to Europe
with visa sponsorship required.

## Experience

### ${experience[0].role} — ${experience[0].company} (${experience[0].period})

${experience[0].highlights.map((h) => '- ' + h).join('\n')}

## Selected projects

- LLM-Playground — prompt injection playground for testing LLM guardrails (JavaScript, Gemini API)
- SiteXSS — hands-on sandbox for understanding cross-site scripting
- Grimoire — e-book reader written in Rust, an alternative to Foliate
- DarkSoulsBuddy — configurable Python desktop companion
- vertigo.github.io — static-first portfolio with a Unix-like terminal

## Skills

- Incident response & forensics, IOC reconstruction, reverse engineering
- Infrastructure security, hardening baselines, exposure review
- AI/LLM security, prompt injection testing, production AI assistants
- Web/API pentesting, XSS and application security fundamentals
- Rust, Python, JavaScript/TypeScript, Bash, Linux, Git, Nmap, Nuclei, curl

## Education

${education.degree}${education.institution ? ' — ' + education.institution : ''} · Graduated ${education.completed}

## Languages

Portuguese (native) · English (working proficiency) · German (beginner)

## Relocation

${relocation.status} · ${relocation.workAuthorization} · Timezone: ${relocation.timezone}

Download the PDF: ${u.cv}
Or from this terminal: open resume  (also: resume --pdf)
`;

  const files = {
    '/home/vertigo/README.md': `# Hey, I'm ${u.name} — aka ${u.alias} (${u.handle})

${u.role} at ${u.company} · ${u.tagline}
Based in ${u.location} · ${relocation.status} · ${relocation.workAuthorization}

This terminal is my portfolio: a small Linux-like machine you can explore.
The readable version of everything here lives on the main page.

## Start here

- resume              CV summary + PDF link
- cat about.md        Who I am
- cat skills.md       What I work with
- cat timeline.md     Experience and journey
- ls projects/        Things I have built
- cat relocation.md   Europe, languages and timezone
- cat contact.md      Email, LinkedIn, GitHub and shop
- shop                Security Starter Kit (${shop.priceLabel})
- ls notes/           Short security notes

## Tips

- Tab completes commands and paths
- Up/Down arrows walk through command history
- Pipes and redirection work: cat projects/*.md | grep -i rust
- Use man <command> for manuals, help for the command list
- Writes persist in your browser; \`reset\` restores the filesystem
`,

    '/home/vertigo/about.md': `# About me

I'm ${u.name}, known online as ${u.alias} (${u.handle}).

I'm a Security Engineer based in Brazil, currently running security at
${u.company} as ${u.companyRole}. I work across incident response and
forensics, infrastructure security and AI application security.

## What I do

- Incident response & forensics — investigated a production VoIP server
  intrusion, reconstructed the attack path and documented IOCs.
- Infrastructure security — authored a ${proof[1].value}-rule security
  baseline for multi-branch infrastructure (public details sanitized).
- AI security — built and operated ${proof[0].value} AI assistants in
  production and test LLM guardrails with prompt injection.
- Pentesting — web and infrastructure assessments; latest scope covered
  28 domains and 9 servers, with no client data published.

## Quick facts

- Role:       ${u.role} (${u.companyRole}) at ${u.company}
- Focus:      ${u.tagline}
- Location:   ${relocation.currentLocation} · ${relocation.status.toLowerCase()} (${relocation.workAuthorization.toLowerCase()})
- Timezone:   ${relocation.timezone}
- Languages:  Portuguese (native), English (working), German (beginner)
- Education:  Graduated ${education.completed}
- Daily driver: Linux

## Beyond the keyboard

I like building tools around the things I enjoy — Dark Souls, Elden Ring,
reading e-books, and poking at how LLMs can be manipulated. I keep
sketching a game where magic is for utility rather than combat: long
journeys, hidden discoveries, and spells that help instead of hurt.
If it can be automated, rewritten in Rust, or tested for weaknesses,
I'm probably interested.

Try \`resume\`, \`ls projects/\` or \`cat timeline.md\` next.
`,

    '/home/vertigo/skills.md': `# Skills

## Security
- Incident response & forensics — production VoIP server intrusion analysis,
  reverse engineering, attack-path reconstruction and IOC documentation
- Infrastructure security — hardening, security baselines and exposure review;
  authored a ${proof[1].value}-rule baseline for multi-branch infrastructure
- AI / LLM security — prompt injection testing (LLM-Playground) and
  production AI assistants (${proof[0].value} built and operated)
- Web & API pentesting — black-box and gray-box assessments across 28 domains
  and 9 servers; XSS and web fundamentals (SiteXSS)

## Languages
- Rust         CLI tools and applications (Grimoire, BTRP)
- Python       Practical tooling (DarkSoulsBuddy, DS3DamageReduction)
- JavaScript   Interactive web apps (LLM-Playground, this terminal)
- TypeScript   Web development
- HTML / CSS   Front-end and security demos (SiteXSS, LLM-Playground)
- Bash         Daily automation and terminal workflows

## Tools & systems
- Linux — daily driver and main environment
- Git — version control
- Nmap, Nuclei, curl and custom scanners — recon and web/infra assessment
- REST APIs — integrating LLMs such as Gemini
- Rust web services (Actix-web), shell scripting and terminal tooling

See \`ls projects/\` for the evidence behind each skill, or run \`resume\`.
`,

    '/home/vertigo/contact.md': `# Contact

- Email:    ${u.email}
- LinkedIn: ${u.linkedin}
- GitHub:   ${u.github}
- Site:     ${u.site}
- Resume:   ${u.cv}
- Shop:     ${shop.name} (${shop.priceLabel}) — ${shop.url}

Want to talk about security, Rust, or a role in Europe?
Send an email, connect on LinkedIn, or open an issue on GitHub.
Try \`open email\`, \`open linkedin\`, \`open resume\` or \`open shop\`.
`,

    '/home/vertigo/timeline.md': `# Experience & journey

## 2026
- Security Engineer (CISO) at ClasseTech — incident response, infrastructure
  and AI security.
- Graduated ${education.completed}.
- Investigated a production VoIP server intrusion with forensics and reverse
  engineering.
- Authored a ${proof[1].value}-rule security baseline for multi-branch
  infrastructure (public summary sanitized).
- Built and operated ${proof[0].value} AI assistants in production.
- Pentest scope: 28 domains and 9 servers (client data withheld).
- Rebuilt this portfolio as a static-first site with an interactive terminal.
- Projects: Grimoire — e-book reader in Rust; BTRP — Rust CLI experiment.

## 2025
- LLM-Playground — prompt injection playground against LLMs.
- SiteXSS — hands-on XSS learning sandbox.
- DarkSoulsBuddy — configurable Python desktop companion.
- First version of this terminal portfolio.

## 2023
- DS3DamageReduction — Python damage-reduction calculator for Dark Souls 3.
`,

    '/home/vertigo/relocation.md': `# Europe / Relocation

- Relocation:        ${relocation.status}
- Work authorization: ${relocation.workAuthorization}
- Current location:   ${relocation.currentLocation}
- Timezone:           ${relocation.timezone}
- English:            Working proficiency
- German:             Beginner
- Portuguese:         Native
- Availability:       ${relocation.availability}

Open to security engineering roles across Europe. Visa sponsorship needed.
`,

    '/home/vertigo/resume.md': resumeText,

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
or \`less projects/grimoire.md\`.
`,

    '/home/vertigo/.bashrc': `# ~/.bashrc — vsh (Vertigo Shell) configuration example

# Aliases
alias ll='ls -l'
alias la='ls -la'
alias cls='clear'
alias cv='resume'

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

    '/etc/motd': `Welcome to ${u.osName} — ${u.name}: ${u.role} (${u.tagline}).
Type 'help' for commands, or 'resume' for the short version.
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

  Object.keys(files).forEach((path) => {
    times[path] = UPDATED;
  });

  projects.forEach((p) => {
    const filePath = `/home/vertigo/projects/${p.slug}.md`;
    files[filePath] = projectFile(p);
    times[filePath] = p.updated ? Date.parse(p.updated + 'T12:00:00Z') : UPDATED;
  });

  window.PORTFOLIO_FILES = files;
  window.PORTFOLIO_FILE_MTIMES = times;
})();
