# Henrique Carvalho (Vertigo) — Portfolio

**Security Engineer, Incident Response and AI Security · CISO at ClasseTech, Brasília · Penetration testing, web and AI/LLM application security**

Live: https://vertigofromouterspace.github.io/vertigo.github.io/

A static-first portfolio with a readable landing page for recruiters, ATS, search engines and mobile — plus an embedded Unix-like terminal as the interactive brand layer. The static page works without JavaScript; the terminal adds a virtual filesystem, pipes, redirection, tab completion, history and 69 commands.

## Current status & remaining blockers

- **LinkedIn — live.** `https://www.linkedin.com/in/henrique-lopes-carvalho/` is linked from the static page, JSON-LD `sameAs`, contact files and `open linkedin`.
- **CV PDF — live.** `assets/Henrique-Carvalho-CV.pdf` is a one-page ATS-friendly PDF generated to match the current facts. It is linked from the hero/contact sections, `cat resume.md`, `open cv`, `open resume` and `resume --pdf`.
- **Gumroad / shop — not advertised until published.** Planned product: **LLM Agent Security Audit Kit**, planned URL `https://henricarvalho.gumroad.com/l/ypxmdz`. Live check on 2026-12-15 returned HTTP 200 with price 49 USD in metadata, but the embedded product state says `"is_published": false`. Do **not** add a buy link, price, `shop`/`buy` commands or a Shop section until it is actually published; then add the live product link, price and commands.
- **GitHub profile bio — still manual.** The portfolio repo and profile README repo (`VertigoFromOuterSpace/VertigoFromOuterSpace`) are updated to English Security Engineer identity (profile README commit `34cf775`). The GitHub profile bio was NOT updated: the available OAuth token lacks the `user` scope, and `PATCH /user` returned 404. Update it manually in GitHub → Edit profile to: `Security Engineer | Incident Response, Infrastructure and AI Security | LLM Security | Open to relocation to Europe`. Also point the profile website at the live site.

## Current facts on the site

- CISO at ClasseTech Soluções em Sistemas, Brasília, Brazil — May 2026 to present.
- Before that: Infrastructure and AI Analyst (Aug 2025 — May 2026), IT Support Intern (Jun 2023 — Jul 2025).
- Graduated August 2026. No degree title, institution or proctored certification is claimed.
- Sanitized proof: 12 department AI assistants in production; fixed an assistant claiming full legal support it did not have (now interpretation support only, out-of-scope escalation to a human); flagship asset and security platform with 37 screens and a 138-rule standard (Laravel/PHP + React, PostgreSQL, MFA TOTP, endpoint agent for inventory and remote commands); incident work covering VoIP compromise forensics, legacy system compromise analysis and repeated pentest cycles across company web systems (28 domains / 9 servers in one scope, no client data); daily security reporting and threat-intel watch for PHP, Laravel, Node, PostgreSQL and vendors.
- Skills split honestly: built/operated with AI assistance (architecture and review mine): PHP 8.4/Laravel 13, Node/TypeScript, PostgreSQL, Docker, nginx, Tailscale, Cloudflare; unaided coding practice in progress: Python, security automation, log parsing, APIs; security: incident response, forensics, vulnerability management, AppSec review, LLM prompt injection testing.
- Certifications: Codecademy courses only so far — no proctored certification claimed. Next planned when funded: ISC2 CC or Security+, then employer-sponsored PEN-200 after landing in Europe. The Codecademy AWS course is not an AWS certification.
- Europe: open to relocation to Europe (visa sponsorship required) for Security Engineer, AppSec Engineer, or Detection and Automation Engineer roles; English working, German beginner, Portuguese native; timezone `America/Sao_Paulo` until relocation; remote interviews available.

## Page & terminal features

