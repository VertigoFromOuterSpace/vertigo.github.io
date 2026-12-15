# Vertigo — Security Engineer Portfolio

A static-first portfolio for **Henrique Carvalho (Vertigo)** — Security Engineer at **ClasseTech** working across incident response, infrastructure and AI security.

The page reads like a normal, fast portfolio for recruiters, ATS parsers, search engines and mobile visitors. Below the fold, the same content comes alive as a small Linux-like terminal: a persistent virtual filesystem, pipes, redirections, globbing, variables, aliases, history, tab completion and 71 commands. Hardware/system commands carry small personal notes so the terminal feels lived-in rather than generic.

- **Live site:** https://vertigofromouterspace.github.io/vertigo.github.io/
- **CV PDF:** https://vertigofromouterspace.github.io/vertigo.github.io/assets/Henrique-Carvalho-CV.pdf

Everything is pure static HTML, CSS and JavaScript. No build step, no backend, no tracking.

---

## Quick start

Open `index.html` directly, or serve the folder locally:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

### First things to try

On the page: download the CV, read the proof points, check the Europe/relocation block, or jump to the terminal.

In the terminal:

```text
help              # grouped command overview
resume            # CV summary; resume --pdf opens the PDF
about             # who I am
projects          # project index; projects grimoire for one project
cat skills.md     # or: skills
cat timeline.md   # or: timeline
relocation        # Europe, languages, timezone + live São Paulo time
shop              # Security Starter Kit ($49); buy / open shop
notes             # security research notes
neofetch          # system info with personal fields
contact           # links; open email / linkedin / resume / shop
```

Then try the shell itself:

```bash
cat projects/*.md | grep -i rust | wc -l
echo "hello" > /tmp/greeting && cat /tmp/greeting
grep -rn "injection" notes
find ~ -name "*.md"
ls -la && cd projects && cd -
alias ll='ls -la'
history
stat projects/grimoire.md
```

---

## Page and terminal features

### Static-first landing page

- **Readable hero** with role, company, summary, CV download, email and LinkedIn.
- **Quantified proof strip**: 12 AI assistants in production, 138-rule security baseline, 28 domains / 9 servers in pentest scope, production VoIP intrusion forensics.
- **Experience, education and projects** mirroring the terminal files with no client data or secrets.
- **Europe / relocation block**: open to relocation to Europe, visa sponsorship required, English working proficiency, German beginner, Portuguese native, `America/Sao_Paulo (UTC−3)` with a live São Paulo clock.
- **Shop block** for the Security Starter Kit ($49, Gumroad) with instant checkout CTA.
- **Recruiter/ATS/SEO friendly**: semantic headings, meta description, Open Graph/Twitter tags, canonical URL and JSON-LD `Person`.
- **Accessible**: skip link, visible focus states, 44px touch targets, screen-reader label on the terminal, decorative ASCII banner hidden from assistive tech, reduced-motion support.
- **Mobile-first reading**: readable static sections, comfortable typography, scrollable nav/chips and 16px terminal input (prevents iOS zoom).
- **Embedded terminal below the fold**: typing commands never scrolls the page away from the content; the terminal even has its own scroll area and title bar.

### Interactive terminal

- **Persistent virtual filesystem (VFS)** — files and directories rooted at `/home/vertigo`, with `/etc`, `/tmp`, `/bin`, and dynamic `/proc` virtual files. Changes (`touch`, `mkdir`, `echo > file`, `rm`, ...) persist in `localStorage`; `reset` restores the original state.
- **Real shell semantics** — pipelines `|`, sequencing `;`, conditionals `&&` / `||`, redirections `>`, `>>`, `<`, globbing `*` / `?`, quoting, environment variables (`$HOME`, `$USER`, `$?`), aliases, and persistent history. Quoted globs are treated literally.
- **Tab completion** — commands, aliases, paths, and directories, with longest-common-prefix expansion and candidate listing.
- **Keyboard-first UX** — `↑`/`↓` history, `Tab` completion, `Ctrl+L` clear screen, `Ctrl+C` cancel line, `Ctrl+U` clear input.
- **Safe rendering** — all output is HTML-escaped before ANSI colors and safe linkification are applied.
- **Man pages** — every command has a generated manual page (`man grep`, `ls --help`), because a terminal without `man` is just a text box.
- **Consistent file timestamps** — base files use project/release dates from `js/data.js`, not the time of your visit; files you create use the current time.
- **Single source of truth** — profile, proof, experience, relocation, shop, projects, notes, files and suggestions live in `js/data.js`. Terminal commands, virtual files and man pages are generated from it, and links/timestamps/clock on the static page hydrate from it at load time.

