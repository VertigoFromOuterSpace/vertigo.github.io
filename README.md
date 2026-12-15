# Vertigo — Terminal Portfolio

An interactive, Linux-style terminal portfolio for **Henrique Carvalho (Vertigo)** — a cybersecurity student focused on penetration testing and web / AI application security.

Instead of a static page, visitors get a small virtual operating system in the browser: a persistent virtual filesystem, pipes, redirections, globbing, variables, aliases, history, tab completion, and 67 commands to explore who I am, what I build, and what I'm learning. Hardware and system commands carry small personal notes that make the terminal feel lived-in rather than generic.

> **Live site:** https://vertigofromouterspace.github.io/vertigo.github.io/

Everything is pure static HTML, CSS, and JavaScript. No build step, no backend, no tracking.

---

## Quick start

Open `index.html` directly, or serve the folder locally:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

### First things to try

```text
help              # grouped command overview
about             # who I am
projects          # project index
tree ~            # explore the virtual home directory
cat skills.md     # or: skills
cat timeline.md   # or: timeline
notes             # security research notes
neofetch          # system info, because why not
contact           # links (or: open github, open email)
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
```

---

## Features

- **Persistent virtual filesystem (VFS)** — files and directories rooted at `/home/vertigo`, with `/etc`, `/tmp`, `/bin`, and dynamic `/proc` virtual files. Changes you make (`touch`, `mkdir`, `echo > file`, `rm`, ...) persist in `localStorage`; `reset` restores the original state.
- **Real shell semantics** — pipelines `|`, sequencing `;`, conditionals `&&` / `||`, redirections `>`, `>>`, `<`, globbing `*` / `?`, quoting, environment variables (`$HOME`, `$USER`, `$?`), aliases, and persistent history. Quoted globs are treated literally.
- **Tab completion** — commands, aliases, paths, and directories, with longest-common-prefix expansion and candidate listing.
- **Keyboard-first UX** — `↑`/`↓` history, `Tab` completion, `Ctrl+L` clear screen, `Ctrl+C` cancel line, `Ctrl+U` clear input.
- **Safe rendering** — all output is HTML-escaped before ANSI colors and safe linkification are applied.
- **Man pages** — every command has a generated manual page (`man grep`, `ls --help`), because a terminal without `man` is just a text box.
- **Responsive layout** — works on desktop and mobile, respects `prefers-reduced-motion`, and autofocuses only on fine-pointer devices.
- **Single source of truth** — profile content, projects, notes, files, and suggestions live in `js/data.js`. Commands and virtual files are generated from it.

---

## Commands

| Category | Commands |
| --- | --- |
| **files** | `ls`, `cd`, `pwd`, `tree`, `find`, `cat`, `echo`, `touch`, `mkdir`, `rmdir`, `rm`, `cp`, `mv`, `stat`, `file`, `du` |
| **text** | `tac`, `head`, `tail`, `less`, `more`, `wc`, `grep`, `sort`, `uniq`, `cut`, `tr`, `rev`, `nl` |
| **personal** | `about`, `skills`, `projects`, `notes`, `contact`, `timeline` |
| **system** | `help`, `man`, `which`, `alias`, `unalias`, `history`, `clear`, `reset`, `whoami`, `id`, `hostname`, `uname`, `date`, `uptime`, `cal`, `env`, `printenv`, `export`, `ps`, `df`, `free`, `lscpu`, `lsblk`, `sensors`, `exit` |
| **fun** | `neofetch`, `open`, `curl`, `fortune`, `cowsay`, `sudo`, `ping` |

Try `sudo hire-me` and `curl github`.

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

Commands can be aliased (`alias g='grep -i'`), discovered with `help <command>`, and inspected with `man <command>`.

---

## Virtual filesystem layout

```text
/home/vertigo/
├── README.md
├── about.md
├── skills.md
├── contact.md
├── timeline.md
├── .bashrc
├── .profile
├── .plan
├── projects/
│   ├── README.md
│   ├── llm-playground.md
│   ├── dark-souls-buddy.md
│   ├── grimoir.md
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

Files under `/home/vertigo`, `/etc`, `/bin`, and `/proc` are generated from `js/data.js` (and browser environment info in `js/terminal.js`). User-created files are stored in `localStorage` under `vsh_fs_v1`; history in `vsh_history_v1`; custom aliases in `vsh_aliases_v1`.

---

## Project structure

```text
.
├── index.html          # page shell: banner, output area, input line, suggestion chips
├── css/
│   └── style.css       # terminal theme, layout, responsive and reduced-motion styles
└── js/
    ├── data.js         # profile, projects, notes, virtual files, fortunes, suggestions
    ├── vfs.js          # virtual filesystem with persistent localStorage overlay
    ├── commands.js     # command registry and implementations (~64 commands)
    ├── shell.js        # tokenizer, parser, pipes, redirection, expansion, history, completion
    └── terminal.js     # DOM wiring, prompt, ANSI renderer, keyboard shortcuts, boot
```

Scripts load in order: `data.js → vfs.js → commands.js → shell.js → terminal.js`.

### Architecture notes

- `js/data.js` defines `window.PORTFOLIO` and builds `window.PORTFOLIO_FILES` (a flat map of absolute path → content).
- `js/vfs.js` exposes `window.VFS` — base files plus a persisted overlay supporting file creation, deletion tombstones, directories, copy, and move.
- `js/commands.js` exposes `window.VTerm.commands`, `commandMap`, `formatManPage`, and ANSI helpers. Each command has metadata (`name`, `category`, `summary`, `usage`, `description`, `examples`) and a `run(args, ctx)` function.
- `js/shell.js` exposes `window.VTerm.Shell`. It parses input into pipelines and chains, handles redirections and stdin, expands variables/globs, resolves aliases, persists history, and implements completion.
- `js/terminal.js` wires the DOM, renders ANSI output safely, manages keyboard interaction, registers `/bin/*` man pages and dynamic `/proc/*` files, and boots the terminal.

---

## Customizing

Edit `js/data.js`:

- **Personal info / links** → `window.PORTFOLIO.user`
- **ASCII banner** → `window.PORTFOLIO.banner`
- **Suggestion chips** → `window.PORTFOLIO.suggestions`
- **Fortunes** → `window.PORTFOLIO.fortunes`
- **Interests shown in `neofetch`** → `window.PORTFOLIO.interests`
- **Personal notes in system commands** (`free`, `df`, `ps`, `uptime`, `lscpu`, `lsblk`, `sensors`, `ping`, `sudo`, `neofetch`) → `window.PORTFOLIO.quips`
- **Projects** → `window.PORTFOLIO.projects` (each entry automatically generates `projects/<slug>.md` and appears in `projects` / `tree`)
- **Virtual files** → the `files` object near the bottom (README, about, skills, contact, timeline, dotfiles, notes, `/etc` files)

Commands and VFS files update automatically from that data. To add a new command, define it in the `commands` array in `js/commands.js` with metadata and a `run(args, ctx)` implementation; tabs, `help`, `man`, `/bin/<name>`, and completion pick it up automatically.

---

## Deployment

This repository is a plain GitHub Pages project site. Publish by pushing the static files (`index.html`, `css/`, `js/`) to the `main` branch; GitHub Pages serves from the repository root.

```bash
git add -A
git commit -m "Rebuild portfolio as a full interactive terminal"
git push origin main
```

No build artifacts or dependencies are involved.

---

## License / notes

Personal portfolio project. All content is client-side and public by design; files created in the terminal stay in the visitor's browser only. To clear them, run `reset` or clear the site's `localStorage`.
