# Henrique Carvalho (Vertigo) — Portfolio

**Security Engineer, Incident Response and AI Security · CISO at ClasseTech, Brasília · Penetration testing, web and AI/LLM application security**

Live: https://vertigofromouterspace.github.io/vertigo.github.io/

A static-first portfolio with a readable landing page for recruiters, ATS, search engines and mobile — plus an embedded Unix-like terminal as the interactive brand layer. The static page works without JavaScript; the terminal adds a virtual filesystem, pipes, redirection, tab completion, history and 69 commands.

## Current status & TODO blockers

These items are deliberately left unguessed. Nothing is invented or advertised before it exists:

- **LinkedIn exact URL — TODO.** `user.linkedin` is empty in `js/data.js`; `contact` and `resume.md` show `TODO exact URL`; the static Contact section shows a non-clickable placeholder. When the real URL is supplied, add it to `js/data.js`, the static contact card and the JSON-LD `sameAs` list.
- **CV PDF export — TODO.** `user.cv` is empty in `js/data.js`; there is no fabricated PDF in this repo. The static page offers "Email for CV" and `resume` prints the full CV summary; `resume --pdf` explains that the PDF link is pending. Add the exported PDF under `assets/` (suggested filename `Henrique-Carvalho-CV.pdf`), set `user.cv`, then link it from the page/contact section.
- **Gumroad / shop — not advertised until published.** Planned product: **LLM Agent Security Audit Kit**, planned URL `https://henricarvalho.gumroad.com/l/ypxmdz`. As of 2026-12-15 the draft is unpublished and `can_publish` is false; payment method and publish approval are still blockers. Do **not** add a buy link, price, `shop`/`buy` commands or a static Shop section until publish is live; then add the product name and price together with the live link.
- **GitHub profile bio — manual update.** Short version: `Security Engineer | Incident Response, Infrastructure and AI Security | LLM Security | Open to relocation to Europe`. Also point the GitHub profile website at the live site once LinkedIn/CV are ready.

## Current facts on the site

- CISO at ClasseTech Soluções em Sistemas, Brasília, Brazil — May 2026 to present.
- Before that: Infrastructure and AI Analyst (Aug 2025 — May 2026), IT Support Intern (Jun 2023 — Jul 2025).
- Graduated August 2026. No degree title, institution or proctored certification is claimed.
- Sanitized proof: 12 department AI assistants in production; fixed an assistant claiming full legal support it did not have (now interpretation support only, out-of-scope escalation to a human); flagship asset and security platform with 37 screens and a 138-rule standard (Laravel/PHP + React, PostgreSQL, MFA TOTP, endpoint agent for inventory and remote commands); incident work covering VoIP compromise forensics, legacy system compromise analysis and repeated pentest cycles across company web systems (28 domains / 9 servers in one scope, no client data); daily security reporting and threat-intel watch for PHP, Laravel, Node, PostgreSQL and vendors.
- Skills split honestly: built/operated with AI assistance (architecture and review mine): PHP 8.4/Laravel 13, Node/TypeScript, PostgreSQL, Docker, nginx, Tailscale, Cloudflare; unaided coding practice in progress: Python, security automation, log parsing, APIs; security: incident response, forensics, vulnerability management, AppSec review, LLM prompt injection testing.
- Certifications: Codecademy courses only so far — no proctored certification claimed. Next planned when funded: ISC2 CC or Security+, then employer-sponsored PEN-200 after landing in Europe. The Codecademy AWS course is not an AWS certification.
- Europe: open to relocation to Europe (visa sponsorship required) for Security Engineer, AppSec Engineer, or Detection and Automation Engineer roles; English working, German beginner, Portuguese native; timezone `America/Sao_Paulo` until relocation; remote interviews available.

## Page & terminal features

