// One independent Web Audio source per activity. Narration and cheers use the speech player.
const lessonMusic=(()=>{
  const playlists={
    lesson:['trail','pixel','stars','lagoon','wings','clues'],
    game:['dash','orbit','summit','safari','comet','bounce'],
    dictionary:['pages'],
    studio:['pages'],
    explain:['pages'],
    exam:['trail','stars','lagoon','clues']
  };
  const last={};
  let session=null,quiet=false,muted=false;
  try{muted=localStorage.getItem('moshi-music')==='off'}catch{}

  function label(){return muted?'تشغيل الموسيقى':'كتم الموسيقى'}
  function button(){
    return act('music',label(),'musicToggle','id="musicToggle" data-muted="'+muted+'"');
  }
  function refresh(){
    const control=$('musicToggle');
    if(control){
      control.textContent=label();
      control.dataset.muted=String(muted);
    }
  }
  function adjust(){
    if(!session?.bus)return;
    const gain=session.bus.gain;
    const level=muted||document.hidden||session.held ? 0 :
      session.mode==='explain' ? .067 * 10**(6/20) : quiet ? .025 :
      session.mode==='studio' ? .22 * 10**(6/20) :
      session.mode==='dictionary' ? .22 : .34 * 10**(3/20);
    // Bring the music down immediately for consonants, and back gently between phrases.
    gain.setTargetAtTime(level,toneCtx.currentTime,level===0 ? .01 : quiet ? .012 : .28);
  }
  function hold(value){
    if(!session||session.held===value)return;
    session.held=value;
    adjust();
  }
  function duck(value){
    if(value===quiet)return;
    quiet=value;
    adjust();
  }
  function unlock(){
    if(!session||muted||document.hidden||!toneCtx)return;
    if(toneCtx.state==='suspended'||toneCtx.state==='interrupted')toneCtx.resume().catch(()=>{});
  }
  async function play(current){
    if(muted||!current)return;
    try{
      toneCtx??=new (window.AudioContext||window.webkitAudioContext)();
      unlock();
      if(current.loading||current.source){adjust();return}
      current.loading=true;
      current.request=new AbortController();
      const response=await fetch('music/'+current.track+'.mp3',{signal:current.request.signal});
      if(!response.ok)throw Error('Track unavailable');
      const buffer=await toneCtx.decodeAudioData(await response.arrayBuffer());
      if(session!==current)return;
      const source=current.source=toneCtx.createBufferSource();
      const bus=current.bus=toneCtx.createGain();
      bus.gain.value=0;
      source.buffer=buffer;
      source.loop=true;
      source.connect(bus);
      bus.connect(toneCtx.destination);
      source.start();
      adjust();
    }catch{
      if(session!==current)return;
      current.loading=false;
      current.source=null;
      muted=true;
      refresh();
    }
  }
  function stopMusic(){
    const previous=session;
    session=null;
    quiet=false;
    previous?.request?.abort();
    if(previous?.source){
      previous.bus.disconnect();
      previous.source.stop();
      previous.source.disconnect();
    }
  }
  function start(mode='lesson'){
    stopMusic();
    const choices=playlists[mode].filter(track=>playlists[mode].length===1||track!==last[mode]);
    last[mode]=choices[Math.floor(Math.random()*choices.length)];
    session={track:last[mode],mode,held:mode==='explain'};
    play(session);
  }
  function toggle(cinemaMode=false){
    if(!session&&!cinemaMode)return;
    muted=!muted;
    try{localStorage.setItem('moshi-music',muted?'off':'on')}catch{}
    refresh();
    if(muted)adjust();else play(session);
  }

  // Deep links may load before the first gesture permitted by the browser.
  document.addEventListener('click',unlock,true);
  document.addEventListener('keydown',unlock,true);
  document.addEventListener('visibilitychange',()=>{adjust();unlock()});
  let restoreMode;
  addEventListener('pagehide',event=>{
    restoreMode=event.persisted?session?.mode:null;
    stopMusic();
  });
  addEventListener('pageshow',event=>{
    if(event.persisted&&restoreMode&&!session)start(restoreMode);
  });
  return {start,stop:stopMusic,button,toggle,duck,hold,muted:()=>muted};
})();
