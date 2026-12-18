# One-file preview: run `npm run build:portable`, then `python3 scripts/build-single-file.py`.
# Writes dist-single/skills-exchange-preview.html (everything inside one file; opens on its own).
import json, base64, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / 'dist-portable'
OUT = ROOT / 'dist-single' / 'skills-exchange-preview.html'
OUT.parent.mkdir(parents=True, exist_ok=True)

html = (SRC / 'index.html').read_text(encoding='utf-8')
js_m = re.search(r'<script defer src="\./assets/([^"]+\.js)"></script>', html)
css_m = re.search(r'<link rel="stylesheet" href="\./assets/([^"]+\.css)">', html)
js = (SRC / 'assets' / js_m.group(1)).read_text(encoding='utf-8')
css = (SRC / 'assets' / css_m.group(1)).read_text(encoding='utf-8')
assert not re.search(r'url\((?![\'"]?data:)', css), 'CSS has non-inlined url()'

TEXT = {'.md': 'text/plain;charset=utf-8', '.txt': 'text/plain;charset=utf-8', '.csv': 'text/plain;charset=utf-8', '.json': 'application/json'}
BIN = {'.zip': 'application/zip', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg'}
assets = {}

def smaller_chart(path):
    # Example-output charts: re-encode PNG as WebP (max 1200 px wide) for the one-file preview only (keeps it < 5 MB).
    try:
        import io
        from PIL import Image
        buf = io.BytesIO()
        im = Image.open(path)
        if im.width > 1200:
            im = im.resize((1200, round(im.height * 1200 / im.width)), Image.LANCZOS)
        im.save(buf, 'WEBP', quality=82, method=6)
        data = buf.getvalue()
        return (data, 'image/webp') if len(data) < path.stat().st_size else None
    except Exception:
        return None

def add(rel, path, mime=None):
    ext = path.suffix.lower()
    if ext in TEXT:
        assets[rel] = {'m': TEXT[ext], 't': path.read_text(encoding='utf-8')}
        return
    if ext == '.png' and rel.startswith('assets/previews/'):
        alt = smaller_chart(path)
        if alt:
            assets[rel] = {'m': alt[1], 'b': base64.b64encode(alt[0]).decode('ascii')}
            return
    assets[rel] = {'m': mime or BIN[ext], 'b': base64.b64encode(path.read_bytes()).decode('ascii')}

for p in sorted(SRC.rglob('*')):
    if not p.is_file():
        continue
    rel = p.relative_to(SRC).as_posix()
    if rel in ('index.html', 'favicon.svg', 'robots.txt') or rel.endswith('PROVENANCE.md'):
        continue
    if rel.startswith('assets/') and p.suffix in ('.js', '.css') and p.parent.name == 'assets':
        continue
    if rel.startswith('assets/images/'):
        continue  # handled below: one size per image, every size points to it
    add(rel, p)

# Editorial images: embed one 1280px webp per picture, alias every size/format to it.
for p in sorted((SRC / 'assets/images').glob('*-1280.webp')):
    name = p.name[:-len('-1280.webp')]
    key = f'assets/images/{name}-1280.webp'
    add(key, p)
    try:  # editorial photos: a lighter re-encode for the one-file preview only
        import io
        from PIL import Image
        buf = io.BytesIO(); Image.open(p).save(buf, 'WEBP', quality=72, method=6)
        if buf.tell() < p.stat().st_size:
            assets[key] = {'m': 'image/webp', 'b': base64.b64encode(buf.getvalue()).decode('ascii')}
    except Exception:
        pass
    for q in (SRC / 'assets/images').glob(f'{name}-*'):
        r = f'assets/images/{q.name}'
        if r == key:
            continue
        if 'placeholder' in q.name:
            add(r, q)
        else:
            assets[r] = {'a': key}

credits = SRC / 'assets/images/CREDITS.md'
if credits.exists():
    add('assets/images/CREDITS.md', credits)

# ZIPs whose entries are all files already embedded (Download all, sample bundles) are rebuilt in the
# browser as uncompressed ZIPs from those files instead of being embedded twice. Entry contents are
# byte-identical; the archive bytes differ from the published ZIP (stored, not deflated).
import hashlib, io as _io, zipfile as _zip
def _raw(k):
    e = assets[k]
    while 'a' in e: e = assets[e['a']]
    return base64.b64decode(e['b']) if 'b' in e else e['t'].encode('utf-8')
by_sha = {}
for k, e in assets.items():
    if 'a' not in e and not k.endswith('.zip'):
        by_sha.setdefault(hashlib.sha256(_raw(k)).hexdigest(), k)
for k in [k for k in assets if k.endswith('.zip') and not k.startswith('skills/')]:
    for k2 in [x for x in assets if x.startswith('skills/') and x.endswith('.zip')]:
        by_sha.setdefault(hashlib.sha256(_raw(k2)).hexdigest(), k2)
    z = _zip.ZipFile(_io.BytesIO(_raw(k)))
    parts = []
    for info in z.infolist():
        if info.is_dir(): continue
        b = z.read(info)
        ref = by_sha.get(hashlib.sha256(b).hexdigest())
        if ref: parts.append({'n': info.filename, 'k': ref})
        elif len(b) < 20000:
            try: parts.append({'n': info.filename, 't': b.decode('utf-8')})
            except UnicodeDecodeError: parts = None; break
        else: parts = None; break
    if parts:
        assets[k] = {'m': 'application/zip', 'z': parts}

# Larger text files (sample CSVs, documents) are stored raw-deflated and inflated in the browser on first use.
import zlib as _zlib
for k, e in assets.items():
    if 't' in e and len(e['t']) > 2000:
        c = _zlib.compressobj(9, _zlib.DEFLATED, -15)
        d = c.compress(e['t'].encode('utf-8')) + c.flush()
        if len(d) * 4 / 3 < len(e['t']) * 0.8:
            assets[k] = {'m': e['m'], 'd': base64.b64encode(d).decode('ascii')}

data = json.dumps(assets, ensure_ascii=True, separators=(',', ':')).replace('<', '\\u003c')

SHIM = r"""
(function () {
  var A = JSON.parse(document.getElementById('sx-assets').textContent);
  var byName = {};
  Object.keys(A).forEach(function (k) { var n = k.split('/').pop(); byName[n] = (n in byName) ? null : k; });
  var cache = {};
  function resolveKey(u) {
    if (typeof u !== 'string') return null;
    var s = u.trim();
    if (!s || s.charAt(0) === '#' || /^(data|blob|https?|mailto|tel|about):/i.test(s)) return null;
    s = s.split('#')[0].split('?')[0];
    if (/^file:/i.test(s)) {
      var base = location.href.split('#')[0].split('?')[0];
      var dir = base.substring(0, base.lastIndexOf('/') + 1);
      if (s.indexOf(dir) !== 0) return null;
      s = s.substring(dir.length);
    }
    while (s.indexOf('./') === 0) s = s.substring(2);
    s = s.replace(/^\/+/, '').replace(/^skills-exchange\//, '');
    try { s = decodeURIComponent(s); } catch (e) {}
    if (!A[s]) { var n = s.split('/').pop(); if (byName[n]) s = byName[n]; }
    var e = A[s];
    while (e && e.a) { s = e.a; e = A[s]; }
    return e ? s : null;
  }
  function bytes(b) { var bin = atob(b), u = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u; }

  // Minimal synchronous raw-DEFLATE decoder (RFC 1951), after zlib's puff.c.
  var LB = [3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258], LE = [0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0];
  var DB = [1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577], DE = [0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13];
  function inflate(src) {
    var pos = 0, bb = 0, bc = 0, out = new Uint8Array(src.length * 4 + 1024), op = 0;
    function need(n) { if (op + n > out.length) { var o = new Uint8Array(Math.max(out.length * 2, op + n)); o.set(out); out = o; } }
    function bits(n) { while (bc < n) { if (pos >= src.length) throw new Error('inflate: truncated'); bb |= src[pos++] << bc; bc += 8; } var v = bb & ((1 << n) - 1); bb >>>= n; bc -= n; return v; }
    function huff(lengths, n) { var count = new Uint16Array(16), offs = new Uint16Array(16), sym = new Uint16Array(n), i; for (i = 0; i < n; i++) count[lengths[i]]++; count[0] = 0; for (i = 1; i < 16; i++) offs[i] = offs[i - 1] + count[i - 1]; for (i = 0; i < n; i++) if (lengths[i]) sym[offs[lengths[i]]++] = i; return { count: count, sym: sym }; }
    function decode(h) { var code = 0, first = 0, index = 0; for (var len = 1; len < 16; len++) { code |= bits(1); var c = h.count[len]; if (code - c < first) return h.sym[index + (code - first)]; index += c; first += c; first <<= 1; code <<= 1; } throw new Error('inflate: bad code'); }
    function codes(lh, dh) {
      for (;;) {
        var s = decode(lh);
        if (s < 256) { need(1); out[op++] = s; }
        else if (s === 256) return;
        else { s -= 257; var len = LB[s] + bits(LE[s]); var ds = decode(dh); var dist = DB[ds] + bits(DE[ds]); need(len); for (var i = 0; i < len; i++, op++) out[op] = out[op - dist]; }
      }
    }
    var fl = new Uint8Array(288), i; for (i = 0; i < 144; i++) fl[i] = 8; for (; i < 256; i++) fl[i] = 9; for (; i < 280; i++) fl[i] = 7; for (; i < 288; i++) fl[i] = 8;
    var fd = new Uint8Array(30).fill(5), FL = huff(fl, 288), FD = huff(fd, 30);
    var ORD = [16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15], last;
    do {
      last = bits(1); var type = bits(2);
      if (type === 0) { bb = 0; bc = 0; var n = src[pos] | (src[pos + 1] << 8); pos += 4; need(n); out.set(src.subarray(pos, pos + n), op); op += n; pos += n; }
      else if (type === 1) codes(FL, FD);
      else if (type === 2) {
        var nlen = bits(5) + 257, ndist = bits(5) + 1, ncode = bits(4) + 4, cl = new Uint8Array(19);
        for (i = 0; i < ncode; i++) cl[ORD[i]] = bits(3);
        var CH = huff(cl, 19), L = new Uint8Array(nlen + ndist);
        for (i = 0; i < nlen + ndist;) {
          var sy = decode(CH);
          if (sy < 16) L[i++] = sy;
          else { var rep, val = 0; if (sy === 16) { val = L[i - 1]; rep = 3 + bits(2); } else if (sy === 17) rep = 3 + bits(3); else rep = 11 + bits(7); while (rep--) L[i++] = val; }
        }
        codes(huff(L.subarray(0, nlen), nlen), huff(L.subarray(nlen), ndist));
      } else throw new Error('inflate: bad block');
    } while (!last);
    return out.subarray(0, op);
  }
  var CRC = (function () { var t = new Uint32Array(256); for (var n = 0; n < 256; n++) { var c = n; for (var j = 0; j < 8; j++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  function crc32(u) { var c = 0xFFFFFFFF; for (var i = 0; i < u.length; i++) c = CRC[(c ^ u[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
  var inflated = {};
  function body(k) { var e = A[k]; if (e.d != null) return inflated[k] || (inflated[k] = inflate(bytes(e.d))); return e.b != null ? bytes(e.b) : e.t; }
  function raw(k) { while (A[k] && A[k].a) k = A[k].a; var v = body(k); return typeof v === 'string' ? new TextEncoder().encode(v) : v; }
  function storedZip(parts) {
    var enc = new TextEncoder(), chunks = [], central = [], off = 0;
    function le(n, size) { var a = new Uint8Array(size); for (var i = 0; i < size; i++) a[i] = (n >>> (8 * i)) & 0xFF; return a; }
    function cat(list) { var len = 0; list.forEach(function (x) { len += x.length; }); var o = new Uint8Array(len), p = 0; list.forEach(function (x) { o.set(x, p); p += x.length; }); return o; }
    parts.forEach(function (p) {
      var name = enc.encode(p.n), data = p.k ? raw(p.k) : enc.encode(p.t), crc = crc32(data);
      var common = [le(20, 2), le(0x0800, 2), le(0, 2), le(0, 2), le(0x5A21, 2), le(crc, 4), le(data.length, 4), le(data.length, 4), le(name.length, 2), le(0, 2)];
      var local = cat([le(0x04034b50, 4)].concat(common, [name, data]));
      central.push(cat([le(0x02014b50, 4), le(20, 2)].concat(common, [le(0, 2), le(0, 2), le(0, 2), le(0, 4), le(off, 4), name])));
      chunks.push(local); off += local.length;
    });
    var cd = cat(central);
    return cat(chunks.concat([cd, le(0x06054b50, 4), le(0, 2), le(0, 2), le(parts.length, 2), le(parts.length, 2), le(cd.length, 4), le(off, 4), le(0, 2)]));
  }
  function blobOf(k) { var e = A[k]; if (e.z) return new Blob([storedZip(e.z)], { type: e.m }); return new Blob([body(k)], { type: e.m }); }
  function urlOf(k) { return cache[k] || (cache[k] = URL.createObjectURL(blobOf(k))); }
  function mapUrl(v) { var k = resolveKey(v); return k ? urlOf(k) : v; }
  function mapSrcset(v) {
    return String(v).split(',').map(function (part) {
      var p = part.trim(); if (!p) return part;
      var i = p.search(/\s/); var u = i < 0 ? p : p.substring(0, i);
      return mapUrl(u) + (i < 0 ? '' : p.substring(i));
    }).join(', ');
  }
  function mapStyle(v) {
    return String(v).replace(/url\((['"]?)([^'")]+)\1\)/g, function (m, q, u) { var k = resolveKey(u); return k ? 'url("' + urlOf(k) + '")' : m; });
  }
  function rewrite(name, value) {
    if (typeof value !== 'string') return value;
    var n = String(name).toLowerCase();
    if (n === 'src' || n === 'href') return mapUrl(value);
    if (n === 'srcset') return mapSrcset(value);
    if (n === 'style') return mapStyle(value);
    return value;
  }
  var setAttr = Element.prototype.setAttribute;
  Element.prototype.setAttribute = function (name, value) { return setAttr.call(this, name, rewrite(name, value)); };
  function hook(proto, prop, fn) {
    try {
      var d = Object.getOwnPropertyDescriptor(proto, prop); if (!d || !d.set) return;
      Object.defineProperty(proto, prop, { configurable: true, enumerable: d.enumerable, get: d.get, set: function (v) { d.set.call(this, fn(v)); } });
    } catch (e) {}
  }
  hook(HTMLImageElement.prototype, 'src', mapUrl);
  hook(HTMLImageElement.prototype, 'srcset', mapSrcset);
  hook(HTMLSourceElement.prototype, 'src', mapUrl);
  hook(HTMLSourceElement.prototype, 'srcset', mapSrcset);
  hook(HTMLAnchorElement.prototype, 'href', mapUrl);
  if (window.fetch) {
    var realFetch = window.fetch.bind(window);
    window.fetch = function (input, init) {
      var k = resolveKey(typeof input === 'string' ? input : (input && input.url));
      if (k) return Promise.resolve(new Response(blobOf(k), { status: 200, headers: { 'Content-Type': A[k].m } }));
      return realFetch(input, init);
    };
  }
  var NAMES = ['src', 'srcset', 'href', 'style'];
  function fix(el) {
    NAMES.forEach(function (n) {
      if (el.hasAttribute && el.hasAttribute(n)) { var v = el.getAttribute(n), r = rewrite(n, v); if (r !== v) setAttr.call(el, n, r); }
    });
  }
  new MutationObserver(function (list) {
    list.forEach(function (m) {
      if (m.type === 'attributes') { fix(m.target); return; }
      m.addedNodes.forEach(function (node) {
        if (node.nodeType !== 1) return;
        fix(node);
        if (node.querySelectorAll) [].forEach.call(node.querySelectorAll('[src],[srcset],[href],[style]'), fix);
      });
    });
  }).observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: NAMES });
})();
"""

esc_js = js.replace('</script', '<\\/script').replace('<!--', '<\\!--')
head = html.split('<head>')[1].split('</head>')[0]
head = re.sub(r'\s*<link rel="icon"[^>]*>', '', head)
head = head.replace(js_m.group(0), '').replace(css_m.group(0), '')
page = ('<!doctype html>\n<html lang="en">\n<head>' + head.rstrip() +
        '\n<style>\n' + css + '\n</style>\n</head>\n<body>\n<div id="root"></div>\n'
        '<noscript>The Skills Exchange needs JavaScript to browse the library.</noscript>\n'
        '<script type="application/json" id="sx-assets">' + data + '</script>\n'
        '<script>' + SHIM + '</script>\n'
        '<script>\n' + esc_js + '\n</script>\n</body>\n</html>\n')
OUT.write_text(page, encoding='utf-8')
print('assets embedded:', len(assets), '| js </script hits:', js.count('</script'), '| js <!-- hits:', js.count('<!--'))
print('size MB:', round(OUT.stat().st_size / 1024 / 1024, 2))
