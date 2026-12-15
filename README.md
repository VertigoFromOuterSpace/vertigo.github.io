# Henrique Carvalho (Vertigo) — Portfolio

**Security Engineer, Incident Response and AI Security · CISO at ClasseTech, Brasília · Penetration testing, web and AI/LLM application security**

Live: https://vertigofromouterspace.github.io/vertigo.github.io/

A terminal-first portfolio: the full-screen Unix-like terminal is the only visible surface, with a hidden readable mirror of the same facts for search engines, ATS parsers and screen readers. The terminal provides a virtual filesystem, pipes, redirection, tab completion, history and 70 commands.

## Current status & remaining blockers

- **LinkedIn — live.** `https://www.linkedin.com/in/henrique-lopes-carvalho/` is in the hidden mirror, JSON-LD `sameAs`, `~/contact.md`, `open linkedin` and `curl linkedin`.
- **CV PDF — live.** `assets/Henrique-Carvalho-CV.pdf` is a one-page ATS-friendly PDF matching the current facts. Reachable via `resume`, `resume --pdf`, `open cv`, `open resume`, `~/resume.md` and the hidden mirror.
- **Gumroad / shop — not advertised until published.** Planned product: **LLM Agent Security Audit Kit**, planned URL `https://henricarvalho.gumroad.com/l/ypxmdz`. Last live check on 2026-12-15 returned HTTP 200 with price 49 USD metadata, but the embedded state said `"is_published": false`. Do **not** add a buy link, price, `shop`/`buy` commands or shop copy until it is actually published; then add the live link, price and command.
- **GitHub profile bio — manual step.** Profile README repo (`VertigoFromOuterSpace/VertigoFromOuterSpace`) is updated to the English Security Engineer identity (commit `34cf775`). The GitHub profile bio could not be updated via API because the available OAuth token lacks the `user` scope (`PATCH /user` returned 404). Update it manually in GitHub → Edit profile to: `Security Engineer | Incident Response, Infrastructure and AI Security | LLM Security | Open to relocation to Europe`. Also point the profile website at the live site.

## Current facts in the terminal

- CISO at ClasseTech Soluções em Sistemas, Brasília, Brazil — May 2026 to present.
- Before that: Infrastructure and AI Analyst (Aug 2025 — May 2026), IT Support Intern (Jun 2023 — Jul 2025).
- Graduated August 2026. No degree title, institution or proctored certification is claimed.
- Sanitized proof: 12 department AI assistants in production; fixed an assistant claiming full legal support it did not have (now interpretation support only, out-of-scope escalation to a human); flagship asset and security platform with 37 screens and a 138-rule standard (Laravel/PHP + React, PostgreSQL, MFA TOTP, endpoint agent for inventory and remote commands); incident work covering VoIP compromise forensics, legacy system compromise analysis and repeated pentest cycles across company web systems (28 domains / 9 servers in one scope, no client data); daily security reporting and threat-intel watch for PHP, Laravel, Node, PostgreSQL and vendors.
- Skills split honestly: built/operated with AI assistance (architecture and review mine): PHP 8.4/Laravel 13, Node/TypeScript, PostgreSQL, Docker, nginx, Tailscale, Cloudflare; unaided coding practice in progress: Python, security automation, log parsing, APIs; security: incident response, forensics, vulnerability management, AppSec review, LLM prompt injection testing.
- Certifications: Codecademy courses only so far — no proctored certification claimed. Next planned when funded: ISC2 CC or Security+, then employer-sponsored PEN-200 after landing in Europe. The Codecademy AWS course is not an AWS certification.
- Europe: open to relocation to Europe (visa sponsorship required) for Security Engineer, AppSec Engineer, or Detection and Automation Engineer roles; English working, German beginner, Portuguese native; timezone `America/Sao_Paulo` until relocation; remote interviews available.

## Design & features

