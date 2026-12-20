// Run from the repository root under Node with linkedom installed as a development dependency.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const {parseHTML}=require('linkedom');
const html=fs.readFileSync('dist/index.html','utf8');
const sourceNames=[...html.matchAll(/script defer src="(.*?)"/g)].map(match=>match[1].split('?')[0]);
const disk={};
const mocking={console,assert,fs,matchMedia:()=>({matches:false}),location:{hash:'#home'},addEventListener(){},window:{scrollTo(){},print(){}},localStorage:{getItem(k){return disk[k]},setItem(k,t){disk[k]=t}},Audio:class{play(){assert(fs.existsSync('dist/'+this.src.split('?')[0]),this.src);return Promise.resolve()}pause(){}},setTimeout:fn=>fn(),clearTimeout(){},requestAnimationFrame:fn=>fn()};
let context;
function create(){
 const {document,window}=parseHTML(html);
 document.fullscreenEnabled=true;
 document.documentElement.requestFullscreen=()=>{document.fullscreenElement=document.documentElement;document.dispatchEvent(new window.Event('fullscreenchange'))};
 document.exitFullscreen=()=>{document.fullscreenElement=null;document.dispatchEvent(new window.Event('fullscreenchange'))};
 window.HTMLElement.prototype.scrollIntoView=()=>{};
 window.HTMLElement.prototype.focus=()=>{};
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
mocking.Audio=class {
 constructor(){this.currentTime=0;this.paused=true;mocking.media.push(this)}
 play(){assert(fs.existsSync('dist/'+this.src.split('?')[0]),this.src);this.paused=false;return Promise.resolve()}
 pause(){this.paused=true}
}
const audioEvents=[],loads=[];
const ctx=mocking.window.AudioContext=class{
 state='running'
 currentTime=1
 createGain(){
  return {gain:{setTargetAtTime(v){audioEvents.push(v)}},connect(){},disconnect(){audioEvents.push('cut')}}
 }
 decodeAudioData(bytes){assert(bytes.length>300000);return Promise.resolve(bytes)}
 createBufferSource(){return {connect(){},disconnect(){},start(){assert(this.loop);audioEvents.push('start')},stop(){audioEvents.push('stop')}}}
}
mocking.AbortController=AbortController;
mocking.fetch=async file=>{
 loads.push(file)
 return {ok:true,arrayBuffer:async()=>fs.readFileSync('dist/'+file)}
}
mocking.Audio.prototype.play=function(){
 assert(fs.existsSync('dist/'+this.src));
 this.paused=false;
 this.onplaying?.();
 return Promise.resolve();
};
mocking.Audio.prototype.pause=function(){
 if(!this.paused){this.paused=true;this.onpause?.()}
};
create();
run(`
 effectsEnabled=false;
 const go=h=>{location.hash=h;route()};
 go('#unit/1/lessons');
 data.pos[4]=3;
 go('#lesson/1/5');
 const v=media.at(-1), jumpTo=t=>{v.currentTime=t;v.ontimeupdate()};
 assert.equal(v.playbackRate,.84);
 assert(!v.paused);
 assert.equal($('tutorWords').lang,'ar');
 assert.equal(app.querySelectorAll('[data-scene]').length,4);
 assert.equal($('tutorTask').hidden,true);
`);
setImmediate(()=>{
 assert.equal(loads.at(-1),'music/pages.mp3');
 assert.equal(audioEvents.at(-1),.067 * 10**(6/20));
 run("$('tutorPlay').click()");
 assert.equal(audioEvents.at(-1),0);
 run("$('tutorPlay').click()");
 assert.equal(audioEvents.at(-1),.067 * 10**(6/20));
 run(`
  $('musicToggle').click();
  assert(lessonMusic.muted());
  assert(!v.paused);
  $('musicToggle').click();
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
  v.paused=true;v.onended();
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
  assert.equal(f.src,'explain/friends.mp3');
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
   assert.equal(f.currentTime,q.at);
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
  f.paused=true;f.onended();
  assert.equal($('tutorHint').textContent,introSpec.goodbye);
  assert.equal(JSON.stringify(data),oldProgress);
  $('tutorReplay').click();
  assert.equal(f.currentTime,friendsTrack.parts[3]);
  setTime(78);
  assert(f.paused);
  assert.equal(f.currentTime,friendsTrack.gates[0]);
  $('tutorSkip').click();
  assert($('studyContent')&&!$('tutor'));
  assert.equal(li,0);
  console.log('PASS',words,'words, two independent checkpoints, English highlights, resume and replay.');
  console.log('PASS',n,'words, four scenes, pause, music, replay, quiz, progress, exit and fallback.');
 `);
});
