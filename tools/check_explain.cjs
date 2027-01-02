// Run from the repository root under Node with linkedom installed as a development dependency.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const {parseHTML}=require('linkedom');
const html=fs.readFileSync('dist/index.html','utf8');
const sourceNames=[...html.matchAll(/script defer src="(.*?)"/g)].map(match=>match[1].split('?')[0]);
const disk={};
const mocking={ResizeObserver:class {observe(){} disconnect(){}},MutationObserver:class {observe(){} disconnect(){}},console,assert,fs,performance,innerWidth:800,innerHeight:700,matchMedia:()=>({matches:false}),location:{hash:'#home'},addEventListener(){},window:{addEventListener(){},removeEventListener(){},scrollTo(){},print(){}},localStorage:{getItem(k){return disk[k]},setItem(k,t){disk[k]=t}},Audio:class{play(){assert(fs.existsSync('dist/'+this.src.split('?')[0]),this.src);return Promise.resolve()}pause(){}},setTimeout:(fn,ms)=>{if(ms===7000)return mocking.pictureTimer=fn;if(ms===9000)return mocking.idleHint=fn;fn()},clearTimeout(id){if(id===mocking.pictureTimer)mocking.pictureTimer=null;if(id===mocking.idleHint)mocking.idleHint=null},requestAnimationFrame:fn=>fn()};
let context;
function create(){
 const {document,window}=parseHTML(html);
 window.SVGElement.prototype.getScreenCTM=()=>null;
 document.fullscreenEnabled=true;
 document.documentElement.requestFullscreen=()=>{document.fullscreenElement=document.documentElement;document.dispatchEvent(new window.Event('fullscreenchange'))};
 document.exitFullscreen=()=>{document.fullscreenElement=null;document.dispatchEvent(new window.Event('fullscreenchange'))};
 window.HTMLElement.prototype.scrollIntoView=()=>{};
 window.HTMLElement.prototype.focus=()=>{};
 window.HTMLElement.prototype.animate=function(frames){
  if(frames.some(f=>f.transform==='translateY(-7px)')){
   assert.equal(frames[1].backgroundPosition,'50% 0');
   assert.match(frames[1].filter,/drop-shadow/);
   this.cues=(this.cues||0)+1;
  }
  return {cancel(){},finished:Promise.resolve()};
 };
 const history={pushState(a,b,hash){mocking.location.hash=hash}};
 context=vm.createContext({...mocking,document,history});
 for(const name of sourceNames)vm.runInContext(fs.readFileSync('dist/'+name,'utf8'),context,{filename:name})
}
const run=src=>vm.runInContext(src,context,{timeout:90000});
let frame
mocking.requestAnimationFrame=fn=>{frame=fn;return 3};
mocking.cancelAnimationFrame=()=>{frame=null};
mocking.AbortController=AbortController
mocking.media=[]
const localAudio=mocking.localAudio=new Map();
mocking.Blob=Blob;
mocking.URL={
 createObjectURL(blob){
  assert.equal(blob.type,'audio/mpeg');
  const key=URL.createObjectURL(blob);
  localAudio.set(key,blob.size);
  return key;
 },
 revokeObjectURL(key){localAudio.delete(key);URL.revokeObjectURL(key)}
};
mocking.Audio=class {
 constructor(file){this.file=file;this.time=0;this.paused=true;mocking.media.push(this)}
 set src(value){
  this.file=value;
  if(this.blockBlob&&value.startsWith('blob:'))this.onerror?.();
  else this.onloadedmetadata?.();
 }
 get src(){return this.file}
 set currentTime(t){
  this.ended=false;
  if(this.delayed){this.seeking=true;this.target=t;this.time=0}
  else this.time=t;
 }
 get currentTime(){return this.time}
 confirm(time=this.target){
  this.seeking=false;
  this.time=time;
  this.onseeked?.();
 }
}
const audioEvents=[],loads=[];
const ctx=mocking.window.AudioContext=class{
 state='running'
 currentTime=1
 createGain(){
  return {gain:{setTargetAtTime(v){audioEvents.push(v)}},connect(){},disconnect(){audioEvents.push('cut')}}
 }
 decodeAudioData(bytes){assert(bytes.length>300000||bytes.length===fs.statSync('dist/tales/audio/shelf.mp3').size||bytes.length===57644||bytes.length===205004||bytes.length===291356);return Promise.resolve(bytes)}
 createBufferSource(){return {clock:this,playbackRate:{value:1},connect(node){return node},disconnect(){},start(when,offset,duration){if(!this.loop){
  Object.assign(this,{offset,duration,startedAt:this.clock.currentTime});mocking.voice=this;return}audioEvents.push('start')},stop(){audioEvents.push('stop')}}}
}
mocking.AbortController=AbortController;
mocking.fetch=async file=>{
 loads.push(file)
 file=file.split('?')[0]
 return {ok:true,text:async()=>fs.readFileSync('dist/'+file,'utf8'),arrayBuffer:async()=>fs.readFileSync('dist/'+file)}
}
mocking.Audio.prototype.play=function(){
 assert(localAudio.has(this.src)||fs.existsSync('dist/'+this.src));
 this.paused=false;
 this.onplaying?.();
 return Promise.resolve();
};
mocking.Audio.prototype.pause=function(){
 if(!this.paused){this.paused=true;this.onpause?.()}
};
const flush=()=>new Promise(resolve=>setImmediate(resolve));
async function checkClassroom(){
 create();
 run(`
  effectsEnabled=false;
  const visit=h=>{location.hash=h;route()};
  visit('#unit/1/lessons');
  assert(!app.querySelector('.questShortcut'));
  assert.equal(app.querySelector('.lessonCard').getAttribute('href'),'#lesson/1/1');
  visit('#lesson/1/1/quest');
  assert($('moshiClass')&&!$('gardenQuest'));
  assert.equal($('classPlay').textContent,'ابدأ');
  assert.equal($('tutorSkip').textContent,'الحكاية');
  assert(!app.querySelector('.questShortcut'));
  const theme=document.documentElement.classList.contains('dark');
  $('classLight').click();
  assert.notEqual(document.documentElement.classList.contains('dark'),theme);
  $('classLight').click();
  assert.equal(document.documentElement.classList.contains('dark'),theme);
  const savedBefore=JSON.stringify(data);
  assert.equal(app.querySelectorAll('[data-scene]').length,4);
  const duration=Number($('classTime').max);
  const [normal,slow]=classTimings;
  assert.deepEqual(Object.keys(normal).sort(),Object.keys(slow).sort());
  assert(duration>75 && duration<=90);
  for(const name of ['back',...Array.from({length:12},(_,i)=>'g'+i)])
   assert(duration-normal.first[1]+normal[name][1]<=90,name);
  for(const fx of ['chalk','chalk-line','chalk-word','wipe','paper','tap','magic','win'])
   assert(fs.existsSync('dist/classroom/'+fx+'.mp3'),fx);
  $('classPlay').click();
 `);
 await flush();
 assert(loads.includes('classroom/voice.mp3'));
 assert(!loads.includes('explain/friends.mp3'));
 run(`
  assert.equal($('classPlay').getAttribute('aria-label'),'توقّف');
  $('classPlay').click();
  assert.equal($('classPlay').textContent,'أكمل');
  assert(!$('moshiClass').classList.contains('narrating'));
  $('classPlay').click();
  $('classSlow').click();
  assert.equal($('classSlow').getAttribute('aria-pressed'),'true');
  assert(Number($('classTime').max)>90);
 `);
 await flush();
 assert(loads.includes('classroom/voice-slow.mp3'));
 run(`
  $('classSlow').click();
  app.querySelector('[data-scene="3"]').click();
 `);
 for(const answer of [1,2]){
  for(let k=0;k<5&&!run("$('moshiClass').classList.contains('asking')");k++){
   await flush();
   run("toneCtx.currentTime+=8");
   frame(performance.now());
  }
  assert(run("$('moshiClass').classList.contains('asking')"));
  run(`
   assert.equal(app.querySelectorAll('.options button').length,3);
   app.querySelector('[data-answer="0"]').click();
   assert($('moshiClass').classList.contains('tip'));
   app.querySelector('[data-answer="${answer}"]').click();
   assert(app.querySelector('.options').hidden);
   assert.equal(JSON.stringify(data),savedBefore);
  `);
 }
 for(let k=0;k<4;k++){
  await flush();
  run("toneCtx.currentTime+=8");
  frame(performance.now());
 }
 run(`
  assert($('moshiClass').classList.contains('complete'));
  assert.equal($('classPlay').textContent,'هيّا إلى الحكاية');
  assert.equal($('tutorSkip').textContent,'أعِد الشرح');
  assert(!$('talesShell'));
  $('tutorSkip').click();
  assert.equal($('classPlay').textContent,'توقّف');
  assert.equal($('tutorSkip').textContent,'الحكاية');
  assert(!$('moshiClass').classList.contains('complete'));
  $('classTime').value=Number($('classTime').max)-1;
  $('classTime').oninput();$('classTime').onchange();
 `);
 await flush();
 run("toneCtx.currentTime+=2");
 frame(performance.now());
 run(`
  assert($('moshiClass').classList.contains('complete'));
  $('classPlay').click();
  assert(!$('moshiClass')&&$('talesShell'));
  visit('#lesson/1/1');app.querySelector('[data-scene="2"]').click();
  visit('#unit/1/lessons');assert(!$('moshiClass'));
  visit('#lesson/1/1');
  assert.equal($('classPlay').textContent,'أكمل');
  $('classPlay').click();
 `);
 await flush();
 run("toneCtx.currentTime+=8");
 frame(performance.now());
 run(`
  assert.equal(app.querySelector('[aria-current="step"]').dataset.scene,'2');
  $('tutorSkip').click();
  assert(!$('moshiClass')&&$('talesShell'));
  visit('#unit/1/lessons');
 `);
 console.log('PASS classroom duration and recordings, both themes, slow playback, questions, hints, replay, story handoff, bookmark and exit.');
}
async function test(){
await checkClassroom();
create();
// Keep exercising the older player on its fallback route, including all legacy media races.
run('openClassroom=undefined');
run(`
 effectsEnabled=false;
 const go=h=>{location.hash=h;route()};
 go('#unit/1/lessons');
 data.pos[4]=3;
 go('#lesson/1/5');
 const v=media.at(-1), jumpTo=t=>{v.currentTime=t;v.ontimeupdate()};
`);
await flush();
run(`
 assert.equal(v.playbackRate,.84);
 assert(!v.paused);
 assert.equal($('tutorWords').lang,'ar');
 assert(!app.querySelector('.tutorBottom a'));
 assert(!document.querySelector('footer a[href="https://elevenlabs.io/"]'));
 assert.equal(app.querySelectorAll('[data-scene]').length,4);
 assert.equal($('tutorTask').hidden,true);
`);
 assert(loads.includes('music/pages.mp3'));
 assert.equal(loads.at(-1),'explain/comparison.mp3');
 assert.equal(audioEvents.at(-1),.067 * 10**(6/20));
 run("$('tutorPlay').click()");
 assert.equal(audioEvents.at(-1),0);
 run("$('tutorPlay').click()");
 assert.equal(audioEvents.at(-1),.067 * 10**(6/20));
 run(`
  assert(!$('musicToggle'));lessonMusic.toggle(true);
  assert(lessonMusic.muted());
  assert(!v.paused);
  assert(!$('musicToggle'));lessonMusic.toggle(true);
  const before=JSON.stringify(data);
  let n=0;
  function checkLine(row){
   for(const [text,start,end] of row.words){
    assert(end>start);
    jumpTo((start+end)/2);
    const lit=app.querySelectorAll('#tutorCaption .lit');
    assert.equal(lit.length,1);
    assert.equal(lit[0].textContent,text);
    if(row.words.length===7&&Number(row.key)){
     assert.equal($('tutorWords').textContent,row.words.map(w=>w[0]).join(' '));
     assert.equal($('tutorWords').querySelector('.tutorGold').textContent,text);
    }
    n++;
   }
  }
  for(const row of comparison.lines)if(row.words[0][1]<comparison.gate)checkLine(row);
  jumpTo(comparison.gate+.07);
  assert(v.paused);
  assert.equal($('tutorTask').hidden,false);
  assert($('tutorPlay').disabled);
  app.querySelector('[data-word=older]').click();
  assert($('tutorHint').textContent.includes('العُمر'));
  assert(v.paused);
  $('tutorSeek').value=77;
  $('tutorSeek').oninput();
  assert.equal(v.currentTime,comparison.gate);
  app.querySelector('[data-word=longer]').click();
  assert(!v.paused);
  assert($('tutorTask').hidden);
  assert.equal($('tutorWords').textContent,'This ruler is longer than the pen.');
  for(const row of comparison.lines)if(row.words[0][1]>comparison.gate)checkLine(row);
  v.currentTime=comparison.duration;v.paused=true;v.ended=true;v.onended();
  assert($('tutorSkip').classList.contains('primary'));
  assert.equal(JSON.stringify(data),before);
  $('tutorPlay').click();
  assert.equal(v.currentTime,0);
  assert(!v.paused);
  for(let i=0;i<4;i++){
   app.querySelectorAll('[data-scene]')[i].click();
   assert.equal(v.currentTime,comparison.parts[i]);
   jumpTo(comparison.parts[i]+2);
   $('tutorReplay').click();
   assert.equal(v.currentTime,comparison.parts[i]);
  }
  jumpTo(77);
  assert(v.paused&&!$('tutorTask').hidden);
  $('tutorSkip').click();
  assert(!$('tutor'));
  assert($('studyContent'));
  assert.equal(step,3);
  assert.equal(data.pos[4],3);
  go('#lesson/1/5');
  const second=media.at(-1);
 `);
 await flush();
 run(`
  assert(!second.paused);
  go('#lesson/2/5');
  assert(second.paused);
  assert(!$('tutor'));
  go('#tests/1');
  assert(!$('tutor'));
  go('#lesson/1/5');
  media.at(-1).onerror();
  assert($('tutorHint').textContent.includes('تعذّر'));
  $('tutorSkip').click();
  assert($('studyContent'));
  go('#lesson/1/1');
  const f=media.at(-1);
  const setTime=t=>{f.currentTime=t;f.ontimeupdate()};
 `);
 await flush();
 assert(loads.includes('explain/friends.mp3'));
 run(`
  assert(localAudio.has(f.src));
  const oldProgress=JSON.stringify(data);
  for(const spec of Object.values(tutorLessons)){
   assert(spec.questions.length<=3);
   assert(spec.questions.every((q,i)=>q.choices.includes(q.answer)&&q.at>(spec.questions[i-1]?.at||0)&&q.at<spec.track.duration));
  }
  const introSpec=tutorLessons['1/1'];
  assert.equal(introSpec.questions.length,2);
  assert.equal(app.querySelectorAll('[data-scene]').length,4);
  assert.equal($('chalk-photo').getAttribute('display'),'inline');
  let solvedCount=0,words=0;
  function solve(i){
   const q=introSpec.questions[i];
   setTime(q.at+.18);
   assert.equal(Number($('tutorSeek').value),q.at);
   assert(f.paused&&!$('tutorTask').hidden);
   assert.equal($('tutorWords').textContent,q.phrase);
   assert.equal($('chalk-quiz').getAttribute('display'),'inline');
   assert.equal(app.querySelector('.tutorCount').textContent,(i+1)+' من 2');
   const answers=Array.from(app.querySelectorAll('#tutorTask button'));
   assert.equal(answers.length,3);
   for(const b of answers.filter(b=>b.dataset.word!==q.answer)){
    b.click();
    assert(f.paused);
    assert(b.classList.contains('mistake'));
    assert($('tutorHint').textContent);
   }
   $('tutorSeek').value=79;
   $('tutorSeek').oninput();
   assert.equal(f.currentTime,q.at);
   assert(f.paused);
   answers.find(b=>b.dataset.word===q.answer).click();
   assert(!f.paused);
   assert($('tutorTask').hidden);
   assert.equal($('tutorWords').textContent,q.phrase.replace('____',q.answer));
   assert.equal($('tutorWords').querySelector('.tutorGold').textContent,q.answer);
   assert.equal($('chalk-'+(i===0?'cake':'shoe')).getAttribute('display'),'inline');
   solvedCount++;
  }
  for(const row of friendsTrack.lines){
   if(row.words[0][1]>introSpec.questions[solvedCount]?.at)solve(solvedCount);
   for(const [text,start,end] of row.words){
    assert(start<end);
    assert(!text.startsWith('['));
    setTime((start+end)/2);
    const lit=app.querySelectorAll('#tutorCaption .lit');
    assert.equal(lit.length,1);
    assert.equal(lit[0].textContent,text);
    if(introSpec.meanings[row.key]){
     assert.equal($('tutorWords').querySelector('.tutorGold').textContent,text);
     assert.equal($('tutorHint').textContent,introSpec.meanings[row.key]);
    }
    words++;
   }
  }
  assert.equal(solvedCount,2);
  f.currentTime=friendsTrack.duration;f.paused=true;f.ended=true;f.onended();
  assert(!$('talesShell'));
  assert($('tutorSkip').textContent.includes('ابدأ الحكاية'));
  assert($('tutorSkip').classList.contains('primary'));
  assert.equal(JSON.stringify(data),oldProgress);
  $('tutorSkip').click();
  assert($('talesShell'));
  assert.equal(JSON.stringify(data),oldProgress);
 `);
 await flush();
 run(`
  assert($('talesShell').shadowRoot.querySelector('.tale'));
  $('talesShell').shadowRoot.querySelector('.next').click();
  $('talesShell').shadowRoot.querySelector('.next').click();
  $('talesShell').shadowRoot.querySelector('.next').click();
  $('talesShell').shadowRoot.querySelector('.rush').click();
  assert(!$('talesShell')&&!$('tutor'));
  assert.equal(step,current().learn.length);
  assert.equal(li,0);
  console.log('PASS',words,'words, two independent checkpoints, English highlights, resume and replay.');
  console.log('PASS',n,'words, four scenes, pause, music, replay, quiz, progress, exit and fallback.');
 `);

 // Complete a story without advancing an exercise or changing the score.
 run(`
  go('#lesson/1/1');
  const beforeTale=JSON.stringify(data);
  $('tutorSkip').click();
  const findTale=q=>$('talesShell').shadowRoot.querySelector(q);
  const clickTale=q=>findTale(q).click();
  const spec=friendsTale;
  assert.equal(spec.memory.length,current().quiz.length);
  const bank=(name)=>JSON.parse(fs.readFileSync('dist/tales/audio/'+name+'.json','utf8'));
  for(const tail of ['','-slow']){
   const words=bank('study'+tail), speech=bank('speech'+tail);
   spec.rows.forEach(([,actor,text,ar],i)=>{
    const sentence=text.split(' '), track=speech['line'+i];
    assert.equal(track[2].length,sentence.length);
    assert(ar&&track[2].every(t=>t>=0&&t<track[1]));
    sentence.forEach(w=>assert(words[spec.key(w)]&&spec.glossary[spec.key(w)],w));
   });
   for(const [word,translation,line,sounds] of spec.deck){
    assert(translation&&words[word]&&spec.rows[line],word);
    if(!sounds)continue;
    for(const s of sounds.split(' '))assert(words['s_'+s],s);
    for(const c of word)assert(words['letter'+c],c);
   }
  }
 `);

 await flush();
 run(`
  const track=bank('story'),scrubber=findTale('.scrub');
  const activeScene=()=>findTale('.stop[aria-current=step]');
  assert.equal(findTale('.auto').getAttribute('aria-checked'),'true');clickTale('.gear');clickTale('.auto');
  assert.equal(findTale('.auto').getAttribute('aria-checked'),'false');
  assert.equal(findTale('.actions').children.length,5);
  assert(findTale('.actions .prev svg')&&findTale('.actions .next svg'));
  assert(findTale('.chapters .gentle'));
  assert(findTale('.prev').disabled);
  assert.equal(activeScene().textContent,'1');
  const jumpChapter=t=>{scrubber.value=String(t);scrubber.oninput();scrubber.onchange()};
 `);
 const spans=run("track");
 function checkChapter(first,end){
  const v=mocking.voice;
  assert.equal(v.offset,spans['line'+first][0]);
  const last=spans['line'+(end-1)];
  assert(Math.abs(v.duration-last[0]-last[1]+v.offset)<.001);
  assert.equal(run('Number(scrubber.max)'),v.duration);
  for(let i=first;i<end;i++){
   const [at,,marks]=spans['line'+i];
   v.clock.currentTime=v.startedAt+at-v.offset+marks[0]+.01;
   frame();
   run(`assert.equal(findTale('.arabic').textContent,spec.rows[${i}][3]);
        assert(findTale('.trouble').hidden);
        assert(findTale('.english .speaking'))`);
  }
  v.onended();
 }
 checkChapter(0,10);
 run(`
  assert.equal(activeScene().textContent,'1');
  assert(activeScene().classList.contains('done'));
  assert.equal(Number(scrubber.value),Number(scrubber.max));
  clickTale('.play');
 `);
 await flush();
 assert.equal(mocking.voice.offset,0);
 const oldEnd=mocking.voice.onended;
 run("jumpChapter(track.line5[0]+.02);assert.equal(findTale('.arabic').textContent,spec.rows[5][3]);");
 await flush();
 assert(Math.abs(mocking.voice.offset-spans.line5[0]-.02)<.001);
 run("clickTale('.play');jumpChapter(1);scrubber.onkeydown({key:'ArrowRight',preventDefault(){}});assert.equal(findTale('.play').getAttribute('aria-label'),'تشغيل المقطع');clickTale('.play')");
 await flush();
 assert.equal(mocking.voice.offset,2);
 run("clickTale('.next')");
 await flush();
 oldEnd();
 run("assert.equal(activeScene().textContent,'2');assert(!activeScene().classList.contains('done'));jumpChapter(3);clickTale('.stop:nth-child(2)')");
 await flush();
 checkChapter(10,22);
 run("assert.equal(activeScene().textContent,'2');assert(activeScene().classList.contains('done'));clickTale('.prev');clickTale('.next');clickTale('.gear');clickTale('.auto');assert.equal(findTale('.auto').getAttribute('aria-checked'),'true')");
 await flush();
 mocking.voice.onended();
 await flush();
 run("assert.equal(activeScene().textContent,'3');assert(findTale('.bridge').hidden)");
 checkChapter(22,37);
 console.log('PASS manual handoff, chapter scrubbing, timed captions, replay, stale callbacks and optional automatic advance.');
 run(`
  assert(!findTale('.bridge').hidden);
  assert.equal(JSON.stringify(data),beforeTale);
  clickTale('.review');
  assert(findTale('.prior svg')&&findTale('.more svg'));
 `);
 await flush();
 run(`
  assert.equal(localStorage.getItem('moshi.shelf.tour.1'),'1');
  const areaDone=i=>findTale('.areas button:nth-child('+i+')').classList.contains('areaDone');
  assert(![1,2,3,4].some(areaDone));
  const desk=q=>findTale('.sentences').shadowRoot.querySelector(q);
  const tap=q=>desk(q).click();
  assert(!findTale('.sentences').hidden&&findTale('.page').hidden);
  assert.equal(desk('.trail [aria-current=step]').textContent,'نكتشف');
  assert.equal(desk('#sentence button').textContent,'My');
  tap('#toBook');
  assert(findTale('.lodge').classList.contains('readingBook'));
  assert.equal(desk('#lines .token').textContent,'One');
  tap('.token');assert(!desk('#definition').hidden);
  tap('#speed');assert.equal(desk('#speed').getAttribute('aria-pressed'),'true');
  tap('#readBook');
 `);
 await flush();
 assert.equal(mocking.voice.offset,run("bank('speech-slow').line0[0]"));
 const gardenMusic=mocking.media.findLast(x=>x.file==='tales/audio/garden.mp3');
 assert.equal(gardenMusic.volume,1.15*.10);
 async function advanceClip(){
  await flush();
  const src=mocking.voice;
  assert(src?.onended);
  const end=src.onended;src.onended=null;end();
  await flush();
 }
 run("tap('#readBook');tap('#auto');tap('#readBook')");
 for(let page=0,count=0;page<14;page++){
  const ids=run("[...desk('#lines').children].map(el=>el.id)");
  for(const id of ids){
   assert.equal(id,'row'+count++);
   if(page===0)await advanceClip();
  }
  if(page>0&&page<13)run("tap('#later')");
  if(page<13){
   await flush();
   assert.equal(mocking.voice.offset,run("bank('coach').turnPage[0]"));
   await advanceClip();
   if(!page)run("tap('#readBook');tap('#auto')");
  }else assert.equal(count,37);
 }
 assert.equal(gardenMusic.volume,1.15*.15);
 run(`
  tap('#closeBook');assert(!findTale('.lodge').classList.contains('readingBook'));
  assert.equal(desk('#sentence button').textContent,'My');
 `);
 const tasks=[['red'],['yousif'],['four'],['running'],['yousif'],['long'],['my','name','is','nadia'],[]];
 for(const [i,picks] of tasks.entries()){
  run("assert(!desk('#help').hidden&&!desk('#slow').hidden&&!desk('#action').classList.contains('replay'))");
  const step=run("desk('.trail [aria-current=step]').textContent");
  assert.equal(step,['نكتشف','نجرّب','نحكي'][Math.floor(i/3)]);
  run("tap('#action')");
  for(let n=0;n<8&&run("desk('#action span').textContent")!=='دورك';n++)await advanceClip();
  run("assert.equal(desk('#action span').textContent,'دورك');tap('#action')");
  await flush();
  if(i===0)run("assert(desk('.bows .drop'));tap('#toBook');tap('#closeBook');assert(desk('.bows .drop'))");
  if(i===1)run("assert(desk('.people .beacon'))");
  for(const key of picks){
   run(`tap('[data-pick="${key}"]')`);
   await flush();
  }
  if(!picks.length)run("tap('#action')");
  if(picks.length){
   assert.equal(run("desk('#next').cues||0"),i);
   await advanceClip();
   assert.equal(run("desk('#next').cues||0"),i);
   await advanceClip();
  }
  run("assert(desk('#slow').hidden&&desk('#help').hidden&&desk('#action').classList.contains('replay'))");
  assert.equal(run("desk('#next').cues"),i+1);
  assert.equal(run("desk('#station small').textContent"),'١٢٣٤٥٦٧٨'[i]+' / ٨');
  run("assert(desk('#pages button.done'));tap('#next')");
 }
 run(`
  assert(!desk('#finish').hidden&&!desk('#toExercises').hidden);
  assert.equal(JSON.stringify(data),beforeTale);
  assert(areaDone(1));tap('#againAll');assert(!areaDone(1));
  const shelfTabs=[...findTale('.areas').children];
  assert.equal(shelfTabs.length,4);
  [null,24,8,9].forEach((total,i)=>{
   const tile=shelfTabs[i].querySelector('.shelfIcon');
   tile.dispatchEvent(new document.defaultView.Event('click',{bubbles:true}));
   assert.equal(shelfTabs[i].getAttribute('aria-pressed'),'true');
   assert.equal(shelfTabs.filter(t=>t.getAttribute('aria-pressed')==='true').length,1);
   if(!i)return;
   if(i===1){assert(!findTale('.quest').hidden);return}
   if(i===3){assert(!findTale('.photoQuest').hidden);assert.equal(findTale('.pqStrip').children.length,9);return}
   assert.equal(findTale('.pageTotal').textContent,String(total));
  });
  assert(!desk('.audioSwitch')&&!findTale('.music'));
  clickTale('.areas button:nth-child(2)');
  assert.equal(findTale('.wSay').textContent,'red');
  clickTale('.wSlow');
 `);
 await flush();
 assert.equal(mocking.voice.offset,run("bank('study-slow').red[0]"));
 await advanceClip();
 const answers=['red','yousif','lina','karim','4','water','seed','yousif'];
 for(const [i,answer] of answers.entries()){
  run("clickTale('.wBody .wPrimary')");
  await flush();
  assert.equal(mocking.voice.offset,run(i<2?"bank('coach')."+(i?'tallHint':'bow')+"[0]":"bank('quest')[findTale('.wSay').textContent][0]"));
  if(!i){
   run("clickTale('[data-option=blue]');assert(findTale('.wTip').textContent);clickTale('.wHint');assert(findTale('.wGuide'))");
  }
  run(`clickTale('[data-option="${answer}"]');assert(findTale('.wTarget'));assert.equal(findTale('.wNext').cues||0,${i})`);
  await advanceClip();
  assert.equal(run("findTale('.wNext').cues||0"),i);
  await advanceClip();
  assert.equal(run("findTale('.wNext').cues"),i+1);
  run("clickTale('.wNext')");
 }
 run(`
  assert(areaDone(2)&&!areaDone(3));
  assert(!findTale('.wEnd').hidden);
  clickTale('.wEnd .wPrimary');assert.equal(findTale('.wSay').textContent,'red');
  clickTale('.wBody .wPrimary');clickTale('[data-option=red]');clickTale('.wNext');
  assert(!findTale('.wEnd .wPrimary'));
  clickTale('.wEnd .wAgain');clickTale('.wNext');clickTale('.wPrev');
  clickTale('.wChest');
  assert.equal(findTale('.wCollection').children.length,25);
  clickTale('.wTile:last-child');assert.equal(findTale('.wSay').textContent,'four');
  clickTale('.wTile:first-child');clickTale('.wPhonics');
  assert(findTale('.quest').hidden);
  assert.equal(JSON.stringify(data),beforeTale);
  console.log('PASS 8 word challenges, recorded prompts, slow voice, memory, retry, 25 illustrated cards and phonics.');
  assert.equal(findTale('.phonicHeading b').textContent,'red');
  assert(findTale('.phonicHeading .whole'));
  const soundPhase=()=>findTale('.phonics').dataset.phase;
  const partsForTest=()=>[...findTale('.breakdown').children].map(t=>t.dataset.sound);
  const pickPart=i=>clickTale('.breakdown button:nth-child('+(i+1)+')');
  assert.equal(soundPhase(),'intro');
 `);
 console.log('PASS 14 leaves, 37 lines, continuous slow reading, page sounds, music ducking, 3 stations, 8 challenges and next-button cues.');
 const sounds=run("bank('phonics')");
 const currentClip=()=>Object.keys(sounds).find(k=>sounds[k][0]===mocking.voice.offset);
 async function finishClip(k){
  await flush();
  assert.equal(currentClip(),k);
  assert(mocking.voice.onended,k);mocking.voice.onended();await flush();
 }
 await finishClip('introSounds');
 mocking.idleHint();await finishClip('start');
 for(let i=0;i<8;i++){
  const word=run("spec.deck["+i+"][0]");
  if(i)run("clickTale('.more')");
  for(const spelling of [false,true]){
   if(spelling){run("clickTale('.soundMode')");if(!i)await finishClip('introNames')}
   else run("clickTale('.soundAction')");
   const parts=Array.from(run("partsForTest()"));
   const key=s=>(spelling?'letter':'s_')+s;
   await finishClip(word);
   for(const s of parts)await finishClip(key(s));
   assert(run("findTale('.breakdown').classList.contains('joined')"));
   await finishClip(word);await finishClip('go');
   const left=new Set(parts);
   let first=true;
   while(left.size){
    const k=currentClip(),part=parts.find(p=>key(p)===k);
    assert(left.delete(part),k);
    const hint=spelling?'askName':part.length>1?'askGroup':'askSound';
    await finishClip(k);
    if(first){await finishClip(hint);await finishClip(k);first=false}
    assert.equal(typeof mocking.idleHint,'function');
    assert(run("findTale('.coach span').textContent.includes('انقر')"));
    assert.equal(run('soundPhase()'),'ask');
    if(!i&&left.size===1){
     run("clickTale('.soundAction')");await finishClip(k);
    }
    if(!i&&left.size===2){
     mocking.idleHint();await finishClip(hint);await finishClip(k);
     assert.equal(mocking.idleHint,null);
     run("clickTale('.soundAction')");await finishClip(k);
     assert.equal(mocking.idleHint,null);
     run("pickPart("+parts.findIndex(p=>p!==part)+")");
     await finishClip('slow');await finishClip(k+'-slow');
     run("clickTale('.assist')");await finishClip('two');await finishClip(k+'-slow');
     run("clickTale('.assist')");await finishClip('gold');await finishClip(k+'-slow');
     assert.equal(run("findTale('.clue').dataset.sound"),part);
     run("clickTale('.assist')");await finishClip(k+'-slow');
     assert.equal(mocking.idleHint,null);
    }
    run('pickPart('+parts.lastIndexOf(part)+')');
    await finishClip(k);if(!left.size)await finishClip('yes');
   }
   // The selected shelf button must not interrupt or restart this round.
   run("clickTale('.areas button:nth-child(3)');assert.equal(soundPhase(),'win')");
   const previousCues=run("findTale('.more').cues||0");
   await finishClip(word);assert.equal(run('soundPhase()'),'done');
   assert.equal(run("findTale('.more').cues"),previousCues+1);
   assert.equal(run("findTale('.soundStars').children.length"),new Set(parts).size);
   run("clickTale('.soundAction')");await flush();
   const replay=currentClip();
   assert(parts.some(p=>key(p)===replay));
   await finishClip(replay);assert.equal(typeof mocking.idleHint,'function');
   mocking.idleHint();
   await finishClip(spelling?'askName':replay.length>3?'askGroup':'askSound');
   await finishClip(replay);assert.equal(mocking.idleHint,null);
  }
 }
 run("assert(areaDone(3)&&!areaDone(4));clickTale('.prior');clickTale('.soundAction')");
 await flush();
 const staleSound=mocking.voice.onended;
 run("clickTale('.areas button:nth-child(4)')");
 staleSound();
 assert.equal(mocking.idleHint,null);
 console.log('PASS eight words, both modes, first instruction only, one idle reminder, replays, assistance and cancellation.');
 const voiceIs=async(name,k)=>{
  await flush();
  const [offset,duration]=run("bank('"+name+"')['"+k+"']");
  assert.equal(mocking.voice.offset,offset,k);assert.equal(mocking.voice.duration,duration,k)
 };
 const pictureRounds=[['seed','seed'],['long','lina'],['nine','nine'],['school','school'],['playground','playground'],['classroom','classroom'],['red','red'],['sister','lina'],['running','karim']];
 for(const [i,[word,answer]] of pictureRounds.entries()){
  assert(!run("findTale('.pqPrize')"));
  assert.equal(run("findTale('.pqBoard').querySelectorAll('.pqOption').length"),i<3||i===8?2:3);
  if(i>=6)run("assert(findTale('.pqGarden > svg'))");
  if(i===7){await voiceIs('pictures','who');await advanceClip()}
  await voiceIs('study',word);await advanceClip();
  if(!i){
   const delay=mocking.pictureTimer;assert.equal(typeof delay,'function');
   delay();await voiceIs('study-slow',word);await advanceClip();
   run("clickTale('[data-pic=water]')");await voiceIs('pictures','again');await advanceClip();await voiceIs('study-slow','seed');
   run("clickTale('[data-pic=water]')");await voiceIs('quest','seed');await advanceClip();
   mocking.pictureTimer();run("assert(findTale('[data-pic=seed].pqGlow'))");
  }
  if(i===4){run("clickTale('.pqHelp')");await voiceIs('pictures','playground')}
  run("clickTale('[data-pic="+answer+"]')");
  assert.equal(run("findTale('.pqPrize b').textContent"),word);
  assert.equal(run("findTale('.pqNext').cues||0"),i);
  await advanceClip();await voiceIs('study',word);
  assert.equal(run("findTale('.pqNext').cues||0"),i);
  await advanceClip();
  assert.equal(run("findTale('.pqNext').cues"),i+1);
  run("clickTale('.pqSlow')");await voiceIs('study-slow',word);
  run("clickTale('.pqNext')");
 }
 await voiceIs('pictures','album');
 run(`
  assert(areaDone(4));
  assert.equal(findTale('.pqGrid').children.length,9);
  clickTale('.pqGrid button:nth-child(4)');
 `);
 await voiceIs('study','school');
 run(`
  clickTale('.pqReview');assert.equal(findTale('.pqStrip').children.length,2);
  clickTale('[data-pic=seed]');clickTale('.pqNext');
  clickTale('[data-pic=playground]');clickTale('.pqNext');
  assert(!findTale('.pqReview'));assert.equal(JSON.stringify(data),beforeTale);
  clickTale('.pqAgain');clickTale('.pqNext');clickTale('.pqBack');
 `);
 await advanceClip();
 const idlePicture=mocking.pictureTimer;
 run("clickTale('.areas button:nth-child(1)')");
 assert.equal(mocking.pictureTimer,null);idlePicture();
 assert(run("findTale('.photoQuest').hidden"));
 console.log('PASS 9 picture rounds, spoken hints, delayed replay, album, selective review, leaving the room.');
 run(`
  clickTale('.direct');
  assert(!$('talesShell'));
  assert.equal(step,current().learn.length);
  assert.equal($('gardenQuest').getAttribute('src').split('?')[0],'quest/index.html');
 `);
 await require('./check_quest.cjs')(run);
 run("go('#lesson/1/2');assert(!$('talesShell')&&!$('gardenQuest'))");
 console.log('PASS 37 story lines, two audio speeds, four practice areas, page circles, hints, blending, exercise memory.');

 // Reproduce a slow fetch and an MP3 decoder reporting zero during successive seeks.
 for(const [route,trackName] of [['#lesson/1/5','comparison'],['#lesson/1/1','friendsTrack']]){
  run(`{
   const track=${trackName};
   go('${route}');
   const tabs=app.querySelectorAll('[data-scene]');
   const audio=media.at(-1);
   assert(!audio.src);
   audio.delayed=true;
   tabs[3].click();
   tabs[1].click();
   assert.equal(Number($('tutorSeek').value),track.parts[1]);
   assert.equal(tabs[1].getAttribute('aria-current'),'step');
  }`);
  await flush();
  run(`{
   const track=${trackName};
   const tabs=app.querySelectorAll('[data-scene]');
   const audio=media.at(-1);
   const check=i=>{
    assert.equal(Number($('tutorSeek').value),track.parts[i]);
    assert.equal(tabs[i].getAttribute('aria-current'),'step');
   };
   assert.equal(audio.target,track.parts[1]);
   audio.ontimeupdate();
   check(1);
   tabs[3].click();
   tabs[2].click();
   audio.ontimeupdate();
   audio.onpause();
   audio.onended();
   check(2);
   audio.confirm(0);
   check(2);
   assert.equal(audio.target,track.parts[2]);
   audio.confirm();
   assert(!audio.paused);
   audio.time+=2;audio.ontimeupdate();
   $('tutorReplay').click();
   check(2);
   audio.confirm();
   check(2);
   $('tutorPlay').click();
   assert(audio.paused);
   $('tutorSeek').value=track.parts[3];$('tutorSeek').oninput();
   audio.confirm();
   check(3);
   assert(audio.paused);
   $('tutorPlay').click();
   assert(!audio.paused);
   assert(!$('musicToggle'));lessonMusic.toggle(true);check(3);
   assert(!$('musicToggle'));lessonMusic.toggle(true);check(3);
   audio.time=0;audio.ontimeupdate();
   check(3);
   assert(audio.seeking);
   audio.confirm();
   assert(!audio.paused);
   const gate=tutorLessons['${route.slice(8)}'].questions[0];
   audio.time=gate.at+.02;audio.ontimeupdate();
   assert(audio.paused);
   assert.equal(Number($('tutorSeek').value),gate.at);
   assert(!audio.seeking);
   app.querySelector('[data-word="'+gate.answer+'"]').click();
   assert(!audio.paused);
   assert.equal(tabs[3].getAttribute('aria-current'),'step');
   tabs[1].click();check(1);
   $('tutorPlay').click();
   audio.confirm();
   assert(audio.paused);
   check(1);
   go('#unit/1/lessons');
   assert.equal(localAudio.size,0);
  }`);
 }
 run("go('#lesson/1/5');media.at(-1).blockBlob=true;app.querySelectorAll('[data-scene]')[2].click()");
 await flush();
 run(`
  assert.equal(media.at(-1).src,'explain/comparison.mp3');
  assert(!media.at(-1).paused);
  assert.equal(media.at(-1).currentTime,comparison.parts[2]);
 `);
 run("go('#lesson/1/5');$('tutorSkip').click()");
 await flush();
 assert.equal(localAudio.size,0);
 console.log('PASS slow loads, rapid scene changes, stale media events, replay, question holds, pause during seek, disposal.');
}
test().catch(error=>{console.error(error);process.exitCode=1});
