// Run from repository root with linkedom 0.18 installed for DOM unit tests.
const {parseHTML}=require('linkedom'),fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync('dist/tales/'+f,'utf8')
const {document,HTMLElement,SVGElement}=parseHTML('<html><body><main></main></body></html>')
const rect={x:0,y:0,width:390,height:195,left:0,top:0}
HTMLElement.prototype.getBoundingClientRect=()=>rect
SVGElement.prototype.getScreenCTM=()=>({scale:390/1080})
class Point{constructor(x,y){this.x=x;this.y=y}matrixTransform(m){return new Point(this.x*m.scale,this.y*m.scale)}}
class Observer{observe(){}disconnect(){}}
let active,ctx,frame,log=[],storage={}
class AudioContext{
 constructor(){ctx=this;this.state='running';this.currentTime=0}
 resume(){return Promise.resolve()}close(){return Promise.resolve()}
 decodeAudioData(name){return Promise.resolve(name)}
 createBufferSource(){return {connect(){},disconnect(){},start(_,from,length){active=this;this.from=from;this.duration=length;log.push(this.buffer)},stop(){if(this===active)active=null}}}
}
class Audio{play(){return Promise.resolve()}pause(){}}
const w={AudioContext,addEventListener(){}}
const scope={
 document,window:w,Audio,app:document.querySelector('main'),console,AbortController,DOMPoint:Point,
 navigator:{userActivation:{isActive:true}},ResizeObserver:Observer,MutationObserver:Observer,
 matchMedia:()=>({matches:false}),requestAnimationFrame:f=>{frame=f;return 1},cancelAnimationFrame(){frame=null},
 localStorage:{getItem:k=>storage[k],setItem:(k,v)=>storage[k]=v},
 fetch:async url=>{let f=url.split('?')[0].slice(6);assert(fs.existsSync('dist/tales/'+f),f);return {ok:true,text:async()=>read(f),arrayBuffer:async()=>f}},
 screenButton:()=>'<button></button>',icon:()=>'',stop(){},lessonMusic:{muted:()=>false,stop(){},start(){}},
 setTimeout:(fn,ms)=>setTimeout(fn,ms===530||ms===1000?10:ms),clearTimeout
}
vm.createContext(scope)
for(const name of ['friends','garden','sounds','shelf','magic','player'])vm.runInContext(read(name+'.js'),scope,{filename:name+'.js'})
const tales=vm.runInContext('moshiTales',scope)
const {rows,starts,key}=vm.runInContext('friendsTale',scope)
const map=name=>JSON.parse(read('audio/'+name+'.json'))
const words=map('study'),extras=map('story-help')
const story=map('story'),ar=map('story-ar')
for(const bank of ['story','story-ar','story-slow','story-ar-slow']){
 const lines=map(bank)
 assert.equal(Object.keys(lines).length,rows.length)
 let end=0
 rows.forEach((row,i)=>{
  const [at,len,t]=lines['line'+i]
  assert(at>=end&&len>0);end=at+len
  assert.equal(t.length,row[bank.includes('-ar')?3:2].split(' ').length,bank+i)
  assert(t.every((x,n)=>x>=0&&x<len&&(!n||x>t[n-1])))
  for(const text of row[2].split(' '))assert(words[key(text)],text)
 })
}
const wait=(ms=0)=>new Promise(done=>setTimeout(done,ms))
const $=s=>document.getElementById('talesShell').shadowRoot.querySelector(s)
const click=async s=>{$(s).click();await wait()}
const ended=async(ms=0)=>{const old=active;active=null;old.onended();await wait(ms)}
const step=t=>{ctx.currentTime+=t;frame()}
const voice=bank=>assert.equal(active?.buffer,'audio/'+bank+'.mp3')
async function check(){
 await tales.open();await wait()
 assert(!$('.restart'));assert($('.trouble').hidden)
 voice('story-help');await ended();voice('story')
 step(1);assert($('.english .speaking'))
 await click('.storyLang [lang=ar]');voice('story-ar');assert.equal(active.from,0)
 step(.8);assert($('.arabic .speaking'))
 await click('.gentle');voice('story-ar-slow');assert(active.from>.75)
 await click('.stop:nth-child(3)');voice('story-ar-slow')
 await click('.gentle');voice('story-ar')
 assert.equal(active.from,ar.line22[0])
 step(2.25);assert.equal($('.arabic .speaking').textContent,'فانحنت')
 await click('.arabic');voice('story-ar');await ended(20);voice('story-slow')
 await ended(20);voice('story-ar');assert.equal(active.from,ar.line23[0])
 await click('.play');assert(!active);assert($('.discover button'))
 await click('.discover button');voice('study');await ended();voice('story-help')
 await click('.arabic');voice('story-ar');await ended(20);voice('story-slow');await ended(20);assert(!active)
 await click('.play');voice('story-ar');await click('.arabic')
 await click('.stop:nth-child(1)');voice('story-ar');assert.equal(active.from,0)
 await click('.storyLang [lang=en]');voice('story')
 for(let c=0;c<3;c++){
  await click('.stop:nth-child('+(c+1)+')');voice('story');await ended()
  assert($('.next.counting'));assert.equal($('.holdNext b').textContent,"٣");assert.equal(!!$('.stop.departing'),c<2);
  assert($('.play.replay'));await click('.play');voice('story');assert.equal(active.from,story['line'+starts[c]][0])
 }
 assert.equal($('.auto').getAttribute('aria-checked'),'true')
 await ended();assert(!$('.holdNext').hidden);await click('.holdNext');await wait(55)
 assert($('.play.replay'));await click('.gear');await click('.auto')
 assert.equal(storage['moshi.tales.continuous.1'],'false')
 await click('.play');await ended(55);assert($('.holdNext').hidden)
 await click('.gear');await click('.auto');await wait(60);assert.equal($('#moshi-lodge').dataset.view,'bridge')
 await click('.tell');voice('story');assert.equal(active.from,0)
 const range=$('.scrub')
 for(let i=0;i<rows.length;i++){
  const c=starts.filter(n=>n<=i).length-1
  if(starts[c]===i)await click('.stop:nth-child('+(c+1)+')')
  range.value=story['line'+i][0]-story['line'+starts[c]][0]+.34
  range.oninput();range.onchange();await wait();await click('.play')
  assert.equal($('.arabic span').textContent,rows[i][3])
  assert($('.discover button'),i)
  await click('.play')
 }
 await click('.english button');voice('study')
 tales.close()
 await tales.open('memory',12);await wait();voice('speech');assert(!$('.read button.arabic'));tales.close()
 console.log('OK: 37 lines × 4 tracks, guidance, switching, help, pause, seek, replay, automatic, bridge, memory')
}
check().catch(e=>{console.error(log.slice(-6),e);process.exitCode=1})
