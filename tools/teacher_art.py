"""Split Moshi's original SVG artwork into moving parts for the classroom."""
from pathlib import Path
from xml.etree import ElementTree as ET
import json

base = Path(__file__).resolve().parents[1] / 'dist'
def art(name):
    root = ET.parse(base / 'assets' / (name + '.svg')).getroot()
    for node in root.iter():
        node.tag = node.tag.split('}')[-1]
    return root

def pack(nodes):
    return ''.join(ET.tostring(n, encoding='unicode') for n in nodes)

def layer(nodes, name):
    group = ET.Element('g', id='chalk-' + name)
    group.extend(nodes)
    return group

cat, pair, lion, mouse = map(art, ['moshi', 'lesson-giraffe', 'lion', 'mouse'])
for eye in (cat[7], cat[11][0]):
    eye[:] = [layer(eye[:], 'eye' + ('L' if eye is cat[7] else 'R'))]
cat[12:14] = [layer(cat[12:14], 'mouth')]
colors = [n for n in cat[0] if n.get('id') in ('fur', 'gold', 'white')]
colors.extend(n for n in lion[0] if n.get('id') == 'mane')
parts = dict(colors=pack(colors), head=pack(cat[1:]), giraffe=pack(pair[4][0]),
             bee=pack(pair[4][1]), lion=pack(lion[7]), mouse=pack(mouse[7]))
for pupil in ('Lina', 'Karim', 'Yousif', 'Nadia'):
    portrait = art('lesson-' + pupil)
    if pupil == 'Lina':
        colors.extend(n for n in portrait[0] if n.get('id') in ('red','blue','teal','navy','skin'))
        parts['colors'] = pack(colors)
    parts[pupil] = pack(portrait[4])
out = '// Generated from the lesson illustrations by tools/teacher_art.py\n'
out += 'const teacherArt=' + json.dumps(parts, indent=2) + ';\n'
(base / 'explain' / 'characters.js').write_text(out)
