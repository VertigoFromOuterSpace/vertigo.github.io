// ---------------------------------------------------------------------------
// Vertigo Shell (vsh): tokenizer, parser, pipes, redirection, chaining,
// variable expansion, globbing, aliases, history and tab completion.
// ---------------------------------------------------------------------------

(function () {
  const VFS = window.VFS;
  const ESC = '\x1b[';
  const RESET = ESC + '0m';
  const red = (t) => ESC + '31m' + t + RESET;

  const HISTORY_KEY = 'vsh_history_v1';
  const ALIAS_KEY = 'vsh_aliases_v1';

  let tokenizeError = null;

  function tokenize(line) {
    const tokens = [];
    let cur = '';
    let has = false;
    let quoted = false;
    let quote = null;
    let escaped = false;
    tokenizeError = null;
    const pushWord = () => {
      tokens.push({ type: 'word', value: cur, quoted });
      cur = '';
      has = false;
      quoted = false;
    };
    for (let i = 0; i < line.length; i++) {
      const c = line[i];
      if (escaped) {
        cur += c;
        has = true;
        quoted = true;
        escaped = false;
        continue;
      }
      if (quote === "'") {
        if (c === "'") quote = null;
        else { cur += c; has = true; quoted = true; }
        continue;
      }
      if (quote === '"') {
        if (c === '"') quote = null;
        else if (c === '\\' && i + 1 < line.length && '"\\$`'.includes(line[i + 1])) {
          i++;
          cur += line[i];
          has = true;
          quoted = true;
        } else {
          cur += c;
          has = true;
          quoted = true;
        }
        continue;
      }
      if (c === '\\') {
        escaped = true;
        has = true;
        quoted = true;
        continue;
      }
      if (c === "'" || c === '"') {
        quote = c;
        has = true;
        quoted = true;
        continue;
      }
      if (/\s/.test(c)) {
        if (has) pushWord();
        continue;
      }
      if ('|&;<>'.includes(c)) {
        if (has) pushWord();
        const two = line.slice(i, i + 2);
        if (two === '&&' || two === '||' || two === '>>') {
          tokens.push({ type: 'op', value: two });
          i++;
        } else if (c === '|' || c === ';' || c === '>' || c === '<') {
          tokens.push({ type: 'op', value: c });
        } else {
          // Single '&' is not supported as background; treat as literal word.
          tokens.push({ type: 'word', value: '&', quoted: false });
        }
        continue;
      }
      cur += c;
      has = true;
    }
    if (quote) tokenizeError = quote === "'" ? "unexpected EOF while looking for matching `''" : 'unexpected EOF while looking for matching `"\'';
    if (escaped) {
      cur += '\\';
      has = true;
    }
    if (has) pushWord();
    return tokens;
  }

  function parseLine(line) {
    const tokens = tokenize(line);
    if (tokenizeError) return { chains: [], error: 'syntax error: ' + tokenizeError };
    const chains = [];
    let chain = [];
    let pipeline = [];
    let segment = { argv: [], redirects: [] };
    let pendingChainOp = null;
    let pendingRedirect = null;
    let expectingSegment = false;
    let error = null;

    const segmentHasContent = () => segment.argv.length > 0 || segment.redirects.length > 0;
    const flushSegment = () => {
      if (segmentHasContent()) pipeline.push(segment);
      segment = { argv: [], redirects: [] };
    };
    const commitPipeline = () => {
      flushSegment();
      if (pipeline.length) {
        chain.push({ op: pendingChainOp, pipeline });
        pendingChainOp = null;
      }
      pipeline = [];
    };
    const commitChain = () => {
      commitPipeline();
      if (chain.length) chains.push(chain);
      chain = [];
    };

    for (const tok of tokens) {
      if (tok.type === 'word') {
        expectingSegment = false;
        if (pendingRedirect) {
          segment.redirects.push({ op: pendingRedirect, target: tok.value });
          pendingRedirect = null;
        } else {
          segment.argv.push({ value: tok.value, quoted: tok.quoted });
        }
        continue;
      }
      const op = tok.value;
      if (op === '|') {
        if (pendingRedirect) { error = 'syntax error near unexpected token `|\''; break; }
        if (expectingSegment || !segmentHasContent()) { error = 'syntax error near unexpected token `|\''; break; }
        flushSegment();
        expectingSegment = true;
      } else if (op === ';') {
        if (pendingRedirect) { error = 'syntax error: unexpected end of input'; break; }
        if (expectingSegment) { error = 'syntax error near unexpected token `;\''; break; }
        commitChain();
      } else if (op === '&&' || op === '||') {
        if (pendingRedirect) { error = 'syntax error: unexpected end of input'; break; }
        if (expectingSegment || !segmentHasContent()) { error = 'syntax error near unexpected token `' + op + '\''; break; }
        commitPipeline();
        pendingChainOp = op;
      } else if (op === '>' || op === '>>' || op === '<') {
        if (pendingRedirect) { error = 'syntax error near unexpected token'; break; }
        expectingSegment = false;
        pendingRedirect = op;
      }
    }
    if (!error && pendingRedirect) error = 'syntax error: expected file after redirection';
    if (!error && expectingSegment) error = 'syntax error: unexpected end of input';
    if (!error && pendingChainOp && !segmentHasContent()) error = 'syntax error: unexpected end of input';
    if (!error) commitChain();
    return { chains, error };
  }

  function lcp(strings) {
    if (!strings.length) return '';
    let prefix = strings[0];
    for (let i = 1; i < strings.length; i++) {
      while (!strings[i].startsWith(prefix)) {
        prefix = prefix.slice(0, -1);
        if (!prefix) return '';
      }
    }
    return prefix;
  }

  function relativePath(fromDir, target) {
    const f = fromDir.split('/').filter(Boolean);
    const t = target.split('/').filter(Boolean);
    let i = 0;
    while (i < f.length && i < t.length && f[i] === t[i]) i++;
    const up = new Array(f.length - i).fill('..');
    const rest = t.slice(i);
    return up.concat(rest).join('/') || '.';
  }

  function stripAnsi(s) {
    return String(s).replace(/\x1b\[[0-9;]*m/g, '');
  }

  function editDistance(a, b) {
    const dp = [];
    for (let i = 0; i <= a.length; i++) {
      dp[i] = [i];
      for (let j = 1; j <= b.length; j++) {
        dp[i][j] = i === 0 ? j : Math.min(
          dp[i - 1][j] + 1,
          dp[i][j - 1] + 1,
          dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
        );
      }
    }
    return dp[a.length][b.length];
  }

  class Shell {
    constructor(options) {
      this.vfs = options.vfs;
      this.commands = options.commands;
      this.commandList = options.commandList;
      this.profile = options.profile;
      this.api = options.api;
      this.sessionStart = Date.now();
      this.cwd = this.vfs.home;
      this.env = {
        HOME: this.vfs.home,
        USER: this.profile.user.username,
        HOSTNAME: this.profile.user.hostname,
        SHELL: this.profile.user.shell || '/bin/vsh',
        PATH: '/bin:/usr/bin:/usr/local/bin',
        LANG: 'en_US.UTF-8',
        PWD: this.cwd,
        OLDPWD: '',
        '?': '0'
      };
      this.aliases = Object.assign({}, options.defaultAliases || {});
      this.history = [];
      this._loadState();
    }

    _loadState() {
      try {
        if (typeof localStorage === 'undefined') return;
        const rawAliases = localStorage.getItem(ALIAS_KEY);
        if (rawAliases) {
          const parsed = JSON.parse(rawAliases);
          if (parsed && typeof parsed === 'object') {
            Object.keys(parsed).forEach((k) => { this.aliases[k] = String(parsed[k]); });
          }
        }
        const rawHistory = localStorage.getItem(HISTORY_KEY);
        if (rawHistory) {
          const parsed = JSON.parse(rawHistory);
          if (Array.isArray(parsed)) this.history = parsed.slice(-500);
        }
      } catch (err) { /* ignore */ }
    }

    saveAliases() {
      try {
        if (typeof localStorage === 'undefined') return;
        localStorage.setItem(ALIAS_KEY, JSON.stringify(this.aliases));
      } catch (err) { /* ignore */ }
    }

    addHistory(line) {
      const trimmed = line.trim();
      if (!trimmed) return;
      if (this.history[this.history.length - 1] !== trimmed) this.history.push(trimmed);
      if (this.history.length > 500) this.history = this.history.slice(-500);
      try {
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem(HISTORY_KEY, JSON.stringify(this.history));
        }
      } catch (err) { /* ignore */ }
    }

    clearHistory() {
      this.history = [];
      try {
        if (typeof localStorage !== 'undefined') localStorage.removeItem(HISTORY_KEY);
      } catch (err) { /* ignore */ }
    }

    makeContext(extra) {
      const shell = this;
      const opts = extra || {};
      return {
        vfs: shell.vfs,
        profile: shell.profile,
        env: shell.env,
        aliases: shell.aliases,
        commands: shell.commands,
        commandList: shell.commandList,
        history: shell.history,
        home: shell.vfs.home,
        get cwd() { return shell.cwd; },
        stdin: opts.stdin == null ? null : opts.stdin,
        color: opts.color !== false,
        sessionStart: shell.sessionStart,
        setCwd: (abs) => {
          if (shell.cwd !== abs) shell.env.OLDPWD = shell.cwd;
          shell.cwd = abs;
          shell.env.PWD = abs;
        },
        clear: () => shell.api.clear(),
        resetFS: () => {
          shell.vfs.reset();
          shell.cwd = shell.vfs.home;
          shell.env.PWD = shell.cwd;
          shell.env.OLDPWD = '';
        },
        open: (url) => shell.api.open(url),
        clearHistory: () => shell.clearHistory(),
        saveAliases: () => shell.saveAliases()
      };
    }

    expandWord(word, preserveStyle) {
      const shell = this;
      let value = String(word);
      value = value.replace(/\$(\?|\{[^}]+\}|[A-Za-z_][A-Za-z0-9_]*)/g, (match, name) => {
        const key = name.startsWith('{') ? name.slice(1, -1) : name;
        return shell.env[key] !== undefined ? String(shell.env[key]) : '';
      });
      if (value === '~') value = shell.env.HOME;
      else if (value.startsWith('~/')) value = shell.env.HOME + value.slice(1);
      return value;
    }

    expandTokens(argv) {
      const shell = this;
      const result = [];
      argv.forEach((item) => {
        const isObject = item && typeof item === 'object';
        const raw = isObject ? item.value : String(item);
        const quoted = isObject ? !!item.quoted : false;
        const expanded = shell.expandWord(raw);
        if (!quoted && (expanded.includes('*') || expanded.includes('?'))) {
          const matches = shell.vfs.glob(expanded, shell.cwd);
          if (matches.length) {
            const style = raw.startsWith('~/') ? 'home' : (raw.startsWith('/') ? 'abs' : 'rel');
            matches.forEach((abs) => {
              if (style === 'abs') result.push(abs);
              else if (style === 'home') result.push('~' + abs.slice(shell.vfs.home.length));
              else result.push(relativePath(shell.cwd, abs));
            });
            return;
          }
        }
        result.push(expanded);
      });
      return result;
    }

    expandAlias(argv) {
      let args = argv.map((item) => {
        if (item && typeof item === 'object') return { value: item.value, quoted: !!item.quoted };
        return { value: String(item), quoted: false };
      });
      let guard = 0;
      while (args.length && this.aliases[args[0].value] && guard++ < 10) {
        const aliasWords = tokenize(this.aliases[args[0].value])
          .filter((t) => t.type === 'word')
          .map((t) => ({ value: t.value, quoted: !!t.quoted }));
        args = aliasWords.concat(args.slice(1));
      }
      return args;
    }

    suggestCommand(name) {
      let best = null;
      let bestDist = 3;
      Object.keys(this.commands).forEach((candidate) => {
        const d = editDistance(name, candidate);
        if (d < bestDist) {
          bestDist = d;
          best = candidate;
        }
      });
      return best;
    }

    runPipeline(pipeline, lastCode) {
      const shell = this;
      let stdin = null;
      let out = '';
      let code = lastCode || 0;

      for (let idx = 0; idx < pipeline.length; idx++) {
        const segment = pipeline[idx];
        const hasDownstream = idx < pipeline.length - 1;
        const outRedirect = segment.redirects.find((r) => r.op === '>' || r.op === '>>');
        const inRedirect = segment.redirects.find((r) => r.op === '<');

        let segmentStdin = idx === 0 ? null : out;
        if (inRedirect) {
          const target = shell.vfs.resolve(shell.expandWord(inRedirect.target), shell.cwd);
          const content = shell.vfs.read(target);
          if (content === null) {
            return {
              out: red(`vsh: ${inRedirect.target}: No such file or directory`),
              code: 1
            };
          }
          segmentStdin = content;
        }

        let argv = shell.expandTokens(shell.expandAlias(segment.argv));
        if (!argv.length) {
          out = '';
          code = 0;
          continue;
        }
        const name = argv[0];
        const command = shell.commands[name];
        const color = !hasDownstream && !outRedirect;
        let result;

        if (!command) {
          const hint = shell.suggestCommand(name);
          result = {
            out: red(`${name}: command not found`) +
              (hint ? `\nDid you mean '${hint}'? Try help.` : `\nTry 'help' to see available commands.`),
            code: 127
          };
        } else {
          const ctx = shell.makeContext({ stdin: segmentStdin, color });
          try {
            const raw = command.run(argv.slice(1), ctx);
            if (typeof raw === 'string') result = { out: raw, code: 0 };
            else if (raw && typeof raw === 'object') {
              result = { out: raw.out == null ? '' : String(raw.out), code: raw.code || 0 };
            } else result = { out: '', code: 0 };
          } catch (err) {
            result = { out: red(`${name}: ${err.message}`), code: 1 };
          }
        }

        if (outRedirect) {
          const target = shell.vfs.resolve(shell.expandWord(outRedirect.target), shell.cwd);
          try {
            let payload = result.out;
            if (payload && !payload.endsWith('\n')) payload += '\n';
            shell.vfs.writeFile(target, payload, { append: outRedirect.op === '>>' });
            result = { out: '', code: result.code };
          } catch (err) {
            result = { out: red(`vsh: ${outRedirect.target}: ${err.message}`), code: 1 };
          }
        }

        out = hasDownstream ? stripAnsi(result.out) : result.out;
        code = result.code;
      }
      return { out, code };
    }

    executeLine(line) {
      const trimmed = String(line || '').trim();
      if (!trimmed) return { out: '', code: 0 };
      const parsed = parseLine(line);
      if (parsed.error) {
        return { out: red(`vsh: ${parsed.error}`), code: 2 };
      }
      const outputs = [];
      let lastCode = 0;
      parsed.chains.forEach((chain) => {
        let prevCode = 0;
        chain.forEach((entry) => {
          if (entry.op === '&&' && prevCode !== 0) return;
          if (entry.op === '||' && prevCode === 0) return;
          const res = this.runPipeline(entry.pipeline, this.env['?'] !== undefined ? Number(this.env['?']) : 0);
          if (res.out) outputs.push(res.out);
          prevCode = res.code;
          lastCode = res.code;
          this.env['?'] = String(lastCode);
        });
      });
      return { out: outputs.join('\n'), code: lastCode };
    }

    complete(line) {
      const shell = this;
      const startOfToken = (() => {
        let i = line.length;
        while (i > 0 && !/\s/.test(line[i - 1])) i--;
        return i;
      })();
      const token = line.slice(startOfToken);
      const before = line.slice(0, startOfToken);
      const wordsBefore = before.trim() ? before.trim().split(/\s+/) : [];
      const firstWordContext = wordsBefore.length === 0;

      // Command name completion
      if (firstWordContext && !token.includes('/')) {
        const names = Object.keys(shell.commands).concat(Object.keys(shell.aliases));
        const unique = Array.from(new Set(names)).sort();
        const matches = unique.filter((n) => n.startsWith(token));
        if (!matches.length) return { line, candidates: [] };
        if (matches.length === 1) {
          return { line: matches[0] + ' ', candidates: null };
        }
        const prefix = lcp(matches);
        let newLine = line;
        if (prefix.length > token.length) {
          newLine = before + prefix;
        }
        return { line: newLine, candidates: matches };
      }

      // Path completion
      const slashIdx = token.lastIndexOf('/');
      const dirPart = slashIdx >= 0 ? token.slice(0, slashIdx + 1) : '';
      const base = slashIdx >= 0 ? token.slice(slashIdx + 1) : token;
      const dirToResolve = dirPart === '' ? '.' : (dirPart === '/' ? '/' : dirPart);
      const expandedDir = shell.expandWord(dirToResolve);
      const absDir = shell.vfs.resolve(expandedDir, shell.cwd);
      if (!shell.vfs.isDir(absDir)) return { line, candidates: [] };

      const cmd = wordsBefore.length ? shell.expandAlias([wordsBefore[0]])[0].value : '';
      const dirsOnly = cmd === 'cd' || cmd === 'rmdir';
      const entries = shell.vfs.entries(absDir, { all: base.startsWith('.') }) || [];
      const matches = entries.filter((e) => {
        if (dirsOnly && e.type !== 'dir') return false;
        return e.name.startsWith(base);
      });
      if (!matches.length) return { line, candidates: [] };

      const buildToken = (entry, withSuffix) => dirPart + entry.name + (withSuffix && entry.type === 'dir' ? '/' : '');
      if (matches.length === 1) {
        const entry = matches[0];
        const completedToken = buildToken(entry, true);
        const suffix = entry.type === 'dir' ? '' : ' ';
        return { line: before + completedToken + suffix, candidates: null };
      }
      const fullNames = matches.map((e) => buildToken(e, true));
      const plain = matches.map((e) => e.name);
      const prefix = lcp(plain);
      let newLine = line;
      if (prefix.length > base.length) {
        newLine = before + dirPart + prefix;
      }
      return { line: newLine, candidates: fullNames };
    }
  }

  Shell.tokenize = tokenize;
  Shell.parseLine = parseLine;
  window.VTerm = window.VTerm || {};
  window.VTerm.Shell = Shell;
})();
