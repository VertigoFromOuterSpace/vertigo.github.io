// ---------------------------------------------------------------------------
// Virtual filesystem with a read-only base image and a persistent overlay
// stored in localStorage (created/modified/deleted entries survive reloads).
// ---------------------------------------------------------------------------

(function () {
  const encoder = new TextEncoder();

  function byteLength(str) {
    return encoder.encode(String(str)).length;
  }

  function normalizePath(p) {
    const parts = [];
    String(p).split('/').forEach((seg) => {
      if (!seg || seg === '.') return;
      if (seg === '..') parts.pop();
      else parts.push(seg);
    });
    return '/' + parts.join('/');
  }

  function parentOf(p) {
    if (p === '/') return '/';
    const i = p.lastIndexOf('/');
    return i <= 0 ? '/' : p.slice(0, i);
  }

  function baseName(p) {
    if (p === '/') return '/';
    return p.slice(p.lastIndexOf('/') + 1);
  }

  function globToRegex(seg) {
    let re = '^';
    for (const ch of seg) {
      if (ch === '*') re += '[^/]*';
      else if (ch === '?') re += '[^/]';
      else re += ch.replace(/[.+^${}()|[\]\\]/g, '\\$&');
    }
    return new RegExp(re + '$');
  }

  class VFS {
    constructor(files, storageKey, home, fileTimes) {
      this.storageKey = storageKey || 'vsh_fs_v1';
      this.home = home || '/home/vertigo';
      this.baseMtime = Date.UTC(2025, 9, 1, 15, 0, 0);
      this.fileTimes = fileTimes || (typeof window !== 'undefined' && window.PORTFOLIO_FILE_MTIMES) || {};
      this.base = { type: 'dir', mtime: 0, children: new Map() };
      this.overlay = {};
      this._buildBase(files || {});
      this._refreshDirMtimes(this.base);
      this.load();
    }

    _buildBase(files) {
      Object.keys(files).forEach((path) => this.setBaseFile(path, files[path]));
    }

    _refreshDirMtimes(dir) {
      let latest = 0;
      dir.children.forEach((child) => {
        const t = child.type === 'dir' ? this._refreshDirMtimes(child) : (child.mtime || this.baseMtime);
        if (t > latest) latest = t;
      });
      dir.mtime = latest || this.baseMtime;
      return dir.mtime;
    }

    setBaseFile(path, content, mtimeOverride) {
      const abs = normalizePath(path);
      const parts = abs.split('/').filter(Boolean);
      let dir = this.base;
      const dirs = [this.base];
      for (let i = 0; i < parts.length - 1; i++) {
        const name = parts[i];
        if (!dir.children.has(name)) {
          dir.children.set(name, { type: 'dir', mtime: 0, children: new Map() });
        }
        dir = dir.children.get(name);
        dirs.push(dir);
      }
      const fileTime = typeof mtimeOverride === 'number'
        ? mtimeOverride
        : (this.fileTimes[abs] !== undefined ? this.fileTimes[abs] : this.baseMtime);
      dir.children.set(parts[parts.length - 1], {
        type: 'file',
        content: String(content),
        mtime: fileTime
      });
      // Keep ancestor directories at least as new as their newest child.
      dirs.forEach((d) => { if (!d.mtime || fileTime > d.mtime) d.mtime = fileTime; });
    }

    load() {
      try {
        if (typeof localStorage === 'undefined') return;
        const raw = localStorage.getItem(this.storageKey);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && typeof parsed === 'object') this.overlay = parsed;
        }
      } catch (err) {
        this.overlay = {};
      }
    }

    save() {
      try {
        if (typeof localStorage === 'undefined') return;
        localStorage.setItem(this.storageKey, JSON.stringify(this.overlay));
      } catch (err) {
        // Storage unavailable or full: keep working in memory.
      }
    }

    reset() {
      this.overlay = {};
      try {
        if (typeof localStorage !== 'undefined') localStorage.removeItem(this.storageKey);
      } catch (err) { /* ignore */ }
    }

    resolve(input, cwd) {
      let p = String(input == null ? '' : input);
      if (p === '~') p = this.home;
      else if (p.startsWith('~/')) p = this.home + p.slice(1);
      if (!p.startsWith('/')) p = (cwd || '/') + '/' + p;
      return normalizePath(p);
    }

    baseNode(abs) {
      const parts = abs.split('/').filter(Boolean);
      let node = this.base;
      for (const name of parts) {
        if (!node || node.type !== 'dir') return null;
        node = node.children.get(name);
      }
      return node || null;
    }

    entry(abs) {
      return Object.prototype.hasOwnProperty.call(this.overlay, abs) ? this.overlay[abs] : null;
    }

    getNode(abs) {
      abs = normalizePath(abs);
      const e = this.entry(abs);
      if (e) {
        if (e.type === 'deleted') return null;
        if (e.type === 'file') {
          return { type: 'file', content: e.content || '', mtime: e.mtime || Date.now() };
        }
        return { type: 'dir', mtime: e.mtime || Date.now() };
      }
      const b = this.baseNode(abs);
      if (!b) return null;
      if (b.type === 'file') return { type: 'file', content: b.content, mtime: b.mtime };
      return { type: 'dir', mtime: b.mtime };
    }

    exists(abs) {
      return this.getNode(abs) !== null;
    }

    isDir(abs) {
      const n = this.getNode(abs);
      return !!n && n.type === 'dir';
    }

    isFile(abs) {
      const n = this.getNode(abs);
      return !!n && n.type === 'file';
    }

    entries(abs, opts) {
      const options = opts || {};
      const node = this.getNode(abs);
      if (!node || node.type !== 'dir') return null;
      const names = new Set();
      const b = this.baseNode(abs);
      if (b && b.type === 'dir') {
        b.children.forEach((_, name) => names.add(name));
      }
      Object.keys(this.overlay).forEach((path) => {
        if (path !== '/' && parentOf(path) === abs) {
          names.add(baseName(path));
        }
      });
      const result = [];
      names.forEach((name) => {
        if (name.startsWith('.') && !options.all) return;
        const childPath = abs === '/' ? '/' + name : abs + '/' + name;
        const e = this.entry(childPath);
        if (e && e.type === 'deleted') return;
        const childNode = this.getNode(childPath);
        if (!childNode) return;
        result.push({
          name,
          type: childNode.type,
          size: childNode.type === 'file' ? byteLength(childNode.content) : 4096,
          mtime: childNode.mtime,
          path: childPath
        });
      });
      result.sort((a, b2) => a.name.localeCompare(b2.name));
      return result;
    }

    read(abs) {
      const node = this.getNode(abs);
      if (!node || node.type !== 'file') return null;
      return node.content;
    }

    writeFile(abs, content, opts) {
      const options = opts || {};
      abs = normalizePath(abs);
      const parent = parentOf(abs);
      const parentNode = this.getNode(parent);
      if (!parentNode) {
        const err = new Error('No such file or directory');
        err.code = 'ENOENT';
        throw err;
      }
      if (parentNode.type !== 'dir') {
        const err = new Error('Not a directory');
        err.code = 'ENOTDIR';
        throw err;
      }
      const existing = this.getNode(abs);
      if (existing && existing.type === 'dir') {
        const err = new Error('Is a directory');
        err.code = 'EISDIR';
        throw err;
      }
      let next = String(content);
      if (options.append && existing && existing.type === 'file') {
        next = existing.content + next;
      }
      this.overlay[abs] = { type: 'file', content: next, mtime: Date.now() };
      this.save();
    }

    mkDir(abs, recursive) {
      abs = normalizePath(abs);
      const existing = this.getNode(abs);
      if (existing) {
        if (recursive && existing.type === 'dir') return;
        const err = new Error('File exists');
        err.code = 'EEXIST';
        throw err;
      }
      const parent = parentOf(abs);
      if (!this.exists(parent)) {
        if (!recursive) {
          const err = new Error('No such file or directory');
          err.code = 'ENOENT';
          throw err;
        }
        this.mkDir(parent, true);
      } else if (!this.isDir(parent)) {
        const err = new Error('Not a directory');
        err.code = 'ENOTDIR';
        throw err;
      }
      this.overlay[abs] = { type: 'dir', mtime: Date.now() };
      this.save();
    }

    _collectBasePaths(abs, out) {
      const b = this.baseNode(abs);
      if (!b) return;
      out.push(abs);
      if (b.type === 'dir') {
        b.children.forEach((_, name) => {
          this._collectBasePaths(abs === '/' ? '/' + name : abs + '/' + name, out);
        });
      }
    }

    remove(abs, opts) {
      const options = opts || {};
      abs = normalizePath(abs);
      const node = this.getNode(abs);
      if (!node) {
        if (options.force) return;
        const err = new Error('No such file or directory');
        err.code = 'ENOENT';
        throw err;
      }
      if (abs === '/') {
        const err = new Error('Permission denied');
        err.code = 'EACCES';
        throw err;
      }
      if (node.type === 'dir') {
        const children = this.entries(abs, { all: true });
        if (children.length > 0 && !options.recursive) {
          const err = new Error('Directory not empty');
          err.code = 'ENOTEMPTY';
          throw err;
        }
        const basePaths = [];
        this._collectBasePaths(abs, basePaths);
        Object.keys(this.overlay).forEach((path) => {
          if (path === abs || path.startsWith(abs + '/')) delete this.overlay[path];
        });
        basePaths.forEach((path) => {
          this.overlay[path] = { type: 'deleted', mtime: Date.now() };
        });
      } else {
        delete this.overlay[abs];
        if (this.baseNode(abs)) {
          this.overlay[abs] = { type: 'deleted', mtime: Date.now() };
        }
      }
      this.save();
    }

    copy(srcAbs, dstAbs, recursive) {
      srcAbs = normalizePath(srcAbs);
      dstAbs = normalizePath(dstAbs);
      if (srcAbs === dstAbs) {
        const err = new Error('are the same file');
        err.code = 'EINVAL';
        throw err;
      }
      const src = this.getNode(srcAbs);
      if (!src) {
        const err = new Error('No such file or directory');
        err.code = 'ENOENT';
        throw err;
      }
      if (src.type === 'dir' && !recursive) {
        const err = new Error('omitting directory');
        err.code = 'EISDIR';
        throw err;
      }
      const dstExisting = this.getNode(dstAbs);
      if (dstExisting && dstExisting.type === 'dir') {
        const err = new Error('Is a directory');
        err.code = 'EISDIR';
        throw err;
      }
      if (src.type === 'file') {
        this.writeFile(dstAbs, src.content);
        return;
      }
      // Directory copy
      this.mkDir(dstAbs, false);
      const children = this.entries(srcAbs, { all: true });
      children.forEach((child) => {
        const target = dstAbs + '/' + child.name;
        if (child.type === 'dir') this.copy(child.path, target, true);
        else this.writeFile(target, this.read(child.path));
      });
    }

    move(srcAbs, dstAbs, recursive) {
      srcAbs = normalizePath(srcAbs);
      dstAbs = normalizePath(dstAbs);
      this.copy(srcAbs, dstAbs, recursive);
      this.remove(srcAbs, { recursive: true });
    }

    glob(pattern, cwd) {
      let pat = String(pattern);
      if (pat === '~') pat = this.home;
      else if (pat.startsWith('~/')) pat = this.home + pat.slice(1);
      if (!pat.startsWith('/')) pat = (cwd || '/') + '/' + pat;
      const segments = normalizePathKeepingWildcards(pat).split('/').filter(Boolean);
      let candidates = ['/'];
      for (const seg of segments) {
        const next = [];
        if (seg.includes('*') || seg.includes('?')) {
          const re = globToRegex(seg);
          for (const dir of candidates) {
            if (!this.isDir(dir)) continue;
            const entries = this.entries(dir, { all: true }) || [];
            entries.forEach((entry) => {
              if (entry.name.startsWith('.') && !seg.startsWith('.')) return;
              if (re.test(entry.name)) next.push(entry.path);
            });
          }
        } else {
          for (const base of candidates) {
            const target = base === '/' ? '/' + seg : base + '/' + seg;
            if (this.exists(target)) next.push(target);
          }
        }
        candidates = next;
      }
      return candidates.sort();
    }
  }

  function normalizePathKeepingWildcards(p) {
    // Like normalizePath but does not treat glob characters specially.
    const parts = [];
    String(p).split('/').forEach((seg) => {
      if (!seg || seg === '.') return;
      if (seg === '..') parts.pop();
      else parts.push(seg);
    });
    return '/' + parts.join('/');
  }

  VFS.normalizePath = normalizePath;
  VFS.parentOf = parentOf;
  VFS.baseName = baseName;
  VFS.byteLength = byteLength;

  window.VFS = VFS;
})();
