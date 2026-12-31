// An ungraded layer. Closing a memory leaves the live question and its answers intact.
const moshiTales=(()=>{
 let active,resources,lessonResources;
 // A single, non-blocking cue. Keep the tap target in place on devices with reduced motion.
 const nudges=new WeakMap();
 function inviteNext(button){
  nudges.get(button)?.cancel();
  const frames=matchMedia('(prefers-reduced-motion: reduce)').matches?
   [{filter:'none'},{filter:'brightness(1.22)'},{filter:'none'}]:
   [
    {transform:'translateY(0)',backgroundPosition:'125% 0'},
    {transform:'translateY(-7px)',backgroundPosition:'50% 0',filter:'brightness(1.15) drop-shadow(0 0 7px #ffd055)',offset:.45},
    {transform:'translateY(0)',backgroundPosition:'-25% 0'}
   ];
  if(button.animate)nudges.set(button,button.animate(frames,{duration:780,delay:130,easing:'ease-in-out'}));
 }
 const applies=()=>unitNo===1&&li===0&&!exam&&!review;
 const base='tales/';
 const read=async path=>{
  const r=await fetch(base+path);
  if(!r.ok)throw Error(path);
  return r.text();
 };
 const editions=['story-ar','story-slow','story-ar-slow'];
 const files=['stage.html?v=63','stage.css?v=63','garden.svg','children.svg','audio/story.json',...editions.map(name=>'audio/'+name+'.json'+(name.startsWith('story-ar')?'?v=63':''))];
 function prepare(){
  if(!lessonResources)lessonResources=Promise.all(['journey.html?v=3','journey.css?v=6'].map(read))
   .catch(()=>{lessonResources=null;return null});
  if(!resources)resources=Promise.all(files.map(read)).catch(()=>{resources=null;return null});
  return resources;
 }
 function close(){
  active?.dispose();active=null;
 }

 async function open(mode='story',cue=0){
  close();stop();lessonMusic.stop();
  const back=document.activeElement,overflow=document.body.style.overflow;
  const host=document.createElement('div'),shadow=host.attachShadow({mode:'open'});
  const controller=new AbortController(),signal=controller.signal;
  const C=window.AudioContext||window.webkitAudioContext;
  let context;
  try{context=new C({sampleRate:24000})}catch{}
  const memory=mode==='memory';
  function leave(){
   if(memory){close();lessonMusic.start();back?.focus?.({preventScroll:true})}
   else location.hash=unitLink(unitNo);
  }
  host.id='talesShell';host.setAttribute('role','dialog');host.setAttribute('aria-modal','true');
  host.setAttribute('aria-label',memory?'ذاكرة الحكاية':'حكايات موشي');
  let dark=document.documentElement.classList.contains('dark');
  host.style.cssText='position:fixed;inset:0;z-index:5000;overflow:auto;overscroll-behavior:contain';
  function exercises(){
   if(dark!==document.documentElement.classList.contains('dark')) document.getElementById('themeBtn').click();
   window.MoshiQuest.launch();
  }
  function setTheme(value){
   dark=value;
   host.style.colorScheme=dark?'dark':'light';
   host.style.backgroundColor=dark?'#171733':'#f4f5ff';
   const lodge=shadow.querySelector('#moshi-lodge');
   lodge?.classList.toggle('dark',dark);
   if(lodge)mount.shadowRoot?.querySelector('.journey')?.classList.toggle('night',dark);
  }
  setTheme(dark);
  const loading=document.createElement('button');loading.textContent='نفتح الحكاية…  ×';loading.onclick=leave;
  shadow.append(loading);document.body.append(host);document.body.style.overflow='hidden';app.inert=true;
  let cleanup;
  active={dispose(){controller.abort();cleanup?.();context?.close?.().catch(()=>{});host.remove();app.inert=false;document.body.style.overflow=overflow}};
  const bundle=await prepare();
  if(signal.aborted)return;
  if(!bundle){
   if(memory)leave();
   else {close();showStep();lessonMusic.start()}
   notice('تعذّر تحميل الحكاية. يمكنك متابعة الدرس.');
   return;
  }
  const [markup,css,garden,children,storyMap]=bundle;
  const story=JSON.parse(storyMap);
  const otherTracks=Object.fromEntries(editions.map((name,i)=>[name,JSON.parse(bundle[5+i])]));
  shadow.innerHTML='<style>'+css+'</style>'+markup.replace('<!--garden-->',garden).replace('<!--children-->',children);
  const root=shadow.querySelector('#moshi-lodge');
  root.classList.toggle('dark',dark);
  const $=q=>root.querySelector(q),all=q=>[...root.querySelectorAll(q)];
  // The reader has its own scene state, while reusing the original lesson artwork.
  let journey,loadingJourney;
  const artwork=memory?null:{land:$('.land').cloneNode(true),defs:root.querySelector('svg[width="0"]').cloneNode(true)};
  const gardenArt=friendsGarden(root),{scene,extract}=gardenArt;
  const {rows,starts,games,glossary,key,deck}=friendsTale;
  const clamp=(x,lo,hi)=>Math.min(hi,Math.max(lo,x));
  const bar=document.createElement('div');bar.className='storyBar';
  bar.innerHTML='<button class="exit" aria-label="خروج">'+icon('close',21)+'</button><b>'+(memory?'ذاكرة الحكاية':'حكايات موشي')+'</b><span class="full"></span>';
  bar.querySelector('.full').insertAdjacentHTML('beforebegin','<div class="storyLang" role="group" aria-label="لغة الحكاية" dir="ltr"><button type="button" lang="en" aria-pressed="true">English</button><button type="button" lang="ar" aria-pressed="false">عربي</button></div>');
  root.prepend(bar);
  $('.exit').onclick=leave;
  function full(){
   $('.full').innerHTML=screenButton();
   if($('.full button'))$('.full button').onclick=()=>isFullscreen()?leaveFullscreen():enterFullscreen(false);
  }
  full();document.addEventListener('fullscreenchange',full,{signal});
  document.addEventListener('webkitfullscreenchange',full,{signal});
  const en=$('.english'),ar=$('.arabic'),bubble=$('.meaning'),play=$('.play'),next=$('.next'),prev=$('.prev'),stops=all('.stop');
  const page=$('.page'),mini=$('.mini'),phrase=$('.phrase'),tabs=all('.areas button');
  const totals=[rows.length,deck.length,deck.filter(item=>item[3]).length,games.length];
  let tab=0,spots=[0,0,0,0],shown=true,view=mode,hintOn=false;
  let openWord=null,meaningKey='',playedSound=false,guess=false,repeatList=[],shortList=null,seen=0;
  const completed=totals.map(()=>new Set());
  let index=cue,playing=false,selectedWord,lit=-1;
  const music=new Audio(base+'audio/garden.mp3'),effect=new Audio(base+'audio/bloom.mp3');
  music.loop=true;effect.volume=.24;
  // iOS may ignore the volume property on an HTML audio element.
  let musicBus;
  if(context?.createMediaElementSource){
   musicBus=context.createGain();musicBus.gain.value=0;
   context.createMediaElementSource(music).connect(musicBus);musicBus.connect(context.destination);
  }
  // The room keeps its own mix, independent of story and bridge playback.
  let speaking=false;
  function mix(){
   const level=1.15*(view==='room' ? (speaking ? .10 : .15) : playing ? .17 : view==='bridge' ? .16 : .06);
   if(musicBus)musicBus.gain.setTargetAtTime(level,context.currentTime,.08);
   else music.volume=level;
  }
  function duck(value){speaking=value;mix()}
  function ambience(){
   const muted=lessonMusic.muted();
   if(muted||document.hidden||view==='memory'||view==='story'&&!playing){music.pause();effect.pause();return}
   mix();
   if(music.paused)music.play().catch(()=>{});
  }
  // Decode one small audio bank at a time, loading slow readings only on demand.
  const banks={};
  let source,token=0,raf,timer;
  async function load(name){
   if(!context)throw Error('Audio unavailable');
   if(!banks[name]){
    const path='audio/'+name,version=name.startsWith('story-ar')?'?v=63':name==='phonics'?'?v=4':'';
    banks[name]=Promise.all([maps[name]||read(path+'.json'+version).then(JSON.parse),fetch(base+path+'.mp3'+version,{signal})
     .then(r=>r.arrayBuffer()).then(bytes=>context.decodeAudioData(bytes))]).catch(error=>{delete banks[name];throw error});
   }
   return banks[name];
  }
  function hush(){
   if(guiding){guiding=false;stopPulses()}
   if(view==='room')all('.wNext,.pqNext,.more').forEach(button=>nudges.get(button)?.cancel());
   if(view==='room')duck(false);
   token++;clearTimeout(timer);cancelAnimationFrame(raf);
   if(source){source.onended=null;source.stop();source.disconnect();source=null}
   all('.playing').forEach(b=>b.classList.remove('playing'));
  }
  async function speak(queue,button,done,slow=false,offset=0,onframe){
   hush();const ticket=token;
   guiding=queue[0].bank==='shelf';
   if(button)button.classList.add('playing');
   try{
    if(!context)throw Error('No context');
    if(context.state!=='running')await context.resume();
    const bank=queue[0].bank||(queue[0].span?'story':queue[0].key.startsWith('line')?'speech':'study');
    const [times,buffer]=await load(bank+(slow?'-slow':''));
    if(signal.aborted||ticket!==token)return;
    if(view==='room')duck(true);
    function part(i){
     if(ticket!==token||signal.aborted)return;
     const item=queue[i], [at,length,marks]=item.span||times[item.key];
     const from=Math.min(offset,Math.max(0,length-.001));
     source=context.createBufferSource();source.buffer=buffer;
     source.connect(context.destination);item.onstart?.();item.element?.classList.add('playing');
     const start=context.currentTime;
     function update(){
      if(ticket!==token||!source)return;
      const t=Math.min(length,context.currentTime-start+from);
      let n=0;while(n+1<marks.length&&marks[n+1]<=t)n++;
      onframe(t,t/length,n);
      raf=requestAnimationFrame(update);
     }
     source.onended=()=>{
      if(ticket!==token)return;
      cancelAnimationFrame(raf);source.disconnect();source=null;item.element?.classList.remove('playing');
      if(i+1<queue.length)timer=setTimeout(()=>part(i+1),i+2===queue.length?280:130);
      else{if(view==='room')duck(false);button?.classList.remove('playing');done?.()}
     };
     source.start(0,at+from,length-from);
     if(onframe)update();
    }
    part(0);
   }catch{
    if(ticket!==token||signal.aborted)return;
    if(guiding){hush();silentTour();return}
    if(view==='story'){
     const skipIntro=welcoming;
     welcoming=false;hideExplore();help=null;
     if(skipIntro&&context?.state==='running'){start();return}
    }
    hush();playing=false;controls();ambience();
    if(view==='room'&&tab===3&&pictures)pictures.failed();
    else if(view==='room'&&tab===1&&words)words.failed();
    else if(view==='room'&&tab===2)sounds.failed();
    else if(view==='room')$('.note').textContent='تعذّر تشغيل الصوت. اضغط للاستماع من جديد.';
    else $('.trouble').hidden=false;
   }
  }
  const say=(k,button,slow=false)=>speak([{key:k}],button,null,slow);
  const mount=document.createElement('div');
  mount.className='sentences';mount.hidden=true;
  const desk=$('.desk');
  desk.append(mount);
  const lodge=$('.lodge');
  // Progress belongs to each activity. The shelf only reflects finished sets.
  const tourKey='moshi.shelf.tour.1';
  const pulseTimers=new Map();
  let guiding=false,toured=false,pendingArea=-1;
  function pulse(i,delay=0){
   const b=tabs[i];
   if(!b)return;
   clearTimeout(pulseTimers.get(b));
   pulseTimers.set(b,setTimeout(()=>{
    b.classList.add('shelfCue');
    pulseTimers.set(b,setTimeout(()=>b.classList.remove('shelfCue'),660));
   },delay));
  }
  function stopPulses(){
   for(const [b,t] of pulseTimers){clearTimeout(t);b.classList.remove('shelfCue')}
   pulseTimers.clear();
  }
  function progressFor(i,full,restore=false){
   const b=tabs[i],changed=full!==b.classList.contains('areaDone');
   if(!changed)return;
   b.classList.toggle('areaDone',full);
   b.setAttribute('aria-label',b.textContent.trim()+(full?'، مكتمل':''));
   if(!restore&&i===tab)pendingArea=full?i:-1;
  }
  function inviteStep(button){
   inviteNext(button);
   if(pendingArea===tab){
    pendingArea=-1;
    if(!tabs[tab+1]?.classList.contains('areaDone'))pulse(tab+1,960);
   }
  }
  function silentTour(){
   tabs.forEach((_,i)=>pulse(i,i*470));
  }
  function introduceShelf(){
   try{toured||=localStorage.getItem(tourKey)==='1'}catch{}
   if(toured)return;
   toured=true;
   try{localStorage.setItem(tourKey,'1')}catch{}
   if(!context){silentTour();return}
   let last=0;
   speak([{bank:'shelf',key:'intro'}],null,()=>{guiding=false},false,0,(_t,_fraction,n)=>{
    if(n>last){pulse(n-1);last=n}
   });
  }
  function interruptTour(){
   if(guiding)hush();
   stopPulses();
  }
  // Capture actions inside the reader's shadow tree before it starts its own voice.
  for(const type of ['pointerdown','keydown','click'])lodge.addEventListener(type,interruptTour,{capture:true,signal});
  const motion=createShelfMotion({root,desk,tabs,show:openArea});
  const switchArea=n=>motion.go(tab,n);
  function setBook(open){
   motion.cancel();
   lodge.classList.toggle('readingBook',open);
   $('.cap').hidden=$('.areas').hidden=open;
   host.scrollTop=0;
  }
  function hideJourney(){
   journey?.hide();mount.hidden=true;
   lodge.classList.remove('onJourney');page.hidden=false;
  }
  async function enterJourney(){
   if(!journey){
    if(!loadingJourney){
     mount.textContent='نفتح رحلة الجمل…';
     loadingJourney=lessonResources?.then(parts=>{
      if(!parts||signal.aborted)return;
      const [markup,css]=parts;
      journey=createSentenceJourney({mount,markup,css,...artwork,dark,ctx:context,load,duck,signal,exercises,
       setBook,inviteNext:inviteStep,progressFor});
      for(const [line,k] of storyWords)journey.rememberWord(line,k);
      storyWords.length=0;
     }).catch(()=>{journey=null});
    }
    await loadingJourney;
   }
   if(signal.aborted)return;
   if(view!=='room'||tab!==0){journey?.hide();return}
   if(journey)journey.show();
   else{hideJourney();drawArea(0)}
  }
  const storyWords=[];
  function change(v){
   cancelAdvance();options.hidden=true;gear.setAttribute("aria-expanded","false");
   if(view==='room'){motion.cancel();stopPulses();exitPracticeCard();hideJourney()}
   sounds.leave();hush();playing=false;view=v;dismiss();hideMini();
   root.dataset.view=v;
   $('.tale').inert=v==='bridge'||v==='room';
   $('.tale').classList.toggle('offstage',v==='bridge'||v==='room');
   $('.bridge').hidden=v!=='bridge';$('.lodge').hidden=v!=='room';
   $('.chapters').hidden=memory;$('.memory').hidden=!memory;$('.actions').hidden=memory;
   $('.trouble').hidden=true;bar.hidden=v==='room';
   host.scrollTop=0;ambience();
  }
  function dismiss(){
   selectedWord?.setAttribute('aria-expanded','false');selectedWord=null;bubble.hidden=true;
  }
  function position(){
   if(!selectedWord)return;
   const box=$('.read').getBoundingClientRect(),r=selectedWord.getBoundingClientRect();
   const x=r.left-box.left+r.width/2,half=bubble.offsetWidth/2;
   const mid=clamp(x,half+6,box.width-half-6);
   bubble.style.left=mid+'px';bubble.style.top=(r.top-box.top-10)+'px';
   bubble.style.setProperty('--point',(x-mid+half)+'px');
  }
  function showLine(i){
   dismiss();index=i;lit=-1;
   const [,,text,arabic]=rows[i];
   translation.replaceChildren();
   arabic.split(' ').forEach((w,n)=>{
    if(n)translation.append(' ');
    const part=document.createElement('span');part.textContent=w;translation.append(part);
   });
   if(!memory)ar.setAttribute('aria-label',arabic+' اسمع المعنى ثم الإنجليزية ببطء');
   en.replaceChildren(...text.split(' ').map(w=>{
    const b=btn(w),k=key(w);
    b.setAttribute('aria-expanded','false');
    b.onclick=()=>{
     pause();
     if(b===selectedWord){dismiss();return}
     dismiss();selectedWord=b;b.setAttribute('aria-expanded','true');
     if(!memory){
      if(journey)journey.rememberWord(i,k);else storyWords.push([i,k]);
     }
     bubble.textContent=friendsTale.wordMeaning(k,rows[i][0]);bubble.hidden=false;position();say(k);
    };
    return b;
   }));
   $('.land').setAttribute('aria-label',arabic);
   scene(i,0);
  }
  // Each soundtrack includes its own inter-sentence silence. A single bounded
  // Web Audio source plays a chapter, with an independent playhead for help.
  const seek=$('.scrub'),auto=$('.auto'),gentle=$('.gentle'),translation=ar.querySelector('span');
  const langButtons=all('.storyLang button'),tip=$('.storyTip'),markers=$('.discover');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const maps={'story':story,...otherTracks};
  const doneScenes=new Set(),names=stops.map(b=>b.getAttribute('aria-label'));
  const stamp=t=>Math.floor(t/60)+':'+String(Math.floor(t)%60).padStart(2,'0');
  const id=friendsTale.id;
  let current=0,seconds=0,automatic=true,finished=false,seeking=false,resumeSeek=false;
  let lastClock=-1,completionTimer,language='en',gentleOn=false,track,lines,chapters;
  let help=null,welcoming=false,guideSeen=false,markerTimer,litWord,litObject,replays=0;
  const introKey='moshi.tales.meaning.1';
  try{guideSeen=localStorage.getItem(introKey)==='1'}catch{}
  if(memory){
   const label=document.createElement('div');label.className='arabic';
   label.append(translation);ar.replaceWith(label);
  }
  function setTrack(){
   track='story'+(language==='ar'?'-ar':'')+(gentleOn?'-slow':'');
   lines=rows.map((_,i)=>maps[track]['line'+i]);
   chapters=starts.map((first,c)=>{
    const last=(starts[c+1]||rows.length)-1,at=lines[first][0];
    return {first,last,at,duration:lines[last][0]+lines[last][1]-at};
   });
   durationLabel();
  }
  function durationLabel(){
   lastClock=-1;
   const {duration}=chapters[current];
   seek.max=String(duration);$('.duration').textContent=stamp(duration);
  }
  setTrack();
  function controls(){
   stops.forEach((b,j)=>{
    const done=doneScenes.has(j);
    b.classList.toggle('done',done);
    b.setAttribute('aria-label',names[j]+(done?'، مكتمل':''));
    b.setAttribute('aria-current',j===current?'step':'false');
   });
   prev.disabled=current===0;
   next.querySelector('span').textContent=current===chapters.length-1?'أكمل':'التالي';
   const replay=finished&&!playing;
   play.classList.toggle('replay',replay);
   play.setAttribute('aria-label',playing?'إيقاف مؤقت':replay?'إعادة المقطع الحالي':'تشغيل المقطع');
   play.querySelector('path').setAttribute('d',playing?'M5 4h6v20H5zM17 4h6v20h-6z':replay?'M4 5v8h8M4 13a10 10 0 1 1 2.3 7.8':'M6 4Q6 1 9 3L24 12Q27 14 24 16L9 25Q6 27 6 24Z');
   langButtons.forEach(b=>b.setAttribute('aria-pressed',b.lang===language));
   gentle.setAttribute('aria-pressed',gentleOn);
   ar.classList.toggle('assisting',!!help);
  }
  function clearLight(){
   litWord?.classList.remove('speaking');
   litObject?.classList.remove('glowWord');
   litWord=litObject=null;
  }
  function paintLine(i,bank,t,voiced){
   if(index!==i||!en.children.length)showLine(i);
   const [,len,marks]=maps[bank]['line'+i],arabic=bank.startsWith('story-ar');
   const p=clamp(t/len,0,1);
   scene(i,p,voiced&&p<1);
   if(arabic&&i===id('wind')&&!reduced.matches){
    const u=clamp((t-marks[2])/(marks[3]-marks[2]),0,1);
    $('#ms-stalk').setAttribute('transform','translate(466 391) rotate('+(-28*u*u*(3-2*u)+3*Math.sin(p*13))+') scale(.83)');
   }
   let n=-1;
   if(t<len)while(n+1<marks.length&&marks[n+1]<=t)n++;
   const word=(arabic?translation:en).children[n]||null;
   if(litWord===word)return;
   clearLight();
   if(!word)return;
   litWord=word;word.classList.add('speaking');
   const w=word.textContent.toLowerCase().replace(/[ًٌٍَُِّْٰ،.!?؟]/g,'');
   if(['red','ribbon','الأحمر','شريطي','شريطها'].includes(w)){
    litObject=gardenArt.hairBow.getAttribute('visibility')==='visible'?gardenArt.hairBow:$('#ms-ribbon');
   }else if(['eight','three','four','nine','english','ثماني','الثالث','الرابع','تسع','الإنجليزية'].includes(w)){
    litObject=gardenArt.prop;
   }else if(i===id('long')&&['long','hair','طويل','شعري'].includes(w)){
    litObject=gardenArt.actors.lina.body.querySelector('.head');
   }else if(w==='plant'||w.includes('نبتة')||w==='leaves'||w==='ورقتان')litObject=$('#ms-stalk');
   else if(w==='flower'||w==='الزهرة')litObject=$('#ms-bud');
   else if(w==='seed'||w.includes('بذرة'))litObject=$('#ms-magic');
   else if(w==='water'||w==='الماء')litObject=$('#ms-actions use[href="#ms-can"]');
   litObject?.classList.add('glowWord');
  }
  function syncChapter(time,voiced=false){
   const {at,first,last,duration}=chapters[current];
   seconds=clamp(time,0,duration);
   const absolute=at+seconds;
   let i=first;
   while(i<last&&lines[i+1][0]<=absolute+.00001)i++;
   paintLine(i,track,seconds>=duration?lines[i][1]:Math.max(0,absolute-lines[i][0]),voiced);
   const percent=(100*seconds/duration).toFixed(2)+'%';
   seek.value=String(seconds);
   seek.style.setProperty('--progress-x',percent);
   stops[current].style.setProperty('--p',percent);
   const whole=Math.floor(seconds);
   if(whole!==lastClock){
    lastClock=whole;
    $('.elapsed').textContent=stamp(whole);
    seek.setAttribute('aria-valuetext',stamp(whole)+' من '+stamp(duration));
   }
  }
  function hideExplore(){
   clearTimeout(markerTimer);
   markers.hidden=true;tip.hidden=true;tip.classList.remove('guideTip');ar.classList.remove('indicate');
  }
  function pause(){
   cancelAdvance();welcoming=false;
   hush();playing=false;controls();ambience();hideExplore();
   if(view==='story'&&!seeking){
    if(help)paintLine(index,help.bank,help.pos,false);else syncChapter(seconds);
    explore();
   }
  }
  function advance(){
   if(current===chapters.length-1)bridge();
   else selectChapter(current+1);
  }
  function endChapter(){
   help=null;playing=false;finished=true;hideExplore();
   doneScenes.add(current);syncChapter(chapters[current].duration);
   controls();ambience();
   if(automatic)countDown();
  }
  function start(){
   if(context?.state==='suspended'&&navigator.userActivation?.isActive===false){
    pause();return;
   }
   cancelAdvance();hideExplore();dismiss();
   playing=true;finished=false;controls();ambience();$('.trouble').hidden=true;
   if(help){readHelp();return}
   if(welcoming){
    load('story').catch(()=>{});
    tip.dir='rtl';tip.textContent='إذا لم تفهم جملة، المس معناها وسأساعدك!';
    tip.hidden=false;tip.classList.add('guideTip');ar.classList.add('indicate');
    speak([{bank:'story-help',key:'guide',onstart(){
     guideSeen=true;try{localStorage.setItem(introKey,'1')}catch{}
    }}],null,()=>{welcoming=false;start()},false,0,t=>{
     if(!reduced.matches){
      $('#ms-paw').setAttribute('transform','rotate('+(-20+7*Math.sin(t*5))+')');
      $('.catLip').style.transform='scaleY('+(.5+.55*Math.abs(Math.sin(t*15)))+')';
     }
    });
    return;
   }
   const c=chapters[current],bloom=lines[id('flower')][0]-c.at;
   let lastPaint=-1;
   speak([{bank:track,span:[c.at,c.duration,[]]}],null,endChapter,false,seconds,t=>{
    if(t-lastPaint<.03)return;
    lastPaint=t;
    if(seconds<bloom&&t>=bloom&&!lessonMusic.muted()){
     effect.currentTime=0;effect.play().catch(()=>{});
    }
    syncChapter(t,true);
   });
  }
  // Help borrows the voice channel but never changes the chosen soundtrack.
  // Clicking again or switching chapters invalidates both halves of the pair.
  function readHelp(){
   const state=help,bank=state.bank,key='line'+index;
   if(bank==='story-ar')load('story-slow').catch(()=>{});
   speak([{bank,key}],null,()=>{
    paintLine(index,bank,maps[bank][key][1],false);
    timer=setTimeout(()=>{
     if(signal.aborted||help!==state||!playing)return;
     if(bank==='story-ar'){
      state.bank='story-slow';state.pos=0;readHelp();return;
     }
     help=null;
     const c=chapters[current];
     if(state.ended||state.resume&&index===c.last){endChapter();return}
     if(state.resume){syncChapter(lines[index+1][0]-c.at);start()}
     else{playing=false;controls();syncChapter(seconds);ambience();explore()}
    },530);
   },false,state.pos,t=>{
    state.pos=t;paintLine(index,bank,t,true);
   });
  }
  ar.onclick=()=>{
   if(view!=='story')return;
   welcoming=false;
   help={pos:0,bank:'story-ar',resume:help?.resume??playing,ended:help?.ended??finished};
   start();
  };
  function changeTrack(lang,slow){
   const rewind=language!==lang;
   if(!rewind&&slow===gentleOn&&!help)return;
   const ratio=clamp((seconds+chapters[current].at-lines[index][0])/lines[index][1],0,1);
   const wasHelp=!!help;
   const wasPlaying=playing;
   cancelAdvance();hush();dismiss();hideExplore();
   help=null;welcoming=false;seeking=false;
   language=lang;gentleOn=slow;setTrack();
   const c=chapters[current];
   syncChapter(finished?c.duration:lines[index][0]-c.at+(rewind||wasHelp?0:ratio*lines[index][1]));
   controls();
   if(wasPlaying)start();else explore();
  }
  langButtons.forEach(b=>b.onclick=()=>changeTrack(b.lang,gentleOn));
  gentle.onclick=()=>changeTrack(language,!gentleOn);
  function selectChapter(c){
   if(c<0||c>=chapters.length)return;
   if(finished&&current===c&&++replays===2&&!gentleOn&&!reduced.matches){
    gentle.animate?.([{scale:1},{scale:1.07},{scale:1}],{duration:750});
   }
   if(c!==current)replays=0;
   cancelAdvance();hush();dismiss();seeking=false;
   help=null;welcoming=!guideSeen&&current===0&&c===0&&language==='en'&&!en.children.length;
   current=c;finished=false;durationLabel();syncChapter(0);start();
  }
  function beginSeek(){
   if(seeking)return;
   seeking=true;resumeSeek=playing;help=null;
   pause();dismiss();
  }
  function finishSeek(){
   if(!seeking)return;
   seeking=false;
   if(document.hidden||view!=='story')return;
   if(seconds>=chapters[current].duration-.011)endChapter();
   else if(resumeSeek)start();
   else{controls();explore()}
  }
  seek.oninput=()=>{
   beginSeek();finished=false;
   syncChapter(Number(seek.value));
  };
  seek.onkeydown=e=>{
   const delta={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];
   if(!delta||seeking)return;
   e.preventDefault();beginSeek();finished=false;
   syncChapter(seconds+delta);finishSeek();
  };
  seek.onchange=finishSeek;seek.onblur=finishSeek;seek.onpointercancel=finishSeek;
  const gear=$('.gear'),options=$('#readerOptions'),hold=$('.holdNext'),pref='moshi.tales.continuous.1';
  try{automatic=localStorage.getItem(pref)!=='false'}catch{}
  auto.setAttribute('aria-checked',String(automatic));
  function cancelAdvance(){
   clearTimeout(completionTimer);
   hold.hidden=true;next.classList.remove('counting');
   stops.forEach(b=>b.classList.remove('departing'));
  }
  function countDown(){
   cancelAdvance();
   if(document.hidden||!options.hidden||view!=='story'||!finished||!automatic)return;
   hold.hidden=false;next.classList.add('counting');
   if(current<stops.length-1)stops[current].classList.add('departing');
   function tick(n){
    if(signal.aborted||document.hidden||view!=='story'||!finished||!automatic)return cancelAdvance();
    if(!n){cancelAdvance();advance();return}
    hold.querySelector('b').textContent='٠١٢٣'[n];
    completionTimer=setTimeout(()=>tick(n-1),1000);
   }
   tick(3);
  }
  hold.onclick=()=>{cancelAdvance();play.focus()};
  function settings(open){
   options.hidden=!open;gear.setAttribute('aria-expanded',String(open));
   if(open)cancelAdvance();else if(finished&&automatic)countDown();
  }
  gear.onclick=()=>settings(options.hidden);
  root.addEventListener('click',e=>{
   if(!options.hidden&&!$('.readerSettings').contains(e.target))settings(false);
  },true);
  auto.onclick=()=>{
   automatic=!automatic;auto.setAttribute('aria-checked',String(automatic));
   try{localStorage.setItem(pref,String(automatic))}catch{}
   settings(false);gear.focus();
  };
  function bridge(){
   cancelAdvance();help=null;welcoming=false;hideExplore();clearLight();
   change('bridge');$('.rush').focus({preventScroll:true});
  }
  play.onclick=()=>playing?pause():finished?selectChapter(current):start();
  prev.onclick=()=>selectChapter(current-1);
  next.onclick=advance;
  stops.forEach((b,i)=>b.onclick=()=>selectChapter(i));

  // Anchor touch targets to the live drawing, including moving props. On small
  // screens keep the first relevant object when two targets would overlap.
  const labels={
   ribbon:['red ribbon','شريط أحمر'],hair:['long hair','شعر طويل'],friends:['friends','أصدقاء'],
   sunshine:['sunshine','ضوء الشمس'],leaves:['leaves','أوراق النبات'],
   lina:['Lina','لينا'],karim:['Karim','كريم'],nadia:['Nadia','نادية'],
   yousif:['Yousif','يوسف'],moshi:['Moshi','موشي']
  };
  function discover(k,button){
   const [name,meaning]=labels[k]||[k,glossary[k]];
   const word=document.createElement('b');word.lang='en';word.dir='ltr';word.textContent=name;
   tip.dir='ltr';tip.replaceChildren(word,document.createTextNode(meaning));tip.hidden=false;
   clearTimeout(markerTimer);
   const spoken=name.toLowerCase().split(' ').map(key=>({key}));
   speak(spoken,button,()=>{
    speak([{bank:'story-help',key:'a-'+k}],button,()=>{
     markerTimer=setTimeout(()=>{tip.hidden=true},1450);
    });
   });
  }
  function explore(){
   const valley=$('.valley'),land=$('.land');
   if(view!=='story'||playing||seeking||finished||document.hidden||signal.aborted)return;
   const box=valley.getBoundingClientRect(),matrix=land.getScreenCTM();
   if(!matrix||box.width<1)return;
   const size=clamp(box.width*.067,44,68),used=[];
   markers.replaceChildren();markers.hidden=false;
   function point(k,x,y){
    x=clamp(x-box.left,size/2,box.width-size/2);
    y=clamp(y-box.top,size/2,box.height-size/2);
    if(used.some(([a,b])=>Math.abs(x-a)<size&&Math.abs(y-b)<size))return;
    const b=btn('');b.setAttribute('aria-label','استمع إلى '+(labels[k]?.[1]||glossary[k]));
    b.style.cssText='left:'+x+'px;top:'+y+'px;width:'+size+'px;height:'+size+'px';
    b.onclick=()=>discover(k,b);
    used.push([x,y]);markers.append(b);
   }
   function at(k,x,y){
    const p=new DOMPoint(x,y).matrixTransform(matrix);point(k,p.x,p.y);
   }
   function anchor(k,node,rx=.5,ry=.5){
    if(!node||node.closest('[visibility=hidden]'))return;
    const r=node.getBoundingClientRect();
    if(r.width>0)point(k,r.x+r.width*rx,r.y+r.height*ry);
   }
   const {actors,prop,hairBow}=gardenArt,cue=rows[index][0];
   const num={tall:'nine',karim:'nine',grade:'four',lina:'eight',three:'three'}[cue];
   if(num)anchor(num,prop,.2,.5);
   if(index>=id('lina')&&index<=id('safe')){
    if(hairBow.getAttribute('visibility')==='visible')anchor('ribbon',hairBow,.88,.45);
    else anchor('ribbon',$('#ms-ribbon use'));
   }
   if(cue==='long')at('hair',702,269);
   if(index<=id('short'))anchor('seed',$('#ms-magic use'));
   if(index<=id('rescue'))at('tree',170,143);
   if(cue==='water'||cue==='return')anchor('water',$('#ms-actions use[href="#ms-can"]'));
   if(cue==='leaves')anchor('leaves',$('#ms-stalk path:nth-child(2)'));
   if(index>=id('wind')&&index<=id('rules'))anchor('plant',$('#ms-stalk path:nth-child(2)'));
   if(index>=id('flower')){at('flower',466,235);at('friends',710,363)}
   if(cue==='sun'||cue==='together')at('sunshine',319,130);
   if(cue==='classroom'||cue==='rules')at('classroom',460,210);
   if(index<id('flower')&&cue!=='long'){
    for(const [name,person] of Object.entries(actors)){
     if(person.body.getAttribute('visibility')==='visible')anchor(name,person.body,.5,.72);
    }
   }
   if(used.length<4)at('moshi',220,383);
   if(used.length<4&&cue!=='classroom'&&cue!=='rules')anchor('school',$('#ms-building'),.73,.6);
   if(used.length<4&&index>id('rescue'))at('playground',175,218);
  }
  const watch=new ResizeObserver(()=>{if(!markers.hidden)explore()});
  watch.observe($('.valley'));
  signal.addEventListener('abort',()=>{watch.disconnect();clearTimeout(markerTimer)},{once:true});
  function replayMemory(){
   dismiss();showLine(cue);$('.trouble').hidden=true;
   speak([{key:'line'+cue}],null,()=>{
    en.children[lit]?.classList.remove('speaking');lit=-1;scene(cue,1);
   },false,0,(_t,p,n)=>{
    if(n!==lit){en.children[lit]?.classList.remove('speaking');en.children[n]?.classList.add('speaking');lit=n}
    scene(cue,p,true);
   });
  }
  $('.rewind').onclick=replayMemory;
  $('.backQuiz').onclick=leave;
  $('.tell').onclick=()=>{change('story');doneScenes.clear();selectChapter(0)};
  $('.rush').onclick=$('.direct').onclick=exercises;
  $('.review').onclick=()=>{change('room');openArea(tab);tabs[tab].focus({preventScroll:true});introduceShelf()};
  $('.leave').onclick=bridge;
  document.addEventListener('visibilitychange',()=>{
   if(document.hidden){seeking=false;sounds.suspend();pause()}else{ambience();explore()}
  },{signal});
  root.addEventListener('click',e=>{if(!en.contains(e.target))dismiss()});
  root.addEventListener('keydown',e=>{
   if(e.key!=='Escape')return;
   if(!options.hidden){settings(false);gear.focus();return}
   if(selectedWord)dismiss();else if(openWord)hideMini();else if(view==='room')bridge();else leave();
  });
  function hideMini(){
   openWord?.setAttribute('aria-expanded','false');openWord=null;mini.hidden=true;
  }
  function pin(){
   if(!openWord)return;
   const r=openWord.getBoundingClientRect(),p=page.getBoundingClientRect(),half=mini.offsetWidth/2;
   const x=r.left-p.left+r.width/2-page.clientLeft,mid=clamp(x,half+3,page.clientWidth-half-3);
   mini.style.left=mid+'px';mini.style.top=(r.top-p.top-page.clientTop-11)+'px';
   mini.style.setProperty('--tail',(half+x-mid)+'px');
  }
  function popup(btn,k,meaning){
   if(openWord===btn){hideMini();hush();return}
   hideMini();openWord=btn;btn.setAttribute('aria-expanded','true');
   meaningKey=k;$('.tile').replaceChildren(extract(k));$('.mini strong').textContent=meaning;
   mini.hidden=false;pin();listenWord(k);
  }
  function listenWord(k){
   speak([{key:k}],$('.repeat'),tab===1?()=>mark():null);
  }
  $('.repeat').onclick=()=>listenWord(meaningKey);
  root.addEventListener('click',e=>{if(!mini.contains(e.target)&&!phrase.contains(e.target))hideMini()});
  function applyArabic(){
   $('.translate').setAttribute('aria-pressed',shown);
   $('.meaning-line').style.visibility=shown?'visible':'hidden';
  }
  function btn(text){
   const b=document.createElement('button');b.type='button';b.textContent=text;return b;
  }
  function drawStudy(i){
   const vocab=tab===1,info=vocab?deck[i]:null;
   const row=vocab?info[2]:i;
   const keys=vocab?[info[0]]:rows[i][2].split(' ');
   phrase.classList.toggle('single',vocab);
   phrase.replaceChildren(...keys.map(w=>{
    const b=btn(w),k=vocab?w:key(w);
    b.setAttribute('aria-expanded','false');
    b.onclick=()=>popup(b,k,friendsTale.wordMeaning(k,rows[row][0]));return b;
   }));
   $('.meaning-line').textContent=vocab?info[1]:rows[i][3];applyArabic();
   $('.toSounds').hidden=!vocab||!info[3];$('.translate').hidden=vocab;
   if(vocab)$('.meaning-line').style.visibility='visible';
  }
  $('.toSounds').onclick=()=>{spots[2]=spots[1];switchArea(2)};
  function mark(prompt=true){
   const first=!completed[tab].has(spots[tab]);
   completed[tab].add(spots[tab]);count();
   if(tab===2)progressFor(2,completed[2].size===totals[2]);
   if(prompt&&(first||tab===2))inviteStep($('.more'));
  }
  function listen(slow){
   const vocab=tab===1,k=vocab?deck[spots[1]][0]:'line'+spots[0];
   const control=slow?$('.slower'):$('.normal');
   let prev=-1;
   speak([{key:k}],control,()=>{
    phrase.children[prev]?.classList.remove('playing');mark();
   },slow,0,(t,p,n)=>{
    if(n===prev)return;
    phrase.children[prev]?.classList.remove('playing');phrase.children[n]?.classList.add('playing');prev=n;
   });
  }
  $('.normal').onclick=()=>listen(false);
  $('.slower').onclick=()=>listen(true);
  $('.translate').onclick=()=>{shown=!shown;applyArabic()};
  const sounds=practiceSounds({$,btn,speak,mark});
  function listenGame(){
   const i=spots[3];playedSound=true;
   say(games[i][0],$('.hear'));
   if(!guess)$('.result').textContent='أيّ صورة تناسب ما سمعت؟';
  }
  $('.hear').onclick=listenGame;
  function game(i){
   const [k,keys]=games[i];
   playedSound=false;guess=false;seen=0;
   $('.result').textContent='اضغط على زرّ الصوت أولًا.';
   $('.picks').replaceChildren(...keys.map(key=>{
    const b=btn('');b.setAttribute('aria-label',glossary[key]);b.appendChild(extract(key));
    b.onclick=()=>{
     if(!playedSound){listenGame();return}
     if(guess)return;
     if(key===(games[i][3]||k)){
      b.classList.remove('glimmer');b.classList.add('right');guess=true;mark(false);
      const item=deck.find(d=>d[0]===k);
      $('.result').textContent='أحسنت!  '+k+'  ·  '+item[1];
      $('.note').textContent=seen&&!shortList?'عرفتها! سنراجعها معًا بعد قليل.':'يمكنك سماعها مجدّدًا أو المتابعة.';
      if(!seen||shortList)repeatList=repeatList.filter(x=>x!==i);
      speak([{key:k}],$('.hear'),()=>inviteNext($('.more')));
     }else{
      if(!repeatList.includes(i))repeatList.push(i);
      seen++;b.classList.add('tried');b.disabled=true;
      $('.result').textContent='نسمعها مرّة ثانية، على مهل.';
      hintOn=true;advice();say(k,$('.hear'),true);
      if(seen===2){
       $('.picks button:not(:disabled)').classList.add('glimmer');
       $('.note').textContent='لمسة أخيرة! اختر الصورة المضيئة.';
      }
     }
     count();
    };
    return b;
   }));
  }
  function advice(){
   const i=spots[tab],example=deck[i],t=$('.note');
   $('.hint').setAttribute('aria-pressed',hintOn);
   if(hintOn)t.textContent=tab===0?rows[i][4]:tab===3?games[i][2]:example[4];
   else t.textContent=[
    'المس أيّ كلمة لتسمعها وترى معناها.',
    'استمع إلى الكلمة ثم قلها مع موشي.',
    '',
    shortList?'نراجع الكلمات التي احتجت فيها إلى مساعدة.':'خذ وقتك. تستطيع تكرار الصوت متى شئت.'
   ][tab];
  }
  $('.hint').onclick=()=>{

   hintOn=!hintOn;advice();
   if(tab===3&&hintOn&&!playedSound)listenGame();
  };
  function count(){
   const retry=tab===3&&shortList;
   const i=retry?shortList.indexOf(spots[3]):spots[tab],length=retry?shortList.length:totals[tab],final=i===length-1;
   $('.prior').disabled=i===0;
   const counter=$('.counter');
   const total=$('.pageTotal');
   total.textContent=String(length);
   total.setAttribute('aria-label','المجموع '+length);
   const windowSize=page.clientWidth<556?3:5;
   const start=clamp(i-Math.floor(windowSize/2),0,Math.max(0,length-windowSize));
   counter.replaceChildren(...Array.from({length:Math.min(length,windowSize)},(_,j)=>{
    const n=start+j,pos=retry?shortList[n]:n,b=btn(String(n+1));
    const done=completed[tab].has(pos);
    b.classList.toggle('filled',done);
    b.setAttribute('aria-label','صفحة '+(n+1)+' من '+length+(done?'، مكتملة':''));
    b.setAttribute('aria-current',i===n?'page':'false');
    b.onclick=()=>{spots[tab]=pos;openArea(tab)};
    return b;
   }));
   $('.more span').textContent=!final?'التالي':tab===3?(repeatList.length&&!retry?'أراجعها':'يلا نتمرّن'):['الكلمات','الأصوات','الصُّوَر'][tab];
  }
  let words,pictures;
  if(!memory&&typeof wordQuestProgress==='function')progressFor(1,wordQuestProgress().full,true);
  function exitPracticeCard(){
   words?.hide();pictures?.hide();lodge.classList.remove('onWords','onPictures');
  }
  function openArea(n){
   stopPulses();pendingArea=-1;
   exitPracticeCard();
   if(n!==3)shortList=null;
   sounds.leave();hush();hideMini();tab=n;
   nudges.get($('.more'))?.cancel();
   tabs.forEach((b,j)=>b.setAttribute('aria-pressed',j===n));
   host.scrollTop=0;
   if(n===0&&lessonResources){
    lodge.classList.add('onJourney');page.hidden=true;mount.hidden=false;
    enterJourney();return
   }
   hideJourney();
   if(n===1&&typeof createWordQuest==='function'){
    page.hidden=true;lodge.classList.add('onWords');
    words??=createWordQuest({desk,root,gardenArt,speak,hush,inviteNext:inviteStep,progressFor,host,signal,exercises,ctx:context,
     phonics:i=>{spots[2]=i;switchArea(2)}});
    words.show();return
   }
   if(n===3&&typeof createPictureQuest==='function'){
    page.hidden=true;lodge.classList.add('onPictures');
    pictures??=createPictureQuest({desk,root,gardenArt,speak,hush,inviteNext:inviteStep,progressFor,host,signal,exercises,ctx:context});
    pictures.show();return
   }
   drawArea(n)
  }
  function drawArea(n){
   page.classList.toggle('soundPage',n===2);$('.advice').hidden=n===2;hintOn=false;
   const i=spots[n],isGame=n===3;
   $('.focus-scene').hidden=isGame;$('.study').hidden=n>1;$('.find').hidden=!isGame;$('.phonics').hidden=n!==2;
   if(!isGame){
    const row=n===0?i:deck[i][2];
    scene(row,.92);
    $('.vista').setAttribute('aria-label',rows[row][3]);
    if(n<2)drawStudy(i);else sounds.open(deck[i]);
   }else game(i);
   if(n!==2)advice();
   count();
   host.scrollTop=0;
  }
  tabs.forEach((b,n)=>b.onclick=()=>{if(shortList&&n===3){shortList=null;spots[3]=0;openArea(n)}else switchArea(n)});
  $('.prior').onclick=()=>{
   if(tab===3&&shortList){
    const at=shortList.indexOf(spots[3]);
    if(at>0){spots[3]=shortList[at-1];openArea(3)}
   }else if(spots[tab]>0){spots[tab]--;openArea(tab)}
  };
  $('.more').onclick=()=>{
   if(tab<2)mark(false);
   if(tab===3&&shortList){
    const at=shortList.indexOf(spots[3]);
    if(at<shortList.length-1){spots[3]=shortList[at+1];openArea(3)}
    else{shortList=null;spots[3]=0;exercises()}
   }
   else if(spots[tab]<totals[tab]-1){spots[tab]++;openArea(tab)}
   else if(tab!==3){switchArea(tab+1)}
   else if(repeatList.length){
    shortList=repeatList.slice();spots[3]=shortList[0];openArea(3);
    $('.note').textContent='هذه كلمة سمعناها من قبل. تذكّر صورتها.';
   }else exercises();
  };
  const reflow=()=>{motion.finish();position();pin();if(view==='room'&&!page.hidden)count()};
  window.addEventListener('resize',reflow,{signal});
  cleanup=()=>{motion.cancel();stopPulses();exitPracticeCard();journey?.hide();cancelAdvance();sounds.leave();hush();music.pause();effect.pause()};
  magicBridge(root,signal,context,setTheme);
  change(mode);
  if(mode==='bridge')bridge();
  else{
   if(memory){$('.backQuiz').focus({preventScroll:true});replayMemory()}
   else{play.focus({preventScroll:true});selectChapter(0)}
  }
 }
 return {open,close,prepare,applies};
})();
