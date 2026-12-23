#!/usr/bin/env python3
"""Run before every publish: python3 tools/stamp.py
Puts a stamp (?v=...) made from the content behind every script, so phones keep a file until it really changes,
and writes the list of files and the version into sw.js."""
import hashlib, os, re
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
rd = lambda f: open(os.path.join(R, f), encoding='utf-8').read()
def wr(f, s):
    if rd(f) != s: open(os.path.join(R, f), 'w', encoding='utf-8').write(s); print('changed', f)
h = lambda f: hashlib.sha256(open(os.path.join(R, f), 'rb').read()).hexdigest()[:8]
stamped = {}
def stamp(s):
    def one(m):
        f = m[2]
        if not os.path.exists(os.path.join(R, f)): raise SystemExit('missing file: ' + f)
        stamped[f] = f'/{f}?v={h(f)}'; return m[1] + stamped[f] + m[3]
    return re.sub(r'''(["'])/((?:bodies/)?[\w.-]+\.js)(?:\?v=[0-9a-f]+)?(["'])''', one, s)
NOT = r'luqma-widget\.js|sw\.js'                       # read by hand (Scriptable) or by the browser itself
def safe(s): return re.sub(r'''(["'])/(%s)(["'])''' % NOT, r'\1/@\2\3', s)
def back(s): return s.replace('/@', '/')
wr('app.js', back(stamp(safe(rd('app.js')))))           # first the files that name other files, then the page
wr('index.html', back(stamp(safe(rd('index.html')))))
fonts = sorted(set(re.findall(r'url\(/?([\w-]+\.woff2)\)', rd('index.html'))) | set(re.findall(r'href="/([\w-]+\.woff2)"', rd('index.html'))))
bodies = sorted('bodies/' + f for f in os.listdir(os.path.join(R, 'bodies')) if f.startswith('male') and f.endswith('.webp'))
files = sorted(stamped.values()) + ['/' + f for f in fonts + bodies]
ver = hashlib.sha256((rd('index.html') + ''.join(files)).encode()).hexdigest()[:8]
s = rd('sw.js'); s = re.sub(r"const VER = '[^']*'", f"const VER = '{ver}'", s)
s = re.sub(r'const LIST = \[.*?\];', 'const LIST = [' + ', '.join(f"'{f}'" for f in files) + '];', s, flags=re.S)
wr('sw.js', s); print('version', ver, '·', len(files), 'files')
