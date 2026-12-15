// ---------------------------------------------------------------------------
// Command definitions. Each command has metadata used to auto-generate man
// pages and /bin entries, plus a run(args, ctx) implementation.
//
// Output convention: return a string, or { out, code } where code is the
// exit status (non-zero for errors). `ctx.stdin` contains piped input.
// ---------------------------------------------------------------------------

(function () {
  const VFS = window.VFS;
  const ESC = '\x1b[';
  const RESET = ESC + '0m';

  function fg(code, text) {
    return ESC + code + 'm' + text + RESET;
  }
  const red = (t) => fg('31', t);
  const green = (t) => fg('32', t);
  const yellow = (t) => fg('33', t);
  const blue = (t) => fg('34', t);
  const magenta = (t) => fg('35', t);
  const cyan = (t) => fg('36', t);
  const gray = (t) => fg('90', t);
  const bold = (t) => fg('1', t);
  const boldCyan = (t) => ESC + '1;36m' + t + RESET;
  const boldBlue = (t) => ESC + '1;34m' + t + RESET;
  const boldGreen = (t) => ESC + '1;32m' + t + RESET;
  const boldYellow = (t) => ESC + '1;33m' + t + RESET;

  function fail(msg, code) {
    return { out: red(msg), code: code == null ? 1 : code };
  }

  function ok(out, code) {
    return { out: out || '', code: code || 0 };
  }

  function stripAnsi(s) {
    return String(s).replace(/\x1b\[[0-9;]*m/g, '');
  }

  function humanSize(n) {
    if (n < 1024) return String(n);
    if (n < 1024 * 1024) return (n / 1024).toFixed(1) + 'K';
    if (n < 1024 * 1024 * 1024) return (n / (1024 * 1024)).toFixed(1) + 'M';
    return (n / (1024 * 1024 * 1024)).toFixed(1) + 'G';
  }

  function formatDate(ms) {
    const d = new Date(ms || Date.now());
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const pad2 = (x) => String(x).padStart(2, '0');
    return months[d.getMonth()] + ' ' + String(d.getDate()).padStart(2, ' ') + ' ' +
      pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }

  function perms(node) {
    if (node.type === 'dir') return 'drwxr-xr-x';
    return '-rw-r--r--';
  }

  function displayPath(abs, ctx) {
    if (abs === ctx.home) return '~';
    if (abs.startsWith(ctx.home + '/')) return '~' + abs.slice(ctx.home.length);
    return abs;
  }

  function resolve(ctx, p) {
    return ctx.vfs.resolve(p, ctx.cwd);
  }

  function parseFlags(args) {
    const flags = new Set();
    const rest = [];
    for (let i = 0; i < args.length; i++) {
      const a = args[i];
      if (a === '--') {
        rest.push.apply(rest, args.slice(i + 1));
        break;
      }
      if (/^-[A-Za-z]+$/.test(a)) {
        for (const ch of a.slice(1)) flags.add(ch);
      } else {
        rest.push(a);
      }
    }
    return { flags, rest };
  }

  function renderDoc(text) {
    return text.split('\n').map((line) => {
      if (line.startsWith('# ')) return boldCyan(line.slice(2));
      if (line.startsWith('## ')) return boldYellow(line.slice(3));
      if (line.startsWith('- ')) return line.replace(/^- /, gray('• '));
      return line;
    }).join('\n');
  }

  // Appends a short personal note configured in PORTFOLIO.quips.<key>.
  // Skipped when output is piped/redirected so classic Unix parsing stays clean.
  function withQuip(ctx, key, text) {
    const notes = ctx.profile && ctx.profile.quips;
    const note = notes && notes[key];
    if (!note || !ctx.color) return text;
    return text + '\n\n' + gray('# ' + note);
  }

  function readStdinOrFiles(args, ctx, cmdName) {
    const files = args.filter((a) => !/^-[A-Za-z]+$/.test(a));
    const items = [];
    if (files.length === 0) {
      if (ctx.stdin != null) {
        items.push({ name: null, text: ctx.stdin });
        return { items };
      }
      return { error: fail(`${cmdName}: missing operand`) };
    }
    for (const f of files) {
      const abs = resolve(ctx, f);
      const node = ctx.vfs.getNode(abs);
      if (!node) {
        return { error: fail(`${cmdName}: ${f}: No such file or directory`) };
      }
      if (node.type === 'dir') {
        return { error: fail(`${cmdName}: ${f}: Is a directory`) };
      }
      items.push({ name: f, text: node.content });
    }
    return { items };
  }

  function splitLines(text) {
    if (text === '') return [];
    // Remove a single trailing newline so wc -l matches usual expectations.
    const t = text.endsWith('\n') ? text.slice(0, -1) : text;
    return t.split('\n');
  }

  // -------------------------------------------------------------------------
  // Files & directories
  // -------------------------------------------------------------------------

  function cmdLs(args, ctx) {
    const { flags, rest } = parseFlags(args);
    const showAll = flags.has('a');
    const long = flags.has('l');
    const human = flags.has('h');
    const recursive = flags.has('R');
    const color = ctx.color !== false;
    const targets = rest.length ? rest : ['.'];

    const paintName = (entry) => {
      if (!color) return entry.name;
      if (entry.type === 'dir') return boldBlue(entry.name);
      return entry.name;
    };

    const printDir = (abs, label, isMulti) => {
      const entries = ctx.vfs.entries(abs, { all: showAll });
      const lines = [];
      if (isMulti) lines.push(label + ':');
      if (long) {
        let totalBlocks = 0;
        entries.forEach((e) => { totalBlocks += Math.ceil(e.size / 1024); });
        lines.push('total ' + totalBlocks);
        entries.forEach((e) => {
          const size = human ? humanSize(e.size) : String(e.size);
          lines.push([
            perms(e),
            '1',
            ctx.env.USER || 'vertigo',
            ctx.env.USER || 'vertigo',
            size.padStart(6),
            formatDate(e.mtime),
            paintName(e)
          ].join(' '));
        });
      } else {
        lines.push(entries.map(paintName).join('  '));
      }
      return lines.join('\n');
    };

    const output = [];
    let code = 0;
    const expandTargets = [];
    targets.forEach((t) => expandTargets.push({ given: t, abs: resolve(ctx, t) }));

    expandTargets.forEach(({ given, abs }) => {
      const node = ctx.vfs.getNode(abs);
      if (!node) {
        output.push(red(`ls: cannot access '${given}': No such file or directory`));
        code = 2;
        return;
      }
      if (node.type === 'file') {
        if (long) {
          const entry = { name: VFS.baseName(abs), type: 'file', size: VFS.byteLength(node.content), mtime: node.mtime };
          output.push([
            perms(entry), '1', ctx.env.USER, ctx.env.USER,
            String(entry.size).padStart(6), formatDate(entry.mtime), paintName(entry)
          ].join(' '));
        } else {
          output.push(paintName({ name: given, type: 'file' }));
        }
        return;
      }
      const multi = expandTargets.length > 1;
      if (recursive) {
        const walk = (dir, depthLabel) => {
          output.push(printDir(dir, depthLabel, true));
          const entries = ctx.vfs.entries(dir, { all: showAll });
          entries.filter((e) => e.type === 'dir').forEach((d) => {
            output.push('');
            walk(d.path, depthLabel + '/' + d.name);
          });
        };
        walk(abs, given === '.' ? '.' : given);
      } else {
        output.push(printDir(abs, given, multi));
      }
    });

    return { out: output.join('\n'), code };
  }

  function cmdCd(args, ctx) {
    let target = args[0];
    if (target === undefined) {
      target = ctx.home;
    } else if (target === '-') {
      if (!ctx.env.OLDPWD) return fail('cd: OLDPWD not set');
      target = ctx.env.OLDPWD;
    }
    const abs = resolve(ctx, target);
    const node = ctx.vfs.getNode(abs);
    if (!node) return fail(`cd: ${target}: No such file or directory`);
    if (node.type !== 'dir') return fail(`cd: ${target}: Not a directory`);
    ctx.setCwd(abs);
    return ok('');
  }

  function cmdPwd(args, ctx) {
    return ok(ctx.cwd);
  }

  function cmdTree(args, ctx) {
    let showAll = false;
    let maxDepth = Infinity;
    let target = '.';
    for (let i = 0; i < args.length; i++) {
      const a = args[i];
      if (a === '-a') showAll = true;
      else if (a === '-L') {
        maxDepth = parseInt(args[++i], 10);
        if (isNaN(maxDepth)) return fail('tree: invalid depth');
      } else if (/^-L\d+$/.test(a)) {
        maxDepth = parseInt(a.slice(2), 10);
      } else if (a.startsWith('-') && a.length > 1) {
        return fail(`tree: invalid option -- '${a.slice(1)}'`);
      } else {
        target = a;
      }
    }
    const abs = resolve(ctx, target);
    const node = ctx.vfs.getNode(abs);
    if (!node) return fail(`tree: ${target}: No such file or directory`);
    const color = ctx.color !== false;
    let dirs = 0;
    let files = 0;
    const lines = [color ? boldBlue(target) : target];

    const walk = (dir, prefix, depth) => {
      if (depth > maxDepth) return;
      const entries = ctx.vfs.entries(dir, { all: showAll });
      if (!entries) return;
      entries.forEach((entry, idx) => {
        const last = idx === entries.length - 1;
        const connector = last ? '└── ' : '├── ';
        const nextPrefix = prefix + (last ? '    ' : '│   ');
        let name = entry.name;
        if (entry.type === 'dir') {
          dirs++;
          if (color) name = boldBlue(name);
        } else {
          files++;
        }
        lines.push(prefix + connector + name);
        if (entry.type === 'dir' && depth < maxDepth) {
          walk(entry.path, nextPrefix, depth + 1);
        }
      });
    };
    walk(abs, '', 1);
    lines.push('');
    lines.push(`${dirs} director${dirs === 1 ? 'y' : 'ies'}, ${files} file${files === 1 ? '' : 's'}`);
    return ok(lines.join('\n'));
  }

  function cmdFind(args, ctx) {
    let startArg = null;
    let namePattern = null;
    let ignoreCase = false;
    let typeFilter = null;
    let maxDepth = Infinity;
    for (let i = 0; i < args.length; i++) {
      const a = args[i];
      if (a === '-name') namePattern = args[++i];
      else if (a === '-iname') { namePattern = args[++i]; ignoreCase = true; }
      else if (a === '-type') typeFilter = args[++i];
      else if (a === '-maxdepth') maxDepth = parseInt(args[++i], 10);
      else if (a.startsWith('-')) return fail(`find: unknown predicate '-${a.slice(1)}'`);
      else if (startArg === null) startArg = a;
      else return fail(`find: paths must precede expression: '${a}'`);
    }
    const given = startArg || '.';
    const abs = resolve(ctx, given);
    if (!ctx.vfs.exists(abs)) return fail(`find: '${given}': No such file or directory`);
    const re = namePattern
      ? new RegExp('^' + namePattern.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.') + '$', ignoreCase ? 'i' : undefined)
      : null;

    const results = [];
    const consider = (path, display, depth, node) => {
      if (typeFilter === 'f' && node.type !== 'file') return;
      if (typeFilter === 'd' && node.type !== 'dir') return;
      if (re && !re.test(VFS.baseName(path))) return;
      results.push(display);
    };
    const walk = (path, display, depth) => {
      const node = ctx.vfs.getNode(path);
      if (!node) return;
      if (depth > maxDepth) return;
      consider(path, display, depth, node);
      if (node.type !== 'dir' || depth === maxDepth) return;
      const entries = ctx.vfs.entries(path, { all: true }) || [];
      entries.forEach((e) => walk(e.path, display === '/' ? '/' + e.name : display + '/' + e.name, depth + 1));
    };
    const rootDisplay = given === '.' ? '.' : given;
    walk(abs, rootDisplay, 0);
    return ok(results.join('\n'));
  }

  function cmdCat(args, ctx) {
    let number = false;
    const files = [];
    for (const a of args) {
      if (a === '-n') number = true;
      else if (a.startsWith('-') && a.length > 1 && a !== '-') return fail(`cat: invalid option -- '${a.slice(1)}'`);
      else files.push(a);
    }
    let sources = [];
    if (files.length === 0) {
      if (ctx.stdin == null) return fail('cat: missing operand');
      sources = [{ name: null, text: ctx.stdin }];
    } else {
      for (const f of files) {
        const abs = resolve(ctx, f);
        const node = ctx.vfs.getNode(abs);
        if (!node) return fail(`cat: ${f}: No such file or directory`);
        if (node.type === 'dir') return fail(`cat: ${f}: Is a directory`);
        sources.push({ name: f, text: node.content });
      }
    }
    const chunks = [];
    for (const src of sources) {
      if (!number) {
        chunks.push(src.text);
      } else {
        const lines = src.text.split('\n');
        const numbered = lines.map((line, idx) => String(idx + 1).padStart(6) + '  ' + line).join('\n');
        chunks.push(numbered);
      }
    }
    return ok(chunks.join('\n'));
  }

  function cmdTac(args, ctx) {
    const input = readStdinOrFiles(args, ctx, 'tac');
    if (input.error) return input.error;
    return ok(input.items.map((item) => item.text.replace(/\n$/, '').split('\n').reverse().join('\n')).join('\n'));
  }

  function cmdHead(args, ctx) {
    let count = 10;
    const files = [];
    for (let i = 0; i < args.length; i++) {
      const a = args[i];
      if (a === '-n') {
        count = parseInt(args[++i], 10);
      } else if (/^-\d+$/.test(a)) {
        count = parseInt(a.slice(1), 10);
      } else if (/^-[A-Za-z]+$/.test(a)) {
        return fail(`head: invalid option -- '${a.slice(1)}'`);
      } else files.push(a);
    }
    if (isNaN(count) || count < 0) return fail('head: invalid number of lines');
    const input = readStdinOrFiles(files, ctx, 'head');
    if (input.error) return input.error;
    const parts = input.items.map((item) => {
      const lines = item.text.split('\n').slice(0, count);
      const body = lines.join('\n');
      return input.items.length > 1 && item.name ? `==> ${item.name} <==\n${body}` : body;
    });
    return ok(parts.join('\n\n'));
  }

  function cmdTail(args, ctx) {
    let count = 10;
    const files = [];
    for (let i = 0; i < args.length; i++) {
      const a = args[i];
      if (a === '-n') {
        count = parseInt(args[++i], 10);
      } else if (/^-\d+$/.test(a)) {
        count = parseInt(a.slice(1), 10);
      } else if (/^-[A-Za-z]+$/.test(a)) {
        return fail(`tail: invalid option -- '${a.slice(1)}'`);
      } else files.push(a);
    }
    if (isNaN(count) || count < 0) return fail('tail: invalid number of lines');
    const input = readStdinOrFiles(files, ctx, 'tail');
    if (input.error) return input.error;
    const parts = input.items.map((item) => {
      let text = item.text;
      if (text.endsWith('\n')) text = text.slice(0, -1);
      const lines = text.split('\n').slice(-count);
      const body = lines.join('\n');
      return input.items.length > 1 && item.name ? `==> ${item.name} <==\n${body}` : body;
    });
    return ok(parts.join('\n\n'));
  }

  function cmdWc(args, ctx) {
    const { flags, rest } = parseFlags(args);
    const valid = ['l', 'w', 'c'];
    for (const f of flags) {
      if (!valid.includes(f)) return fail(`wc: invalid option -- '${f}'`);
    }
    const showLines = flags.has('l');
    const showWords = flags.has('w');
    const showBytes = flags.has('c');
    const all = !showLines && !showWords && !showBytes;
    const input = readStdinOrFiles(rest, ctx, 'wc');
    if (input.error) return input.error;
    const counts = (text) => {
      const bytes = VFS.byteLength(text);
      const lines = text === '' ? 0 : (text.match(/\n/g) || []).length + (text.endsWith('\n') ? 0 : 1);
      const words = text.trim() === '' ? 0 : text.trim().split(/\s+/).length;
      return { l: lines, w: words, c: bytes };
    };
    const lines = [];
    const totals = { l: 0, w: 0, c: 0 };
    input.items.forEach((item) => {
      const r = counts(item.text);
      totals.l += r.l; totals.w += r.w; totals.c += r.c;
      const cells = [];
      if (all || showLines) cells.push(String(r.l).padStart(7));
      if (all || showWords) cells.push(String(r.w).padStart(7));
      if (all || showBytes) cells.push(String(r.c).padStart(7));
      lines.push(cells.join(' ') + (item.name ? ' ' + item.name : ''));
    });
    if (input.items.length > 1) {
      const cells = [];
      if (all || showLines) cells.push(String(totals.l).padStart(7));
      if (all || showWords) cells.push(String(totals.w).padStart(7));
      if (all || showBytes) cells.push(String(totals.c).padStart(7));
      lines.push(cells.join(' ') + ' total');
    }
    return ok(lines.join('\n'));
  }

  function cmdGrep(args, ctx) {
    const flags = new Set();
    let pattern = null;
    const files = [];
    for (let i = 0; i < args.length; i++) {
      const a = args[i];
      if (/^-[A-Za-z]+$/.test(a)) {
        for (const ch of a.slice(1)) flags.add(ch);
      } else if (pattern === null) {
        pattern = a;
      } else {
        files.push(a);
      }
    }
    if (pattern === null) return fail('usage: grep [OPTION]... PATTERN [FILE]...', 2);
    const ignoreCase = flags.has('i');
    const showLineNo = flags.has('n');
    const invert = flags.has('v');
    const recursive = flags.has('r') || flags.has('R');
    const countOnly = flags.has('c');
    const filesOnly = flags.has('l');
    let re;
    try {
      re = new RegExp(pattern, ignoreCase ? 'i' : undefined);
    } catch (err) {
      return fail(`grep: invalid regular expression: ${pattern}`, 2);
    }

    let sources = [];
    if (files.length === 0) {
      if (ctx.stdin == null) return fail('usage: grep [OPTION]... PATTERN [FILE]...', 2);
      sources.push({ name: null, text: ctx.stdin });
    } else {
      for (const f of files) {
        const abs = resolve(ctx, f);
        const node = ctx.vfs.getNode(abs);
        if (!node) return fail(`grep: ${f}: No such file or directory`, 2);
        if (node.type === 'dir') {
          if (!recursive) return fail(`grep: ${f}: Is a directory`, 2);
          const walk = (dir, baseLabel) => {
            const entries = ctx.vfs.entries(dir, { all: true }) || [];
            entries.forEach((e) => {
              if (e.type === 'dir') walk(e.path, baseLabel + '/' + e.name);
              else sources.push({ name: baseLabel + '/' + e.name, text: ctx.vfs.read(e.path) || '' });
            });
          };
          walk(abs, f === '.' ? '.' : f.replace(/\/$/, ''));
        } else {
          sources.push({ name: f, text: node.content });
        }
      }
    }

    const multiple = files.length > 1 || recursive;
    const globalMatch = new RegExp(pattern, ignoreCase ? 'gi' : 'g');
    const out = [];
    let matched = false;
    let lastCode = 1;

    for (const src of sources) {
      const text = src.text.endsWith('\n') ? src.text.slice(0, -1) : src.text;
      const lines = text === '' ? [] : text.split('\n');
      let fileMatches = 0;
      lines.forEach((line, idx) => {
        const isMatch = re.test(line);
        let include = invert ? !isMatch : isMatch;
        globalMatch.lastIndex = 0;
        if (include) {
          matched = true;
          fileMatches++;
          if (filesOnly || countOnly) return;
          let rendered = line;
          if (!invert) {
            rendered = line.replace(globalMatch, (m) => (ctx.color ? ESC + '1;31m' + m + RESET : m));
          }
          let prefix = '';
          if (multiple && src.name) prefix += src.name + ':';
          if (showLineNo) prefix += (idx + 1) + ':';
          out.push(prefix + rendered);
        }
      });
      if (countOnly && fileMatches > 0) {
        out.push((src.name && multiple ? src.name + ':' : '') + fileMatches);
      }
      if (filesOnly && fileMatches > 0 && src.name) {
        out.push(src.name);
      }
      if (fileMatches > 0) lastCode = 0;
    }
    return { out: out.join('\n'), code: matched ? 0 : 1 };
  }

  function cmdSort(args, ctx) {
    const { flags, rest } = parseFlags(args);
    const input = readStdinOrFiles(rest, ctx, 'sort');
    if (input.error) return input.error;
    let lines = input.items.reduce((acc, item) => acc.concat(splitLines(item.text)), []);
    if (flags.has('n')) {
      lines.sort((a, b) => {
        const na = parseFloat(a.trim());
        const nb = parseFloat(b.trim());
        if (!isNaN(na) && !isNaN(nb)) return na - nb;
        return a.localeCompare(b);
      });
    } else {
      lines.sort((a, b) => a.localeCompare(b));
    }
    if (flags.has('r')) lines.reverse();
    if (flags.has('u')) {
      lines = lines.filter((line, idx) => idx === 0 || line !== lines[idx - 1]);
    }
    return ok(lines.join('\n'));
  }

  function cmdUniq(args, ctx) {
    const { flags, rest } = parseFlags(args);
    const input = readStdinOrFiles(rest, ctx, 'uniq');
    if (input.error) return input.error;
    const lines = input.items.reduce((acc, item) => acc.concat(splitLines(item.text)), []);
    const out = [];
    let prev = null;
    let count = 0;
    const flush = () => {
      if (prev === null) return;
      if (flags.has('c')) out.push(String(count).padStart(7) + ' ' + prev);
      else out.push(prev);
    };
    lines.forEach((line) => {
      if (line === prev) count++;
      else {
        flush();
        prev = line;
        count = 1;
      }
    });
    flush();
    return ok(out.join('\n'));
  }

  function cmdCut(args, ctx) {
    let delim = '\t';
    let fields = null;
    const files = [];
    for (let i = 0; i < args.length; i++) {
      const a = args[i];
      if (a === '-d') delim = args[++i];
      else if (a.startsWith('-d') && a.length > 2) delim = a.slice(2);
      else if (a === '-f') fields = args[++i];
      else if (a.startsWith('-f') && a.length > 2) fields = a.slice(2);
      else files.push(a);
    }
    if (!delim || fields === null) return fail('cut: you must specify a delimiter and a field list');
    const indexes = String(fields).split(',').map((n) => parseInt(n, 10) - 1).filter((n) => n >= 0);
    const input = readStdinOrFiles(files, ctx, 'cut');
    if (input.error) return input.error;
    const out = [];
    input.items.forEach((item) => {
      splitLines(item.text).forEach((line) => {
        const cols = line.split(delim);
        out.push(indexes.map((i) => (i < cols.length ? cols[i] : '')).join(delim));
      });
    });
    return ok(out.join('\n'));
  }

  function cmdTr(args, ctx) {
    if (ctx.stdin == null) return fail('tr: missing input (use a pipe: echo text | tr a-z A-Z)');
    const { flags, rest } = parseFlags(args);
    if (flags.has('d')) {
      const set = new Set((rest[0] || '').split(''));
      return ok(ctx.stdin.split('').filter((c) => !set.has(c)).join(''));
    }
    if (rest.length < 2) return fail('tr: missing operand');
    const from = rest[0].split('');
    const to = rest[1].split('');
    const map = {};
    from.forEach((ch, i) => { map[ch] = to[Math.min(i, to.length - 1)] || ch; });
    return ok(ctx.stdin.split('').map((c) => (map[c] !== undefined ? map[c] : c)).join(''));
  }

  function cmdRev(args, ctx) {
    const input = readStdinOrFiles(args, ctx, 'rev');
    if (input.error) return input.error;
    const out = [];
    input.items.forEach((item) => {
      splitLines(item.text).forEach((line) => out.push(line.split('').reverse().join('')));
    });
    return ok(out.join('\n'));
  }

  function cmdNl(args, ctx) {
    const input = readStdinOrFiles(args, ctx, 'nl');
    if (input.error) return input.error;
    const lines = [];
    input.items.forEach((item) => {
      splitLines(item.text).forEach((line) => lines.push(String(lines.length + 1).padStart(6) + '\t' + line));
    });
    return ok(lines.join('\n'));
  }

  function cmdEcho(args, ctx) {
    let newline = true;
    let interpret = false;
    let rest = args.slice();
    while (rest.length && /^-[neE]+$/.test(rest[0])) {
      const opt = rest.shift();
      if (opt.includes('n')) newline = false;
      if (opt.includes('e')) interpret = true;
    }
    let text = rest.join(' ');
    if (interpret) {
      text = text
        .replace(/\\n/g, '\n')
        .replace(/\\t/g, '\t')
        .replace(/\\\\/g, '\\');
    }
    return ok(newline ? text + '\n' : text);
  }

  function cmdTouch(args, ctx) {
    if (!args.length) return fail('touch: missing file operand');
    let code = 0;
    const errors = [];
    for (const f of args) {
      const abs = resolve(ctx, f);
      const node = ctx.vfs.getNode(abs);
      try {
        if (node && node.type === 'file') {
          ctx.vfs.writeFile(abs, node.content);
        } else if (node && node.type === 'dir') {
          // Update directory mtime in overlay.
          ctx.vfs.overlay[abs] = { type: 'dir', mtime: Date.now() };
          ctx.vfs.save();
        } else {
          ctx.vfs.writeFile(abs, '');
        }
      } catch (err) {
        errors.push(red(`touch: cannot touch '${f}': ${err.message}`));
        code = 1;
      }
    }
    return { out: errors.join('\n'), code };
  }

  function cmdMkdir(args, ctx) {
    const { flags, rest } = parseFlags(args);
    const parents = flags.has('p');
    if (!rest.length) return fail('mkdir: missing operand');
    let code = 0;
    const errors = [];
    rest.forEach((d) => {
      const abs = resolve(ctx, d);
      try {
        ctx.vfs.mkDir(abs, parents);
      } catch (err) {
        errors.push(red(`mkdir: cannot create directory '${d}': ${err.message}`));
        code = 1;
      }
    });
    return { out: errors.join('\n'), code };
  }

  function cmdRmdir(args, ctx) {
    if (!args.length) return fail('rmdir: missing operand');
    let code = 0;
    const errors = [];
    args.forEach((d) => {
      const abs = resolve(ctx, d);
      const node = ctx.vfs.getNode(abs);
      if (!node) {
        errors.push(red(`rmdir: failed to remove '${d}': No such file or directory`));
        code = 1;
        return;
      }
      if (node.type !== 'dir') {
        errors.push(red(`rmdir: failed to remove '${d}': Not a directory`));
        code = 1;
        return;
      }
      try {
        ctx.vfs.remove(abs, { recursive: false });
      } catch (err) {
        errors.push(red(`rmdir: failed to remove '${d}': ${err.message}`));
        code = 1;
      }
    });
    return { out: errors.join('\n'), code };
  }

  function cmdRm(args, ctx) {
    const { flags, rest } = parseFlags(args);
    const recursive = flags.has('r') || flags.has('R');
    const force = flags.has('f');
    if (!rest.length) {
      if (force) return ok('');
      return fail('rm: missing operand');
    }
    let code = 0;
    const errors = [];
    rest.forEach((f) => {
      const abs = resolve(ctx, f);
      const node = ctx.vfs.getNode(abs);
      if (!node) {
        if (!force) {
          errors.push(red(`rm: cannot remove '${f}': No such file or directory`));
          code = 1;
        }
        return;
      }
      if (node.type === 'dir' && !recursive) {
        errors.push(red(`rm: cannot remove '${f}': Is a directory`));
        code = 1;
        return;
      }
      try {
        ctx.vfs.remove(abs, { recursive, force });
      } catch (err) {
        errors.push(red(`rm: cannot remove '${f}': ${err.message}`));
        code = 1;
      }
    });
    return { out: errors.join('\n'), code };
  }

  function cmdCp(args, ctx) {
    const { flags, rest } = parseFlags(args);
    const recursive = flags.has('r') || flags.has('R');
    if (rest.length < 2) return fail('cp: missing destination file operand');
    const dstArg = rest[rest.length - 1];
    const srcs = rest.slice(0, -1);
    const dstAbs = resolve(ctx, dstArg);
    const dstNode = ctx.vfs.getNode(dstAbs);
    let code = 0;
    const errors = [];
    srcs.forEach((s) => {
      const srcAbs = resolve(ctx, s);
      let target = dstAbs;
      if (dstNode && dstNode.type === 'dir') {
        target = (dstAbs === '/' ? '' : dstAbs) + '/' + VFS.baseName(srcAbs);
      }
      try {
        ctx.vfs.copy(srcAbs, target, recursive);
      } catch (err) {
        errors.push(red(`cp: cannot copy '${s}': ${err.message}`));
        code = 1;
      }
    });
    return { out: errors.join('\n'), code };
  }

  function cmdMv(args, ctx) {
    const { rest } = parseFlags(args);
    if (rest.length < 2) return fail('mv: missing destination file operand');
    const dstArg = rest[rest.length - 1];
    const srcs = rest.slice(0, -1);
    const dstAbs = resolve(ctx, dstArg);
    const dstNode = ctx.vfs.getNode(dstAbs);
    let code = 0;
    const errors = [];
    srcs.forEach((s) => {
      const srcAbs = resolve(ctx, s);
      const srcNode = ctx.vfs.getNode(srcAbs);
      if (!srcNode) {
        errors.push(red(`mv: cannot stat '${s}': No such file or directory`));
        code = 1;
        return;
      }
      let target = dstAbs;
      if (dstNode && dstNode.type === 'dir') {
        target = (dstAbs === '/' ? '' : dstAbs) + '/' + VFS.baseName(srcAbs);
      }
      try {
        ctx.vfs.move(srcAbs, target, srcNode.type === 'dir');
      } catch (err) {
        errors.push(red(`mv: cannot move '${s}': ${err.message}`));
        code = 1;
      }
    });
    return { out: errors.join('\n'), code };
  }

  function cmdStat(args, ctx) {
    if (!args.length) return fail('stat: missing operand');
    const out = [];
    let code = 0;
    args.forEach((f) => {
      const abs = resolve(ctx, f);
      const node = ctx.vfs.getNode(abs);
      if (!node) {
        out.push(red(`stat: cannot statx '${f}': No such file or directory`));
        code = 1;
        return;
      }
      const size = node.type === 'file' ? VFS.byteLength(node.content) : 4096;
      const d = new Date(node.mtime);
      out.push([
        `  File: ${abs}`,
        `  Size: ${size}\tType: ${node.type === 'dir' ? 'directory' : 'regular file'}`,
        `Access: (0${node.type === 'dir' ? '755' : '644'}/${perms(node)})  Uid: ( 1000/   ${ctx.env.USER})   Gid: ( 1000/   ${ctx.env.USER})`,
        `Modify: ${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}:${String(d.getSeconds()).padStart(2, '0')}`
      ].join('\n'));
    });
    return { out: out.join('\n'), code };
  }

  function cmdFile(args, ctx) {
    if (!args.length) return fail('file: missing operand');
    const out = [];
    args.forEach((f) => {
      const abs = resolve(ctx, f);
      const node = ctx.vfs.getNode(abs);
      if (!node) {
        out.push(`${f}: cannot open (No such file or directory)`);
        return;
      }
      if (node.type === 'dir') {
        out.push(`${f}: directory`);
      } else if (node.content === '') {
        out.push(`${f}: empty`);
      } else if (/^[\x00-\x08\x0e-\x1f]/.test(node.content)) {
        out.push(`${f}: data`);
      } else {
        out.push(`${f}: ASCII text`);
      }
    });
    return ok(out.join('\n'));
  }

  function cmdDu(args, ctx) {
    const { flags, rest } = parseFlags(args);
    const human = flags.has('h');
    const target = rest[0] || '.';
    const abs = resolve(ctx, target);
    const node = ctx.vfs.getNode(abs);
    if (!node) return fail(`du: cannot access '${target}': No such file or directory`);
    const sizeOf = (p, n) => {
      if (n.type === 'file') return VFS.byteLength(n.content);
      let total = 4096;
      (ctx.vfs.entries(p, { all: true }) || []).forEach((e) => {
        total += sizeOf(e.path, ctx.vfs.getNode(e.path));
      });
      return total;
    };
    const fmt = (n) => (human ? humanSize(n) : String(Math.ceil(n / 1024)));
    const lines = [];
    const walk = (p, label) => {
      const n = ctx.vfs.getNode(p);
      const total = sizeOf(p, n);
      if (n.type === 'file') {
        lines.push(`${fmt(total)}\t${label}`);
        return total;
      }
      let sum = 4096;
      (ctx.vfs.entries(p, { all: true }) || []).forEach((e) => {
        const childLabel = label === '/' ? '/' + e.name : label + '/' + e.name;
        const child = walk(e.path, childLabel);
        sum += child;
      });
      lines.push(`${fmt(sum)}\t${label}`);
      return sum;
    };
    walk(abs, target);
    return ok(lines.join('\n'));
  }

  // -------------------------------------------------------------------------
  // About me
  // -------------------------------------------------------------------------

  function printDoc(ctx, relPath) {
    const abs = resolve(ctx, relPath);
    const text = ctx.vfs.read(abs);
    if (text === null) return fail(`Cannot open ${relPath}`);
    return ok(renderDoc(text));
  }

  function cmdAbout(args, ctx) {
    return printDoc(ctx, '~/about.md');
  }

  function cmdSkills(args, ctx) {
    return printDoc(ctx, '~/skills.md');
  }

  function cmdContact(args, ctx) {
    return printDoc(ctx, '~/contact.md');
  }

  function cmdTimeline(args, ctx) {
    return printDoc(ctx, '~/timeline.md');
  }

  function saoPauloClock() {
    try {
      return new Date().toLocaleTimeString('en-GB', {
        timeZone: 'America/Sao_Paulo',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      });
    } catch (err) {
      return '';
    }
  }

  function cmdResume(args, ctx) {
    const u = ctx.profile.user;
    const first = (args[0] || '').toLowerCase();
    if (first === '--pdf' || first === '-p' || first === 'pdf' || first === 'download') {
      if (!u.cv) return fail('resume: no PDF URL configured in js/data.js');
      if (ctx.open) ctx.open(u.cv);
      return ok(`Opening CV PDF ...\n${u.cv}`);
    }
    if (args.length) return fail('resume: usage: resume [--pdf]');
    const doc = printDoc(ctx, '~/resume.md');
    if (doc.code) return doc;
    return ok(doc.out);
  }

  function cmdRelocation(args, ctx) {
    const doc = printDoc(ctx, '~/relocation.md');
    if (doc.code) return doc;
    const now = saoPauloClock();
    return ok(doc.out + (now ? `\n\nCurrent time in São Paulo: ${bold(now)} (UTC−3)` : ''));
  }

  function cmdShop(args, ctx) {
    const s = ctx.profile.shop || {};
    if (args[0] && /^(buy|--buy)$/i.test(args[0])) return cmdBuy([], ctx);
    const lines = [boldCyan(`${s.name || 'Shop'}${s.priceLabel ? ' — ' + s.priceLabel : ''}`), ''];
    if (s.summary) lines.push(s.summary);
    if (s.includes && s.includes.length) {
      lines.push('');
      lines.push(boldYellow('Includes'));
      s.includes.forEach((item) => lines.push(gray('• ') + item));
    }
    if (s.url) {
      lines.push('');
      lines.push(`${bold('Buy')}: ${cyan(s.url)}`);
      lines.push(gray('Open in browser: open shop  (or run: buy)'));
    } else {
      lines.push('');
      lines.push(gray('Checkout link coming soon — email ' + ctx.profile.user.email));
    }
    if (s.note) {
      lines.push('');
      lines.push(gray('# ' + s.note));
    }
    return ok(lines.join('\n'));
  }

  function cmdBuy(args, ctx) {
    const s = ctx.profile.shop || {};
    if (!s.url) {
      return fail(`buy: checkout link is not configured yet. Email ${ctx.profile.user.email} to get notified.`);
    }
    if (ctx.open) ctx.open(s.url);
    return ok(`Opening ${s.name}${s.priceLabel ? ' (' + s.priceLabel + ')' : ''} on Gumroad ...\n${s.url}`);
  }

  function cmdProjects(args, ctx) {
    const projects = ctx.profile.projects;
    if (!args.length) {
      const lines = [boldCyan('Projects') + '\n'];
      projects.forEach((p, idx) => {
        lines.push(`${String(idx + 1).padStart(2)}. ${bold(p.name)} ${gray('(' + p.language + ' · ' + p.year + ')')}`);
        lines.push(`    ${p.summary}`);
        lines.push(`    ${gray('→')} ${cyan('cat projects/' + p.slug + '.md')}`);
        lines.push('');
      });
      lines.push(`Try ${cyan('projects <slug>')} or ${cyan('ls projects/')}`);
      return ok(lines.join('\n'));
    }
    const query = args.join(' ').toLowerCase().replace(/\.md$/, '');
    const p = projects.find((proj) =>
      proj.slug === query ||
      proj.name.toLowerCase() === query ||
      proj.slug.includes(query)
    );
    if (!p) return fail(`projects: unknown project '${args.join(' ')}'. Try 'projects'.`);
    return printDoc(ctx, `~/projects/${p.slug}.md`);
  }

  function cmdNotes(args, ctx) {
    const dir = resolve(ctx, '~/notes');
    if (!args.length) {
      const entries = ctx.vfs.entries(dir) || [];
      const lines = [boldCyan('Notes') + '\n'];
      entries.forEach((e) => {
        if (e.name === 'README.md') return;
        lines.push(`- ${e.name.replace(/\.md$/, '')}  ${gray('→ cat notes/' + e.name)}`);
      });
      lines.push('\nTry ' + cyan('notes xss') + ' or ' + cyan('notes prompt-injection'));
      return ok(lines.join('\n'));
    }
    const name = args[0].replace(/\.md$/, '');
    const path = resolve(ctx, `~/notes/${name}.md`);
    if (!ctx.vfs.isFile(path)) return fail(`notes: '${args[0]}' not found. Try 'notes' to list them.`);
    return printDoc(ctx, `~/notes/${name}.md`);
  }

  // -------------------------------------------------------------------------
  // Shell / system / session
  // -------------------------------------------------------------------------

  function cmdHelp(args, ctx) {
    if (args.length) {
      const name = args[0];
      const cmd = ctx.commands[name];
      if (!cmd) {
        if (ctx.aliases[name]) return ok(`'${name}' is aliased to '${ctx.aliases[name]}'`);
        return fail(`help: no help topic for '${name}'`);
      }
      return ok(formatManPage(cmd));
    }
    const categories = [
      ['files', 'Files & directories'],
      ['text', 'Text processing'],
      ['personal', 'About me'],
      ['system', 'System & session'],
      ['fun', 'Fun']
    ];
    const lines = [boldCyan('Vertigo Shell (vsh) — available commands'), ''];
    categories.forEach(([key, title]) => {
      const cmds = ctx.commandList.filter((c) => c.category === key).sort((a, b) => a.name.localeCompare(b.name));
      if (!cmds.length) return;
      lines.push(boldYellow(title));
      cmds.forEach((c) => {
        lines.push(`  ${c.name.padEnd(12)} ${c.summary}`);
      });
      lines.push('');
    });
    lines.push('Aliases: ' + Object.keys(ctx.aliases).sort().map((k) => `${k}='${ctx.aliases[k]}'`).join('  '));
    lines.push('');
    lines.push('Tips:');
    lines.push('  Tab completes commands and paths · Up/Down history · Ctrl+L clear · Ctrl+C cancel');
    lines.push('  Pipes work: ' + cyan('cat projects/*.md | grep -i rust'));
    lines.push('  Manuals:    ' + cyan('man <command>') + ' (also stored in /bin/<command>)');
    lines.push('  Start here: ' + cyan('about') + ' · ' + cyan('resume') + ' · ' + cyan('projects') + ' · ' + cyan('relocation') + ' · ' + cyan('shop'));
    lines.push('  For recruiters: ' + cyan('resume --pdf') + ' opens the CV PDF · ' + cyan('open linkedin'));
    return ok(lines.join('\n'));
  }

  function formatManPage(cmd) {
    const label = cmd.name.toUpperCase() + '(1)';
    const line = label + ' '.repeat(Math.max(1, 28 - label.length)) + 'User Commands' +
      ' '.repeat(Math.max(1, 28 - label.length)) + label;
    const indented = (text) => String(text).split('\n').map((l) => '       ' + l).join('\n');
    const sections = [
      line,
      '',
      'NAME',
      indented(`${cmd.name} - ${cmd.summary}`),
      '',
      'SYNOPSIS',
      indented(cmd.usage),
      '',
      'DESCRIPTION',
      indented(cmd.description)
    ];
    if (cmd.examples && cmd.examples.length) {
      sections.push('', 'EXAMPLES');
      sections.push(indented(cmd.examples.join('\n')));
    }
    sections.push('', 'SEE ALSO', indented("help(1), man(1)"));
    return sections.join('\n');
  }

  function cmdMan(args, ctx) {
    if (!args.length) return ok('What manual page do you want?\nFor example, try: man ls');
    const name = args[0];
    if (ctx.aliases[name]) {
      return ok(`${name.toUpperCase()}(1)\n\nNAME\n       ${name} - alias for '${ctx.aliases[name]}'`);
    }
    const cmd = ctx.commands[name];
    if (!cmd) return fail(`No manual entry for ${name}`);
    return ok(formatManPage(cmd));
  }

  function cmdWhich(args, ctx) {
    if (!args.length) return fail('which: missing operand');
    const out = [];
    let code = 0;
    args.forEach((name) => {
      if (ctx.commands[name]) out.push('/bin/' + name);
      else if (ctx.aliases[name]) out.push(`${name}: aliased to ${ctx.aliases[name]}`);
      else {
        out.push(`which: no ${name} in (/bin)`);
        code = 1;
      }
    });
    return { out: out.join('\n'), code };
  }

  function cmdAlias(args, ctx) {
    if (!args.length) {
      const lines = Object.keys(ctx.aliases).sort().map((k) => `alias ${k}='${ctx.aliases[k]}'`);
      return ok(lines.join('\n'));
    }
    const out = [];
    let code = 0;
    args.forEach((a) => {
      const m = a.match(/^([^=]+)=(.*)$/);
      if (m) {
        let value = m[2];
        if ((value.startsWith("'") && value.endsWith("'")) || (value.startsWith('"') && value.endsWith('"'))) {
          value = value.slice(1, -1);
        }
        ctx.aliases[m[1]] = value;
        ctx.saveAliases();
      } else if (ctx.aliases[a]) {
        out.push(`alias ${a}='${ctx.aliases[a]}'`);
      } else {
        out.push(`alias: ${a}: not found`);
        code = 1;
      }
    });
    return { out: out.join('\n'), code };
  }

  function cmdUnalias(args, ctx) {
    if (!args.length) return fail('unalias: missing operand');
    const out = [];
    args.forEach((name) => {
      if (ctx.aliases[name]) {
        delete ctx.aliases[name];
        ctx.saveAliases();
      } else {
        out.push(`unalias: ${name}: not found`);
      }
    });
    return { out: out.join('\n'), code: out.length ? 1 : 0 };
  }

  function cmdHistory(args, ctx) {
    if (args[0] === '-c') {
      ctx.clearHistory();
      return ok('History cleared.');
    }
    return ok(ctx.history.map((line, i) => String(i + 1).padStart(4) + '  ' + line).join('\n'));
  }

  function cmdClear(args, ctx) {
    ctx.clear();
    return ok('');
  }

  function cmdReset(args, ctx) {
    ctx.resetFS();
    return ok(green('Virtual filesystem restored to defaults.'));
  }

  function cmdWhoami(args, ctx) {
    return ok(ctx.env.USER || 'vertigo');
  }

  function cmdId(args, ctx) {
    const u = ctx.env.USER;
    return ok(`uid=1000(${u}) gid=1000(${u}) groups=1000(${u}),1001(rustaceans),1002(terminal-dwellers),1003(dark-souls-enjoyers),1004(curiosity)`);
  }

  function cmdHostname(args, ctx) {
    return ok(ctx.env.HOSTNAME || ctx.profile.user.hostname);
  }

  function cmdUname(args, ctx) {
    const { flags } = parseFlags(args);
    const sys = ctx.profile.user.osName;
    const host = ctx.env.HOSTNAME;
    const rel = '6.12.0-vsh';
    const mach = 'x86_64';
    const all = !flags.size || flags.has('a');
    if (flags.size === 0) return ok(sys);
    if (flags.has('a')) return ok(`${sys} ${host} ${rel} #1 SMP PREEMPT_DYNAMIC ${mach} GNU/Linux`);
    const parts = [];
    if (flags.has('s')) parts.push(sys);
    if (flags.has('n')) parts.push(host);
    if (flags.has('r')) parts.push(rel);
    if (flags.has('m')) parts.push(mach);
    if (flags.has('o')) parts.push('GNU/Linux');
    if (!parts.length) parts.push(sys);
    return ok(parts.join(' '));
  }

  function cmdDate(args, ctx) {
    return ok(new Date().toString());
  }

  function cmdUptime(args, ctx) {
    const seconds = Math.max(1, Math.floor((Date.now() - ctx.sessionStart) / 1000));
    const mins = Math.floor(seconds / 60);
    const up = mins < 1 ? `${seconds} sec` : mins < 60 ? `${mins} min` : `${Math.floor(mins / 60)}h ${mins % 60}m`;
    const time = new Date().toLocaleTimeString('en-US', { hour12: false });
    return ok(withQuip(ctx, 'uptime', ` ${time} up ${up},  1 user,  load average: 0.00, 0.01, 0.05`));
  }

  function cmdCal(args, ctx) {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const title = `${monthNames[month]} ${year}`;
    const width = 20;
    const leftPad = Math.max(0, Math.floor((width - title.length) / 2));
    const lines = [' '.repeat(leftPad) + title, 'Su Mo Tu We Th Fr Sa'];
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    let row = '   '.repeat(firstDay);
    for (let day = 1; day <= daysInMonth; day++) {
      const cell = String(day).padStart(2);
      const isToday = day === now.getDate();
      row += (isToday && ctx.color ? ESC + '7m' + cell + RESET : cell) + ' ';
      if ((firstDay + day) % 7 === 0) {
        lines.push(row.trimEnd());
        row = '';
      }
    }
    if (row.trim()) lines.push(row.trimEnd());
    return ok(lines.join('\n'));
  }

  function cmdEnv(args, ctx) {
    return ok(Object.keys(ctx.env).sort().map((k) => `${k}=${ctx.env[k]}`).join('\n'));
  }

  function cmdPrintenv(args, ctx) {
    if (!args.length) return cmdEnv(args, ctx);
    const out = args.map((k) => (ctx.env[k] !== undefined ? String(ctx.env[k]) : '')).filter((s) => s !== '');
    return ok(out.join('\n'));
  }

  function cmdExport(args, ctx) {
    if (!args.length) return cmdEnv(args, ctx);
    const out = [];
    args.forEach((a) => {
      const idx = a.indexOf('=');
      if (idx > 0) {
        ctx.env[a.slice(0, idx)] = a.slice(idx + 1);
      } else if (ctx.env[a] !== undefined) {
        out.push(`declare -x ${a}="${ctx.env[a]}"`);
      }
    });
    return ok(out.join('\n'));
  }

  function cmdPs(args, ctx) {
    const user = (ctx.env.USER || 'vertigo').padEnd(8);
    return ok(withQuip(ctx, 'ps', [
      'USER       PID %CPU %MEM STAT COMMAND',
      `${user}     1  0.0  0.1 S    /bin/vsh`,
      `${user}    42  0.1  0.3 R    browser --too-many-tabs`,
      `${user}    77  0.0  0.1 S    vfsd`,
      `${user}   108  0.0  0.0 S    portfolio`,
      `${user}   137  0.2  1.1 S    dark-souls-buddy --corner`,
      `${user}   203  0.0  0.2 S    grimoire --library`,
      `${user}   256  1.4  3.2 R    rustc side-project.rs`,
      `${user}   314  0.0  0.0 S    reading --background`,
      `${user}   404  0.0  0.0 S    idea --incubating`,
      `${user}   777 99.9  0.0 R    curiosity`
    ].join('\n')));
  }

  function cmdDf(args, ctx) {
    const { flags } = parseFlags(args);
    const human = flags.has('h');
    let used = 0;
    try {
      if (typeof localStorage !== 'undefined') {
        const raw = localStorage.getItem(ctx.vfs.storageKey) || '';
        used = VFS.byteLength(raw) + 1024 * 248;
      }
    } catch (err) { used = 1024 * 248; }
    const total = 1024 * 1024 * 512;
    const avail = Math.max(0, total - used);
    const fmt = human ? humanSize : (n) => String(Math.ceil(n / 1024));
    const row = (fs, size, usedBytes, availBytes, mount) => {
      const pct = size > 0 ? Math.ceil((usedBytes / size) * 100) : 0;
      return `${fs.padEnd(18)} ${fmt(size).padStart(5)} ${fmt(usedBytes).padStart(5)} ${fmt(availBytes).padStart(5)} ${String(pct).padStart(3)}% ${mount}`;
    };
    const GB = 1024 * 1024 * 1024;
    return ok(withQuip(ctx, 'df', [
      'Filesystem          Size  Used Avail Use% Mounted on',
      row('/dev/portfolio', total, used, avail, '/'),
      row('/dev/books', 128 * GB, 97 * GB, 31 * GB, '/mnt/books'),
      row('/dev/side-projects', 64 * GB, 60 * GB, 4 * GB, '/mnt/side-projects')
    ].join('\n')));
  }

  function cmdFree(args, ctx) {
    if (typeof navigator !== 'undefined' && navigator.deviceMemory) {
      const total = navigator.deviceMemory * 1024 * 1024;
      const used = Math.floor(total * 0.42);
      return ok(withQuip(ctx, 'free', [
        '               total        used        free',
        `Mem:     ${String(Math.floor(total / 1024)).padStart(8)}    ${String(Math.floor(used / 1024)).padStart(8)}    ${String(Math.floor((total - used) / 1024)).padStart(8)}`,
        'Swap:              0           0           0'
      ].join('\n')));
    }
    return ok(withQuip(ctx, 'free', [
      '               total        used        free',
      'Mem:       8169348     3412096     4757252',
      'Swap:      2097148           0     2097148'
    ].join('\n')));
  }

  // -------------------------------------------------------------------------
  // Fun & misc
  // -------------------------------------------------------------------------

  function cmdNeofetch(args, ctx) {
    const u = ctx.profile.user;
    const nav = typeof navigator !== 'undefined' ? navigator : {};
    const scr = typeof screen !== 'undefined' ? screen : null;
    const seconds = Math.max(1, Math.floor((Date.now() - ctx.sessionStart) / 1000));
    const mins = Math.floor(seconds / 60);
    const uptime = mins < 1 ? `${seconds} secs` : mins < 60 ? `${mins} min${mins === 1 ? '' : 's'}` : `${Math.floor(mins / 60)}h ${mins % 60}m`;
    const cores = nav.hardwareConcurrency || '?';
    const mem = nav.deviceMemory ? `${nav.deviceMemory} GB` : 'unknown';
    const res = scr ? `${scr.width}x${scr.height}` : 'unknown';
    const locale = nav.language || 'en-US';
    const kernel = (nav.userAgentData && nav.userAgentData.platform) || nav.platform || 'Web';

    const interests = ctx.profile.interests || {};
    const left = ctx.profile.banner.split('\n').map((l) => fg('31', l));
    const right = [
      '',
      boldCyan(`${u.username}@${u.hostname}`),
      gray('-------------------'),
      `${boldCyan('Name')}: ${u.name} (${u.alias})`,
      `${boldCyan('Role')}: ${u.role}`,
      ...(u.company ? [`${boldCyan('Company')}: ${u.company}`] : []),
      `${boldCyan('Focus')}: ${u.tagline}`,
      ...(u.location ? [`${boldCyan('Location')}: ${u.location} · ${u.relocationStatus || 'open to relocation'}`] : []),
      ...(ctx.profile.education && ctx.profile.education.completed
        ? [`${boldCyan('Education')}: Graduated ${ctx.profile.education.completed}`] : []),
      ...(interests.building ? [`${boldCyan('Building')}: ${interests.building}`] : []),
      ...(interests.playing ? [`${boldCyan('Playing')}: ${interests.playing}`] : []),
      ...(interests.reading ? [`${boldCyan('Reading')}: ${interests.reading}`] : []),
      ...(interests.designing ? [`${boldCyan('Designing')}: ${interests.designing}`] : []),
      `${boldCyan('OS')}: ${u.osName} 1.0 (web terminal)`,
      `${boldCyan('Host')}: ${kernel} / browser`,
      `${boldCyan('Kernel')}: JavaScript shell`,
      `${boldCyan('Uptime')}: ${uptime}`,
      `${boldCyan('Shell')}: /bin/vsh 1.0`,
      `${boldCyan('Resolution')}: ${res}`,
      `${boldCyan('CPU')}: ${cores} cores`,
      `${boldCyan('Memory')}: ${mem}`,
      `${boldCyan('Locale')}: ${locale}`,
      `${boldCyan('Writes')}: persisted in localStorage`,
      `${boldCyan('GitHub')}: ${u.github}`,
      ...(u.linkedin ? [`${boldCyan('LinkedIn')}: ${u.linkedin.replace(/^https?:\/\/(www\.)?/, '')}`] : []),
      `${boldCyan('Site')}: ${u.site}`
    ];
    const width = Math.max.apply(null, left.map((l) => stripAnsi(l).length));
    const height = Math.max(left.length, right.length);
    const rows = [];
    for (let i = 0; i < height; i++) {
      const l = left[i] || ' '.repeat(width);
      const lPlainLen = stripAnsi(l).length;
      const pad = ' '.repeat(Math.max(0, width - lPlainLen));
      const r = right[i] || '';
      rows.push((l + pad + '   ' + r).replace(/\s+$/, ''));
    }
    return ok(withQuip(ctx, 'neofetch', rows.join('\n')));
  }

  function cmdLscpu(args, ctx) {
    const nav = typeof navigator !== 'undefined' ? navigator : {};
    const cores = Math.max(1, nav.hardwareConcurrency || 4);
    const lines = [
      'Architecture:            x86_64',
      '  CPU op-mode(s):        32-bit, 64-bit',
      '  Address sizes:         39 bits physical, 48 bits virtual',
      '  Byte Order:            Little Endian',
      `CPU(s):                  ${cores}`,
      `  On-line CPU(s) list:   0-${cores - 1}`,
      'Vendor ID:               Human',
      "  Model name:            Vertigo's curiosity core",
      `    Thread(s) per core:  1`,
      `    Core(s) per socket:  ${cores}`,
      '    Socket(s):           1',
      'Virtualization:          Browser sandbox',
      'Caches (sum of all):',
      '  L1d:                   enough for a quick idea',
      '  L2:                    enough for a side project',
      '  L3:                    never quite enough for node_modules'
    ];
    return ok(withQuip(ctx, 'lscpu', lines.join('\n')));
  }

  function cmdLsblk(args, ctx) {
    const lines = [
      'NAME        MAJ:MIN RM   SIZE RO TYPE MOUNTPOINTS',
      'nvme0n1     259:0    0 476.9G  0 disk',
      '├─nvme0n1p1 259:1    0   512M  0 part /boot',
      '└─nvme0n1p2 259:2    0 476.4G  0 part /',
      'sda           8:0    1 119.2G  0 disk /mnt/books',
      'sdb           8:16   1  59.6G  0 disk /mnt/side-projects',
      'sr0          11:0    1  1024M  0 rom  /media/ideas'
    ];
    return ok(withQuip(ctx, 'lsblk', lines.join('\n')));
  }

  function cmdSensors(args, ctx) {
    const lines = [
      'coretemp-isa-0000',
      'Adapter: Virtual device',
      'Core 0:        +48.0°C  (high = +80.0°C, crit = +100.0°C)',
      'Core 1:        +51.0°C  (high = +80.0°C, crit = +100.0°C)',
      '',
      'souls-isa-0000',
      'Adapter: Boss arena',
      'Patience:      +99.0°C  (max  = +100.0°C)',
      'Curiosity:     +72.0°C  (high = +90.0°C)',
      '',
      'nvme-pci-0100',
      'Adapter: PCI adapter',
      'Composite:     +38.9°C  (low  = +20.0°C, high = +70.0°C)'
    ];
    return ok(withQuip(ctx, 'sensors', lines.join('\n')));
  }

  function cmdFortune(args, ctx) {
    const fortunes = ctx.profile.fortunes || ['Hello.'];
    const pick = fortunes[Math.floor(Math.random() * fortunes.length)];
    return ok(pick);
  }

  function cmdCowsay(args, ctx) {
    let text = args.join(' ');
    if (!text && ctx.stdin != null) text = ctx.stdin.trim();
    if (!text) text = 'moo';
    const words = text.split(/\s+/);
    const lines = [];
    let line = '';
    words.forEach((w) => {
      if ((line + ' ' + w).trim().length > 38) {
        if (line) lines.push(line);
        line = w;
      } else {
        line = (line ? line + ' ' : '') + w;
      }
    });
    if (line) lines.push(line);
    const width = Math.max.apply(null, lines.map((l) => l.length));
    const border = ' ' + '_'.repeat(width + 2);
    const out = [border];
    if (lines.length === 1) {
      out.push(`< ${lines[0].padEnd(width)} >`);
    } else {
      lines.forEach((l, i) => {
        const [left, right] = i === 0 ? ['/', '\\'] : i === lines.length - 1 ? ['\\', '/'] : ['|', '|'];
        out.push(`${left} ${l.padEnd(width)} ${right}`);
      });
    }
    out.push(' ' + '-'.repeat(width + 2));
    out.push('        \\   ^__^');
    out.push('         \\  (oo)\\_______');
    out.push('            (__)\\       )\\/\\');
    out.push('                ||----w |');
    out.push('                ||     ||');
    return ok(out.join('\n'));
  }

  function cmdSudo(args, ctx) {
    const u = ctx.profile.user;
    if (args.join(' ') === 'hire-me') {
      return ok([
        `[sudo] password for ${u.username}: ********`,
        green('Access granted.'),
        `Let's talk: ${u.email}`,
        ...(u.linkedin ? [`LinkedIn:   ${u.linkedin}`] : []),
        `GitHub:     ${u.github}`,
        ...(u.cv ? [`CV:         ${u.cv}`] : [])
      ].join('\n'));
    }
    return ok(withQuip(ctx, 'sudo', [
      `[sudo] password for ${u.username}: `,
      `Sorry, user ${u.username} is not in the sudoers file. This incident will be reported.`
    ].join('\n')));
  }

  function cmdExit(args, ctx) {
    return ok("There is no exit from a portfolio — only `clear`. Try exploring with `help`.");
  }

  function cmdOpen(args, ctx) {
    const u = ctx.profile.user;
    const shop = ctx.profile.shop || {};
    const map = {
      github: u.github,
      site: u.site,
      email: 'mailto:' + u.email,
      portfolio: u.site,
      linkedin: u.linkedin,
      resume: u.cv,
      cv: u.cv,
      shop: shop.url,
      gumroad: shop.url,
      kit: shop.url,
      buy: shop.url
    };
    const known = Object.keys(map).join('|');
    if (!args.length) return fail(`open: usage: open <${known}|URL>`);
    const name = args[0].toLowerCase();
    const isKnown = Object.prototype.hasOwnProperty.call(map, name);
    const target = isKnown ? map[name] : args[0];
    if (isKnown && !target) return fail(`open: '${name}' is not configured yet in js/data.js`);
    if (!/^(https?:\/\/|mailto:)/i.test(target)) {
      return fail(`open: unsupported target '${args[0]}' (try ${known})`);
    }
    if (ctx.open) ctx.open(target);
    return ok(`Opening ${target} ...`);
  }

  function cmdCurl(args, ctx) {
    const u = ctx.profile.user;
    const shop = ctx.profile.shop || {};
    const targets = {
      github: u.github,
      site: u.site,
      email: u.email,
      profile: u.site,
      linkedin: u.linkedin,
      resume: u.cv,
      shop: shop.url,
      gumroad: shop.url,
      kit: shop.url
    };
    if (!args.length) return fail('curl: try to see a URL\ntry: curl github');
    let key = args[args.length - 1].toLowerCase();
    if (key.startsWith('https://') || key.startsWith('http://')) key = key.replace(/\/$/, '');
    let resolved = null;
    if (targets[key]) resolved = targets[key];
    else {
      const values = Object.values(targets).filter(Boolean);
      if (values.includes(key)) resolved = key;
    }
    if (!resolved) return fail(`curl: (6) Could not resolve host: ${args[args.length - 1]}`, 6);
    const lines = [
      `* Connected to ${resolved} (127.0.0.1) port 443`,
      '< HTTP/2 200',
      '< content-type: text/plain; charset=utf-8',
      '',
      `name: ${u.name} (${u.alias})`,
      `role: ${u.role}${u.company ? ' at ' + u.company : ''}`,
      `focus: ${u.tagline}`,
      `location: ${u.location} (${u.relocationStatus || 'open to relocation'})`,
      `github: ${u.github}`,
      ...(u.linkedin ? [`linkedin: ${u.linkedin}`] : []),
      `site: ${u.site}`,
      `email: ${u.email}`,
      ...(u.cv ? [`resume: ${u.cv}`] : []),
      ...(shop.url ? [`shop: ${shop.name} ${shop.priceLabel} — ${shop.url}`] : [])
    ];
    return ok(lines.join('\n'));
  }

  function cmdPing(args, ctx) {
    let count = 4;
    let host = null;
    for (let i = 0; i < args.length; i++) {
      if (args[i] === '-c') count = Math.max(1, Math.min(10, parseInt(args[++i], 10) || 4));
      else host = args[i];
    }
    if (!host) return fail('ping: usage error: Destination address required');
    if (!/^[A-Za-z0-9.-]+$/.test(host)) return fail(`ping: ${host}: Name or service not known`, 2);
    const lines = [`PING ${host} (127.0.0.1) 56(84) bytes of data.`];
    for (let i = 1; i <= count; i++) {
      lines.push(`64 bytes from ${host} (127.0.0.1): icmp_seq=${i} ttl=64 time=${(0.04 + Math.random() * 0.1).toFixed(2)} ms`);
    }
    lines.push('');
    lines.push(`--- ${host} ping statistics ---`);
    lines.push(`${count} packets transmitted, ${count} received, 0% packet loss`);
    return ok(withQuip(ctx, 'ping', lines.join('\n')));
  }

  function cmdSleep(args, ctx) {
    return ok('');
  }

  // -------------------------------------------------------------------------
  // Command table
  // -------------------------------------------------------------------------

  const commands = [
    {
      name: 'ls', category: 'files', summary: 'List directory contents',
      usage: 'ls [-alhR] [FILE]...',
      description: 'List information about files and directories (the current\ndirectory by default). Hidden entries are only shown with -a.',
      examples: ['ls', 'ls -la', 'ls -lh projects', 'ls -R ~'],
      run: cmdLs
    },
    {
      name: 'cd', category: 'files', summary: 'Change the working directory',
      usage: 'cd [DIRECTORY]',
      description: 'Change the shell working directory. With no argument, moves to\n$HOME. Use "cd -" to return to the previous directory.',
      examples: ['cd projects', 'cd ..', 'cd -', 'cd'],
      run: cmdCd
    },
    {
      name: 'pwd', category: 'files', summary: 'Print the working directory',
      usage: 'pwd',
      description: 'Print the full pathname of the current working directory.',
      examples: ['pwd'],
      run: cmdPwd
    },
    {
      name: 'tree', category: 'files', summary: 'Display directories as a tree',
      usage: 'tree [-a] [-L LEVEL] [DIRECTORY]',
      description: 'List the contents of directories in a tree-like format.\nUse -a for hidden files and -L to limit the depth.',
      examples: ['tree ~', 'tree -L 2 projects', 'tree -a'],
      run: cmdTree
    },
    {
      name: 'find', category: 'files', summary: 'Search for files in a directory hierarchy',
      usage: 'find [PATH] [-name PATTERN] [-iname PATTERN] [-type f|d] [-maxdepth N]',
      description: 'Walk a directory tree and print paths matching the given\npredicates. Supports * and ? wildcards in -name.',
      examples: ["find ~ -name '*.md'", 'find . -type d', "find ~ -iname '*xss*'"],
      run: cmdFind
    },
    {
      name: 'cat', category: 'files', summary: 'Concatenate files and print to output',
      usage: 'cat [-n] [FILE]...',
      description: 'Concatenate FILE(s) to standard output. With no files reads\nfrom standard input (pipes). -n numbers output lines.',
      examples: ['cat about.md', 'cat projects/*.md', 'cat -n README.md'],
      run: cmdCat
    },
    {
      name: 'tac', category: 'text', summary: 'Concatenate and print files in reverse',
      usage: 'tac [FILE]...',
      description: 'Print each file with lines in reverse order.',
      examples: ['tac contact.md'],
      run: cmdTac
    },
    {
      name: 'head', category: 'text', summary: 'Output the first part of files',
      usage: 'head [-n LINES] [FILE]...',
      description: 'Print the first 10 lines of each FILE (or standard input).\nWith -n, print the first LINES lines instead.',
      examples: ['head README.md', 'head -n 5 timeline.md', 'ls | head -n 3'],
      run: cmdHead
    },
    {
      name: 'tail', category: 'text', summary: 'Output the last part of files',
      usage: 'tail [-n LINES] [FILE]...',
      description: 'Print the last 10 lines of each FILE (or standard input).\nWith -n, print the last LINES lines instead.',
      examples: ['tail timeline.md', 'tail -n 3 timeline.md'],
      run: cmdTail
    },
    {
      name: 'less', category: 'text', summary: 'View file contents (pager)',
      usage: 'less [FILE]...',
      description: 'A minimal pager: prints the file contents to the terminal.\nScroll with your mouse or terminal scrollbar.',
      examples: ['less projects/grimoire.md'],
      run: cmdCat
    },
    {
      name: 'more', category: 'text', summary: 'View file contents (pager)',
      usage: 'more [FILE]...',
      description: 'File perusal filter — prints the file contents like less.',
      examples: ['more about.md'],
      run: cmdCat
    },
    {
      name: 'wc', category: 'text', summary: 'Count lines, words and bytes',
      usage: 'wc [-lwc] [FILE]...',
      description: 'Print newline, word, and byte counts for each FILE, and a\ntotal line if more than one file is specified.',
      examples: ['wc README.md', 'wc -l notes/*.md', 'cat about.md | wc -w'],
      run: cmdWc
    },
    {
      name: 'grep', category: 'text', summary: 'Search text for matching patterns',
      usage: 'grep [-inrvcl] PATTERN [FILE]...',
      description: 'Search for PATTERN (regular expression) in each FILE.\n-r searches directories recursively, -i ignores case,\n-v inverts the match, -n shows line numbers, -c counts,\n-l lists matching files.',
      examples: ["grep -i rust projects/*.md", "grep -rn 'TODO' ~", "cat notes/xss.md | grep -n defense"],
      run: cmdGrep
    },
    {
      name: 'sort', category: 'text', summary: 'Sort lines of text',
      usage: 'sort [-rnu] [FILE]...',
      description: 'Write sorted concatenation of all FILE(s) to standard output.\n-r reverses, -n compares numerically, -u removes duplicates.',
      examples: ['ls | sort -r', 'sort -u projects/README.md'],
      run: cmdSort
    },
    {
      name: 'uniq', category: 'text', summary: 'Filter adjacent duplicate lines',
      usage: 'uniq [-c] [FILE]...',
      description: 'Filter matching adjacent lines from INPUT. -c prefixes lines\nwith the number of occurrences.',
      examples: ['echo -e "a\\na\\nb" | uniq -c'],
      run: cmdUniq
    },
    {
      name: 'cut', category: 'text', summary: 'Remove sections from each line',
      usage: 'cut -d DELIM -f LIST [FILE]...',
      description: 'Cut selected fields from each line using a delimiter.',
      examples: ["echo 'a:b:c' | cut -d: -f1,3"],
      run: cmdCut
    },
    {
      name: 'tr', category: 'text', summary: 'Translate or delete characters',
      usage: 'tr [-d] SET1 [SET2]',
      description: 'Translate characters read from standard input to standard\noutput. Use -d to delete characters in SET1.',
      examples: ["echo 'hello' | tr a-z A-Z", "echo 'hello' | tr -d 'l'"],
      run: cmdTr
    },
    {
      name: 'rev', category: 'text', summary: 'Reverse lines character-wise',
      usage: 'rev [FILE]...',
      description: 'Print each line of input reversed.',
      examples: ["echo 'vertigo' | rev"],
      run: cmdRev
    },
    {
      name: 'nl', category: 'text', summary: 'Number lines of files',
      usage: 'nl [FILE]...',
      description: 'Write each FILE to standard output with line numbers added.',
      examples: ['nl contact.md'],
      run: cmdNl
    },
    {
      name: 'echo', category: 'files', summary: 'Display a line of text',
      usage: 'echo [-n] [-e] [STRING]...',
      description: 'Write arguments to standard output separated by spaces.\n-n suppresses the trailing newline; -e interprets \\n and \\t.\nUse redirection to write files: echo hello > file.txt',
      examples: ['echo Hello, world', 'echo "# note" > /tmp/note.md', 'echo -e "line1\\nline2" >> /tmp/note.md'],
      run: cmdEcho
    },
    {
      name: 'touch', category: 'files', summary: 'Create empty files or update timestamps',
      usage: 'touch FILE...',
      description: 'Create empty FILE(s) if they do not exist, or update the\nmodification time if they do.',
      examples: ['touch /tmp/test.txt', 'touch notes/todo.md'],
      run: cmdTouch
    },
    {
      name: 'mkdir', category: 'files', summary: 'Create directories',
      usage: 'mkdir [-p] DIRECTORY...',
      description: 'Create the DIRECTORY(ies), if they do not already exist.\n-p creates missing parent directories as needed.',
      examples: ['mkdir notes/private', 'mkdir -p a/b/c'],
      run: cmdMkdir
    },
    {
      name: 'rmdir', category: 'files', summary: 'Remove empty directories',
      usage: 'rmdir DIRECTORY...',
      description: 'Remove the DIRECTORY(ies), if they are empty.',
      examples: ['rmdir /tmp/empty'],
      run: cmdRmdir
    },
    {
      name: 'rm', category: 'files', summary: 'Remove files or directories',
      usage: 'rm [-rf] FILE...',
      description: 'Remove FILE(s). -r removes directories recursively,\n-f ignores missing files. Changes are stored in your browser\nand can be restored with `reset`.',
      examples: ['rm /tmp/test.txt', 'rm -r /tmp/scratch', 'rm -rf /tmp/junk'],
      run: cmdRm
    },
    {
      name: 'cp', category: 'files', summary: 'Copy files and directories',
      usage: 'cp [-r] SOURCE... DEST',
      description: 'Copy SOURCE to DEST, or multiple SOURCE(s) to a directory.\n-r copies directories recursively.',
      examples: ['cp README.md /tmp/copy.md', 'cp -r notes /tmp/notes-backup'],
      run: cmdCp
    },
    {
      name: 'mv', category: 'files', summary: 'Move (rename) files and directories',
      usage: 'mv SOURCE... DEST',
      description: 'Rename SOURCE to DEST, or move SOURCE(s) to a directory.',
      examples: ['mv /tmp/copy.md /tmp/renamed.md', 'mv notes/private /tmp'],
      run: cmdMv
    },
    {
      name: 'stat', category: 'files', summary: 'Display file or filesystem status',
      usage: 'stat FILE...',
      description: 'Display detailed information about the given FILE(s).',
      examples: ['stat README.md', 'stat projects'],
      run: cmdStat
    },
    {
      name: 'file', category: 'files', summary: 'Determine file type',
      usage: 'file FILE...',
      description: 'Print a short description of the type of each FILE.',
      examples: ['file about.md', 'file projects'],
      run: cmdFile
    },
    {
      name: 'du', category: 'files', summary: 'Estimate file space usage',
      usage: 'du [-h] [FILE]',
      description: 'Summarize disk usage of the set of FILEs recursively.',
      examples: ['du -h .', 'du ~'],
      run: cmdDu
    },
    {
      name: 'about', category: 'personal', summary: 'Who I am',
      usage: 'about',
      description: 'Prints ~/about.md — a quick introduction to me.',
      examples: ['about'],
      run: cmdAbout
    },
    {
      name: 'skills', category: 'personal', summary: 'What I work with',
      usage: 'skills',
      description: 'Prints ~/skills.md — languages, security skills and tools.',
      examples: ['skills'],
      run: cmdSkills
    },
    {
      name: 'projects', category: 'personal', summary: 'List and read my projects',
      usage: 'projects [SLUG]',
      description: 'With no arguments, lists all projects. With a slug, prints the\nproject file from ~/projects/<slug>.md.',
      examples: ['projects', 'projects llm-playground', 'projects sitexss'],
      run: cmdProjects
    },
    {
      name: 'notes', category: 'personal', summary: 'Read my short security notes',
      usage: 'notes [NAME]',
      description: 'Lists notes in ~/notes or prints one note by name.',
      examples: ['notes', 'notes xss', 'notes prompt-injection'],
      run: cmdNotes
    },
    {
      name: 'contact', category: 'personal', summary: 'How to reach me',
      usage: 'contact',
      description: 'Prints ~/contact.md with my email, LinkedIn, GitHub, site,\nCV and shop links.',
      examples: ['contact'],
      run: cmdContact
    },
    {
      name: 'timeline', category: 'personal', summary: 'My journey so far',
      usage: 'timeline',
      description: 'Prints ~/timeline.md — experience, milestones and projects by year.',
      examples: ['timeline'],
      run: cmdTimeline
    },
    {
      name: 'resume', category: 'personal', summary: 'Print my CV or open the PDF',
      usage: 'resume [--pdf]',
      description: 'Prints ~/resume.md — a concise CV. With --pdf, opens the\nformatted PDF CV in a new tab.',
      examples: ['resume', 'resume --pdf'],
      run: cmdResume
    },
    {
      name: 'relocation', category: 'personal', summary: 'Europe relocation, languages and timezone',
      usage: 'relocation',
      description: 'Prints ~/relocation.md — relocation status, sponsorship,\nlanguages and current São Paulo time.',
      examples: ['relocation'],
      run: cmdRelocation
    },
    {
      name: 'shop', category: 'personal', summary: 'Security Starter Kit — info and price',
      usage: 'shop [buy]',
      description: 'Shows the Security Starter Kit ($49), what it includes and\nhow to buy it on Gumroad. Use shop buy or buy to open checkout.',
      examples: ['shop', 'shop buy'],
      run: cmdShop
    },
    {
      name: 'buy', category: 'personal', summary: 'Open the shop checkout',
      usage: 'buy',
      description: 'Opens the Security Starter Kit checkout page in a new tab.',
      examples: ['buy'],
      run: cmdBuy
    },
    {
      name: 'help', category: 'system', summary: 'List available commands',
      usage: 'help [COMMAND]',
      description: 'Display a list of available commands grouped by category.\nWith a COMMAND argument, shows its manual page.',
      examples: ['help', 'help grep'],
      run: cmdHelp
    },
    {
      name: 'man', category: 'system', summary: 'Display manual pages',
      usage: 'man COMMAND',
      description: 'Show the manual page for a command. Every command also has\na copy in /bin/<command>.',
      examples: ['man ls', 'man grep', 'cat /bin/tree'],
      run: cmdMan
    },
    {
      name: 'which', category: 'system', summary: 'Locate a command',
      usage: 'which COMMAND...',
      description: 'Show the full path of the command(s) or alias.',
      examples: ['which ls', 'which neofetch'],
      run: cmdWhich
    },
    {
      name: 'alias', category: 'system', summary: 'Define or display aliases',
      usage: "alias [NAME='VALUE']",
      description: 'Without arguments, list aliases. With arguments, define each\nNAME as a shorthand for VALUE. Aliases persist in your browser.',
      examples: ['alias', "alias gs='git status'", "alias ll='ls -la'", 'alias ll'],
      run: cmdAlias
    },
    {
      name: 'unalias', category: 'system', summary: 'Remove alias definitions',
      usage: 'unalias NAME...',
      description: 'Remove each NAME from the list of defined aliases.',
      examples: ['unalias gs'],
      run: cmdUnalias
    },
    {
      name: 'history', category: 'system', summary: 'Display command history',
      usage: 'history [-c]',
      description: 'Display the command history with line numbers. Use -c to\nclear the history.',
      examples: ['history', 'history | tail -n 5', 'history -c'],
      run: cmdHistory
    },
    {
      name: 'clear', category: 'system', summary: 'Clear the terminal screen',
      usage: 'clear',
      description: 'Clear the terminal screen (same as Ctrl+L).',
      examples: ['clear'],
      run: cmdClear
    },
    {
      name: 'reset', category: 'system', summary: 'Reset virtual filesystem changes',
      usage: 'reset',
      description: 'Remove all files you created/modified/deleted in the browser\noverlay and restore the default virtual filesystem.',
      examples: ['reset'],
      run: cmdReset
    },
    {
      name: 'whoami', category: 'system', summary: 'Print effective user name',
      usage: 'whoami',
      description: 'Print the user name associated with the current session.',
      examples: ['whoami'],
      run: cmdWhoami
    },
    {
      name: 'id', category: 'system', summary: 'Print user and group IDs',
      usage: 'id',
      description: 'Print user and group information for the current user.',
      examples: ['id'],
      run: cmdId
    },
    {
      name: 'hostname', category: 'system', summary: 'Show system host name',
      usage: 'hostname',
      description: 'Print the name of the current host.',
      examples: ['hostname'],
      run: cmdHostname
    },
    {
      name: 'uname', category: 'system', summary: 'Print system information',
      usage: 'uname [-asnrmo]',
      description: 'Print certain system information. With no options prints the\nkernel name. -a prints all information.',
      examples: ['uname', 'uname -a'],
      run: cmdUname
    },
    {
      name: 'date', category: 'system', summary: 'Print the system date and time',
      usage: 'date',
      description: 'Display the current date and time.',
      examples: ['date'],
      run: cmdDate
    },
    {
      name: 'uptime', category: 'system', summary: 'Tell how long the system has been running',
      usage: 'uptime',
      description: 'Show the current time, how long this session has been up,\nand the load averages.',
      examples: ['uptime'],
      run: cmdUptime
    },
    {
      name: 'cal', category: 'system', summary: 'Display a calendar',
      usage: 'cal',
      description: 'Display a calendar for the current month.',
      examples: ['cal'],
      run: cmdCal
    },
    {
      name: 'env', category: 'system', summary: 'Print the environment',
      usage: 'env',
      description: 'Print the current environment variables.',
      examples: ['env', 'env | grep HOME'],
      run: cmdEnv
    },
    {
      name: 'printenv', category: 'system', summary: 'Print environment variables',
      usage: 'printenv [VARIABLE]...',
      description: 'Print the values of the specified environment variables.',
      examples: ['printenv HOME', 'printenv USER'],
      run: cmdPrintenv
    },
    {
      name: 'export', category: 'system', summary: 'Set environment variables',
      usage: 'export NAME=VALUE [NAME=VALUE]...',
      description: 'Set environment variables for this browser session.',
      examples: ['export EDITOR=vim', 'echo $EDITOR'],
      run: cmdExport
    },
    {
      name: 'ps', category: 'system', summary: 'Report process status',
      usage: 'ps',
      description: 'Display a snapshot of the current processes.',
      examples: ['ps'],
      run: cmdPs
    },
    {
      name: 'df', category: 'system', summary: 'Report filesystem disk space usage',
      usage: 'df [-h]',
      description: 'Show filesystem size, used and available space.',
      examples: ['df', 'df -h'],
      run: cmdDf
    },
    {
      name: 'free', category: 'system', summary: 'Display memory usage',
      usage: 'free',
      description: 'Display the amount of memory in the system, with a short\npersonal note.',
      examples: ['free'],
      run: cmdFree
    },
    {
      name: 'lscpu', category: 'system', summary: 'Display CPU architecture information',
      usage: 'lscpu',
      description: 'Display information about the CPU architecture, with a\nlittle personality. Core count comes from the browser.',
      examples: ['lscpu'],
      run: cmdLscpu
    },
    {
      name: 'lsblk', category: 'system', summary: 'List block devices',
      usage: 'lsblk',
      description: 'List information about available block devices and where\nthey are mounted. Mostly books and side projects.',
      examples: ['lsblk'],
      run: cmdLsblk
    },
    {
      name: 'sensors', category: 'system', summary: 'Show hardware temperatures',
      usage: 'sensors',
      description: 'Display simulated temperature readings for CPU, disk and\npatience during a boss fight.',
      examples: ['sensors'],
      run: cmdSensors
    },
    {
      name: 'neofetch', category: 'fun', summary: 'Show system and profile info',
      usage: 'neofetch',
      description: 'Display a summary of the system and portfolio owner with the\nVERTIGO ASCII banner.',
      examples: ['neofetch'],
      run: cmdNeofetch
    },
    {
      name: 'open', category: 'fun', summary: 'Open a link from my profile',
      usage: 'open <github|linkedin|email|resume|cv|site|shop|gumroad|URL>',
      description: 'Open a link in a new browser tab: GitHub, LinkedIn, email,\nCV PDF, site, shop/gumroad or any http(s) URL.',
      examples: ['open github', 'open linkedin', 'open resume', 'open shop', 'open email'],
      run: cmdOpen
    },
    {
      name: 'curl', category: 'fun', summary: 'Simulated HTTP request to my profile',
      usage: 'curl <github|site|email|linkedin|resume|shop>',
      description: 'Simulates fetching my profile endpoints (no real network\nrequests — it prints my details).',
      examples: ['curl github', 'curl linkedin', 'curl shop'],
      run: cmdCurl
    },
    {
      name: 'fortune', category: 'fun', summary: 'Print a random quote',
      usage: 'fortune',
      description: 'Print a random short saying related to security, Rust or\nthis terminal.',
      examples: ['fortune'],
      run: cmdFortune
    },
    {
      name: 'cowsay', category: 'fun', summary: 'A cow says something',
      usage: 'cowsay [TEXT]',
      description: 'Wrap TEXT in a speech bubble said by a cow. Reads stdin when\nno text is given.',
      examples: ["cowsay Hello, hacker", "fortune | cowsay"],
      run: cmdCowsay
    },
    {
      name: 'sudo', category: 'fun', summary: 'Execute a command as another user (joke)',
      usage: 'sudo COMMAND',
      description: 'Try it. Hint: some commands deserve sudo.',
      examples: ['sudo hire-me'],
      run: cmdSudo
    },
    {
      name: 'ping', category: 'fun', summary: 'Simulated network ping',
      usage: 'ping [-c COUNT] HOST',
      description: 'Simulates sending ICMP echo requests (no real network).',
      examples: ['ping github.com', 'ping -c 2 vfos'],
      run: cmdPing
    },
    {
      name: 'exit', category: 'system', summary: 'Try to leave the shell',
      usage: 'exit',
      description: 'Attempts to exit the shell. Good luck.',
      examples: ['exit'],
      run: cmdExit
    }
  ];

  const commandMap = {};
  commands.forEach((c) => { commandMap[c.name] = c; });

  window.VTerm = window.VTerm || {};
  window.VTerm.commands = commands;
  window.VTerm.commandMap = commandMap;
  window.VTerm.formatManPage = formatManPage;
  window.VTerm.helpers = { stripAnsi, fg, bold, cyan, green, red, yellow, gray };
})();
