"""Render Moshi's lesson and game loops. Run from repo root with NumPy and ffmpeg."""
import subprocess
from pathlib import Path
import numpy as np

RATE = 32000
TAU = 2 * np.pi
# Title, tempo, eighth notes/bar, tonic, scale, two eight-bar progressions,
# lead voice, one bar per phrase (digits index chord extensions, dots rest).
scores = [
    ('trail', 108, 8, 60, [0,2,4,5,7,9,11], '15644325' '64152551', 'flute',
     ['.12.3.21','2..10...','012.1.0.','..102...', '1.21..0.','21.0..1.', '0..1.23.', '2...1...']),
    ('pixel', 122, 8, 62, [0,2,3,5,7,8,10], '16471657' '34176157', 'pulse',
     ['0.2..130','..2.1.0.', '103.21..','2..1..0.', '0.123.2.', '.2..1.0.', '3.2.1.2.', '0...2...']),
    ('stars', 92, 6, 64, [0,2,4,5,7,9,11], '14362551' '64513425', 'celesta',
     ['2..13.', '2...1.', '0.1.2.', '1.....', '..021.', '3..21.', '2.10..','1.....']),
    ('lagoon', 102, 8, 55, [0,2,4,5,7,9,10], '17411471' '24174711', 'wood',
     ['.021..32','1..2.0..', '..2.3.21', '0..1..2.', '.23..212','0..21...', '.13.2..1','0...1...']),
    ('wings', 148, 6, 62, [0,2,4,5,7,9,11], '14516545' '62413451', 'horn',
     ['0..1.2','3..2..','1..2.1','2.....','1..0.1','2..13.', '2.10..','1.....']),
    ('clues', 91, 8, 57, [0,2,3,5,7,8,10], '14651475' '36124751', 'pluck',
     ['.0.1..23','2..10...', '1...23.2','1..0....', '..12.3.1','0.1..2..','3..2.10.', '2.......'])
]
game_scores = [
    ('dash', 144, 8, 62, [0,2,4,5,7,9,11], '14651425' '64515645', 'spark',
     ['0.12.321','2..31.2.', '312.301.', '02.1.2..','2.30.132','1.20.3..','210.123.', '2..10...']),
    ('orbit', 136, 8, 57, [0,2,3,5,7,9,10], '14731471' '36417451', 'laser',
     ['03.21.32','..12.10.', '2.013.23','12.1..0.', '31.31.20','1.023.1.', '012.321.', '0..1.2..']),
    ('summit', 132, 8, 60, [0,2,4,5,7,9,11], '15416425' '62513455', 'horn',
     ['0..22.13','2.1.2...', '3..21.02','1..0.1..','2..33.21','2.103...', '1.2.3.21','2...1.2.']),
    ('safari', 128, 8, 59, [0,2,4,5,7,9,10], '11744171' '24174157', 'wood',
     ['.30.2312','0..21.0.', '12.012.3','..32.10.', '2.10.123','.20.123.', '30.21.02','1..2.0..']),
    ('comet', 174, 6, 64, [0,2,3,5,7,8,10], '16731675' '36476175', 'spark',
     ['0123.2','1.20.1','3..212','1.0.12','312.32','2.1..0','0.1123','2..10.']),
    ('bounce', 124, 8, 58, [0,2,4,5,7,9,11], '16254125' '43516125', 'brass',
     ['.2.13..2','10.21.3.', '.21.0.12','3.2.1...', '12.3.1.2','0.2..132','1.230.21','..10.2..'])
]
# Partial frequency, amplitude, decay multiplier. Inharmonic upper partials on mallets.
voices = {
    'spark': [(1,.83,1),(2,.37,1.6),(3,.14,2),(4,.12,4),(6,.08,5)],
    'brass': [(1,.8,1),(1.007,.23,1),(2,.54,1.4),(3,.32,1.8),(4,.2,3)],
    'laser': [(1,.89,1),(3,.29,1.3),(5,.15,1.8),(7,.09,2.2)],
    'flute': [(1,1,1),(2,.17,1),(3,.065,2)],
    'pulse': [(1,.86,1),(2,.28,2),(3,.15,2),(5,.075,4)],
    'celesta': [(1,.9,1),(2,.33,2),(3.998,.24,3),(5.42,.09,6)],
    'wood': [(1,1,1),(3.99,.43,6),(9.2,.11,10)],
    'horn': [(1,.8,1),(2,.45,1.3),(3,.25,2),(4,.1,2)],
    'pluck': [(1,1,1),(2,.46,2),(3,.21,4),(4,.18,8)],
    'pad': [(1,.55,1),(1.004,.34,1),(.997,.32,1),(2,.10,2)],
    'bass': [(1,1,1),(2,.28,1.5),(3,.095,3)]
}

