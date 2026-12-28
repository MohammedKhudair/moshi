// Sentence practice and the illustrated reader share the lesson's actors, voices and audio context.
function createSentenceJourney({mount,markup,css,land,defs,dark,ctx,load,duck,signal,exercises,setBook,inviteNext,progressFor}){
// Keep effects independent of word highlighting and the voice queue.
const landingSounds=new Set();
let impactBuffer;
function prepareImpacts(){
 if(!impactBuffer)impactBuffer=fetch('tales/audio/impacts.wav',{signal}).then(r=>r.arrayBuffer()).then(bytes=>ctx.decodeAudioData(bytes)).catch(()=>null);
}
function silenceImpacts(){
 for(const sound of landingSounds){sound.onended=null;sound.stop();sound.disconnect()}
 landingSounds.clear();
}
const touchBadge='<svg viewBox="0 0 28 28" aria-hidden="true"><g stroke-width="2"><path d="M6 11a6 6 0 1 1 11-4M11 1v1M3 4l1.5 1M20 3l-1.5 1"/><path fill="#fff" d="M10 16V8a2 2 0 0 1 4 0v5a2 2 0 0 1 3.7-.7 2.2 2.2 0 0 1 3.6 1.4c1.8-.3 3 .9 2.8 2.9l-.6 4.6c-.5 3-2.2 4.4-4.7 4.4h-5a6 6 0 0 1-4.6-2.2L4.6 18c-1.4-2.1 1-4 2.8-2.6l2.6 2.2Z"/></g></svg>';
function revealChoices(id){
 const people=page===1,reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const tiles=all(people?'.people button':page===0?'.bows button':'#quiz .choice');
 const middle=Math.floor(tiles.length/2);
 const order=[middle,...tiles.map((_,i)=>i).filter(i=>i!==middle).reverse()];
 const fall=people?0:410,step=people?150:235;
 const start=people?55:25;
 const delay=i=>start+step*i;
 const impact=i=>delay(i)+(reduced?0:fall);
 const rects=tiles.map(el=>el.getBoundingClientRect());
 order.forEach((index,i)=>{
  const el=tiles[index],rect=rects[index];
  el.style.setProperty('--from',-(rect.bottom+18)+'px');
  el.style.setProperty('--tilt',(index-middle)*8+'deg');
  el.style.setProperty('--delay',delay(i)+'ms');
  el.style.setProperty('--impact',impact(i)+'ms');
  el.style.setProperty('--flight',fall+'ms');
  el.classList.add('invite',people?'beacon':'drop');
 });
 // A short sound for each contact. Drop tails finish before Moshi begins.
 const sceneId=Math.min(page,2),stamp=performance.now();
 if(impactBuffer)impactBuffer.then(buf=>{
  if(!buf||id!==turn||document.hidden||ctx.state!=='running')return;
  const origin=ctx.currentTime-(performance.now()-stamp)/1000;
  order.forEach((_,i)=>{
   const at=origin+impact(i)/1000;
   if(at<ctx.currentTime-.08)return;
   const sound=ctx.createBufferSource();
   sound.buffer=buf;
   sound.playbackRate.value=(people ? .87 : sceneId===2 ? .88 : 1)*(.94+i*.115);
   const volume=ctx.createGain();
   volume.gain.value=people ? .8 : 1;
   sound.connect(volume).connect(ctx.destination);
   landingSounds.add(sound);
   sound.onended=()=>{landingSounds.delete(sound);sound.disconnect();volume.disconnect()};
   sound.start(Math.max(ctx.currentTime,at),sceneId*.4,.34);
  });
 });
 return wait(impact(tiles.length-1)+330,id);
}

const container=mount.attachShadow({mode:'open'});
container.innerHTML='<style>'+css+'</style><div class="journey" dir="rtl">'+markup+'</div>';
const scope=container.querySelector('.journey');
const $=s=>scope.querySelector(s),all=s=>[...scope.querySelectorAll(s)];
scope.classList.toggle('night',dark);
scope.prepend(defs);
$('.scene').append(land);
all('button svg:not([viewBox])').forEach(s=>s.setAttribute('viewBox','0 0 24 24'));
const library=friendsTale.rows.map(([scene,speaker,en,ar],i)=>{
 const keys=en.split(' ').map(friendsTale.key);
 return {scene,speaker,en,ar,i,keys,gloss:keys.map(k=>friendsTale.wordMeaning(k,scene))};
});
const rows=[28,6,15,24,11,12,26,18].map(i=>library[i]);
const route=[0,1,4,2,5,6,7,3];
const stages=[[0,1,4],[2,5,6],[7,3]];
let bookOpen=false;
let visible=true;
let memory={};
try{memory=JSON.parse(localStorage.getItem('moshi.practice.sentences.1.1')||'{}')||{}}catch{}
memory.words??={};memory.reads??={};
function saveMemory(){
 Object.assign(memory,{done:[...done],page,scores});
 try{localStorage.setItem('moshi.practice.sentences.1.1',JSON.stringify(memory))}catch{}
}
const garden=friendsGarden(scope);
const ui={words:$('#sentence'),tr:$('#translation'),prompt:$('#say'),task:$('#quiz'),stage:$('#objects'),action:$('#action'),mini:$('#mini'),pages:$('#pages')};
const titles=['شريط لينا','مَن هو يوسف؟','الكلمة المختفية','عرّف بنفسك'];
const instructions=['أيّ شريط تختار لينا؟','أين يوسف؟ المس الولد الأطول.','ما الكلمة التي اختفت؟','عرّف بنفسك، ثمّ قُل كم عمرك.'];
const spoken=['bow','tallHint','missing','age'];
const keys=['red','tall','running','lina'];
const groups=[[[0,3,'لوني المفضّل'],[3,5,'هو الأحمر']],[[0,3,'مرحبًا، أنا يوسف'],[3,5,'عمري تسع سنوات'],[5,8,'وأنا طويل القامة']],[[0,3,'رياضتي المفضّلة'],[3,5,'هي الركض']],[[0,3,'مرحبًا، أنا لينا'],[3,5,'عمري ثماني سنوات']]];
titles.push('صفّ كريم','صديق كريم','شعر لينا','اسم الصديقة');
instructions.push('في أيّ صفّ يدرس كريم؟','مَن صديق كريم المفضّل؟','كيف تصف لينا شعرها؟','رتّب كلمات نادية من اليسار');
keys.push('four','yousif','long','my');
groups.push([[0,3,'أنا في الصفّ'],[3,4,'الرابع']],[[0,2,'يوسف هو'],[2,5,'صديقي المفضّل']],[[0,2,'لديّ'],[2,4,'شعر طويل']],[[0,2,'اسمي'],[2,4,'نادية']]);
const missingAt={2:4,4:3,5:0,6:2,7:0};
const options={2:['english','red','running'],4:['four','three','nine'],5:['nadia','lina','yousif'],6:['brown','long','short'],7:['is','nadia','my','name']};
const sounds=new Set(['read','parts','bow','tallHint','missing','age','sportHint','sayName','redHint','sportCue','slow','twoCue','yes','bravo','go','review','listen']);
const button=(title,click,cls='')=>{const b=document.createElement('button');b.type='button';b.textContent=title;b.className=cls;b.onclick=click;return b};
const icon=k=>'<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#'+k+'"/></svg>';
let page=0,phase='initial',heard=new Set(),hints=0,reminded=false,turn=0,source=null,raf,waitTimer,finishSound,idleTimer,activeWord,reviewList=null;
const done=new Set(memory.done||[]),scores=memory.scores||route.map(()=>0),attempts=route.map(()=>0);
const row=()=>rows[page],words=()=>row().en.split(' '),line=(slow=false)=>'line'+row().i+(slow?'-slow':'');
async function audioFor(k){
 if(!ctx)throw Error('No audio context');
 if(ctx.state==='suspended')await ctx.resume();
 const track=k.startsWith('line')?(k.endsWith('-slow')?'speech-slow':'speech'):sounds.has(k)||k==='turnPage'?'coach':'study';
 const [times,buf]=await load(track);
 return [times[k.replace(/-slow$/,'')],buf];
}
function clearLit(){
 all('.lit,.marked,.talking,.playing,.part.on').forEach(b=>b.classList.remove('lit','marked','talking','playing','on'));
}
function stop(){
 $('#next').getAnimations?.().forEach(a=>a.cancel());
 silenceImpacts();duck(false);
 ++turn;clearTimeout(idleTimer);clearTimeout(waitTimer);cancelAnimationFrame(raf);
 if(source){source.onended=null;source.stop();source.disconnect();source=null}
 finishSound?.();finishSound=null;clearLit();ui.action.classList.remove('busy');$('#slow').setAttribute('aria-pressed','false');
 return turn;
}
function wait(ms,id){
 if(id!==turn)return Promise.resolve();
 return new Promise(resolve=>{finishSound=resolve;waitTimer=setTimeout(()=>{finishSound=null;resolve()},ms)});
}
async function play(k,id,opts={}){
 if(id!==turn)return;
 let info;
 try{info=await audioFor(k)}catch{if(id===turn)failedAudio();return}
 if(id!==turn||!visible)return;
 if(!info[0]){failedAudio();return}
 const [[at,len,marks],buf]=info,from=opts.start||0,to=opts.end||len;
 duck(true);
 const s=source=ctx.createBufferSource();s.buffer=buf;s.connect(ctx.destination);s.playbackRate.value=opts.rate||1;
 if(sounds.has(k))$('.prompt').classList.add('talking');
 opts.el?.classList.add('playing');
 const ts=ctx.currentTime;
 let last=-2,prev=-1;
 function paint(){
  if(id!==turn||s!==source)return;
  const t=ctx.currentTime-ts+from;
  if(t-prev>.032){
   prev=t;
   let n=marks.length-1;while(n>=0&&marks[n]>t+.025)n--;
   if(opts.book!==undefined){drawReading(opts.book,n,t/len);raf=requestAnimationFrame(paint);return}
   if(n!==last){last=n;highlight(n)}
   if(phase!=='task'||page!==1)garden.scene(row().i,Math.min(1,t/len),true);
  }
  raf=requestAnimationFrame(paint);
 }
 await new Promise(resolve=>{
  finishSound=resolve;
  s.onended=()=>{if(source!==s)return;s.disconnect();source=null;finishSound=null;cancelAnimationFrame(raf);clearLit();duck(false);resolve()};
  s.start(0,at+from,to-from);
  if(marks.length)paint();
 });
 if(turn===id&&opts.book===undefined&&marks.length&&(phase!=='task'||page!==1))garden.scene(row().i,.93,false);
}
function highlight(n){
 all('.lit,.marked').forEach(b=>b.classList.remove('lit','marked'));
 if(n<0)return;
 const k=row().keys[n];
 ui.words.children[n]?.classList.add('lit');
 if(page===0&&['colour','red'].includes(k))garden.hairBow.classList.add('marked');
 else if(page===1&&phase!=='task'&&['tall','yousif'].includes(k))garden.actors.yousif.body.classList.add('marked');
 else if(page===1&&k==='nine')garden.prop.classList.add('marked');
 else if(page===2&&k==='running')garden.actors.karim.body.classList.add('marked');
 else if(page===3&&k==='lina')garden.actors.lina.body.classList.add('marked');
}
function say(text){ui.prompt.textContent=text}
function setAction(label,fn,which='wave'){
 ui.action.disabled=false;ui.action.classList.toggle('ready',which==='star');
 $('#action span').textContent=label;$('#action use').setAttribute('href','#'+which);
 ui.action.onclick=()=>{closeMini();fn()};
}
function idle(){
 clearTimeout(idleTimer);
 if(!visible||bookOpen||phase!=='task'||reminded||document.hidden)return;
 idleTimer=setTimeout(()=>{
  if(phase!=='task'||document.hidden)return;
  reminded=true;hint(true);
 },9000)
}
function closeMini(){
 if(activeWord)activeWord.setAttribute('aria-expanded','false');
 activeWord=null;ui.mini.hidden=true;
}
function position(){
 if(!activeWord)return;
 const rect=activeWord.getBoundingClientRect(),base=$('section').getBoundingClientRect(),half=ui.mini.offsetWidth/2;
 const x=rect.left+rect.width/2-base.left-4,mid=Math.min(base.width-half-14,Math.max(x,half+7));
 Object.assign(ui.mini.style,{left:mid+'px',top:(rect.top-base.top-15)+'px'});
 ui.mini.style.setProperty('--tip',Math.max(14,Math.min(2*half-14,x-mid+half))+'px');
}
window.addEventListener('resize',position,{signal});
scope.addEventListener('click',e=>{if(!ui.mini.contains(e.target)&&!ui.words.contains(e.target))closeMini()});
scope.addEventListener('keydown',e=>{if(e.key==='Escape'&&activeWord){closeMini();e.stopPropagation()}});
function showWord(n,b){
 if(phase==='speaking')return;
 if(activeWord===b){closeMini();return}
 closeMini();resetReading();activeWord=b;b.setAttribute('aria-expanded','true');
 const k=row().keys[n];rememberWord(row().i,k);$('#picture').replaceChildren(garden.extract(k));$('#mini span').textContent=row().gloss[n];ui.mini.hidden=false;position();
 const listen=async()=>{const id=stop();highlight(n);await play(k,id);if(id===turn)idle()};
 $('#mini button').onclick=listen;listen();
}
const butterfly='<svg viewBox="0 0 60 48" aria-hidden="true"><path d="M29 20C-9-21-5 25 14 27-1 46 27 48 30 27 35 47 61 46 47 27 67 23 66-20 31 20" fill="#fc849e" stroke="#943354" stroke-width="3"/><circle cx="13" cy="15" r="5" fill="#fff1a2"/><circle cx="47" cy="15" r="5" fill="#fff1a2"/><path d="M30 17v18m0-16-6-10m6 10 6-10" stroke="#522563" stroke-width="4" stroke-linecap="round"/></svg>';
function sentence(mask=false){
 closeMini();
 ui.words.replaceChildren(...words().map((w,i)=>{
  if(mask&&missingAt[page]===i){const gap=document.createElement('span');gap.className='gap';gap.innerHTML=butterfly;gap.setAttribute('aria-label','الكلمة الناقصة');return gap}
  const b=button(w,()=>showWord(i,b));b.setAttribute('aria-expanded','false');return b;
 }));
 ui.tr.textContent=mask?'':row().ar;
 $('.land').setAttribute('aria-label',mask?titles[page]:row().ar);
}
function scene(){
 if(page===1)garden.scene(28,.8);
 garden.scene(row().i,.95,false);
 garden.prop.style.display='';
 garden.hairBow.style.display='';
 $('.land').setAttribute('aria-label',row().ar);
}
function navigate(){
 const list=reviewList||route;
 $('#prev').disabled=list.indexOf(page)===0;
 $('#next span').textContent=list.at(-1)===page?'النهاية':'التالي';
 const station=stages.findIndex(g=>g.includes(page));
 const order=reviewList||stages[station];
 const names=['الأولى','الثانية','الثالثة'];
 all('.trail span').forEach((el,i)=>{
  el.classList.toggle('passed',stages[i].every(n=>done.has(n)));
  el.setAttribute('aria-current',i===station?'step':'false');
 });
 const status=$('#station');
 status.setAttribute('aria-label',(reviewList?'المراجعة':'المحطة '+names[station])+'، أكملت '+label(done.size)+' من ٨');
 $('#station small').textContent=label(done.size)+' / ٨';
 saveMemory();
 ui.pages.replaceChildren(...order.map(i=>{
  const b=button(done.has(i)?'✓':String(route.indexOf(i)+1),()=>openPage(i),done.has(i)?'done':'');
  b.setAttribute('aria-current',i===page?'step':'false');b.setAttribute('aria-label',titles[i]+(done.has(i)?'، مكتمل':''));return b;
 }));
}
function openPage(n){
 stop();closeMini();page=n;phase='initial';hints=0;reminded=false;
 $('#help').hidden=$('#slow').hidden=false;
 ui.action.classList.remove('replay');
 for(const item of all('.frame,.practice,nav'))item.inert=false;
 $('#finish').hidden=true;$('#party').replaceChildren();ui.task.replaceChildren();ui.stage.replaceChildren();ui.stage.className='';
 scope.dataset.page=n;$('#flag').textContent=titles[n];
 $('#slow').disabled=$('#help').disabled=false;ui.action.classList.remove('busy');
 scene();sentence();navigate();
 say(['هَيّا نقرأ معًا!','نقرأها جزءًا جزءًا','اسمع ما يحبّه كريم','اسمع لينا، ثمّ جرّب','اسمع رقم الصفّ','مَن صديق كريم؟','كيف تصف لينا شعرها؟','اسمع كيف تعرّف نادية بنفسها'][page]);
 setAction(page===1?'نقرأ معًا':'اسمع معي',()=>read(page===1));
}
function step(delta){
 const list=reviewList||route,n=list.indexOf(page)+delta;
 if(n>=list.length)finish();else if(n>=0)openPage(list[n]);
}
$('#prev').onclick=()=>step(-1);$('#next').onclick=()=>step(1);
function resetReading(){
 if(phase!=='reading')return;
 garden.scene(row().i,.95,false);phase='initial';setAction('اسمع معي',()=>read(page===1));say('المس أيّ كلمة لتسمعها');
}
function showParts(){
 ui.task.replaceChildren(...groups[page].map(([a,b,t],i)=>{
  const block=button('',()=>read(true,i),'part');
  const title=document.createElement('span'),gloss=document.createElement('small');
  title.textContent=words().slice(a,b).join(' ');gloss.textContent=t;block.append(title,gloss);return block;
 }));
 ui.task.dir='ltr';
}
async function playLine(id,slow=false,only=null,show=true){
 if(!slow)return play(line(),id);
 const g=groups[page],k=line(true);
 let track;
 try{track=await audioFor(k)}catch{if(id===turn)failedAudio();return}
 if(id!==turn)return;
 const [[,length,m]]=track;
 for(let i=0;i<g.length;i++){
  if(id!==turn)return;
  if(only!==null&&only!==i)continue;
  const [a,b]=g[i];
  const start=a?Math.max(0,m[a]-.017):0,end=m[b]?m[b]-.017:length;
  if(show)ui.task.children[i]?.classList.add('on');
  await play(k,id,{start,end});
  if(id!==turn)return;
  if(i<g.length-1&&only===null)await wait(900,id);
 }
 if(only===null&&show&&id===turn){
  await wait(620,id);if(id!==turn)return;
  say('والآن نستمع للجملة كاملة');await play(line(),id);
 }
}
async function read(slow=false,only=null){
 if(phase==='task'){relisten(slow);return}
 if(phase==='speaking')return;
 closeMini();const id=stop();
 if(slow&&only===null&&(page!==1||attempts[page]))scores[page]++;
 if(++attempts[page]>2)scores[page]++;
 phase='reading';sentence();scene();$('#slow').setAttribute('aria-pressed',String(slow));
 if(slow)showParts();else ui.task.replaceChildren();
 const cue=slow?'parts':'read';say(slow?'ردّد كلّ جزء بعدي':'اسمع وتابع الكلمات');
 setAction('توقّف',()=>{stop();resetReading()},'stopIcon');ui.action.classList.add('busy');
 if(!heard.has(cue)&&only===null){heard.add(cue);await play(cue,id)}
 if(id!==turn)return;
 await playLine(id,slow,only);if(id!==turn)return;
 $('#slow').setAttribute('aria-pressed','false');phase='ready';ui.action.classList.remove('busy');
 say(slow?'المس جزءًا لإعادته، أو جرّب الآن':'المس أيّ كلمة لتعرف معناها');
 setAction('دورك',challenge,'star');
}
function candidate(id,text=''){
 const b=button(text,()=>choose(id));b.dataset.pick=id;return b;
}
function ribbonChoices(){
 garden.prop.style.display='none';garden.hairBow.style.display='none';
 ui.stage.className='bows';
 const template=$('#ms-bow');
 for(const [k,c,stroke,ar] of [['blue','#3599ff','#1757a1','أزرق'],['red','#fa3348','#9e1b44','أحمر'],['green','#26c98a','#087054','أخضر']]){
  const b=candidate(k);b.setAttribute('aria-label','شريط '+ar);
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','-54 -35 108 92');const bow=template.cloneNode(true);
  bow.removeAttribute('id');bow.setAttribute('fill',c);bow.setAttribute('stroke',stroke);bow.querySelector('circle').setAttribute('fill','white');svg.append(bow);b.append(svg);ui.stage.append(b);
 }
}
function friendChoices(restore=false){
 ui.stage.className='people';garden.prop.style.display='none';
 const kids=[['karim',.96],['yousif',1.26],['nadia',.86]];
 const places=[410,655,892];
 kids.forEach(([k,size],i)=>{
  const a=garden.actors[k],x=places[i];
  for(const el of [a.body,a.shadow])el.setAttribute('visibility','visible');
  a.body.setAttribute('transform','translate('+x+' '+(421-size*177)+') scale('+size+')');a.shadow.setAttribute('transform','translate('+x+' 422) scale('+size+')');
  a.arms.forEach((arm,i)=>arm.setAttribute('transform','rotate('+(i?-18:18)+')'));
  if(restore)return;
  const b=candidate(k);b.setAttribute('aria-label',row().keys.includes(k)?'يوسف':i?'نادية':'كريم');b.innerHTML=touchBadge;
  b.style.left=(x/10.8-10.5)+'%';ui.stage.append(b);
 });
}
let assembled=0;
function wordChoices(){
 if(page===7){
  assembled=0;
  ui.words.replaceChildren(...row().keys.map((_,n)=>{
   const slot=document.createElement('span');slot.className='slot';slot.textContent=n+1;return slot
  }));
 }
 ui.task.dir='ltr';
 for(const k of options[page]){
  const wrap=document.createElement('div');wrap.className='choice';
  const b=candidate(k,['english','yousif','lina','nadia','my','i',"she's",'three','four','nine'].includes(k)?k[0].toUpperCase()+k.slice(1):k),hear=button('',async()=>{
   const id=stop();await play(k,id,{el:wrap});if(id===turn)idle()
  });
  if(page===4)b.textContent={four:'4',three:'3',nine:'9'}[k];
  if(page===5){b.classList.add('portrait');b.prepend(garden.extract(k))}
  if(page===7&&k==='nadia')b.textContent='Nadia.';
  hear.innerHTML=icon('speaker');hear.setAttribute('aria-label','اسمع '+b.textContent);wrap.append(b,hear);ui.task.append(wrap);
 }
}
async function challenge(){
 const id=stop();closeMini();ui.task.replaceChildren();ui.stage.replaceChildren();
 if(page===3){speakAlong();return}
 phase='task';sentence(true);say(instructions[page]);setAction('أسمع مجددًا',()=>relisten(false),'speaker');
 if(page===4)garden.prop.style.display='none';
 (page===0?ribbonChoices:page===1?friendChoices:wordChoices)();
 await revealChoices(id);if(id!==turn)return;
 if(spoken[page]&&!heard.has(spoken[page])){heard.add(spoken[page]);await play(spoken[page],id)}
 if(id===turn)idle();
}
async function relisten(slow){
 if(slow)scores[page]++;
 const id=stop();say(instructions[page]);$('#slow').setAttribute('aria-pressed',String(slow));
 await playLine(id,slow,null,false);if(id===turn){$('#slow').setAttribute('aria-pressed','false');idle()}
}
const correct=[...keys];correct[1]='yousif';
async function hint(auto=false){
 if(phase==='speaking')return;
 if(phase!=='task'){read(true);return}
 const id=stop();scores[page]+=auto?1:2;hints++;reminded=true;
 const opts=all('[data-pick]'),right=opts.find(b=>b.dataset.pick===correct[page]);
 if(page===7){
  const k=row().keys[assembled];
  say('اسمع الكلمة التالية');
  if(hints>1)ui.task.querySelector('[data-pick="'+k+'"]').parentElement.classList.add('clue');
  await play(k,id);return;
 }
 if(hints===1){
  say(['اسمع لينا ببطء','اسمع وصف يوسف','ابحث عن اسم رياضة','','اسمع الرقم في النهاية','اسمع الاسم الأوّل','استمع إلى صفة الشعر','اسمع بداية الجملة'][page]);
  await play(page===2?'sportHint':'slow',id);
  if(id!==turn)return;
  await playLine(id,true,null,false);
 }else if(hints===2){
  const wrong=opts.find(b=>b!==right);wrong.disabled=true;
  (wrong.closest('.choice')||wrong).classList.add('faint');
  say('اختر واحدًا من الاثنين');await play('twoCue',id);
 }else{
  (right.closest('.choice')||right).classList.add('clue');
  say(['لينا تحبّ الأحمر','يوسف هو الأطول','كريم يحبّ الركض','','كريم في الصفّ الرابع','صديقه يوسف','شعرها طويل','نبدأ بكلمة My'][page]);
  if(page<3)await play(['redHint','tallHint','sportCue'][page],id);
  if(id===turn)await play(keys[page],id);
 }
 if(id===turn)idle();
}
$('#help').onclick=()=>hint();
$('#slow').onclick=()=>{
 if($('#slow').getAttribute('aria-pressed')==='true'){stop();resetReading();idle()}
 else read(true)
};
function celebrate(){
 const box=$('#party');box.replaceChildren();
 for(let i=0;i<18;i++){
  const a=document.createElement('i');a.textContent='✦';a.style.setProperty('--x',(Math.random()*460-230)+'px');a.style.setProperty('--y',(-140-Math.random()*250)+'px');a.style.color=['#ffaf19','#ad85ff','#f27595','#2fb6a9'][i%4];box.append(a);
 }
}
progressFor(0,route.every(i=>done.has(i)),true);
function complete(){
 phase='done';done.add(page);progressFor(0,route.every(i=>done.has(i)));navigate();celebrate();
 $('#help').hidden=$('#slow').hidden=true;
 ui.action.classList.add('replay');
 if(stages.some(g=>g.at(-1)===page&&g.every(n=>done.has(n)))){
  $('#station').classList.add('bloom');setTimeout(()=>$('#station').classList.remove('bloom'),850)
 }
 setAction('مرّة أخرى',()=>openPage(page),'again');
 say(['أحسنت! اختارت لينا الأحمر.','رائع! هذا يوسف.','أحسنت! عادت الكلمة.','شكرًا لمشاركتك!','أحسنت! الصفّ الرابع.','صحيح! صديقه يوسف.','رائع! شعرها طويل.','أحسنت! هذا اسم نادية.'][page]);
}
async function choose(k){
 if(phase!=='task')return;
 if(page===7){
  if(k!==row().keys[assembled])return hint();
  const tile=ui.task.querySelector('[data-pick="'+k+'"]');
  const slot=ui.words.children[assembled];slot.classList.add('placed');slot.textContent=words()[assembled++];
  tile.parentElement.classList.remove('clue');tile.parentElement.classList.add('used');
  tile.parentElement.inert=true;
  if(assembled<row().keys.length){
   const id=stop();hints=0;say('أحسنت! ما الكلمة التالية؟');
   await play(k,id);if(id===turn)idle();return;
  }
 }else if(k!==correct[page])return hint();
 const id=stop();phase='success';
 const startBox=ui.stage.querySelector('[data-pick="red"]')?.getBoundingClientRect?.();
 ui.task.replaceChildren();ui.stage.replaceChildren();ui.stage.className='';

 scene();sentence();complete();
 if(startBox&&garden.hairBow.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const dest=garden.hairBow.getBoundingClientRect();
  garden.hairBow.animate([{translate:(startBox.x-dest.x)+'px '+(startBox.y-dest.y)+'px',opacity:.25},{translate:'0 0',opacity:1}],{duration:700,easing:'ease-out'});
 }
 await play(page===1?'bravo':'yes',id);
 if(id!==turn)return;
 await playLine(id);
 if(id===turn&&visible&&phase==='done')inviteNext($('#next'));
}
async function speakAlong(){
 const id=stop();phase='speaking';closeMini();
 $('#slow').disabled=$('#help').disabled=true;
 ui.words.textContent="Hello, I’m …";ui.tr.textContent='مرحبًا، أنا …';say('قُل اسمك مثل لينا');
 const wave=()=>{ui.task.innerHTML='<div id="waves" aria-hidden="true">'+Array.from({length:13},(_,i)=>'<i style="animation-delay:-'+(i%5)*.15+'s"></i>').join('')+'</div>'};
 const finishSpeech=()=>{stop();ui.task.replaceChildren();sentence();$('#slow').disabled=$('#help').disabled=false;complete();inviteNext($('#next'))};
 setAction('انتهيت',finishSpeech,'star');
 await play('sayName',id);if(id!==turn)return;
 wave();await wait(4500,id);if(id!==turn)return;
 ui.words.textContent="Hello, I’m …  I’m …";ui.tr.textContent='مرحبًا، أنا … عمري … سنوات.';say('أضف عمرك هذه المرّة');ui.task.replaceChildren();
 await play('age',id);if(id!==turn)return;
 wave();await wait(6500,id);
 if(id===turn){say('خذ وقتك، ثمّ اضغط «انتهيت»');ui.task.replaceChildren()}
}
function finish(){
 stop();closeMini();phase='finished';$('#finish').hidden=false;$('#readEnd').hidden=$('#againAll').hidden=false;
 for(const item of all('.frame,.practice,nav'))item.inert=true;
 const priority=route.map((_,i)=>scores[i]+(suggested().some(r=>r.i===rows[i].i)?1:0));
 const weak=route.slice().filter(i=>priority[i]>0).sort((a,b)=>priority[b]-priority[a]).slice(0,3);
 const todo=route.slice().filter(i=>!done.has(i));
 if(reviewList&&!todo.length)weak.length=0;
 const list=todo.length?todo:weak;
 $('#toExercises').hidden=!!todo.length;
 $('#finish h2').textContent=todo.length?'أكملت '+done.size+' من ٨ جمل':'أحسنت! أكملت رحلة الجمل';
 const box=$('#recap');box.replaceChildren();
 for(const i of list.slice(0,2)){const b=button(rows[i].en,()=>{reviewList=null;openPage(i)});b.dir='ltr';b.insertAdjacentHTML('afterbegin',icon('start'));box.append(b)}
 $('#review').hidden=!list.length;
 $('#review').innerHTML=todo.length?icon('start')+'أكمل التجارب':icon('again')+'أراجع مع موشي';
 $('#review').onclick=()=>{reviewList=todo.length?null:[...list];for(const i of list)scores[i]=attempts[i]=0;openPage(list[0])};
 if(!todo.length&&weak.length)play('review',turn);
 $('#finish').scrollTop=0;
}
function restart(){done.clear();progressFor(0,false);heard.clear();reviewList=null;scores.fill(0);attempts.fill(0);openPage(0)}
$('#againAll').onclick=restart;$('#reset').onclick=()=>{reviewList=null;openPage(0)};

const starts=[0,2,5,7,10,13,15,18,21,24,27,29,31,34];
const names=['بذرة في الساحة','موشي يطلب المساعدة','عالية بين الأغصان','يدٌ تصل إلى الشمس','كريم وصديقه','مَن الأطول؟','كريم يجلب الماء','صديقتان','هبّة ريح','مرحبًا يا لينا','لون لينا المفضّل','شريط ينقذ النبتة','لافتة المدرسة','هديّة الأصدقاء'];
const reader=$('#reader'),art=$('.scene'),lines=$('#lines'),def=$('#definition'),flip=$('#flip'),contents=$('#index');
const wide=matchMedia('(min-width:760px), (min-width:620px) and (max-height:510px)');
let leaf=memory.leaf||0,indexLine=starts[leaf],slowBook=false,autoBook=false,reading=false,flipping=false,activeToken,wasFrame,bookEpoch=0,fromSwipe=-1000;
const range=()=>library.slice(starts[leaf],starts[leaf+1]??library.length);
const label=i=>String(i).replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
function rememberWord(i,k){
 const key=i+'-'+k;
 memory.words[key]=(memory.words[key]||0)+1;saveMemory()
}
function suggested(){
 const ranks=library.map(r=>({i:r.i,n:Math.max(0,(memory.reads[r.i]||0)-1)+Math.max(0,...r.keys.map(k=>(memory.words[r.i+'-'+k]||0)-1))}));
 return ranks.filter(x=>x.n).sort((a,b)=>b.n-a.n).slice(0,2);
}
function setReader(v){
 reading=v;$('#readBook use').setAttribute('href',v?'#pause':'#start');
 $('#readBook span').textContent=v?'توقّف':'اسمع الصفحة';
}
function hideDef(){
 activeToken?.classList.remove('selected');activeToken=null;def.hidden=true;
}
function halt(){
 ++bookEpoch;stop();setReader(false);hideDef();
 all('.sentenceRow.hearing,.token.sounding').forEach(el=>el.classList.remove('hearing','sounding'));
}
function setScene(i){
 indexLine=i;garden.scene(i,.94,false);
 $('.land').setAttribute('aria-label',library[i].ar);
}
function drawReading(i,n,t){
 const row=$('#row'+i);if(!row)return;
 if(row.dataset.lit!=n){
  row.dataset.lit=n;
  row.querySelector('.sounding')?.classList.remove('sounding');
  row.querySelectorAll('.token')[n]?.classList.add('sounding');
 }
 garden.scene(i,Math.min(1,t),true)
}
function define(i,j,el){
 if(activeToken===el){halt();return}
 halt();setScene(i);const r=library[i],k=r.keys[j];
 rememberWord(i,k);
 activeToken=el;el.classList.add('selected');
 $('#definition div').replaceChildren(garden.extract(k));$('#definition span').textContent=r.gloss[j];def.hidden=false;
 const box=el.getBoundingClientRect(),x=box.left+box.width/2;
 const mid=Math.max(10+def.offsetWidth/2,Math.min(innerWidth-10-def.offsetWidth/2,x));
 const frame=reader.getBoundingClientRect();
 def.style.left=(mid-frame.left)+'px';def.style.top=((box.top>def.offsetHeight+14?box.top-def.offsetHeight-10:box.bottom+8)-frame.top)+'px';
 const listen=()=>play(k,stop());$('#definition button').onclick=listen;listen()
}
function drawPage(i=starts[leaf]){
 memory.leaf=leaf;saveMemory();
 $('#chapter').textContent=names[leaf];
 $('#folio').textContent=label(leaf+1)+' من '+label(starts.length);
 $('#earlier').disabled=leaf===0;$('#later').disabled=leaf===starts.length-1;
 lines.replaceChildren();lines.scrollTop=0;
 for(const r of range()){
  const part=document.createElement('div');part.id='row'+r.i;part.className='sentenceRow';
  const text=document.createElement('div');text.lang='en';text.dir='ltr';text.className='tokens';
  r.en.split(' ').forEach((w,j)=>{const el=button(w,()=>define(r.i,j,el),'token');text.append(el)});
  const hear=button('',()=>reading&&indexLine===r.i?halt():narrate(r.i,true),'hearLine');
  hear.setAttribute('aria-label','اسمع الجملة '+label(lines.children.length+1));
  hear.innerHTML=icon('speaker');
  const ar=document.createElement('p');ar.textContent=r.ar;
  part.append(text,hear,ar);lines.append(part)
 }
 setScene(i);
}
async function narrate(i=starts[leaf],single=false){
 if(flipping||!bookOpen)return;
 halt();const id=turn;setReader(true);
 if(single){memory.reads[i]=(memory.reads[i]||0)+1;saveMemory()}
 const last=single?i:(starts[leaf+1]??library.length)-1;
 for(;i<=last;i++){
  const item=$('#row'+i);
  setScene(i);item.dataset.single=single;item.dataset.lit='';item.classList.add('hearing');
  if(item.getBoundingClientRect().bottom>lines.getBoundingClientRect().bottom+1||item.getBoundingClientRect().top<lines.getBoundingClientRect().top-1)lines.scrollTop+=item.getBoundingClientRect().top-lines.getBoundingClientRect().top;
  await play('line'+i+(slowBook?'-slow':''),id,{book:i});
  if(id!==turn)return;
  item.querySelector('.sounding')?.classList.remove('sounding');item.classList.remove('hearing');
  garden.scene(i,.94,false);
  if(i<last)await wait(420,id);
  if(id!==turn)return;
 }
 setReader(false);
 if(!single&&autoBook&&leaf<starts.length-1)turnLeaf(leaf+1,true);
}
function sheetCopy(){
 const copy=$(wide.matches?'.storyText':'#spread').cloneNode(true);
 if(!wide.matches)copy.className='replica';
 copy.removeAttribute('id');
 for(const b of copy.querySelectorAll('[id]')){
  if(b.id==='lines')b.classList.add('lineCopy');
  if(b.id==='plate')b.classList.add('plateCopy');
  if(b.id==='chapter')b.classList.add('chapterCopy');
  b.removeAttribute('id')
 }
 return copy;
}
async function turnLeaf(n,resume=false,focusLine){
 if(flipping||n<0||n>=starts.length)return;
 const forward=n>leaf;
 halt();
 if(n===leaf){setScene(focusLine??starts[leaf]);if(resume)narrate();return}
 flipping=true;
 const epoch=bookEpoch,prev=sheetCopy(),id=turn;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const duration=reduced?90:675;
 const sound=play('turnPage',id,{rate:forward?1.52:1.59});
 leaf=n;drawPage(focusLine);
 const spread=$('#spread');
 const left=$('.storyText'),pic=$('.storyArt');
 const frame=wide.matches?left:spread;
 const bounds=frame.getBoundingClientRect(),base=$('#binding').getBoundingClientRect();
 Object.assign(flip.style,{width:bounds.width+'px',height:bounds.height+'px',left:bounds.left-base.left-$('#binding').clientLeft+'px',top:bounds.top-base.top-$('#binding').clientTop+'px'});
 flip.querySelector('.face').replaceChildren(forward?prev:sheetCopy());
 flip.querySelector('.verso').innerHTML='<svg viewBox="0 0 220 50"><use href="#flourish"/></svg>';
 flip.hidden=reduced;
 const angle=wide.matches?179:100;
 const opts={duration,easing:'cubic-bezier(.36,.06,.19,.99)',direction:forward?'normal':'reverse'};
 const motion=flip.animate?.([{transform:'rotateY(0)'},{transform:'rotateY('+(angle*.47)+'deg) skewY(3deg)',offset:.46},{transform:'rotateY('+angle+'deg)'}],opts);
 if(!reduced)pic.animate?.([{filter:'brightness(.76)'},{filter:'brightness(1)'}],{duration});
 await Promise.all([motion?.finished.catch(()=>{}),sound]);
 if(epoch!==bookEpoch)return;
 flip.hidden=true;flip.querySelector('.face').replaceChildren();flipping=false;
 if(resume&&bookOpen&&!document.hidden)narrate();
}
function cancelFlip(){
 flipping=false;flip.hidden=true;flip.querySelector('.face').replaceChildren();flip.getAnimations?.().forEach(a=>a.cancel());
}
function showBook(focusLine){
 if(bookOpen)return;
 closeMini();stop();resetReading();
 if(phase==='speaking')openPage(page);
 bookOpen=true;wasFrame=art.parentNode;
 $('main').hidden=true;reader.hidden=false;scope.classList.add('inBook');
 $('#plate').append(art);garden.prop.style.display='';garden.hairBow.style.display='';
 garden.scene(page===1?28:6,.92);garden.scene(11,.92);
 if(focusLine!==undefined)leaf=starts.findLastIndex(a=>a<=focusLine);
 drawPage(focusLine);
 setBook(bookOpen);
 $('#closeBook').focus({preventScroll:true});
}
function backToRoom(){
 halt();cancelFlip();bookOpen=false;
 reader.hidden=true;$('main').hidden=false;scope.classList.remove('inBook');
 wasFrame.prepend(art);scene();
 if(phase==='task'){
  if(page===1)friendChoices(true);
  if(page===0){garden.hairBow.style.display='none';garden.prop.style.display='none'}
  if(page===4)garden.prop.style.display='none';
  idle();
 }
 setBook(bookOpen);
 if(visible)($('#finish').hidden?$('#toBook'):$('#readEnd')).focus({preventScroll:true});
}
function indexMenu(){
 if(flipping)return;
 halt();
 const list=$('#chapters');list.replaceChildren();
 names.forEach((t,i)=>{
  const b=button(label(i+1)+' · '+t,()=>{contents.close();turnLeaf(i)});
  b.classList.toggle('here',i===leaf);list.append(b);
 });
 const saved=$('#favorites');saved.replaceChildren();
 const picks=suggested();if(picks.length)saved.textContent='نسمعها مرّة أخرى؟';
 for(const {i} of picks){
  const b=button(library[i].en,async()=>{contents.close();await turnLeaf(starts.findLastIndex(a=>a<=i),false,i);if(bookOpen&&indexLine===i)narrate(i,true)});
  b.dir='ltr';saved.append(b)
 }
 contents.showModal()
}
$('#toBook').onclick=$('#readEnd').onclick=()=>showBook();
$('#closeBook').onclick=backToRoom;
$('#contents').onclick=indexMenu;$('#dismiss').onclick=()=>contents.close();
$('#readBook').onclick=()=>reading?halt():narrate();
$('#speed').onclick=()=>{
 slowBook=!slowBook;$('#speed').setAttribute('aria-pressed',slowBook);
 if(reading)narrate(indexLine,$('.hearing')?.dataset.single==='true');
};
$('#auto').onclick=()=>{autoBook=!autoBook;$('#auto').setAttribute('aria-pressed',autoBook)};
const goLeaf=d=>turnLeaf(leaf+d,autoBook&&reading);
$('#earlier').onclick=()=>goLeaf(-1);$('#later').onclick=()=>goLeaf(1);
let startPoint;
const surface=$('#binding');
surface.addEventListener('pointerdown',e=>{if(e.isPrimary)startPoint=[e.clientX,e.clientY]});
surface.addEventListener('pointercancel',()=>startPoint=null);
window.addEventListener('pointerup',e=>{
 if(!startPoint||!bookOpen||!e.isPrimary)return;
 const dx=e.clientX-startPoint[0],dy=e.clientY-startPoint[1];startPoint=null;
 if(Math.abs(dx)>44&&Math.abs(dx)>1.4*Math.abs(dy)){fromSwipe=performance.now();goLeaf(dx>0?1:-1)}
},{signal});
reader.addEventListener('click',e=>{
 if((flipping||performance.now()-fromSwipe<270)&&!e.target.closest('#closeBook')){e.preventDefault();e.stopPropagation();return}
 if(!def.contains(e.target)&&!e.target.closest('.token'))hideDef();
},true);
scope.addEventListener('keydown',e=>{
 if(!bookOpen)return;
 if(contents.open){e.stopPropagation();return}
 if(e.key==='ArrowLeft')goLeaf(1);if(e.key==='ArrowRight')goLeaf(-1);
 if(e.key==='Escape'){e.stopPropagation();if(def.hidden)backToRoom();else hideDef()}
});
lines.addEventListener('scroll',hideDef);window.addEventListener('resize',hideDef,{signal});

function failedAudio(){
 stop();resetReading();
 if(bookOpen){setReader(false);cancelFlip();$('.readTip').textContent='تعذّر تشغيل الصوت. حاول مرة أخرى.'}
 else say('تعذّر تشغيل الصوت. حاول مرة أخرى.')
}
$('#toExercises').onclick=exercises;
function suspend(){
 if(bookOpen){halt();cancelFlip()}
 else{stop();closeMini();resetReading();if(phase==='speaking')openPage(page)}
}
function show(){
 visible=true;mount.hidden=false;
 if(ctx)prepareImpacts();
 idle()
}
function hide(){
 if(!visible)return;
 visible=false;
 if(contents.open)contents.close();
 if(bookOpen)backToRoom();
 suspend();mount.hidden=true;
}
document.addEventListener('visibilitychange',()=>{
 if(!visible)return;
 if(document.hidden)suspend();else idle()
},{signal});
openPage(route.includes(memory.page)?memory.page:0);
return {show,hide,rememberWord};
}
