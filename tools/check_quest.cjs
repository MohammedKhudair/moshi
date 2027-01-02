// Called by check_explain.cjs at the hand-off from Moshi's practice room.
const {parseHTML}=require('linkedom')
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const source=f=>fs.readFileSync('dist/quest/'+f,'utf8')
const html=source('index.html')
const bank=JSON.parse(source('audio/guide-emma.json'))
const flush=()=>new Promise(resolve=>setImmediate(resolve))
async function mount(parentRun){
 const {document,window}=parseHTML(html)
 const frame=parentRun("$('gardenQuest')")
 assert(frame)
 const child={parent:parentRun('window'),addEventListener(){},scrollTo(){}}
 Object.defineProperty(frame,'contentWindow',{value:child,configurable:true})
 const ctx=vm.createContext({
   document,window:child,assert,structuredClone,performance,navigator:{},console,scrollX:0,scrollY:0,
   matchMedia:()=>({matches:true}),ResizeObserver:class{observe(){}},
   setTimeout:fn=>fn(),requestAnimationFrame:fn=>fn(),cancelAnimationFrame(){},
   fetch:async f=>({text:async()=>source(f),json:async()=>JSON.parse(source(f))})
 })
 document.fonts={ready:Promise.resolve()}
 const dialog=document.getElementById('dialog')
 dialog.showModal=()=>dialog.open=true
 dialog.close=()=>dialog.open=false
 const run=code=>vm.runInContext(code,ctx)
 for(const [_,path] of html.matchAll(/<script[^>]+src="([^"?]+)/g)){
   if(path==='sound.js'){
    ctx.sound={load(){},unlock(){},stop(){},mix(){},fx(){},async speak(keys){
     ctx.lastSpeech=[].concat(keys).filter(Boolean).join(',')
     for(const k of [].concat(keys).filter(Boolean))assert(bank[k]||['garden-award','slow'].includes(k),k)
     return true
    }}
   }else vm.runInContext(source(path),ctx,{filename:path})
 }
 document.dispatchEvent(new window.Event('DOMContentLoaded'))
 await flush()
 run("assert($('.questionCard, .finale')); const hit=a=>{const b=$('[data-act='+a+']');assert(b&&!b.disabled,a);b.click()}")
 return run
}
module.exports=async function check(parentRun){
 let run=await mount(parentRun)
 const music=run('host.music.name')
 async function finishStep(){
  await flush()
  run("assert(finished&&!waiting);hit('next')")
 }
 async function resume(done,total=7){
  run("$('#menu').click();assert(dialog.open);hit('leave')")
  parentRun(`assert.equal(location.hash,'#unit/1/lessons');route();{
    const card=app.querySelector('.gardenCard');
    assert.equal(card.querySelectorAll('a,button').length,2);
    const cover=card.querySelector('.gardenCover');
    assert.equal(cover.getAttribute('href'),'#lesson/1/1');
    const saved=JSON.stringify(data.gardenQuest.checkpoint);
    go(cover.getAttribute('href'));
    assert($('tutor')&&!$('gardenQuest'));
    go('#unit/1/lessons');
    assert.equal(JSON.stringify(data.gardenQuest.checkpoint),saved);
    const q=app.querySelector('.gardenCard .questShortcut');
    assert.equal(q.textContent.trim(),'أكمل تماريني');
    const bar=q.querySelector('[role="progressbar"]');
    assert.equal(+bar.getAttribute('aria-valuenow'),${done});
    assert.equal(+bar.getAttribute('aria-valuemax'),${total});
    assert.equal(bar.firstElementChild.style.width,(${done}/${total}*100)+'%');
    go(q.getAttribute('href'));assert(!$('tutor')&&$('gardenQuest'));
  }`)
  run=await mount(parentRun)
  assert.equal(run('host.music.name'),music)
 }
 async function solve(index){
  run("assert.equal(num,"+index+");$('.option[data-choice=\"'+q.options.indexOf(q.right)+'\"]').click()")
  await finishStep()
 }
 run("assert.equal(num,0);$('.option').click();hit('memory');assert(dialog.open);assert($('.memoryText').textContent.includes('nine'));hit('return');assert.equal(attempts,1)")
 await solve(0)
 run("hit('help')")
 for(let i=1;i<5;i++)await solve(i)
 run(`const match=i=>$$('[data-pair="'+i+'"]');match(0)[0].click();assert(match(0)[0].classList.contains('selected'));match(0)[0].click();assert(!selected);match(0)[1].click();match(0)[0].click();match(1)[0].click()`)
 await resume(5)
 run(`assert.equal(num,5);assert.equal(matched.length,1);assert.equal(selected.dataset.pair,'1');$('.t1[data-pair="1"]').click();$$('[data-pair="2"]').forEach(b=>b.click())`)
 await finishStep()
 run("$$('.pool button').find(b=>b.textContent==='Yousif').click()")
 await resume(6)
 run("assert.equal(picked[0],'Yousif');for(const w of words.slice(1))$$('.pool button').find(b=>b.textContent===w).click();hit('verify')")
 await finishStep()
 run("assert.equal(lastSpeech,'garden-award');assert($('.ribbon'));assert.equal($('.finalActions').children.length,2);hit('revisit');assert.equal(route.length,2)")
 assert.equal(run('host.music.name'),music)
 await solve(0)
 await resume(1,2)
 await solve(1)
 run("assert.equal(lastSpeech,'cheer5');assert.equal($('.finalActions').children.length,1);hit('continue')")
 parentRun(`assert.equal(location.hash,'#unit/1/lessons');route();{
   assert(app.querySelector('.gardenDone'));
   assert.equal(data.stars[0],3);
   assert.equal(data.gardenQuest.checkpoint,null);
   assert.equal(app.querySelectorAll('.gardenCard a,.gardenCard button').length,2);
   const replay=app.querySelector('.gardenCard .questShortcut');
   assert.equal(replay.textContent.trim(),'أعيد التمارين');
   assert(!replay.querySelector('.meter'));
   go(replay.getAttribute('href'));
 }`)
 run=await mount(parentRun)
 assert.notEqual(run('host.music.name'),music)
 parentRun(`assert.equal(window.MoshiQuest.cardAction().done,0)`)
 run("$('.option[data-choice=\"'+q.options.indexOf(q.right)+'\"]').click()")
 parentRun("assert.equal(window.MoshiQuest.cardAction().done,1)")
 await finishStep()
 for(let i=1;i<5;i++)await solve(i)
 run("for(const i of [0,1,2]) $$('[data-pair='+i+']').forEach(b=>b.click())")
 await finishStep()
 run("for(const w of words)$$('.pool button').find(b=>b.textContent===w).click();hit('verify')")
 await finishStep()
 run("assert.equal(lastSpeech,'garden-award');assert.equal($('.finalActions').children.length,1);assert(!$('.memory'));assert(!dialog.open);assert(!priority().length);last=qs.map((_,num)=>({num,attempts:1}));assert.equal(priority().length,3)")
 console.log('PASS 7 exercises, memory, hints, partial pairs and order resume, selective review, independent run, badge and unit return.')
}
