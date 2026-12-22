"""Render a synchronized woodland score for Moshi Cinema. Requires NumPy and FFmpeg."""
import json, subprocess, sys
from pathlib import Path
import numpy as np

rate=32000
tau=2*np.pi
rng=np.random.default_rng(122)
school='--school' in sys.argv
jungle='--jungle' in sys.argv
trip='--trip' in sys.argv
scenes=json.loads(Path('dist/cinema/school-scenes.js' if school else 'dist/cinema/scenes.js').read_text().split('=',1)[1].strip().rstrip(';'))
if jungle:
 scenes=json.loads(Path('dist/revision-audio.js').read_text().split('const trekScenes=',1)[1].strip().rstrip(';'))
if trip:
 scenes=json.loads(Path('dist/trip-audio.js').read_text().split('const ramiScenes=',1)[1].strip().rstrip(';'))
# Root, third, fifth, colour note. Theme returns in the last movement.
D=(50,54,57,64)
G=(43,47,50,57)
A=(45,49,52,59)
B=(47,50,54,61)
E=(40,43,47,54)
score=[[D,G,A,D],[G,D,B,A,G,D,A,D],[B,E,B,E,(42,45,49,52),B,G,A],[E,B,G,A,D,G,A,D]]
if school:
 score=[[G,D,G,A,B,G,A,D],[D,G,B,A,G,A,B,D,G,D]]
if jungle:
 score=[[D,A,B,G,D,A],[G,A,D,B,G,A,D]]
if trip:
 score=[[D,G,D,A,B,G,A,D],[G,A,D,G,B,G,A,D],[B,E,B,G,E,B,A,B,G,D,A,D],[D,G,A,D,B,G,D,A,G,A,D]]
for n,scene in enumerate(scenes):
 length=scene['ms']/1000
 mix=np.zeros((round(rate*length),2))
 def add(at,w,pan=0):
  start=round(at*rate)
  y=mix[start:start+len(w)]
  y+=w[:len(y),None]*np.sqrt([1-pan,1+pan])
 def note(at,key,vol,dur,soft=False,pan=0):
  t=np.arange(round(dur*rate))/rate
  a=t*tau*440*2**((key-69)/12)
  if soft:
   w=(np.sin(a)+.55*np.sin(1.003*a)+.16*np.sin(2*a))*np.sin(np.pi*t/dur)**1.7
  else:
   w=(np.sin(a)+.28*np.sin(2*a)+.13*np.sin(3.996*a)*np.exp(-t*7))*(1-np.exp(-t*105))*np.exp(-5*t/dur)
  add(at,w*vol,pan)
 def bird(at,f,pan):
  t=np.arange(round(.21*rate))/rate
  add(at,.03*np.sin(tau*f*(t+1.5*t*t-6*t*t*t))*np.sin(np.pi*t/.21)**2,pan)
 bar=length/len(score[n])
 for j,chord in enumerate(score[n]):
  time=j*bar
  for k,p in enumerate(chord):
   note(time,p,.036,bar*1.36,True,(k-2)*.27)
  seq=[0,2,1,3] if n!=2 else [0,0,2,1]
  for k,v in enumerate(seq):
   note(time+bar*k/4,chord[v]+(0 if n==2 else 12),.057-.006*k,1.5,False,(-1)**k*.27)
  if n!=2 and j%2==0:
   for k,v in enumerate([2,3,1]):
    note(time+k*.29,chord[v]+19,.039,1.2,False,.45)
 if n in (0,1,3):
  for j in range(3):bird(.04+.22*j,1480+240*(j%2),-.65)
  bird(length-1.24,1860,.6)
 if school:
  for j,line in enumerate(scene['lines']):
   for k,key in enumerate([74,78,81] if j%2==0 else [79,83,86]):
    note(line['times'][-1]/1000+.1+k*.135,key,.077,.85)
 if jungle:
  # Hollow wood taps for the die and climbing, descending whistle on the tail.
  for j in range(len(score[n])*2):
   note(j*bar/2+.17,65+j%2*7,.018,.28,False,-.45)
  if n==0:
   for k,ms in enumerate(scene['lines'][4]['times'][::2]):note(ms/1000,69+k*2,.08,.5)
  else:
   for k,key in enumerate([62,66,69,74]):note(3.52+.35*k,key,.081,.59)
   t=np.arange(round(1.24*rate))/rate
   add(6.83,.035*np.sin(tau*(920*t-231*t**2))*np.sin(np.pi*t/1.24)**2,.43)
   for k,key in enumerate([74,78,81,86]):note(12.32+.17*k,key,.075,1)
 if trip:
  # Bell on the timetable, rising chimes on the reveal, a gentle balloon pop.
  if n==1:
   for k,key in enumerate([69,73,76]):note(scene['lines'][5]['start']/1000+k*.22,key,.084,1)
  if n==2:
   for k,key in enumerate([62,66,69,74,81,86]):note(scene['lines'][9]['start']/1000+k*.17,key,.066,1)
  if n==3:
   t=np.arange(round(.19*rate))/rate
   add(scene['lines'][1]['start']/1000,.13*np.exp(-32*t)*np.sin(tau*(512*t-1160*t*t)))
   for k,key in enumerate([67,71,74,79,83]):note(length-1.53+k*.134,key,.097,1.1)
 if n==2 and not trip:
  # Falling rope, soft impact and low growl.
  t=np.arange(rate)/rate
  add(4.22,.12*np.sin(tau*(420*t-186*t**2))*np.sin(t*np.pi)**3)
  add(5.1,.32*np.sin(tau*(106*t-36*t**2))*np.exp(-9*t))
  env=np.sin(np.pi*t)**2
  phase=tau*(83*t+13*t**2)+.6*np.sin(34*t)
  add(7.44,.043*env*sum(np.sin(k*phase) for k in range(1,8)))
 if n==3 and not trip:
  for at in [4.4,4.65,5.1,5.32,5.55,6.25,6.52]:
   note(at,78,.074,.10)
  for k,key in enumerate([62,66,69,74,78,81,86]):note(7.75+.103*k,key,.11,1.8)
  for k,key in enumerate([62,69,74,78]):note(length-1.53+k*.125,key,.086,1.21)
 for delay,gain in [(.032,.12),(.078,.10),(.212,.17),(.328,.09)]:
  m=int(rate*delay)
  mix[m:]+=mix[:-m,::-1]*gain
 t=np.arange(len(mix))/rate
 mix*=np.minimum(1,(length-t)/.55)[:,None]
 mix*=.047/np.sqrt(np.mean(mix**2))
 assert np.max(abs(mix))<.97
 subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(rate),'-ac','2','-i','pipe:0','-b:a','112k',('dist/cinema/journey' if trip else 'dist/cinema/canopy' if jungle else 'dist/cinema/bell' if school else 'dist/cinema/forest')+str(n+1)+'.mp3'],input=mix.astype('float32').tobytes(),check=True)
