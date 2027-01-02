// Each motif has pitches in Hz, spacing, decay, waveform and starting pitch ratio.
const motifs={
 tap:[[680],0,.07,'sine',1.4],
 unit:[[392,587,784,988],.067,.24,'sine',.92],
 lessons:[[523,659,784],.095,.26,'triangle',1],
 games:[[330,660,494,988],.064,.13,'triangle',.62],
 words:[[880,659,1047],.092,.24,'sine',1.015],
 tests:[[294,440,587,880],.085,.16,'triangle',.97],
 challenge:[[294,294,440,587,740,880,1175],.089,.23,'triangle',.91],
 lesson:[[440,659,880],.068,.19,'sine',.82],
 awards:[[523,784,1047,1319],.086,.32,'sine',1],
 home:[[784,587,392],.067,.18,'sine',1],
 next:[[494,740],.046,.11,'triangle',.9],
 back:[[660,440],.05,.12,'triangle',1],
 pick:[[620],0,.115,'sine',.57],
 undo:[[380],0,.12,'sine',1.7],
 tick:[[920],0,.055,'triangle',1.3],
 correct:[[523,659,784,1047],.065,.2,'sine',.98],
 retry:[[415,330],.09,.17,'sine',1.08],
 spin:[[350,440,523,659,784,880,1047,1175],.055,.095,'triangle',.7],
 reveal:[[784,1047],.08,.24,'sine',.96],
 theme:[[740,988,1480],.07,.21,'sine',1]
};
let effectsEnabled=true,effectBus;
try{effectsEnabled=localStorage.getItem('moshi-effects')!=='off'}catch{}
function fadeEffects(){
 if(!effectBus)return;
 effectBus.gain.setTargetAtTime(0,toneCtx.currentTime,.009);
 effectBus=null;
}
function effect(name){
 if(!profile.on||!effectsEnabled)return;
 try{
  toneCtx??=new (window.AudioContext||window.webkitAudioContext)();
  const ctx=toneCtx;
  if(ctx.state!=='running')ctx.resume().catch(()=>{});
  fadeEffects();
  const [notes,gap,length,wave,ratio]=motifs[name]||motifs.tap;
  const bus=effectBus=ctx.createGain();
  bus.gain.value=.09 * 10**(2/20);
  bus.connect(ctx.destination);
  const start=ctx.currentTime+.004;
  function note(hz,time,duration,level,type,bend){
   const voice=ctx.createOscillator(),env=ctx.createGain();
   voice.type=type;
   voice.frequency.setValueAtTime(hz*bend,time);
   voice.frequency.exponentialRampToValueAtTime(hz,time+duration*.26);
   env.gain.setValueAtTime(0,time);
   env.gain.linearRampToValueAtTime(level,time+.007);
   env.gain.exponentialRampToValueAtTime(.0001,time+duration);
   voice.connect(env);env.connect(bus);
   voice.start(time);voice.stop(time+duration+.01);
  }
  notes.forEach((hz,i)=>{
   const time=start+i*gap;
   note(hz,time,length,1,wave,ratio);
   if(notes.length>1)note(hz*2.003,time+.012,length*.76,.17,'sine',1);
   if(name==='challenge')note(147,time,.105,.78,'sine',1.95);
   if(name==='words'||name==='awards')note(hz,time+.115,length,.19,'sine',1);
  });
 }catch{/* Navigation also works without Web Audio. */}
}
function updateEffects(){
 const btn=$('effectsBtn');
 btn.setAttribute('aria-pressed',String(effectsEnabled));
 btn.innerHTML=icon(effectsEnabled?'sound':'mute',21)+'مؤثرات الأزرار';
}
$('effectsBtn').onclick=()=>{
 effectsEnabled=!effectsEnabled;
 try{localStorage.setItem('moshi-effects',effectsEnabled?'on':'off')}catch{}
 updateEffects();
 if(effectsEnabled)effect('next');else fadeEffects();
};
updateEffects();
function cueFor(el){
 if(el.closest('#sentence,.transport,#moshiClass'))return null;
 if(el.id==='themeBtn')return 'theme';
 if(el.id==='effectsBtn')return null;
 const href=el.getAttribute('href');
 if(href){
  const [page,id,tab]=href.slice(1).split('/');
  if(page==='learn')return 'reveal';
  if(page==='unit')return el.classList.contains('unitCard')?'unit':tab;
  if(page==='tests'&&Number(id))return 'challenge';
  return page;
 }
 const cmd=(el.dataset.do||'').split('/')[0];
 // These controls already play speech, game feedback or their own sound.
 if(['answer','spin','timeCheck','numPick','picture','music','lexAnswer','lexVerify'].includes(cmd))return null;
 if(['read','slow','hear','hearSlow','lexHear','lexSlow','lexReplay','lexStart','sayTime','soundTime','number','hearItem','rule'].includes(cmd)){
  fadeEffects();return null;
 }
 if(cmd==='next'&&learn&&step===current().learn.length-1)return 'tests';
 return ({activityHelp:'reveal',lexHeart:'reveal',lexLesson:'lesson',lexFilter:'pick',lexLetter:'pick',lexHelp:'reveal',lexUndo:'undo',lexNext:'next',retryTest:'challenge',prev:'back',skip:'back',pick:'pick',undo:'undo',pair:'pick',
  flip:'pick',change:'tick',showClue:'reveal',makePoster:'awards',another:'next',restart:'games',next:'next'})[cmd]||'tap';
}
document.addEventListener('click',event=>{
 const el=event.target.closest('button,a[href],input[type="search"]');
 if(!el||el.disabled||el.getAttribute('aria-disabled')==='true')return;
 const cue=cueFor(el);
 if(cue)effect(cue);
},true);
document.addEventListener('change',event=>{if(event.target.id==='unitSelect')effect('unit')},true);
addEventListener('pagehide',fadeEffects);

// A short, quiet mouse cue on a separate gain node, never cutting off a click.
let lastHover=-Infinity;
document.addEventListener('pointerover',event=>{
 if(event.pointerType!=='mouse'||event.buttons||!effectsEnabled||!profile.on||reading||document.hidden)return;
 const item=event.target.closest('a[href],button,select');
 if(!item||item.closest('.movie')||item.disabled||item.getAttribute('aria-disabled')==='true'||(event.relatedTarget&&item.contains(event.relatedTarget)))return;
 if(!toneCtx&&!navigator.userActivation?.hasBeenActive)return;
 try{
  toneCtx??=new (window.AudioContext||window.webkitAudioContext)();
  const ctx=toneCtx,t=ctx.currentTime;
  if(ctx.state!=='running'||t-lastHover<.12)return;
  lastHover=t;
  const note=ctx.createOscillator(),volume=ctx.createGain();
  const pitch=item.matches('.tabs a,.lessonCard,.lexLesson')?740:590;
  note.frequency.setValueAtTime(pitch,t);
  note.frequency.exponentialRampToValueAtTime(pitch*1.17,t+.055);
  volume.gain.setValueAtTime(0,t);
  volume.gain.linearRampToValueAtTime(.018,t+.009);
  volume.gain.exponentialRampToValueAtTime(.0001,t+.085);
  note.connect(volume);volume.connect(ctx.destination);
  note.start(t);note.stop(t+.09);
 }catch{/* The browser may require a user gesture before allowing sound. */}
});
