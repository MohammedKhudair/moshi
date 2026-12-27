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
create()
run(`
const go=h=>{location.hash=h;route()};
go('#unit/2/lessons')
assert.equal(app.querySelectorAll('.filmTicket').length,1);
go('#lesson/2/8');
assert($('stage'))
function checkNavigation(){
 const movie=app.querySelector('.movie');
 const nav=movie.lastElementChild;
 assert(nav.classList.contains('movieNav'));
 assert(nav.contains($('filmPrev'))&&nav.contains($('filmNext')));
 assert(!app.querySelector('.movieBody').contains(nav));
 assert(app.querySelector('.movieProjection').contains($('movieTime')));
}
const checkPlay=()=>media.filter(a=>!a.paused).length
let words=0
for(let i=0;i<4;i++){
 checkNavigation();
 let v=media.at(-1)
 assert.equal(checkPlay(),1)
 assert.equal(v.src,'cinema/act'+(i+1)+'.mp3')
 assert(!$('musicToggle'));lessonMusic.toggle(true)
 assert(lessonMusic.muted())
 assert(!$('musicToggle'));lessonMusic.toggle(true)
 assert(!lessonMusic.muted())
 assert(!$('filmAr').hidden)
 $('showAr').click()
 assert($('filmAr').hidden);
 $('showAr').click()
 assert(!$('filmAr').hidden)
 $('readAlone').click();assert(v.muted)
 $('readAlone').click();assert(!v.muted)
 v.onplaying()
 for (const line of lionScenes[i].lines){
  assert.equal(line.times.length,line.en.split(' ').length*2)
  for(let j=0;j<line.times.length;j+=2){
    const t=(line.times[j]+line.times[j+1])/2;
    assert(line.times[j]<line.times[j+1]&&t<lionScenes[i].ms)
    $('movieTime').value=t;
    $('movieTime').oninput()
    const w=$('sentence').querySelector('.lit');
    assert(w,line.en)
    assert.equal(w.textContent,line.en.split(' ')[j/2])
    w.click()
    assert(v.paused)
    assert(!$('wordHint').textContent.includes('undefined'))
    $('playScene').click()
    assert(!v.paused)
    words++;
  }
 }
 v.onended();assert.equal(checkPlay(),0)
 if(i===3)assert(!$('filmMoral').hidden)
 $('replayScene').click();assert.equal(v.currentTime,0)
 if(i===2){
  $('filmPrev').click();assert.equal(step,2)
  go('#lesson/2/8');assert.equal(step,5)
 }
 $('filmNext').click();
}
assert.equal(step,9);assert(quiz&&!learn);assert.equal(data.stars[7],1)
assert.equal(checkPlay(),0)
app.querySelector('[data-do="prev"]').click();
assert($('stage'));assert.equal($('filmNext').textContent,'ابدأ التمارين')
$('filmNext').click();assert.equal(step,9)
go('#lesson/2/8');assert(!$('stage'))
go("#lesson/2/8/cinema");assert.equal(step,0);assert.equal(data.pos[7],9);assert($("stage"));
go('#unit/1/lessons')
assert.equal(app.querySelectorAll('.filmTicket').length,1);
go('#lesson/1/8')
const cmd=name=>app.querySelector('[data-do="'+name+'"]');
assert(!$('filmAr').hidden)
$('showAr').click()
for(let i=0;i<2;i++){
  checkNavigation();
  assert.equal(media.at(-1).src,'cinema/school'+(i+1)+'.mp3')
  assert($('filmAr').hidden)
  if(i===1){
   assert.equal($('filmNext').textContent,'صمّم ملصقك');
   $('filmPrev').click();assert.equal(step,0);
   $('filmNext').click();assert.equal(step,1);
   checkNavigation();
   $('showAr').click()
  }
  const v=media.at(-1)
  v.onplaying()
  for(const line of schoolScenes[i].lines){
    assert.equal(line.times.length,line.en.split(' ').length*2)
    for(let j=0;j<line.times.length;j+=2){
      const t=(line.times[j]+line.times[j+1])/2
      assert(line.times[j]<line.times[j+1]&&t<schoolScenes[i].ms)
      $('movieTime').value=t
      $('movieTime').oninput()
      const w=$('sentence').querySelector('.lit')
      assert.equal(w.textContent,line.en.split(' ')[j/2])
      assert.equal($('filmAr').textContent,line.ar)
      w.click()
      assert(v.paused)
      assert(!$('wordHint').textContent.includes('undefined'))
      $('playScene').click()
      words++;
    }
  }
  v.onended()
  $('filmNext').click()
}
assert.equal(step,6);assert(learn.project&&!$('stage'))
assert.equal(document.querySelectorAll('.rule').length,10)
assert($('makePoster').disabled)
cmd('prev').click()
assert($('stage'));assert(!$('filmAr').hidden)
$('filmNext').click()
cmd('themePoster/1').click();cmd('stampPoster/2').click()
assert($('proof').querySelector('.paper1'))
assert.equal(cmd('stampPoster/2').getAttribute('aria-pressed'),'true')
for(let j=0;j<5;j++)cmd('activityHelp').click()
assert.equal(data.poster.length,5)
assert(!cmd('makePoster').disabled)
cmd('rule/8').click();assert(!data.poster.includes(8))
cmd('rule/0').click();assert(cmd('makePoster').disabled)
cmd('rule/8').click();assert(data.poster.includes(8))
go('#lesson/1/8')
assert.equal(step,6);assert.equal(data.paper,1);assert.equal(data.stamp,2)
assert.equal($('proof').querySelectorAll('li:not(.emptyRule)').length,5)
cmd('makePoster').click()
assert.equal($('exhibit').querySelectorAll('.schoolPoster.paper1 li').length,5)
assert(!$('musicToggle'))
assert(player.src.includes('celebrate.mp3'))
cmd('editPoster').click()
assert(!($('exhibit')))
cmd('makePoster').click()
cmd('print').click()
cmd('next').click()
assert.equal(step,7);assert(quiz&&!learn);assert.equal(data.stars[7],1)
go('#lesson/1/8/studio')
assert.equal(step,0);assert.equal(data.pos[7],7);assert(!$('filmAr').hidden)
$('showAr').click()
go('#lesson/2/8/cinema')
assert(!$('filmAr').hidden)
go('#lesson/1/7');assert(!$('stage'))
go('#lesson/2/7');assert(!$('stage'))
go('#tests/1');assert(!$('stage'))
go('#tests/2');assert(!$('stage'))
console.log(words,'words, voice, 6 scenes, translation, music, glossary, poster, end, resume, exit PASS')
`)
run(`
go('#unit/3/lessons');
assert.equal(app.querySelectorAll('.filmTicket').length,1);
go('#unit/3/words');assert.equal(wordList.length,88);
const assetsOk=()=>app.querySelectorAll('img').forEach(el=>assert(fs.existsSync('dist/'+el.getAttribute('src')),el.getAttribute('src')));
assetsOk();
for(let n=0;n<8;n++){
 go('#lesson/3/'+(n+1));
 assert(!$('tutor'));
 if(n===1){for(let i=0;i<6;i++)cmd("drink/"+i).click();assert.equal(app.querySelectorAll(".drinkTray [aria-pressed=true]").length,5);cmd("drink/0").click();cmd("drink/5").click()}
 for(const c of current().learn){
  if(c.project)continue;
  assert(speech[c.e]!=null,c.e);
  assert(fs.existsSync('dist/assets/'+c.art+'.svg'),c.art)
 }
 if(n===7){
  for(const [j,scene] of inviteScenes.entries()){
   checkNavigation();
   const audio=media.at(-1);
   assert.equal(audio.playbackRate,.70);assert.equal($('movieClock').textContent,j?'0:00 / 0:17':'0:00 / 0:18');
   assert.equal(audio.src,'cinema/invite'+(j+1)+'.mp3');
   assert($('fairFlags'));assert(!$('filmAr').hidden);
   for(const line of scene.lines){
    audio.currentTime=(line.times[0]+line.times[1])/2000;
    $('movieTime').value=audio.currentTime*1000;$('movieTime').oninput();
    assert.equal($('filmAr').textContent,line.ar);
    for(const b of $('sentence').children)b.click();
   }
   $('filmNext').click()
  }
  assert($('inviteDone').disabled);
  for(let j=0;j<4;j++)cmd('activityHelp').click();
  assert(!$('inviteDone').disabled);
  cmd('previewInvite').click();assert($('exhibit'));
  cmd('editPoster').click();cmd('previewInvite').click();
  cmd('print').click();cmd('next').click();assert(quiz);
 }
 for(const [j,c] of lessons[n].quiz.entries()){
   step=lessons[n].learn.length+j;showStep();assetsOk();
   if(c.e)assert(speech[c.e.replace('___',c.correct)]!=null,c.e);
   if(c.correct){
    assert(speech[answerVoice(c)]!=null,answerVoice(c));
    assert.equal(new Set(order).size,order.length);
    cmd('activityHelp').click();cmd('answer/'+order.indexOf(c.correct)).click();assert(correct)
   }else if(c.words){
    for(const w of c.words)cmd('activityHelp').click();
    cmd('verify').click();assert(correct,c.e);
   }else{
    for(const p of c.pairs)cmd('activityHelp').click();
    assert(correct)
   }
 }
}
for(const [id] of openDay.games){
 go('#games/3/'+id);assetsOk();
 if(id==='memory'){cmd('activityHelp').click();continue}
 for(let j=1;j<=5;j++){
  assetsOk();assert(speech[clue]!=null,clue);
  cmd('activityHelp').click();cmd('picture/'+target).click();assert(correct);
  cmd('another').click()
 }
 assert.equal(gameScore,5)
}
go('#tests/3');assert.equal(exam.questions.length,12)
go('#awards/3');assert(app.querySelector('.diploma'));assetsOk()
console.log('Open Day: lessons, practice, help, invitation, games, test, certificate PASS');
`)
run(`
go('#unit/4/lessons');assetsOk();
assert.equal(lessons.length,4);
assert.equal(app.querySelectorAll('.filmTicket').length,1);
go('#unit/4/words');assetsOk();assert.equal(wordList.length,79);
for(let i=0;i<wordList.length;i++){
 go('#learn/4/'+(i+1));assetsOk();assert(app.querySelector('.lexStart'));
}
assert.equal(lessons.reduce((n,l)=>n+l.quiz.length,0),43);
for(let n=0;n<4;n++){
 go('#lesson/4/'+(n+1));assert(!$('tutor'));
 if(n===3){
  for(const [j,scene] of trekScenes.entries()){
   checkNavigation();
   const audio=media.at(-1);
   assert.equal(audio.playbackRate,.85);assert(audio.preservesPitch);
   assert.equal(audio.src,'cinema/trek'+(j+1)+'.mp3');
   assert(fs.existsSync('dist/cinema/canopy'+(j+1)+'.mp3'));
   assert(!$('filmAr').hidden);
   for(const line of scene.lines){
    for(let k=0;k<line.times.length;k+=2){
     $('movieTime').value=(line.times[k]+line.times[k+1])/2;
     $('movieTime').oninput();
     assert.equal($('filmAr').textContent,line.ar);
     assert.equal($('sentence').querySelector('.lit').textContent,line.en.split(' ')[k/2]);
     $('sentence').children[k/2].click();
     assert.equal(media.at(-1).playbackRate,.85);
     assert($('wordHint').textContent);
    }
   }
   $('filmNext').click();
  }
  assert($('jungleBoard'));cmd('prev').click();assert($('stage'));$('filmNext').click();
  cmd('next').click();assert(quiz);assert(!$('jungleBoard'));
 }else{
  for(const [i,c] of current().learn.entries()){
   step=i;showStep();assetsOk();
   if(c.corrections){
    const buttons=app.querySelectorAll('.revMistake');
    assert.equal(buttons.length,9);
    for(const button of buttons){button.click();assert.equal(button.textContent,button.dataset.word);assert(speech[button.textContent]!=null,button.textContent)}
    assert($('correctionCount').textContent.includes('أحسنت'));continue;
   }
   assert(speech[c.e]!=null,c.e);cmd('read').click();
   for(const btn of app.querySelectorAll('.revSay')){
    assert(speech[btn.textContent]!=null,btn.textContent);btn.click();
   }
  }
 }
 for(const [j,c] of lessons[n].quiz.entries()){
   step=lessons[n].learn.length+j;showStep();assetsOk();
   if(c.e)assert(speech[c.e.replace('___',c.correct)]!=null,c.e);
   if(c.correct){
    assert(speech[answerVoice(c)]!=null,answerVoice(c));
    assert.equal(new Set(order).size,order.length);
    cmd('activityHelp').click();cmd('answer/'+order.indexOf(c.correct)).click();assert(correct)
   }else if(c.words){
    for(const w of c.words)cmd('activityHelp').click();
    cmd('verify').click();assert(correct,c.e);
   }else{
    for(const p of c.pairs)cmd('activityHelp').click();
    assert(correct)
   }
 }
}
for(const [id] of revision.games){
 go('#games/4/'+id);assetsOk();
 if(id==='memory'){cmd('activityHelp').click();continue}
 if(id==='jungle'){
  for(const im of app.querySelectorAll('image'))assert(fs.existsSync('dist/'+im.getAttribute('href')),im.getAttribute('href'));
  continue;
 }
 for(let j=1;j<=5;j++){
  assetsOk();assert(speech[clue]!=null,clue);
  cmd('activityHelp').click();cmd('picture/'+target).click();assert(correct);
  cmd('another').click()
 }
 assert.equal(gameScore,5)
}
go('#tests/4');assert.equal(exam.questions.length,12);
for(let i=0;i<4;i++)assert.equal(exam.questions.filter(([n])=>n===i).length,3);
go('#awards/4');assert(app.querySelector('.diploma'));assetsOk();
console.log('Revision: four lessons, 43 exercises, 9 corrections, timing, help, games, test, certificate PASS');
`)
run(`
go('#unit/5/lessons');assetsOk();assert.equal(lessons.length,8);
assert.equal(app.querySelectorAll('.filmTicket').length,1);
assert.equal(lessons.reduce((n,l)=>n+l.quiz.length,0),88);
go('#unit/5/words');assetsOk();assert.equal(wordList.length,100);
for(let i=0;i<wordList.length;i++){
 go('#learn/5/'+(i+1));assetsOk();assert(app.querySelector('.lexStart'));
 assert(!app.textContent.includes('undefined'));
}
function completeTripQuestion(c){
 assetsOk();
 if(c.e)assert(speech[c.e.replace('___',c.correct)]!=null,c.e);
 if(c.correct){
  assert(speech[answerVoice(c)]!=null,answerVoice(c));
  assert.equal(new Set(order).size,order.length);
  if(c.translation){
   cmd('translate').click();assert.equal($('arabicPrompt').textContent,c.translation);
  }
  cmd('activityHelp').click();cmd('answer/'+order.indexOf(c.correct)).click();assert(correct);
 }else if(c.words){
  for(const w of c.words)cmd('activityHelp').click();
  cmd('verify').click();assert(correct,c.e);
 }else{
  for(const p of c.pairs)cmd('activityHelp').click();
  assert(correct);
 }
}
for(let n=0;n<8;n++){
 go('#lesson/5/'+(n+1));assert(!$('tutor'));assert.equal(li,n);
 if(n===7){
  for(const [j,scene] of ramiScenes.entries()){
   checkNavigation();
   const audio=media.at(-1);
   assert.equal(audio.playbackRate,.85);assert(audio.preservesPitch);
   assert.equal(audio.src,'cinema/rami'+(j+1)+'.mp3');
   assert(fs.existsSync('dist/cinema/journey'+(j+1)+'.mp3'));
   assert(!$('filmAr').hidden);
   for(const line of scene.lines){
    for(let k=0;k<line.times.length;k+=2){
     $('movieTime').value=(line.times[k]+line.times[k+1])/2;
     $('movieTime').oninput();
     assert.equal($('filmAr').textContent,line.ar);
     assert.equal($('sentence').querySelector('.lit').textContent,line.en.split(' ')[k/2]);
     $('sentence').children[k/2].click();
     assert.equal(media.at(-1).playbackRate,.85);
     assert($('wordHint').textContent);assert(!$('wordHint').textContent.includes('undefined'));
    }
   }
   $('filmNext').click();
  }
  assert(quiz);assert(!$('stage'));cmd('prev').click();assert($('stage'));$('filmNext').click();
 }else{
  for(const c of current().learn){
   assert.equal(learn,c);assetsOk();
   assert(!app.textContent.includes('undefined'));
   if(c.riverFix){
    const fixes=app.querySelectorAll('.revMistake');assert.equal(fixes.length,4);
    for(const fix of fixes){fix.click();assert(speech[fix.textContent]!=null,fix.textContent)}
    assert($('riverCount').textContent.includes('أحسنت'));
   }else{
    assert(speech[c.e]!=null,c.e);cmd('read').click();
    if(c.art==='poll'){
     cmd('poll/1').click();assert($('tripSum').textContent.includes('30'));
     cmd('poll/0').click();assert($('tripSum').textContent.includes('15'));
    }
    if(c.art==='prices:0')assert(app.querySelector('.tripTotal').textContent.includes('5,000'));
    if(c.art==='basket'){
     cmd('cartAdd/5').click();cmd('cartAdd/5').click();assert($('tripBill').textContent.includes('أحسنت'));
     cmd('cartAdd/0').click();assert($('tripBill').textContent.includes('لا يكفي'));
     cmd('cartMinus/5').click();assert($('tripBill').textContent.includes('3,000'));
    }
   }
   cmd('next').click();
  }
 }
 for(const c of lessons[n].quiz){
  assert.equal(quiz,c);
  completeTripQuestion(c);cmd('next').click();
 }
 assert.equal(data.stars[n],3);
}
assert.equal(total(),24);
for(const [id] of trip.games){
 go('#games/5/'+id);assetsOk();
 if(id==='memory'){cmd('activityHelp').click();continue}
 for(let j=1;j<=5;j++){
  assetsOk();assert(speech[clue]!=null,clue);
  cmd('hear').click();cmd('activityHelp').click();
  assert(cmd('picture/'+target).classList.contains('hintPulse'));
  cmd('picture/'+target).click();assert(correct);cmd('another').click();
 }
 assert.equal(gameScore,5)
}
go('#tests/5');assert.equal(exam.questions.length,12);
for(let i=0;i<12;i++){completeTripQuestion(quiz);cmd('next').click()}
assert(app.querySelector('.testResult'));
go('#awards/5');assert(app.querySelector('.diploma'));assetsOk();
go('#lesson/5/8/cinema');assert($('stage'));go('#unit/5/lessons');
console.log('School trip: 8 lessons, 88 exercises, chart, shop, corrections, narration, 4 games, test and diploma PASS');
`)
run(`
(async()=>{
 go('#games/4/jungle');
 const flush=async()=>{for(let i=0;i<12;i++)await Promise.resolve()};
 const random=Math.random;
 for(const [die,to] of [[3,12],[5,6],[6,12],[2,25],[5,30]]){
  Math.random=()=>(die-.5)/6;
  $('rollDie').click();Math.random=random;
  await flush();assetsOk();
  $('trailHelp').click();
  const right=app.querySelector('.trekOptions .hintPulse');
  assert(right);assert(speech[right.textContent]!=null,right.textContent);
  $('trailListen').click();assert.equal(player.playbackRate,.85);
  right.click();assert(right.disabled);
  $('trailContinue').click();await flush();
  assert.equal($('trailPosition').textContent,to+' / 30');
 }
 assert($('againTrail'));$('againTrail').click();assert.equal($('trailPosition').textContent,'1 / 30');
 go('#lesson/4/4/jungle');assert($('stage'));
 console.log('Revision: roll, listen, hints, ladders, snake, finish and replay PASS');
})()`).catch(e=>{console.error(e);process.exitCode=1})
