// An ungraded layer. Closing a memory leaves the live question and its answers intact.
const moshiTales=(()=>{
 let active,resources;
 const applies=()=>unitNo===1&&li===0&&!exam&&!review;
 const base='tales/';
 const read=async path=>{
  const r=await fetch(base+path);
  if(!r.ok)throw Error(path);
  return r.text();
 };
 const files=['stage.html','stage.css','garden.svg','children.svg'];
 function prepare(){
  if(!resources)resources=Promise.all(files.map(read)).catch(()=>{resources=null;return null});
  return resources;
 }
 function close(){
  active?.dispose();active=null;
 }
 function exercises(){
  close();step=Math.max(step,current().learn.length);
  progress(step);showStep();lessonMusic.start();window.scrollTo(0,0);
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
  const dark=document.documentElement.classList.contains('dark');
  host.style.cssText='position:fixed;inset:0;z-index:5000;overflow:auto;overscroll-behavior:contain;background:'+(dark?'#171733':'#f4f5ff')+';color-scheme:'+(dark?'dark':'light');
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
  const [markup,css,garden,children]=bundle;
  shadow.innerHTML='<style>'+css+'</style>'+markup.replace('<!--garden-->',garden).replace('<!--children-->',children);
  const root=shadow.querySelector('#moshi-lodge');
  root.classList.toggle('dark',dark);
  const $=q=>root.querySelector(q),all=q=>[...root.querySelectorAll(q)];
  const {scene,extract}=friendsGarden(root);
  const {rows,starts,games,glossary,key,deck}=friendsTale;
  const clamp=(x,lo,hi)=>Math.min(hi,Math.max(lo,x));
  const bar=document.createElement('div');bar.className='storyBar';
  bar.innerHTML='<button class="exit" aria-label="خروج">'+icon('close',21)+'</button><b>'+(memory?'ذاكرة الحكاية':'حكايات موشي')+'</b><button class="music"></button><span class="full"></span>';
  root.prepend(bar);
  $('.exit').onclick=leave;
  function full(){
   $('.full').innerHTML=screenButton();
   if($('.full button'))$('.full button').onclick=()=>isFullscreen()?leaveFullscreen():enterFullscreen(false);
  }
  full();document.addEventListener('fullscreenchange',full,{signal});
  document.addEventListener('webkitfullscreenchange',full,{signal});
  const en=$('.english'),ar=$('.arabic'),bubble=$('.meaning'),play=$('.play'),next=$('.next'),prev=$('.prev'),stops=all('.stop');
  const page=$('.page'),mini=$('.mini'),phrase=$('.phrase'),parts=$('.breakdown'),tabs=all('.areas button');
  const totals=[rows.length,deck.length,deck.filter(item=>item[3]).length,games.length];
  let tab=0,spots=[0,0,0,0],shown=true,spelling=false,view=mode,hintOn=false;
  let openWord=null,meaningKey='',playedSound=false,guess=false,repeatList=[],shortList=null,seen=0;
  const completed=totals.map(()=>new Set());
  let index=cue,playing=false,paused=0,selectedWord,lit=-1;
  const music=new Audio(base+'audio/garden.mp3'),effect=new Audio(base+'audio/bloom.mp3');
  music.loop=true;effect.volume=.24;
  function ambience(){
   const muted=lessonMusic.muted();
   $('.music').textContent=muted?'♫ تشغيل الموسيقى':'♫ كتم الموسيقى';
   if(muted||document.hidden||view==='memory'||view==='story'&&!playing){music.pause();effect.pause();return}
   music.volume=playing?.085:view==='bridge'?.16:.06;
   if(music.paused)music.play().catch(()=>{});
  }
  $('.music').onclick=()=>{lessonMusic.toggle(true);ambience()};
  // Decode one small audio bank at a time, loading slow readings only on demand.
  const banks={};
  let source,token=0,raf,timer;
  async function load(name){
   if(!context)throw Error('Audio unavailable');
   if(!banks[name]){
    const path='audio/'+name;
    banks[name]=Promise.all([read(path+'.json').then(JSON.parse),fetch(base+path+'.mp3',{signal})
     .then(r=>r.arrayBuffer()).then(bytes=>context.decodeAudioData(bytes))]).catch(error=>{delete banks[name];throw error});
   }
   return banks[name];
  }
  function hush(){
   token++;clearTimeout(timer);cancelAnimationFrame(raf);
   if(source){source.onended=null;source.stop();source.disconnect();source=null}
   all('.playing').forEach(b=>b.classList.remove('playing'));
  }
  async function speak(queue,button,done,slow=false,offset=0,onframe){
   hush();const ticket=token;
   if(button)button.classList.add('playing');
   try{
    if(!context)throw Error('No context');
    if(context.state!=='running')await context.resume();
    const bank=queue[0].key.startsWith('line')?'speech':'study';
    const [times,buffer]=await load(bank+(slow?'-slow':''));
    if(signal.aborted||ticket!==token)return;
    function part(i){
     if(ticket!==token||signal.aborted)return;
     const item=queue[i], [at,length,marks]=times[item.key];
     const from=Math.min(offset,Math.max(0,length-.03));
     source=context.createBufferSource();source.buffer=buffer;
     source.connect(context.destination);item.element?.classList.add('playing');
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
      else{button?.classList.remove('playing');done?.()}
     };
     source.start(0,at+from,length-from);
     if(onframe)update();
    }
    part(0);
   }catch{
    if(ticket!==token||signal.aborted)return;
    hush();playing=false;controls();ambience();
    if(view==='room')$('.note').textContent='تعذّر تشغيل الصوت. اضغط للاستماع من جديد.';
    else $('.trouble').hidden=false;
   }
  }
  const say=(k,button,slow=false)=>speak([{key:k}],button,null,slow);
  function change(v){
   hush();playing=false;view=v;dismiss();hideMini();
   root.dataset.view=v;
   $('.tale').inert=v==='bridge'||v==='room';
   $('.tale').classList.toggle('offstage',v==='bridge'||v==='room');
   $('.bridge').hidden=v!=='bridge';$('.lodge').hidden=v!=='room';
   $('.memory').hidden=!memory;$('.actions').hidden=memory;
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
   dismiss();index=i;lit=-1;paused=0;
   const [,,text,arabic]=rows[i];
   ar.textContent=arabic;
   en.replaceChildren(...text.split(' ').map(w=>{
    const b=btn(w),k=key(w);
    b.setAttribute('aria-expanded','false');
    b.onclick=()=>{
     pause();
     if(b===selectedWord){dismiss();return}
     dismiss();selectedWord=b;b.setAttribute('aria-expanded','true');
     bubble.textContent=friendsTale.wordMeaning(k,rows[i][0]);bubble.hidden=false;position();say(k);
    };
    return b;
   }));
   $('.land').setAttribute('aria-label',arabic);
   scene(i,0);controls();
  }
  const chapter=()=>starts.filter(s=>index>=s).length-1;
  const doneScenes=new Set();
  function controls(p=0){
   const c=chapter(),end=starts[c+1]||rows.length;
   const percent=100*(index-starts[c]+p)/(end-starts[c]);
   stops.forEach((b,j)=>{
    b.classList.toggle('done',doneScenes.has(j));
    b.setAttribute('aria-current',j===c?'step':'false');
    if(j===c)b.style.setProperty('--p',percent+'%');
   });
   $('.rail').style.setProperty('--advance',Math.min(100,50*c+percent/2)+'%');
   prev.disabled=c===0;
   next.querySelector('span').textContent=c===2?'نختار':'التالي';
   play.setAttribute('aria-label',playing?'إيقاف مؤقت':'شغّل الحكاية');
   play.querySelector('path').setAttribute('d',playing?'M5 4h6v20H5zM17 4h6v20h-6z':'M6 4Q6 1 9 3L24 12Q27 14 24 16L9 25Q6 27 6 24Z');
  }
  let fraction=0;
  function pause(){
   hush();playing=false;controls(fraction);ambience();
  }
  function start(){
   // An automatic handoff from a long explanation may need a fresh tap on iOS.
   if(context?.state==='suspended'&&navigator.userActivation?.isActive===false){
    pause();return;
   }
   dismiss();playing=true;controls(fraction);ambience();$('.trouble').hidden=true;
   if(index===friendsTale.id('flower')&&!paused&&!lessonMusic.muted()){effect.currentTime=0;effect.play().catch(()=>{})}
   let lastPaint=-1;
   speak([{key:'line'+index}],null,()=>{
    if(memory){pause();en.children[lit]?.classList.remove('speaking');scene(index,1);return}
    if(starts.includes(index+1)||index===rows.length-1)doneScenes.add(chapter());
    if(index===rows.length-1){bridge();return}
    paused=0;fraction=1;scene(index,1);controls(1);
    timer=setTimeout(()=>jump(index+1),starts.includes(index+1)?930:440);
   },false,paused,(t,p,n)=>{
    paused=t;fraction=p;
    if(n!==lit){en.children[lit]?.classList.remove('speaking');en.children[n]?.classList.add('speaking');lit=n}
    if(t-lastPaint<.034)return;lastPaint=t;
    scene(index,p,true);stops[chapter()].style.setProperty('--p',(100*(index-starts[chapter()]+p)/((starts[chapter()+1]||rows.length)-starts[chapter()]))+'%');
   });
  }
  function jump(i){
   hush();fraction=0;showLine(i);start();
  }
  function bridge(){change('bridge');$('.rush').focus({preventScroll:true})}
  play.onclick=()=>playing?pause():start();
  prev.onclick=()=>jump(starts[chapter()-1]);
  next.onclick=()=>chapter()===2?bridge():jump(starts[chapter()+1]);
  stops.forEach((b,i)=>b.onclick=()=>jump(starts[i]));
  $('.rewind').onclick=()=>jump(index);
  $('.backQuiz').onclick=leave;
  $('.tell').onclick=()=>{change('story');doneScenes.clear();jump(0)};
  $('.rush').onclick=$('.direct').onclick=exercises;
  $('.review').onclick=()=>{change('room');openArea(tab);tabs[tab].focus({preventScroll:true})};
  $('.leave').onclick=bridge;
  document.addEventListener('visibilitychange',()=>{
   if(document.hidden)pause();else ambience();
  },{signal});
  root.addEventListener('click',e=>{if(!en.contains(e.target))dismiss()});
  root.addEventListener('keydown',e=>{
   if(e.key!=='Escape')return;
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
   mini.hidden=false;pin();say(k,$('.repeat'));
  }
  $('.repeat').onclick=()=>say(meaningKey,$('.repeat'));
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
  $('.toSounds').onclick=()=>{spots[2]=spots[1];openArea(2)};
  function mark(){
   completed[tab].add(spots[tab]);count();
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
  function sequence(){
   const item=deck[spots[2]];
   return spelling?[...item[0]]:item[3].split(' ');
  }
  let target='',tries=0,hintTimer;
  const hunts=new Map();
  function challengeId(){return spots[2]+(spelling?'name':'sound')}
  function promptHunt(animate){
   const note=$('.note');
   $('.hunt').setAttribute('aria-pressed','true');$('.hunt').textContent='أسمع ثانية';
   note.textContent=spelling?'المس الحرف الذي تسمع اسمه.':'المس الجزء الذي تسمع صوته.';
   if(animate){
    note.classList.remove('attention');void note.offsetWidth;note.classList.add('attention');
    clearTimeout(hintTimer);
    if(matchMedia('(prefers-reduced-motion: reduce)').matches)hintTimer=setTimeout(()=>note.classList.remove('attention'),1650);
   }
  }
  function clearHunt(){
   target='';tries=0;$('.note').classList.remove('attention');$('.hunt').setAttribute('aria-pressed','false');
   $('.hunt').textContent='أين الصوت؟';
   all('.breakdown button').forEach(b=>b.classList.remove('hit','clue'));
  }
  function chunkKey(s){return (spelling?'letter':'s_')+s}
  function pickChunk(s,b){
   if(!target){say(chunkKey(s),b);return}
   if(s===target){
    const task=hunts.get(challengeId());task.index++;task.open=false;mark();
    clearHunt();b.classList.add('hit');hintOn=false;advice();
    $('.note').textContent='أحسنت! نسمعها الآن داخل الكلمة.';
    speak([{key:chunkKey(s),element:b},{key:deck[spots[2]][0],element:$('.whole')}]);
   }else{
    ++tries;$('.note').textContent='استمع مرّة أخرى، ثم جرّب جزءًا آخر.';
    if(tries>1)clue();
    say(chunkKey(target),$('.hunt'));
   }
  }
  function clue(){
   [...parts.children].filter(b=>b.dataset.sound===target).forEach(b=>b.classList.add('clue'));
   $('.note').textContent=spelling?'ابحث عن الحرف المضيء.':'انظر إلى الجزء المضيء. اضغط عليه لتسمعه.';
  }
  $('.hunt').onclick=()=>{
   if(!target){
    clearHunt();hintOn=false;advice();
    const task=hunts.get(challengeId())||{index:0};
    const values=[...new Set(sequence())];
    target=values[task.index%values.length];
    promptHunt(!task.open);task.open=true;hunts.set(challengeId(),task);
   }
   say(chunkKey(target),$('.hunt'));
  };
  function chunks(){
   clearHunt();
   $('.spell').setAttribute('aria-pressed',spelling);$('.chunk').setAttribute('aria-pressed',!spelling);
   $('.phonicHeading b').textContent=deck[spots[2]][0];
   parts.replaceChildren(...sequence().map(s=>{
    const b=btn(s==='i_e'?'i…e':s);b.dataset.sound=s;b.onclick=()=>pickChunk(s,b);return b;
   }));
  }
  $('.spell').onclick=()=>{if(spelling)return;spelling=true;openArea(2)};
  $('.chunk').onclick=()=>{if(!spelling)return;spelling=false;openArea(2)};
  $('.whole').onclick=()=>{say(deck[spots[2]][0],$('.whole'))};
  $('.combine').onclick=()=>{
   if(!target)advice();
   const list=sequence().map((s,j)=>({key:(spelling?'letter':'s_')+s,element:parts.children[j]}));
   list.push({key:deck[spots[2]][0],element:$('.whole')});speak(list,$('.combine'),mark);
  };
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
      b.classList.remove('glimmer');b.classList.add('right');guess=true;mark();
      const item=deck.find(d=>d[0]===k);
      $('.result').textContent='أحسنت!  '+k+'  ·  '+item[1];
      $('.note').textContent=seen&&!shortList?'عرفتها! سنراجعها معًا بعد قليل.':'يمكنك سماعها مجدّدًا أو المتابعة.';
      if(!seen||shortList)repeatList=repeatList.filter(x=>x!==i);
      say(k,$('.hear'));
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
   if(hintOn)t.textContent=tab===0?rows[i][4]:tab===3?games[i][2]:tab===2&&spelling?'ابدأ من اليسار. اضغط كل حرف لتسمع اسمه ثم اجمع الحروف.':example[4];
   else t.textContent=[
    'المس أيّ كلمة لتسمعها وترى معناها.',
    'استمع إلى الكلمة ثم قلها مع موشي.',
    spelling?'المس كل حرف لتسمع اسمه.':'المس الأجزاء من اليسار ثم اجمعها مع موشي.',
    shortList?'نراجع الكلمات التي احتجت فيها إلى مساعدة.':'خذ وقتك. تستطيع تكرار الصوت متى شئت.'
   ][tab];
  }
  $('.hint').onclick=()=>{
   if(tab===2&&target){clue();say(chunkKey(target),$('.hunt'));return}
   hintOn=!hintOn;advice();
   if(tab===3&&hintOn&&!playedSound)listenGame();
  };
  function count(){
   const retry=tab===3&&shortList;
   const i=retry?shortList.indexOf(spots[3]):spots[tab],length=retry?shortList.length:totals[tab],final=i===length-1;
   $('.prior').disabled=i===0;
   const counter=$('.counter');
   const windowSize=page.clientWidth<427?3:5;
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
  function openArea(n){
   if(n!==3)shortList=null;
   hush();hideMini();tab=n;hintOn=false;
   const i=spots[n],isGame=n===3;
   tabs.forEach((b,j)=>b.setAttribute('aria-pressed',j===n));
   $('.focus-scene').hidden=isGame;$('.study').hidden=n>1;$('.find').hidden=!isGame;$('.phonics').hidden=n!==2;
   if(!isGame){
    const row=n===0?i:deck[i][2];
    scene(row,.92);
    $('.vista').setAttribute('aria-label',rows[row][3]);
    if(n<2)drawStudy(i);else chunks();
   }else game(i);
   advice();count();
   if(n===2){
    const task=hunts.get(challengeId());
    if(task?.open){const values=[...new Set(sequence())];target=values[task.index%values.length];promptHunt(false)}
   }
   host.scrollTop=0;
  }
  tabs.forEach((b,n)=>b.onclick=()=>{if(shortList&&n===3){shortList=null;spots[3]=0}openArea(n)});
  $('.prior').onclick=()=>{
   if(tab===3&&shortList){
    const at=shortList.indexOf(spots[3]);
    if(at>0){spots[3]=shortList[at-1];openArea(3)}
   }else if(spots[tab]>0){spots[tab]--;openArea(tab)}
  };
  $('.more').onclick=()=>{
   if(tab<2)mark();
   if(tab===3&&shortList){
    const at=shortList.indexOf(spots[3]);
    if(at<shortList.length-1){spots[3]=shortList[at+1];openArea(3)}
    else{shortList=null;spots[3]=0;exercises()}
   }
   else if(spots[tab]<totals[tab]-1){spots[tab]++;openArea(tab)}
   else if(tab!==3){openArea(tab+1)}
   else if(repeatList.length){
    shortList=repeatList.slice();spots[3]=shortList[0];openArea(3);
    $('.note').textContent='هذه كلمة سمعناها من قبل. تذكّر صورتها.';
   }else exercises();
  };
  const reflow=()=>{position();pin();if(view==='room')count()};
  window.addEventListener('resize',reflow,{signal});
  cleanup=()=>{clearTimeout(hintTimer);hush();music.pause();effect.pause()};
  change(mode);
  if(mode==='bridge')bridge();
  else{
   play.focus({preventScroll:true});
   jump(cue);
  }
 }
 return {open,close,prepare,applies};
})();
