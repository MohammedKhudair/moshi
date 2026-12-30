// All speech comes from the saved ElevenLabs bank. No operating system voices.
const sound=(()=>{
 let ctx,bus,bed,spoken,ticket=0,finished,marker,bank,unlocked=false;
 const files={}
 const data=f=>files[f]??=fetch((['garden.mp3','impacts.wav','bloom.mp3'].includes(f)?'../tales/audio/':'audio/')+f).then(r=>{if(!r.ok)throw Error(f);return r.arrayBuffer()}).then(b=>ctx.decodeAudioData(b)).catch(()=>{delete files[f];return null})
 function mix(talking){
  if(!bus)return
  const muted=!unlocked||document.hidden||$('#dialog').open
  const background=$('#card').classList.contains('finale') ? .32 : .27
  bus.gain.setTargetAtTime(muted ? 0 : talking ? .12 : background,ctx.currentTime,.07)
 }
 function unlock(){
  if(!ctx){
   ctx=new (window.AudioContext||window.webkitAudioContext)()
   bus=ctx.createGain();bus.gain.value=0;bus.connect(ctx.destination)
   data('garden.mp3').then(b=>{if(!b)return;bed=ctx.createBufferSource();bed.buffer=b;bed.loop=true;bed.connect(bus);bed.start()})
   data('guide-emma.mp3');data('impacts.wav');data('petals.mp3');data('garden-award.mp3')
  }
  unlocked=true;ctx.resume().catch(()=>{});mix(!!spoken)
 }
 function stop(){
  ++ticket
  if(spoken){spoken.onended=null;spoken.stop();spoken=null}
  cancelAnimationFrame(marker);mix(false)
  document.querySelectorAll('.playing,.lit').forEach(x=>x.classList.remove('playing','lit'))
  const f=finished;finished=null;f?.(false)
 }
 function speak(keys,btn,progress){
  stop();unlock();mix(true)
  const id=ticket;btn?.classList.add('playing')
  return new Promise(resolve=>{
   finished=resolve
   const queue=[].concat(keys).filter(Boolean)
   const award=queue[0]==='garden-award'
   async function next(){
    if(ticket!==id)return
    if(!queue.length){
     spoken=null;finished=null;mix(false);btn?.classList.remove('playing');resolve(true);return
    }
    const key=queue.shift(),file=key==='garden-award'||key==='slow'
    const buffer=await data(file?(key==='slow'?'slow-emma':key)+'.mp3':'guide-emma.mp3')
    if(ticket!==id)return
    if(!buffer||(!file&&!bank[key])){
     $('#note').textContent='تعذّر تشغيل الصوت. جرّب الاستماع مرة أخرى.'
     setTimeout(()=>$('#note').textContent='',3500);queue.length=0;next();return
    }
    const [offset,dur]=file?[0,buffer.duration]:bank[key]
    const n=ctx.createBufferSource();n.buffer=buffer;spoken=n
    // The saved cheers are about 4.5 dB louder than the garden award.
    if(award && key!=='garden-award'){
     const trim=ctx.createGain();trim.gain.value=.6
     n.connect(trim);trim.connect(ctx.destination)
    }else n.connect(ctx.destination)
    const t0=ctx.currentTime
    function frame(){if(ticket!==id)return;progress(Math.min(1,(ctx.currentTime-t0)/dur),key);marker=requestAnimationFrame(frame)}
    n.onended=()=>{cancelAnimationFrame(marker);if(progress)progress(1,key);next()}
    n.start(0,offset,dur);if(progress)frame()
   }
   next()
  })
 }
 async function fx(name){
  if(!ctx||document.hidden||$('#dialog').open)return
  const id=ticket,full=['bloom','petals'].includes(name)
  const b=await data(full?name+'.mp3':'impacts.wav');if(!b||document.hidden||$('#dialog').open||name==='petals'&&id!==ticket)return
  const n=ctx.createBufferSource(),g=ctx.createGain();n.buffer=b;g.gain.value=name==='tap'?.17:name==='petals'?.8:.34
  n.connect(g);g.connect(ctx.destination)
  n.playbackRate.value=name==='oops'?.65:name==='tap'?1.2:1
  n.start(0,name==='oops'?.4:0,full?b.duration:.32)
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden){ctx?.suspend()}else if(unlocked)ctx?.resume();mix(!!spoken)})
 return {speak,stop,fx,unlock,mix,load:b=>bank=b}
})()