---

## Commands (71)

| Category | Commands |
| --- | --- |
| **files** | `ls`, `cd`, `pwd`, `tree`, `find`, `cat`, `echo`, `touch`, `mkdir`, `rmdir`, `rm`, `cp`, `mv`, `stat`, `file`, `du` |
| **text** | `tac`, `head`, `tail`, `less`, `more`, `wc`, `grep`, `sort`, `uniq`, `cut`, `tr`, `rev`, `nl` |
| **personal** | `about`, `skills`, `projects`, `notes`, `contact`, `timeline`, `resume`, `relocation`, `shop`, `buy` |
| **system** | `help`, `man`, `which`, `alias`, `unalias`, `history`, `clear`, `reset`, `whoami`, `id`, `hostname`, `uname`, `date`, `uptime`, `cal`, `env`, `printenv`, `export`, `ps`, `df`, `free`, `lscpu`, `lsblk`, `sensors`, `exit` |
| **fun** | `neofetch`, `open`, `curl`, `fortune`, `cowsay`, `sudo`, `ping` |

Try `sudo hire-me`, `curl github`, `resume --pdf`, `open linkedin`, `buy`, or `shop`.

Notable options supported:

- `ls -l -a -h -R`
- `find -name -iname -type -maxdepth`
- `grep -i -n -v -r -R -c -l`
- `head` / `tail` with `-n N` or `-N`
- `wc -l -w -c`
- `sort -r -n -u`
- `uniq -c`
- `cut -d D -f F`
- `tr -d`
- `mkdir -p`, `rm -r -f`, `cp -r`, `mv`, `tree -a -L`
- `uname -a -s -n -r -m -o`

Commands can be aliased (`alias g='grep -i'`), discovered with `help <command>`, and inspected with `man <command>`. Default aliases include `ll`, `la`, `cls`, and `cv` (for `resume`).

---

## Virtual filesystem layout

```text
/home/vertigo/
├── README.md
├── about.md
├── skills.md
├── contact.md
├── timeline.md
├── resume.md
├── relocation.md
├── .bashrc
├── .profile
├── projects/
│   ├── README.md
│   ├── llm-playground.md
│   ├── dark-souls-buddy.md
│   ├── grimoire.md
│   ├── btrp.md
│   ├── sitexss.md
│   ├── ds3-damage-reduction.md
│   └── terminal-portfolio.md
└── notes/
    ├── README.md
    ├── xss.md
    └── prompt-injection.md

/etc/{hostname,os-release,motd,passwd,shells}
/tmp/README.txt
/bin/<command>            # generated man page for every command
/proc/{version,cpuinfo,meminfo}
```

Files under `/home/vertigo`, `/etc`, `/bin`, and `/proc` are generated from `js/data.js` (and browser environment info in `js/terminal.js`). Every project in `PORTFOLIO.projects` gets its own `projects/<slug>.md` file automatically, so there are no dangling project references. Base-file modification times come from `window.PORTFOLIO_FILE_MTIMES`; user-created files use the current time. User files are stored in `localStorage` under `vsh_fs_v1`; history in `vsh_history_v1`; custom aliases in `vsh_aliases_v1`.

---

## Project structure

```text
.
├── index.html          # static-first landing page + embedded terminal shell
├── assets/
│   └── Henrique-Carvalho-CV.pdf   # ATS-friendly one-page CV
├── css/
│   └── style.css       # landing page + terminal styles, responsive and reduced-motion
├── js/
│   ├── data.js         # profile, proof, experience, relocation, shop, projects, files, quips
│   ├── vfs.js          # virtual filesystem with persistent localStorage overlay
│   ├── commands.js     # command registry and implementations (71 commands)
│   ├── shell.js        # tokenizer, parser, pipes, redirection, expansion, history, completion
│   └── terminal.js     # DOM wiring, prompt, ANSI renderer, keyboard shortcuts, hydration, boot
└── README.md
```

Scripts load in order: `data.js → vfs.js → commands.js → shell.js → terminal.js`.

### Architecture notes