def render(index, score, arcade=False):
    name,bpm,beats,tonic,scale,changes,lead,melody = score
    rng = np.random.default_rng(771+index+100*arcade)
    unit = 30/bpm
    frames = round(32*beats*unit*RATE)
    mix = np.zeros((frames,2),np.float32)
    def pitch(degree):
        return tonic+12*(degree//7)+scale[degree%7]
    def add(at,y,pan):
        # Wrap all release tails onto the first bar, including the delay returns.
        start = round(at*unit*RATE)%frames
        n = min(len(y),frames-start)
        stereo = y[:,None]*np.sqrt([(1-pan)/2,(1+pan)/2])
        mix[start:start+n] += stereo[:n]
        mix[:len(y)-n] += stereo[n:]
    def note(at,key,duration,voice,gain,pan=0):
        sustain = voice in ('pad','horn','flute')
        release = .35 if voice=='pad' else .095 if sustain else .045
        length = unit*duration+release
        t = np.arange(int(length*RATE))/RATE
        phase = TAU*440*2**((key-69)/12)*t
        if voice in ('horn','flute'):
            phase += .17*np.sin(TAU*4.8*t)*np.minimum(1,3*t)
        attack = {'pad':.24,'flute':.052,'horn':.075,'wood':.002}.get(voice,.007)
        env = np.minimum(1,t/attack)*np.clip((length-t)/release,0,1)
        decay = .48 if sustain else 1.8 if voice=='pulse' else 3.4
        wave = sum(amp*np.sin(ratio*phase)*np.exp(-decay*fall*t/length)
                   for ratio,amp,fall in voices[voice])
        add(at,wave*env*gain*rng.uniform(.94,1.04),pan)
    def drum(at,kind,volume):
        t = np.arange(int(.34*RATE))/RATE
        noise = rng.normal(size=len(t))
        if kind=='kick':
            y = np.sin(TAU*(58*t+1.55*(1-np.exp(-46*t))))*np.exp(-16*t)
        elif kind=='snare':
            y = (.48*np.sin(TAU*187*t)+noise*.29)*np.exp(-24*t)
        elif kind=='rim':
            y = (.58*np.sin(TAU*413*t)+.32*np.sin(TAU*622*t)+noise*.16)*np.exp(-43*t)
        else:
            y = np.diff(noise,prepend=0)*.18*np.exp(-39*t)
        add(at,y*volume*np.minimum(1,t*1100),.28 if kind=='hat' else -.05)

    for bar in range(32):
        part,b = divmod(bar,8)
        start = bar*beats
        root = int(changes[(8 if part==2 else 0)+b])-1
        chord = [pitch(root+i) for i in (0,2,4,7,8)]
        if chord[0]>=tonic+8: chord=[p-12 for p in chord]
        bass = pitch(root)-24
        if bass<35:bass+=12
        # Strings swell into the harmony and leave space during the bridge.
        for j,key in enumerate(chord[:3]):
            note(start,key-12 if key>65 else key,beats,'pad',
                 [.115,.065,.15,.09,.19,.102][index],[-.57,.23,.63][j])
        bassline = [[0,4,7],[0,3,4,6],[0,3],[0,3,6],[0,3],[0,3,5]][index]
        if arcade:
            bassline=[[0,1.5,3,4,5.5,7],[0,1,3,4,5,7],[0,2,3,4,6],[0,2.5,4,5.5,7],[0,2,3,5],[0,1.5,3,5,6.5]][index]
        for j,offset in enumerate(bassline):
            if part==2 and j>0:continue
            key = bass+(7 if j==1 else 12 if j else 0)
            if arcade:
                note(start+offset,bass+[0,12,7,0,12,7][j],1.75,'bass',.44 if j==0 else .31)
            else:
                note(start+offset,key,1.55 if index==1 else 2.8,'bass',.42 if j==0 else .25)
        arp = ['.12..021','01232121','0.1.2.','0..21.2.','012.21','0.2..1.2'][index]
        if arcade:
            arp=['.1.2.123','02130213','0.12.123','02.1.320','021321','.1.2.1.3'][index]
        for j,c in enumerate(arp):
            if c=='.' or (part==0 and j%2 and b<2):continue
            key=chord[int(c)]
            note(start+j+.024,key,1.6 if index!=2 else 3.2,
                 ['pluck','pulse','pluck','wood','pluck','wood'][index],.135,(-1)**j*.38)
        # Give the lead short answers and rests instead of continuous narration.
        phrase = melody[(b+2)%8 if part==2 else b]
        if (part!=1 or b%2==0) and not (part==3 and b==7):
            hits = [j for j,c in enumerate(phrase) if c!='.']
            for j,k in enumerate(hits):
                key = chord[int(phrase[k])]
                if key<63:key+=12
                if key>82:key-=12
                space = (hits+[beats])[j+1]-k
                voice = lead if part!=2 else ['wood','celesta','flute','pluck','flute','celesta'][index]
                dur = min(4,space*.87) if voice in ('flute','horn') else (3.5 if voice=='celesta' else 1.75)
                note(start+k+(.09 if k%2 and index in (3,5) else 0),key,dur,voice,.235,.1)
        elif part==1:
            for k,j in [(1,1),(3,2),(beats-1,0)]:
                note(start+k,chord[j]+12,2.7,'celesta',.17,-.25)
        if arcade:
            # Punchier offbeats and a break before each return of the theme.
            kicks=[[0,2,4,6],[0,3,4,6.5],[0,3,4,7],[0,3,5],[0,3],[0,2.5,4,5.5]][index]
            for k in (kicks if part!=2 or b>=6 else [0]):
                drum(start+k,'kick',.54)
            for k in ([3] if beats==6 else [2,6]):
                drum(start+k,'snare',.34)
                drum(start+k+.05,'rim',.12)
            for k in range(beats):
                drum(start+k,'hat',.15 if k%2 else .065)
                if part==3 or (b==7 and k>=beats-2):
                    drum(start+k+.5,'hat',.083)
            if b in (3,7):
                for j in range(3):
                    drum(start+beats-1.5+j*.5,'snare',.09+j*.065)
        elif part!=2 or b>=6:
            for k in [[0,4],[0,2,4,6],[0],[0,5],[0,3],[0,5]][index]:
                drum(start+k,'kick',.33 if index!=2 else .15)
            for k in [[2,6],[2,6],[],[2,4,7],[3],[2,6]][index]:
                drum(start+k,'rim',.13 if index!=3 else .21)
            if index!=2:
                for k in range(1,beats,2):
                    drum(start+k,'hat',.12 if index!=4 else .08)
        if b==7:
            for k,j in enumerate([0,1,2]):
                note(start+beats-1.5+k*.5,chord[j]+12,1.9,'celesta',.135,.3-k*.3)
    for seconds,gain in [(.027,.09),(.053,.07),(.093,.06),(unit*1.5,.115),(unit*3,.065)]:
        mix += gain*np.roll(mix[:,::-1],round(RATE*seconds),axis=0)
    mix = np.tanh(mix*.95)
    mix *= .118/np.sqrt(np.mean(mix*mix))
    assert np.max(abs(mix))<.99
    dest=Path('dist/music')/(name+'.mp3')
    dest.parent.mkdir(exist_ok=True)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(RATE),'-ac','2','-i','pipe:0',
                    '-codec:a','libmp3lame','-b:a','112k','-metadata','artist=Moshi','-metadata','title='+name,str(dest)],
                   input=mix.astype('<f4').tobytes(),check=True)
    print(name,round(frames/RATE,2),'seconds',round(float(np.max(abs(mix))),3),'peak',flush=True)

if __name__=='__main__':
    import sys
    games = '--games' in sys.argv
    for index,score in enumerate(game_scores if games else scores):
        render(index,score,arcade=games)
