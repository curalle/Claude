"""Builds the two apps from this folder (the shared source):
  ../jom-belajar-tahun-1-6/   year-picker version, no names (copies of the engine + lessons)
  ../jom-belajar-satu-fail.html            named app as one file
  ../jom-belajar-tahun-1-6-satu-fail.html  year-picker app as one file
  ../jom-belajar-android/app/src/main/assets/index.html  same file, for the Android app
Run: python3 build.py"""
import os, re, shutil
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
import glob
SHARED = ['index.html', 'app.js', 'anim.js', 'gen.js', 'games.js'] + [f'data-t{y}.js' for y in range(1, 7)] + sorted(os.path.basename(f) for f in glob.glob(os.path.join(HERE, 'plus-*.js')))
GENERIC_CONFIG = """/* Year-picker version: learners are school years, not named children. */
window.JBCFG = {
  named: false,
  storageKey: 'jomBelajar16.v1',
  learners: [
    { id: 't1', name: 'Tahun 1', short: 'Tahun 1', year: 1, col: '#f76707', av: 'sun', cur: 'KP2027' },
    { id: 't2', name: 'Tahun 2', short: 'Tahun 2', year: 2, col: '#0c8599', av: 'leaf', cur: 'KSSR Semakan' },
    { id: 't3', name: 'Tahun 3', short: 'Tahun 3', year: 3, col: '#2f9e44', av: 'star', cur: 'KSSR Semakan' },
    { id: 't4', name: 'Tahun 4', short: 'Tahun 4', year: 4, col: '#d6336c', av: 'flower', cur: 'KSSR Semakan' },
    { id: 't5', name: 'Tahun 5', short: 'Tahun 5', year: 5, col: '#1c7ed6', av: 'moon', cur: 'KSSR Semakan' },
    { id: 't6', name: 'Tahun 6', short: 'Tahun 6', year: 6, col: '#6741d9', av: 'rocket', cur: 'KSSR Semakan' }
  ]
};
"""
def single(folder, out):
    html = open(os.path.join(folder, 'index.html'), encoding='utf-8').read()
    html = re.sub(r'<script src="([^"]+)"></script>', lambda m: '<script>\n' + open(os.path.join(folder, m.group(1)), encoding='utf-8').read() + '\n</script>', html)
    html = '<!doctype html>\n<html lang="ms">\n<head>\n' + html.replace('<div id="app">', '</head>\n<body>\n<div id="app">', 1) + '\n</body>\n</html>\n'
    open(out, 'w', encoding='utf-8').write(html)
gen = os.path.join(ROOT, 'jom-belajar-tahun-1-6'); os.makedirs(gen, exist_ok=True)
for f in SHARED: shutil.copy(os.path.join(HERE, f), gen)
ix = os.path.join(gen, 'index.html')
html = open(ix, encoding='utf-8').read().replace('<title>Jom Belajar</title>', '<title>Jom Belajar Tahun 1–6</title>')
open(ix, 'w', encoding='utf-8').write(html)
open(os.path.join(gen, 'config.js'), 'w', encoding='utf-8').write(GENERIC_CONFIG)
shutil.copy(os.path.join(HERE, 'README.md'), os.path.join(gen, 'README.md'))
single(HERE, os.path.join(ROOT, 'jom-belajar-satu-fail.html'))
single(gen, os.path.join(ROOT, 'jom-belajar-tahun-1-6-satu-fail.html'))
android_assets = os.path.join(ROOT, 'jom-belajar-android', 'app', 'src', 'main', 'assets')
if os.path.isdir(android_assets):   # the Android app ships the Tahun 1-6 single file
    shutil.copy(os.path.join(ROOT, 'jom-belajar-tahun-1-6-satu-fail.html'), os.path.join(android_assets, 'index.html'))
print('built', gen)
