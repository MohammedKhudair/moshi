"""Build the story tracks or pass --school for the studio. Run from repo root with a
model directory argument (Kokoro 82M ONNX, vocab, voice bins, English wav2vec2
CTC align.onnx), piper-tts, numpy, onnxruntime, and ffmpeg. No runtime API."""
from pathlib import Path
import json, re, sys, subprocess
import numpy as np
import onnxruntime as ort
from piper_tts.phonemize_espeak import EspeakPhonemizer
root=Path(sys.argv[1])
out=Path('dist/cinema')
parts=[
 ('اللقاء',[
 ('story','Once, there was a big lion.','كان يا ما كان، كان هناك أسد كبير.'),
 ('story',"One day, a small mouse ran over the lion’s head.",'ذات يوم، ركض فأر صغير فوق رأس الأسد.')]),
 ('وعد صغير',[
 ('story','The lion caught the mouse.','أمسك الأسد بالفأر.'),
 ('lion','“You’re smaller than me, and I’m going to eat you!”','«أنت أصغر منّي، وسآكلك!»'),
 ('story','The mouse said,','قال الفأر'),
 ('mouse','“Let me go!”','«اتركني أذهب!»'),

 ('mouse','“I may help you one day.”','«قد أساعدك يومًا ما».'),
 ('story','The lion laughed. He was happy, so he let the mouse go.','ضحك الأسد. كان سعيدًا فترك الفأر يذهب.')]),
 ('في الشبكة',[
 ('story','Later that day, the lion went for a walk.','في وقت لاحق من ذلك اليوم، ذهب الأسد في نزهة.'),
 ('story','He was caught in a net!','فَعَلِق في شبكة!'),
 ('story','The lion roared.','زأر الأسد.'),
 ('story','The mouse heard the lion and ran to help him.','سمع الفأر زئير الأسد وركض لمساعدته.'),
 ('lion','“How can you help me?”','«كيف يمكنك مساعدتي؟»')]),
 ('الصديق الشجاع',[
 ('story','The mouse said,','قال الفأر'),
 ('mouse','“I will show you!”','«سأريك!»'),

 ('story','He started chewing the net.','بدأ يقضم الشبكة.'),
 ('story','At last, the lion was free!','وأخيرًا، تحرّر الأسد!'),
 ('lion','“Thank you!”','«شكرًا لك!»'),
 ('story','said the lion.','قال الأسد.'),
 ('lion','“You’re smaller than me, but you’re a good friend.”','«أنت أصغر منّي، لكنّك صديق جيّد».')])]
school='--school' in sys.argv
if school:
 parts=[
  ('اكتشف المدرسة',[
   ('story','Welcome to our school!','أهلًا بك في مدرستنا!'),
   ('story','We walk to class.','نمشي إلى الصفّ.'),
   ('story','We help our friends.','نساعد أصدقاءنا.'),
   ('story','Make a poster about rules in your school.','اصنع ملصقًا عن قواعد مدرستك.')]),
  ('تعلّم القواعد',[
   ('story','Do not drop litter.','لا ترمِ النفايات.'),
   ('story','Do not be late.','لا تتأخّر.'),
   ('story','Do wear your uniform.','ارتدِ زيّك المدرسي.'),
   ('story','Do help pupils.','ساعد التلاميذ.'),
   ('story','Do not push.','لا تدفع الآخرين.')])]
opt=ort.SessionOptions()
opt.intra_op_num_threads=2
def model(file):
 return ort.InferenceSession(str(root/file),opt,providers=['CPUExecutionProvider'])
tts=model('koko.onnx')
aligner=model('align.onnx')
phon=EspeakPhonemizer()
v=json.loads((root/'koko.json').read_text())['vocab']
def voice(name):
 return np.fromfile(root/(name+'.bin'),dtype='float32').reshape(-1,256)
styles={'story':voice('af_sarah')*.70+voice('heart')*.30,'lion':voice('am_michael'),'mouse':voice('af_bella')*.54+voice('heart')*.46}
def synth(role,text):
 t=text.replace('’',"'").replace('“','').replace('”','')
 a=' '.join(''.join(s) for s in phon.phonemize('en-us',t))
 for b,c in [('ʲ',''),('oʊ','O'),('aɪ','I'),('aʊ','W'),('eɪ','A'),('ɔɪ','Y'),('tʃ','ʧ'),('dʒ','ʤ'),('ɚ','əɹ'),('ɜːɹ','ɜɹ'),('ɜː','ɜɹ'),('ɐ','ə'),('ɾ','T'),('ʔ','t'),('ː',''),('ɪə','iə')]:
  a=a.replace(b,c)
 ids=[v[c] for c in re.sub(r'(\S)\u0329',r'ᵊ\1',a) if c in v]
 if school and text in ('We walk to class.','Make a poster about rules in your school.','Do help pupils.'):
  role='clear'
  styles[role]=voice('heart')
 audio=tts.run(None,{'input_ids':np.array([[0,*ids,0]],np.int64),'style':(voice('af_bella') if 'one day.' in text else styles[role])[[len(ids)]],'speed':np.array([.78 if 'one day.' in text else .87 if role=='mouse' else .80],np.float32)})[0].flatten()
 active=np.where(abs(audio)>.006)[0]
 audio=audio[max(0,active[0]-2400):active[-1]+4200]
 return np.tanh(audio*.10/np.sqrt(np.mean(audio**2)))*.92
