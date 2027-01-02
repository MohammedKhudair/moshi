// First lesson prologue. Its local bookmark is independent of graded exercises.
function openClassroom(close){
 const A=classroomArt, reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const key='moshi.classroom.u1.1.v1';
 let save={};
 try{save=JSON.parse(localStorage.getItem(key))||{}}catch{}
 const persist=()=>{try{localStorage.setItem(key,JSON.stringify(save))}catch{}};
 const randomHello=()=>{
  if(!save.queue?.length){
   save.queue=Array.from({length:12},(_,i)=>'g'+i);
   for(let i=11;i>0;i--){let j=Math.floor(Math.random()*(i+1));[save.queue[i],save.queue[j]]=[save.queue[j],save.queue[i]]}
   if(save.queue[0]===save.last)save.queue.reverse();
  }
  return save.queue[0];
 };
 const returning=Number.isInteger(save.resume)&&save.resume>0;
 let greeting=returning?'back':save.seen?randomHello():'first';
 let target=returning?save.resume:1;
 const icons={
  play:'M7 4L20 12L7 20Z',pause:'M8 5V19M16 5V19',replay:'M3 4V10H9M3 10A9 9 0 1 1 3 16',
  book:'M12 6Q7 2 2 4V19Q7 17 12 21Q17 17 22 19V4Q17 2 12 6V21',
  close:'M6 6L18 18M18 6L6 18',moon:'M21 14A9 9 0 0 1 10 3A9 9 0 1 0 21 14Z',
  sun:'M17 12A5 5 0 1 1 7 12A5 5 0 1 1 17 12M12 1V3M12 21V23M1 12H3M21 12H23M4 4L5.5 5.5M18.5 18.5L20 20M4 20L5.5 18.5M18.5 5.5L20 4',
  check:'M4 12L10 18L20 6'
 };
 const I=n=>A.svg('0 0 24 24','<path stroke="currentColor" stroke-width="'+(n==='pause'?4:2.4)+'" fill="'+(n==='play'?'currentColor':'none')+'" d="'+icons[n]+'"/>','classIcon');
 const turtle=A.svg('0 0 44 30','<path d="M4 18a13 13 0 0 1 26 0Z M11 19l-4 6m18-6 3 6M3 18H1m26-1 9-5" stroke="currentColor" stroke-width="4" fill="currentColor"/><circle cx="36" cy="10" r="7" fill="currentColor"/><circle cx="38" cy="8" r="1.5" fill="white"/>','turtleIcon');
 const wave=A.svg('0 0 50 50','<g transform="rotate(-26 25 25)"><path d="M12 22V11Q16 5 19 11V21V6Q23 0 26 6V20V8Q30 2 33 8V22V14Q37 9 40 14V32Q38 46 24 46Q15 46 9 35L3 24Q3 18 8 20L14 27" fill="#ffca48" stroke="#a45427" stroke-width="2.3"/><path d="M14 27Q21 25 24 31" stroke="#d48121" stroke-width="2.5"/></g><path d="M29 2L37 5M38 2L46 9M3 33L6 40" stroke="currentColor" stroke-width="2.5"/>');
 const star=A.svg('0 0 50 50','<path d="M22 5Q25 0 28 5L34 16L46 18Q51 19 47 24L38 33L39 45Q39 49 34 47L25 42L14 47Q9 49 10 44L12 33L3 24Q0 19 5 18L17 16Z" fill="#ffbf32" stroke="#b05a21" stroke-width="2.4"/><path d="M12 22L20 21L25 12" stroke="#fff9c8" stroke-width="4"/>');
 const chapters=['نُحيّي','مع لينا','مع كريم','دورك الآن'];
 const decorations=A.svg('0 0 180 90',A.star(48,36,1.05)+A.star(83,62,.52,'#ffb8a8')+A.star(114,17,.4,'#91ead0'),'sparkSketch');
 const seed=A.svg('0 0 260 155','<path d="M38 133Q124 114 218 133" stroke="#ffe4a0" stroke-width="6"/><ellipse cx="130" cy="122" rx="24" ry="11" fill="#feba60" stroke="#fff0ca" stroke-width="4" transform="rotate(-13 130 122)"/><g class="sprout"><path d="M128 119Q146 85 119 55" stroke="#8de990" stroke-width="8"/><path d="M131 78Q65 85 61 18Q129 13 131 78" fill="#91de57" stroke="#e3ff8c" stroke-width="4"/><path d="M135 91Q129 34 200 35Q192 86 135 91" fill="#5cd582" stroke="#e3ff8c" stroke-width="4"/></g>'+A.star(52,90)+A.star(199,15,.6)+A.star(224,75,.6),'classSeed');
 const choices=[['seven','eight','nine'],['swimming','football','running']];
 const pictures=[A.swim,A.football,A.runner];
 const labels=['السباحة','كرة القدم','الركض'];
 const board=`<div class="slate">${A.plane}${decorations}${A.teacher}
 <div class="scene"><div class="drawing"></div><div class="lettering" lang="en" dir="ltr"></div>
 <div class="options" role="group" aria-label="اختر الإجابة" dir="ltr" hidden></div></div>
 <div class="subtitle" dir="rtl"></div>
 <div class="chalkTray" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
 </div>`;
 app.innerHTML=`<section id="tutor" class="classLesson"><div id="moshiClass" dir="rtl" data-pose="greet">
 ${A.room}
 <div class="classTop"><a href="${unitLink(unitNo)}" aria-label="العودة إلى الدروس">${I('close')}</a>
 <h1>صفّ موشي</h1><div class="viewTools"><button id="classLight"></button><span id="screenSlot">${screenButton()}</span></div></div>
 <div class="lessonFrame">
 <div class="chapterTags" role="group" aria-label="مشاهد الشرح">${chapters.map((c,i)=>`<button data-scene="${i}">${[wave,A.face('Lina','tag'),A.face('Karim','tag'),star][i]}<span>${c}</span><i hidden>${I('check')}</i></button>`).join('')}</div>
 <div class="boardFrame">${board}<div class="controlRail" dir="ltr">
 <button id="classPlay" dir="rtl"></button><div class="track"><input type="range" aria-label="موضع الشرح" min="0" step=".01" value="0" id="classTime"><span></span></div>
 <output dir="ltr" aria-live="off"></output><button id="classSlow" aria-label="استمع ببطء" aria-pressed="false" dir="rtl">${turtle} ببطء</button>
 <button dir="rtl" id="tutorSkip"></button>
 </div></div></div>
 ${classDesk}
 </div></section>`;
 const root=$('moshiClass'), el=s=>root.querySelector(s), tags=[...root.querySelectorAll('[data-scene]')];
 const stage=el('.drawing'),en=el('.lettering'),choicesBox=el('.options'),caption=el('.subtitle'),play=$('classPlay'),seek=$('classTime'),slow=$('classSlow'),out=el('output');
 const setLight=()=>{const night=document.documentElement.classList.contains('dark');$('classLight').innerHTML=I(night?'sun':'moon');$('classLight').setAttribute('aria-label',night?'النهار':'الليل')};
 setLight();$('classLight').onclick=()=>{$('themeBtn').click();setLight()};
 const garden=document.createElement('div');
 garden.className='classGarden';
 garden.innerHTML=A.svg('0 0 1080 500','<image preserveAspectRatio="xMidYMid slice" href="classroom/garden.svg" width="1080" height="500"/>');
 garden.querySelector('svg').setAttribute('preserveAspectRatio','xMidYMid slice');
 const group=(art)=>'<div class="pair">'+art+'</div>';
 const sceneArt={
  photo:A.photo, lina:group(A.face('Lina')+wave), name:group(A.face('Lina')+A.svg('0 0 100 100','<path d="M14 50H26M32 34V66M46 18V82M60 30V70M74 39V61M84 50H90" stroke="#ffe492" stroke-width="7"/>')),
  cake:group(A.face('Lina')+A.cake),red:group(A.face('Lina')+A.ribbon),
  karim:group(A.face('Karim')+wave),run:group(A.runner),seed,garden:garden.outerHTML,
  askL:group(A.face('Lina')),askK:group(A.face('Karim'))
 };
 // Each step has one voice, one visual idea and a pause after speaking.
 const parts=[
  [[greeting,'photo','New friends'],['today','photo','New friends'],['hello','photo','Hello!'],['helloEn','photo',null,'مرحبًا يا أصدقائي!']],
  [['meet','lina','Lina'],['lina','lina',null,'مرحبًا، أنا لينا.'],['name','lina',"Hello, I'm Lina."],['your','name',"Hello, I'm …"],['template','name',"Hello, I'm …",'قل اسمك هنا',3],
   ['age','lina',"I'm …"],['im8','cake',null,'عمري ثماني سنوات.'],['eight','cake',"I'm eight."],['colour','lina','My favourite colour …'],
   ['redEn','red',null,'لوني المفضّل هو الأحمر.'],['red','red','Red']],
  [['karim','karim','Karim'],['karimEn','karim',null,'مرحبًا، أنا كريم. عمري تسع سنوات.'],['nine','karim',"I'm nine."],['sport','karim','My favourite sport …'],['runEn','run',null,'رياضتي المفضلة هي الركض.'],['run','run','Running'],['runEn','run',null,'ردّد مع كريم',1.65]],
  [['turn','photo','Your turn!'],['q1','askL',"I'm ____. "],['ok1','cake',"I'm eight."],['im8','cake',null,'عمري ثماني سنوات.'],
   ['q2','askK','My favourite sport is ____.'],['ok2','run','My favourite sport is running.'],['runEn','run',null,'رياضتي المفضّلة هي الركض.'],
   ['seed','seed','A little seed'],['story','garden','',null,1]]
 ];
 const cues=parts.flatMap((part,p)=>part.map(([id,art,phrase,meaning,gap=.32])=>({id,art,phrase,meaning,gap,p})));
 const starts=parts.map((_,p)=>cues.findIndex(c=>c.p===p));
 const gates=['q1','q2'].map(id=>cues.findIndex(c=>c.id===id));
 if(target>=cues.length)target=1;
 let idx=0,pos=0,speed=0,total=0,clock=0,context,source,started=0,serial=0,frame,waitFrame,active=false,busy=false,disposed=false,finished=false,hasBegun=false,waiting=false,failed=false;
 let q=-1,elapsed=0,last=0,attempts=0,hinted=false,autoShown=false,solved=0,playedIntro=false,pausedSeek=false,jumping=false;
 const completed=new Set(),files={},pending=new AbortController(),effects=new Set();
 const map=()=>classTimings[speed];
 const voiceID=()=>autoShown&&cues[idx].id.startsWith('ok')?'show'+(q+1):cues[idx].id;
 const meta=()=>map()[voiceID()];
 const stamp=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
 // Reserve real space for chalk and felt so the transients never mask a syllable.
 const writing={helloEn:'chalk-line',im8:'chalk',redEn:'chalk-line',runEn:'chalk-word'};
 cues.forEach((c,i)=>{
  const n=cues[i+1]?.id;
  if(writing[n]){c.fx=writing[n];c.gap=.56}
  if(n==='q1'||n==='q2'){c.fx='wipe';c.gap=.84}
 });
 let marked=false;
 function times(){
  total=0;
  cues.forEach(c=>{c.from=total;c.len=Math.max(map()[c.id][1],c.id.startsWith('ok')?map()['show'+c.id.at(-1)][1]:0)+c.gap;total+=c.len});
  seek.max=total;
  el('.track span').innerHTML=starts.slice(1).map(i=>'<i style="left:'+100*cues[i].from/total+'%"></i>').join('');
 }
 times();
 const side=$('tutorSkip');
 let showUntil=0;
 function wakeControls(){
  showUntil=performance.now()+1800;
  root.classList.remove('narrating');
 }
 for(const event of ['pointerdown','pointermove','keydown','focusin']){
  root.addEventListener(event,wakeControls,{passive:true});
 }
 function button(){
  const state=finished?'book':active?'pause':'play';
  const label=finished?'هيّا إلى الحكاية':active?'توقّف':failed?'حاول مجدّدًا':hasBegun||returning?'أكمل':'ابدأ';
  if(play.getAttribute('aria-label')!==label){
   play.setAttribute('aria-label',label);
   play.innerHTML=I(state)+'<span>'+label+'</span>';
   const sideLabel=finished?'أعِد الشرح':'الحكاية';
   side.setAttribute('aria-label',sideLabel);
   side.innerHTML=I(finished?'replay':'book')+'<span>'+sideLabel+'</span>';
  }
  root.classList.toggle('still',!active);
  root.classList.toggle('complete',finished);
  if(!active)root.classList.remove('narrating');
  slow.setAttribute('aria-pressed',String(speed===1));
  if(failed)caption.textContent='تعذّر تحميل الصوت. اضغط للمحاولة مجدّدًا.';
 }
 const textOf=id=>map()[id][2].map(w=>w[0]).join(' ');
 function words(line){
  if(!line.trim())return '';
  return line.trim().split(/ +/).map(w=>'<span'+(w==='red.'||w==='Red'?' class="redWord"':'')+'>'+w+'</span>').join(' ');
 }
 let currentArt='',word=-1;
 function draw(art){
  if(currentArt===art)return;
  stage.innerHTML=sceneArt[art];currentArt=art;
  root.dataset.art=art;
 }
 function lettering(c){
  en.innerHTML=words(c.phrase??textOf(c.id));
  en.classList.toggle('long',en.textContent.length>21);
  en.classList.toggle('headline',en.textContent==='New friends');
 }
 function page(){
  const c=cues[idx],id=voiceID();
  word=-1;
  draw(c.art);root.dataset.pose=idx===0||id==='helloEn'?'greet':id==='template'||id==='your'?'listen':['q1','q2','age','colour','sport'].includes(id)?'think':id.startsWith('ok')?'clap':'point';
  // No written clues during the two questions. Write only after the example.
  root.dataset.note=({eight:'age8',red:'love',nine:'age9',ok1:'wellDone',ok2:'wellDone'})[id]||'';
  lettering(c);
  caption.innerHTML=words(!hasBegun&&!idx?(returning?'نُكمل من حيث توقّفنا؟':'أصدقاء جدد'):c.meaning||textOf(id));
  tags.forEach((t,i)=>{t.setAttribute('aria-current',i===c.p?'step':'false');t.querySelector('i').hidden=!completed.has(i)});
  choicesBox.hidden=true;root.classList.remove('asking','guide','tip','erasing','writing','listenNow','childSpeaks');
  if(waiting)quizView();
  progressBar();button();
 }
 function progressBar(){
  clock=Math.min(total,cues[idx].from+pos);
  if(!jumping)seek.value=clock;
  seek.style.setProperty('--progress',100*clock/total+'%');
  const value=stamp(clock)+' / '+stamp(total);
  if(out.value!==value)out.value=value;
 }
 const mouth=el('#chalk-mouth'),eyes=[el('#chalk-eyeL'),el('#chalk-eyeR')];
 function face(power){
  mouth.setAttribute('transform','translate(0 27) scale(1 '+(.24+power*.091)+') translate(0 -27)');
  eyes.forEach(o=>o.setAttribute('transform','scale(1 '+(!reduced&&active&&Math.abs(clock%3.7-2.5)<.075?.12:1)+')'));
 }
 function sync(){
  const [,d,marks,env]=meta(),i=marks.findLastIndex(w=>w[1]<=pos),c=cues[idx];
  const speaking=active&&!busy&&!waiting&&!finished&&pos<d;
  root.classList.toggle('narrating',speaking&&performance.now()>showUntil);
  const n=speaking?i:-1;
  if(n!==word){
   word=n;const line=c.meaning?en:caption;
   [...line.children].forEach((s,j)=>s.classList.toggle('spoken',j===n));
  }
  face(speaking&&!c.meaning?Number(env[Math.floor(pos*25)]||0):0);
  root.classList.toggle('childSpeaks',!!c.meaning&&speaking);
  root.classList.toggle('listenNow',c.id==='template'&&pos>d);
  progressBar();
 }
 function remember(){
  if(!hasBegun||finished)return;
  // Re-enter a pending question rather than replaying praise for a previous answer.
  save.resume=(cues[idx].id.startsWith('ok')?idx-1:idx)||target;
  persist();
 }
 function begin(){
  if(hasBegun)return;
  hasBegun=true;
  if(greeting.startsWith('g')){save.last=greeting;save.queue.shift()}
  save.seen=true;persist();
 }
 function init(){
  toneCtx??=new (window.AudioContext||window.webkitAudioContext)();
  context=toneCtx;
  if(context.state!=='running')context.resume().catch(()=>{});
 }
 function fetchBank(name){
  if(!files[name])files[name]=fetch('classroom/'+name+'.mp3',{signal:pending.signal}).then(r=>{
    if(!r.ok)throw Error(name);return r.arrayBuffer()
  }).then(bytes=>context.decodeAudioData(bytes)).catch(err=>{delete files[name];throw err});
  return files[name];
 }
 const bank=()=>fetchBank(speed?'voice-slow':'voice');
 let effectId=0;
 function fx(name){
  if(!context||disposed||!effectsEnabled||!profile.on)return;
  const id=effectId;
  fetchBank(name).then(buf=>{
   if(id!==effectId||disposed)return;
   const s=context.createBufferSource();s.buffer=buf;effects.add(s);
   const gain=context.createGain();
   gain.gain.value=({win:.68,magic:.8,wipe:1.23,paper:.72})[name]??(name.startsWith('chalk')?1.23:1);
   s.onended=()=>effects.delete(s);s.connect(gain);gain.connect(context.destination);s.start()
  }).catch(()=>{});
 }
 function clearAudio(){
  serial++;cancelAnimationFrame(frame);cancelAnimationFrame(waitFrame);
  if(source){source.onended=null;source.stop();source=null}
  effectId++;effects.forEach(s=>s.stop());effects.clear();face(0);
 }
 function music(){
  const run=active&&!disposed&&!finished&&!document.hidden;
  lessonMusic.hold(!run);lessonMusic.duck(run&&(!waiting||busy));
 }
 function pause(){
  if(!active)return;
  if(!waiting&&!busy)pos=Math.min(cues[idx].len,Math.max(0,context.currentTime-started));
  active=false;busy=false;clearAudio();sync();button();music();remember();
 }
 function playStep(){
  clearAudio();
  if(disposed||document.hidden){pause();return}
  init();begin();active=true;busy=true;failed=false;
  if(!playedIntro){
   playedIntro=true;lessonMusic.start('explain');
   ['chalk','chalk-line','chalk-word','wipe','win','tap','paper','magic'].forEach(n=>fetchBank(n).catch(()=>{}))
  }
  page();music();
  if(waiting){busy=false;last=performance.now();waitTick(last);music();return}
  const token=serial;
  bank().then(buf=>{
   if(disposed||token!==serial)return;
   if(context.state!=='running'){pause();return}
   const [a,d]=meta(),c=cues[idx];
   busy=false;started=context.currentTime-pos;marked=pos>=d;
   if(pos<d){
    source=context.createBufferSource();source.buffer=buf;source.connect(context.destination);
    source.start(0,a+pos,d-pos);
   }
   if(pos<.09){
    if(['meet','karim'].includes(c.id))fx('paper');

    if(c.id==='seed'||c.id==='story')fx('magic');
   }
   function tick(){
    if(token!==serial||disposed)return;
    pos=Math.min(c.len,Math.max(0,context.currentTime-started));
    if(!marked&&pos>=d&&c.fx){
     marked=true;
     if(c.fx.startsWith('chalk'))lettering(cues[idx+1]);
     fx(c.fx);root.classList.add(c.fx==='wipe'?'erasing':'writing');
    }
    sync();
    if(pos>=c.len)advance();
    else frame=requestAnimationFrame(tick);
   }
   tick();
  }).catch(()=>{if(token===serial){failed=true;pause();button()}});
 }
 function advance(){
  const gate=gates.indexOf(idx);
  if(gate>=0&&solved<=gate){ask(gate);return}
  if(idx===cues.length-1){
   finished=true;completed.add(3);active=busy=false;clearAudio();save.resume=0;persist();page();music();
   play.focus({preventScroll:true});return;
  }
  if(cues[idx+1].p!==cues[idx].p)completed.add(cues[idx].p);
  idx=idx===0?target:idx+1;autoShown=false;pos=0;target=1;remember();playStep();
 }

 function ask(n){
  clearAudio();waiting=true;q=n;elapsed=attempts=0;last=performance.now();hinted=autoShown=false;
  quizView();music();waitTick(last);
 }
 function quizView(){
  root.classList.add('asking');
  choicesBox.hidden=false;
  choicesBox.innerHTML=choices[q].map((v,i)=>`<button data-answer="${i}" aria-label="${q?labels[i]:7+i}">${q?pictures[i]:'<b>'+(7+i)+'</b>'}<span lang="en">${v}</span></button>`).join('');
  caption.textContent=q?'أيّ رياضة يحبّها كريم؟':'كم عمر لينا؟';
  if(hinted)clue();
 }
 function clue(){
  hinted=true;root.classList.add('tip');
  draw(q?'run':'cake');
  caption.textContent=textOf(q?'hint2':'hint1');
 }
 function waitTick(now){
  if(!active||disposed||!waiting||busy)return;
  elapsed+=(now-last)/1000;last=now;
  if(elapsed>=5)root.classList.add('guide');
  if(elapsed>=10&&!hinted){clue();aside(q?'hint2':'hint1');return}
  if(elapsed>=16){answer(q?2:1,true);return}
  waitFrame=requestAnimationFrame(waitTick);
 }
 function aside(id){
  clearAudio();const token=serial;busy=true;music();
  bank().then(buf=>{
   if(token!==serial)return;
   const [a,d,,env]=map()[id];
   source=context.createBufferSource();source.buffer=buf;source.connect(context.destination);
   const when=context.currentTime;
   source.start(0,a,d);
   function hintTick(){
    if(token!==serial)return;
    const time=context.currentTime-when;
    face(Number(env[Math.floor(time*25)]||0));
    if(time<d)frame=requestAnimationFrame(hintTick);
    else{busy=false;last=performance.now();music();waitTick(last)}
   }
   hintTick();
  }).catch(()=>{if(token===serial){busy=false;last=performance.now();waitTick(last)}});
 }
 function answer(i,automatic=false){
  if(!waiting||disposed||!active)return;
  const b=choicesBox.children[i];
  if(i!==(q?2:1)){
   attempts++;
   if(!reduced)b.animate([{translate:'0'},{translate:'-4px'},{translate:'4px'},{translate:'0'}],{duration:290});
   if(!hinted){clue();elapsed=Math.max(9,elapsed);aside(q?'hint2':'hint1')}
   else if(attempts>1){root.classList.add('guide');elapsed=Math.max(13,elapsed)}
   fx('tap');
   return;
  }
  clearAudio();busy=false;waiting=false;solved=q+1;autoShown=automatic;
  if(!reduced){
   const a=b.getBoundingClientRect(),z=en.getBoundingClientRect();
   const chip=b.querySelector('span').cloneNode(true);
   chip.style.cssText='position:fixed;z-index:60;background:#ffdf7c;border-radius:12px;color:#38205a;pointer-events:none;padding:3px 9px;font:900 20px Nunito;top:'+a.top+'px;left:'+a.left+'px';
   root.append(chip);
   const animation=chip.animate([{opacity:1},{transform:'translate('+(z.left+z.width*.72-a.left)+'px,'+(z.top-a.top)+'px) scale(.8)',opacity:0}],{duration:490,easing:'ease-out'});
   animation.onfinish=()=>chip.remove();
  }
  idx++;pos=0;
  playStep();fx(automatic?'paper':'win');
 }
 choicesBox.onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  if(!active)playStep();
  answer(+b.dataset.answer);
 };
 function jump(i,t,run){
  clearAudio();waiting=busy=finished=active=false;idx=i;pos=t;target=1;autoShown=false;
  solved=gates.filter(n=>n<i).length;
  if(run){begin();playStep()}else{page();sync();music()}
  remember();
 }
 tags.forEach((b,n)=>b.onclick=()=>{
  const i=n===0&&hasBegun?1:starts[n];
  jump(i,0,true);
 });
 play.onclick=()=>{
  if(active){pause();return}
  if(finished){openStory();return}
  playStep();
 };
 slow.onclick=()=>{
  const running=active;
  if(running)pause();
  const fraction=pos/cues[idx].len;
  speed=1-speed;times();pos=cues[idx].len*fraction;
  if(running)playStep();else{page();sync()}
  if(active)fx('tap');
 };
 function seekTo(v){
  const i=Math.max(0,cues.findLastIndex(c=>c.from<=v));
  if(i===0&&playedIntro){jump(1,0,false);seek.value=clock;return}
  jump(i,Math.max(0,v-cues[i].from),false);
 }
 function drag(){
  if(jumping)return;
  jumping=true;pausedSeek=active;pause();
 }
 function release(){
  if(!jumping)return;
  jumping=false;
  if(pausedSeek)playStep();
 }
 seek.onpointerdown=drag;seek.oninput=()=>{const v=+seek.value;drag();seekTo(v)};
 seek.onpointerup=seek.onchange=seek.onblur=seek.onpointercancel=release;
 const hide=()=>{if(document.hidden){jumping=false;pause()}};
 const storePage=()=>{pause();remember()};
 document.addEventListener('visibilitychange',hide);
 side.onclick=()=>{
  if(!finished){openStory();return}
  completed.clear();jump(1,0,true);
  play.focus({preventScroll:true});
 };
 function openStory(){
  const portal=stage.querySelector('.classGarden');
  let cover;
  if(portal&&!reduced){
   const rect=portal.getBoundingClientRect();
   cover=portal.cloneNode(true);
   cover.style.cssText='position:fixed;z-index:5100;overflow:hidden;pointer-events:none;left:'+rect.left+'px;top:'+rect.top+'px;width:'+rect.width+'px;height:'+rect.height+'px;border-radius:32px;background:#6edbff';
   document.body.append(cover);
   cover.querySelector('svg').style.cssText='width:100%;height:100%';
   cover.querySelector('svg').setAttribute('preserveAspectRatio','xMidYMid slice');
   const anim=cover.animate([{}, {left:'0px',top:'0px',width:'100vw',height:'100dvh',borderRadius:'0px',opacity:1,offset:.73},{left:'0px',top:'0px',width:'100vw',height:'100dvh',opacity:0}],{duration:820,easing:'ease-in-out'});
   anim.onfinish=()=>cover.remove()
  }
  close();save.resume=0;persist();moshiTales.open();
 }
 function dispose(){
  if(active)pause();
  disposed=true;clearAudio();pending.abort();lessonMusic.stop();
  document.removeEventListener('visibilitychange',hide);
  root.closest('#tutor')?.remove();
 }
 page();
 return {dispose,suspend:storePage};
}
