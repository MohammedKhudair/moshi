"""Reuse the course portraits, separating the mouth, eyes and limbs for animation."""
from pathlib import Path
import xml.etree.ElementTree as E
out=Path(__file__).resolve().parents[1]/'dist'
def svg(n):
 s=E.parse(out/'assets'/('lesson-'+n+'.svg')).getroot()
 for e in s.iter(): e.tag=e.tag.split('}')[-1]
 return s
def pack(nodes):return ''.join(E.tostring(el,encoding='unicode') for el in nodes)
def part(c,body):return '<g class="'+c+'">'+body+'</g>'
def leg(dx):
 return f'<g transform="translate({dx} 102)">'+part('leg','<rect x="-13" y="-6" width="26" height="74" rx="11" fill="#33366a"/><rect x="-18" y="50" width="40" height="23" rx="10" fill="#ff6972" stroke="#39345e" stroke-width="3"/><path d="M-16 68H19" stroke="white" stroke-width="5"/>')+'</g>'
def arm(dx):
 return f'<g transform="translate({dx} 63)">'+part('arm','<rect x="-9" width="18" height="54" rx="9" fill="#ffb883" stroke="#9f5137" stroke-width="3"/><rect x="-13" y="-6" width="26" height="32" rx="9" fill="#6383df" stroke="#37396a" stroke-width="3"/><circle cy="52" r="11" fill="#ffc185" stroke="#9f5137" stroke-width="3"/>')+'</g>'
s='<defs>'+pack([e for e in svg('Lina')[0] if e.get('id') in ('skin','red','teal','blue','navy')])
for name,base in [('Karim',0),('Yousif',0),('Lina',3),('Nadia',1)]:
 r=svg(name)[4]; key=name.lower()
 s+=f'<g id="ms-person-{key}" stroke-linecap="round" stroke-linejoin="round">'+leg(-20)+leg(20)+pack(r[base:base+2])+arm(-44)+arm(44)
 s+=part('head',pack(r[:base])+pack(r[base+2:base+7])+part('blink',pack(r[base+7:base+11]))+part('lip',pack(r[base+11:base+13]))+pack(r[base+13:]))
 s+='</g>'
(out/'tales'/'children.svg').write_text(s+'</defs>')