- `js/data.js` defines `window.PORTFOLIO`, builds `window.PORTFOLIO_FILES` (flat map of absolute path → content) and `window.PORTFOLIO_FILE_MTIMES`.
- `js/vfs.js` exposes `window.VFS` — base files plus a persisted overlay supporting file creation, deletion tombstones, directories, copy, and move.
- `js/commands.js` exposes `window.VTerm.commands`, `commandMap`, `formatManPage`, and ANSI helpers. Each command has metadata (`name`, `category`, `summary`, `usage`, `description`, `examples`) and a `run(args, ctx)` function.
- `js/shell.js` exposes `window.VTerm.Shell`. It parses input into pipelines and chains, handles redirections and stdin, expands variables/globs, resolves aliases, persists history, and implements completion.
- `js/terminal.js` wires the DOM, renders ANSI output safely, manages keyboard interaction, registers `/bin/*` man pages and dynamic `/proc/*` files, hydrates `[data-link]` hrefs and `[data-sp-time]` clocks on the static page from `PORTFOLIO`, and boots the terminal.

---

## Customizing

### Profile and content in `js/data.js`

- **Personal info / links** → `window.PORTFOLIO.user`
- **Europe / relocation block** → `window.PORTFOLIO.relocation`
- **Education** → `window.PORTFOLIO.education` (add `institution` if you want it shown)
- **Proof metrics** → `window.PORTFOLIO.proof`
- **Experience bullets** → `window.PORTFOLIO.experience`
- **Shop / kit** → `window.PORTFOLIO.shop`
- **ASCII banner** → `window.PORTFOLIO.banner`
- **Suggestion chips** → `window.PORTFOLIO.suggestions`
- **Fortunes** → `window.PORTFOLIO.fortunes`
- **Interests shown in `neofetch` / `about.md`** → `window.PORTFOLIO.interests`
- **Personal notes in system commands** (`free`, `df`, `ps`, `uptime`, `lscpu`, `lsblk`, `sensors`, `ping`, `sudo`, `neofetch`) → `window.PORTFOLIO.quips`
- **Projects** → `window.PORTFOLIO.projects` (each entry automatically generates `projects/<slug>.md`, uses its `updated` date as mtime, and appears in `projects` / `tree / ls`)
- **Virtual files** → the `files` object near the bottom (README, about, skills, contact, timeline, resume, relocation, dotfiles, notes, `/etc` files)

### Static page `index.html`

The static landing page is intentionally plain HTML so it works without JavaScript for ATS, search engines and mobile readers. When changing identity, proof numbers, experience, projects, relocation or shop text, update both `js/data.js` and the matching section in `index.html`. Link `href`s on the static page use `data-link="..."` and are refreshed from `js/data.js` at load time, with the static values as no-JS fallback.

### CV PDF

Replace `assets/Henrique-Carvalho-CV.pdf` whenever your CV changes (keep the filename so links continue to work). It is a single-column, text-extractable A4 PDF with the same facts as `resume.md`.

### Commands

To add a new command, define it in the `commands` array in `js/commands.js` with metadata and a `run(args, ctx)` implementation; tab completion, `help`, `man`, `/bin/<name>`, and completion pick it up automatically.

### Placeholder URLs to confirm before sharing

Two URLs are best-guess placeholders and marked `TODO` in `js/data.js`:

- `user.linkedin` → `https://www.linkedin.com/in/henrique-lopes-carvalho/`
- `shop.url` → `https://vertigofromouterspace.gumroad.com/l/security-kit`

Update them in `js/data.js`, and update the matching fallback `href`s in `index.html` (and JSON-LD `sameAs`) so links stay correct even without JavaScript.

---

## Deployment

This repository is a plain GitHub Pages project site. Publish by pushing the static files (`index.html`, `assets/`, `css/`, `js/`) to the `main` branch; GitHub Pages serves from the repository root.

```bash
git add -A
git commit -m "Add static-first landing page, CV, resume/shop commands and identity updates"
git push origin main
```

No build artifacts or dependencies are involved.

### Manual steps outside this repository

- Update the GitHub profile bio (it still read "Cybersecurity student..." when this was written) to **Security Engineer · Incident Response, Infrastructure & AI Security · ClasseTech**, and set the profile website to the live site and the LinkedIn URL.
- Verify/replace the guessed LinkedIn and Gumroad URLs above before sharing the shop link broadly.
- Add your degree institution to `education.institution` and the CV if you want it displayed; no institution or certifications were invented.

---

## License / notes

Personal portfolio project. All published content is client-side and public by design; files created in the terminal stay in the visitor's browser only. No client names, employer secrets, live credentials or private vault notes are included. To clear terminal state, run `reset` or clear the site's `localStorage`.
