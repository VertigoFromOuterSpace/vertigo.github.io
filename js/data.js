// ---------------------------------------------------------------------------
// Single source of truth for everything about you.
// Edit this file to update the portfolio — terminal commands, virtual files
// and man pages are generated from it.
//
// NOTE: keep the visible HTML fallbacks in index.html in sync with these values.
// [data-link] elements are hydrated from here at load time.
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
    headline: 'Henrique Carvalho (Vertigo) · Security Engineer, Incident Response and AI Security · CISO at ClasseTech, Brasília · Penetration testing, web and AI/LLM application security',
    tagline: 'Incident Response and AI Security',
    focus: 'Penetration testing, web and AI/LLM application security',
    company: 'ClasseTech Soluções em Sistemas',
    companyShort: 'ClasseTech',
    companyRole: 'CISO',
    location: 'Brasília, Brazil',
    relocationStatus: 'Open to relocation to Europe',
    timezone: 'America/Sao_Paulo',
    githubBio: 'Security Engineer | Incident Response, Infrastructure and AI Security | LLM Security | Open to relocation to Europe',
    email: 'justhenriquecarvalho@gmail.com',
    github: 'https://github.com/VertigoFromOuterSpace',
    linkedin: 'https://www.linkedin.com/in/henrique-lopes-carvalho/',
    cv: 'https://vertigofromouterspace.github.io/vertigo.github.io/assets/Henrique-Carvalho-CV.pdf',
    site: 'https://vertigofromouterspace.github.io/vertigo.github.io/',
    shell: '/bin/vsh',
    osName: 'VertigoOS'
  },

  relocation: {
    status: 'Open to relocating to Europe',
    workAuthorization: 'Visa sponsorship required',
    targetRoles: ['Security Engineer', 'AppSec Engineer', 'Detection and Automation Engineer'],
    currentLocation: 'Brasília, Brazil',
    timezone: 'America/Sao_Paulo (UTC−3)',
    timezoneIana: 'America/Sao_Paulo',
    availability: 'Open to relocation to Europe, sponsorship needed, remote interviews available',
    languages: [
      { language: 'Portuguese', level: 'Native' },
      { language: 'English', level: 'Working proficiency' },
      { language: 'German', level: 'Beginner' }
    ]
  },

  education: {
    completed: 'August 2026'
  },

  certifications: {
    claimed: 'Codecademy courses only so far — no proctored certification claimed.',
    next: 'Next planned when funded: ISC2 CC or Security+, then employer-sponsored PEN-200 after landing in Europe.',
    note: 'Codecademy AWS course is not an AWS certification.'
  },

  skills: {
    security: 'Incident response, forensics, vulnerability management, AppSec review and LLM prompt injection testing — including indirect injection through documents and tool output, agent guardrails, and human escalation design.',
    builtWithAI: 'Built and operated with AI assistance (architecture and review mine): PHP 8.4 / Laravel 13, Node/TypeScript, PostgreSQL, Docker, nginx, Tailscale, Cloudflare.',
    unaided: 'Unaided coding practice in progress: Python, security automation, log parsing, APIs.'
  },

  // Quantified, public-safe proof points. No client names, secrets or live
  // vulnerability details belong here.
  proof: [
    {
      value: '12',
      label: 'department AI assistants in production',
      detail: 'Built and operated 12 AI assistants in production. Found and fixed an assistant claiming full legal support it did not have — scope is now interpretation support only, and out-of-scope requests escalate to a human.'
    },
    {
      value: '37 / 138',
      label: 'platform screens / security rules',
      detail: 'Flagship asset and security platform: 37 screens and a 138-rule standard — Laravel/PHP and React, PostgreSQL, MFA TOTP, and an endpoint agent for inventory and remote commands (sanitized).'
    },
    {
      value: '28 / 9',
      label: 'domains / servers in pentest scope',
      detail: 'Repeated black-box and gray-box pentest cycles across company web systems; 28 domains and 9 servers in scope. No client data published.'
    },
    {
      value: '2',
      label: 'compromise investigations',
      detail: 'Incident work: VoIP compromise forensics and legacy system compromise analysis, plus repeated pentest cycles across company web systems.'
    }
  ],

  experience: [
    {
      company: 'ClasseTech Soluções em Sistemas',
      role: 'CISO',
      period: 'May 2026 — Present',
      location: 'Brasília, Brazil',
      summary: 'I run security for a multi-branch operation: infrastructure, incident response and forensics, vulnerability management, and AI assistants in production.',
      highlights: [
        'Built and operated 12 department AI assistants in production. Found and fixed an assistant claiming full legal support it did not have — scope is now interpretation support only, and out-of-scope requests escalate to a human.',
        'My remit includes the flagship asset and security platform: 37 screens and a 138-rule standard — Laravel/PHP and React, PostgreSQL, MFA TOTP, and an endpoint agent for inventory and remote commands (sanitized).',
        'Incident response and forensics: VoIP compromise forensics, legacy system compromise analysis, and repeated pentest cycles across company web systems.',
        'Daily security reporting to directors; threat-intel watch for PHP, Laravel, Node, PostgreSQL and vendors.'
      ]
    },
    {
      company: 'ClasseTech Soluções em Sistemas',
      role: 'Infrastructure and AI Analyst',
      period: 'Aug 2025 — May 2026',
      location: 'Brasília, Brazil',
      summary: '',
      highlights: []
    },
    {
      company: 'ClasseTech Soluções em Sistemas',
      role: 'IT Support Intern',
      period: 'Jun 2023 — Jul 2025',
      location: 'Brasília, Brazil',
      summary: '',
      highlights: []
    }
  ],

  banner: `░█░█░█▀▀░█▀▄░▀█▀░▀█▀░█▀▀░█▀█░█▀▀░█▀█░█▀▀
░▀▄▀░█▀▀░█▀▄░░█░░░█░░█░█░█░█░█▀▀░█░█░▀▀█
░░▀░░▀▀▀░▀░▀░░▀░░▀▀▀░▀▀▀░▀▀▀░▀░░░▀▀▀░▀▀▀`,

  suggestions: ['about', 'resume', 'projects', 'evidence', 'relocation', 'contact', 'skills', 'neofetch', 'help'],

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
    'Open to Europe? Type `relocation`.',
    'Dark Souls taught me perseverance; Linux taught me patience.',
    'Patience is a stat you level up in Dark Souls — and in debugging.',
    'A good spell solves a problem; it does not always need to win a fight.',
    'After work, I will have more space. Until then: `free`.',
    'Recruiters: type `resume`, then `contact`.'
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
    summary: 'Terminal-first portfolio with a hidden readable mirror for search and screen readers.',
    body: [
      'The site you are using right now: a terminal-first portfolio running on GitHub Pages.',
      '',
      'Highlights:',
      '- Virtual filesystem with tab completion, pipes, redirection and persistent writes',
      '- Unix-like commands and manual pages',
      '- Hidden semantic mirror of the same facts for search engines, ATS parsers and screen readers',
      '- Suggested command buttons at the bottom for touch devices',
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
  const proof = window.PORTFOLIO.proof;

  const DEFAULT_MTIME = Date.UTC(2025, 9, 1, 15, 0, 0);
  // Realistic, varied timestamps for the read-only base image. Projects use
  // their repository update dates below. Do not make every file share one time.
  const times = {
    '/home/vertigo/README.md': '2026-12-15T12:42:00Z',
    '/home/vertigo/about.md': '2026-11-27T17:18:00Z',
    '/home/vertigo/skills.md': '2026-12-08T13:35:00Z',
    '/home/vertigo/contact.md': '2026-12-15T12:05:00Z',
    '/home/vertigo/timeline.md': '2026-12-12T18:22:00Z',
    '/home/vertigo/relocation.md': '2026-12-11T14:30:00Z',
    '/home/vertigo/resume.md': '2026-12-15T12:36:00Z',
    '/home/vertigo/notes/README.md': '2025-09-20T16:10:00Z',
    '/home/vertigo/notes/xss.md': '2025-09-06T21:40:00Z',
    '/home/vertigo/notes/prompt-injection.md': '2025-09-17T19:05:00Z',
    '/home/vertigo/notes/flagship-evidence.md': '2026-12-13T15:00:00Z',
    '/home/vertigo/projects/README.md': '2026-12-15T11:58:00Z',
    '/home/vertigo/.bashrc': '2025-10-01T15:12:00Z',
    '/home/vertigo/.profile': '2025-10-01T15:08:00Z',
    '/etc/hostname': '2025-10-01T15:02:00Z',
    '/etc/os-release': '2025-10-01T15:00:00Z',
    '/etc/motd': '2026-12-14T10:15:00Z',
    '/etc/passwd': '2025-10-01T15:03:00Z',
    '/etc/shells': '2025-10-01T15:04:00Z',
    '/tmp/README.txt': '2025-10-01T15:20:00Z'
  };
  Object.keys(times).forEach((path) => { times[path] = Date.parse(times[path]); });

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

  const resumeText = `Resume

Henrique Lopes Carvalho, Vertigo
Brasília, Brazil · Open to relocation to Europe · English working, German beginner
Email: ${u.email}
GitHub: ${u.github}
LinkedIn: https://www.linkedin.com/in/henrique-lopes-carvalho/
CV PDF: https://vertigofromouterspace.github.io/vertigo.github.io/assets/Henrique-Carvalho-CV.pdf

Role
CISO, ClasseTech Soluções em Sistemas, May 2026 to present.
Before that: Infrastructure and AI Analyst, Aug 2025 to May 2026. IT Support Intern, Jun 2023 to Jul 2025.

Proof, sanitized
12 department AI assistants in production. Found and fixed an assistant claiming full legal support it did not have. Scope now interpretation support only, out of scope escalates to a human.
Flagship asset and security platform: 37 screens, 138 rules, Laravel/PHP and React, PostgreSQL, MFA TOTP, endpoint agent for inventory and remote commands.
Incident work: VoIP compromise forensics, legacy system compromise analysis, repeated pentest cycles across company web systems.
Daily security reporting to directors, threat intel watch for PHP, Laravel, Node, PostgreSQL and vendors.

Skills, honest split
Built and operated with AI assistance, architecture and review mine: PHP 8.4/Laravel 13, Node/TypeScript, PostgreSQL, Docker, nginx, Tailscale, Cloudflare.
Unaided coding practice in progress: Python, security automation, log parsing, APIs.
Security: incident response, forensics, vulnerability management, AppSec review, LLM prompt injection testing.

Certifications
Codecademy courses only so far. No proctored cert claimed. Next planned when funded: ISC2 CC or Security+, then employer sponsored PEN-200 after Europe landing. Do not list Codecademy AWS as an AWS certification.
`;

  const files = {
    '/home/vertigo/README.md': `# Hey, I'm ${u.name} — aka ${u.alias} (${u.handle})

${u.headline}

This terminal is my portfolio: a small Linux-like machine you can explore.
A hidden semantic mirror of the same facts is included in the page for search
engines, ATS parsers and screen readers.

## Start here

- resume              CV summary (resume --pdf opens the PDF)
- evidence            Sanitized flagship platform case study
- cat about.md        Who I am
- cat skills.md       What I work with — honest split
- cat timeline.md     Roles and journey
- ls projects/        Things I have built
- cat relocation.md   Europe, target roles, languages and timezone
- cat contact.md      Email, GitHub, LinkedIn and CV links
- ls notes/           Short security notes, including sanitized flagship evidence

## Tips

- Tab completes commands and paths
- Up/Down arrows walk through command history
- Pipes and redirection work: cat projects/*.md | grep -i rust
- Use man <command> for manuals, help for the command list
- Writes persist in your browser; \`reset\` restores the filesystem
`,

    '/home/vertigo/about.md': `Henrique Carvalho, Vertigo

Security Engineer and CISO at ClasseTech Soluções em Sistemas, Brasília, Brazil. Graduated Aug 2026.

I run security for a multi-branch operation: infrastructure, incident response and forensics, vulnerability management, and AI assistants in production. Current proof, sanitized: 12 department AI assistants in production, one asset and security platform with 37 screens and a 138 rule standard, backend systems on PHP/Laravel and Node/PostgreSQL.

Focus: penetration testing, web application security, AI/LLM security. Prompt injection, indirect injection through documents and tool output, agent guardrails, human escalation design.

Open to relocation to Europe for a sponsored Security Engineer, AppSec Engineer, or Detection and Automation Engineer role. English working language. German beginner. Timezone America/Sao_Paulo until relocation.

## Proof notes

- 12 department AI assistants in production. Found and fixed an assistant claiming full legal support it did not have — scope now interpretation support only, out of scope escalates to a human.
- Flagship asset and security platform: 37 screens, 138 rules, Laravel/PHP and React, PostgreSQL, MFA TOTP, endpoint agent for inventory and remote commands (sanitized).
- Incident work: VoIP compromise forensics, legacy system compromise analysis, repeated pentest cycles across company web systems.
- Daily security reporting to directors; threat-intel watch for PHP, Laravel, Node, PostgreSQL and vendors.
- Sanitized flagship case study: type \`evidence\` (or \`cat notes/flagship-evidence.md\`).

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

## Built and operated with AI assistance (architecture and review mine)
- PHP 8.4 / Laravel 13
- Node / TypeScript
- PostgreSQL
- Docker
- nginx
- Tailscale
- Cloudflare

## Unaided coding practice in progress
- Python
- Security automation
- Log parsing
- APIs

## Security
- Incident response, forensics, vulnerability management, AppSec review
- LLM prompt injection testing — direct and indirect injection through documents and tool output, agent guardrails, human escalation design
- Penetration testing across company web systems (repeated cycles; one scope covered 28 domains and 9 servers)
- Flagship asset and security platform: 37 screens, 138 rules, MFA TOTP, endpoint agent for inventory and remote commands

## Public projects
- Rust: Grimoire (e-book reader), BTRP (CLI experiment)
- Python: DarkSoulsBuddy, DS3DamageReduction
- JavaScript / HTML / CSS: LLM-Playground, SiteXSS, this terminal

## Certifications
Codecademy courses only so far. No proctored cert claimed. Next planned when
funded: ISC2 CC or Security+, then employer sponsored PEN-200 after Europe
landing. Codecademy AWS course is not an AWS certification.

See \`ls projects/\` for public project files, or run \`resume\`.
`,

    '/home/vertigo/contact.md': `# Contact

- Email: ${u.email}
- GitHub: ${u.github}
- LinkedIn: ${u.linkedin}
- CV: ${u.cv} (or run: resume --pdf; summary: cat resume.md)
- Flagship evidence (sanitized): type evidence (or cat notes/flagship-evidence.md)
- Location and availability: Brasília, Brazil, America/Sao_Paulo. Open to relocation to Europe, sponsorship needed, remote interviews available.
`,

    '/home/vertigo/timeline.md': `# Experience & journey

## 2026
- CISO at ClasseTech Soluções em Sistemas — May 2026 to present.
- Graduated ${education.completed}.
- Built and operated 12 department AI assistants in production; found and
  fixed one claiming full legal support it did not have, now interpretation
  support only with out-of-scope escalation to a human.
- Flagship asset and security platform: 37 screens, 138 rules, Laravel/PHP
  and React, PostgreSQL, MFA TOTP, endpoint agent for inventory and remote
  commands (sanitized).
- Incident work: VoIP compromise forensics, legacy system compromise
  analysis, repeated pentest cycles across company web systems.
- Daily security reporting to directors; threat-intel watch for PHP, Laravel,
  Node, PostgreSQL and vendors.
- Rebuilt this portfolio as a terminal-first site with a hidden semantic mirror for search engines, ATS parsers and screen readers.
- Projects: Grimoire — e-book reader in Rust; BTRP — Rust CLI experiment.

## 2025
- Infrastructure and AI Analyst at ClasseTech Soluções em Sistemas —
  Aug 2025 to May 2026.
- LLM-Playground — prompt injection playground against LLMs.
- SiteXSS — hands-on XSS learning sandbox.
- DarkSoulsBuddy — configurable Python desktop companion.
- First version of this terminal portfolio.

## 2023
- IT Support Intern at ClasseTech Soluções em Sistemas — Jun 2023 to Jul 2025.
- DS3DamageReduction — Python damage-reduction calculator for Dark Souls 3.
`,

    '/home/vertigo/relocation.md': `# Europe / Relocation

Henrique Carvalho, Vertigo
Brasília, Brazil, America/Sao_Paulo.

Open to relocation to Europe for a sponsored Security Engineer, AppSec
Engineer, or Detection and Automation Engineer role.

- Relocation:         ${relocation.status}
- Work authorization: ${relocation.workAuthorization}
- Target roles:       ${relocation.targetRoles.join(', ')}
- Current location:   ${relocation.currentLocation}
- Timezone:           ${relocation.timezone} (until relocation)
- English:            Working proficiency
- German:             Beginner
- Portuguese:         Native
- Availability:       Open to relocation to Europe, sponsorship needed, remote interviews available

Remote interviews available.
`,

    '/home/vertigo/resume.md': resumeText,

    '/home/vertigo/notes/README.md': `# Notes

Short notes from things I am learning and building.

- xss.md               Cross-site scripting fundamentals (related: SiteXSS)
- prompt-injection.md  LLM prompt injection notes (related: LLM-Playground)
- flagship-evidence.md Sanitized case study of the 37-screen / 138-rule platform (also: evidence)
`,

    '/home/vertigo/notes/flagship-evidence.md': `# Flagship evidence — sanitized

Flagship asset and security platform (ClasseTech Soluções em Sistemas):
- 37 screens
- 138 security rules / standard
- Backend stack: Laravel/PHP and React, PostgreSQL
- MFA TOTP
- Endpoint agent for inventory and remote commands

Built and operated with AI assistance; architecture and review mine.
I do not present AI-generated implementation as unaided hand-coding.

## Why no live demo or screenshot?

The platform is internal employer work with client and branch data.
Publishing a real screenshot or repository would expose private systems.
A sanitized walkthrough or live screen demo can be requested under
appropriate authorization or NDA — email ${u.email}.

## Scope

- 37 screens: asset and security workflows covering inventory, endpoints and
  security operations across a multi-branch operation.
- 138 rules: security standard used as the baseline for infrastructure and
  platform controls. Internal rule text is withheld from this public summary.
- Stack: Laravel/PHP backend with React frontend, PostgreSQL, Docker, nginx,
  Tailscale and Cloudflare.

## Sanitized architecture overview

React frontend (37 screens: asset and security workflows)
  -> Laravel/PHP backend (API and application logic, Node/TypeScript services,
     role-scoped actions)
     -> PostgreSQL (assets, inventory, audit)
     -> MFA TOTP (authentication control)
     -> 138-rule standard (security baseline, sanitized)
Endpoint agent (inventory + remote commands) -> reports to backend.

Only approved public-safe stack and control facts are shown; internal
topology, rule contents and identifiers are omitted.

## Deliberately withheld

- Internal text of the 138 rules
- Client, branch and vendor identifiers
- Live credentials, tokens and endpoints
- Real product screenshots and source code
- Vulnerability details that could expose production systems

## Broader remit

Beyond the flagship platform: 12 department AI assistants in production,
VoIP compromise forensics and legacy system compromise analysis, repeated
pentest cycles across company web systems, vulnerability management, AppSec
review and LLM prompt-injection testing.

Open to relocation to Europe for a sponsored Security Engineer, AppSec
Engineer, or Detection and Automation Engineer role.

Contact: ${u.email}
CV PDF: ${u.cv} (or run: resume --pdf)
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
- Sanitize rich HTML with an allow-list library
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
    if (times[path] === undefined) times[path] = DEFAULT_MTIME;
  });

  projects.forEach((p) => {
    const filePath = `/home/vertigo/projects/${p.slug}.md`;
    files[filePath] = projectFile(p);
    times[filePath] = p.updated ? Date.parse(p.updated + 'T12:00:00Z') : DEFAULT_MTIME;
  });

  window.PORTFOLIO_FILES = files;
  window.PORTFOLIO_FILE_MTIMES = times;
})();
