"""Build the pitch-preserving listening track, leaving the two study speeds untouched."""
import json, math, subprocess
from pathlib import Path
import numpy as np

root=Path(__file__).resolve().parents[1]/'dist'/'tales'
audio=root/'audio'
rate=24000
tempo=.92
rows=json.loads(subprocess.check_output(['node','-e',
    (root/'friends.js').read_text()+';console.log(JSON.stringify(friendsTale.rows))']))
speech=json.loads((audio/'speech.json').read_text())
def decode(file):
    return np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-i',str(file),
        '-ar',str(rate),'-ac','1','-f','f32le','-']),dtype='<f4')
def ffmpeg(samples,args):
    return subprocess.check_output(['ffmpeg','-y','-loglevel','error','-f','f32le',
        '-ar',str(rate),'-ac','1','-i','-',*args],input=samples.astype('<f4').tobytes())
def rms(x):
    return math.sqrt(np.mean(x*x))

src=decode(audio/'speech.mp3')
track=[]
times={}
offset=0
for i,(_,role,*_) in enumerate(rows):
    name='line'+str(i)
    start,length,words=speech[name]
    original=src[round(start*rate):round((start+length)*rate)]
    duration=round(len(original)/tempo)
    data=ffmpeg(np.pad(original,(0,4800)),['-af',f'atempo={tempo}','-f','f32le','-'])
    line=np.frombuffer(data,dtype='<f4')[:duration].copy()
    assert len(line)==duration
    # Restore the original RMS after time-stretching, then boost only Clara.
    gain=10**(3/20) if role in ('narrator','weave') else 1
    line*=gain*rms(original)/rms(line)
    assert np.max(abs(line))<.97
    times[name]=[round(offset/rate,5),round(duration/rate,5),[round(m/tempo,4) for m in words]]
    pause=np.zeros(round(.44*rate),dtype='<f4')
    track.extend([line,pause])
    offset+=len(line)+len(pause)
# Compensate for the encoder's small measured attenuation without stacking lossy passes.
mix=np.concatenate(track)
def encode(samples):
    ffmpeg(samples,['-b:a','96k',str(audio/'story.mp3')])
    return decode(audio/'story.mp3')
check=encode(mix)
correction=rms(mix)/rms(check)
assert .9<correction<1.12 and np.max(abs(mix))*correction<1
if abs(correction-1)>.005:
    check=encode(mix*correction)
assert abs(len(check)-offset)<100
assert np.max(abs(check))<1
for k,(s,d,marks) in times.items():
    assert marks[-1]<d and d>0
    clip=check[round(s*rate):round((s+d)*rate)]
    assert abs(20*math.log10(rms(clip)/rms(track[2*int(k[4:])])))<.15
(audio/'story.json').write_text(json.dumps(times,separators=(',',':'))+'\n')
print(len(times),'lines,',round(offset/rate,1),'seconds, peak',round(float(max(abs(check))),3))