- **Static landing page** (`index.html`): semantic hero, proof metrics, profile, experience & resume mirror (including prior roles and certifications), all 7 projects with repo links, honest skills split, Europe/relocation block with live São Paulo clock, contact placeholders, and embedded terminal. Includes `Person` JSON-LD, Open Graph/Twitter meta, skip link, focus-visible styles, reduced-motion support and 44px touch targets on mobile.
- **Terminal** (`#terminal`): banner, welcome line with the current identity, suggestion chips, tab completion, history, Ctrl+C/Ctrl+L/Ctrl+U, clickable links, safe ANSI rendering, persistent localStorage writes (`vsh_fs_v1`, `vsh_history_v1`, `vsh_aliases_v1`) and `reset` to restore the filesystem. Terminal output scrolls internally without jumping the static page.
- **Virtual filesystem**: `README.md`, `about.md`, `skills.md`, `resume.md`, `relocation.md`, `timeline.md`, `contact.md`, `projects/*.md` (generated for all 7 projects — no dangling listings), `notes/*.md`, dotfiles, `/etc/*`, `/tmp`, `/bin/<command>` manuals and dynamic `/proc` files. `.plan` is not present.
- **Real file timestamps**: base files use `window.PORTFOLIO_FILE_MTIMES` (project update dates; release date for docs) instead of stamping visit time. Files written in the terminal persist with their real write time.
- **Command groups**: files & directories, text processing, personal (`about`, `skills`, `projects`, `notes`, `contact`, `timeline`, `resume`, `relocation`, `help`), system/hardware (`neofetch`, `lscpu`, `lsblk`, `sensors`, `free`, `df`, `ps`, `uptime`, `id`, etc. with personal notes) and fun (`fortune`, `cowsay`, `ping`, `sudo hire-me`, etc.). Run `help` in the terminal for the full list.
- **No shop/buy command yet** — see Gumroad blocker above. `open linkedin` and `open resume` fail gracefully until links are configured.

## Project structure

```
index.html                  # Static-first landing page + embedded terminal container
css/style.css               # Landing page + terminal styles, responsive/accessibility rules
js/data.js                  # Single source of truth: profile, proof, experience, projects, virtual files, mtimes
js/vfs.js                   # Virtual filesystem with persistent localStorage overlay and real base mtimes
js/commands.js              # 69 terminal commands, ANSI rendering, man pages
js/shell.js                 # Parser: quotes, pipes, &&/||/;, redirects, globs, variables, aliases, history, completion
js/terminal.js              # Terminal UI, ANSI/link rendering, keyboard handling, static-page link/time hydration
README.md                   # This file
```

## Local preview

```bash
cd repo
python3 -m http.server 8000
# open http://localhost:8000/
```

No build step or dependencies. GitHub Pages serves the static files directly from `main`.

## Customizing

- Edit `js/data.js` for profile fields (`user`), `relocation`, `education`, `certifications`, `skills`, `proof`, `experience`, `projects`, `suggestions`, `quips`, `interests`, `fortunes` and virtual files. Terminal commands, `resume.md`, project files, man pages and `/bin` entries regenerate from it.
- `[data-link]` elements on the static page (email, GitHub; also LinkedIn/CV once configured) hydrate from `js/data.js` at load time. Keep the static HTML fallbacks and mirror copy in `index.html` in sync — the page must remain readable without JavaScript.
- When adding a project in `js/data.js`, include `slug`, `updated` (ISO date for `PORTFOLIO_FILE_MTIMES`), `repo`, `summary`, `body`; its file `/home/vertigo/projects/<slug>.md` is generated automatically. Remove projects from the list if they do not exist — never leave a dead listing.
- Do not add private vault, client, employer-internal or health/personal data to the site or virtual filesystem. Keep proof points sanitized.
- Colors and layout tokens live at the top of `css/style.css`.

## Deployment

```bash
git status
git add -A
git commit -m "Update identity and fixes per 2026-12-15 fix pack"
git push origin main   # SSH remote: git@github.com:VertigoFromOuterSpace/vertigo.github.io.git
```

GitHub Pages publishes `main` automatically. After pushing, verify the live page and terminal commands (`resume`, `contact`, `about`, `neofetch`, `ls -la`) in a browser.
