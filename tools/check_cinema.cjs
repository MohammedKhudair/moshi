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
 $('musicToggle').click()
 assert(lessonMusic.muted())
 $('musicToggle').click()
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
