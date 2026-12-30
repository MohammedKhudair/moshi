// All speech comes from the saved ElevenLabs bank. No operating system voices.
const sound=(()=>{
 let ctx,bus,bed,loadingBed=false,spoken,ticket=0,finished,marker,bank;
 const files={}
 const data=(f,base='audio/')=>files[f]??=fetch(base+f).then(r=>{if(!r.ok)throw Error(f);return r.arrayBuffer()}).then(b=>ctx.decodeAudioData(b)).catch(()=>{delete files[f];return null})
 const effect=f=>data(f,'../tales/audio/')
 // Keep the same level when a phone rotates or a desktop window narrows.
 const phone=navigator.userAgentData?.mobile || /iPhone|iPod|Android.*Mobile|Windows Phone/i.test(navigator.userAgent)
 const exerciseLevel=phone ? .60 : .40
 function mix(){
  if(!bus)return
  const muted=document.hidden||$('#dialog').open
  const background=$('#card').classList.contains('finale') ? .32 : exerciseLevel
  bus.gain.setTargetAtTime(muted ? 0 : spoken ? .12 : background,ctx.currentTime,.07)
 }
 async function startMusic(){
  if(bed||loadingBed)return
  loadingBed=true
  const buffer=await data(host.music.name+'.mp3','../music/')
  loadingBed=false
  if(!buffer)return // Next gesture retries a failed download.
  // Fade in once. The same source loops through questions, celebration and review.
  const trim=ctx.createGain()
  trim.gain.value=0
  trim.gain.setTargetAtTime(host.music.gain,ctx.currentTime,.08)
  bus.connect(trim);trim.connect(ctx.destination)
  bed=ctx.createBufferSource()
  bed.buffer=buffer;bed.loop=true;bed.connect(bus);bed.start()
 }
 function unlock(){
  if(!ctx){
   ctx=new (window.AudioContext||window.webkitAudioContext)()
   bus=ctx.createGain();bus.gain.value=0
   startMusic()
   data('guide-emma.mp3');effect('impacts.wav');data('petals.mp3');data('garden-award.mp3')
  }else if(!bed)startMusic()
  ctx.resume().catch(()=>{});mix()
 }
 function stop(){
  ++ticket
  if(spoken){spoken.onended=null;spoken.stop();spoken=null}
  cancelAnimationFrame(marker);mix()
  document.querySelectorAll('.playing,.lit').forEach(x=>x.classList.remove('playing','lit'))
  const f=finished;finished=null;f?.(false)
 }
 function speak(keys,btn,progress){
  stop();unlock()
  const id=ticket;btn?.classList.add('playing')
  return new Promise(resolve=>{
   finished=resolve
   const queue=[].concat(keys).filter(Boolean)
   async function next(){
    if(ticket!==id)return
    if(!queue.length){
     finished=null;btn?.classList.remove('playing');resolve(true);return
    }
    const key=queue.shift(),file=key==='garden-award'||key==='slow'
    const buffer=await data(file?(key==='slow'?'slow-emma':key)+'.mp3':'guide-emma.mp3')
    if(ticket!==id)return
    if(!buffer||(!file&&!bank[key])){
     $('#note').textContent='تعذّر تشغيل الصوت. جرّب الاستماع مرة أخرى.'
     setTimeout(()=>$('#note').textContent='',3500);queue.length=0;next();return
    }
    const [offset,dur]=file?[0,buffer.duration]:bank[key]
    const n=ctx.createBufferSource();n.buffer=buffer;n.connect(ctx.destination);spoken=n
    const t0=ctx.currentTime
    function frame(){if(ticket!==id)return;progress(Math.min(1,(ctx.currentTime-t0)/dur),key);marker=requestAnimationFrame(frame)}
    n.onended=()=>{spoken=null;mix();cancelAnimationFrame(marker);if(progress)progress(1,key);next()}
    // Slow connections can leave the voice bank pending for several seconds.
    n.start(0,offset,dur);mix();if(progress)frame()
   }
   next()
  })
 }
 async function fx(name){
  if(!ctx||document.hidden||$('#dialog').open)return
  const id=ticket,full=['bloom','petals'].includes(name)
  const b=await (name==='petals'?data('petals.mp3'):effect(full?'bloom.mp3':'impacts.wav'))
  if(!b||document.hidden||$('#dialog').open||name==='petals'&&id!==ticket)return
  const n=ctx.createBufferSource(),g=ctx.createGain();n.buffer=b;g.gain.value=name==='tap'?.17:name==='petals'?.8:.34
  n.connect(g);g.connect(ctx.destination)
  n.playbackRate.value=name==='oops'?.65:name==='tap'?1.2:1
  n.start(0,name==='oops'?.4:0,full?b.duration:.32)
 }
 // Touch browsers may require a gesture inside the exercise frame itself.
 document.addEventListener('touchend',()=>{
  if(!document.hidden&&(!bed||ctx.state!=='running'))unlock()
 },{passive:true})
 document.addEventListener('visibilitychange',()=>{
  if(!ctx)return
  if(document.hidden)ctx.suspend().catch(()=>{})
  else ctx.resume().catch(()=>{})
  mix()
 })
 return {speak,stop,fx,unlock,mix,load:b=>bank=b}
})()