- **Visible surface: terminal only** (`index.html`, ids `terminal`, `output`, `prompt`, `terminalInput`, `chips`). Full viewport (`100dvh`), internal output scroll, no page scroll. Banner is `aria-hidden`; input is labelled; links are safe and clickable.
- **Touch-first suggestions at the bottom**: suggestion chips (`about`, `resume`, `projects`, `evidence`, `relocation`, `contact`, `skills`, `neofetch`, `help`) sit at the bottom of the terminal. On touch devices/mobile they are 44px tall, horizontally swipeable, and the input uses 16px text to avoid iOS zoom. Input auto-focuses only on fine-pointer devices.
- **Hidden readable mirror** (`#static-content.sr-only`): semantically marked-up About, Experience, Evidence, Projects, Skills, Relocation and Contact content mirroring the terminal facts. Visually hidden with clip/1px positioning (not `display:none`), kept in the DOM and accessibility tree for SEO, ATS and screen readers; its links use `tabindex="-1"` so they do not pollute keyboard tab order. Meta description, Open Graph/Twitter tags, canonical, favicon and `Person` JSON-LD (GitHub + LinkedIn `sameAs`) are current. A fixed `<noscript>` fallback shows contact/CV links if JavaScript is disabled.
- **No JavaScript visual static landing page**: the previous static-first landing page and separate evidence page were removed. The corrected facts live in commands, virtual files and the hidden mirror.
- **Flagship evidence — sanitized** (`evidence` command / `notes/flagship-evidence.md`): scope (37 screens, 138 rules), stack, sanitized architecture, honest ownership split and explicit "deliberately withheld" list. No client data, rule text, credentials, endpoints, real screenshots or vulnerable details. Also mirrored in hidden static content.
- **Terminal capabilities**: banner, welcome line with current identity, tab completion, history, Ctrl+C/Ctrl+L/Ctrl+U, clickable links, safe ANSI rendering, persistent localStorage writes (`vsh_fs_v1`, `vsh_history_v1`, `vsh_aliases_v1`) and `reset` to restore the filesystem.
- **Virtual filesystem**: `README.md`, `about.md`, `skills.md`, `resume.md`, `relocation.md`, `timeline.md`, `contact.md`, `projects/*.md` (generated for all 7 projects — no dangling listings), `notes/*.md` (XSS, prompt injection, flagship evidence), dotfiles, `/etc/*`, `/tmp`, `/bin/<command>` manuals and dynamic `/proc` files. `.plan` is absent.
- **Realistic file timestamps**: base files use `window.PORTFOLIO_FILE_MTIMES` with varied per-file dates instead of one release date or visit time. Directory mtimes derive from their newest child; terminal writes use real write time.
- **Command groups**: files & directories, text processing, personal (`about`, `skills`, `projects`, `notes`, `evidence`, `contact`, `timeline`, `resume`, `relocation`), system/hardware (`neofetch`, `lscpu`, `lsblk`, `sensors`, `free`, `df`, `ps`, `uptime`, `id`, etc. with personal notes) and fun (`fortune`, `cowsay`, `ping`, `sudo hire-me`, `open`, `curl`, etc.). Run `help` for the full list.
- **Actions**: `resume --pdf`, `open cv`, `open linkedin`, `open github`, `open email`, `open site`, `evidence`, `relocation`, `contact`. There is intentionally no `shop`/`buy` command until Gumroad is published.

## Project structure

```
index.html                  # Full-screen terminal + hidden semantic mirror for SEO/ATS/screen readers
assets/Henrique-Carvalho-CV.pdf  # One-page ATS-friendly CV export
css/style.css               # Terminal-only styles, touch targets, sr-only mirror, no-JS fallback
js/data.js                  # Single source of truth: profile, proof, experience, projects, virtual files, mtimes
js/vfs.js                   # Virtual filesystem with persistent localStorage overlay and varied base mtimes
js/commands.js              # 70 terminal commands, ANSI rendering, man pages
js/shell.js                 # Parser: quotes, pipes, &&/||/;, redirects, globs, variables, aliases, history, completion
js/terminal.js              # Terminal UI, ANSI/link rendering, keyboard handling, hidden-mirror link hydration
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

- Edit `js/data.js` for profile fields (`user`), `relocation`, `education`, `certifications`, `skills`, `proof`, `experience`, `projects`, `suggestions`, `quips`, `interests`, `fortunes` and virtual files. Commands, `resume.md`, project files, man pages and `/bin` entries regenerate from it.
- Keep the hidden mirror in `index.html` and the visible `resume.md` / `contact.md` facts in sync when profile facts or links change. Hidden links have `data-link` attributes and hydrate from `js/data.js` (email, GitHub, LinkedIn, CV), but the mirrored text fallbacks should stay accurate for non-JS crawlers.
- When adding a project in `js/data.js`, include `slug`, `updated` (ISO date for `PORTFOLIO_FILE_MTIMES`), `repo`, `summary`, `body`; its file `/home/vertigo/projects/<slug>.md` is generated automatically. Remove projects from the list if they do not exist — never leave a dead listing.
- CV PDF is rendered with WeasyPrint from a single-column A4 HTML template. Regenerate and commit `assets/Henrique-Carvalho-CV.pdf` whenever resume facts change, and keep it in sync with `resume.md`.
- Do not add private vault, client, employer-internal or health/personal data to the site or virtual filesystem. Keep all proof points sanitized.
- Colors and terminal tokens live at the top of `css/style.css`.

## Deployment

```bash
git status
git add -A
git commit -m "Revert to terminal-only visual with hidden SEO/ATS mirror"
git push origin main   # SSH remote: git@github.com:VertigoFromOuterSpace/vertigo.github.io.git
```

GitHub Pages publishes `main` automatically. After pushing, verify the live page, `assets/Henrique-Carvalho-CV.pdf` and terminal commands (`resume`, `resume --pdf`, `open linkedin`, `evidence`, `ls -la`, `stat notes/flagship-evidence.md`) in a browser.
