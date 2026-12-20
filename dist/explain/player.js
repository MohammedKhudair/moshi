// An optional, ungraded prologue. No lesson step or test is advanced by this player.
const explanation=(()=>{
 const titles=['مَن أطول؟','كيف نقارن؟','مَن أكبر؟','دورك الآن'];
 const meanings={388:'طويل القامة',488:'أطول قامةً',72:'مِن',159:'كبير',68:'أكبر حجمًا',161:'طويل',
  500:'الزّرافة أطول من النّحلة.',544:'الأسد أكبر من الفأر.',503:'هذه المسطرة أطول من القلم.'};
 const tips={double:'في كلمة big نسمع صوتًا قصيرًا قبل حرف g، فنكتبه مرّتين.',suffix:'big + g + er → bigger'};
 const {parts,lines,gate,duration,mouth}=comparison;
 const firstLines=parts.map(start=>lines.find(line=>line.words[0][1]>=start));
 const rate=.84;
 const stamp=t=>Math.floor(t/rate/60)+':'+String(Math.floor(t/rate)%60).padStart(2,'0');
 const byKey=Object.fromEntries(lines.map(line=>[line.key,line.words]));
 const begins=(key,idx=0)=>byKey[key][idx][1];
 const chimes=[begins('ending',2),begins('ending',3),begins('double',1),begins('suffix',2),begins('suffix',3)];
 const glyph=d=>'<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.6"><path d="'+d+'"/></svg>';
 const replay=glyph('M3 4v6h6M3 10a9 9 0 1 1 2 8');
 const playIcon=glyph('M6 4l13 8-13 8Z'),pauseIcon=glyph('M8 5v14M16 5v14');
 const skip=glyph('M6 5v14M18 5l-8 7 8 7');
 let current=null;
 function close(){
  current?.dispose();
  current=null;
 }
 const mark=text=>'<span class="tutorGold">'+text+'</span>';
 const chip=text=>'<span class="tutorChip">'+text+'</span>';
 const sentence=(id,idx)=>byKey[id].map(([text],i)=>i===idx?mark(text):i===3||i===4?'<em>'+text+'</em>':text).join(' ');
 function boardWords(t,part,idx,solved){
  const reached=(key,i)=>t>=begins(key,i);
  if(part===0){
   if(reached(388))return mark('tall');
   if(reached('giraffe'))return 'الزّرافة أطول';
   return reached('who')?'مَن أطول؟':'ما الفرق؟';
  }
  if(part===1){
   if(reached(500))return sentence(500,idx);
   if(reached(72))return 'taller '+mark('than');
   if(reached('join'))return 'tall<em>er</em>';
   if(reached('ending',2))return 'tall + '+chip('e')+(reached('ending',3)?chip('r'):'');
   return 'tall';
  }
  if(part===2){
   if(reached(544))return sentence(544,idx);
   if(reached(68))return 'big<strong>g</strong><em>er</em>';
   if(reached('suffix',2))return 'big<strong>g</strong> + '+chip('e')+(reached('suffix',3)?chip('r'):'');
   if(reached('double',1))return 'big + '+chip('g');
   if(reached(159))return mark('big');
   return reached('lion')?'الأسد أكبر':'مَن أكبر؟';
  }
  if(solved&&reached(503))return sentence(503,idx);
  if(reached('ask'))return 'This ruler is '+(solved?mark('longer'):'____')+' than the pen.';
  if(reached(161))return mark('long');
  return 'دورك الآن!';
 }
 function layout(){
  return '<section id="tutor" aria-label="موشي يشرح لك">'+
   '<div class="tutorTop"><a class="iconBtn" href="'+unitLink(unitNo)+'" aria-label="خروج">'+icon('close')+'</a>'+
   '<h1>موشي يشرح لك</h1>'+focusTools()+'</div>'+
   '<div class="tutorBody"><div class="tutorParts" role="group" aria-label="مشاهد الشرح">'+
    titles.map((title,i)=>'<button type="button" data-scene="'+i+'"><b>'+(i+1)+'</b>'+title+'</button>').join('')+'</div>'+
   '<div class="tutorFilm"><div class="tutorBoard">'+teacherBoard.svg()+
    '<div id="tutorWords" dir="auto"></div></div>'+
    '<div class="tutorBar" dir="ltr">'+
     '<button id="tutorPlay" aria-label="تشغيل الشرح">'+playIcon+'</button>'+
     '<button id="tutorReplay" aria-label="إعادة المشهد" title="إعادة المشهد">'+replay+'</button>'+
     '<input id="tutorSeek" type="range" aria-label="موضع الشرح" min="0" max="'+duration+'" step=".01" value="0">'+
     '<span id="tutorTime"></span></div></div>'+
   '<div class="tutorRead"><div id="tutorCaption" dir="auto"></div><div id="tutorHint" dir="auto" role="status"></div></div>'+
   '<div id="tutorTask" hidden><div lang="en" dir="ltr">This ruler is <b>____</b> than the pen.</div>'+
    '<div class="tutorAnswers" dir="ltr">'+['taller','longer','older'].map(word=>'<button lang="en" data-word="'+word+'">'+word+'</button>').join('')+'</div></div>'+
   '<div class="tutorBottom"><button id="tutorSkip" class="soft">تخطَّ الشرح وابدأ الدرس '+skip+'</button>'+
    '<a dir="ltr" href="https://elevenlabs.io/" target="_blank" rel="noopener noreferrer">Arabic voice by ElevenLabs · elevenlabs.io</a></div>'+
   '</div></section>';
 }
 function open(){
  close();
  stop();
  learn=quiz=null;
  app.innerHTML=layout();
  const voice=new Audio();
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const seek=$('tutorSeek'),play=$('tutorPlay'),task=$('tutorTask'),hint=$('tutorHint'),caption=$('tutorCaption');
  const tabs=app.querySelectorAll('[data-scene]');
  let frame,disposed=false,solved=false,asking=false,ended=false,failed=false;
  let previousLine,previousWord,previousPart,previousBoard,lastTime=0;
  function dispose(){
   disposed=true;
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
   for(const btn of task.querySelectorAll('button'))btn.classList.remove('mistake');
   if(on){
    voice.pause();
    controls(false);
    task.querySelector('button').focus({preventScroll:true});
    task.scrollIntoView({block:'nearest',behavior:reduced?'instant':'smooth'});
   }
  }
  function draw(){
   if(disposed)return;
   if(voice.currentTime>=gate&&!solved&&!asking&&!failed){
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
   if(key==='500'&&!failed){
    const message=t>words.at(-1)[2]+.18?'الآن ردّد الجملة معي!':meanings[key];
    if(hint.textContent!==message)hint.textContent=message;
   }
   const text=boardWords(t,part,idx,solved);
   if(text!==previousBoard){
    const board=$('tutorWords');
    board.innerHTML='<span>'+text+'</span>';
    board.classList.toggle('phrase',board.textContent.length>18);
    board.lang=/[a-zA-Z]/.test(board.textContent)?'en':'ar';
    board.dir=board.lang==='en'?'ltr':'rtl';
    previousBoard=text;
   }
   const guide=part<2?t>=begins('giraffe'):part===2?t>=begins('lion'):t>=begins('ruler');
   teacherBoard.animate(t,part,voice.paused?0:Number(mouth[Math.floor(t/.04)]||0),guide,reduced);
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
   if(!solved)to=Math.min(gate,to);
   if(to<gate){solved=false;if(asking)question(false)}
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
  for(const button of task.querySelectorAll('button'))button.onclick=()=>{
   if(!asking)return;
   const word=button.dataset.word;
   if(word!=='longer'){
    button.classList.add('mistake');
    hint.textContent=word==='older'?'نقارن الطول هنا، لا العُمر. تذكّر long.':'نستخدم taller للقامة. جرّب إضافة er إلى long.';
    effect('retry');
    return;
   }
   solved=true;
   question(false);
   effect('correct');
   controls(false);
   play.focus({preventScroll:true});
   draw();
   start();
  };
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
   hint.textContent='أحسنت! المسطرة أطول من القلم.';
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
  voice.src='explain/comparison.mp3';
  draw();
  start();
 }
 addEventListener('pagehide',()=>current?.suspend());
 return {open,close};
})();
