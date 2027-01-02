// An optional, ungraded prologue. No lesson step or test is advanced by this player.
const explanation=(()=>{
 const rate=.84;
 const stamp=t=>Math.floor(t/rate/60)+':'+String(Math.floor(t/rate)%60).padStart(2,'0');
 const glyph=d=>'<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.6"><path d="'+d+'"/></svg>';
 const replay=glyph('M3 4v6h6M3 10a9 9 0 1 1 2 8');
 const playIcon=glyph('M6 4l13 8-13 8Z'),pauseIcon=glyph('M8 5v14M16 5v14');
 const skip=glyph('M6 5v14M18 5l-8 7 8 7');
 let current=null;
 function close(){
  current?.dispose();
  current=null;
 }
 function layout({titles,track,portrait}){
  return '<section id="tutor" aria-label="موشي يشرح لك">'+
   '<div class="tutorTop"><a class="iconBtn" href="'+unitLink(unitNo)+'" aria-label="خروج">'+icon('close')+'</a>'+
   '<h1>موشي يشرح لك</h1>'+focusTools()+'</div>'+
   '<div class="tutorBody"><div class="tutorParts" role="group" aria-label="مشاهد الشرح">'+
    titles.map((title,i)=>'<button type="button" data-scene="'+i+'" aria-label="'+title+'"><b>'+(i+1)+'</b>'+title+'</button>').join('')+'</div>'+
   '<div class="tutorStage"><div class="tutorFilm"><div class="tutorBoard">'+teacherBoard.svg(!!portrait)+
    '<div id="tutorWords" dir="auto"></div></div>'+
    '<div class="tutorBar" dir="ltr">'+
     '<button id="tutorPlay" aria-label="تشغيل الشرح">'+playIcon+'</button>'+
     '<button id="tutorReplay" aria-label="إعادة المشهد" title="إعادة المشهد">'+replay+'</button>'+
     '<input id="tutorSeek" type="range" aria-label="موضع الشرح" min="0" max="'+track.duration+'" step=".01" value="0">'+
     '<span id="tutorTime"></span></div></div></div>'+
   '<div class="tutorRead"><div id="tutorCaption" dir="auto"></div><div id="tutorHint" dir="auto" role="status"></div></div>'+
   '<div id="tutorTask" role="group" aria-labelledby="tutorCaption" hidden></div>'+
   '<div class="tutorBottom"><button id="tutorSkip" class="soft">تخطَّ الشرح وابدأ الدرس '+skip+'</button></div>'+
   '</div></section>';
 }
 function open(lesson){
  if(lesson.audio==="friends" && moshiTales.applies() && typeof openClassroom==="function"){
   close();stop();learn=quiz=null;current=openClassroom(close);return;
  }
  const {meanings,tips,track,questions,chimes,boardWords,portrait}=lesson;
  const {parts,lines,duration,mouth}=track;
  const firstLines=parts.map(start=>lines.find(line=>line.words[0][1]>=start));
  close();
  stop();
  learn=quiz=null;
  app.innerHTML=layout(lesson);
  const tales=moshiTales.applies();
  if(tales)$('tutorSkip').innerHTML='تخطَّ الشرح وابدأ الحكاية '+skip;
  // Older mobile engines without container units still need to fit the available row.
  let sizeObserver;
  if(typeof ResizeObserver!=='undefined'&&!window.CSS?.supports('width','1cqh')){
   const film=app.querySelector('.tutorFilm');
   const bar=app.querySelector('.tutorBar');
   sizeObserver=new ResizeObserver(([entry])=>{
    const {height,width}=entry.contentRect;
    film.style.width=Math.min(width,Math.max(0,height-bar.offsetHeight)*960/446)+'px';
   });
   sizeObserver.observe(app.querySelector('.tutorStage'));
  }
  const voice=new Audio();
  const url='explain/'+lesson.audio+'.mp3';
  const download=new AbortController();
  // The requested position is authoritative until the media element confirms a seek.
  let position=0,ready=false,seeking=false,wantsPlay=true,playRequest=0;
  let objectUrl,retried=false;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const seek=$('tutorSeek'),play=$('tutorPlay'),task=$('tutorTask'),hint=$('tutorHint'),caption=$('tutorCaption');
  const tabs=app.querySelectorAll('[data-scene]');
  let frame,disposed=false,solved=0,asking=false,ended=false,failed=false;
  let previousLine,previousWord,previousPart,previousBoard,lastTime=0;
  function dispose(){
   disposed=true;
   download.abort();
   sizeObserver?.disconnect();
   if(frame!=null)cancelAnimationFrame(frame);
   document.removeEventListener('visibilitychange',visibility);
   voice.onloadedmetadata=voice.onseeked=null;
   voice.onwaiting=voice.onplaying=voice.onpause=voice.onended=voice.ontimeupdate=voice.onerror=null;
   voice.pause();
   voice.removeAttribute?.('src');
   voice.load?.();
   if(objectUrl)URL.revokeObjectURL(objectUrl);
   lessonMusic.stop();
  }
  current={dispose,suspend};
  function controls(playing){
   play.innerHTML=playing?pauseIcon:playIcon;
   play.title=playing?'إيقاف مؤقت':ended?'إعادة الشرح':'تشغيل الشرح';
   play.setAttribute('aria-label',play.title);
   play.disabled=asking||failed;
   lessonMusic.hold(!playing||!ready||seeking||voice.paused);
  }
  function question(on){
   asking=on;
   task.hidden=!on;
   hint.textContent='';
   if(!on){task.replaceChildren();return}
   const q=questions[solved];
   suspend();
   const count=questions.length>1?'<span class="tutorCount">'+(solved+1)+' من '+questions.length+'</span>':'';
   task.innerHTML='<div class="tutorPrompt">'+count+'<bdi lang="en" dir="ltr">'+q.phrase+'</bdi></div>'+
    '<div class="tutorAnswers" dir="ltr">'+q.choices.map(word=>'<button lang="en" data-word="'+word+'">'+word+'</button>').join('')+'</div>';
   for(const button of task.querySelectorAll('button'))button.onclick=()=>answer(button,q);
   task.querySelector('button').focus({preventScroll:true});
  }
  function answer(button,q){
   if(!asking||questions[solved]!==q)return;
   const word=button.dataset.word;
   if(word!==q.answer){
    button.classList.add('mistake');
    hint.textContent=q.hints?.[word]||q.hint;
    effect('retry');
    return;
   }
   solved++;
   question(false);
   effect('correct');
   controls(false);
   play.focus({preventScroll:true});
   draw();
   start();
  }
  function draw(){
   if(disposed)return;
   const t=position;
   const part=Math.max(0,parts.findLastIndex(time=>time<=t));
   if(part!==previousPart){
    tabs.forEach((tab,i)=>tab.setAttribute('aria-current',i===part?'step':'false'));
    previousPart=part;
   }
   const line=t<firstLines[part].words[0][1]?firstLines[part]:lines.findLast(row=>t>=row.words[0][1]);
   const {key,words}=line;
   const idx=words.findIndex(([,start,end])=>start<=t&&t<end);
   if(line!==previousLine){
    const english=Boolean(meanings[key]);
    caption.dir=english?'ltr':'rtl';
    caption.lang=english?'en':'ar';
    caption.innerHTML=words.map(([text])=>'<span>'+text+'</span>').join(' ');
    if(!asking&&!failed)hint.textContent=meanings[key]||tips[key]||'';
    previousLine=line;previousWord=-2;
   }
   if(previousWord!==idx){
    if(previousWord>=0)caption.children[previousWord].classList.remove('lit');
    if(idx>=0)caption.children[idx].classList.add('lit');
    previousWord=idx;
   }
   if(key===lesson.repeatKey&&!failed){
    const message=t>words.at(-1)[2]+.18?'الآن ردّد الجملة معي!':meanings[key];
    if(hint.textContent!==message)hint.textContent=message;
   }
   const text=boardWords(t,part,idx,solved,key);
   if(text!==previousBoard){
    const board=$('tutorWords');
    board.innerHTML='<span>'+text+'</span>';
    board.classList.toggle('phrase',board.textContent.length>18);
    board.lang=/[a-zA-Z]/.test(board.textContent)?'en':'ar';
    board.dir=board.lang==='en'?'ltr':'rtl';
    previousBoard=text;
   }
   teacherBoard.animate(t,part,voice.paused?0:Number(mouth[Math.floor(t/.04)]||0),lesson.guide(t,part),reduced,portrait?.(t,part,solved));
   seek.value=t;
   const time=stamp(t)+' / '+stamp(duration);
   if($('tutorTime').textContent!==time){
    $('tutorTime').textContent=time;
    seek.setAttribute('aria-valuetext',time);
   }
   if(!voice.paused&&t-lastTime<.3&&chimes.some(at=>lastTime<at&&at<=t))effect('pick');
   lastTime=t;
  }
  function sync(){
   if(disposed||!ready||seeking||voice.seeking||asking||failed||ended)return;
   const t=voice.currentTime;
   // Queued timeupdate events must never undo a newer user selection.
   if(!Number.isFinite(t))return;
   if(t<position){
    // Recover audio as well as the display if resume actually restarted the file.
    if(wantsPlay&&!voice.paused&&position-t>.5)recoverSeek();
    return;
   }
   if(t>position)retried=false;
   const gate=questions[solved]?.at;
   if(gate!=null&&t>=gate){
    position=gate;
    question(true);
    // Normal playback reaches a silent gap. Avoid seeking just to pause.
    if(t-gate>.2)applySeek();
   }else position=Math.min(t,duration);
   draw();
  }
  function tick(){
   if(disposed)return;
   sync();
   if(!voice.paused&&wantsPlay)frame=requestAnimationFrame(tick);
  }
  function suspend(){
   wantsPlay=false;
   playRequest++;
   if(frame!=null)cancelAnimationFrame(frame);
   voice.pause();
   controls(false);
   draw();
  }
  function visibility(){if(document.hidden)suspend()}
  function start(){
   if(asking||failed||disposed||ended)return;
   wantsPlay=true;
   controls(true);
   if(!ready||seeking||!voice.paused)return;
   voice.playbackRate=rate;
   const request=++playRequest;
   voice.play().catch(()=>{
    if(disposed||request!==playRequest||!wantsPlay||!voice.paused)return;
    suspend();
    hint.textContent='اضغط على زر التشغيل لنبدأ معًا.';
   });
  }
  function recoverSeek(){
   if(!retried){
    retried=true;
    seeking=true;
    voice.pause();
    applySeek();
    return;
   }
   seeking=false;
   suspend();
   hint.textContent='اضغط على المشهد للمحاولة مجدّدًا.';
  }
  function seekComplete(){
   if(!seeking||disposed||voice.seeking)return;
   if(Math.abs(voice.currentTime-position)>.15)return recoverSeek();
   seeking=false;
   if(position>=duration-.01&&!asking)return finish();
   if(wantsPlay)start();
   else controls(false);
  }
  function applySeek(){
   if(!ready||disposed||failed)return;
   seeking=true;
   voice.currentTime=position;
   if(!voice.seeking)seekComplete();
  }
  function jump(to,resume){
   if(failed||disposed||!Number.isFinite(to))return;
   // A seek can review an answer, but cannot skip an unanswered prompt.
   to=Math.min(to,questions[solved]?.at??duration);
   if(asking&&to<questions[solved].at)question(false);
   while(solved>0&&to<questions[solved-1].at)solved--;
   if(ended){
    ended=false;
    previousLine=null;
    $('tutorSkip').className='soft';
    $('tutorSkip').innerHTML=(tales?'تخطَّ الشرح وابدأ الحكاية ':'تخطَّ الشرح وابدأ الدرس ')+skip;
   }
   const continuePlaying=resume||wantsPlay;
   playRequest++;
   seeking=true;
   voice.pause();
   lastTime=position=to;
   retried=false;
   wantsPlay=continuePlaying;
   if(to===questions[solved]?.at&&!asking)question(true);
   draw();
   controls(wantsPlay);
   applySeek();
  }
  tabs.forEach((tab,i)=>tab.onclick=()=>jump(parts[i],true));
  seek.oninput=()=>jump(Number(seek.value),false);
  play.onclick=()=>{
   if(ended)jump(0,true);
   else if(wantsPlay)suspend();
   else start();
  };
  $('tutorReplay').onclick=()=>jump(parts[previousPart],true);
  $('tutorSkip').onclick=()=>{
   close();
   if(tales){moshiTales.open();return}
   showStep();
   lessonMusic.start();
   window.scrollTo(0,0);
  };
  document.addEventListener('visibilitychange',visibility);
  voice.onplaying=()=>{
   if(disposed||voice.paused||seeking)return;
   if(document.hidden||!wantsPlay){suspend();return}
   if(!asking)hint.textContent=meanings[previousLine?.key]||tips[previousLine?.key]||'';
   controls(true);
   if(frame!=null)cancelAnimationFrame(frame);
   tick();
  };
  voice.onwaiting=()=>lessonMusic.hold(true);
  voice.ontimeupdate=sync;
  voice.onseeked=seekComplete;
  voice.onpause=()=>{
   if(voice.paused&&!voice.ended&&wantsPlay&&!seeking&&ready)suspend();
  };
  voice.onended=()=>{
   if(disposed||asking||seeking||!voice.ended||voice.currentTime<duration-.25)return;
   sync();
   if(!asking)finish();
  };
  function finish(){
   position=duration;
   ended=true;
   suspend();
   $('tutorSkip').className='primary';
   $('tutorSkip').innerHTML=(tales?'ابدأ الحكاية ':'ابدأ الدرس ')+skip;
   hint.textContent=lesson.goodbye;
  }
  function unavailable(){
   if(disposed)return;
   failed=true;
   if(asking)question(false);
   suspend();
   seek.disabled=true;
   $('tutorReplay').disabled=true;
   hint.textContent='تعذّر تشغيل الصوت. يمكنك متابعة الدرس الآن.';
  }
  lessonMusic.start('explain');
  voice.defaultPlaybackRate=rate;
  voice.preservesPitch=true;
  voice.onerror=()=>{
   if(disposed)return;
   // Keep direct playback available if the browser disallows blob media.
   if(objectUrl&&!ready){
    URL.revokeObjectURL(objectUrl);
    objectUrl=null;
    voice.src=url;
   }else unavailable();
  };
  voice.onloadedmetadata=()=>{
   if(disposed||ready)return;
   ready=true;
   if(seeking)applySeek();
   else if(wantsPlay)start();
  };
  // Each introduction is under 1 MB. A local Blob supports precise random access
  // even when the host responds to a range request with the entire MP3.
  async function loadVoice(){
   try{
    const response=await fetch(url,{signal:download.signal});
    if(!response.ok)throw Error('Narration unavailable');
    const bytes=await response.arrayBuffer();
    if(disposed)return;
    objectUrl=URL.createObjectURL(new Blob([bytes],{type:'audio/mpeg'}));
    voice.preload='auto';
    voice.src=objectUrl;
   }catch{if(!disposed)voice.src=url}
  }
  draw();
  controls(true);
  loadVoice();
 }
 addEventListener('pagehide',()=>current?.suspend());
 return {open,close};
})();
