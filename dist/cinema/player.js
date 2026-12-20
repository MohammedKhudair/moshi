// Shared scene player for the final lesson of each configured unit.
const cinema=(()=>{

 const gloss={
  once:'ذات مرّة',there:'هناك',was:'كان',a:'أداة نكرة',big:'كبير',lion:'أسد',one:'واحد',day:'يوم',
  small:'صغير',mouse:'فأر',ran:'ركض',over:'فوق',the:'الـ (للتعريف)',lions:'للأسد',head:'رأس',
  caught:'أمسك',youre:'أنت',smaller:'أصغر',than:'مِن',me:'أنا',and:'و',im:'أنا',going:'ذاهب',to:'إلى',
  eat:'يأكل',you:'أنت',said:'قال',let:'دَعْ',go:'يذهب',i:'أنا',may:'قد',help:'يساعد',laughed:'ضحك',
  he:'هو',happy:'سعيد',so:'لذلك',later:'لاحقًا',that:'ذلك',went:'ذهب',for:'لِـ',walk:'نزهة',
  in:'في',net:'شبكة',roared:'زأر',heard:'سمع',him:'إيّاه',how:'كيف',can:'يستطيع',will:'سوف',show:'يُري',
  started:'بدأ',chewing:'القضم',at:'عند',last:'الأخير',free:'حرّ',thank:'يشكر',but:'لكن',good:'جيّد',friend:'صديق'
 };
 const clean=word=>word.toLowerCase().replace(/[^a-z]/g,'');
 const glyph=d=>'<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>';
 const rewind=glyph('M3 3v6h6M3 9a9 9 0 1 1 1 9');
 const pauseIcon=glyph('M8 5v14M16 5v14');
 const stamp=seconds=>Math.floor(seconds/60)+':'+String(Math.floor(seconds%60)).padStart(2,'0');
 let running=null,translated=true,silent=false;
 const applies=()=>Boolean(finales[unitNo])&&li===lessons.length-1&&!review&&!exam;
 function close(){
  running?.destroy();
  running=null;
 }
 function reset(){close();translated=true;silent=false}
 function show(){
  const spec=finales[unitNo];
  const {starts,scenes,phases,projectAt}=spec;
  const index=starts.findLastIndex(offset=>step>=offset);
  close();
  const scene=scenes[index],last=index===scenes.length-1;
  const voice=new Audio();
  voice.src='cinema/'+spec.voice+(index+1)+'.mp3';
  voice.preload='auto';
  const rate=scene.lessonClips ? .78 : .88;
  voice.defaultPlaybackRate=voice.playbackRate=rate;
  voice.muted=silent;
  let line,word,animation,playing=false,finished=false,disposed=false,lookup,clock=0;
  const sceneLabel=(projectAt?'الخطوة ':'المشهد ')+(index+1)+' من '+phases;
  app.innerHTML=`<section class="movie">
   <div class="movieTop">
    <a class="iconBtn" href="${unitLink(unitNo)}" aria-label="خروج">${icon('close')}</a>
    <b><span aria-hidden="true">${spec.symbol}</span> ${spec.name}</b>${focusTools()}
   </div>
   <div class="movieBody">
    <div class="movieTitle"><h1>${en(spec.title)}</h1>
     <span>${sceneLabel} · ${scene.title}</span>
    </div>
    <div class="movieScreen">
     <div id="stage"></div>
     <div class="transport" dir="ltr">
      <button id="playScene" aria-label="تشغيل المشهد">${icon('play',20)}</button>
      <button id="replayScene" aria-label="إعادة المشهد" title="إعادة المشهد">${rewind}</button>
      <input type="range" id="movieTime" min="0" max="${scene.ms}" step="1" value="0" aria-label="توقيت المشهد">
      <b id="movieClock"></b>
      <button id="readAlone" dir="rtl"></button>
     </div>
    </div>
    <div class="captions">
     <div id="sentence" lang="en" dir="ltr"></div>
     <div id="filmAr"></div>
     <div class="captionOptions">
      <button id="showAr"></button>
      <span id="wordHint">اضغط على كلمة لتتعلّمها</span>
     </div>
     <p id="filmMoral" hidden>${spec.moral||''}</p>
    </div>
    <div class="movieNav">
     <button class="plain" id="filmPrev" ${index?'':'disabled'}>${glyph('M9 5l7 7-7 7')} السابق</button>
     <span class="reels" aria-label="${sceneLabel}">${Array.from({length:phases},(_,i)=>'<i class="'+(i===index?'here':i<index?'seen':'')+'"></i>').join('')}</span>
     <button class="primary" id="filmNext">${last?(projectAt?'صمّم ملصقك':'ابدأ التمارين'):'التالي '+glyph('M15 5l-7 7 7 7')}</button>
    </div>
   </div>
  </section>`;
  const draw=spec.stage.mount($('stage'),index);
  const time=$('movieTime'),toggle=$('playScene'),hint=$('wordHint');
  const music=score(voice,index,scene.lessonClips?'pages':spec.score);
  function controls(){
   toggle.innerHTML=playing?pauseIcon:icon('play',20);
   toggle.setAttribute('aria-label',playing?'إيقاف مؤقت':finished?'إعادة التشغيل':'تشغيل المشهد');
   $('readAlone').innerHTML=icon(silent?'mute':'sound',18)+(silent?'شاهد واستمع':'اقرأ بنفسك');
   $('readAlone').setAttribute('aria-pressed',String(silent));
   $('showAr').textContent=translated?'إخفاء الترجمة':'إظهار الترجمة';
   $('showAr').setAttribute('aria-expanded',String(translated));
   $('filmAr').hidden=!translated;
   $('filmMoral').hidden=!(spec.moral&&last&&finished);
  }
  function paint(ms){
   clock=Math.max(0,Math.min(scene.ms,ms));
   const cue=scene.lines.findLast(l=>clock>=l.start)||scene.lines[0];
   if(line!==cue){
    line=cue;
    $('sentence').innerHTML=line.en.split(' ').map(w=>'<button type="button">'+w+'</button>').join(' ');
    $('filmAr').textContent=line.ar;
   }
   const times=line.times;
   const token=times.findIndex((start,i)=>i%2===0&&clock>=start&&clock<times[i+1]);
   const active=token<0?null:$('sentence').children[token/2];
   if(word!==active){
    word?.classList.remove('lit');word=active;word?.classList.add('lit');
   }
   draw(clock,active?line.role:'',scene.lines.indexOf(line),line);
   time.value=clock;
   time.style.setProperty('--elapsed',100*clock/scene.ms+'%');
   const label=stamp(clock/(1000*rate))+' / '+stamp(scene.ms/(1000*rate));
   if($('movieClock').textContent!==label){
    $('movieClock').textContent=label;time.setAttribute('aria-valuetext',label);
   }
  }
  function tick(){
   if(disposed||!playing)return;
   paint(voice.currentTime*1000);
   animation=requestAnimationFrame(tick);
  }
  function clearWord(){
   lookup?.pause();lookup=null;
   hint.textContent='اضغط على كلمة لتتعلّمها';
   $('sentence').querySelector('.chosenWord')?.classList.remove('chosenWord');
  }
  function pause(){
   playing=false;
   voice.pause();music.pause();
   if(animation!=null)cancelAnimationFrame(animation);
   controls();
  }
  function play(){
   if(playing||disposed)return;
   clearWord();
   if(finished){voice.currentTime=0;paint(0)}
   finished=false;playing=true;
   controls();music.unlock();
   voice.play().catch(error=>{
    if(disposed||!playing||error.name==='AbortError')return;
    pause();
    hint.textContent='اضغط على التشغيل لبدء المشهد';
   });
  }
  voice.onplaying=()=>{
   if(!playing||disposed)return;
   if(animation!=null)cancelAnimationFrame(animation);
   music.sync();tick();
  };
  voice.onwaiting=music.pause;
  voice.onpause=()=>{if(playing&&voice.paused&&!voice.ended)pause()};
  voice.onended=()=>{if(!disposed){finished=true;pause();paint(scene.ms)}};
  voice.onerror=()=>{
   if(disposed)return;
   pause();hint.textContent='تعذّر الصوت. حرّك الشريط لقراءة المشهد.';
  };
  time.oninput=()=>{
   clearWord();finished=false;controls();
   const ms=Number(time.value);
   paint(ms);music.pause();voice.currentTime=ms/1000;
  };
  voice.onseeked=()=>{if(playing&&!disposed)music.sync()};
  toggle.onclick=()=>playing?pause():play();
  $('replayScene').onclick=()=>{pause();finished=true;play()};
  $('readAlone').onclick=()=>{
   silent=!silent;voice.muted=silent;controls();
   if(!playing)play();
  };
  $('showAr').onclick=()=>{translated=!translated;controls()};
  $('sentence').onclick=event=>{
   const btn=event.target.closest('button');
   if(!btn)return;
   pause();clearWord();word?.classList.remove('lit');word=null;
   const key=clean(btn.textContent);
   const meaning=spec.words?.[key]||({
    caught:index===2?'عَلِق':'أمسك',going:'going to · سوف',thank:'thank you · شكرًا لك',
    last:'at last · أخيرًا',at:'at last · أخيرًا',one:'one day · ذات يوم'
   })[key]||gloss[key];
   hint.innerHTML=meaning.includes(' · ')?en(meaning.split(' · ')[0])+' · '+meaning.split(' · ')[1]:en(btn.textContent.replace(/[“”!?.,]/g,''))+' · '+meaning;
   btn.classList.add('chosenWord');
   lookup=new Audio();
   if(scene.lessonClips&&speech[key]===undefined){
    // Use the exact take heard in this scene for words outside the dictionary.
    const slot=2*Array.from($('sentence').children).indexOf(btn);
    const clip=lookup,from=line.times[slot]/1000,to=line.times[slot+1]/1000;
    clip.src=voice.src;
    clip.currentTime=from;
    const watch=()=>{
     if(clip!==lookup||clip.paused)return;
     if(clip.currentTime>=to)clip.pause();
     else requestAnimationFrame(watch);
    };
    clip.onplaying=watch;
   }else lookup.src=speech[key]===undefined?'cinema/'+key+'.mp3':'audio/'+speech[key]+'.mp3';
   lookup.playbackRate=rate;
   lookup.play().catch(()=>{});
  };
  function change(direction){
   if(disposed)return;
   step=starts[index+direction]??projectAt??current().learn.length;
   if(direction>0)progress(step);
   showStep();
  }
  $('filmPrev').onclick=()=>{if(index)change(-1)};
  $('filmNext').onclick=()=>change(1);
  function suspend(){pause();clearWord()}
  running={suspend,update:music.sync,destroy(){
   suspend();disposed=true;
   music.destroy();
   voice.onpause=voice.onended=voice.onplaying=voice.onwaiting=voice.onseeked=voice.onerror=null;
   voice.removeAttribute?.('src');voice.load?.();
  }};
  controls();paint(0);window.scrollTo(0,0);play();
 }
 // Keep score and wildlife aligned to the narrator, including on pause and seek.
 function score(audio,index,trackName){
  const request=new AbortController();
  let track,buffer,loading=false;
  function pause(){
   if(track){track.stop();track.disconnect();track=null}
  }
  function unlock(){
   if(lessonMusic.muted())return;
   try{
    toneCtx??=new (window.AudioContext||window.webkitAudioContext)();
    if(toneCtx.state!=='running')toneCtx.resume().catch(()=>{});
   }catch{return}
  }
  async function sync(){
   pause();
   if(request.signal.aborted||audio.paused||lessonMusic.muted()||loading)return;
   unlock();
   if(!toneCtx)return;
   try{
    if(!buffer){
     loading=true;
     const res=await fetch(trackName==='pages'?'music/pages.mp3':'cinema/'+trackName+(index+1)+'.mp3',{signal:request.signal});
     if(!res.ok)throw Error('score');
     buffer=await toneCtx.decodeAudioData(await res.arrayBuffer());
     if(request.signal.aborted||audio.paused||lessonMusic.muted())return;
    }
    track=toneCtx.createBufferSource();
    track.buffer=buffer;track.playbackRate.value=audio.playbackRate;
    const gain=toneCtx.createGain();gain.gain.value=trackName==='pages'?.09:.21;
    track.connect(gain);gain.connect(toneCtx.destination);
    track.start(0,audio.currentTime);
   }catch{pause()}finally{loading=false}
  }
  return {sync,unlock,pause,destroy(){request.abort();pause()}};
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)running?.suspend()});
 addEventListener('pagehide',()=>running?.suspend());
 return {applies,show,reset,leave(){if(running){close();lessonMusic.start(learn?.project?'studio':'lesson')}},
  music(){lessonMusic.toggle(true);running?.update()}};
})();
