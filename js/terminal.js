// ---------------------------------------------------------------------------
// Terminal UI: rendering (ANSI + links), input loop, history navigation,
// tab completion, welcome banner and clickable command suggestions.
// ---------------------------------------------------------------------------

(function () {
  const PORTFOLIO = window.PORTFOLIO;
  const VTerm = window.VTerm;
  const VFS = window.VFS;

  const outputEl = document.getElementById('output');
  const inputEl = document.getElementById('terminalInput');
  const promptEl = document.getElementById('prompt');
  const chipsEl = document.getElementById('chips');
  const terminalEl = document.getElementById('terminal');

  const HISTORY_KEY = 'vsh_history_v1';
  const ALIAS_KEY = 'vsh_aliases_v1';
  const FS_KEY = 'vsh_fs_v1';

  const ANSI_COLORS = {
    30: '#5c6370',
    31: '#ff6b6b',
    32: '#7ee787',
    33: '#f2cc60',
    34: '#79c0ff',
    35: '#d2a8ff',
    36: '#56d4dd',
    37: '#e6edf3',
    90: '#8b949e',
    91: '#ff7b72',
    92: '#7ee787',
    93: '#f2cc60',
    94: '#79c0ff',
    95: '#d2a8ff',
    96: '#56d4dd',
    97: '#ffffff'
  };

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    })[ch]);
  }

  const URL_RE = /(https?:\/\/[^\s<>"']+|[\w.+-]+@[\w-]+(?:\.[\w-]+)+)/g;

  function linkify(text) {
    let out = '';
    let last = 0;
    let match;
    URL_RE.lastIndex = 0;
    while ((match = URL_RE.exec(text)) !== null) {
      out += escapeHtml(text.slice(last, match.index));
      let raw = match[0];
      let trailing = '';
      const trailMatch = raw.match(/[.,;:]+$/);
      if (trailMatch && raw.startsWith('http')) {
        trailing = trailMatch[0];
        raw = raw.slice(0, -trailing.length);
      }
      const href = raw.startsWith('http') ? raw : 'mailto:' + raw;
      out += `<a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(raw)}</a>${escapeHtml(trailing)}`;
      last = match.index + match[0].length;
    }
    out += escapeHtml(text.slice(last));
    return out;
  }

  function ansiToHtml(input) {
    const text = String(input);
    const parts = text.split(/(\x1b\[[0-9;]*m)/);
    const state = { color: null, bold: false, underline: false, reverse: false };
    let html = '';

    function applyCodes(codeStr) {
      const codes = codeStr.split(';').filter((s) => s !== '');
      if (!codes.length) {
        state.color = null;
        state.bold = false;
        state.underline = false;
        state.reverse = false;
        return;
      }
      codes.forEach((code) => {
        const n = parseInt(code, 10);
        if (n === 0) {
          state.color = null;
          state.bold = false;
          state.underline = false;
          state.reverse = false;
        } else if (n === 1) state.bold = true;
        else if (n === 22) state.bold = false;
        else if (n === 4) state.underline = true;
        else if (n === 24) state.underline = false;
        else if (n === 7) state.reverse = true;
        else if (n === 27) state.reverse = false;
        else if (n === 39) state.color = null;
        else if (n === 49) state.reverse = false;
        else if (ANSI_COLORS[n]) state.color = ANSI_COLORS[n];
      });
    }

    for (const part of parts) {
      if (!part) continue;
      const m = part.match(/^\x1b\[([0-9;]*)m$/);
      if (m) {
        applyCodes(m[1]);
        continue;
      }
      const styles = [];
      if (state.reverse) {
        styles.push('background-color:' + (state.color || '#e6edf3'));
        styles.push('color:#0a0a0c');
      } else if (state.color) {
        styles.push('color:' + state.color);
      }
      if (state.bold) styles.push('font-weight:700');
      if (state.underline) styles.push('text-decoration:underline');
      const content = linkify(part);
      if (styles.length) html += `<span style="${styles.join(';')}">${content}</span>`;
      else html += content;
    }
    return html;
  }

  function scrollToBottom() {
    // Only scroll the terminal output box — never jump the static page.
    outputEl.scrollTop = outputEl.scrollHeight;
  }

  function appendOutput(raw, className) {
    if (raw === null || raw === undefined) return;
    let text = String(raw).replace(/\n+$/, '');
    if (text === '') return;
    const div = document.createElement('div');
    div.className = 'output-line' + (className ? ' ' + className : '');
    if (className && className.split(/\s+/).includes('banner')) {
      div.setAttribute('aria-hidden', 'true');
    }
    div.innerHTML = ansiToHtml(text);
    outputEl.appendChild(div);
    scrollToBottom();
  }

  function displayDir(cwd) {
    const home = PORTFOLIO.user.shell ? '/home/' + PORTFOLIO.user.username : '/home/vertigo';
    if (cwd === home) return '~';
    if (cwd.startsWith(home + '/')) return '~' + cwd.slice(home.length);
    return cwd;
  }

  // -------------------------------------------------------------------------
  // Virtual filesystem + shell setup
  // -------------------------------------------------------------------------

  const vfs = new VFS(window.PORTFOLIO_FILES, FS_KEY, '/home/vertigo', window.PORTFOLIO_FILE_MTIMES);

  // Every command exists as a file in /bin containing its manual page.
  const commandList = VTerm.commands;
  const commandMap = {};
  commandList.forEach((cmd) => {
    commandMap[cmd.name] = cmd;
    vfs.setBaseFile('/bin/' + cmd.name, VTerm.formatManPage(cmd));
  });

  // Dynamic /proc files based on the visitor's browser.
  (function addProcFiles() {
    const nav = typeof navigator !== 'undefined' ? navigator : {};
    const cores = Math.max(1, nav.hardwareConcurrency || 4);
    const cpuLines = [];
    for (let i = 0; i < cores; i++) {
      cpuLines.push(`processor\t: ${i}`);
      cpuLines.push('vendor_id\t: JavaScript Virtual CPU');
      cpuLines.push('model name\t: Web Computing Core');
      cpuLines.push('');
    }
    cpuLines.push(`platform\t: ${nav.platform || 'unknown'}`);
    cpuLines.push(`language\t: ${nav.language || 'en-US'}`);
    cpuLines.push(`user agent\t: ${nav.userAgent || 'unknown'}`);
    const memMb = (nav.deviceMemory || 8) * 1024;
    const meminfo = [
      `MemTotal:       ${String(memMb * 1024).padStart(8)} kB`,
      `MemFree:        ${String(Math.floor(memMb * 1024 * 0.55)).padStart(8)} kB`,
      `MemAvailable:   ${String(Math.floor(memMb * 1024 * 0.7)).padStart(8)} kB`
    ].join('\n') + '\n';
    vfs.setBaseFile('/proc/version', `VertigoOS version 6.12.0-vsh (vertigo@vfos) #1 SMP PREEMPT_DYNAMIC ${new Date().toUTCString()}\n`, Date.now());
    vfs.setBaseFile('/proc/cpuinfo', cpuLines.join('\n') + '\n', Date.now());
    vfs.setBaseFile('/proc/meminfo', meminfo, Date.now());
  })();

  const api = {
    clear: () => {
      outputEl.innerHTML = '';
    },
    open: (url) => {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  const shell = new VTerm.Shell({
    vfs,
    commands: commandMap,
    commandList,
    profile: PORTFOLIO,
    api,
    defaultAliases: {
      ll: 'ls -l',
      la: 'ls -la',
      cls: 'clear',
      cv: 'resume'
    }
  });

  // -------------------------------------------------------------------------
  // Prompt & history echo
  // -------------------------------------------------------------------------

  function promptMarkup(dir) {
    const u = PORTFOLIO.user;
    return `<span class="prompt-user">${escapeHtml(u.username)}@${escapeHtml(u.hostname)}</span>` +
      `<span class="prompt-sep">:</span>` +
      `<span class="prompt-path">${escapeHtml(dir)}</span>` +
      `<span class="prompt-symbol">$</span>`;
  }

  function updatePrompt() {
    promptEl.innerHTML = promptMarkup(displayDir(shell.cwd));
  }

  function addHistoryLine(dir, command) {
    const line = document.createElement('div');
    line.className = 'history-line';
    line.innerHTML = promptMarkup(dir) + ' <span class="history-command">' + escapeHtml(command) + '</span>';
    outputEl.appendChild(line);
  }

  // -------------------------------------------------------------------------
  // Command submission
  // -------------------------------------------------------------------------

  let historyIndex = shell.history.length;
  let pendingDraft = null;

  function submitCommand(line) {
    const trimmed = String(line || '').trim();
    if (!trimmed) return;
    addHistoryLine(displayDir(shell.cwd), line);
    shell.addHistory(line);
    historyIndex = shell.history.length;
    pendingDraft = null;
    const result = shell.executeLine(line);
    if (result.out) appendOutput(result.out);
    updatePrompt();
    scrollToBottom();
  }

  // -------------------------------------------------------------------------
  // Welcome screen
  // -------------------------------------------------------------------------

  function printWelcome() {
    const u = PORTFOLIO.user;
    const banner = '\x1b[31m' + PORTFOLIO.banner + '\x1b[0m';
    appendOutput(banner, 'banner');
    appendOutput(
      `Welcome to vertigo.sh — an interactive terminal portfolio.\n` +
      `\x1b[1m${u.name} (${u.alias})\x1b[0m · ${u.role}${u.company ? ' at ' + u.company : ''} · ${u.tagline}\n\n` +
      `Start with \x1b[36mresume\x1b[0m, \x1b[36mabout\x1b[0m, \x1b[36mprojects\x1b[0m, \x1b[36mrelocation\x1b[0m or \x1b[36mshop\x1b[0m.\n` +
      `\x1b[36mhelp\x1b[0m lists every command · \x1b[36mtree ~\x1b[0m explores files · Tab completes · ↑/↓ history · files persist in your browser.`,
      'welcome'
    );
  }

  function renderChips() {
    chipsEl.innerHTML = '';
    PORTFOLIO.suggestions.forEach((cmd) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chip';
      btn.textContent = cmd;
      btn.addEventListener('click', () => {
        submitCommand(cmd);
        if (window.matchMedia('(pointer: fine)').matches) inputEl.focus();
      });
      chipsEl.appendChild(btn);
    });
  }

  // -------------------------------------------------------------------------
  // Input events
  // -------------------------------------------------------------------------

  inputEl.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      const line = inputEl.value;
      inputEl.value = '';
      submitCommand(line);
      return;
    }

    if (event.key === 'ArrowUp') {
      if (!shell.history.length) return;
      event.preventDefault();
      if (historyIndex >= shell.history.length) {
        pendingDraft = inputEl.value;
        historyIndex = shell.history.length;
      }
      if (historyIndex > 0) historyIndex--;
      inputEl.value = shell.history[historyIndex] || '';
      requestAnimationFrame(() => {
        inputEl.selectionStart = inputEl.selectionEnd = inputEl.value.length;
      });
      return;
    }

    if (event.key === 'ArrowDown') {
      if (!shell.history.length) return;
      event.preventDefault();
      if (historyIndex < shell.history.length) {
        historyIndex++;
        if (historyIndex === shell.history.length) inputEl.value = pendingDraft || '';
        else inputEl.value = shell.history[historyIndex] || '';
      }
      return;
    }

    if (event.key === 'Tab') {
      event.preventDefault();
      const result = shell.complete(inputEl.value);
      inputEl.value = result.line;
      if (result.candidates && result.candidates.length > 1) {
        appendOutput('\x1b[36m' + result.candidates.join('  ') + '\x1b[0m', 'completion-line');
      }
      requestAnimationFrame(() => {
        inputEl.selectionStart = inputEl.selectionEnd = inputEl.value.length;
      });
      return;
    }

    if (event.ctrlKey && (event.key === 'l' || event.key === 'L')) {
      event.preventDefault();
      outputEl.innerHTML = '';
      return;
    }

    if (event.ctrlKey && (event.key === 'c' || event.key === 'C')) {
      event.preventDefault();
      if (inputEl.value) {
        addHistoryLine(displayDir(shell.cwd), inputEl.value + '^C');
        inputEl.value = '';
      }
      historyIndex = shell.history.length;
      pendingDraft = null;
      return;
    }

    if (event.ctrlKey && (event.key === 'u' || event.key === 'U')) {
      event.preventDefault();
      inputEl.value = '';
      return;
    }
  });

  terminalEl.addEventListener('click', (event) => {
    if (event.target.closest('a, button')) return;
    const selection = window.getSelection ? window.getSelection().toString() : '';
    if (selection) return;
    const finePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
    if (finePointer || event.target.closest('.input-line')) inputEl.focus();
  });

  // -------------------------------------------------------------------------
  // Static page hydration (links + São Paulo clock)
  // -------------------------------------------------------------------------

  function hydrateStaticPage() {
    const u = PORTFOLIO.user;
    const shop = PORTFOLIO.shop || {};
    const links = {
      linkedin: u.linkedin,
      github: u.github,
      site: u.site,
      cv: u.cv,
      resume: u.cv,
      shop: shop.url,
      gumroad: shop.url,
      email: u.email ? 'mailto:' + u.email : ''
    };
    document.querySelectorAll('[data-link]').forEach((el) => {
      const key = el.getAttribute('data-link');
      const value = links[key];
      if (value) el.setAttribute('href', value);
    });

    const timeEls = document.querySelectorAll('[data-sp-time]');
    if (timeEls.length) {
      const paintTime = () => {
        let label = 'UTC−3';
        try {
          const time = new Intl.DateTimeFormat('en-GB', {
            timeZone: 'America/Sao_Paulo',
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
          }).format(new Date());
          label = time + ' (UTC−3)';
        } catch (err) { /* keep fallback */ }
        timeEls.forEach((el) => { el.textContent = label; });
      };
      paintTime();
      setInterval(paintTime, 30000);
    }
  }

  // -------------------------------------------------------------------------
  // Boot
  // -------------------------------------------------------------------------

  hydrateStaticPage();
  printWelcome();
  renderChips();
  updatePrompt();
  inputEl.value = '';
  const finePointer = () => window.matchMedia && window.matchMedia('(pointer: fine)').matches;
  const focusTerminal = () => {
    if (!finePointer()) return;
    try { inputEl.focus({ preventScroll: true }); } catch (err) { inputEl.focus(); }
  };
  if (window.location && window.location.hash === '#terminal') focusTerminal();
  window.addEventListener('hashchange', () => {
    if (window.location.hash === '#terminal') focusTerminal();
  });
})();
