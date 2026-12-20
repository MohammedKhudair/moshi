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
   '<div class="tutorBottom"><button id="tutorSkip" class="soft">تخطَّ الشرح وابدأ الدرس '+skip+'</button>'+
    '<a dir="rtl" href="https://elevenlabs.io/" target="_blank" rel="noopener noreferrer">الصوت العربي · elevenlabs.io</a></div>'+
   '</div></section>';
 }
 function open(lesson){
  const {meanings,tips,track,questions,chimes,boardWords,portrait}=lesson;
  const {parts,lines,duration,mouth}=track;
  const firstLines=parts.map(start=>lines.find(line=>line.words[0][1]>=start));
  close();
  stop();
  learn=quiz=null;
  app.innerHTML=layout(lesson);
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
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const seek=$('tutorSeek'),play=$('tutorPlay'),task=$('tutorTask'),hint=$('tutorHint'),caption=$('tutorCaption');
  const tabs=app.querySelectorAll('[data-scene]');
  let frame,disposed=false,solved=0,asking=false,ended=false,failed=false;
  let previousLine,previousWord,previousPart,previousBoard,lastTime=0;
  function dispose(){
   disposed=true;
   sizeObserver?.disconnect();
   if(frame!=null)cancelAnimationFrame(frame);
   document.removeEventListener('visibilitychange',visibility);
   voice.onwaiting=voice.onplaying=voice.onpause=voice.onended=voice.ontimeupdate=voice.onerror=null;
   voice.pause();
   voice.removeAttribute?.('src');
   voice.load?.();
   lessonMusic.stop();
  }
  current={dispose,suspend:()=>voice.pause()};
  function controls(playing){
   play.innerHTML=playing?pauseIcon:playIcon;
   play.title=playing?'إيقاف مؤقت':ended?'إعادة الشرح':'تشغيل الشرح';
   play.setAttribute('aria-label',play.title);
   play.disabled=asking||failed;
   lessonMusic.hold(!playing);
  }
  function question(on){
   asking=on;
   task.hidden=!on;
   hint.textContent='';
   if(!on){task.replaceChildren();return}
   const q=questions[solved];
   voice.pause();
   controls(false);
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
   const gate=questions[solved]?.at;
   if(gate!=null&&voice.currentTime>=gate&&!asking&&!failed){
    voice.currentTime=gate;
    question(true);
   }
   const t=asking?gate:voice.currentTime||0;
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
  function tick(){
   if(disposed)return;
   draw();
   if(!voice.paused)frame=requestAnimationFrame(tick);
  }
  function pause(){
   if(frame!=null)cancelAnimationFrame(frame);
   controls(false);
   draw();
  }
  function visibility(){if(document.hidden)voice.pause()}
  function start(){
   if(asking||failed||disposed)return;
   voice.playbackRate=rate;
   voice.play().catch(()=>{
    if(disposed||asking||failed||!voice.paused)return;
    controls(false);
    hint.textContent='اضغط على زر التشغيل لنبدأ معًا.';
   });
  }
  function jump(to,resume){
   // A seek can review an answer, but cannot skip an unanswered prompt.
   to=Math.min(to,questions[solved]?.at??duration);
   if(asking&&to<questions[solved].at)question(false);
   while(solved>0&&to<questions[solved-1].at)solved--;
   if(ended){
    ended=false;
    previousLine=null;
    $('tutorSkip').className='soft';
    $('tutorSkip').innerHTML='تخطَّ الشرح وابدأ الدرس '+skip;
   }
   lastTime=to;
   voice.currentTime=to;
   draw();
   controls(!voice.paused);
   if(resume)start();
  }
  tabs.forEach((tab,i)=>tab.onclick=()=>jump(parts[i],true));
  seek.oninput=()=>jump(Number(seek.value),false);
  play.onclick=()=>{
   if(ended)jump(0,true);
   else if(voice.paused)start();
   else voice.pause();
  };
  $('tutorReplay').onclick=()=>jump(parts[previousPart],true);
  $('tutorSkip').onclick=()=>{
   close();
   showStep();
   lessonMusic.start();
   window.scrollTo(0,0);
  };
  document.addEventListener('visibilitychange',visibility);
  voice.onplaying=()=>{
   if(disposed||voice.paused)return;
   if(document.hidden){voice.pause();return}
   if(!asking)hint.textContent=meanings[previousLine?.key]||tips[previousLine?.key]||'';
   controls(true);
   if(frame!=null)cancelAnimationFrame(frame);
   tick();
  };
  voice.onwaiting=()=>lessonMusic.hold(true);
  voice.ontimeupdate=draw;
  voice.onpause=()=>{if(voice.paused)pause()};
  voice.onended=()=>{
   if(disposed||asking)return;
   ended=true;
   pause();
   $('tutorSkip').className='primary';
   $('tutorSkip').innerHTML='ابدأ الدرس '+skip;
   hint.textContent=lesson.goodbye;
  };
  voice.onerror=()=>{
   failed=true;
   if(asking)question(false);
   pause();
   seek.disabled=true;
   $('tutorReplay').disabled=true;
   hint.textContent='تعذّر تشغيل الصوت. يمكنك متابعة الدرس الآن.';
  };
  lessonMusic.start('explain');
  voice.defaultPlaybackRate=rate;
  voice.preservesPitch=true;
  voice.src='explain/'+lesson.audio+'.mp3';
  draw();
  start();
 }
 addEventListener('pagehide',()=>current?.suspend());
 return {open,close};
})();