def align(x,text):
 import itertools
 vocab="____|ETAONIHSRDLUMWCFGYPBVK'XJQZ"
 labels=[re.sub("[^A-Z']","",w.upper().replace("’","'")) for w in text.split()]
 x=np.interp(np.arange(0,len(x),1.5),np.arange(len(x)),x).astype('float32')
 x=((x-x.mean())/(x.std()+1e-7))[None]
 y=aligner.run(None,{i.name:x if i.name=='input_values' else np.ones_like(x,dtype=np.int64) for i in aligner.get_inputs()})[0][0]
 chars='|'.join(filter(bool,labels))
 z=np.zeros(len(chars)*2+1,dtype=int)
 z[1::2]=[vocab.index(c) for c in chars]
 skip=(z==0)|(z==np.roll(z,2))
 skip[:2]=True
 p=np.full(len(z),-1e9)
 p[0]=0
 moves=[]
 for f in y:
  a=np.stack([p,np.roll(p,1),np.roll(p,2)])
  a[1,0]=-1e9
  a[2,skip]=-1e9
  moves.append(a.argmax(axis=0))
  p=a.max(axis=0)+f[z]
 j=len(z)-1-int(p[-2]>p[-1])
 assert p[j]>-1e8,text
 path=[]
 for m in moves[::-1]:
  path.append(j)
  j-=m[j]
 path=np.array(path[::-1])
 starts=[]
 k=1
 for i,w in enumerate(labels):
  if not w: continue
  starts.append([i,int(np.where(path==k)[0][0])*20,int(np.where(path==k+2*len(w)-2)[0][-1]+1)*20])
  k+=2*(len(w)+1)
 result=[-1]*len(labels)*2
 for n,(i,b,e) in enumerate(starts):
  left=starts[n-1][2] if n else -500
  right=starts[n+1][1] if n+1<len(starts) else e+500
  result[2*i:2*i+2]=[max(0,b-80 if b-left>350 else (b+left)//2),e+130 if right-e>350 else (right+e)//2]
 print(text, '=>',' '.join(''.join(vocab[c] for c,_ in itertools.groupby(y.argmax(axis=1)) if c).split('|')))
 return result
scenes=[]
for i,(name,lines) in enumerate(parts):
 track=np.zeros(14400,dtype=np.float32)
 cues=[]
 for role,text,ar in lines:
  x=synth(role,text)
  ms=round(len(track)/24)
  times=[ms+t for t in align(x,text)]
  cues.append(dict(role=role,en=text,ar=ar,start=ms,times=times))
  track=np.concatenate([track,x,np.zeros(39000 if school else 14000 if len(text)>15 else 8000,np.float32)])
 track=np.pad(track,(0,19500))
 scenes.append(dict(title=name,lines=cues,ms=round(len(track)/24)))
 subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar','24000','-ac','1','-i','pipe:0','-b:a','96k',str(out/(('school' if school else 'act')+str(i+1)+'.mp3'))],input=track.astype('float32').tobytes(),check=True)
(out/('school-scenes.js' if school else 'scenes.js')).write_text(('const schoolScenes = ' if school else 'const lionScenes = ')+ json.dumps(scenes,ensure_ascii=False,indent=2)+';\n')
# Standalone pronunciation for tap-to-learn. Reuse the dictionary when possible.
speech=json.loads(Path('dist/speech.js').read_text().splitlines()[0].split('=',1)[1].strip().rstrip(';'))
for word in sorted(set(re.findall('[a-z’]+',' '.join(t.lower() for _,lines in parts for _,t,_ in lines)))):
 if word in speech or (school and (out/(word+".mp3")).exists()): continue
 # A carrier phrase prevents unstable short utterances. Cut at the aligned onset.
 text='Listen carefully. '+('I' if word=='i' else word)+'.'
 x=synth('story',text)
 times=align(x,text)
 x=x[max(times[-3],times[-2]-35)*24:]
 subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar','24000','-ac','1','-i','pipe:0','-af','adelay=80,apad=pad_dur=0.18','-b:a','80k',str(out/(word.replace('’','')+'.mp3'))],input=x.astype('float32').tobytes(),check=True)