- **Static landing page** (`index.html`): semantic hero with CV, email and LinkedIn CTAs, proof metrics, profile, experience & resume mirror (including prior roles and certifications), all 7 projects with repo links, honest skills split, Europe/relocation block with live São Paulo clock, contact links, and embedded terminal. Includes `Person` JSON-LD (LinkedIn + GitHub `sameAs`), Open Graph/Twitter meta, skip link, focus-visible styles, reduced-motion support and 44px touch targets on mobile.
- **Sanitized flagship evidence** (`evidence.html`): case-study page for the 37-screen / 138-rule asset and security platform — scope, sanitized architecture diagram, controls and ownership, and an explicit "deliberately withheld" list. No client data, rule text, credentials, endpoints, real screenshots or vulnerable details. Reachable via nav, proof/experience links, terminal `open evidence`, and `notes/flagship-evidence.md`.
- **Terminal** (`#terminal`): banner, welcome line with the current identity, suggestion chips, tab completion, history, Ctrl+C/Ctrl+L/Ctrl+U, clickable links, safe ANSI rendering, persistent localStorage writes (`vsh_fs_v1`, `vsh_history_v1`, `vsh_aliases_v1`) and `reset` to restore the filesystem. Terminal output scrolls internally without jumping the static page.
- **Virtual filesystem**: `README.md`, `about.md`, `skills.md`, `resume.md`, `relocation.md`, `timeline.md`, `contact.md`, `projects/*.md` (generated for all 7 projects — no dangling listings), `notes/*.md` (XSS, prompt injection, flagship evidence), dotfiles, `/etc/*`, `/tmp`, `/bin/<command>` manuals and dynamic `/proc` files. `.plan` is not present.
- **Realistic file timestamps**: base files use `window.PORTFOLIO_FILE_MTIMES` with varied per-file dates (project update dates, doc edits, dotfiles, system files) instead of a single release date or visit time. Directory mtimes are derived from their newest child; files written in the terminal keep their real write time.
- **Command groups**: files & directories, text processing, personal (`about`, `skills`, `projects`, `notes`, `contact`, `timeline`, `resume`, `relocation`, `help`), system/hardware (`neofetch`, `lscpu`, `lsblk`, `sensors`, `free`, `df`, `ps`, `uptime`, `id`, etc. with personal notes) and fun (`fortune`, `cowsay`, `ping`, `sudo hire-me`, etc.). Run `help` in the terminal for the full list.
- **Actions**: `resume --pdf`, `open cv`, `open linkedin`, `open evidence`, `open github`, `open email` and `open site` work. There is intentionally no `shop`/`buy` command until the Gumroad product is published.

## Project structure

```
index.html                  # Static-first landing page + embedded terminal container
evidence.html               # Sanitized flagship platform case study (no JS required)
assets/Henrique-Carvalho-CV.pdf  # One-page ATS-friendly CV export
css/style.css               # Landing page, evidence page + terminal styles, responsive/accessibility rules
js/data.js                  # Single source of truth: profile, proof, experience, projects, virtual files, mtimes
js/vfs.js                   # Virtual filesystem with persistent localStorage overlay and varied base mtimes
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
- `[data-link]` elements on the static page (email, GitHub, LinkedIn, CV, site) hydrate from `js/data.js` at load time. Keep the static HTML fallbacks and mirror copy in `index.html` and `evidence.html` in sync — both pages must remain readable without JavaScript.
- When adding a project in `js/data.js`, include `slug`, `updated` (ISO date for `PORTFOLIO_FILE_MTIMES`), `repo`, `summary`, `body`; its file `/home/vertigo/projects/<slug>.md` is generated automatically. Remove projects from the list if they do not exist — never leave a dead listing.
- CV PDF is rendered with WeasyPrint from a single-column A4 HTML template. Regenerate and commit `assets/Henrique-Carvalho-CV.pdf` whenever resume facts change, and keep it in sync with `resume.md`.
- Do not add private vault, client, employer-internal or health/personal data to the site, evidence page or virtual filesystem. Keep all proof points sanitized.
- Colors and layout tokens live at the top of `css/style.css`.

## Deployment

```bash
git status
git add -A
git commit -m "Re-link CV/LinkedIn, vary timestamps, add sanitized evidence page"
git push origin main   # SSH remote: git@github.com:VertigoFromOuterSpace/vertigo.github.io.git
```

GitHub Pages publishes `main` automatically. After pushing, verify the live page, `evidence.html`, `assets/Henrique-Carvalho-CV.pdf` and terminal commands (`resume --pdf`, `open linkedin`, `open evidence`, `ls -la`, `stat notes/flagship-evidence.md`) in a browser.
